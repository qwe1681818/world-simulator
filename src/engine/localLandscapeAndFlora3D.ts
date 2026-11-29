import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  type GeneratedGlobeMaps,
  lonLatToVector3,
  sampleSurfaceRadiusAtLonLat,
  worldXYToLonLat,
} from './planetGlobeTextures';
import type { WorldModel } from '../types/world';

/**
 * Local 3D Planetary Landscape, Hydrology & Procedural Flora Engine
 *
 * Incorporates visual design principles from No Man's Sky & Google Earth, plus adapted MIT open-source algorithms:
 * - Recursive gnarled tree branching & tropism adapted from `@dgreenheck/ez-tree` (MIT License, Dan Greenheck)
 * - 3D Simplex spatial wind gusts & curved multi-segment backlit SSS grass/wildflower meadows (`ez-tree` / `three-stylized`)
 * - 4-cascade wave normal perturbation, Beer-Lambert depth absorption & Schlick Fresnel water (`three/addons/objects/Water.js`)
 */

function hash3i(ix: number, iy: number, iz: number): number {
  let n = (Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(iz, 1442695041)) | 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function noise3Local(x: number, y: number, z: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fy = y - iy;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const uz = fz * fz * (3 - 2 * fz);

  const c000 = hash3i(ix, iy, iz);
  const c100 = hash3i(ix + 1, iy, iz);
  const c010 = hash3i(ix, iy + 1, iz);
  const c110 = hash3i(ix + 1, iy + 1, iz);
  const c001 = hash3i(ix, iy, iz + 1);
  const c101 = hash3i(ix + 1, iy, iz + 1);
  const c011 = hash3i(ix, iy + 1, iz + 1);
  const c111 = hash3i(ix + 1, iy + 1, iz + 1);

  const x00 = c000 + (c100 - c000) * ux;
  const x10 = c010 + (c110 - c010) * ux;
  const x01 = c001 + (c101 - c001) * ux;
  const x11 = c011 + (c111 - c011) * ux;
  return x00 + (x10 - x00) * uy + (x01 + (x11 - x01) * uy - (x00 + (x10 - x00) * uy)) * uz;
}

function ridgedLocal(x: number, y: number, z: number): number {
  let sum = 0;
  let amp = 0.56;
  let freq = 1.0;
  let weight = 1.0;
  for (let i = 0; i < 3; i++) {
    let n = 1.0 - Math.abs(noise3Local(x * freq + i * 13.7, y * freq + i * 27.1, z * freq + i * 39.4) * 2.0 - 1.0);
    n = n * n * weight;
    weight = Math.max(0.25, Math.min(1.0, n * 1.8));
    sum += n * amp;
    freq *= 2.18;
    amp *= 0.48;
  }
  return sum;
}

function smoothstep(e0: number, e1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0 || 1)));
  return t * t * (3 - 2 * t);
}

export interface AnchorStamp {
  lon: number;
  lat: number;
  isSub?: boolean;
  hasRiver?: boolean;
}

export const LOCAL_PATCH_SPAN_DEG = 13.0; // ±6.5° true great-circle span around camera focus
export const LOCAL_PATCH_DISCARD_DEG = 4.5; // Base globe discards inside 4.5° (full 2.0° overlap margin at all latitudes!)

/**
 * Samples painted inland water chromaticity (rivers & lakes synthesized by `novelTerrain.ts` or painted on map)
 * using bilinear filtering on `maps.imageData` so global rivers/lakes become real sunken 3D water bodies!
 */
function samplePaintedInlandWater(maps: GeneratedGlobeMaps, u: number, v: number): number {
  const W = maps.imageData.width;
  const H = maps.imageData.height;
  const pix = maps.imageData.data;
  const fx = u * (W - 1);
  const fy = v * (H - 1);
  const x0 = Math.floor(fx);
  const y0 = Math.floor(fy);
  const x1 = (x0 + 1) % W;
  const y1 = Math.min(H - 1, y0 + 1);
  const tx = fx - x0;
  const ty = fy - y0;

  const evalWater = (px: number, py: number) => {
    const o = (py * W + px) * 4;
    const r = pix[o];
    const g = pix[o + 1];
    const b = pix[o + 2];
    // Matches turquoise lakes (30,114,148), D8 rivers (40,104,140), and painted cyan rivers
    if (b > r + 22 && g > r + 14 && b > 92 && r < 115) return 1.0;
    return 0.0;
  };

  const w00 = evalWater(x0, y0);
  const w10 = evalWater(x1, y0);
  const w01 = evalWater(x0, y1);
  const w11 = evalWater(x1, y1);
  return (w00 * (1 - tx) + w10 * tx) * (1 - ty) + (w01 * (1 - tx) + w11 * tx) * ty;
}

/**
 * Computes exact local 3D surface radius including:
 * - No-Man's-Sky-style rolling foreground hills, scenic valley backdrop peaks & craggy alpine ridges
 * - Settlement Terrace Stamp (automatically levels town/village bases so houses never tilt or float!)
 * - True sunken 3D Riverbeds & Lake Basins (coupling BOTH painted D8 rivers/lakes AND scenic settlement rivers!)
 */
export function sampleLocalLandscapeRadius(
  maps: GeneratedGlobeMaps,
  lon: number,
  lat: number,
  anchors: AnchorStamp[],
  patchCenterLon?: number,
  patchCenterLat?: number
): {
  radius: number;
  waterLevelR: number;
  riverFactor: number;
  hillOffset: number;
  isOcean: boolean;
} {
  const baseR = sampleSurfaceRadiusAtLonLat(maps, lon, lat);

  const u = (((lon + 180) / 360) % 1 + 1) % 1;
  const v = Math.max(0, Math.min(0.9999, (90 - lat) / 180));
  const gx = Math.min(maps.gridW - 1, Math.floor(u * maps.gridW));
  const gy = Math.min(maps.gridH - 1, Math.floor(v * maps.gridH));
  const macroElev = maps.heightGrid[gy * maps.gridW + gx];
  if (macroElev <= 0.003) {
    return { radius: baseR, waterLevelR: baseR + 0.02, riverFactor: 0, hillOffset: 0, isOcean: true };
  }

  // Smoothly taper local relief to 0 near the outer rim (4.7°..6.1°) strictly outside the 4.5° discard zone!
  let patchFade = 1.0;
  if (patchCenterLon !== undefined && patchCenterLat !== undefined) {
    const phi1 = THREE.MathUtils.degToRad(lat);
    const phi2 = THREE.MathUtils.degToRad(patchCenterLat);
    const dLon = THREE.MathUtils.degToRad(lon - patchCenterLon);
    const cosAng = Math.sin(phi1) * Math.sin(phi2) + Math.cos(phi1) * Math.cos(phi2) * Math.cos(dLon);
    const angDeg = THREE.MathUtils.radToDeg(Math.acos(Math.max(-1, Math.min(1, cosAng))));
    patchFade = 1.0 - smoothstep(4.7, 6.1, angDeg);
    if (patchFade <= 0.001) {
      return { radius: baseR, waterLevelR: baseR - 0.1, riverFactor: 0, hillOffset: 0, isOcean: false };
    }
  }

  const cosL = Math.max(0.25, Math.cos((lat * Math.PI) / 180));
  let minAnchorDeg = 999;
  let minMajorDeg = 999;
  let nearestRiverAnchor: AnchorStamp | null = null;
  let minRiverAnchorDeg = 999;
  for (let i = 0; i < anchors.length; i++) {
    const a = anchors[i];
    const d = Math.hypot((((lon - a.lon + 540) % 360) - 180) * cosL, lat - a.lat);
    if (d < minAnchorDeg) minAnchorDeg = d;
    if (!a.isSub && d < minMajorDeg) minMajorDeg = d;
    if (a.hasRiver !== false && d < minRiverAnchorDeg) {
      minRiverAnchorDeg = d;
      nearestRiverAnchor = a;
    }
  }

  // Settlement Terrace Stamp: completely flat inside town/village perimeter!
  const terraceOuter = minMajorDeg < 1.3 ? 1.15 : 0.48;
  const terraceInner = minMajorDeg < 1.3 ? 0.28 : 0.16;
  const terraceMask = smoothstep(terraceInner, terraceOuter, minAnchorDeg);

  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  const ux = -Math.sin(phi) * Math.cos(theta);
  const uy = Math.cos(phi);
  const uz = Math.sin(phi) * Math.sin(theta);

  // No-Man's-Sky Regional Terrain Archetype Mask:
  // Broad low-frequency roughness field smoothly separates sweeping Open Plains, Rolling Hills/Plateaus, and Craggy Mountains!
  const regionRough = noise3Local(ux * 9.5 + 3.1, uy * 9.5 - 5.4, uz * 9.5 + 8.2);
  const rolling =
    noise3Local(ux * 42.0, uy * 42.0, uz * 42.0) * 0.65 +
    noise3Local(ux * 98.0, uy * 98.0, uz * 98.0) * 0.35;
  const crags = ridgedLocal(ux * 30.0, uy * 30.0, uz * 30.0);
  const valleyCut = 1.0 - ridgedLocal(ux * 54.0 + 9.2, uy * 54.0 - 4.1, uz * 54.0 + 3.7);
  const coastSafe = smoothstep(0.004, 0.055, macroElev);

  // 1) Open Plains (low macroElev & calm roughness): ultra-gentle sweeping meadow swells (±0.04) with wide open sightlines!
  const plainSwell = (rolling - 0.5) * 0.10;

  // 2) Rolling Hills & Soft Terraced Plateaus (medium roughness or foothills): smooth hills without jagged spikes!
  const hillMask = smoothstep(0.46, 0.72, regionRough) * smoothstep(0.08, 0.22, macroElev) + smoothstep(0.18, 0.34, macroElev) * 0.65;
  const rollingHills = (rolling - 0.36) * 0.62 * Math.min(1.0, hillMask);

  // 3) Dramatic Craggy Mountain Ranges (strictly gated to high macro mountains OR high-roughness mountain belts!):
  const mountainMask = Math.min(
    1.0,
    smoothstep(0.28, 0.54, macroElev) +
      smoothstep(0.70, 0.90, regionRough) * smoothstep(0.16, 0.34, macroElev) * 0.85
  );
  const mountainRelief =
    (Math.pow(crags, 1.5) * 1.45 - valleyCut * 0.26) * (0.85 + Math.min(1.6, macroElev * 1.9)) * mountainMask;

  let hillOffset = (plainSwell + rollingHills + mountainRelief) * coastSafe * terraceMask;

  // Keep a wide 0.56° dry meadow promenade around every settlement so rivers NEVER touch village houses or farmlands!
  const townSafeGuard = smoothstep(0.56, 0.70, minAnchorDeg);

  // Detect 3D Rivers & Lakes:
  // 1) Painted D8 rivers & lakes from novelTerrain / base map
  let riverFactor = samplePaintedInlandWater(maps, u, v) * townSafeGuard * coastSafe;

  // 2) Continuous valley tributary streams in humid lowlands (wide enough for silky continuous 3D water ribbons!)
  const riverWaveGlobal = Math.abs(noise3Local(ux * 19.0 + 4.2, uy * 19.0 - 1.8, uz * 19.0 + 7.1) - 0.5);
  if (macroElev < 0.36 && minAnchorDeg > 0.85) {
    const gRiver = 1.0 - smoothstep(0.0, 0.034, riverWaveGlobal);
    riverFactor = Math.max(riverFactor, gRiver * coastSafe * townSafeGuard);
  }

  // 3) Guaranteed scenic meandering river winding ~0.78° north of settlements (clear of all houses, framed by stone-arch bridge!)
  if (nearestRiverAnchor && minRiverAnchorDeg < 4.5 && macroElev < 0.52) {
    const dx = (((lon - nearestRiverAnchor.lon + 540) % 360) - 180) * cosL;
    const dy = lat - nearestRiverAnchor.lat;
    const bend = Math.sin(dx * 2.0 + nearestRiverAnchor.lon * 0.3) * 0.14 + 0.78;
    const distToRiver = Math.abs(dy - bend);
    const townRiver = 1.0 - smoothstep(0.072, 0.21, distToRiver);
    riverFactor = Math.max(riverFactor, townRiver * coastSafe * townSafeGuard);
  }

  // Carve an unbroken sunken 3D riverbed gorge that cuts cleanly even across hill saddles (never pinches into pools!)
  if (riverFactor > 0.001) {
    const carveT = smoothstep(0.04, 0.42, riverFactor);
    const bankBerm = Math.sin(Math.min(1, riverFactor * 2.4) * Math.PI) * 0.038 * (1.0 - carveT);
    hillOffset = hillOffset * (1.0 - carveT) + bankBerm - carveT * (0.095 + riverFactor * 0.22);
  }

  const finalOffset = hillOffset * patchFade;
  // Water surface sits cleanly inside the carved -0.28 riverbed at -0.055 below baseR!
  const waterLevelR = baseR - 0.055 * patchFade;
  return {
    radius: baseR + finalOffset,
    waterLevelR,
    riverFactor: riverFactor * patchFade,
    hillOffset: finalOffset,
    isOcean: false,
  };
}

/**
 * 1. No-Man's-Sky Daytime Atmospheric Sky Dome + Drifting Cumulus Clouds + Horizon Ringed Sister-Planet!
 * Centered on camera each frame; crossfades from 0% in Space (alt > 54) to 100% immersive sky near ground (alt < 18)!
 */
export function createAtmosphericSkyDome(): THREE.Mesh {
  const geo = new THREE.SphereGeometry(900, 64, 40);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uSunDir: { value: new THREE.Vector3(0.58, 0.34, 0.74).normalize() },
      uUpVec: { value: new THREE.Vector3(0, 1, 0) },
      uAtmosphereAlpha: { value: 0.0 },
      uTime: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uSunDir;
      uniform vec3 uUpVec;
      uniform float uAtmosphereAlpha;
      uniform float uTime;
      varying vec3 vDir;

      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }
      float vnoise(vec3 x) {
        vec3 i = floor(x);
        vec3 f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash31(i), hash31(i + vec3(1,0,0)), f.x),
              mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
              mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
          f.z
        );
      }
      float fbmSky(vec3 p) {
        float s = 0.0, a = 0.54;
        for (int i = 0; i < 4; i++) {
          s += a * vnoise(p);
          p *= 2.12;
          a *= 0.5;
        }
        return s;
      }

      void main() {
        if (uAtmosphereAlpha < 0.005) discard;
        vec3 dir = normalize(vDir);
        vec3 up = normalize(uUpVec);
        float elev = dot(dir, up);

        float sunHeight = dot(up, uSunDir);
        float dayFactor = smoothstep(-0.18, 0.24, sunHeight);
        float goldenHour = smoothstep(-0.20, 0.04, sunHeight) * (1.0 - smoothstep(0.04, 0.30, sunHeight));

        vec3 zenithDay = vec3(0.14, 0.43, 0.86);
        vec3 horizonDay = vec3(0.60, 0.81, 0.98);
        vec3 zenithNight = vec3(0.02, 0.05, 0.13);
        vec3 horizonNight = vec3(0.08, 0.15, 0.28);

        float hCurve = pow(clamp(1.0 - max(0.0, elev), 0.0, 1.0), 2.3);
        vec3 skyCol = mix(
          mix(zenithNight, horizonNight, hCurve),
          mix(zenithDay, horizonDay, hCurve),
          dayFactor
        );
        skyCol = mix(skyCol, vec3(0.96, 0.64, 0.42), goldenHour * hCurve * 0.55);

        // Warm Mie solar aureole & sun disc
        float sunCos = max(0.0, dot(dir, uSunDir));
        skyCol += vec3(1.0, 0.88, 0.68) * pow(sunCos, 10.0) * 0.36 * dayFactor;
        skyCol += vec3(1.0, 0.97, 0.90) * smoothstep(0.9985, 0.9996, sunCos) * 0.9 * dayFactor;

        // No-Man's-Sky Crescent Sister-Moon softly scattered in upper horizon sky!
        vec3 tangentRef = abs(up.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
        vec3 azim = normalize(cross(up, tangentRef));
        vec3 moonDir = normalize(up * 0.36 + azim * 0.93);
        float moonAng = acos(clamp(dot(dir, moonDir), -1.0, 1.0));
        if (moonAng < 0.125 && elev > -0.02) {
          vec3 mNorm = normalize(dir - moonDir * cos(moonAng) + moonDir * sqrt(max(0.0, 0.0156 - moonAng * moonAng)) * 6.4);
          float mLit = smoothstep(-0.12, 0.68, dot(mNorm, uSunDir));
          float crater = fbmSky(dir * 36.0);
          vec3 moonSurf = mix(vec3(0.36, 0.56, 0.80), vec3(0.90, 0.95, 1.0), mLit) * (0.84 + 0.26 * crater);
          float edgeFade = 1.0 - smoothstep(0.114, 0.125, moonAng);
          skyCol = mix(skyCol, moonSurf, edgeFade * 0.44 * (0.35 + 0.65 * dayFactor));
        }

        // Drifting sunlit volumetric-look cumulus clouds overhead!
        if (elev > -0.03) {
          vec3 skyPos = dir / max(0.15, elev + 0.16) * 1.55 + vec3(uTime * 0.016, 0.0, uTime * 0.011);
          float cNoise = fbmSky(skyPos);
          float cMask = smoothstep(0.49, 0.75, cNoise) * smoothstep(-0.03, 0.16, elev);
          vec3 cloudShadow = vec3(0.72, 0.82, 0.94);
          vec3 cloudBright = vec3(1.0, 0.99, 0.98);
          vec3 cloudCol = mix(cloudShadow, cloudBright, smoothstep(0.50, 0.76, cNoise)) * (0.24 + 0.80 * dayFactor);
          skyCol = mix(skyCol, cloudCol, cMask * 0.84);
        }

        // Seamless lower-hemisphere horizon mist skirt so there is NEVER a black gap below horizon!
        if (elev < 0.0) {
          vec3 mistFloor = mix(horizonNight, horizonDay, dayFactor);
          skyCol = mix(skyCol, mistFloor, smoothstep(0.0, -0.18, elev));
        }

        gl_FragColor = vec4(skyCol, uAtmosphereAlpha);
      }
    `,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -1;
  return mesh;
}

/**
 * 2. High-Resolution `160x160` Local 3D Mountain, Valley & Riverbed Patch + 4-Cascade Schlick-Fresnel Water Sheet!
 */
export function buildLocal3DTerrainAndWaterPatch(
  centerLon: number,
  centerLat: number,
  maps: GeneratedGlobeMaps,
  anchors: AnchorStamp[],
  planetMat: THREE.ShaderMaterial
): { terrainMesh: THREE.Mesh; localMat: THREE.ShaderMaterial; waterMesh: THREE.Mesh; waterMat: THREE.ShaderMaterial } {
  const segs = 192;
  const spanDeg = LOCAL_PATCH_SPAN_DEG;
  const vertCount = (segs + 1) * (segs + 1);

  const positions = new Float32Array(vertCount * 3);
  const normals = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const localReliefAttr = new Float32Array(vertCount);

  const wPositions = new Float32Array(vertCount * 3);
  const wNormals = new Float32Array(vertCount * 3);
  const wUvs = new Float32Array(vertCount * 2);
  const wDepthAttr = new Float32Array(vertCount);

  const indices: number[] = [];

  for (let iy = 0; iy <= segs; iy++) {
    const ty = iy / segs;
    const lat = Math.max(-84, Math.min(84, centerLat + (0.5 - ty) * spanDeg));
    // Per-row latitude cosine guarantees true spherical coverage at high latitudes with zero corner gaps!
    const cosRow = Math.max(0.18, Math.cos((lat * Math.PI) / 180));
    for (let ix = 0; ix <= segs; ix++) {
      const tx = ix / segs;
      let lon = centerLon + ((tx - 0.5) * spanDeg) / cosRow;
      if (lon > 180) lon -= 360;
      if (lon < -180) lon += 360;

      const idx = iy * (segs + 1) + ix;
      const sample = sampleLocalLandscapeRadius(maps, lon, lat, anchors, centerLon, centerLat);
      // +0.025 cleanly bridges the outer overlap ring (7.6°..9.2°) with the base globe!
      const surfR = sample.radius + 0.025;
      const vPos = lonLatToVector3(lon, lat, surfR);
      const unitN = vPos.clone().normalize();

      positions[idx * 3] = vPos.x;
      positions[idx * 3 + 1] = vPos.y;
      positions[idx * 3 + 2] = vPos.z;

      normals[idx * 3] = unitN.x;
      normals[idx * 3 + 1] = unitN.y;
      normals[idx * 3 + 2] = unitN.z;

      const u = (((lon + 180) / 360) % 1 + 1) % 1;
      const v = 1.0 - (90 - lat) / 180;
      uvs[idx * 2] = u;
      uvs[idx * 2 + 1] = v;
      // Boost vDisp on high local peaks so alpine scree & snow naturally cap high local mountain crests!
      localReliefAttr[idx] = Math.max(0, sample.hillOffset * 0.22);

      // 3D Water Sheet sits at `waterLevelR + 0.025`; `wDepthAttr` > 0 wherever riverbed/lakebed is carved below water!
      const waterR = sample.waterLevelR + 0.025;
      const wPos = lonLatToVector3(lon, lat, waterR);
      wPositions[idx * 3] = wPos.x;
      wPositions[idx * 3 + 1] = wPos.y;
      wPositions[idx * 3 + 2] = wPos.z;
      wNormals[idx * 3] = unitN.x;
      wNormals[idx * 3 + 1] = unitN.y;
      wNormals[idx * 3 + 2] = unitN.z;
      wUvs[idx * 2] = tx * 32.0;
      wUvs[idx * 2 + 1] = ty * 32.0;

      const rawDepth = waterR - surfR;
      wDepthAttr[idx] = sample.isOcean ? 0.35 : sample.riverFactor > 0.08 ? Math.max(0.02, rawDepth) : -0.08;
    }
  }

  for (let iy = 0; iy < segs; iy++) {
    for (let ix = 0; ix < segs; ix++) {
      const a = iy * (segs + 1) + ix;
      const b = a + 1;
      const c = a + (segs + 1);
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const tGeo = new THREE.BufferGeometry();
  tGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  tGeo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  tGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  tGeo.setAttribute('aLocalRelief', new THREE.BufferAttribute(localReliefAttr, 1));
  tGeo.setIndex(indices);
  tGeo.computeVertexNormals();

  const localMat = planetMat.clone();
  localMat.uniforms = THREE.UniformsUtils.clone(planetMat.uniforms);
  for (const k of Object.keys(planetMat.uniforms)) {
    if (planetMat.uniforms[k].value instanceof THREE.Texture) {
      localMat.uniforms[k].value = planetMat.uniforms[k].value;
    }
  }
  localMat.uniforms.uIsLocalPatch.value = 1.0;
  localMat.uniforms.uDisplacementScale.value = 0.0;
  localMat.polygonOffset = true;
  localMat.polygonOffsetFactor = -1;
  localMat.polygonOffsetUnits = -1;

  const terrainMesh = new THREE.Mesh(tGeo, localMat);

  // Build 4-Cascade Schlick-Fresnel & Beer-Lambert 3D River/Lake Water Mesh (adapted from Three.js Water.js)
  const wGeo = new THREE.BufferGeometry();
  wGeo.setAttribute('position', new THREE.BufferAttribute(wPositions, 3));
  wGeo.setAttribute('normal', new THREE.BufferAttribute(wNormals, 3));
  wGeo.setAttribute('uv', new THREE.BufferAttribute(wUvs, 2));
  wGeo.setAttribute('aWaterDepth', new THREE.BufferAttribute(wDepthAttr, 1));
  wGeo.setIndex(indices);

  const waterMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0.0 },
      uSunDir: { value: new THREE.Vector3(0.58, 0.34, 0.74).normalize() },
    },
    vertexShader: /* glsl */ `
      attribute float aWaterDepth;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying float vDepth;
      void main() {
        vUv = uv;
        vDepth = aWaterDepth;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uSunDir;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying float vDepth;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      float wnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1, 0)), f.x),
          mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x),
          f.y
        );
      }

      // 4-Cascade non-repeating wave normal perturbation (inspired by three/examples/jsm/objects/Water.js)
      vec2 getCascadeWaveGrad(vec2 p, float t) {
        float n0 = wnoise(p * 4.7 + vec2(t * 0.55, t * 0.23));
        float n1 = wnoise(p * 9.3 - vec2(t * 0.41, -t * 0.37));
        float n2 = wnoise(p * 19.7 + vec2(-t * 0.29, t * 0.61));
        float n3 = wnoise(p * 37.1 + vec2(t * 0.73, -t * 0.31));
        return vec2((n0 + n2) - 1.0, (n1 + n3) - 1.0);
      }

      void main() {
        // Organic micro-noise shoreline curve + soft alpha feathering -> zero boxy grid edges!
        float shoreJitter = (wnoise(vUv * 14.0) - 0.5) * 0.018;
        float effDepth = vDepth + shoreJitter;
        if (effDepth <= 0.001) discard;

        vec3 N = normalize(vNormal);
        vec3 upRef = abs(N.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
        vec3 T = normalize(cross(upRef, N));
        vec3 B = cross(N, T);

        vec2 grad = getCascadeWaveGrad(vUv, uTime);
        vec3 surfaceNormal = normalize(N + T * grad.x * 0.26 + B * grad.y * 0.26);

        vec3 V = normalize(cameraPosition - vWorldPos);
        float theta = max(0.0, dot(V, surfaceNormal));
        // Schlick Fresnel (rf0 = 0.02 for water)
        float rf0 = 0.02;
        float reflectance = rf0 + (1.0 - rf0) * pow(1.0 - theta, 5.0);

        // Beer-Lambert Depth Absorption: shallow sandy turquoise -> deep emerald/cobalt channel
        float depthNorm = clamp(effDepth * 5.2, 0.0, 1.0);
        vec3 shallowAqua = vec3(0.16, 0.58, 0.64);
        vec3 deepChannel = vec3(0.04, 0.24, 0.42);
        vec3 scatterCol = mix(shallowAqua, deepChannel, depthNorm);

        float dayLit = 0.35 + 0.65 * smoothstep(-0.2, 0.35, dot(N, uSunDir));
        vec3 skyReflect = vec3(0.52, 0.79, 0.98) * dayLit;
        vec3 waterCol = mix(scatterCol * dayLit, skyReflect, clamp(reflectance * 0.92 + 0.14, 0.0, 0.90));

        // Crisp sun glints on flowing ripples (reflect(-sunDir, surfaceNormal))
        vec3 refl = normalize(reflect(-uSunDir, surfaceNormal));
        float spec = pow(max(0.0, dot(V, refl)), 96.0) * dayLit;
        waterCol += vec3(1.0, 0.98, 0.92) * spec * 1.35;

        // Delicate white shoreline foam where water laps the shallow pebble bank!
        float foam = (1.0 - smoothstep(0.004, 0.042, effDepth)) * (0.55 + 0.45 * grad.x);
        waterCol = mix(waterCol, vec3(0.92, 0.97, 1.0) * dayLit, clamp(foam * 0.72, 0.0, 0.78));

        float shoreAlpha = smoothstep(0.001, 0.032, effDepth);
        float alpha = shoreAlpha * clamp(0.68 + depthNorm * 0.28 + foam * 0.20, 0.0, 0.95);
        gl_FragColor = vec4(waterCol, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
  });

  const waterMesh = new THREE.Mesh(wGeo, waterMat);
  return { terrainMesh, localMat, waterMesh, waterMat };
}

// ============================================================================
// 3. OPEN-SOURCE EZ-TREE INSPIRED RECURSIVE GNARLED BRANCHING & FLORA BUILDER
//    (Adapted from `@dgreenheck/ez-tree` MIT License for compact GPU instancing)
// ============================================================================

function colorizeGeo(
  geo: THREE.BufferGeometry,
  hexOrRgb: string | [number, number, number],
  aoLift = 0.48
): THREE.BufferGeometry {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  // Ensure uniform `{ position, normal, color }` attribute layout across procedural & primitive sub-meshes for mergeGeometries!
  g.deleteAttribute('uv');
  if (!g.attributes.normal) {
    g.computeVertexNormals();
  }
  const count = g.attributes.position.count;
  const cols = new Float32Array(count * 3);
  const c =
    typeof hexOrRgb === 'string'
      ? new THREE.Color(hexOrRgb)
      : new THREE.Color().setRGB(hexOrRgb[0], hexOrRgb[1], hexOrRgb[2]);
  for (let i = 0; i < count; i++) {
    const vy = g.attributes.position.getY(i);
    const lift = Math.max(0.68, Math.min(1.26, 0.80 + vy * aoLift));
    cols[i * 3] = Math.min(1, c.r * lift);
    cols[i * 3 + 1] = Math.min(1, c.g * lift);
    cols[i * 3 + 2] = Math.min(1, c.b * lift);
  }
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return g;
}

interface EzBranchSpec {
  seed: number;
  evergreen?: boolean;
  barkHex: string;
  levels: number;
  lengths: number[];
  radii: number[];
  sections: number[];
  segments: number[];
  children: number[];
  anglesDeg: number[];
  starts: number[];
  tapers: number[];
  gnarliness: number[];
  forceDir: THREE.Vector3;
  forceStrength: number;
  foliagePalette: string[];
  foliageSize: number;
  foliageStretchY?: number;
}

/**
 * Generates an organic multi-level branching wooden skeleton + terminal foliage clusters
 * using Dan Greenheck's `ez-tree` section-quaternion gnarliness + tropism algorithm!
 */
function buildEzTreePrototype(spec: EzBranchSpec): THREE.BufferGeometry {
  let rngState = (spec.seed >>> 0) || 1234567;
  const rand = (min = 0, max = 1) => {
    rngState = (Math.imul(rngState, 1664525) + 1013904223) >>> 0;
    return min + (rngState / 4294967296) * (max - min);
  };

  const bVerts: number[] = [];
  const bNormals: number[] = [];
  const bIndices: number[] = [];
  const tipClusters: { pos: THREE.Vector3; radius: number; level: number }[] = [];

  interface QItem {
    origin: THREE.Vector3;
    orientation: THREE.Euler;
    length: number;
    radius: number;
    level: number;
  }

  const queue: QItem[] = [
    {
      origin: new THREE.Vector3(0, -0.055, 0),
      orientation: new THREE.Euler(0, 0, 0),
      length: spec.lengths[0] + 0.04,
      radius: spec.radii[0],
      level: 0,
    },
  ];

  const upVec = new THREE.Vector3(0, 1, 0);
  const qForce = new THREE.Quaternion().setFromUnitVectors(upVec, spec.forceDir.clone().normalize());

  while (queue.length > 0) {
    const br = queue.shift()!;
    const lvl = br.level;
    const secCount = spec.sections[lvl];
    const segCount = spec.segments[lvl];
    const indexOffset = bVerts.length / 3;

    const secOrientation = br.orientation.clone();
    const secOrigin = br.origin.clone();
    const secLen = br.length / secCount;
    const savedSections: { origin: THREE.Vector3; orientation: THREE.Euler; radius: number }[] = [];

    for (let i = 0; i <= secCount; i++) {
      const t = i / secCount;
      let r = br.radius * (spec.evergreen ? 1 - t * 0.92 : 1 - spec.tapers[lvl] * t);
      if (i === secCount && lvl === spec.levels) r = Math.max(0.002, r * 0.35);

      for (let j = 0; j <= segCount; j++) {
        const ang = (2.0 * Math.PI * (j % segCount)) / segCount;
        const vLocal = new THREE.Vector3(Math.cos(ang) * r, 0, Math.sin(ang) * r)
          .applyEuler(secOrientation)
          .add(secOrigin);
        const nLocal = new THREE.Vector3(Math.cos(ang), 0, Math.sin(ang))
          .applyEuler(secOrientation)
          .normalize();
        bVerts.push(vLocal.x, vLocal.y, vLocal.z);
        bNormals.push(nLocal.x, nLocal.y, nLocal.z);
      }

      savedSections.push({
        origin: secOrigin.clone(),
        orientation: secOrientation.clone(),
        radius: r,
      });

      if (i < secCount) {
        secOrigin.add(new THREE.Vector3(0, secLen, 0).applyEuler(secOrientation));
        const gnarl = spec.gnarliness[lvl] * Math.min(2.4, 0.25 / Math.sqrt(Math.max(0.004, r)));
        secOrientation.x += rand(-gnarl, gnarl);
        secOrientation.z += rand(-gnarl, gnarl);

        const qSec = new THREE.Quaternion().setFromEuler(secOrientation);
        qSec.rotateTowards(qForce, Math.min(0.42, spec.forceStrength / Math.max(0.012, r)));
        secOrientation.setFromQuaternion(qSec);
      }
    }

    const ringStride = segCount + 1;
    for (let i = 0; i < secCount; i++) {
      for (let j = 0; j < segCount; j++) {
        const v1 = indexOffset + i * ringStride + j;
        const v2 = v1 + 1;
        const v3 = v1 + ringStride;
        const v4 = v2 + ringStride;
        bIndices.push(v1, v3, v2, v2, v3, v4);
      }
    }

    const tip = savedSections[savedSections.length - 1];
    if (lvl === spec.levels) {
      tipClusters.push({ pos: tip.origin.clone(), radius: spec.foliageSize * rand(0.82, 1.22), level: lvl });
      if (!spec.evergreen && savedSections.length >= 3) {
        const mid = savedSections[Math.floor(savedSections.length * 0.55)];
        tipClusters.push({ pos: mid.origin.clone(), radius: spec.foliageSize * rand(0.68, 0.95), level: lvl });
      }
    } else {
      // Deciduous continuation leader at tip
      if (!spec.evergreen) {
        queue.push({
          origin: tip.origin.clone(),
          orientation: tip.orientation.clone(),
          length: spec.lengths[lvl + 1] * 0.85,
          radius: tip.radius * 0.88,
          level: lvl + 1,
        });
      } else {
        tipClusters.push({ pos: tip.origin.clone(), radius: spec.foliageSize * 0.58, level: lvl + 1 });
      }

      const childCount = spec.children[lvl];
      const radOffset = rand(0, 1);
      for (let c = 0; c < childCount; c++) {
        const startFrac = spec.starts[lvl + 1] + (1 - spec.starts[lvl + 1]) * ((c + rand(0.1, 0.9)) / childCount);
        const fSec = Math.min(savedSections.length - 1.001, Math.max(0, startFrac * (savedSections.length - 1)));
        const sIdx = Math.floor(fSec);
        const alpha = fSec - sIdx;
        const sA = savedSections[sIdx];
        const sB = savedSections[Math.min(savedSections.length - 1, sIdx + 1)];

        const cOrigin = new THREE.Vector3().lerpVectors(sA.origin, sB.origin, alpha);
        const cRadius = ((1 - alpha) * sA.radius + alpha * sB.radius) * spec.radii[lvl + 1];

        const qA = new THREE.Quaternion().setFromEuler(sA.orientation);
        const qB = new THREE.Quaternion().setFromEuler(sB.orientation);
        qA.slerp(qB, alpha);

        const radialAngle = 2.0 * Math.PI * (radOffset + c / childCount + rand(-0.08, 0.08));
        const qTilt = new THREE.Quaternion().setFromAxisAngle(
          new THREE.Vector3(1, 0, 0),
          THREE.MathUtils.degToRad(spec.anglesDeg[lvl + 1] + rand(-7, 7))
        );
        const qAzim = new THREE.Quaternion().setFromAxisAngle(upVec, radialAngle);
        const cQuat = qA.multiply(qAzim.multiply(qTilt));

        const lenScale = spec.evergreen ? 1.08 - startFrac * 0.72 : rand(0.85, 1.15);
        queue.push({
          origin: cOrigin,
          orientation: new THREE.Euler().setFromQuaternion(cQuat),
          length: spec.lengths[lvl + 1] * Math.max(0.28, lenScale),
          radius: Math.max(0.004, cRadius),
          level: lvl + 1,
        });
      }
    }
  }

  const barkGeo = new THREE.BufferGeometry();
  barkGeo.setAttribute('position', new THREE.Float32BufferAttribute(bVerts, 3));
  barkGeo.setAttribute('normal', new THREE.Float32BufferAttribute(bNormals, 3));
  barkGeo.setIndex(bIndices);

  const parts: THREE.BufferGeometry[] = [colorizeGeo(barkGeo, spec.barkHex, 0.25)];
  const stretchY = spec.foliageStretchY ?? 0.82;

  tipClusters.forEach((cl, idx) => {
    const puff = new THREE.IcosahedronGeometry(cl.radius, 1);
    // Perturb foliage puff vertices slightly for organic leafy silhouette
    const posAttr = puff.attributes.position;
    for (let k = 0; k < posAttr.count; k++) {
      const vx = posAttr.getX(k);
      const vy = posAttr.getY(k);
      const vz = posAttr.getZ(k);
      const jitter = 0.84 + 0.32 * noise3Local(vx * 18 + idx, vy * 18, vz * 18);
      posAttr.setXYZ(k, vx * jitter, vy * jitter * stretchY, vz * jitter);
    }
    puff.computeVertexNormals();
    puff.translate(cl.pos.x, cl.pos.y, cl.pos.z);
    const colHex = spec.foliagePalette[idx % spec.foliagePalette.length];
    parts.push(colorizeGeo(puff, colHex, 0.65));
  });

  return mergeGeometries(parts)!;
}

let cachedFloraGeos: {
  oakTree: THREE.BufferGeometry;
  pineTree: THREE.BufferGeometry;
  peachTree: THREE.BufferGeometry;
  willowTree: THREE.BufferGeometry;
  grassTuft: THREE.BufferGeometry;
  flowerCluster: THREE.BufferGeometry;
  riverReed: THREE.BufferGeometry;
} | null = null;

export function getOrBuildFloraGeometries() {
  if (cachedFloraGeos) return cachedFloraGeos;

  // 1. Gnarled Broadleaf Camphor / Oak Tree (古樟/橡树 - ez-tree deciduous preset)
  const oakTree = buildEzTreePrototype({
    seed: 35729,
    barkHex: '#5c4033',
    levels: 2,
    lengths: [0.22, 0.16, 0.11],
    radii: [0.028, 0.65, 0.62],
    sections: [5, 4, 3],
    segments: [6, 5, 4],
    children: [5, 3],
    anglesDeg: [0, 52, 46],
    starts: [0, 0.42, 0.25],
    tapers: [0.58, 0.55, 0.65],
    gnarliness: [0.08, 0.14, 0.16],
    forceDir: new THREE.Vector3(0, 1, 0),
    forceStrength: 0.002,
    foliagePalette: ['#2d6a3e', '#3b8246', '#549f48', '#255c36'],
    foliageSize: 0.088,
    foliageStretchY: 0.78,
  });

  // 2. Alpine Conifer / Pine Tree (雪山苍松 - ez-tree evergreen whorled preset)
  const pineTree = buildEzTreePrototype({
    seed: 13977,
    evergreen: true,
    barkHex: '#4a3324',
    levels: 1,
    lengths: [0.52, 0.19],
    radii: [0.026, 0.45],
    sections: [7, 3],
    segments: [6, 4],
    children: [14],
    anglesDeg: [0, 104],
    starts: [0, 0.22],
    tapers: [0.85, 0.75],
    gnarliness: [0.03, 0.06],
    forceDir: new THREE.Vector3(0, 1, 0),
    forceStrength: 0.001,
    foliagePalette: ['#1b4d38', '#256346', '#317852'],
    foliageSize: 0.068,
    foliageStretchY: 0.58,
  });

  // 3. Blossoming Peach / Cherry Tree (桃园芳树 - twisted trunk + pink/blush blossom boughs!)
  const peachTree = buildEzTreePrototype({
    seed: 88241,
    barkHex: '#462c28',
    levels: 2,
    lengths: [0.19, 0.15, 0.10],
    radii: [0.025, 0.64, 0.60],
    sections: [5, 4, 3],
    segments: [6, 5, 4],
    children: [5, 3],
    anglesDeg: [0, 58, 48],
    starts: [0, 0.38, 0.22],
    tapers: [0.58, 0.55, 0.65],
    gnarliness: [0.12, 0.18, 0.18],
    forceDir: new THREE.Vector3(0, 1, 0),
    forceStrength: 0.0015,
    foliagePalette: ['#f472b6', '#fbcfe8', '#fb7185', '#f9a8d4'],
    foliageSize: 0.082,
    foliageStretchY: 0.75,
  });

  // 4. Riverside Weeping Willow (河畔垂柳 - arched trunk + downward-drooping `forceDir=(0,-1,0)` curtains!)
  const willowTree = buildEzTreePrototype({
    seed: 61409,
    barkHex: '#574435',
    levels: 2,
    lengths: [0.24, 0.18, 0.19],
    radii: [0.028, 0.58, 0.45],
    sections: [5, 5, 5],
    segments: [6, 5, 4],
    children: [6, 3],
    anglesDeg: [0, 48, 62],
    starts: [0, 0.48, 0.25],
    tapers: [0.55, 0.60, 0.75],
    gnarliness: [0.09, 0.12, 0.10],
    forceDir: new THREE.Vector3(0, -1, 0),
    forceStrength: 0.0052,
    foliagePalette: ['#4d9144', '#6bb54e', '#84cc16', '#3f7d3a'],
    foliageSize: 0.072,
    foliageStretchY: 1.45,
  });

  // 5. Curved 3-Segment Bezier Grass Tuft (7 delicate arching blades per tuft for lush velvety meadows!)
  const blades: THREE.BufferGeometry[] = [];
  for (let b = 0; b < 7; b++) {
    const ang = (b / 7) * Math.PI * 2 + (b % 2) * 0.22;
    const h = 0.055 + (b % 3) * 0.015;
    const w0 = 0.0075;
    const curveBend = 0.022 + (b % 2) * 0.010;
    const segs = 3;
    const pos: number[] = [];
    const nrm: number[] = [];
    const idx: number[] = [];

    for (let s = 0; s <= segs; s++) {
      const t = s / segs;
      const w = w0 * (1 - t * 0.92);
      const y = h * t * (1 - t * 0.12);
      const z = curveBend * t * t;
      pos.push(-w, y, z, w, y, z);
      nrm.push(-0.25, 0.35, 0.9, 0.25, 0.35, 0.9);
      if (s < segs) {
        const k = s * 2;
        idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      }
    }
    const bg = new THREE.BufferGeometry();
    bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    bg.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
    bg.setIndex(idx);
    bg.rotateY(ang);
    bg.translate(Math.cos(ang) * 0.012, 0, Math.sin(ang) * 0.012);
    blades.push(colorizeGeo(bg, b % 2 === 0 ? '#4a8f37' : '#6ec247', 2.6));
  }
  const grassTuft = mergeGeometries(blades)!;

  // 6. Groundcover Wildflower Cluster (delicate low meadow blossoms proportioned naturally beneath knee/roof height!)
  const fParts: THREE.BufferGeometry[] = [];
  for (let f = 0; f < 5; f++) {
    const ang = (f / 5) * Math.PI * 2 + 0.35;
    const dist = 0.016 + (f % 2) * 0.012;
    const ox = Math.cos(ang) * dist;
    const oz = Math.sin(ang) * dist;
    const h = 0.042 + (f % 3) * 0.011;
    const stem = new THREE.CylinderGeometry(0.0018, 0.0028, h, 4);
    stem.translate(ox, h * 0.5, oz);
    fParts.push(colorizeGeo(stem, '#3d7a35', 0.5));

    const blossom = new THREE.DodecahedronGeometry(0.0095, 0);
    blossom.scale(1.3, 0.52, 1.3);
    blossom.translate(ox, h + 0.003, oz);
    fParts.push(colorizeGeo(blossom, '#ffffff', 0.3));
  }
  const flowerCluster = mergeGeometries(fParts)!;

  // 7. Shoreline Cattail Reeds (proportioned gracefully along riverbanks & lakes!)
  const rParts: THREE.BufferGeometry[] = [];
  for (let r = 0; r < 5; r++) {
    const ang = (r / 5) * Math.PI * 2;
    const ox = Math.cos(ang) * 0.015;
    const oz = Math.sin(ang) * 0.015;
    const h = 0.095 + (r % 2) * 0.024;
    const stalk = new THREE.CylinderGeometry(0.0024, 0.0038, h, 4);
    stalk.rotateZ((r % 2 === 0 ? 1 : -1) * 0.09);
    stalk.translate(ox, h * 0.5, oz);
    rParts.push(colorizeGeo(stalk, '#658c42', 0.6));
    if (r < 3) {
      const spike = new THREE.CylinderGeometry(0.0052, 0.0052, 0.024, 5);
      spike.translate(ox, h * 0.86, oz);
      rParts.push(colorizeGeo(spike, '#7c5333', 0.2));
    }
  }
  const riverReed = mergeGeometries(rParts)!;

  cachedFloraGeos = { oakTree, pineTree, peachTree, willowTree, grassTuft, flowerCluster, riverReed };
  return cachedFloraGeos;
}

export function getProceduralTreePrototype(kind: 'oak' | 'pine' | 'peach' | 'willow'): THREE.BufferGeometry {
  const g = getOrBuildFloraGeometries();
  if (kind === 'pine') return g.pineTree;
  if (kind === 'peach') return g.peachTree;
  if (kind === 'willow') return g.willowTree;
  return g.oakTree;
}

/**
 * Custom GPU Wind-Gust + Subsurface Scattering (SSS) Material for Grass, Wildflowers & Tree Canopies!
 */
export function createWindSwayMaterial(
  swayAmp = 0.045,
  roughness = 0.80,
  doubleSided = false
): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness,
    metalness: 0.02,
    side: doubleSided ? THREE.DoubleSide : THREE.FrontSide,
    // Subtle sunlit foliage self-luminance so backlit grass/leaves never turn muddy black!
    emissive: new THREE.Color('#1e3a1a'),
    emissiveIntensity: doubleSided ? 0.18 : 0.08,
  });
  mat.userData.uWindTime = { value: 0.0 };
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uWindTime = mat.userData.uWindTime;
    shader.vertexShader =
      `uniform float uWindTime;\n` +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        /* glsl */ `
        #include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 wInst = instanceMatrix[3].xyz;
          float hWeight = pow(clamp(position.y * 3.8, 0.0, 1.45), 1.35);
          // Multi-harmonic spatial wind wave (adapted from @dgreenheck/ez-tree)
          float phase = wInst.x * 1.6 + wInst.z * 1.6 + wInst.y * 1.2;
          float gust = 0.55 * sin(uWindTime * 2.1 + phase)
                     + 0.30 * sin(uWindTime * 3.9 + phase * 1.35)
                     + 0.15 * cos(uWindTime * 6.4 - phase * 1.7);
          transformed.x += gust * hWeight * ${swayAmp.toFixed(4)};
          transformed.z += gust * hWeight * ${(swayAmp * 0.75).toFixed(4)};
        #endif
        `
      );
  };
  return mat;
}

/**
 * 4. Spawns Lush No-Man's-Sky × Jiangnan Pastoral Flora & Stone-Arch Bridges across a 4°x4° Local Sector:
 * - Gnarled Broadleaf Oaks, Alpine Pines, Blossoming Peach Groves, Riverside Weeping Willows & Shoreline Reeds
 * - Dense sweeping meadows of Curved Bezier 3D Grass Tufts + Colorful Wildflower Pockets
 * - Moss-capped Craggy Boulders & Traditional Stone-Arch Bridges (`石拱桥`) spanning settlement rivers!
 */
export function buildRichFloraAndBridgeSector(
  cellIdxLon: number,
  cellIdxLat: number,
  maps: GeneratedGlobeMaps,
  anchors: AnchorStamp[],
  settlementVecs: THREE.Vector3[],
  windMatsOut: THREE.MeshStandardMaterial[],
  patchCenterLon?: number,
  patchCenterLat?: number
): THREE.Group {
  const group = new THREE.Group();
  const centerLon = cellIdxLon * 4.0;
  const centerLat = cellIdxLat * 4.0;
  if (Math.abs(centerLat) > 76) return group;

  let seed = ((cellIdxLon * 73856093) ^ (cellIdxLat * 19349663) ^ 0x85ebca6b) >>> 0;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const geos = getOrBuildFloraGeometries();
  const imgW = maps.imageData.width;
  const imgH = maps.imageData.height;
  const pix = maps.imageData.data;

  interface InstRec {
    pos: THREE.Vector3;
    scale: number;
    rot: number;
    col: THREE.Color;
  }
  const oaks: InstRec[] = [];
  const pines: InstRec[] = [];
  const peaches: InstRec[] = [];
  const willows: InstRec[] = [];
  const reeds: InstRec[] = [];
  const grasses: InstRec[] = [];
  const flowers: InstRec[] = [];
  const rocks: InstRec[] = [];

  const flowerPalette = [
    new THREE.Color('#fef08a'), // Sunlit golden buttercup
    new THREE.Color('#ffffff'), // Crisp meadow daisy
    new THREE.Color('#d946ef'), // NMS signature ridge magenta-violet!
    new THREE.Color('#fb7185'), // Wild crimson-rose blossom
    new THREE.Color('#38bdf8'), // Spirit-azure valleybell
  ];

  // Precompute bridge positions in this sector so trees never obscure bridges!
  const bridgeVecs: THREE.Vector3[] = [];
  for (const a of anchors) {
    if (a.hasRiver === false) continue;
    if (Math.abs(a.lon - centerLon) <= 2.2 && Math.abs(a.lat - centerLat) <= 2.2) {
      const bLat = a.lat + 0.78;
      const bSample = sampleLocalLandscapeRadius(maps, a.lon, bLat, anchors, patchCenterLon, patchCenterLat);
      if (!bSample.isOcean && bSample.riverFactor > 0.25) {
        bridgeVecs.push(lonLatToVector3(a.lon, bLat, bSample.waterLevelR + 0.03));
      }
    }
  }

  // Sample 1,650 ecological micro-sites across this 4°x4° sector!
  for (let i = 0; i < 1650; i++) {
    const lon = centerLon + (rand() - 0.5) * 4.05;
    const lat = Math.max(-75, Math.min(75, centerLat + (rand() - 0.5) * 4.05));
    if (lon < -180 || lon > 180) continue;

    // Keep flora strictly within the high-res 192x192 local terrain patch radius (<= 5.6°) so zero items spawn over coarse outer mesh!
    if (patchCenterLon !== undefined && patchCenterLat !== undefined) {
      const cosP = Math.max(0.22, Math.cos((patchCenterLat * Math.PI) / 180));
      const dPatch = Math.hypot((((lon - patchCenterLon + 540) % 360) - 180) * cosP, lat - patchCenterLat);
      if (dPatch > 5.6) continue;
    }

    const u = (((lon + 180) / 360) % 1 + 1) % 1;
    const v = Math.max(0, Math.min(0.9999, (90 - lat) / 180));
    const gx = Math.min(maps.gridW - 1, Math.floor(u * maps.gridW));
    const gy = Math.min(maps.gridH - 1, Math.floor(v * maps.gridH));
    const macroElev = maps.heightGrid[gy * maps.gridW + gx];
    if (macroElev <= 0.014) continue;

    // Also check macro heightGrid slope so coastal/alpine cliff drop-offs never get floating scatter!
    const gxL = (gx - 1 + maps.gridW) % maps.gridW;
    const gxR = (gx + 1) % maps.gridW;
    const gyU = Math.max(0, gy - 1);
    const gyD = Math.min(maps.gridH - 1, gy + 1);
    const macroSlope = Math.hypot(
      maps.heightGrid[gy * maps.gridW + gxR] - maps.heightGrid[gy * maps.gridW + gxL],
      maps.heightGrid[gyD * maps.gridW + gx] - maps.heightGrid[gyU * maps.gridW + gx]
    );
    if (macroSlope > 0.045) continue;

    const landSample = sampleLocalLandscapeRadius(maps, lon, lat, anchors, patchCenterLon, patchCenterLat);
    if (landSample.isOcean) continue;

    // 4-tap local 3D slope check -> keeps trees & boulders OFF steep cliff faces!
    const rE = sampleLocalLandscapeRadius(maps, lon + 0.045, lat, anchors, patchCenterLon, patchCenterLat).radius;
    const rW = sampleLocalLandscapeRadius(maps, lon - 0.045, lat, anchors, patchCenterLon, patchCenterLat).radius;
    const rN = sampleLocalLandscapeRadius(maps, lon, lat + 0.045, anchors, patchCenterLon, patchCenterLat).radius;
    const rS = sampleLocalLandscapeRadius(maps, lon, lat - 0.045, anchors, patchCenterLon, patchCenterLat).radius;
    const localSlope3D = Math.hypot(rE - rW, rN - rS);
    if (localSlope3D > 0.072) continue;

    // Embed roots firmly onto the +0.025 terrain patch surface!
    const surfR = landSample.radius + 0.016;
    const pos = lonLatToVector3(lon, lat, surfR);

    // Distance to nearest bridge so bridges & river crossings stay open & picturesque!
    let minBridgeDistSq = 999;
    for (let bIdx = 0; bIdx < bridgeVecs.length; bIdx++) {
      const bd2 = pos.distanceToSquared(bridgeVecs[bIdx]);
      if (bd2 < minBridgeDistSq) minBridgeDistSq = bd2;
    }

    // Shoreline reeds right along shallow water margins (riverFactor 0.14..0.36)!
    if (landSample.riverFactor > 0.14 && landSample.riverFactor < 0.36) {
      if (minBridgeDistSq > 0.16 && rand() < 0.52) {
        reeds.push({
          pos: lonLatToVector3(lon, lat, surfR - 0.012),
          scale: 0.78 + rand() * 0.45,
          rot: rand() * Math.PI * 2,
          col: new THREE.Color().setRGB(0.88 + rand() * 0.2, 0.95 + rand() * 0.15, 0.80),
        });
      }
      continue;
    }
    if (landSample.riverFactor >= 0.36) continue; // Open flowing river channel!

    // Keep trees/rocks well outside town/village perimeters so architecture & walls shine clearly!
    let minTownDistSq = 999;
    for (let k = 0; k < settlementVecs.length; k++) {
      const d2 = pos.distanceToSquared(settlementVecs[k]);
      if (d2 < minTownDistSq) minTownDistSq = d2;
    }
    if (minTownDistSq < 0.55) continue; // Inside town streets & farmlands

    const px = Math.min(imgW - 1, Math.floor(u * imgW));
    const py = Math.min(imgH - 1, Math.floor(v * imgH));
    const o = (py * imgW + px) * 4;
    const r = pix[o],
      g = pix[o + 1],
      b = pix[o + 2];

    const isLush = g >= r * 0.82 && g > b + 4 && r < 188;
    const isSnow = r > 202 && g > 205 && b > 208;
    const isArid = r > g + 18 && r > b + 32;
    const nearRiverbank = landSample.riverFactor > 0.02 && landSample.riverFactor <= 0.14;

    if (isLush && !isSnow) {
      // 1. Dense Velvety 3D Grass Meadow Tufts across open hillsides & riverbanks!
      const grassTone = 0.80 + rand() * 0.42;
      grasses.push({
        pos,
        scale: (nearRiverbank ? 1.25 : 0.90) + rand() * 0.55,
        rot: rand() * Math.PI * 2,
        col: new THREE.Color().setRGB(0.82 * grassTone, 1.06 * grassTone, 0.74 * grassTone),
      });

      // 2. Natural Groundcover Pockets of Delicate Wildflowers!
      const patchSignal = noise3Local(lon * 3.8, lat * 3.8, 11.4);
      if (patchSignal > 0.52 || (nearRiverbank && rand() < 0.65)) {
        const palIdx = Math.floor((patchSignal * 17 + rand() * 1.5) % flowerPalette.length);
        flowers.push({
          pos,
          scale: 0.80 + rand() * 0.55,
          rot: rand() * Math.PI * 2,
          col: flowerPalette[palIdx],
        });
      }

      // 3. Proportioned Multi-Species Tree Groves (~0.45x scale so trees match house/hill scale & leave open meadows!)
      const groveNoise = noise3Local(lon * 2.8, lat * 2.8, 5.7);
      const canPlaceTree =
        minTownDistSq > 2.35 &&
        minBridgeDistSq > 0.36 &&
        localSlope3D < 0.095 &&
        landSample.riverFactor < 0.08;

      if (canPlaceTree && ((groveNoise > 0.54 && rand() < 0.36) || (nearRiverbank && rand() < 0.22))) {
        const shade = 0.84 + rand() * 0.34;
        const treeScale = 0.42 + rand() * 0.28; // Natural height ~0.22..0.38 units (matches 1-2 story buildings!)
        if (nearRiverbank) {
          willows.push({
            pos,
            scale: treeScale * 1.08,
            rot: rand() * Math.PI * 2,
            col: new THREE.Color().setRGB(0.88 * shade, shade * 1.04, 0.80 * shade),
          });
        } else if (minTownDistSq < 8.5 && rand() < 0.42) {
          peaches.push({
            pos,
            scale: treeScale,
            rot: rand() * Math.PI * 2,
            col: new THREE.Color().setRGB(shade, shade * 0.92, shade * 0.96),
          });
        } else if (macroElev > 0.20 || landSample.hillOffset > 0.42 || Math.abs(lat) > 38) {
          pines.push({
            pos,
            scale: treeScale * 1.12,
            rot: rand() * Math.PI * 2,
            col: new THREE.Color().setRGB(0.85 * shade, shade, 0.90 * shade),
          });
        } else {
          oaks.push({
            pos,
            scale: treeScale,
            rot: rand() * Math.PI * 2,
            col: new THREE.Color().setRGB(0.90 * shade, shade, 0.82 * shade),
          });
        }
      }
    } else if (isSnow && minTownDistSq > 1.8 && localSlope3D < 0.09 && rand() < 0.26) {
      // Frost-dusted alpine pines & low magenta alpine heather in snow saddles (never on sheer cliffs!)
      if (rand() < 0.58) {
        pines.push({
          pos,
          scale: 0.38 + rand() * 0.26,
          rot: rand() * Math.PI * 2,
          col: new THREE.Color('#dbeafe'),
        });
      } else {
        flowers.push({
          pos,
          scale: 0.85 + rand() * 0.45,
          rot: rand() * Math.PI * 2,
          col: new THREE.Color('#c026d3'),
        });
      }
    } else if (isArid && minTownDistSq > 1.5 && localSlope3D < 0.095 && rand() < 0.30) {
      grasses.push({
        pos,
        scale: 0.75 + rand() * 0.45,
        rot: rand() * Math.PI * 2,
        col: new THREE.Color('#d4a359'),
      });
      if (localSlope3D < 0.075 && rand() < 0.32) {
        rocks.push({
          pos: lonLatToVector3(lon, lat, surfR - 0.035),
          scale: 0.45 + rand() * 0.48,
          rot: rand() * Math.PI * 2,
          col: new THREE.Color('#a8896c'),
        });
      }
    }

    if (!isArid && minTownDistSq > 1.8 && localSlope3D < 0.075 && rand() < 0.045) {
      rocks.push({
        pos: lonLatToVector3(lon, lat, surfR - 0.035),
        scale: 0.42 + rand() * 0.48,
        rot: rand() * Math.PI * 2,
        col: new THREE.Color(isLush ? '#576858' : '#78716c'),
      });
    }
  }

  const dummy = new THREE.Object3D();
  const up = new THREE.Vector3(0, 1, 0);

  const addInstanced = (
    geo: THREE.BufferGeometry,
    list: InstRec[],
    swayAmp: number,
    roughness = 0.84,
    doubleSided = false
  ) => {
    if (list.length === 0) return;
    const mat =
      swayAmp > 0
        ? createWindSwayMaterial(swayAmp, roughness, doubleSided)
        : new THREE.MeshStandardMaterial({ vertexColors: true, roughness });
    if (swayAmp > 0) windMatsOut.push(mat);
    const inst = new THREE.InstancedMesh(geo, mat, list.length);
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      dummy.position.copy(it.pos);
      dummy.quaternion.setFromUnitVectors(up, it.pos.clone().normalize());
      dummy.rotateY(it.rot);
      dummy.scale.setScalar(it.scale);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
      inst.setColorAt(i, it.col);
    }
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    group.add(inst);
  };

  addInstanced(geos.oakTree, oaks, 0.018);
  addInstanced(geos.pineTree, pines, 0.013);
  addInstanced(geos.peachTree, peaches, 0.020);
  addInstanced(geos.willowTree, willows, 0.028);
  addInstanced(geos.riverReed, reeds, 0.042, 0.78);
  addInstanced(geos.grassTuft, grasses, 0.058, 0.74, true);
  addInstanced(geos.flowerCluster, flowers, 0.048, 0.70);

  if (rocks.length > 0) {
    const rockGeo = colorizeGeo(new THREE.DodecahedronGeometry(0.088, 0), '#ffffff', 0.2);
    addInstanced(rockGeo, rocks, 0, 0.92);
  }

  // Place a scenic 3D Curved Stone-Arch Bridge (`石拱桥`) across the settlement river next to any river anchor inside this sector!
  for (const a of anchors) {
    if (a.hasRiver === false) continue;
    if (Math.abs(a.lon - centerLon) <= 2.0 && Math.abs(a.lat - centerLat) <= 2.0) {
      const bLat = a.lat + 0.78;
      const bSample = sampleLocalLandscapeRadius(maps, a.lon, bLat, anchors, patchCenterLon, patchCenterLat);
      if (!bSample.isOcean && bSample.riverFactor > 0.25) {
        const bridgePos = lonLatToVector3(a.lon, bLat, bSample.waterLevelR + 0.03);
        const bGroup = new THREE.Group();
        bGroup.position.copy(bridgePos);
        bGroup.quaternion.setFromUnitVectors(up, bridgePos.clone().normalize());

        const stoneMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.72 });
        const timberMat = new THREE.MeshStandardMaterial({ color: '#9a6b3b', roughness: 0.82 });

        // Curved 9-segment stone-and-timber arch bridge spanning cleanly bank-to-bank across the wider river!
        for (let s = -4; s <= 4; s++) {
          const z = s * 0.088;
          const archY = Math.cos((s / 4.5) * (Math.PI * 0.5)) * 0.105;
          const segDeck = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.028, 0.096), timberMat);
          segDeck.position.set(0, archY + 0.016, z);
          segDeck.rotation.x = Math.sin((s / 4.5) * (Math.PI * 0.5)) * 0.22;
          bGroup.add(segDeck);

          const postL = new THREE.Mesh(new THREE.BoxGeometry(0.020, 0.062, 0.022), stoneMat);
          postL.position.set(-0.068, archY + 0.052, z);
          const postR = postL.clone();
          postR.position.set(0.068, archY + 0.052, z);
          bGroup.add(postL, postR);
        }
        group.add(bGroup);
      }
    }
  }

  return group;
}

/**
 * 5. High-Resolution Close-Up 3D Terrain-Hugging Roads & Territorial Borders (`cs.altitude < 30`)!
 * Samples `sampleLocalLandscapeRadius` at fine ~0.08° steps so inter-city & town-to-village lines
 * climb smoothly OVER sculpted 3D hills, valleys, and river surfaces without EVER burying underground!
 */
export function buildLocal3DRoadsAndBorders(
  world: WorldModel,
  maps: GeneratedGlobeMaps,
  anchors: AnchorStamp[],
  patchCenterLon: number,
  patchCenterLat: number
): { localMajorRoads: THREE.LineSegments; localFeederRoads: THREE.LineSegments; localBorders: THREE.LineSegments } {
  const isPlanetary = Boolean(world.super_domains && world.super_domains.length > 0);
  const nodeById = new Map(world.map_nodes.map((n) => [n.node_id, n]));

  const majorPos: number[] = [];
  const majorCol: number[] = [];
  const feederPos: number[] = [];
  const feederCol: number[] = [];
  const borderPos: number[] = [];
  const borderCol: number[] = [];

  const drawn = new Set<string>();
  const goldRoad = new THREE.Color('#fbbf24');
  const seaLane = new THREE.Color('#38bdf8');
  const dirtPath = new THREE.Color('#e7cfa1');

  const sampleElevatedRoadR = (lon: number, lat: number, lift: number) => {
    const s = sampleLocalLandscapeRadius(maps, lon, lat, anchors, patchCenterLon, patchCenterLat);
    // Clear both sculpted 3D ground (+0.025 patch offset) AND 3D river/lake water surface!
    const surfTop = Math.max(s.radius + 0.025, s.riverFactor > 0.08 || s.isOcean ? s.waterLevelR + 0.045 : 0);
    // Add extra crest clearance beyond the 192x192 patch (> 4.5°) where coarse 512x256 facets take over
    const dPatch = Math.hypot((((lon - patchCenterLon + 540) % 360) - 180), lat - patchCenterLat);
    const farBoost = dPatch > 4.5 ? 0.15 : 0.0;
    // Slight 4-tap micro-crest envelope so grazing hillside segments never clip into steep slopes!
    const rN = sampleLocalLandscapeRadius(maps, lon, lat + 0.035, anchors, patchCenterLon, patchCenterLat).radius + 0.025;
    const rE = sampleLocalLandscapeRadius(maps, lon + 0.035, lat, anchors, patchCenterLon, patchCenterLat).radius + 0.025;
    return Math.max(surfTop, (surfTop + Math.max(rN, rE)) * 0.5) + lift + farBoost;
  };

  const pushLocalRoad = (
    outP: number[],
    outC: number[],
    lonA: number,
    latA: number,
    lonB: number,
    latB: number,
    col: THREE.Color,
    lift: number
  ) => {
    const vA = lonLatToVector3(lonA, latA, 1).normalize();
    const vB = lonLatToVector3(lonB, latB, 1).normalize();
    const chordDeg = THREE.MathUtils.radToDeg(Math.acos(Math.max(-1, Math.min(1, vA.dot(vB)))));
    // Ultra-fine 0.08° step inside local 3D hills so roads contour smoothly over every hill crest!
    const steps = Math.max(12, Math.min(360, Math.ceil(chordDeg / 0.085)));

    let prev: THREE.Vector3 | null = null;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const dir = new THREE.Vector3().lerpVectors(vA, vB, t).normalize();
      const lat = 90 - THREE.MathUtils.radToDeg(Math.acos(Math.max(-1, Math.min(1, dir.y))));
      const lon = THREE.MathUtils.radToDeg(Math.atan2(dir.z, -dir.x)) - 180;

      // Only emit segments within 36° of camera focus for crisp speed
      const dFocus = Math.hypot((((lon - patchCenterLon + 540) % 360) - 180), lat - patchCenterLat);
      if (dFocus > 36) {
        prev = null;
        continue;
      }

      const r = sampleElevatedRoadR(lon, lat, lift);
      const pt = lonLatToVector3(lon, lat, r);
      if (prev) {
        outP.push(prev.x, prev.y, prev.z, pt.x, pt.y, pt.z);
        outC.push(col.r, col.g, col.b, col.r, col.g, col.b);
      }
      prev = pt;
    }
  };

  for (const node of world.map_nodes) {
    const llA = worldXYToLonLat(node.x, node.y, isPlanetary);
    for (const conn of node.connected_nodes || []) {
      const target = nodeById.get(conn.target_id);
      if (!target) continue;
      const key =
        node.node_id < target.node_id ? `${node.node_id}__${target.node_id}` : `${target.node_id}__${node.node_id}`;
      if (drawn.has(key)) continue;
      drawn.add(key);

      const llB = worldXYToLonLat(target.x, target.y, isPlanetary);
      // Skip connections completely on the far side of the globe (> 45° away from both endpoints)
      const dA = Math.hypot((((llA.lon - patchCenterLon + 540) % 360) - 180), llA.lat - patchCenterLat);
      const dB = Math.hypot((((llB.lon - patchCenterLon + 540) % 360) - 180), llB.lat - patchCenterLat);
      if (dA > 48 && dB > 48) continue;

      const isSub = Boolean(node.parent_node_id || target.parent_node_id);
      if (isSub) {
        pushLocalRoad(feederPos, feederCol, llA.lon, llA.lat, llB.lon, llB.lat, dirtPath, 0.085);
      } else {
        const isSea =
          node.biome === 'cangming_island' || target.biome === 'cangming_island' || conn.travel_hours >= 200;
        pushLocalRoad(majorPos, majorCol, llA.lon, llA.lat, llB.lon, llB.lat, isSea ? seaLane : goldRoad, 0.115);
      }
    }
  }

  const provinces = world.geography ? [] : world.map_nodes.filter((n) => !n.parent_node_id);
  const humanBorderCol = new THREE.Color('#7dd3fc');
  const alienBorderCol = new THREE.Color('#fda4af');
  for (const prov of provinces) {
    const centerLL = worldXYToLonLat(prov.x, prov.y, isPlanetary);
    if (Math.hypot((((centerLL.lon - patchCenterLon + 540) % 360) - 180), centerLL.lat - patchCenterLat) > 26) continue;
    const segs = 64;
    const radDeg = prov.biome === 'cangming_island' ? 3.8 : 5.4;
    const col = prov.province_suffix === '境' ? alienBorderCol : humanBorderCol;

    let prevPt: THREE.Vector3 | null = null;
    let prevOnLand = true;
    for (let i = 0; i <= segs; i++) {
      const ang = (i / segs) * Math.PI * 2;
      const lat = Math.max(-72, Math.min(78, centerLL.lat + Math.sin(ang) * radDeg * 0.85));
      const cosLat = Math.max(0.28, Math.cos((lat * Math.PI) / 180));
      const lon = centerLL.lon + (Math.cos(ang) * radDeg) / cosLat;

      const u = (((lon + 180) / 360) % 1 + 1) % 1;
      const v = Math.max(0, Math.min(0.9999, (90 - lat) / 180));
      const gx = Math.min(maps.gridW - 1, Math.floor(u * maps.gridW));
      const gy = Math.min(maps.gridH - 1, Math.floor(v * maps.gridH));
      const onLand = prov.biome === 'cangming_island' || maps.heightGrid[gy * maps.gridW + gx] > 0;

      const r = sampleElevatedRoadR(lon, lat, 0.095);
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
    const ls = new THREE.LineSegments(g, m);
    ls.renderOrder = 2;
    return ls;
  };

  return {
    localMajorRoads: makeLines(majorPos, majorCol, 0.86),
    localFeederRoads: makeLines(feederPos, feederCol, 0.62),
    localBorders: makeLines(borderPos, borderCol, 0.42),
  };
}
