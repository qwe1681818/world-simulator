import * as THREE from 'three';
import type { MapNode, RelationshipEdge, WorldModel } from '../types/world';
import {
  type GeneratedGlobeMaps,
  GLOBE_RADIUS,
  lonLatToVector3,
  sampleSurfaceRadiusAtLonLat,
  worldXYToLonLat,
} from './planetGlobeTextures';
import { resolveNodeScale } from './terrainRenderer';
import { getSettlementMicroLayout } from './microSettlementRenderer';
import { getProceduralTreePrototype } from './localLandscapeAndFlora3D';

/**
 * 1. Deep-Space Dynamic 3D Starfield (3,800 spectral stars + nebula tint)
 */
export function createStarfield(radius = 900): THREE.Points {
  const count = 3800;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  let seed = 918273;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const palette = [
    new THREE.Color('#ffffff'),
    new THREE.Color('#bae6fd'),
    new THREE.Color('#fde68a'),
    new THREE.Color('#c7d2fe'),
    new THREE.Color('#fbcfe8'),
  ];

  for (let i = 0; i < count; i++) {
    const u = rand();
    const v = rand();
    const theta = u * Math.PI * 2;
    const phi = Math.acos(2 * v - 1);
    const r = radius * (0.78 + rand() * 0.42);

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const col = palette[Math.floor(rand() * palette.length)];
    const bright = 0.45 + rand() * 0.55;
    colors[i * 3] = col.r * bright;
    colors[i * 3 + 1] = col.g * bright;
    colors[i * 3 + 2] = col.b * bright;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: 1.85,
    vertexColors: true,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
  });

  return new THREE.Points(geo, mat);
}

function sampleCrestSafeSurfaceR(maps: GeneratedGlobeMaps, lon: number, lat: number): number {
  const c = sampleSurfaceRadiusAtLonLat(maps, lon, lat);
  // 4-tap micro-envelope (±0.14°) prevents straight chords from clipping steep 512x256 triangle ridges!
  const d = 0.14;
  const e1 = sampleSurfaceRadiusAtLonLat(maps, lon + d, lat);
  const e2 = sampleSurfaceRadiusAtLonLat(maps, lon - d, lat);
  const e3 = sampleSurfaceRadiusAtLonLat(maps, lon, Math.min(85, lat + d));
  const e4 = sampleSurfaceRadiusAtLonLat(maps, lon, Math.max(-85, lat - d));
  return Math.max(c, (c + Math.max(e1, e2, e3, e4)) * 0.5);
}

/**
 * Sample a terrain-hugging polyline between two (lon, lat) coordinates along the 3D sphere,
 * using dense ~0.3° subdivision so lines NEVER dip underground across sphere curvature or mountain ridges!
 */
function pushSurfaceArcSegments(
  outPositions: number[],
  outColors: number[],
  maps: GeneratedGlobeMaps,
  lonA: number,
  latA: number,
  lonB: number,
  latB: number,
  color: THREE.Color,
  heightOffset = 0.24,
  minSteps = 18,
  seekValleys = false
) {
  const vA = lonLatToVector3(lonA, latA, 1).normalize();
  const vB = lonLatToVector3(lonB, latB, 1).normalize();
  const cosAng = Math.max(-1, Math.min(1, vA.dot(vB)));
  const chordDeg = THREE.MathUtils.radToDeg(Math.acos(cosAng));
  // Dense subdivision (~0.32° per segment, up to 240 steps) eliminates spherical chord sag underground!
  const steps = Math.max(minSteps, Math.min(240, Math.ceil(chordDeg * 3.1)));

  const lons = new Float32Array(steps + 1);
  const lats = new Float32Array(steps + 1);
  for (let s = 0; s <= steps; s++) {
    const t = s / steps;
    // Spherical slerp direction along great circle
    const dir = new THREE.Vector3().lerpVectors(vA, vB, t).normalize();
    lats[s] = 90 - THREE.MathUtils.radToDeg(Math.acos(Math.max(-1, Math.min(1, dir.y))));
    lons[s] = THREE.MathUtils.radToDeg(Math.atan2(dir.z, -dir.x)) - 180;
  }

  if (seekValleys && steps >= 6 && chordDeg < 38) {
    const sampleH = (lon: number, lat: number) => {
      const u = (((lon + 180) / 360) % 1 + 1) % 1;
      const v = Math.max(0, Math.min(0.9999, (90 - lat) / 180));
      const gx = Math.min(maps.gridW - 1, Math.floor(u * maps.gridW));
      const gy = Math.min(maps.gridH - 1, Math.floor(v * maps.gridH));
      return maps.heightGrid[gy * maps.gridW + gx];
    };
    for (let iter = 0; iter < 2; iter++) {
      for (let s = 1; s < steps; s++) {
        const curH = sampleH(lons[s], lats[s]);
        if (curH <= 0.14) continue;
        const hE = sampleH(lons[s] + 0.5, lats[s]);
        const hW = sampleH(lons[s] - 0.5, lats[s]);
        const hN = sampleH(lons[s], lats[s] + 0.45);
        const hS = sampleH(lons[s], lats[s] - 0.45);
        const nLon = lons[s] - (hE - hW) * 0.95;
        const nLat = lats[s] - (hN - hS) * 0.85;
        if (sampleH(nLon, nLat) > 0.005) {
          // Shortest-angle longitude blend safe across ±180°
          const midLon = lons[s - 1] + (((lons[s + 1] - lons[s - 1] + 540) % 360) - 180) * 0.5;
          const dN = (((nLon - midLon + 540) % 360) - 180);
          lons[s] = midLon + dN * 0.65;
          lats[s] = nLat * 0.65 + ((lats[s - 1] + lats[s + 1]) * 0.5) * 0.35;
        }
      }
    }
  }

  let prev: THREE.Vector3 | null = null;
  for (let s = 0; s <= steps; s++) {
    const surfR = sampleCrestSafeSurfaceR(maps, lons[s], lats[s]) + heightOffset;
    const pt = lonLatToVector3(lons[s], lats[s], surfR);

    if (prev) {
      outPositions.push(prev.x, prev.y, prev.z, pt.x, pt.y, pt.z);
      outColors.push(color.r, color.g, color.b, color.r, color.g, color.b);
    }
    prev = pt;
  }
}

/**
 * 2. Builds Terrain-Hugging Golden Imperial Roads, Sea Routes & 60-Province Territorial Borders!
 */
export function buildSphericalRoadsAndBorders(
  world: WorldModel,
  maps: GeneratedGlobeMaps
): { majorRoadsMesh: THREE.LineSegments; feederRoadsMesh: THREE.LineSegments; bordersMesh: THREE.LineSegments } {
  const isPlanetary = Boolean(world.super_domains && world.super_domains.length > 0);
  const nodeById = new Map(world.map_nodes.map((n) => [n.node_id, n]));

  const majorPos: number[] = [];
  const majorCol: number[] = [];
  const feederPos: number[] = [];
  const feederCol: number[] = [];

  const drawn = new Set<string>();
  const goldRoad = new THREE.Color('#fbbf24');
  const seaLane = new THREE.Color('#38bdf8');
  const dirtPath = new THREE.Color('#d6be94');

  for (const node of world.map_nodes) {
    const llA = worldXYToLonLat(node.x, node.y, isPlanetary);
    for (const conn of node.connected_nodes || []) {
      const target = nodeById.get(conn.target_id);
      if (!target) continue;
      const key =
        node.node_id < target.node_id
          ? `${node.node_id}__${target.node_id}`
          : `${target.node_id}__${node.node_id}`;
      if (drawn.has(key)) continue;
      drawn.add(key);

      const llB = worldXYToLonLat(target.x, target.y, isPlanetary);
      const isSub = Boolean(node.parent_node_id || target.parent_node_id);

      if (isSub) {
        pushSurfaceArcSegments(feederPos, feederCol, maps, llA.lon, llA.lat, llB.lon, llB.lat, dirtPath, 0.18, 14, true);
      } else {
        const isSea =
          node.biome === 'cangming_island' ||
          target.biome === 'cangming_island' ||
          conn.travel_hours >= 200;
        pushSurfaceArcSegments(
          majorPos,
          majorCol,
          maps,
          llA.lon,
          llA.lat,
          llB.lon,
          llB.lat,
          isSea ? seaLane : goldRoad,
          0.26,
          28,
          !isSea
        );
      }
    }
  }

  // Territorial Boundary Rings around each of the 60 Provinces (贴合球面山川起伏的州界线!)
  const borderPos: number[] = [];
  const borderCol: number[] = [];
  const provinces = world.geography ? [] : world.map_nodes.filter((n) => !n.parent_node_id);
  const humanBorderCol = new THREE.Color('#7dd3fc');
  const alienBorderCol = new THREE.Color('#fda4af');

  for (const prov of provinces) {
    const centerLL = worldXYToLonLat(prov.x, prov.y, isPlanetary);
    const segs = 48;
    const radDeg = prov.biome === 'cangming_island' ? 3.8 : 5.4;
    const col = prov.province_suffix === '境' ? alienBorderCol : humanBorderCol;

    let prevPt: THREE.Vector3 | null = null;
    let prevOnLand = true;
    for (let i = 0; i <= segs; i++) {
      const ang = (i / segs) * Math.PI * 2;
      const lat = Math.max(-72, Math.min(78, centerLL.lat + Math.sin(ang) * radDeg * 0.85));
      const cosLat = Math.max(0.28, Math.cos((lat * Math.PI) / 180));
      const lon = centerLL.lon + (Math.cos(ang) * radDeg) / cosLat;

      // Clip land-province territorial border segments if they spill out into blue ocean!
      const u = (((lon + 180) / 360) % 1 + 1) % 1;
      const v = Math.max(0, Math.min(0.9999, (90 - lat) / 180));
      const gx = Math.min(maps.gridW - 1, Math.floor(u * maps.gridW));
      const gy = Math.min(maps.gridH - 1, Math.floor(v * maps.gridH));
      const onLand = prov.biome === 'cangming_island' || maps.heightGrid[gy * maps.gridW + gx] > 0;

      const r = sampleCrestSafeSurfaceR(maps, lon, lat) + 0.22;
      const pt = lonLatToVector3(lon, lat, r);
      if (prevPt && i % 2 === 1 && onLand && prevOnLand) {
        borderPos.push(prevPt.x, prevPt.y, prevPt.z, pt.x, pt.y, pt.z);
        borderCol.push(col.r, col.g, col.b, col.r, col.g, col.b);
      }
      prevPt = pt;
      prevOnLand = onLand;
    }
  }

  const makeLines = (pos: number[], col: number[], opacity: number) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const m = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity,
      depthWrite: false,
    });
    return new THREE.LineSegments(g, m);
  };

  return {
    majorRoadsMesh: makeLines(majorPos, majorCol, 0.78),
    feederRoadsMesh: makeLines(feederPos, feederCol, 0.45),
    bordersMesh: makeLines(borderPos, borderCol, 0.36),
  };
}

/**
 * 3. GPU InstancedMesh for 1,260+ Settlements (60fps effortless!)
 */
export function buildSettlementInstancedGroup(
  world: WorldModel,
  maps: GeneratedGlobeMaps
): {
  group: THREE.Group;
  subGroup: THREE.Group;
  nodeWorldVectors: Map<string, THREE.Vector3>;
} {
  const isPlanetary = Boolean(world.super_domains && world.super_domains.length > 0);
  const group = new THREE.Group();
  const subGroup = new THREE.Group();
  const nodeWorldVectors = new Map<string, THREE.Vector3>();

  const majorNodes = world.map_nodes.filter((n) => !n.parent_node_id);
  const villages = world.map_nodes.filter((n) => n.parent_node_id && resolveNodeScale(n) !== 'lair_dungeon');
  const lairs = world.map_nodes.filter((n) => n.parent_node_id && resolveNodeScale(n) === 'lair_dungeon');

  const dummy = new THREE.Object3D();
  const up = new THREE.Vector3(0, 1, 0);

  // 3A. Major 60 Provinces (州 / 国 / 境)
  if (majorNodes.length > 0) {
    const geo = new THREE.CylinderGeometry(0.42, 0.68, 0.85, 8);
    const mat = new THREE.MeshStandardMaterial({
      roughness: 0.3,
      metalness: 0.4,
      emissive: new THREE.Color('#1e293b'),
    });
    const inst = new THREE.InstancedMesh(geo, mat, majorNodes.length);
    majorNodes.forEach((n, i) => {
      const { lon, lat } = worldXYToLonLat(n.x, n.y, isPlanetary);
      const r = sampleSurfaceRadiusAtLonLat(maps, lon, lat);
      const pos = lonLatToVector3(lon, lat, r + 0.35);
      nodeWorldVectors.set(n.node_id, lonLatToVector3(lon, lat, r));

      dummy.position.copy(pos);
      dummy.quaternion.setFromUnitVectors(up, pos.clone().normalize());
      const s = n.scale_type === 'domain_capital' ? 1.35 : 1.0;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);

      const col =
        n.province_suffix === '境'
          ? new THREE.Color('#c084fc')
          : n.province_suffix === '国'
          ? new THREE.Color('#fbbf24')
          : new THREE.Color('#38bdf8');
      inst.setColorAt(i, col);
    });
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    group.add(inst);
  }

  // 3B. Mortal Villages (五里沟、青牛镇、七里村...)
  if (villages.length > 0) {
    const geo = new THREE.SphereGeometry(0.24, 6, 6);
    const mat = new THREE.MeshBasicMaterial({ color: '#f1f5f9' });
    const inst = new THREE.InstancedMesh(geo, mat, villages.length);
    villages.forEach((n, i) => {
      const { lon, lat } = worldXYToLonLat(n.x, n.y, isPlanetary);
      const r = sampleSurfaceRadiusAtLonLat(maps, lon, lat);
      const pos = lonLatToVector3(lon, lat, r + 0.12);
      nodeWorldVectors.set(n.node_id, lonLatToVector3(lon, lat, r));
      dummy.position.copy(pos);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    });
    inst.instanceMatrix.needsUpdate = true;
    subGroup.add(inst);
  }

  // 3C. Monster Lairs & Secret Realms (境后缀刷出)
  if (lairs.length > 0) {
    const geo = new THREE.OctahedronGeometry(0.30, 0);
    const mat = new THREE.MeshBasicMaterial({ color: '#f43f5e' });
    const inst = new THREE.InstancedMesh(geo, mat, lairs.length);
    lairs.forEach((n, i) => {
      const { lon, lat } = worldXYToLonLat(n.x, n.y, isPlanetary);
      const r = sampleSurfaceRadiusAtLonLat(maps, lon, lat);
      const pos = lonLatToVector3(lon, lat, r + 0.2);
      nodeWorldVectors.set(n.node_id, lonLatToVector3(lon, lat, r));
      dummy.position.copy(pos);
      dummy.quaternion.setFromUnitVectors(up, pos.clone().normalize());
      dummy.scale.set(1, 1.3, 1);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    });
    inst.instanceMatrix.needsUpdate = true;
    subGroup.add(inst);
  }

  group.add(subGroup);
  return { group, subGroup, nodeWorldVectors };
}

/**
 * 4. Close-Up 3D Architectural Settlement Builder (Village Farmlands & Houses / Walled Cities / Graveyard Mounds / Secret Realm Ruins)!
 * Oriented onto the exact local spherical tangent plane so when tilted at 65 deg pitch,
 * 3D roofs, city walls, farmlands, and tombstones stand upright on the curved planet!
 */
export function buildMicro3DSettlementMesh(
  node: MapNode,
  maps: GeneratedGlobeMaps,
  isPlanetary: boolean
): THREE.Group {
  const { lon, lat } = worldXYToLonLat(node.x, node.y, isPlanetary);
  const surfR = sampleSurfaceRadiusAtLonLat(maps, lon, lat);
  const origin = lonLatToVector3(lon, lat, surfR + 0.028);

  // Measure macro terrain slope so mountain outposts omit overhanging flat farmland quads & add stone foundations!
  const u = (((lon + 180) / 360) % 1 + 1) % 1;
  const v = Math.max(0, Math.min(0.9999, (90 - lat) / 180));
  const gx = Math.min(maps.gridW - 1, Math.floor(u * maps.gridW));
  const gy = Math.min(maps.gridH - 1, Math.floor(v * maps.gridH));
  const gxL = (gx - 1 + maps.gridW) % maps.gridW;
  const gxR = (gx + 1) % maps.gridW;
  const gyU = Math.max(0, gy - 1);
  const gyD = Math.min(maps.gridH - 1, gy + 1);
  const macroSlope = Math.hypot(
    maps.heightGrid[gy * maps.gridW + gxR] - maps.heightGrid[gy * maps.gridW + gxL],
    maps.heightGrid[gyD * maps.gridW + gx] - maps.heightGrid[gyU * maps.gridW + gx]
  );
  const isSteepSite = macroSlope > 0.032;

  const root = new THREE.Group();
  root.position.copy(origin);
  // Orient local +Y along sphere outward normal!
  const normal = origin.clone().normalize();
  root.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);

  const layout = getSettlementMicroLayout(node);
  // Scale factor from micro layout units -> 3D globe tangent units
  const S = isSteepSite ? 0.055 : 0.085;

  // 4A. Patchwork Farmland Quads with Furrow Texture (only on gentle plains/basins so tiles never jut off cliffs!)
  if (!isSteepSite) {
    for (const f of layout.fields) {
      const fg = new THREE.PlaneGeometry(f.w * S, f.h * S);
      const isGold = f.fillColor.includes('161') || f.fillColor.includes('146');
      const fm = new THREE.MeshStandardMaterial({
        color: isGold ? '#b47b26' : '#2d6a3e',
        roughness: 0.9,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      });
      const mesh = new THREE.Mesh(fg, fm);
      mesh.rotation.x = -Math.PI / 2;
      mesh.rotation.z = f.angle;
      mesh.position.set(f.dx * S, 0.015, f.dy * S);
      root.add(mesh);
    }
  }

  // 4B. Internal Streets / Dirt Crossroads
  for (const [p1, p2] of layout.roads) {
    const dx = (p2[0] - p1[0]) * S;
    const dz = (p2[1] - p1[1]) * S;
    const len = Math.hypot(dx, dz);
    const rg = new THREE.PlaneGeometry(len, layout.wallRadius > 0 ? 0.14 : 0.08);
    const rm = new THREE.MeshBasicMaterial({
      color: layout.wallRadius > 0 ? '#64748b' : '#9c7c54',
    });
    const rMesh = new THREE.Mesh(rg, rm);
    rMesh.rotation.x = -Math.PI / 2;
    rMesh.rotation.z = -Math.atan2(dz, dx);
    rMesh.position.set(((p1[0] + p2[0]) / 2) * S, 0.02, ((p1[1] + p2[1]) / 2) * S);
    root.add(rMesh);
  }

  // 4C. Fortified 3D City Walls & Moat (城郭)
  if (layout.wallRadius > 0) {
    const wallR = layout.wallRadius * S;
    const wallGeo = new THREE.CylinderGeometry(wallR, wallR * 1.02, 0.28, 32, 1, true);
    const wallMat = new THREE.MeshStandardMaterial({
      color: '#64748b',
      roughness: 0.75,
      side: THREE.DoubleSide,
    });
    const wallMesh = new THREE.Mesh(wallGeo, wallMat);
    wallMesh.position.y = 0.14;
    root.add(wallMesh);

    const moatGeo = new THREE.RingGeometry(wallR * 1.06, wallR * 1.16, 36);
    const moatMat = new THREE.MeshBasicMaterial({ color: '#0284c7', side: THREE.DoubleSide });
    const moatMesh = new THREE.Mesh(moatGeo, moatMat);
    moatMesh.rotation.x = -Math.PI / 2;
    moatMesh.position.y = 0.012;
    root.add(moatMesh);
  }

  // 4D. Graveyard Burial Mounds & Tombstones (乱葬岗荒冢) OR Secret Realm / 3D Pitched-Roof Buildings!
  if (layout.isGraveyard) {
    const patchGeo = new THREE.CircleGeometry(layout.outerRadius * S * 0.75, 24);
    const patchMat = new THREE.MeshBasicMaterial({ color: '#27272a' });
    const patch = new THREE.Mesh(patchGeo, patchMat);
    patch.rotation.x = -Math.PI / 2;
    patch.position.y = 0.01;
    root.add(patch);

    for (const b of layout.buildings) {
      // Earthen burial mound dome + tilted stone stele!
      const moundGeo = new THREE.SphereGeometry(b.w * S * 0.55, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2);
      const moundMat = new THREE.MeshStandardMaterial({ color: '#52525b', roughness: 0.95 });
      const mound = new THREE.Mesh(moundGeo, moundMat);
      mound.position.set(b.dx * S, 0, b.dy * S);
      root.add(mound);

      const steleGeo = new THREE.BoxGeometry(0.05, 0.18, 0.02);
      const steleMat = new THREE.MeshStandardMaterial({ color: '#94a3b8' });
      const stele = new THREE.Mesh(steleGeo, steleMat);
      stele.position.set(b.dx * S + 0.08, 0.08, b.dy * S);
      stele.rotation.z = 0.18;
      root.add(stele);
    }
  } else if (layout.scaleType === 'lair_dungeon') {
    const ringGeo = new THREE.RingGeometry(0.45, 0.95, 28);
    const ringMat = new THREE.MeshBasicMaterial({
      color: layout.isBeastLair ? '#991b1b' : '#7e22ce',
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.02;
    root.add(ring);

    for (const b of layout.buildings) {
      const h = b.kind === 'altar' ? 0.42 : 0.34;
      const geo =
        b.kind === 'altar'
          ? new THREE.OctahedronGeometry(0.24, 0)
          : new THREE.CylinderGeometry(0.06, 0.09, h, 6);
      const mat = new THREE.MeshStandardMaterial({
        color: b.roofColor,
        emissive: new THREE.Color(b.ridgeColor),
        emissiveIntensity: 0.45,
      });
      const m = new THREE.Mesh(geo, mat);
      m.position.set(b.dx * S, h * 0.55, b.dy * S);
      if (layout.isBeastLair && b.kind === 'bone') {
        m.rotation.z = 0.55; // curved rib bone arch!
      }
      root.add(m);
    }
  } else {
    // 3D Houses, Shops, Gate Towers & Grand Halls with walls + pitched roofs!
    for (const b of layout.buildings) {
      const bw = b.w * S;
      const bd = b.h * S;
      const wallH = b.kind === 'hall' ? 0.28 : b.kind === 'tower' ? 0.34 : b.kind === 'shop' ? 0.18 : 0.13;

      const bGroup = new THREE.Group();
      bGroup.position.set(b.dx * S, 0, b.dy * S);
      bGroup.rotation.y = -b.angle;

      const bodyGeo = new THREE.BoxGeometry(bw, wallH + 0.14, bd);
      const bodyMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.85 });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      // Extend stone foundation plinth -0.14 into terrain so hillside houses never show an underside gap!
      body.position.y = (wallH - 0.14) / 2;
      bGroup.add(body);

      const roofGeo = new THREE.ConeGeometry(Math.max(bw, bd) * 0.76, wallH * 0.68, 4);
      const roofMat = new THREE.MeshStandardMaterial({ color: b.roofColor, roughness: 0.65 });
      const roof = new THREE.Mesh(roofGeo, roofMat);
      roof.rotation.y = Math.PI / 4;
      roof.position.y = wallH + (wallH * 0.68) / 2;
      bGroup.add(roof);

      root.add(bGroup);
    }
  }

  // 4E. 3D Courtyard & Orchard Branching Trees (ez-tree gnarled trunks + canopies scaled to courtyard size!)
  for (let ti = 0; ti < layout.trees.length; ti++) {
    const tr = layout.trees[ti];
    const kind = ti % 3 === 0 ? 'peach' : node.biome === 'xuanbing_tundra' ? 'pine' : 'oak';
    const tGeo = getProceduralTreePrototype(kind);
    const tMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 });
    const tm = new THREE.Mesh(tGeo, tMat);
    const tScale = Math.max(0.28, Math.min(0.46, tr.r * S * 2.2));
    tm.scale.setScalar(tScale);
    tm.rotation.y = ti * 1.7;
    tm.position.set(tr.dx * S, 0.005, tr.dy * S);
    root.add(tm);
  }

  return root;
}

/**
 * 5. Compute Elevated 3D Great-Circle Curve Points between two spherical 3D positions
 * for soaring 3D Glowing Relationship Arcs & Trajectory Trails!
 */
export function computeElevated3DArcPoints(
  pStart: THREE.Vector3,
  pEnd: THREE.Vector3,
  segments = 36
): THREE.Vector3[] {
  const chord = pStart.distanceTo(pEnd);
  if (chord < 0.01) return [pStart.clone(), pEnd.clone()];

  const midDir = pStart.clone().add(pEnd).multiplyScalar(0.5);
  if (midDir.lengthSq() < 0.001) {
    midDir.set(0, 1, 0);
  } else {
    midDir.normalize();
  }

  const baseR = (pStart.length() + pEnd.length()) * 0.5;
  // Soar gracefully above the planet curvature!
  const archBoost = Math.min(34, Math.max(0.55, chord * 0.26));
  const control = midDir.multiplyScalar(baseR + archBoost);

  const curve = new THREE.QuadraticBezierCurve3(pStart, control, pEnd);
  return curve.getPoints(segments);
}

export function getEdgeHexColor(edge: RelationshipEdge): string {
  if (edge.objective_layer.conflict_potential >= 80) return '#f43f5e';
  if (edge.subjective_layer.asymmetry_score >= 75) return '#c084fc';
  if (edge.objective_layer.conflict_potential <= 32) return '#10b981';
  return '#fbbf24';
}

/**
 * 6. No-Man's-Sky-Style Deterministic Low-Altitude 3D Wilderness Ecology Scatter!
 * Procedurally spawns GPU-instanced 3D Conifer/Broadleaf Trees on humid hills & Jagged Boulders on rocky slopes
 * around any camera sector (cellLon, cellLat) with ZERO stored memory!
 */
export function buildWildernessEcologyPatch(
  cellIdxLon: number,
  cellIdxLat: number,
  maps: GeneratedGlobeMaps,
  settlementPositions?: Iterable<THREE.Vector3>
): THREE.Group {
  const group = new THREE.Group();
  const centerLon = cellIdxLon * 6.0;
  const centerLat = cellIdxLat * 6.0;
  if (Math.abs(centerLat) > 76) return group;

  const exclList = settlementPositions ? Array.from(settlementPositions) : [];

  let seed = ((cellIdxLon * 73856093) ^ (cellIdxLat * 19349663) ^ 0x9e3779b9) >>> 0;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const treeTransforms: { pos: THREE.Vector3; scale: number; col: THREE.Color }[] = [];
  const rockTransforms: { pos: THREE.Vector3; sx: number; sy: number; sz: number; rot: number; col: THREE.Color }[] = [];

  const imgW = maps.imageData.width;
  const imgH = maps.imageData.height;
  const pix = maps.imageData.data;

  for (let i = 0; i < 240; i++) {
    const lon = centerLon + (rand() - 0.5) * 6.2;
    const lat = Math.max(-75, Math.min(75, centerLat + (rand() - 0.5) * 6.2));
    if (lon < -180 || lon > 180) continue;

    const u = (((lon + 180) / 360) % 1 + 1) % 1;
    const v = Math.max(0, Math.min(0.9999, (90 - lat) / 180));
    const gx = Math.min(maps.gridW - 1, Math.floor(u * maps.gridW));
    const gy = Math.min(maps.gridH - 1, Math.floor(v * maps.gridH));
    const elev = maps.heightGrid[gy * maps.gridW + gx];
    if (elev <= 0.015) continue;

    // Skip steep ridges/cliffs so objects NEVER hover over steep triangle chords!
    const gxL = (gx - 1 + maps.gridW) % maps.gridW;
    const gxR = (gx + 1) % maps.gridW;
    const gyU = Math.max(0, gy - 1);
    const gyD = Math.min(maps.gridH - 1, gy + 1);
    const localSlope =
      Math.abs(maps.heightGrid[gy * maps.gridW + gxR] - maps.heightGrid[gy * maps.gridW + gxL]) +
      Math.abs(maps.heightGrid[gyD * maps.gridW + gx] - maps.heightGrid[gyU * maps.gridW + gx]);
    if (localSlope > 0.032) continue;

    const surfR = sampleSurfaceRadiusAtLonLat(maps, lon, lat);
    const pos = lonLatToVector3(lon, lat, surfR - 0.035); // Embed roots/base firmly into ground!

    // Keep wilderness trees & boulders outside town/village building perimeters!
    let insideTown = false;
    for (let k = 0; k < exclList.length; k++) {
      if (pos.distanceToSquared(exclList[k]) < 1.35) {
        insideTown = true;
        break;
      }
    }
    if (insideTown) continue;

    const px = Math.min(imgW - 1, Math.floor(u * imgW));
    const py = Math.min(imgH - 1, Math.floor(v * imgH));
    const o = (py * imgW + px) * 4;
    const r = pix[o],
      g = pix[o + 1],
      b = pix[o + 2];

    const isGreen = g > r * 0.92 && g > b + 8 && r < 165;
    const isSnow = r > 205 && g > 208 && b > 210;

    if (isGreen && !isSnow && elev < 0.48) {
      const shade = 0.72 + rand() * 0.42;
      treeTransforms.push({
        pos,
        scale: 0.65 + rand() * 0.75,
        col: new THREE.Color().setRGB(0.14 * shade, 0.34 * shade, 0.17 * shade),
      });
    } else if (elev > 0.18 && elev < 0.42 && r > b + 24 && rand() < 0.35) {
      const grey = 0.36 + rand() * 0.18;
      rockTransforms.push({
        pos: lonLatToVector3(lon, lat, surfR - 0.055),
        sx: 0.65 + rand() * 0.6,
        sy: 0.38 + rand() * 0.4,
        sz: 0.65 + rand() * 0.6,
        rot: rand() * Math.PI * 2,
        col: new THREE.Color().setRGB(grey + 0.05, grey + 0.02, grey),
      });
    }
  }

  const dummy = new THREE.Object3D();
  const up = new THREE.Vector3(0, 1, 0);

  if (treeTransforms.length > 0) {
    const tGeo = new THREE.ConeGeometry(0.085, 0.26, 5);
    tGeo.translate(0, 0.13, 0);
    const tMat = new THREE.MeshStandardMaterial({ roughness: 0.88 });
    const tInst = new THREE.InstancedMesh(tGeo, tMat, treeTransforms.length);
    treeTransforms.forEach((t, idx) => {
      dummy.position.copy(t.pos);
      dummy.quaternion.setFromUnitVectors(up, t.pos.clone().normalize());
      dummy.scale.set(t.scale, t.scale * 1.15, t.scale);
      dummy.updateMatrix();
      tInst.setMatrixAt(idx, dummy.matrix);
      tInst.setColorAt(idx, t.col);
    });
    tInst.instanceMatrix.needsUpdate = true;
    if (tInst.instanceColor) tInst.instanceColor.needsUpdate = true;
    group.add(tInst);
  }

  if (rockTransforms.length > 0) {
    const rGeo = new THREE.DodecahedronGeometry(0.095, 0);
    const rMat = new THREE.MeshStandardMaterial({ roughness: 0.92 });
    const rInst = new THREE.InstancedMesh(rGeo, rMat, rockTransforms.length);
    rockTransforms.forEach((rk, idx) => {
      dummy.position.copy(rk.pos);
      dummy.quaternion.setFromUnitVectors(up, rk.pos.clone().normalize());
      dummy.rotateY(rk.rot);
      dummy.scale.set(rk.sx, rk.sy, rk.sz);
      dummy.updateMatrix();
      rInst.setMatrixAt(idx, dummy.matrix);
      rInst.setColorAt(idx, rk.col);
    });
    rInst.instanceMatrix.needsUpdate = true;
    if (rInst.instanceColor) rInst.instanceColor.needsUpdate = true;
    group.add(rInst);
  }

  return group;
}
