import { GeographyPanel } from './GeographyPanel';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  Building2,
  Cloud,
  Compass,
  Globe,
  ImagePlus,
  Layers,
  Mountain,
  Search,
  ShieldAlert,
  Users,
} from 'lucide-react';
import type {
  Character,
  MapNode,
  NodeScaleType,
  RelationFilterMode,
  RelationshipEdge,
  WorldModel,
} from '../types/world';
import type { ResolvedCharState } from '../engine/spatialEngine';
import { resolveNodeScale } from '../engine/terrainRenderer';
import {
  applyBiomePackToMaterial,
  createAtmosphereHaloMaterial,
  createCloudShaderMaterial,
  createPlanetShaderMaterial,
  getOrBuildPlanetGlobeMaps,
  GLOBE_RADIUS,
  loadDefaultPlanetBaseImage,
  loadTaggedBiomeTexturePack,
  lonLatToVector3,
  sampleSurfaceRadiusAtLonLat,
  SPHERICAL_DOMAIN_CENTERS,
  worldXYToLonLat,
} from '../engine/planetGlobeTextures';
import { snapWorldNodesToCanvasPixels } from '../engine/biomePixelSnapper';
import {
  buildMicro3DSettlementMesh,
  buildSettlementInstancedGroup,
  buildSphericalRoadsAndBorders,
  computeElevated3DArcPoints,
  createStarfield,
  getEdgeHexColor,
} from '../engine/globeVectorAndMicro3D';
import {
  type AnchorStamp,
  buildLocal3DRoadsAndBorders,
  buildLocal3DTerrainAndWaterPatch,
  buildRichFloraAndBridgeSector,
  createAtmosphericSkyDome,
  LOCAL_PATCH_DISCARD_DEG,
  sampleLocalLandscapeRadius,
} from '../engine/localLandscapeAndFlora3D';
import type { BiomeTexturePack } from '../engine/biomeSplatMaterials';

interface WorldCanvasProps {
  world: WorldModel;
  tickIndex: number;
  protagonistId: string;
  selectedCharId: string | null;
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  charStates: Map<string, ResolvedCharState>;
  hoursFromProtagonist: Map<string, number>;
  reachabilityHorizonHours: number;
  onChangeHorizon: (h: number) => void;
  relationMode: RelationFilterMode;
  onChangeRelationMode: (m: RelationFilterMode) => void;
  showSkeletons: boolean;
  onToggleSkeletons: () => void;
  showIsolationZone: boolean;
  onToggleIsolationZone: () => void;
  onSelectChar: (charId: string | null) => void;
  onSelectNode: (nodeId: string | null) => void;
  onSelectEdge: (edgeId: string | null) => void;
  onMoveNodePosition?: (nodeId: string, x: number, y: number) => void;
  onChangeGeography?: (geo: NonNullable<WorldModel["geography"]>) => void;
  onAutoSnapWorld?: (snapped: WorldModel) => void;
}

type HoverTarget =
  | { kind: 'char'; id: string; sx: number; sy: number }
  | { kind: 'node'; id: string; sx: number; sy: number }
  | { kind: 'edge'; id: string; sx: number; sy: number }
  | null;

function getCharTierRank(char: Character, isProtagonist: boolean): 'major' | 'medium' | 'minor' {
  if (isProtagonist) return 'major';
  if (char.role_tier === 'major_antagonist' || char.role_tier === 'faction_leader') return 'major';
  if (char.role_tier === 'supporting' || char.role_tier === 'hidden_antagonist') return 'medium';
  return 'minor';
}

function getRoleColorHex(char: Character, status: string, isProtagonist: boolean): string {
  if (status === 'deceased') return '#475569';
  if (isProtagonist) return '#38bdf8';
  switch (char.role_tier) {
    case 'major_antagonist':
      return '#fb7185';
    case 'hidden_antagonist':
      return '#c084fc';
    case 'faction_leader':
      return '#fbbf24';
    case 'supporting':
      return '#34d399';
    default:
      return status === 'skeleton' ? '#94a3b8' : '#e2e8f0';
  }
}

const SCALE_LABELS: Record<NodeScaleType, string> = {
  domain_capital: '域首府大州',
  continent_hub: '州 / 国 / 境主城',
  town: '宗门 / 城镇',
  village: '凡人聚落 (放大见3D屋舍农田)',
  lair_dungeon: '妖巢 / 上古秘境 (放大见3D残阵)',
};

function shortestDeltaLon(fromLon: number, toLon: number): number {
  let d = ((toLon - fromLon + 540) % 360) - 180;
  if (d < -180) d += 360;
  return d;
}

export const WorldCanvas: React.FC<WorldCanvasProps> = ({
  world,
  tickIndex,
  protagonistId,
  selectedCharId,
  selectedNodeId,
  selectedEdgeId,
  charStates,
  hoursFromProtagonist,
  reachabilityHorizonHours,
  onChangeHorizon,
  relationMode,
  onChangeRelationMode,
  showSkeletons,
  onToggleSkeletons,
  showIsolationZone: _showIsolationZone,
  onToggleIsolationZone: _onToggleIsolationZone,
  onSelectChar,
  onSelectNode,
  onSelectEdge,
  onAutoSnapWorld, onChangeGeography,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const webglMountRef = useRef<HTMLDivElement>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null);
  const textureInputRef = useRef<HTMLInputElement>(null);

  const [hoverTarget, setHoverTarget] = useState<HoverTarget>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showClouds, setShowClouds] = useState(true);
  const [showSubLocations, setShowSubLocations] = useState(true);
  const [hudTelemetry, setHudTelemetry] = useState({ alt: 165, tiltDeg: 0, lon: 15, lat: 18 });

  const [defaultPaintedImg, setDefaultPaintedImg] = useState<HTMLImageElement | null>(null);
  const [customUploadedImg, setCustomUploadedImg] = useState<{ img: HTMLImageElement; key: string } | null>(null);
  const [textureMode, setTextureMode] = useState<'painted' | 'procedural' | 'custom'>('painted');

  useEffect(() => {
    let mounted = true;
    loadDefaultPlanetBaseImage().then((img) => {
      if (!mounted) return;
      if (img) {
        setDefaultPaintedImg(img);
      } else {
        setTextureMode('procedural');
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const isPlanetary = Boolean(world.super_domains && world.super_domains.length > 0);

  const activeSourceImage =
    textureMode === 'custom' && customUploadedImg
      ? customUploadedImg.img
      : textureMode === 'painted' && defaultPaintedImg
      ? defaultPaintedImg
      : null;

  const activeSourceKey =
    textureMode === 'custom' && customUploadedImg
      ? customUploadedImg.key
      : textureMode === 'painted' && defaultPaintedImg
      ? 'planet_base_webp_uv_v4'
      : 'procedural_uv_v4';

  const globeMaps = useMemo(
    () => getOrBuildPlanetGlobeMaps(world, activeSourceImage, activeSourceKey),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [world.world_id, world.geography, activeSourceImage, activeSourceKey]
  );

  // Automatically validate pixel RGB land/ocean masks & snap all 8 Super-Domains, 60 Provinces & 1200+ Villages!
  const lastSnappedSigRef = useRef<string>('');
  useEffect(() => {
    if (!isPlanetary || !onAutoSnapWorld) return;
    // Wait until default painted image finishes loading before first snap when in painted mode
    if (textureMode === 'painted' && !defaultPaintedImg) return;

    const snapSig = `${world.world_id}_${world.meta.updated_at}_${world.map_nodes.length}_${globeMaps.sourceKey}`;
    if (lastSnappedSigRef.current === snapSig) return;
    lastSnappedSigRef.current = snapSig;

    const snapped = snapWorldNodesToCanvasPixels(world, globeMaps.imageData);
    onAutoSnapWorld(snapped);
  }, [world, isPlanetary, globeMaps, textureMode, defaultPaintedImg, onAutoSnapWorld]);

  // Google-Earth Spherical Camera State Ref (runs at locked 60fps inside RAF without React re-render overhead!)
  const camStateRef = useRef({
    lon: 14,
    lat: 16,
    altitude: 168,
    targetAltitude: 168,
    heading: 0,
    targetHeading: 0,
    tilt: 0.0, // radians: 0 = nadir top-down, up to 1.24 rad (~71 deg oblique horizon view!)
    targetTilt: 0.0,
    velLon: 0,
    velLat: 0,
    flyAnim: null as null | {
      startTime: number;
      duration: number;
      fromLon: number;
      fromLat: number;
      toLon: number;
      toLat: number;
      fromAlt: number;
      toAlt: number;
      peakAlt: number;
      fromTilt: number;
      toTilt: number;
    },
  });

  // Smooth Fly-To helper (Parabolic Google-Earth trajectory!)
  const flyToLonLat = (toLon: number, toLat: number, toAlt: number, toTiltDeg?: number) => {
    const cs = camStateRef.current;
    cs.velLon = 0;
    cs.velLat = 0;
    const dLon = Math.abs(shortestDeltaLon(cs.lon, toLon));
    const dLat = Math.abs(toLat - cs.lat);
    const chordDeg = Math.hypot(dLon, dLat);
    const peakAlt = Math.min(210, Math.max(cs.altitude, toAlt) + chordDeg * 0.72);
    const nextTilt =
      toTiltDeg !== undefined ? THREE.MathUtils.degToRad(toTiltDeg) : cs.targetTilt;

    cs.flyAnim = {
      startTime: performance.now(),
      duration: Math.max(680, Math.min(1350, 620 + chordDeg * 6)),
      fromLon: cs.lon,
      fromLat: cs.lat,
      toLon,
      toLat,
      fromAlt: cs.altitude,
      toAlt,
      peakAlt,
      fromTilt: cs.tilt,
      toTilt: nextTilt,
    };
    cs.targetAltitude = toAlt;
    cs.targetTilt = nextTilt;
  };

  // Precompute spherical (lon, lat) for every character at current tick
  const targetCharSpherical = useMemo(() => {
    const nodeMap = new Map<string, MapNode>(world.map_nodes.map((n) => [n.node_id, n]));
    const grouped = new Map<string, ResolvedCharState[]>();
    for (const s of charStates.values()) {
      if (!showSkeletons && s.status === 'skeleton' && s.character.char_id !== selectedCharId) continue;
      let locId = s.locationId;
      const locNode = nodeMap.get(locId);
      if (!showSubLocations && locNode?.parent_node_id) {
        locId = locNode.parent_node_id;
      }
      if (!grouped.has(locId)) grouped.set(locId, []);
      grouped.get(locId)!.push(s);
    }

    const res = new Map<
      string,
      { lon: number; lat: number; rank: 'major' | 'medium' | 'minor'; colorHex: string }
    >();

    for (const [nodeId, list] of grouped.entries()) {
      const node = nodeMap.get(nodeId);
      if (!node) continue;
      const centerLL = worldXYToLonLat(node.x, node.y, isPlanetary);

      list.forEach((st, idx) => {
        const isProt = st.character.char_id === protagonistId;
        const rank = getCharTierRank(st.character, isProt);
        const angle = idx * 2.39996;
        const spreadDeg = 0.08 + Math.sqrt(idx + 1) * 0.11;
        const lat = Math.max(-84, Math.min(84, centerLL.lat + Math.sin(angle) * spreadDeg));
        const cosLat = Math.max(0.25, Math.cos((lat * Math.PI) / 180));
        const lon = centerLL.lon + (Math.cos(angle) * spreadDeg) / cosLat;

        res.set(st.character.char_id, {
          lon,
          lat,
          rank,
          colorHex: getRoleColorHex(st.character, st.status, isProt),
        });
      });
    }
    return res;
  }, [world.map_nodes, charStates, showSkeletons, showSubLocations, selectedCharId, protagonistId, isPlanetary]);

  // Auto Fly-To when selecting a character from the right Inspector Panel
  const prevSelCharRef = useRef<string | null>(selectedCharId);
  useEffect(() => {
    if (selectedCharId && selectedCharId !== prevSelCharRef.current) {
      prevSelCharRef.current = selectedCharId;
      const t = targetCharSpherical.get(selectedCharId);
      if (t && !camStateRef.current.flyAnim) {
        const destAlt = Math.min(camStateRef.current.altitude, 34);
        flyToLonLat(t.lon, t.lat, destAlt);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCharId]);

  // Visible Relationship Edges for 3D Glowing Arcs
  const visibleEdges = useMemo(() => {
    if (relationMode === 'none') return [];
    const focusId =
      hoverTarget?.kind === 'char' ? hoverTarget.id : selectedCharId || protagonistId;
    if (relationMode === 'selected_ego') {
      return world.relationships.filter((e) => e.source_id === focusId || e.target_id === focusId);
    }
    if (relationMode === 'protagonist_2hop') {
      const hop1 = new Set<string>([protagonistId]);
      for (const e of world.relationships) {
        if (e.source_id === protagonistId) hop1.add(e.target_id);
        if (e.target_id === protagonistId) hop1.add(e.source_id);
      }
      return world.relationships.filter((e) => hop1.has(e.source_id) || hop1.has(e.target_id));
    }
    if (relationMode === 'high_conflict') {
      return world.relationships.filter(
        (e) => e.objective_layer.conflict_potential >= 75 || e.subjective_layer.asymmetry_score >= 75
      );
    }
    return world.relationships.slice(0, 420);
  }, [world.relationships, relationMode, selectedCharId, protagonistId, hoverTarget]);

  const childStatsByProvince = useMemo(() => {
    const m = new Map<string, { villages: number; lairs: number }>();
    for (const n of world.map_nodes) {
      if (!n.parent_node_id) continue;
      const cur = m.get(n.parent_node_id) || { villages: 0, lairs: 0 };
      if (resolveNodeScale(n) === 'lair_dungeon') cur.lairs++;
      else cur.villages++;
      m.set(n.parent_node_id, cur);
    }
    return m;
  }, [world.map_nodes]);

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const items: { type: 'char' | 'node'; id: string; label: string; sub: string }[] = [];
    for (const n of world.map_nodes) {
      if (
        n.name.toLowerCase().includes(q) ||
        (n.super_domain || '').toLowerCase().includes(q) ||
        (n.ruling_faction || '').toLowerCase().includes(q)
      ) {
        items.push({ type: 'node', id: n.node_id, label: n.name, sub: n.region });
      }
      if (items.length >= 7) break;
    }
    for (const c of world.characters) {
      if (c.name.toLowerCase().includes(q) || c.faction.toLowerCase().includes(q)) {
        items.push({ type: 'char', id: c.char_id, label: c.name, sub: c.faction });
      }
      if (items.length >= 12) break;
    }
    return items.slice(0, 9);
  }, [searchQuery, world.map_nodes, world.characters]);

  // Refs shared with Three.js render loop
  const sceneRefs = useRef<{
    planetMat: THREE.ShaderMaterial | null;
    cloudMesh: THREE.Mesh | null;
    subSettlementGroup: THREE.Group | null;
    feederRoadsMesh: THREE.LineSegments | null;
    arcsGroup: THREE.Group | null;
    arcPulses: { points: THREE.Vector3[]; color: THREE.Color; speed: number; phase: number }[];
    pulsePointsMesh: THREE.Points | null;
    charInstancedMesh: THREE.InstancedMesh | null;
    micro3DGroup: THREE.Group | null;
    builtMicroCache: Map<string, THREE.Group>;
    liveCharVectors: Map<string, THREE.Vector3>;
    prevCharVectors: Map<string, THREE.Vector3>;
    nodeWorldVectors: Map<string, THREE.Vector3>;
    tickAnimStart: number;
    screenProjections: {
      nodes: Map<string, { sx: number; sy: number; visible: boolean }>;
      chars: Map<string, { sx: number; sy: number; visible: boolean; rank: 'major' | 'medium' | 'minor' }>;
      edges: Map<string, { sx: number; sy: number; visible: boolean }>;
    };
  }>({
    planetMat: null,
    cloudMesh: null,
    subSettlementGroup: null,
    feederRoadsMesh: null,
    arcsGroup: null,
    arcPulses: [],
    pulsePointsMesh: null,
    charInstancedMesh: null,
    micro3DGroup: null,
    builtMicroCache: new Map(),
    liveCharVectors: new Map(),
    prevCharVectors: new Map(),
    nodeWorldVectors: new Map(),
    tickAnimStart: performance.now(),
    screenProjections: {
      nodes: new Map(),
      chars: new Map(),
      edges: new Map(),
    },
  });

  // Trigger smooth spherical character movement & 3D arc interpolation when tickIndex changes
  useEffect(() => {
    const sr = sceneRefs.current;
    const snap = new Map<string, THREE.Vector3>();
    for (const [id, vec] of sr.liveCharVectors.entries()) {
      snap.set(id, vec.clone());
    }
    sr.prevCharVectors = snap;
    sr.tickAnimStart = performance.now();
  }, [tickIndex]);

  // Latest React props ref for zero-rebind Three.js loop
  const propsRef = useRef({
    world,
    protagonistId,
    selectedCharId,
    selectedNodeId,
    selectedEdgeId,
    hoverTarget,
    showClouds,
    showSubLocations,
    targetCharSpherical,
    visibleEdges,
    charStates,
    isPlanetary,
  });
  propsRef.current = {
    world,
    protagonistId,
    selectedCharId,
    selectedNodeId,
    selectedEdgeId,
    hoverTarget,
    showClouds,
    showSubLocations,
    targetCharSpherical,
    visibleEdges,
    charStates,
    isPlanetary,
  };

  // ====== INITIALIZE THREE.JS 3D PLANETARY ENGINE ======
  useEffect(() => {
    const mount = webglMountRef.current;
    const container = containerRef.current;
    if (!mount || !container) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#020611');

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.15,
      2200
    );

    // Lighting for 3D village roofs, city walls & markers
    const ambient = new THREE.AmbientLight('#cbd5e1', 1.15);
    const sunLight = new THREE.DirectionalLight('#fffbeb', 1.85);
    sunLight.position.set(260, 180, 250);
    scene.add(ambient, sunLight);

    // 1. Deep-Space Starfield + Low-Altitude Daytime/Dusk Atmospheric Sky Dome (No Man's Sky style!)
    const stars = createStarfield(950);
    scene.add(stars);

    const skyDomeMesh = createAtmosphericSkyDome();
    scene.add(skyDomeMesh);

    // 2. Displaced High-Subdivision 3D Planet Sphere (512x256 segments -> smooth 3D ridges at close zoom!)
    const planetGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 512, 256);
    const planetMat = createPlanetShaderMaterial(globeMaps);
    const planetMesh = new THREE.Mesh(planetGeo, planetMat);
    scene.add(planetMesh);

    // High-resolution close-up 3D Mountain/Valley/Riverbed & Flowing Water Patch Group
    const localLandscapeGroup = new THREE.Group();
    scene.add(localLandscapeGroup);
    let activePatchCenter: { lon: number; lat: number } | null = null;
    let activeLocalMat: THREE.ShaderMaterial | null = null;
    let activeWaterMat: THREE.ShaderMaterial | null = null;
    let activeLocalFeederRoads: THREE.LineSegments | null = null;
    let loadedBiomePack: BiomeTexturePack | null = null;

    let disposed = false;
    loadTaggedBiomeTexturePack().then((pack) => {
      if (!disposed) {
        loadedBiomePack = pack;
        applyBiomePackToMaterial(planetMat, pack);
        if (activeLocalMat) {
          applyBiomePackToMaterial(activeLocalMat, pack);
        }
      }
    });

    // 3. Tight Rayleigh Atmospheric Scatter Halo (1.062 safely clears all 3D mountain peaks with zero limb arc!)
    const atmosGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.062, 96, 64);
    const atmosMat = createAtmosphereHaloMaterial();
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    scene.add(atmosMesh);

    // 4. Toggleable Drifting 3D Billowing Cyclone Cloud Sphere (casts real-time surface drop-shadows!)
    const cloudGeo = new THREE.SphereGeometry(GLOBE_RADIUS + 4.35, 128, 64);
    const cloudMat = createCloudShaderMaterial(globeMaps.cloudMap);
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    scene.add(cloudMesh);

    // 5. Spherical Borders, Golden Imperial Roads & 1,260+ Settlements InstancedMeshes
    const { majorRoadsMesh, feederRoadsMesh, bordersMesh } = buildSphericalRoadsAndBorders(
      world,
      globeMaps
    );
    scene.add(majorRoadsMesh, feederRoadsMesh, bordersMesh);

    const { group: settlementsGroup, subGroup, nodeWorldVectors } = buildSettlementInstancedGroup(
      world,
      globeMaps
    );
    scene.add(settlementsGroup);

    // 6. Dynamic 3D Micro-Settlement Architectural Group (populated when zooming in < 26 alt!)
    const micro3DGroup = new THREE.Group();
    scene.add(micro3DGroup);

    // 7. Character Tokens InstancedMesh (up to 1,200 characters)
    const maxChars = Math.max(16, world.characters.length);
    const charGeo = new THREE.SphereGeometry(0.32, 10, 10);
    const charMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    const charInstancedMesh = new THREE.InstancedMesh(charGeo, charMat, maxChars);
    charInstancedMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(charInstancedMesh);

    // 8. 3D Glowing Arcs Group + Flowing Light Pulse Particles
    const arcsGroup = new THREE.Group();
    scene.add(arcsGroup);

    const maxPulses = 450;
    const pulseGeo = new THREE.BufferGeometry();
    pulseGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(maxPulses * 3), 3));
    pulseGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(maxPulses * 3), 3));

    // Radial soft-glow circular sprite so arc pulses NEVER become unmasked squares at close zoom!
    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = 32;
    spriteCanvas.height = 32;
    const sCtx = spriteCanvas.getContext('2d')!;
    const grad = sCtx.createRadialGradient(16, 16, 1, 16, 16, 15);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.4, 'rgba(255,255,255,0.65)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, 32, 32);
    const pulseSprite = new THREE.CanvasTexture(spriteCanvas);

    const pulseMat = new THREE.PointsMaterial({
      size: 7.5,
      sizeAttenuation: false,
      map: pulseSprite,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const pulsePointsMesh = new THREE.Points(pulseGeo, pulseMat);
    pulsePointsMesh.frustumCulled = false;
    scene.add(pulsePointsMesh);

    const sr = sceneRefs.current;
    sr.planetMat = planetMat;
    sr.cloudMesh = cloudMesh;
    sr.subSettlementGroup = subGroup;
    sr.feederRoadsMesh = feederRoadsMesh;
    sr.arcsGroup = arcsGroup;
    sr.pulsePointsMesh = pulsePointsMesh;
    sr.charInstancedMesh = charInstancedMesh;
    sr.micro3DGroup = micro3DGroup;
    sr.builtMicroCache.clear();
    sr.nodeWorldVectors = nodeWorldVectors;

    // Resize Observer
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Precompute settlement anchors & spatial helper for local 3D hills, terraces, rivers & bridges
    const denseWorld = world.map_nodes.length > 80;
    const allAnchors: AnchorStamp[] = world.map_nodes.map((n) => {
      const ll = worldXYToLonLat(n.x, n.y, isPlanetary);
      const isSub = Boolean(n.parent_node_id);
      return {
        lon: ll.lon,
        lat: ll.lat,
        isSub,
        hasRiver: !denseWorld || !isSub,
      };
    });
    const allSettlementVecs = Array.from(nodeWorldVectors.values());
    const floraSectorCache = new Map<string, { group: THREE.Group; windMats: THREE.MeshStandardMaterial[] }>();
    let activeWindMats: THREE.MeshStandardMaterial[] = [];

    const getNearAnchors = (cLon: number, cLat: number, span = 15.0): AnchorStamp[] => {
      const res: AnchorStamp[] = [];
      for (let i = 0; i < allAnchors.length; i++) {
        const a = allAnchors[i];
        const dLon = Math.abs((((a.lon - cLon + 540) % 360) - 180));
        const dLat = Math.abs(a.lat - cLat);
        if (dLon <= span && dLat <= span) res.push(a);
      }
      return res;
    };

    // Track last arc rebuild signature so we rebuild 3D arc geometry only during motion or selection change
    let lastArcSig = '';
    let lastMicroFocusKey = '';
    let telemetryCounter = 0;
    const dummy = new THREE.Object3D();

    let rafId = 0;
    const animate = (now: number) => {
      const p = propsRef.current;
      const cs = camStateRef.current;
      const tSec = now * 0.001;

      // 1. Update Camera Physics (Parabolic Fly-To OR Damped Inertia + Smooth Zoom/Tilt)
      if (cs.flyAnim) {
        const fa = cs.flyAnim;
        const rawT = Math.min(1, (now - fa.startTime) / fa.duration);
        const ease = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;
        const dLon = shortestDeltaLon(fa.fromLon, fa.toLon);
        cs.lon = fa.fromLon + dLon * ease;
        if (cs.lon > 180) cs.lon -= 360;
        if (cs.lon < -180) cs.lon += 360;
        cs.lat = fa.fromLat + (fa.toLat - fa.fromLat) * ease;

        // Parabolic lift mid-flight!
        const parabola = 4 * ease * (1 - ease);
        const linearAlt = fa.fromAlt + (fa.toAlt - fa.fromAlt) * ease;
        cs.altitude = linearAlt + (fa.peakAlt - Math.max(fa.fromAlt, fa.toAlt)) * parabola;
        cs.tilt = fa.fromTilt + (fa.toTilt - fa.fromTilt) * ease;

        if (rawT >= 1) {
          cs.altitude = fa.toAlt;
          cs.targetAltitude = fa.toAlt;
          cs.tilt = fa.toTilt;
          cs.targetTilt = fa.toTilt;
          cs.flyAnim = null;
        }
      } else {
        cs.lon += cs.velLon;
        cs.lat = Math.max(-83, Math.min(83, cs.lat + cs.velLat));
        if (cs.lon > 180) cs.lon -= 360;
        if (cs.lon < -180) cs.lon += 360;
        cs.velLon *= 0.91;
        cs.velLat *= 0.91;
        if (Math.abs(cs.velLon) < 0.0002) cs.velLon = 0;
        if (Math.abs(cs.velLat) < 0.0002) cs.velLat = 0;

        cs.altitude += (cs.targetAltitude - cs.altitude) * 0.14;
        cs.tilt += (cs.targetTilt - cs.tilt) * 0.14;
        cs.heading += (cs.targetHeading - cs.heading) * 0.15;
      }

      // Compute Google-Earth Spherical Surface Tangent Frame at (cs.lon, cs.lat)
      const focusSurfR = sampleSurfaceRadiusAtLonLat(globeMaps, cs.lon, cs.lat);
      const focusPos = lonLatToVector3(cs.lon, cs.lat, focusSurfR);
      const upVec = focusPos.clone().normalize();

      const worldY = new THREE.Vector3(0, 1, 0);
      const northVec = worldY
        .clone()
        .sub(upVec.clone().multiplyScalar(worldY.dot(upVec)))
        .normalize();
      const eastVec = new THREE.Vector3().crossVectors(northVec, upVec).normalize();

      const forwardHoriz = northVec
        .clone()
        .multiplyScalar(Math.cos(cs.heading))
        .add(eastVec.clone().multiplyScalar(Math.sin(cs.heading)))
        .normalize();

      // Smoothly relax tilt toward 0 when way out in deep space (>110 alt) so full globe stays centered
      const spaceTiltAtten = Math.min(1, Math.max(0, (125 - cs.altitude) / 55));
      const effTilt = cs.tilt * spaceTiltAtten;

      const camOffset = upVec
        .clone()
        .multiplyScalar(cs.altitude * Math.cos(effTilt))
        .sub(forwardHoriz.clone().multiplyScalar(cs.altitude * Math.sin(effTilt)));

      const desiredCamPos = focusPos.clone().add(camOffset);
      // Terrain collision floor so oblique camera never clips inside adjacent 3D mountains or hills
      const camDir = desiredCamPos.clone().normalize();
      const camLat = 90 - THREE.MathUtils.radToDeg(Math.acos(Math.max(-1, Math.min(1, camDir.y))));
      const camLon = THREE.MathUtils.radToDeg(Math.atan2(camDir.z, -camDir.x)) - 180;
      const baseCamR = sampleSurfaceRadiusAtLonLat(globeMaps, camLon, camLat);
      const localCamR =
        cs.altitude < 34
          ? sampleLocalLandscapeRadius(
              globeMaps,
              camLon,
              camLat,
              getNearAnchors(camLon, camLat, 6.0),
              activePatchCenter?.lon,
              activePatchCenter?.lat
            ).radius + 0.025
          : baseCamR;
      const minSafeR = Math.max(baseCamR, localCamR) + 0.48;
      if (desiredCamPos.length() < minSafeR) {
        desiredCamPos.setLength(minSafeR);
      }

      camera.position.copy(desiredCamPos);

      const lookAhead = focusPos
        .clone()
        .add(forwardHoriz.clone().multiplyScalar(cs.altitude * Math.sin(effTilt) * 0.25));

      // Singularity-free continuous camera Up vector from 0 deg nadir to 85 deg horizon!
      const exactCamUp = forwardHoriz
        .clone()
        .multiplyScalar(Math.cos(effTilt))
        .add(upVec.clone().multiplyScalar(Math.sin(effTilt)))
        .normalize();

      camera.up.copy(exactCamUp);
      camera.lookAt(lookAhead);

      planetMat.uniforms.uCameraAltitude.value = cs.altitude;
      planetMat.uniforms.uTime.value = tSec;

      // Crossfade from Deep-Space Starfield (alt > 28) -> Sunlit Daytime Blue Sky Dome & Horizon Clouds (alt < 12)!
      const rawAtmos = Math.max(0, Math.min(1, (28 - cs.altitude) / 16));
      const smoothAtmos = rawAtmos * rawAtmos * (3 - 2 * rawAtmos);
      skyDomeMesh.position.copy(camera.position);
      skyDomeMesh.visible = smoothAtmos > 0.005;
      if (skyDomeMesh.visible) {
        const skyU = (skyDomeMesh.material as THREE.ShaderMaterial).uniforms;
        skyU.uUpVec.value.copy(upVec);
        skyU.uAtmosphereAlpha.value = smoothAtmos;
        skyU.uTime.value = tSec;
      }
      // Fade outer orbital halo out when camera dives inside the sky dome (< 32 alt)
      atmosMesh.visible = cs.altitude > 18;
      const sunElev = upVec.dot(planetMat.uniforms.uSunDir.value);
      const dayFactor = Math.max(0, Math.min(1, (sunElev + 0.16) / 0.4));
      (stars.material as THREE.PointsMaterial).opacity = 0.92 * (1 - smoothAtmos * dayFactor * 0.96);

      // 2. Coupled Cyclone Cloud Deck + Synchronized Surface Cloud Drop-Shadows!
      // Parts gently across regional zoom (alt 60 -> 20) so regional towns/rivers stay clear before entering sky dome!
      const cloudFade = p.showClouds ? Math.min(1, Math.max(0, (cs.altitude - 20) / 40)) : 0;
      const cloudRotY = now * 0.000018;
      cloudMesh.visible = cloudFade > 0.01;
      if (cloudMesh.visible) {
        cloudMesh.rotation.y = cloudRotY;
        const cUniforms = (cloudMesh.material as THREE.ShaderMaterial).uniforms;
        cUniforms.uOpacity.value = cloudFade * 0.92;
        cUniforms.uTime.value = tSec;
      }
      planetMat.uniforms.uCloudDriftU.value = (cloudRotY / (Math.PI * 2)) % 1;
      planetMat.uniforms.uCloudShadowStrength.value = cloudFade * 0.44;
      stars.rotation.y = now * 0.000004;

      // Hide macro city cylinder beacons when close-up 3D buildings/walls take over (< 24 alt)!
      settlementsGroup.visible = cs.altitude >= 24;
      subGroup.visible = p.showSubLocations && cs.altitude >= 24;

      // 3. Close-up High-Resolution 3D Mountain/Valley/Riverbed Patch + 3D Surface-Hugging Roads + Lush Flora (< 30 alt)!
      if (cs.altitude < 30) {
        majorRoadsMesh.visible = false;
        feederRoadsMesh.visible = false;
        bordersMesh.visible = false;
        localLandscapeGroup.visible = true;
        const cosCur = Math.max(0.22, Math.cos((cs.lat * Math.PI) / 180));
        const needPatchRebuild =
          !activePatchCenter ||
          Math.hypot(shortestDeltaLon(activePatchCenter.lon, cs.lon) * cosCur, cs.lat - activePatchCenter.lat) > 1.5;

        if (needPatchRebuild) {
          const pLon = Math.round(cs.lon * 1.0) / 1.0;
          const pLat = Math.max(-76, Math.min(76, Math.round(cs.lat * 1.0) / 1.0));
          activePatchCenter = { lon: pLon, lat: pLat };

          for (const ch of [...localLandscapeGroup.children]) {
            if ((ch as THREE.Mesh).geometry) (ch as THREE.Mesh).geometry.dispose();
            if ((ch as THREE.Mesh).material) ((ch as THREE.Mesh).material as THREE.Material).dispose();
            localLandscapeGroup.remove(ch);
          }

          const nearAnchors = getNearAnchors(pLon, pLat, 14.5);
          const built = buildLocal3DTerrainAndWaterPatch(pLon, pLat, globeMaps, nearAnchors, planetMat);
          if (loadedBiomePack) {
            applyBiomePackToMaterial(built.localMat, loadedBiomePack);
          }
          activeLocalMat = built.localMat;
          activeWaterMat = built.waterMat;

          const localRoads = buildLocal3DRoadsAndBorders(world, globeMaps, nearAnchors, pLon, pLat);
          activeLocalFeederRoads = localRoads.localFeederRoads;

          localLandscapeGroup.add(
            built.terrainMesh,
            built.waterMesh,
            localRoads.localMajorRoads,
            localRoads.localFeederRoads,
            localRoads.localBorders
          );

          planetMat.uniforms.uPatchCenterDir.value.copy(lonLatToVector3(pLon, pLat, 1).normalize());
          planetMat.uniforms.uPatchCosRadius.value = Math.cos(
            THREE.MathUtils.degToRad(LOCAL_PATCH_DISCARD_DEG)
          );
          // Force flora/settlement sector refresh on patch recenter so heights align 100%
          lastMicroFocusKey = '';
        }

        if (activeLocalFeederRoads) {
          activeLocalFeederRoads.visible = p.showSubLocations;
        }

        if (activeLocalMat) {
          activeLocalMat.uniforms.uCameraAltitude.value = cs.altitude;
          activeLocalMat.uniforms.uCloudDriftU.value = planetMat.uniforms.uCloudDriftU.value;
          activeLocalMat.uniforms.uCloudShadowStrength.value = planetMat.uniforms.uCloudShadowStrength.value;
          activeLocalMat.uniforms.uTime.value = tSec;
        }
        if (activeWaterMat) {
          activeWaterMat.uniforms.uTime.value = tSec;
        }

        micro3DGroup.visible = true;
        const cellLon = Math.round(cs.lon / 4.0);
        const cellLat = Math.round(cs.lat / 4.0);
        const focusCellKey = `${cellLon}_${cellLat}_${activePatchCenter?.lon}_${activePatchCenter?.lat}_${p.showSubLocations}`;
        if (focusCellKey !== lastMicroFocusKey) {
          lastMicroFocusKey = focusCellKey;
          micro3DGroup.clear();
          activeWindMats = [];

          // 3A. Nearest settlements 3D architecture (aligned flush onto the level terrace, preventing sub-village pileup on capitals!)
          const nearNodes = p.world.map_nodes
            .filter((n) => p.showSubLocations || !n.parent_node_id)
            .map((n) => {
              const v = nodeWorldVectors.get(n.node_id);
              return { n, v, dist: v ? v.distanceTo(focusPos) : 999 };
            })
            .filter((x) => x.dist < 24)
            .sort((a, b) => {
              // Prioritize major capitals/cities before sub-villages so capitals always claim their footprint cleanly
              const aSub = a.n.parent_node_id ? 1 : 0;
              const bSub = b.n.parent_node_id ? 1 : 0;
              return aSub !== bSub ? aSub - bSub : a.dist - b.dist;
            });

          const placedCenters: THREE.Vector3[] = [];
          let addedCount = 0;
          for (const { n, v } of nearNodes) {
            if (addedCount >= 18) break;
            if (n.parent_node_id && v) {
              let overlapsExisting = false;
              for (const pc of placedCenters) {
                if (v.distanceToSquared(pc) < 0.85) {
                  overlapsExisting = true;
                  break;
                }
              }
              if (overlapsExisting) continue;
            }
            if (v) placedCenters.push(v);
            let m3d = sr.builtMicroCache.get(n.node_id);
            if (!m3d) {
              m3d = buildMicro3DSettlementMesh(n, globeMaps, p.isPlanetary);
              sr.builtMicroCache.set(n.node_id, m3d);
            }
            micro3DGroup.add(m3d);
            addedCount++;
          }

          // 3B. Procedural 3x3 surrounding Lush Flora, Wildflowers, Willows, Peach Groves & Bridges!
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              const sLon = cellLon + dx;
              const sLat = cellLat + dy;
              const wKey = `FLORA_${sLon}_${sLat}_${activePatchCenter?.lon}_${activePatchCenter?.lat}`;
              let entry = floraSectorCache.get(wKey);
              if (!entry) {
                const sectorWindMats: THREE.MeshStandardMaterial[] = [];
                const sectorAnchors = getNearAnchors(sLon * 4.0, sLat * 4.0, 8.0);
                const sGroup = buildRichFloraAndBridgeSector(
                  sLon,
                  sLat,
                  globeMaps,
                  sectorAnchors,
                  allSettlementVecs,
                  sectorWindMats,
                  activePatchCenter?.lon,
                  activePatchCenter?.lat
                );
                entry = { group: sGroup, windMats: sectorWindMats };
                if (floraSectorCache.size > 36) {
                  const oldestKey = floraSectorCache.keys().next().value;
                  if (oldestKey) floraSectorCache.delete(oldestKey);
                }
                floraSectorCache.set(wKey, entry);
              }
              micro3DGroup.add(entry.group);
              activeWindMats.push(...entry.windMats);
            }
          }
        }

        // Animate 60fps wind waves across all visible grass blades, wildflowers & tree canopies!
        for (let w = 0; w < activeWindMats.length; w++) {
          activeWindMats[w].userData.uWindTime.value = tSec;
        }
      } else {
        majorRoadsMesh.visible = true;
        bordersMesh.visible = true;
        feederRoadsMesh.visible = p.showSubLocations && cs.altitude < 48;
        localLandscapeGroup.visible = false;
        planetMat.uniforms.uPatchCosRadius.value = 2.0;
        micro3DGroup.visible = false;
        lastMicroFocusKey = '';
      }

      // 4. Interpolate Character Spherical 3D Positions & Update InstancedMesh
      const rawTickAlpha = Math.min(1, (now - sr.tickAnimStart) / 720);
      const tickAlpha =
        rawTickAlpha < 0.5
          ? 4 * rawTickAlpha * rawTickAlpha * rawTickAlpha
          : 1 - Math.pow(-2 * rawTickAlpha + 2, 3) / 2;

      const markerScale = Math.max(0.16, Math.min(1.35, cs.altitude / 55));
      let instIdx = 0;
      for (const [charId, target] of p.targetCharSpherical.entries()) {
        const surfR = sampleSurfaceRadiusAtLonLat(globeMaps, target.lon, target.lat);
        const targetVec = lonLatToVector3(target.lon, target.lat, surfR + 0.22 * markerScale);
        const prevVec = sr.prevCharVectors.get(charId);

        let curVec: THREE.Vector3;
        if (prevVec && tickAlpha < 0.999) {
          curVec = new THREE.Vector3().lerpVectors(prevVec, targetVec, tickAlpha);
          const curDir = curVec.clone().normalize();
          const cLat = 90 - THREE.MathUtils.radToDeg(Math.acos(Math.max(-1, Math.min(1, curDir.y))));
          const cLon = THREE.MathUtils.radToDeg(Math.atan2(curDir.z, -curDir.x)) - 180;
          const rNow = sampleSurfaceRadiusAtLonLat(globeMaps, cLon, cLat) + 0.25 * markerScale;
          curVec = curDir.multiplyScalar(rNow);
        } else {
          curVec = targetVec;
        }
        sr.liveCharVectors.set(charId, curVec);

        if (instIdx < maxChars) {
          const isProt = charId === p.protagonistId;
          const rankMul = isProt ? 1.85 : target.rank === 'major' ? 1.45 : target.rank === 'medium' ? 1.0 : 0.65;
          const s = markerScale * rankMul;
          dummy.position.copy(curVec);
          dummy.scale.set(s, s, s);
          dummy.updateMatrix();
          charInstancedMesh.setMatrixAt(instIdx, dummy.matrix);
          charInstancedMesh.setColorAt(instIdx, new THREE.Color(target.colorHex));
          instIdx++;
        }
      }
      charInstancedMesh.count = instIdx;
      charInstancedMesh.instanceMatrix.needsUpdate = true;
      if (charInstancedMesh.instanceColor) charInstancedMesh.instanceColor.needsUpdate = true;

      // 5. Rebuild 3D Glowing Relationship & Trajectory Arcs when moving or selection changes
      const activeCharForTrail = p.selectedCharId || p.protagonistId;
      const arcSig = `${p.visibleEdges.map((e) => e.edge_id).join(',')}|${activeCharForTrail}|${
        tickAlpha < 0.999 ? now.toFixed(0) : 'settled'
      }`;

      if (arcSig !== lastArcSig) {
        lastArcSig = arcSig;
        // Dispose old arc lines cleanly
        for (const child of [...arcsGroup.children]) {
          if ((child as THREE.Line).geometry) (child as THREE.Line).geometry.dispose();
          arcsGroup.remove(child);
        }
        sr.arcPulses = [];

        // 5A. Relationship 3D Glowing Arcs
        for (let i = 0; i < p.visibleEdges.length; i++) {
          const edge = p.visibleEdges[i];
          const vA = sr.liveCharVectors.get(edge.source_id);
          const vB = sr.liveCharVectors.get(edge.target_id);
          if (!vA || !vB) continue;

          const pts = computeElevated3DArcPoints(vA, vB, 32);
          const hex = getEdgeHexColor(edge);
          const isSel = edge.edge_id === p.selectedEdgeId;
          const g = new THREE.BufferGeometry().setFromPoints(pts);
          const m = new THREE.LineBasicMaterial({
            color: isSel ? '#ffffff' : hex,
            transparent: true,
            opacity: isSel ? 0.98 : p.visibleEdges.length > 60 ? 0.42 : 0.78,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          });
          arcsGroup.add(new THREE.Line(g, m));

          if (sr.arcPulses.length < maxPulses - 2) {
            sr.arcPulses.push({
              points: pts,
              color: new THREE.Color(hex),
              speed: 0.42 + (i % 5) * 0.08,
              phase: (i * 0.23) % 1,
            });
          }
        }

        // 5B. Selected Character's Historical Movement Trajectory 3D Cyan Arcs!
        const focusChar = p.world.characters.find((c) => c.char_id === activeCharForTrail);
        if (focusChar && focusChar.trajectory_plan.length > 1) {
          for (let ti = 0; ti < focusChar.trajectory_plan.length - 1; ti++) {
            const locA = nodeWorldVectors.get(focusChar.trajectory_plan[ti].location);
            const locB = nodeWorldVectors.get(focusChar.trajectory_plan[ti + 1].location);
            if (!locA || !locB || locA.distanceTo(locB) < 0.2) continue;
            const pts = computeElevated3DArcPoints(locA, locB, 28);
            const g = new THREE.BufferGeometry().setFromPoints(pts);
            const m = new THREE.LineBasicMaterial({
              color: '#38bdf8',
              transparent: true,
              opacity: 0.65,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
            });
            arcsGroup.add(new THREE.Line(g, m));
            if (sr.arcPulses.length < maxPulses) {
              sr.arcPulses.push({
                points: pts,
                color: new THREE.Color('#7dd3fc'),
                speed: 0.65,
                phase: ti * 0.3,
              });
            }
          }
        }
      }

      // Animate glowing light pulses streaming along the 3D arcs!
      const posArr = (pulsePointsMesh.geometry.getAttribute('position') as THREE.BufferAttribute)
        .array as Float32Array;
      const colArr = (pulsePointsMesh.geometry.getAttribute('color') as THREE.BufferAttribute)
        .array as Float32Array;
      let pCount = 0;
      for (let i = 0; i < sr.arcPulses.length && pCount < maxPulses; i++) {
        const ap = sr.arcPulses[i];
        const t = ((now * 0.001 * ap.speed + ap.phase) % 1 + 1) % 1;
        const fIdx = t * (ap.points.length - 1);
        const i0 = Math.floor(fIdx);
        const i1 = Math.min(ap.points.length - 1, i0 + 1);
        const pt = new THREE.Vector3().lerpVectors(ap.points[i0], ap.points[i1], fIdx - i0);
        posArr[pCount * 3] = pt.x;
        posArr[pCount * 3 + 1] = pt.y;
        posArr[pCount * 3 + 2] = pt.z;
        colArr[pCount * 3] = ap.color.r;
        colArr[pCount * 3 + 1] = ap.color.g;
        colArr[pCount * 3 + 2] = ap.color.b;
        pCount++;
      }
      pulsePointsMesh.geometry.setDrawRange(0, pCount);
      pulsePointsMesh.geometry.getAttribute('position').needsUpdate = true;
      pulsePointsMesh.geometry.getAttribute('color').needsUpdate = true;

      // Render 3D WebGL Scene!
      renderer.render(scene, camera);

      // 6. Render Horizon-Culled & Collision-Free 2D Screen Overlay Labels!
      const overlay = overlayCanvasRef.current;
      if (overlay && container) {
        const ow = container.clientWidth;
        const oh = container.clientHeight;
        const dpr = window.devicePixelRatio || 1;
        if (overlay.width !== Math.floor(ow * dpr) || overlay.height !== Math.floor(oh * dpr)) {
          overlay.width = Math.floor(ow * dpr);
          overlay.height = Math.floor(oh * dpr);
        }
        const oCtx = overlay.getContext('2d');
        if (oCtx) {
          oCtx.save();
          oCtx.scale(dpr, dpr);
          oCtx.clearRect(0, 0, ow, oh);

          const camPos = camera.position;
          const projTmp = new THREE.Vector3();

          const projectIfFrontFacing = (worldVec: THREE.Vector3) => {
            const surfNorm = worldVec.clone().normalize();
            const toCam = camPos.clone().sub(worldVec).normalize();
            // Horizon occlusion check: hide points behind the curved planetary limb!
            if (surfNorm.dot(toCam) < 0.04) return null;
            projTmp.copy(worldVec).project(camera);
            if (projTmp.z < -1 || projTmp.z > 1) return null;
            const sx = (projTmp.x * 0.5 + 0.5) * ow;
            const sy = (-projTmp.y * 0.5 + 0.5) * oh;
            if (sx < -20 || sy < -20 || sx > ow + 20 || sy > oh + 20) return null;
            return { sx, sy };
          };

          sr.screenProjections.nodes.clear();
          sr.screenProjections.chars.clear();
          sr.screenProjections.edges.clear();

          interface LabelCand {
            text: string;
            x: number;
            y: number;
            font: string;
            color: string;
            bg?: string;
            priority: number;
          }
          const labels: LabelCand[] = [];

          // 6A. Super-Domain Macro Titles when viewing from Space/High Altitude (use snapped super_domains centers!)
          if (p.isPlanetary && cs.altitude > 52) {
            const domainList =
              p.world.super_domains && p.world.super_domains.length > 0
                ? p.world.super_domains.map((d) => {
                    const ll = worldXYToLonLat(d.center_x, d.center_y, true);
                    return { name: d.name, lon: ll.lon, lat: ll.lat };
                  })
                : SPHERICAL_DOMAIN_CENTERS;

            for (const dom of domainList) {
              const surfR = sampleSurfaceRadiusAtLonLat(globeMaps, dom.lon, dom.lat);
              const v = lonLatToVector3(dom.lon, dom.lat, surfR + 2.8);
              const scr = projectIfFrontFacing(v);
              if (!scr) continue;
              labels.push({
                text: `【${dom.name}】`,
                x: scr.sx,
                y: scr.sy,
                font: '800 16px "Microsoft YaHei", serif',
                color: ['天衍域', '沧溟域', '百瘴域'].includes(dom.name) ? '#7dd3fc' : '#fda4af',
                bg: 'rgba(3, 8, 20, 0.76)',
                priority: 920,
              });
            }
          }

          // 6B. Provinces & Sub-Settlements
          for (const node of p.world.map_nodes) {
            if (node.parent_node_id && !p.showSubLocations) continue;
            const wVec = nodeWorldVectors.get(node.node_id);
            if (!wVec) continue;
            const scr = projectIfFrontFacing(wVec);
            if (!scr) continue;
            sr.screenProjections.nodes.set(node.node_id, { sx: scr.sx, sy: scr.sy, visible: true });

            const isSel = node.node_id === p.selectedNodeId;
            const isHov = p.hoverTarget?.kind === 'node' && p.hoverTarget.id === node.node_id;
            const isSub = Boolean(node.parent_node_id);

            if (!isSel && !isHov) {
              if (isSub && cs.altitude > 38) continue;
              if (!isSub && cs.altitude > 195 && node.scale_type !== 'domain_capital') continue;
            }

            labels.push({
              text: node.name,
              x: scr.sx,
              y: scr.sy + 12,
              font: isSub
                ? '500 11px "Microsoft YaHei", sans-serif'
                : '600 12.5px "Microsoft YaHei", sans-serif',
              color:
                node.province_suffix === '境' || resolveNodeScale(node) === 'lair_dungeon'
                  ? '#f5d0fe'
                  : isSub
                  ? '#e2e8f0'
                  : '#fef3c7',
              bg: !isSub || isSel || isHov ? 'rgba(5, 10, 22, 0.78)' : undefined,
              priority: isHov ? 1000 : isSel ? 950 : isSub ? 420 : 810,
            });
          }

          // 6C. Characters
          for (const [charId, target] of p.targetCharSpherical.entries()) {
            const wVec = sr.liveCharVectors.get(charId);
            if (!wVec) continue;
            const scr = projectIfFrontFacing(wVec);
            if (!scr) continue;
            sr.screenProjections.chars.set(charId, {
              sx: scr.sx,
              sy: scr.sy,
              visible: true,
              rank: target.rank,
            });

            const isProt = charId === p.protagonistId;
            const isSel = charId === p.selectedCharId;
            const isHov = p.hoverTarget?.kind === 'char' && p.hoverTarget.id === charId;

            if (!isProt && !isSel && !isHov) {
              if (target.rank === 'minor' && cs.altitude > 24) continue;
              if (target.rank === 'medium' && cs.altitude > 65) continue;
              if (target.rank === 'major' && cs.altitude > 160) continue;
            }

            const st = p.charStates.get(charId);
            if (!st) continue;
            labels.push({
              text: st.character.name,
              x: scr.sx,
              y: scr.sy - 12,
              font: isProt ? '700 12px "Microsoft YaHei", sans-serif' : '600 11px "Microsoft YaHei", sans-serif',
              color: isProt ? '#38bdf8' : '#ffffff',
              bg: isProt || isSel || isHov ? 'rgba(8, 15, 30, 0.88)' : undefined,
              priority: isHov ? 995 : isSel ? 940 : isProt ? 905 : target.rank === 'major' ? 750 : 350,
            });
          }

          // 6D. Project 3D Arc Midpoints for Hover Inspection
          for (const edge of p.visibleEdges) {
            const vA = sr.liveCharVectors.get(edge.source_id);
            const vB = sr.liveCharVectors.get(edge.target_id);
            if (!vA || !vB) continue;
            const pts = computeElevated3DArcPoints(vA, vB, 4);
            const mid = pts[2];
            const scr = projectIfFrontFacing(mid);
            if (scr) {
              sr.screenProjections.edges.set(edge.edge_id, { sx: scr.sx, sy: scr.sy, visible: true });
            }
          }

          // Greedy 2D Collision Culling -> Zero overlapping text!
          labels.sort((a, b) => b.priority - a.priority);
          const boxes: { x1: number; y1: number; x2: number; y2: number }[] = [];
          oCtx.textAlign = 'center';
          oCtx.textBaseline = 'middle';

          for (const lbl of labels) {
            oCtx.font = lbl.font;
            const tw = oCtx.measureText(lbl.text).width;
            const box = {
              x1: lbl.x - tw / 2 - 5,
              y1: lbl.y - 9,
              x2: lbl.x + tw / 2 + 5,
              y2: lbl.y + 9,
            };
            let hit = false;
            for (let i = 0; i < boxes.length; i++) {
              const b = boxes[i];
              if (box.x1 < b.x2 && box.x2 > b.x1 && box.y1 < b.y2 && box.y2 > b.y1) {
                hit = true;
                break;
              }
            }
            if (hit && lbl.priority < 990) continue;
            boxes.push(box);

            if (lbl.bg) {
              oCtx.fillStyle = lbl.bg;
              oCtx.beginPath();
              oCtx.roundRect(box.x1, box.y1, box.x2 - box.x1, box.y2 - box.y1, 4);
              oCtx.fill();
            } else {
              oCtx.strokeStyle = 'rgba(2, 6, 15, 0.95)';
              oCtx.lineWidth = 3.2;
              oCtx.lineJoin = 'round';
              oCtx.strokeText(lbl.text, lbl.x, lbl.y);
            }
            oCtx.fillStyle = lbl.color;
            oCtx.fillText(lbl.text, lbl.x, lbl.y);
          }

          oCtx.restore();
        }
      }

      // Throttled HUD telemetry update every ~12 frames
      telemetryCounter++;
      if (telemetryCounter % 12 === 0) {
        setHudTelemetry({
          alt: Math.round(cs.altitude * 10) / 10,
          tiltDeg: Math.round(THREE.MathUtils.radToDeg(effTilt)),
          lon: Math.round(cs.lon),
          lat: Math.round(cs.lat),
        });
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    const onWheelNative = (e: WheelEvent) => {
      e.preventDefault();
      const cs = camStateRef.current;
      cs.flyAnim = null;
      const factor = e.deltaY > 0 ? 1.16 : 0.85;
      cs.targetAltitude = Math.max(1.2, Math.min(235, cs.targetAltitude * factor));
    };
    const overlayEl = overlayCanvasRef.current;
    overlayEl?.addEventListener('wheel', onWheelNative, { passive: false });

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      overlayEl?.removeEventListener('wheel', onWheelNative);
      pulseSprite.dispose();
      renderer.dispose();
    };
  }, [world, globeMaps]);

  // Custom 2:1 HD Texture Replacement Handler -> Goes through Offscreen UV Preprocessor + Pixel Biome Snapper!
  const handleCustomTextureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setCustomUploadedImg({ img, key: `custom_${file.name}_${Date.now()}` });
      setTextureMode('custom');
    };
    img.src = url;
    e.target.value = '';
  };

  const cyclePlanetTextureMode = () => {
    if (textureMode === 'custom') {
      setTextureMode(defaultPaintedImg ? 'painted' : 'procedural');
    } else if (textureMode === 'painted') {
      setTextureMode('procedural');
    } else if (defaultPaintedImg) {
      setTextureMode('painted');
    }
  };

  // ====== GOOGLE EARTH MOUSE / GESTURE CONTROLS ======
  const dragRef = useRef<{
    button: 'orbit' | 'tilt' | null;
    lastX: number;
    lastY: number;
    moved: boolean;
  }>({ button: null, lastX: 0, lastY: 0, moved: false });

  const hitTestOverlay = (sx: number, sy: number): HoverTarget => {
    const sp = sceneRefs.current.screenProjections;
    let bestC: { id: string; d: number; sx: number; sy: number } | null = null;
    for (const [id, info] of sp.chars.entries()) {
      const d = Math.hypot(sx - info.sx, sy - info.sy);
      const r = info.rank === 'major' ? 13 : 9;
      if (d <= r && (!bestC || d < bestC.d)) {
        bestC = { id, d, sx: info.sx, sy: info.sy };
      }
    }
    if (bestC) return { kind: 'char', id: bestC.id, sx: bestC.sx, sy: bestC.sy };

    let bestN: { id: string; d: number; sx: number; sy: number } | null = null;
    for (const [id, info] of sp.nodes.entries()) {
      const d = Math.hypot(sx - info.sx, sy - info.sy);
      if (d <= 13 && (!bestN || d < bestN.d)) {
        bestN = { id, d, sx: info.sx, sy: info.sy };
      }
    }
    if (bestN) return { kind: 'node', id: bestN.id, sx: bestN.sx, sy: bestN.sy };

    for (const [id, info] of sp.edges.entries()) {
      if (Math.hypot(sx - info.sx, sy - info.sy) <= 13) {
        return { kind: 'edge', id, sx: info.sx, sy: info.sy };
      }
    }
    return null;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    camStateRef.current.flyAnim = null;
    const isTiltMode = e.button === 2 || e.shiftKey || e.ctrlKey || e.altKey || e.button === 1;
    dragRef.current = {
      button: isTiltMode ? 'tilt' : 'orbit',
      lastX: e.clientX,
      lastY: e.clientY,
      moved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = overlayCanvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    const dr = dragRef.current;
    if (dr.button) {
      const dx = e.clientX - dr.lastX;
      const dy = e.clientY - dr.lastY;
      dr.lastX = e.clientX;
      dr.lastY = e.clientY;
      if (Math.hypot(dx, dy) > 3) dr.moved = true;

      const cs = camStateRef.current;
      if (dr.button === 'orbit') {
        // Scale pan speed proportionally to altitude so both Space Spin & Rooftop Walk feel buttery precise!
        const degPerPx = Math.max(0.0025, Math.min(0.32, cs.altitude * 0.0018));
        const cosH = Math.cos(cs.heading);
        const sinH = Math.sin(cs.heading);
        const dEast = -dx * degPerPx;
        const dNorth = dy * degPerPx;

        const dLat = dNorth * cosH - dEast * sinH;
        const cosLat = Math.max(0.28, Math.cos((cs.lat * Math.PI) / 180));
        const dLon = (dEast * cosH + dNorth * sinH) / cosLat;

        cs.lon += dLon;
        cs.lat = Math.max(-83, Math.min(83, cs.lat + dLat));
        cs.velLon = dLon * 0.65;
        cs.velLat = dLat * 0.65;
      } else {
        // Right-click or Shift+Drag -> Google Earth Pitch/Tilt & Azimuth Orbit!
        cs.targetTilt = Math.max(0, Math.min(1.24, cs.targetTilt - dy * 0.0065));
        cs.targetHeading = cs.targetHeading + dx * 0.0065;
      }
      setHoverTarget(null);
      return;
    }

    setHoverTarget(hitTestOverlay(sx, sy));
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const dr = dragRef.current;
    const wasClick = dr.button === 'orbit' && !dr.moved;
    dr.button = null;
    if (!wasClick) return;

    const rect = overlayCanvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const hit = hitTestOverlay(e.clientX - rect.left, e.clientY - rect.top);
    if (!hit) return;

    if (hit.kind === 'char') {
      onSelectChar(hit.id);
      const t = targetCharSpherical.get(hit.id);
      if (t) {
        const nextAlt = Math.min(camStateRef.current.altitude, 26);
        flyToLonLat(t.lon, t.lat, nextAlt, nextAlt < 20 ? 52 : undefined);
      }
    } else if (hit.kind === 'node') {
      onSelectNode(hit.id);
      const n = world.map_nodes.find((x) => x.node_id === hit.id);
      if (n) {
        const ll = worldXYToLonLat(n.x, n.y, isPlanetary);
        const destAlt = n.parent_node_id ? 6.2 : 24;
        flyToLonLat(ll.lon, ll.lat, destAlt, n.parent_node_id ? 56 : 36);
      }
    } else if (hit.kind === 'edge') {
      onSelectEdge(hit.id);
    }
  };

  const handleDoubleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = overlayCanvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const hit = hitTestOverlay(e.clientX - rect.left, e.clientY - rect.top);
    if (hit?.kind === 'node') {
      const n = world.map_nodes.find((x) => x.node_id === hit.id);
      if (n) {
        onSelectNode(n.node_id);
        const ll = worldXYToLonLat(n.x, n.y, isPlanetary);
        // Dive straight down to 3D village rooftops & oblique mountain horizon!
        flyToLonLat(ll.lon, ll.lat, 3.6, 62);
      }
    } else if (hit?.kind === 'char') {
      const t = targetCharSpherical.get(hit.id);
      if (t) {
        onSelectChar(hit.id);
        flyToLonLat(t.lon, t.lat, 3.8, 60);
      }
    } else {
      camStateRef.current.targetAltitude = Math.max(1.2, camStateRef.current.targetAltitude * 0.48);
    }
  };

  const flyToProtagonist3DVillage = () => {
    setShowSubLocations(true);
    const t = targetCharSpherical.get(protagonistId);
    if (t) {
      onSelectChar(protagonistId);
      flyToLonLat(t.lon, t.lat, 3.8, 60);
    }
  };

  const renderHoverCard = () => {
    if (!hoverTarget || !containerRef.current) return null;
    const cw = containerRef.current.clientWidth;
    const ch = containerRef.current.clientHeight;
    const left = Math.min(cw - 325, Math.max(12, hoverTarget.sx + 16));
    const top = Math.min(ch - 235, Math.max(58, hoverTarget.sy - 12));

    if (hoverTarget.kind === 'node') {
      const node = world.map_nodes.find((n) => n.node_id === hoverTarget.id);
      if (!node) return null;
      const scaleType = resolveNodeScale(node);
      const childCounts = childStatsByProvince.get(node.node_id);
      const occCount = Array.from(charStates.values()).filter(
        (s) => s.locationId === node.node_id && s.status !== 'deceased'
      ).length;
      const ll = worldXYToLonLat(node.x, node.y, isPlanetary);

      return (
        <div
          style={{
            position: 'absolute',
            left,
            top,
            width: 312,
            pointerEvents: 'none',
            background: 'rgba(6, 12, 24, 0.95)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(56, 189, 248, 0.5)',
            borderRadius: 10,
            padding: '10px 12px',
            boxShadow: '0 14px 34px rgba(0,0,0,0.75)',
            zIndex: 30,
            fontSize: 12,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <strong style={{ fontSize: 14, color: '#f8fafc' }}>{node.name}</strong>
            <span className={`tag ${scaleType === 'lair_dungeon' ? 'tag-rose' : 'tag-amber'}`}>
              {SCALE_LABELS[scaleType]}
            </span>
          </div>
          <div style={{ color: '#7dd3fc', fontSize: 11.5, marginBottom: 4 }}>
            {node.region} · ({ll.lat.toFixed(1)}°, {ll.lon.toFixed(1)}°)
          </div>
          {node.ruling_faction && (
            <div style={{ color: '#fde68a', fontSize: 11.5, marginBottom: 4 }}>
              主宰势力：{node.ruling_faction}
            </div>
          )}
          {childCounts && (
            <div style={{ color: '#6ee7b7', fontSize: 11.5, marginBottom: 4 }}>
              后缀「{node.province_suffix}」辖下：凡人村镇 {childCounts.villages} 处 · 妖巢/秘境 {childCounts.lairs} 处
            </div>
          )}
          <p style={{ color: '#cbd5e1', lineHeight: 1.5, marginBottom: 5 }}>{node.description}</p>
          <div style={{ color: '#38bdf8', fontSize: 11 }}>
            在场角色 {occCount} 人 · <strong>单击飞越聚焦 / 双击贴地斜看 3D 城郭村舍</strong>
          </div>
        </div>
      );
    }

    if (hoverTarget.kind === 'char') {
      const st = charStates.get(hoverTarget.id);
      if (!st) return null;
      const isProt = st.character.char_id === protagonistId;
      const rank = getCharTierRank(st.character, isProt);
      const locNode = world.map_nodes.find((n) => n.node_id === st.locationId);

      return (
        <div
          style={{
            position: 'absolute',
            left,
            top,
            width: 305,
            pointerEvents: 'none',
            background: 'rgba(6, 12, 24, 0.95)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(168, 85, 247, 0.5)',
            borderRadius: 10,
            padding: '10px 12px',
            boxShadow: '0 14px 34px rgba(0,0,0,0.75)',
            zIndex: 30,
            fontSize: 12,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <strong style={{ fontSize: 13.5, color: '#f8fafc' }}>{st.character.name}</strong>
            <span className={`tag ${rank === 'major' ? 'tag-rose' : rank === 'medium' ? 'tag-emerald' : 'tag-slate'}`}>
              {isProt ? '主角' : rank === 'major' ? '重要角色' : rank === 'medium' ? '关键配角' : '次要角色'}
            </span>
          </div>
          <div style={{ color: '#93c5fd', fontSize: 11.5, marginBottom: 5 }}>
            {st.character.faction} · {st.character.power_level}
          </div>
          <p style={{ color: '#cbd5e1', lineHeight: 1.5, marginBottom: 5 }}>{st.character.summary}</p>
          <div style={{ color: '#fde68a', fontSize: 11.5, marginBottom: 3 }}>
            目标：{st.character.core_desire}
          </div>
          <div style={{ color: '#94a3b8', fontSize: 11 }}>
            位置：{locNode?.region} · {locNode?.name}（点击自动球面飞行追踪）
          </div>
        </div>
      );
    }

    if (hoverTarget.kind === 'edge') {
      const edge = world.relationships.find((e) => e.edge_id === hoverTarget.id);
      if (!edge) return null;
      const src = world.characters.find((c) => c.char_id === edge.source_id)?.name || edge.source_id;
      const tgt = world.characters.find((c) => c.char_id === edge.target_id)?.name || edge.target_id;
      return (
        <div
          style={{
            position: 'absolute',
            left,
            top,
            width: 290,
            pointerEvents: 'none',
            background: 'rgba(6, 12, 24, 0.95)',
            border: '1px solid rgba(244, 63, 94, 0.5)',
            borderRadius: 10,
            padding: '10px 12px',
            zIndex: 30,
            fontSize: 12,
          }}
        >
          <div style={{ fontWeight: 700, color: '#fda4af', marginBottom: 4 }}>
            {src} ↔ {tgt} · {edge.objective_layer.relation_type}
          </div>
          <div style={{ color: '#e2e8f0', lineHeight: 1.5 }}>{edge.objective_layer.truth_summary}</div>
        </div>
      );
    }
    return null;
  };

  return (
    <div
      ref={containerRef}
      className="canvas-stage"
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* Top Google-Earth 3D HUD Bar */}
      <div className="canvas-hud-top">
        {world.geography && onChangeGeography && <GeographyPanel geography={world.geography} issues={globeMaps.issues || []} change={onChangeGeography}/>}
        <div className="hud-bar">
          <Compass size={14} color="#38bdf8" />
          <select
            className="select-field"
            style={{ width: 'auto', padding: '4px 8px', fontSize: 12 }}
            value={relationMode}
            onChange={(e) => onChangeRelationMode(e.target.value as RelationFilterMode)}
          >
            <option value="selected_ego">3D关系光弧：当前角色</option>
            <option value="protagonist_2hop">3D关系光弧：主角2跳圈</option>
            <option value="high_conflict">3D关系光弧：高冲突暗线</option>
            <option value="all">3D关系光弧：全星球网络</option>
            <option value="none">隐藏关系光弧</option>
          </select>

          <button
            className={`btn ${showClouds ? 'btn-emerald' : ''}`}
            style={{ padding: '4px 9px', fontSize: 11.5 }}
            onClick={() => setShowClouds((v) => !v)}
            title="一键切换显示/隐藏半透明动态大气云层"
          >
            <Cloud size={13} />
            {showClouds ? '大气云层: 开' : '大气云层: 关'}
          </button>

          <button
            className={`btn ${showSubLocations ? 'btn-emerald' : ''}`}
            style={{ padding: '4px 9px', fontSize: 11.5 }}
            onClick={() => setShowSubLocations((v) => !v)}
          >
            <Layers size={13} />
            {world.geography ? (showSubLocations ? '显示下属地点' : '隐藏下属地点') : (showSubLocations ? '已显1200+村镇/妖巢' : '仅显60州主城')}
          </button>

          <button className="btn" style={{ padding: '4px 9px', fontSize: 11.5 }} onClick={onToggleSkeletons}>
            <Users size={13} />
            {showSkeletons ? '全部角色' : '仅重要角色'}
          </button>

          {!world.geography && <><button
            className="btn"
            style={{ padding: '4px 9px', fontSize: 11.5 }}
            onClick={cyclePlanetTextureMode}
            title="切换原画彩绘八域贴图 / 程序化八域贴图（均经极地与±180°接缝羽化及像素陆海吸附）"
          >
            {textureMode === 'custom'
              ? '恢复内置八域贴图'
              : textureMode === 'painted'
              ? '地貌: 彩绘原画'
              : '地貌: 程序生成'}
          </button>

          <button
            className="btn"
            style={{ padding: '4px 9px', fontSize: 11.5 }}
            onClick={() => textureInputRef.current?.click()}
            title="上传自定义星球贴图：自动执行离屏极地/接缝羽化并按RGB重定位大陆坐标"
          >
            <ImagePlus size={13} />
            替换2:1贴图
          </button>
          <input
            ref={textureInputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleCustomTextureUpload}
          /></>}
        </div>

        {/* Camera Presets, Pitch Slider & Search Fly-To */}
        <div className="hud-bar" style={{ position: 'relative' }}>
          <button
            className="btn"
            style={{ padding: '4px 9px', fontSize: 11.5 }}
            onClick={() => flyToLonLat(camStateRef.current.lon, camStateRef.current.lat, 172, 0)}
          >
            <Globe size={13} color="#38bdf8" />
            太空全貌
          </button>

          <button
            className="btn btn-primary"
            style={{ padding: '4px 10px', fontSize: 11.5 }}
            onClick={() => {
              if (!world.geography) return flyToProtagonist3DVillage();
              const n=world.map_nodes.find(n=>n.node_id===selectedNodeId) || world.map_nodes[0];
              if(n){ const ll=worldXYToLonLat(n.x,n.y,false); flyToLonLat(ll.lon,ll.lat,8,48); }
            }}
            title="平滑飞行俯冲至主角所在村镇，自动倾斜60°俯仰角观察3D屋舍、农田与远山地平线"
          >
            <Building2 size={13} />
            {world.geography ? "飞入小说地点" : "飞入主角3D村镇"}
          </button>

          <button
            className="btn"
            style={{ padding: '4px 9px', fontSize: 11.5 }}
            onClick={() => {
              if (world.geography) {
                const mountain=world.geography.clues.find(c=>c.kind==='mountain');
                const n=world.map_nodes.find(n=>n.name===mountain?.place) || world.map_nodes[0];
                if(n){ const ll=worldXYToLonLat(n.x,n.y,false); flyToLonLat(ll.lon,ll.lat,32,40); }
                return;
              }
              const jz = world.super_domains?.find((d) => d.name === '剑冢域');
              const ll = jz ? worldXYToLonLat(jz.center_x, jz.center_y, true) : { lon: -112, lat: -38 };
              flyToLonLat(ll.lon, ll.lat, 16, 65);
            }}
            title="飞越至西南剑冢域雪峰，65°斜视体验3D立体山脉起伏与大气散射弧度"
          >
            <Mountain size={13} color="#fbbf24" />
            {world.geography ? '俯瞰小说区域' : '斜看剑冢雪峰'}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} title="俯仰倾角 (右键上下拖拽也可自由调节)">
            <span style={{ color: '#94a3b8', fontSize: 11 }}>倾角 {hudTelemetry.tiltDeg}°</span>
            <input
              type="range"
              min={0}
              max={70}
              step={2}
              value={Math.round(THREE.MathUtils.radToDeg(camStateRef.current.targetTilt))}
              onChange={(e) => {
                camStateRef.current.flyAnim = null;
                camStateRef.current.targetTilt = THREE.MathUtils.degToRad(Number(e.target.value));
              }}
              style={{ width: 56, accentColor: '#38bdf8' }}
            />
          </div>

          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Search size={13} color="#64748b" style={{ position: 'absolute', left: 8 }} />
            <input
              className="input-field"
              style={{ width: 150, padding: '4px 8px 4px 26px', fontSize: 12 }}
              placeholder="飞行搜索州/村镇/角色..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchMatches.length > 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: 32,
                  right: 0,
                  width: 245,
                  background: '#0d1424',
                  border: '1px solid rgba(56,189,248,0.35)',
                  borderRadius: 8,
                  padding: 4,
                  zIndex: 40,
                  boxShadow: '0 10px 28px rgba(0,0,0,0.65)',
                }}
              >
                {searchMatches.map((m) => (
                  <div
                    key={`${m.type}_${m.id}`}
                    onClick={() => {
                      setSearchQuery('');
                      if (m.type === 'node') {
                        const n = world.map_nodes.find((x) => x.node_id === m.id);
                        if (n) {
                          setShowSubLocations(true);
                          onSelectNode(m.id);
                          const ll = worldXYToLonLat(n.x, n.y, isPlanetary);
                          flyToLonLat(ll.lon, ll.lat, n.parent_node_id ? 4.2 : 20, 56);
                        }
                      } else {
                        const t = targetCharSpherical.get(m.id);
                        if (t) {
                          onSelectChar(m.id);
                          flyToLonLat(t.lon, t.lat, 5.0, 56);
                        }
                      }
                    }}
                    style={{
                      padding: '6px 8px',
                      borderRadius: 6,
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 12,
                    }}
                  >
                    <span style={{ color: '#f1f5f9', fontWeight: 600 }}>{m.label}</span>
                    <span style={{ color: '#64748b', fontSize: 11 }}>{m.sub}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3D WebGL Mount Layer */}
      <div
        ref={webglMountRef}
        style={{ position: 'absolute', inset: 0, zIndex: 1 }}
      />

      {/* 2D Crisp Label & Gesture Overlay Layer */}
      <canvas
        ref={overlayCanvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 5,
          cursor: hoverTarget ? 'pointer' : 'grab',
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onDoubleClick={handleDoubleClick}
        onMouseLeave={() => {
          dragRef.current.button = null;
          setHoverTarget(null);
        }}
      />

      {renderHoverCard()}

      {/* Bottom Google-Earth Telemetry & Controls Guide */}
      <div className="hud-legend" style={{ justifyContent: 'space-between', right: 12 }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ color: '#7dd3fc', fontWeight: 600 }}>
            经纬 ({hudTelemetry.lat}°, {hudTelemetry.lon}°) · 视距高度 {hudTelemetry.alt} · 俯仰 {hudTelemetry.tiltDeg}°
          </span>
          <span style={{ color: '#475569' }}>|</span>
          <span>左键拨动旋转地球(带惯性)</span>
          <span>滚轮无级俯冲缩放</span>
          <span style={{ color: '#fde68a' }}>右键拖拽(或Shift+左键)：倾斜俯仰斜看3D山脉与地平线</span>
          <span>单击目标：平滑飞行(Fly-To)</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <ShieldAlert size={13} color="#10b981" />
          <span>可达阈值 {reachabilityHorizonHours}h</span>
          <input
            type="range"
            min={12}
            max={360}
            step={12}
            value={reachabilityHorizonHours}
            onChange={(e) => onChangeHorizon(Number(e.target.value))}
            style={{ width: 58, accentColor: '#10b981' }}
          />
        </div>
      </div>
    </div>
  );
};
