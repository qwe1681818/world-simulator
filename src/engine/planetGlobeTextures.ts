import { buildNovelTerrain } from './novelTerrain';
import * as THREE from 'three';
import type { BiomeType, WorldModel } from '../types/world';
import { isOceanRGB, preprocessPlanetCanvasUV } from './biomePixelSnapper';
import {
  type BiomeTexturePack,
  getInitialBiomeTexturePack,
  loadTaggedBiomeTexturePack,
} from './biomeSplatMaterials';

export const GLOBE_RADIUS = 100;
export const MAX_DISPLACEMENT = 4.2;
export const EQUIRECT_W = 2048;
export const EQUIRECT_H = 1024;

// Convert (lonDeg: -180..180, latDeg: -90..90) <-> 2:1 world coordinates (0..5120, 0..2560)
export const WORLD_MAP_W = 5120;
export const WORLD_MAP_H = 2560;

export function lonLatToWorldXY(lon: number, lat: number): { x: number; y: number } {
  const x = ((lon + 180) / 360) * WORLD_MAP_W;
  const y = ((90 - lat) / 180) * WORLD_MAP_H;
  return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
}

export function worldXYToLonLat(x: number, y: number, isPlanetary = true): { lon: number; lat: number } {
  if (!isPlanetary) {
    // Map smaller regional worlds onto central Tianyan continent (-32..+42 lon, -18..+34 lat)
    const lon = -32 + (Math.max(0, Math.min(2000, x)) / 2000) * 74;
    const lat = 34 - (Math.max(0, Math.min(1200, y)) / 1200) * 52;
    return { lon, lat };
  }
  const lon = (x / WORLD_MAP_W) * 360 - 180;
  const lat = 90 - (y / WORLD_MAP_H) * 180;
  return {
    lon: Math.max(-179.9, Math.min(179.9, lon)),
    lat: Math.max(-78, Math.min(78, lat)),
  };
}

export function lonLatToVector3(lonDeg: number, latDeg: number, radius = GLOBE_RADIUS): THREE.Vector3 {
  const phi = THREE.MathUtils.degToRad(90 - latDeg);
  const theta = THREE.MathUtils.degToRad(lonDeg + 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

export function vector3ToLonLat(v: THREE.Vector3): { lon: number; lat: number } {
  const r = v.length() || 1;
  const lat = 90 - THREE.MathUtils.radToDeg(Math.acos(Math.max(-1, Math.min(1, v.y / r))));
  const theta = Math.atan2(v.z, -v.x);
  let lon = THREE.MathUtils.radToDeg(theta) - 180;
  if (lon < -180) lon += 360;
  if (lon > 180) lon -= 360;
  return { lon, lat };
}

// Fast 3D seamless spherical value noise (ZERO seam at +-180 deg & ZERO pinching at North/South poles!)
function hash3(ix: number, iy: number, iz: number): number {
  let n = (Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(iz, 1442695041)) | 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function noise3D(x: number, y: number, z: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fy = y - iy;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const uz = fz * fz * (3 - 2 * fz);

  const c000 = hash3(ix, iy, iz);
  const c100 = hash3(ix + 1, iy, iz);
  const c010 = hash3(ix, iy + 1, iz);
  const c110 = hash3(ix + 1, iy + 1, iz);
  const c001 = hash3(ix, iy, iz + 1);
  const c101 = hash3(ix + 1, iy, iz + 1);
  const c011 = hash3(ix, iy + 1, iz + 1);
  const c111 = hash3(ix + 1, iy + 1, iz + 1);

  const x00 = c000 + (c100 - c000) * ux;
  const x10 = c010 + (c110 - c010) * ux;
  const x01 = c001 + (c101 - c001) * ux;
  const x11 = c011 + (c111 - c011) * ux;

  const y0 = x00 + (x10 - x00) * uy;
  const y1 = x01 + (x11 - x01) * uy;
  return y0 + (y1 - y0) * uz;
}

function fbm3D(x: number, y: number, z: number, octaves = 4): number {
  let sum = 0;
  let amp = 0.52;
  let freq = 1.0;
  for (let i = 0; i < octaves; i++) {
    sum += amp * noise3D(x * freq + i * 19.3, y * freq + i * 31.7, z * freq + i * 47.1);
    freq *= 2.07;
    amp *= 0.5;
  }
  return sum;
}

function ridged3D(x: number, y: number, z: number): number {
  let sum = 0;
  let amp = 0.55;
  let freq = 1.0;
  for (let i = 0; i < 3; i++) {
    const n = 1.0 - Math.abs(noise3D(x * freq + 11.2 * i, y * freq, z * freq) * 2.0 - 1.0);
    sum += amp * n * n;
    freq *= 2.15;
    amp *= 0.48;
  }
  return sum;
}

export interface DomainSphericalDef {
  domain_id: string;
  name: string;
  biome: BiomeType;
  lon: number;
  lat: number;
  spreadDeg: number;
}

// Calibrated to match the 8 continental plates within safe latitudes [-72°, +78°]
export const SPHERICAL_DOMAIN_CENTERS: DomainSphericalDef[] = [
  { domain_id: 'DOM_TIANYAN',  name: '天衍域', biome: 'tianyan_lush',    lon: 8,    lat: 10,  spreadDeg: 36 },
  { domain_id: 'DOM_CANGMING', name: '沧溟域', biome: 'cangming_island', lon: 112,  lat: -6,  spreadDeg: 40 },
  { domain_id: 'DOM_BAIZHANG', name: '百瘴域', biome: 'baizhang_jungle', lon: -18,  lat: -44, spreadDeg: 26 },
  { domain_id: 'DOM_JIANZHONG',name: '剑冢域', biome: 'jianzhong_metal', lon: -112, lat: -38, spreadDeg: 25 },
  { domain_id: 'DOM_DAFAN',    name: '大梵域', biome: 'dafan_desert',    lon: -92,  lat: 10,  spreadDeg: 32 },
  { domain_id: 'DOM_YUNXING',  name: '陨星域', biome: 'yunxing_crater',  lon: 64,   lat: 48,  spreadDeg: 25 },
  { domain_id: 'DOM_XUANBING', name: '玄冰域', biome: 'xuanbing_tundra', lon: -28,  lat: 64,  spreadDeg: 32 },
  { domain_id: 'DOM_LIEYUAN',  name: '裂渊域', biome: 'lieyuan_abyss',   lon: -68,  lat: -42, spreadDeg: 18 },
];

function angularDistDeg(lon1: number, lat1: number, lon2: number, lat2: number): number {
  const p1 = THREE.MathUtils.degToRad(lat1);
  const p2 = THREE.MathUtils.degToRad(lat2);
  const dLon = THREE.MathUtils.degToRad(lon2 - lon1);
  const c = Math.sin(p1) * Math.sin(p2) + Math.cos(p1) * Math.cos(p2) * Math.cos(dLon);
  return THREE.MathUtils.radToDeg(Math.acos(Math.max(-1, Math.min(1, c))));
}

/**
 * Pure analytical planetary elevation & biome evaluator at any (lon, lat) on the sphere (used for procedural map fallback).
 */
export function evaluatePlanetSurface(lon: number, lat: number): {
  elevation: number;
  biome: BiomeType;
  craterGlow: number;
  oasisFactor: number;
} {
  // Keep Southern polar ocean clear below -74 deg so continents never pile up on South Pole!
  if (lat < -74) {
    return { elevation: -0.65, biome: 'cangming_island', craterGlow: 0, oasisFactor: 0 };
  }

  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  const ux = -Math.sin(phi) * Math.cos(theta);
  const uy = Math.cos(phi);
  const uz = Math.sin(phi) * Math.sin(theta);

  const macroN = fbm3D(ux * 2.6, uy * 2.6, uz * 2.6, 4);
  const ridgeN = ridged3D(ux * 6.5, uy * 6.5, uz * 6.5);
  const detailN = fbm3D(ux * 14.0, uy * 14.0, uz * 14.0, 3);

  let landForce = -0.34;
  let bestBiome: BiomeType = 'tianyan_lush';
  let bestInfluence = -999;
  let craterGlow = 0;
  let oasisFactor = 0;

  for (let i = 0; i < SPHERICAL_DOMAIN_CENTERS.length; i++) {
    const d = SPHERICAL_DOMAIN_CENTERS[i];
    const ang = angularDistDeg(lon, lat, d.lon, d.lat);
    const norm = ang / d.spreadDeg;
    if (norm > 1.55) continue;

    if (d.biome === 'cangming_island') {
      const ringWave = Math.sin(ang * 0.48 + macroN * 3.5);
      const islandSpot = detailN * 1.15 + ringWave * 0.34 - norm * 0.45;
      const inf = 1.1 - norm;
      if (inf > bestInfluence) {
        bestInfluence = inf;
        bestBiome = d.biome;
      }
      if (ang < 9.5) {
        landForce = Math.max(landForce, 0.52 - (ang / 9.5) * 0.38 + ridgeN * 0.35);
      } else if (islandSpot > 0.62) {
        landForce = Math.max(landForce, (islandSpot - 0.62) * 1.35);
      }
    } else if (d.biome === 'lieyuan_abyss') {
      const inf = (1.15 - norm) * 1.15;
      if (inf > bestInfluence) {
        bestInfluence = inf;
        bestBiome = d.biome;
      }
      const canyonTrench = Math.exp(-Math.pow((lon + 68) / 5.5, 2)) * Math.exp(-Math.pow((lat + 42) / 13, 2));
      const rim = Math.exp(-Math.pow(norm, 2) * 1.6) * 0.58;
      landForce = Math.max(landForce, rim - canyonTrench * 0.38 + detailN * 0.18);
      if (canyonTrench > 0.45) craterGlow = Math.max(craterGlow, (canyonTrench - 0.45) * 1.2);
    } else {
      const falloff = Math.exp(-norm * norm * 1.45);
      if (falloff > bestInfluence) {
        bestInfluence = falloff;
        bestBiome = d.biome;
      }
      let boost = falloff * 0.86;
      if (d.biome === 'jianzhong_metal') {
        boost += falloff * ridgeN * 0.72;
      } else if (d.biome === 'xuanbing_tundra') {
        boost += falloff * ridgeN * 0.45;
      } else if (d.biome === 'yunxing_crater') {
        const c1 = Math.abs(ang - 8.5);
        const c2 = Math.abs(angularDistDeg(lon, lat, d.lon + 14, d.lat - 7) - 6.0);
        const rimBoost = Math.exp(-c1 * c1 * 0.35) * 0.32 + Math.exp(-c2 * c2 * 0.45) * 0.28;
        const pitDip = (ang < 6.5 ? 0.26 : 0) + (c2 < 4.5 ? 0.2 : 0);
        boost += rimBoost - pitDip;
        if (ang < 4.2) craterGlow = Math.max(craterGlow, 0.75);
      } else if (d.biome === 'dafan_desert') {
        if (falloff > 0.42 && detailN > 0.68) {
          oasisFactor = (detailN - 0.68) * 3.0;
        }
      }
      landForce = Math.max(landForce, boost - 0.28);
    }
  }

  const rawElev = landForce + (macroN - 0.48) * 0.5 + (detailN - 0.5) * 0.16;
  const southTaper = lat < -68 ? Math.max(0, (lat + 74) / 6) : 1;
  const clamped = Math.max(-1.0, Math.min(1.0, rawElev * southTaper - (1 - southTaper) * 0.5));
  return {
    elevation: clamped,
    biome: bestBiome,
    craterGlow,
    oasisFactor: Math.min(1, oasisFactor),
  };
}

export interface GeneratedGlobeMaps {
  albedoMap: THREE.CanvasTexture;
  heightMap: THREE.DataTexture;
  normalMap: THREE.DataTexture;
  cloudMap: THREE.DataTexture;
  heightGrid: Float32Array;
  gridW: number;
  gridH: number;
  imageData: ImageData;
  sourceKey: string;
  issues?: string[];
}

let cachedDefaultBaseImg: HTMLImageElement | null | undefined = undefined;
let loadingDefaultPromise: Promise<HTMLImageElement | null> | null = null;

/**
 * Loads `/planet_base.webp` once for default HD 8-domain planetary rendering.
 */
export function loadDefaultPlanetBaseImage(): Promise<HTMLImageElement | null> {
  if (cachedDefaultBaseImg !== undefined) {
    return Promise.resolve(cachedDefaultBaseImg);
  }
  if (loadingDefaultPromise) return loadingDefaultPromise;
  loadingDefaultPromise = new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      cachedDefaultBaseImg = img;
      resolve(img);
    };
    img.onerror = () => {
      cachedDefaultBaseImg = null;
      resolve(null);
    };
    img.src = import.meta.env.BASE_URL + 'planet_base.webp';
  });
  return loadingDefaultPromise;
}

export function buildTerrainCoupledCloudMap(
  HW: number,
  HH: number,
  heightGrid: Float32Array,
  seedKey: string
): THREE.DataTexture {
  const N = HW * HH;
  const cloudRgba = new Uint8Array(N * 4);
  const rawSignalGrid = new Float32Array(N);
  const polarFadeGrid = new Float32Array(N);
  const densityGrid = new Float32Array(N);

  // Deterministic seed hash from world/terrain key so each world gets coherent synoptic weather systems
  let hSeed = 2166136261;
  for (let i = 0; i < seedKey.length; i++) {
    hSeed = Math.imul(hSeed ^ seedKey.charCodeAt(i), 16777619);
  }
  const sRand = () => {
    hSeed = (Math.imul(hSeed, 1664525) + 1013904223) >>> 0;
    return hSeed / 4294967296;
  };
  const offX = (sRand() - 0.5) * 60;
  const offY = (sRand() - 0.5) * 60;
  const offZ = (sRand() - 0.5) * 60;

  // 5 Synoptic Cyclone / Typhoon Spiral Vortices (Northern CCW spin > 0, Southern CW spin < 0)
  const vortices = [
    { lon: -26 + (sRand() - 0.5) * 24, lat: 36 + (sRand() - 0.5) * 10, radius: 28, spin: 3.6 },
    { lon: 68 + (sRand() - 0.5) * 22, lat: 22 + (sRand() - 0.5) * 10, radius: 25, spin: 4.0 },
    { lon: 146 + (sRand() - 0.5) * 26, lat: 42 + (sRand() - 0.5) * 10, radius: 27, spin: 3.2 },
    { lon: -86 + (sRand() - 0.5) * 28, lat: -36 + (sRand() - 0.5) * 10, radius: 29, spin: -3.5 },
    { lon: 48 + (sRand() - 0.5) * 28, lat: -32 + (sRand() - 0.5) * 10, radius: 26, spin: -3.2 },
  ];

  const billow3D = (x: number, y: number, z: number, octaves: number): number => {
    let sum = 0;
    let amp = 0.54;
    let freq = 1.0;
    for (let i = 0; i < octaves; i++) {
      const n = noise3D(x * freq + i * 17.1 + offX, y * freq + i * 29.3 + offY, z * freq + i * 41.7 + offZ);
      const puff = 1.0 - Math.abs(n * 2.0 - 1.0);
      sum += amp * Math.pow(puff, 1.3);
      freq *= 2.12;
      amp *= 0.5;
    }
    return sum;
  };

  for (let py = 0; py < HH; py++) {
    const lat = 90 - ((py + 0.5) * 180) / HH;
    const absLat = Math.abs(lat);
    const cosLat = Math.max(0.22, Math.cos((lat * Math.PI) / 180));
    const polarFade = absLat > 78 ? Math.max(0, (87 - absLat) / 9) : 1.0;

    for (let px = 0; px < HW; px++) {
      const idx = py * HW + px;
      polarFadeGrid[idx] = polarFade;
      const surfElev = heightGrid[idx];
      let lon = ((px + 0.5) * 360) / HW - 180;
      let wLat = lat;

      // 1. Synoptic Cyclone Spiral Twist + Comma Cloud Arms!
      let cycloneArm = 0;
      for (const v of vortices) {
        const dLon = (((lon - v.lon + 540) % 360) - 180) * cosLat;
        const dLat = lat - v.lat;
        const r = Math.hypot(dLon, dLat);
        if (r < v.radius && r > 0.3) {
          const norm = 1 - r / v.radius;
          const twist = norm * norm * v.spin;
          const cosT = Math.cos(twist);
          const sinT = Math.sin(twist);
          const rx = dLon * cosT - dLat * sinT;
          const ry = dLon * sinT + dLat * cosT;
          lon = v.lon + rx / cosLat;
          wLat = Math.max(-88, Math.min(88, v.lat + ry));

          const eyeWall = r < 2.2 ? Math.pow(r / 2.2, 2.4) : 1.0;
          const spiralWave = 0.5 + 0.5 * Math.sin(Math.atan2(dLat, dLon) * 2.0 - r * 0.34 * Math.sign(v.spin));
          cycloneArm = Math.max(cycloneArm, norm * (0.45 + 0.42 * spiralWave) * eyeWall);
        }
      }

      const phi = THREE.MathUtils.degToRad(90 - wLat);
      const theta = THREE.MathUtils.degToRad(lon + 180);
      const ux = -Math.sin(phi) * Math.cos(theta);
      const uy = Math.cos(phi);
      const uz = Math.sin(phi) * Math.sin(theta);

      // 2. Domain-Warped Zonal Wind Frontal Streaks & Cumulus Clusters
      const w1 = (fbm3D(ux * 2.2 + offX, uy * 3.6 + offY, uz * 2.2 + offZ, 3) - 0.48) * 2.4;
      const w2 = (fbm3D(ux * 2.2 - offZ, uy * 3.6 + offX, uz * 2.2 - offY, 3) - 0.48) * 2.4;

      const macroFront = fbm3D(ux * 3.6 + w1 * 0.65, uy * 6.4 + w2 * 0.4, uz * 3.6 - w1 * 0.65, 4);
      const cumulusCells = billow3D(ux * 11.5 + w1 * 0.85, uy * 13.5 + w2 * 0.65, uz * 11.5 - w1 * 0.85, 4);
      const wispyCirrus = fbm3D(ux * 22.0 + w2, uy * 26.0, uz * 22.0 - w1, 3);

      // 3. Coupled Planetary Climate & Orographic Terrain Physics
      const itcz = Math.exp(-Math.pow(lat / 11.0, 2)) * 0.085;
      const stormBelt = Math.exp(-Math.pow((absLat - 44) / 14, 2)) * 0.08;
      const subtropHigh = Math.exp(-Math.pow((absLat - 23) / 9.5, 2)) * 0.065;

      let terrainMod = 0;
      if (surfElev <= 0) {
        terrainMod = 0.032; // Moist marine boundary layer
      } else if (surfElev > 0.16 && surfElev < 0.54) {
        terrainMod = 0.038; // Orographic condensation on mountain flanks
      } else if (surfElev > 0.02 && surfElev <= 0.16 && absLat > 15 && absLat < 36) {
        terrainMod = -0.042; // Clearer skies over continental basins so landmarks shine!
      }

      rawSignalGrid[idx] =
        macroFront * 0.55 +
        cumulusCells * 0.30 +
        wispyCirrus * 0.15 +
        itcz +
        stormBelt +
        cycloneArm * 0.24 +
        terrainMod -
        subtropHigh;
    }
  }

  // Auto-calibrate quantile thresholds (p60 clear-sky floor -> p98.5 storm peak) so EVERY planet gets ~38% sculpted clouds!
  const sampleCount = 2048;
  const samples = new Float32Array(sampleCount);
  const stride = Math.max(1, Math.floor(N / sampleCount));
  for (let i = 0; i < sampleCount; i++) {
    samples[i] = rawSignalGrid[(i * stride) % N];
  }
  samples.sort();
  const pClear = samples[Math.floor(sampleCount * 0.60)];
  const pDense = Math.max(pClear + 0.02, samples[Math.floor(sampleCount * 0.985)]);

  for (let i = 0; i < N; i++) {
    const norm = Math.max(0, Math.min(1, (rawSignalGrid[i] - pClear) / (pDense - pClear)));
    densityGrid[i] = norm > 0 ? Math.pow(norm, 0.78) * polarFadeGrid[i] : 0;
  }

  // Compute 2D cloud-top bump gradients (G, B channels) so GPU shader renders 3D fluffy cloud self-shadowing!
  for (let py = 0; py < HH; py++) {
    const yU = Math.max(0, py - 1);
    const yD = Math.min(HH - 1, py + 1);
    for (let px = 0; px < HW; px++) {
      const xL = (px - 1 + HW) % HW;
      const xR = (px + 1) % HW;
      const d = densityGrid[py * HW + px];
      const gx = (densityGrid[py * HW + xL] - densityGrid[py * HW + xR]) * 2.4;
      const gy = (densityGrid[yU * HW + px] - densityGrid[yD * HW + px]) * 2.4;

      const o = (py * HW + px) * 4;
      cloudRgba[o] = Math.round(d * 255); // R = cloud vertical thickness
      cloudRgba[o + 1] = Math.round(Math.max(0, Math.min(1, gx * 0.5 + 0.5)) * 255); // G = dCloud/dLon
      cloudRgba[o + 2] = Math.round(Math.max(0, Math.min(1, gy * 0.5 + 0.5)) * 255); // B = dCloud/dLat
      cloudRgba[o + 3] = Math.round(d * 242); // A = cloud opacity
    }
  }

  const cloudMap = new THREE.DataTexture(cloudRgba, HW, HH, THREE.RGBAFormat);
  cloudMap.wrapS = THREE.RepeatWrapping;
  cloudMap.wrapT = THREE.ClampToEdgeWrapping;
  cloudMap.magFilter = THREE.LinearFilter;
  cloudMap.minFilter = THREE.LinearMipmapLinearFilter;
  cloudMap.generateMipmaps = true;
  cloudMap.needsUpdate = true;
  return cloudMap;
}

function paintRawProceduralCanvas(world: WorldModel, W: number, H: number): HTMLCanvasElement {
  const HW = 1024;
  const HH = 512;
  const tmpCanvas = document.createElement('canvas');
  tmpCanvas.width = HW;
  tmpCanvas.height = HH;
  const tCtx = tmpCanvas.getContext('2d')!;
  const imgData = tCtx.createImageData(HW, HH);
  const pix = imgData.data;
  const tempElev = new Float32Array(HW * HH);

  for (let py = 0; py < HH; py++) {
    const lat = 90 - ((py + 0.5) / HH) * 180;
    for (let px = 0; px < HW; px++) {
      const lon = ((px + 0.5) / HW) * 360 - 180;
      const { elevation: e, biome, craterGlow, oasisFactor } = evaluatePlanetSurface(lon, lat);
      const idx = py * HW + px;
      tempElev[idx] = e;

      let r = 8,
        g = 26,
        b = 54;
      if (e <= 0) {
        const depth = Math.max(0, Math.min(1, -e * 2.2));
        if (e > -0.055) {
          const shoal = (e + 0.055) / 0.055;
          r = Math.round(14 + shoal * 36);
          g = Math.round(68 + shoal * 98);
          b = Math.round(108 + shoal * 88);
        } else {
          r = Math.round(14 - depth * 9);
          g = Math.round(58 - depth * 40);
          b = Math.round(98 - depth * 56);
        }
      } else {
        const h = Math.min(1, e * 1.45);
        switch (biome) {
          case 'xuanbing_tundra':
            r = Math.round(182 + h * 68);
            g = Math.round(198 + h * 52);
            b = Math.round(214 + h * 38);
            break;
          case 'dafan_desert':
            if (oasisFactor > 0.15) {
              r = Math.round(46 + (1 - oasisFactor) * 120);
              g = Math.round(112 + (1 - oasisFactor) * 40);
              b = 52;
            } else {
              r = Math.round(198 + h * 38);
              g = Math.round(156 + h * 32);
              b = Math.round(92 + h * 26);
            }
            break;
          case 'yunxing_crater':
            r = Math.round(58 + h * 36 + craterGlow * 170);
            g = Math.round(50 + h * 30 + craterGlow * 66);
            b = Math.round(46 + h * 26);
            break;
          case 'jianzhong_metal':
            if (h > 0.6) {
              r = Math.round(212 + (h - 0.6) * 100);
              g = Math.round(216 + (h - 0.6) * 90);
              b = Math.round(220 + (h - 0.6) * 85);
            } else {
              r = Math.round(98 + h * 76);
              g = Math.round(88 + h * 62);
              b = Math.round(64 + h * 42);
            }
            break;
          case 'lieyuan_abyss':
            r = Math.round(30 + h * 34 + craterGlow * 105);
            g = Math.round(22 + h * 24 + craterGlow * 24);
            b = Math.round(40 + h * 42 + craterGlow * 130);
            break;
          case 'baizhang_jungle':
            r = Math.round(24 + h * 28);
            g = Math.round(68 + h * 42);
            b = Math.round(38 + h * 26);
            break;
          case 'cangming_island':
            r = Math.round(48 + h * 44);
            g = Math.round(98 + h * 42);
            b = Math.round(54 + h * 26);
            break;
          default:
            if (h > 0.72) {
              r = Math.round(175 + (h - 0.72) * 220);
              g = Math.round(180 + (h - 0.72) * 210);
              b = Math.round(178 + (h - 0.72) * 210);
            } else {
              r = Math.round(50 + h * 58);
              g = Math.round(102 + h * 38);
              b = Math.round(46 + h * 28);
            }
            break;
        }
      }
      const o = idx * 4;
      pix[o] = Math.max(0, Math.min(255, r));
      pix[o + 1] = Math.max(0, Math.min(255, g));
      pix[o + 2] = Math.max(0, Math.min(255, b));
      pix[o + 3] = 255;
    }
  }
  tCtx.putImageData(imgData, 0, 0);

  const rawCanvas = document.createElement('canvas');
  rawCanvas.width = W;
  rawCanvas.height = H;
  const ctx = rawCanvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(tmpCanvas, 0, 0, W, H);

  // Draw winding rivers flowing downhill on inland continents
  const isPlanetary = Boolean(world.super_domains && world.super_domains.length > 0);
  const majorProvs = world.map_nodes.filter((n) => !n.parent_node_id);
  ctx.save();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.58)';
  ctx.lineWidth = 2.0;
  ctx.lineCap = 'round';
  for (let i = 0; i < majorProvs.length; i += 2) {
    const p = majorProvs[i];
    if (p.biome === 'dafan_desert' || p.biome === 'cangming_island') continue;
    let { lon, lat } = worldXYToLonLat(p.x, p.y, isPlanetary);
    ctx.beginPath();
    let started = false;
    for (let step = 0; step < 36; step++) {
      const gx = Math.min(HW - 1, Math.max(0, Math.floor(((lon + 180) / 360) * HW)));
      const gy = Math.min(HH - 1, Math.max(0, Math.floor(((90 - lat) / 180) * HH)));
      const curE = tempElev[gy * HW + gx];
      if (curE <= 0) break;
      const sx = ((lon + 180) / 360) * W;
      const sy = ((90 - lat) / 180) * H;
      if (!started) {
        ctx.moveTo(sx, sy);
        started = true;
      } else {
        ctx.lineTo(sx, sy);
      }
      lon += 0.9 + Math.sin(step * 1.2 + i) * 0.35;
      lat -= 0.45 - Math.cos(step * 1.1 + i) * 0.3;
    }
    ctx.stroke();
  }
  ctx.restore();
  return rawCanvas;
}

let cachedGlobeMaps: { key: string; maps: GeneratedGlobeMaps } | null = null;

/**
 * Unified Offscreen-Preprocessed 3D Planet Texture & Relief Pipeline:
 * 1. Accepts ANY image (`planet_base.webp` or user-uploaded custom map) OR falls back to procedural biome map.
 * 2. Draws onto offscreen Canvas via `preprocessPlanetCanvasUV` -> feathers top 4% polar ice cap, bottom 4% polar deep sea,
 *    and mirrors/blends left/right 2% ±180° longitude seam BEFORE creating `THREE.CanvasTexture`!
 * 3. Derives pixel-exact `heightGrid`, `heightMap` (ocean specular mask + 3D mountain displacement), and Sobel `normalMap`
 *    directly from the preprocessed offscreen Canvas `ImageData`!
 */
export function getOrBuildPlanetGlobeMaps(
  world: WorldModel,
  sourceImage?: HTMLImageElement | null,
  sourceKey = 'procedural'
): GeneratedGlobeMaps {
  const isPlanetary = Boolean(world.super_domains && world.super_domains.length > 0);
  if (world.geography) sourceKey = 'novel_' + world.world_id + '_' + world.geography.seed + '_' + world.geography.genres.join(',');
  const cacheKey = `${sourceImage ? 'img' : world.world_id}_${sourceKey}_${isPlanetary}`;
  if (cachedGlobeMaps && cachedGlobeMaps.key === cacheKey) {
    return cachedGlobeMaps.maps;
  }

  const W = EQUIRECT_W; // 2048
  const H = EQUIRECT_H; // 1024
  const HW = 1024;
  const HH = 512;

  // Step 1: Run Offscreen Canvas UV Preprocessor (Top/Bottom 4% Polar Feathering + Left/Right 2% Seam Mirror Blend!)
  // Synthesize novel terrain at full 2048x1024 resolution for razor-sharp coastlines & lakes!
  const novel = world.geography && buildNovelTerrain(world.geography, world.map_nodes, W, H);
  let rawSource: HTMLImageElement | HTMLCanvasElement;
  if (novel) {
    const novelRawCanvas = document.createElement('canvas');
    novelRawCanvas.width = W;
    novelRawCanvas.height = H;
    const nCtx = novelRawCanvas.getContext('2d')!;
    const nImg = nCtx.createImageData(W, H);
    nImg.data.set(novel.pixels);
    nCtx.putImageData(nImg, 0, 0);
    rawSource = novelRawCanvas;
  } else {
    rawSource = sourceImage ?? paintRawProceduralCanvas(world, W, H);
  }
  const { canvas: albedoCanvas, imageData } = preprocessPlanetCanvasUV(rawSource, W, H);
  const srcPix = imageData.data;

  // Step 2: Derive raw 3D elevation, ocean water mask & volcanic/nexus glow directly from preprocessed Canvas RGBs!
  const rawElevGrid = new Float32Array(HW * HH);
  const waterMaskGrid = new Uint8Array(HW * HH);
  const glowGrid = new Float32Array(HW * HH);
  if (novel) {
    for (let py = 0; py < HH; py++) {
      const lat = 90 - ((py + 0.5) / HH) * 180;
      const northPoleFlat = lat > 82 ? Math.max(0, (88 - lat) / 6) : 1.0;
      const southPoleOcean = lat < -81;
      const sy = Math.min(H - 1, py * 2);
      for (let px = 0; px < HW; px++) {
        const idx = py * HW + px;
        const sx = Math.min(W - 1, px * 2);
        if (southPoleOcean) {
          rawElevGrid[idx] = -0.35;
          waterMaskGrid[idx] = 255;
        } else {
          // Box-average 2x2 full-res height cells for silky-smooth 3D ridges
          const sy1 = Math.min(H - 1, sy + 1);
          const sx1 = (sx + 1) % W;
          const e =
            (novel.height[sy * W + sx] +
              novel.height[sy * W + sx1] +
              novel.height[sy1 * W + sx] +
              novel.height[sy1 * W + sx1]) *
            0.25;
          rawElevGrid[idx] = lat > 82 ? 0.16 * (1 - northPoleFlat) + e * northPoleFlat : e;
          waterMaskGrid[idx] = rawElevGrid[idx] <= 0 ? 255 : 0;
        }
      }
    }
  } else

  for (let py = 0; py < HH; py++) {
    const lat = 90 - ((py + 0.5) / HH) * 180;
    const phi = THREE.MathUtils.degToRad(90 - lat);
    const sy = Math.min(H - 1, py * 2);

    // Taper displacement variance near ±90° poles so SphereGeometry collapsed pole triangles have 0 geometric creasing!
    const northPoleFlat = lat > 82 ? Math.max(0, (88 - lat) / 6) : 1.0;
    const southPoleOcean = lat < -81;

    for (let px = 0; px < HW; px++) {
      const lon = ((px + 0.5) / HW) * 360 - 180;
      const sx = Math.min(W - 1, px * 2);
      const pIdx = (sy * W + sx) * 4;
      const r = srcPix[pIdx];
      const g = srcPix[pIdx + 1];
      const b = srcPix[pIdx + 2];

      const idx = py * HW + px;
      const ocean = southPoleOcean || isOceanRGB(r, g, b);

      if (ocean) {
        rawElevGrid[idx] = -0.35;
        waterMaskGrid[idx] = 255;
        glowGrid[idx] = 0;
      } else {
        waterMaskGrid[idx] = 0;
        const theta = THREE.MathUtils.degToRad(lon + 180);
        const ux = -Math.sin(phi) * Math.cos(theta);
        const uy = Math.cos(phi);
        const uz = Math.sin(phi) * Math.sin(theta);
        const ridge = ridged3D(ux * 7.2, uy * 7.2, uz * 7.2);
        const fbm = fbm3D(ux * 11.0, uy * 11.0, uz * 11.0, 3);

        const lum = (r + g + b) / (3 * 255);
        let elev = 0.12;

        if (r > 165 && g > 165 && b > 155) {
          // High snow peaks & northern glacial highlands (剑冢域雪峰 / 玄冰域冰原)
          const snowFactor = Math.min(1, (lum - 0.6) * 2.5);
          elev = (lat < 0 ? 0.52 + snowFactor * 0.34 : 0.24 + snowFactor * 0.22) + ridge * 0.22 * northPoleFlat;
        } else if (r > 140 && g > 100 && r > b + 28) {
          // Desert dunes & arid plateaus (大梵域沙丘)
          elev = 0.16 + lum * 0.18 + fbm * 0.14;
        } else if (r < 95 && g < 90 && b < 85 && Math.abs(r - g) < 22) {
          // Scorched dark crater rims & deep tectonic ridges (陨星域 / 裂渊域)
          elev = 0.18 + ridge * 0.28;
        } else {
          // Sweeping green plains & broad alluvial valleys stay genuinely low-lying (contrasting with dramatic mountain belts!)
          elev = 0.03 + lum * 0.08 + fbm * 0.055;
        }

        // Smoothly flatten exact North Pole ice sheet to constant 0.16 so zero pole spike occurs
        rawElevGrid[idx] =
          lat > 82 ? 0.16 * (1 - northPoleFlat) + elev * northPoleFlat : Math.min(1.0, elev);

        // Detect glowing orange crater magma or bright spirit-nexus cores on painted map
        if (r > 195 && g > 80 && b < 75) {
          glowGrid[idx] = Math.min(1, (r - 180) / 75);
        } else if (r > 210 && g > 215 && b > 140 && lat < -15) {
          glowGrid[idx] = 0.55;
        }
      }
    }
  }

  // Step 3: Smooth elevation slightly with seamless horizontal wrap so coastlines & mountains rise organically in 3D!
  const heightGrid = new Float32Array(HW * HH);
  const heightRgba = new Uint8Array(HW * HH * 4);
  for (let py = 0; py < HH; py++) {
    const y0 = Math.max(0, py - 1);
    const y2 = Math.min(HH - 1, py + 1);
    for (let px = 0; px < HW; px++) {
      const x0 = (px - 1 + HW) % HW;
      const x2 = (px + 1) % HW;
      const idx = py * HW + px;

      const avg =
        rawElevGrid[idx] * 0.4 +
        (rawElevGrid[py * HW + x0] +
          rawElevGrid[py * HW + x2] +
          rawElevGrid[y0 * HW + px] +
          rawElevGrid[y2 * HW + px]) *
          0.15;

      const isWater = waterMaskGrid[idx] > 127;
      heightGrid[idx] = isWater ? Math.min(-0.015, avg) : Math.max(0.008, avg);

      const disp = !isWater && heightGrid[idx] > 0 ? Math.min(1, Math.pow(heightGrid[idx], 1.38)) : 0;
      const o = idx * 4;
      heightRgba[o] = Math.round(disp * 255);
      heightRgba[o + 1] = waterMaskGrid[idx];
      heightRgba[o + 2] = Math.round(Math.min(1, glowGrid[idx]) * 255);
      heightRgba[o + 3] = 255;
    }
  }

  // Step 4: Compute Seamless Sobel Normal Map (1024x512)
  const normalRgba = new Uint8Array(HW * HH * 4);
  const strength = 5.2;
  for (let py = 0; py < HH; py++) {
    const lat = 90 - ((py + 0.5) / HH) * 180;
    const poleNormalAtten = Math.abs(lat) > 82 ? Math.max(0, (88 - Math.abs(lat)) / 6) : 1.0;
    const yUp = Math.max(0, py - 1);
    const yDn = Math.min(HH - 1, py + 1);
    for (let px = 0; px < HW; px++) {
      const xL = (px - 1 + HW) % HW;
      const xR = (px + 1) % HW;
      const hL = Math.max(0, heightGrid[py * HW + xL]);
      const hR = Math.max(0, heightGrid[py * HW + xR]);
      const hU = Math.max(0, heightGrid[yUp * HW + px]);
      const hD = Math.max(0, heightGrid[yDn * HW + px]);

      const dx = (hL - hR) * strength * poleNormalAtten;
      const dy = (hU - hD) * strength * poleNormalAtten;
      const dz = 1.0;
      const len = Math.hypot(dx, dy, dz) || 1;
      const o = (py * HW + px) * 4;
      normalRgba[o] = Math.round(((dx / len) * 0.5 + 0.5) * 255);
      normalRgba[o + 1] = Math.round(((dy / len) * 0.5 + 0.5) * 255);
      normalRgba[o + 2] = Math.round(((dz / len) * 0.5 + 0.5) * 255);
      normalRgba[o + 3] = 255;
    }
  }

  const albedoMap = new THREE.CanvasTexture(albedoCanvas);
  albedoMap.wrapS = THREE.RepeatWrapping;
  albedoMap.wrapT = THREE.ClampToEdgeWrapping;
  albedoMap.colorSpace = THREE.SRGBColorSpace;
  albedoMap.anisotropy = 8;

  const heightMap = new THREE.DataTexture(heightRgba, HW, HH, THREE.RGBAFormat);
  heightMap.wrapS = THREE.RepeatWrapping;
  heightMap.wrapT = THREE.ClampToEdgeWrapping;
  heightMap.magFilter = THREE.LinearFilter;
  heightMap.minFilter = THREE.LinearMipmapLinearFilter;
  heightMap.generateMipmaps = true;
  heightMap.needsUpdate = true;

  const normalMap = new THREE.DataTexture(normalRgba, HW, HH, THREE.RGBAFormat);
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.ClampToEdgeWrapping;
  normalMap.magFilter = THREE.LinearFilter;
  normalMap.minFilter = THREE.LinearMipmapLinearFilter;
  normalMap.generateMipmaps = true;
  normalMap.needsUpdate = true;

  const cloudMap = buildTerrainCoupledCloudMap(HW, HH, heightGrid, cacheKey);

  const maps: GeneratedGlobeMaps = {
    albedoMap,
    heightMap,
    normalMap,
    cloudMap,
    heightGrid,
    gridW: HW,
    gridH: HH,
    imageData,
    sourceKey,
    issues: novel?.issues,
  };
  cachedGlobeMaps = { key: cacheKey, maps };
  return maps;
}

/**
 * Sample exact displaced 3D surface radius at (lon, lat) so markers, borders, golden roads & 3D village buildings
 * sit cleanly on top of the displaced 3D mountain terrain!
 */
export function sampleSurfaceRadiusAtLonLat(
  maps: GeneratedGlobeMaps,
  lon: number,
  lat: number
): number {
  const u = (((lon + 180) / 360) % 1 + 1) % 1;
  const v = Math.max(0, Math.min(0.9999, (90 - lat) / 180));
  const fx = u * (maps.gridW - 1);
  const fy = v * (maps.gridH - 1);
  const x0 = Math.floor(fx);
  const y0 = Math.floor(fy);
  const x1 = (x0 + 1) % maps.gridW;
  const y1 = Math.min(maps.gridH - 1, y0 + 1);
  const tx = fx - x0;
  const ty = fy - y0;

  const h00 = Math.max(0, maps.heightGrid[y0 * maps.gridW + x0]);
  const h10 = Math.max(0, maps.heightGrid[y0 * maps.gridW + x1]);
  const h01 = Math.max(0, maps.heightGrid[y1 * maps.gridW + x0]);
  const h11 = Math.max(0, maps.heightGrid[y1 * maps.gridW + x1]);

  const h0 = h00 + (h10 - h00) * tx;
  const h1 = h01 + (h11 - h01) * tx;
  const elev = h0 + (h1 - h0) * ty;
  const disp = elev > 0 ? Math.min(1, Math.pow(elev, 1.38)) : 0;
  return GLOBE_RADIUS + disp * MAX_DISPLACEMENT;
}

export function applyBiomePackToMaterial(mat: THREE.ShaderMaterial, pack: BiomeTexturePack) {
  mat.uniforms.uTexCliff.value = pack.cliff_granite;
  mat.uniforms.uTexScree.value = pack.alpine_scree;
  mat.uniforms.uTexSnow.value = pack.glacier_snow;
  mat.uniforms.uTexForest.value = pack.forest_canopy;
  mat.uniforms.uTexMeadow.value = pack.temperate_meadow;
  mat.uniforms.uTexSteppe.value = pack.arid_steppe;
  mat.uniforms.uTexDesert.value = pack.desert_dunes;
  mat.uniforms.uTexFarm.value = pack.alluvial_farmland;
  mat.uniforms.uBiomesReady.value = pack.ready ? 1.0 : 0.0;
}

export { loadTaggedBiomeTexturePack };

/**
 * 4-Stage Google-Earth + Scanned CC0 Triplanar PBR Splatting Planet Shader:
 * - Vertex displacement along sphere normal
 * - Preprocessed Seamless 2:1 Equirectangular Albedo + Sobel Normal Map + Cloud Drop-Shadows
 * - 8 Tagged CC0 Drone/Photogrammetry Scanned Seamless Textures (`manifest.json`) projected via
 *   3D Triplanar Mapping (ZERO cliff stretching & ZERO polar pinching!) + Dual-Rotated Anti-Tiling
 * - Crevice Height-Blending & Mikkelsen `dFdx/dFdy` 3D Scanned Micro-Bump Normals
 */
export function createPlanetShaderMaterial(maps: GeneratedGlobeMaps): THREE.ShaderMaterial {
  const initPack = getInitialBiomeTexturePack();
  return new THREE.ShaderMaterial({
    uniforms: {
      uAlbedoMap: { value: maps.albedoMap },
      uHeightMap: { value: maps.heightMap },
      uNormalMap: { value: maps.normalMap },
      uCloudMap: { value: maps.cloudMap },
      uTexCliff: { value: initPack.cliff_granite },
      uTexScree: { value: initPack.alpine_scree },
      uTexSnow: { value: initPack.glacier_snow },
      uTexForest: { value: initPack.forest_canopy },
      uTexMeadow: { value: initPack.temperate_meadow },
      uTexSteppe: { value: initPack.arid_steppe },
      uTexDesert: { value: initPack.desert_dunes },
      uTexFarm: { value: initPack.alluvial_farmland },
      uBiomesReady: { value: initPack.ready ? 1.0 : 0.0 },
      uCloudDriftU: { value: 0.0 },
      uCloudShadowStrength: { value: 0.44 },
      uTime: { value: 0.0 },
      uDisplacementScale: { value: MAX_DISPLACEMENT },
      uSunDir: { value: new THREE.Vector3(0.58, 0.34, 0.74).normalize() },
      uCameraAltitude: { value: 160.0 },
      uUseCustomAlbedo: { value: 0.0 },
      uIsLocalPatch: { value: 0.0 },
      uPatchCenterDir: { value: new THREE.Vector3(0, 1, 0) },
      uPatchCosRadius: { value: 2.0 },
    },
    vertexShader: /* glsl */ `
      uniform sampler2D uHeightMap;
      uniform float uDisplacementScale;
      uniform float uIsLocalPatch;
      attribute float aLocalRelief;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vModelPos;
      varying vec3 vSphereNormal;
      varying float vDisp;

      void main() {
        vUv = uv;
        vSphereNormal = normalize(mat3(modelMatrix) * normal);
        vec4 hSample = texture2D(uHeightMap, vec2(uv.x, 1.0 - uv.y));
        vDisp = clamp(hSample.r + (uIsLocalPatch > 0.5 ? aLocalRelief : 0.0), 0.0, 1.0);
        vec3 displaced = uIsLocalPatch > 0.5
          ? position
          : position + normal * (hSample.r * uDisplacementScale);
        vModelPos = displaced;
        vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
        vWorldPos = worldPosition.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uAlbedoMap;
      uniform sampler2D uHeightMap;
      uniform sampler2D uNormalMap;
      uniform sampler2D uCloudMap;
      uniform sampler2D uTexCliff;
      uniform sampler2D uTexScree;
      uniform sampler2D uTexSnow;
      uniform sampler2D uTexForest;
      uniform sampler2D uTexMeadow;
      uniform sampler2D uTexSteppe;
      uniform sampler2D uTexDesert;
      uniform sampler2D uTexFarm;
      uniform float uBiomesReady;
      uniform float uCloudDriftU;
      uniform float uCloudShadowStrength;
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform float uCameraAltitude;
      uniform float uUseCustomAlbedo;
      uniform float uIsLocalPatch;
      uniform vec3 uPatchCenterDir;
      uniform float uPatchCosRadius;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vModelPos;
      varying vec3 vSphereNormal;
      varying float vDisp;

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
          mix(mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
              mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
              mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
          f.z
        );
      }

      float ridgedGully(vec3 p) {
        float sum = 0.0;
        float amp = 0.55;
        for (int i = 0; i < 3; i++) {
          float n = 1.0 - abs(vnoise(p) * 2.0 - 1.0);
          sum += n * n * amp;
          p *= 2.15;
          amp *= 0.48;
        }
        return sum;
      }

      vec2 rot37(vec2 uv) {
        return vec2(uv.x * 0.7986 - uv.y * 0.6018, uv.x * 0.6018 + uv.y * 0.7986);
      }

      vec3 safeNorm(vec3 v, vec3 fallback) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : fallback;
      }

      // Dual-Scale Rotated 3D Triplanar Sampler:
      // High-density world-space tiling eliminates cliff UV stretching, polar pinching, and repeating grids!
      vec4 sampleTriplanarBiome(sampler2D tex, vec3 pos, vec3 triW, float tileScale, out vec3 outRawRGB) {
        vec3 p1 = pos * (1.25 * tileScale);
        vec4 x1 = texture2D(tex, p1.zy);
        vec4 y1 = texture2D(tex, p1.xz);
        vec4 z1 = texture2D(tex, p1.xy);
        vec4 meso = x1 * triW.x + y1 * triW.y + z1 * triW.z;

        // Second rotated ultra-fine octave keeps close-up 5km-500m views razor-sharp!
        vec3 p2 = pos * (4.85 * tileScale) + vec3(13.7, 7.3, 21.9);
        vec4 x2 = texture2D(tex, rot37(p2.zy));
        vec4 y2 = texture2D(tex, rot37(p2.xz));
        vec4 z2 = texture2D(tex, rot37(p2.xy));
        vec4 micro = x2 * triW.x + y2 * triW.y + z2 * triW.z;

        vec4 blended = mix(meso, micro, 0.48);
        outRawRGB = blended.rgb;

        vec3 avgMip = texture2D(tex, p1.xz, 7.0).rgb;
        vec3 detailRatio = clamp(blended.rgb / max(vec3(0.06), avgMip), 0.52, 1.68);
        return vec4(detailRatio, blended.a);
      }

      void main() {
        // Seamlessly hand over inner camera region to the 160x160 sculpted 3D terrain & riverbed patch (zero z-fighting!)
        if (uIsLocalPatch < 0.5 && uPatchCosRadius < 1.0) {
          if (dot(normalize(vModelPos), uPatchCenterDir) > uPatchCosRadius) discard;
        }

        vec3 baseColor = texture2D(uAlbedoMap, vUv).rgb;
        vec4 hData = texture2D(uHeightMap, vec2(vUv.x, 1.0 - vUv.y));
        float waterMask = hData.g;
        float lavaGlow = hData.b;

        vec3 radialUp = normalize(vWorldPos);
        vec3 N = uIsLocalPatch > 0.5 ? radialUp : normalize(vSphereNormal);
        vec3 upRef = abs(N.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
        vec3 T = normalize(cross(upRef, N));
        vec3 B = cross(N, T);

        vec3 mapN = texture2D(uNormalMap, vec2(vUv.x, 1.0 - vUv.y)).xyz * 2.0 - 1.0;
        vec3 worldN = uIsLocalPatch > 0.5
          ? normalize(normalize(vSphereNormal) + (T * mapN.x + B * mapN.y) * 0.28)
          : normalize(T * mapN.x + B * mapN.y + N * mapN.z);

        float distToPixel = length(cameraPosition - vWorldPos);
        float mesoWeight = (1.0 - waterMask) * smoothstep(82.0, 22.0, distToPixel);
        float closeWeight = (1.0 - waterMask) * smoothstep(28.0, 4.0, distToPixel);

        // Meso 3D dendritic mountain gully carving
        if (mesoWeight > 0.005) {
          vec3 pMeso = vModelPos * 1.55;
          float e = 0.032;
          float hc = ridgedGully(pMeso);
          float hx = ridgedGully(pMeso + T * e);
          float hy = ridgedGully(pMeso + B * e);
          vec3 mesoGrad = T * ((hc - hx) / e) + B * ((hc - hy) / e);
          worldN = normalize(worldN + mesoGrad * (0.20 * mesoWeight));
        }

        float slope = 1.0 - max(0.0, dot(worldN, radialUp));

        // Unconditional screen-space position derivatives (safe outside dynamic branches on D3D11/ANGLE!)
        vec3 dpdx = dFdx(vWorldPos);
        vec3 dpdy = dFdy(vWorldPos);

        // ====== 8-LAYER TAGGED CC0 SCANNED PBR TRIPLANAR BIOME SPLATTING ======
        // Branch ONLY on uniform conditions (uBiomesReady, uCameraAltitude) so dFdx/dFdy(scannedMicroH) never hit quad NaNs!
        if (uBiomesReady > 0.5 && uCameraAltitude < 96.0) {
          float landMask = 1.0 - smoothstep(0.26, 0.52, waterMask);
          float landMeso = landMask * smoothstep(82.0, 22.0, distToPixel);
          float landClose = landMask * smoothstep(28.0, 4.0, distToPixel);

          vec3 rawCross = cross(dpdx, dpdy);
          vec3 geomN = safeNorm(rawCross, radialUp);
          if (dot(geomN, radialUp) < 0.0) geomN = -geomN;
          vec3 projN = safeNorm(mix(worldN, geomN, 0.65), radialUp);
          vec3 triW = pow(abs(projN), vec3(7.0));
          triW /= max(0.0001, triW.x + triW.y + triW.z);

          // Infer continuous physical biome drivers from elevation, slope, latitude & macro satellite chromaticity
          float greenDom = clamp((baseColor.g - max(baseColor.r, baseColor.b) * 0.85) * 4.2 + 0.45, 0.0, 1.0);
          float riverHumid = clamp((baseColor.b - baseColor.r) * 2.4, 0.0, 1.0);
          float warmArid = clamp((baseColor.r - baseColor.b) * 2.6, 0.0, 1.0);
          float brightSnow = smoothstep(0.62, 0.82, min(baseColor.r, min(baseColor.g, baseColor.b)));
          float moistureEst = clamp(greenDom * 0.78 + riverHumid * 0.65 - warmArid * 0.45 + 0.25, 0.0, 1.0);

          // Tag trigger weights matching /biomes/manifest.json:
          float wCliff = smoothstep(0.18, 0.46, slope);
          float wSnow = brightSnow * (1.0 - wCliff * 0.88);
          float wScree = smoothstep(0.22, 0.52, vDisp) * (1.0 - wSnow) * (1.0 - wCliff * 0.5);
          float remLow = max(0.0, 1.0 - wCliff - wSnow - wScree);

          float wDesert = remLow * (1.0 - smoothstep(0.16, 0.34, moistureEst));
          float wSteppe = remLow * smoothstep(0.16, 0.32, moistureEst) * (1.0 - smoothstep(0.40, 0.56, moistureEst));
          float wFarm = remLow * (1.0 - smoothstep(0.02, 0.16, vDisp)) * smoothstep(0.32, 0.52, moistureEst) * 0.55;
          float wForest = remLow * smoothstep(0.62, 0.82, moistureEst) * (1.0 - wFarm);
          float wMeadow = max(0.0, remLow - wDesert - wSteppe - wForest - wFarm);

          vec3 rawCliff, rawScree, rawSnow, rawForest, rawMeadow, rawSteppe, rawDesert, rawFarm;
          vec4 sCliff = sampleTriplanarBiome(uTexCliff, vModelPos, triW, 2.6, rawCliff);
          vec4 sScree = sampleTriplanarBiome(uTexScree, vModelPos, triW, 2.2, rawScree);
          vec4 sSnow = sampleTriplanarBiome(uTexSnow, vModelPos, triW, 2.8, rawSnow);
          vec4 sForest = sampleTriplanarBiome(uTexForest, vModelPos, triW, 3.0, rawForest);
          vec4 sMeadow = sampleTriplanarBiome(uTexMeadow, vModelPos, triW, 2.4, rawMeadow);
          vec4 sSteppe = sampleTriplanarBiome(uTexSteppe, vModelPos, triW, 2.3, rawSteppe);
          vec4 sDesert = sampleTriplanarBiome(uTexDesert, vModelPos, triW, 2.6, rawDesert);
          vec4 sFarm = sampleTriplanarBiome(uTexFarm, vModelPos, triW, 3.2, rawFarm);

          // Height-biased crevice splat weights (sharp rocks poke through snow & grass hollows!)
          float hCliff = wCliff * (0.65 + sCliff.a * 0.75);
          float hScree = wScree * (0.65 + sScree.a * 0.70);
          float hSnow = wSnow * (0.75 + sSnow.a * 0.50);
          float hForest = wForest * (0.70 + sForest.a * 0.60);
          float hMeadow = wMeadow * (0.70 + sMeadow.a * 0.60);
          float hSteppe = wSteppe * (0.70 + sSteppe.a * 0.60);
          float hDesert = wDesert * (0.70 + sDesert.a * 0.60);
          float hFarm = wFarm * (0.70 + sFarm.a * 0.60);

          float hSum = max(0.0001, hCliff + hScree + hSnow + hForest + hMeadow + hSteppe + hDesert + hFarm);
          hCliff /= hSum; hScree /= hSum; hSnow /= hSum; hForest /= hSum;
          hMeadow /= hSum; hSteppe /= hSum; hDesert /= hSum; hFarm /= hSum;

          vec3 detailRatio =
            sCliff.rgb * hCliff + sScree.rgb * hScree + sSnow.rgb * hSnow + sForest.rgb * hForest +
            sMeadow.rgb * hMeadow + sSteppe.rgb * hSteppe + sDesert.rgb * hDesert + sFarm.rgb * hFarm;

          vec3 trueScannedRGB =
            rawCliff * hCliff + rawScree * hScree + rawSnow * hSnow + rawForest * hForest +
            rawMeadow * hMeadow + rawSteppe * hSteppe + rawDesert * hDesert + rawFarm * hFarm;

          float scannedMicroH =
            sCliff.a * hCliff + sScree.a * hScree + sSnow.a * hSnow + sForest.a * hForest +
            sMeadow.a * hMeadow + sSteppe.a * hSteppe + sDesert.a * hDesert + sFarm.a * hFarm;

          // Evaluate screen-space height derivatives in uniform flow control -> ZERO NaN black dots!
          float dhdx = dFdx(scannedMicroH);
          float dhdy = dFdy(scannedMicroH);

          if (landMeso > 0.002) {
            vec3 macroGuided = baseColor * mix(vec3(1.0), detailRatio, landMeso * 0.86);
            float directScanMix = landClose * (0.20 + 0.28 * hCliff);
            baseColor = mix(macroGuided, trueScannedRGB, directScanMix);

            vec3 r1 = cross(dpdy, worldN);
            vec3 r2 = cross(worldN, dpdx);
            float det = dot(dpdx, r1);
            if (abs(det) > 1e-6) {
              vec3 surfGrad = sign(det) * (dhdx * r1 + dhdy * r2) / abs(det);
              float bumpAmp = (0.030 + 0.045 * hCliff) * landMeso * smoothstep(0.8, 5.5, distToPixel);
              worldN = safeNorm(worldN - clamp(surfGrad * bumpAmp, vec3(-0.65), vec3(0.65)), worldN);
            }
          }
        } else if (waterMask < 0.5 && slope > 0.22 && mesoWeight > 0.04) {
          vec3 graniteCliff = vec3(0.38, 0.35, 0.32);
          baseColor = mix(baseColor, graniteCliff, smoothstep(0.22, 0.56, slope) * mesoWeight * 0.75);
        }

        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndotl = dot(N, uSunDir);
        float sunDiff = max(0.0, dot(worldN, uSunDir));

        // Google-Earth High-Key Sunlit Satellite Albedo + Smooth Solar Terminator on Night Limb!
        float dayTerminator = smoothstep(-0.22, 0.28, ndotl);
        float nightFloor = mix(0.16, 0.34, smoothstep(140.0, 28.0, uCameraAltitude));
        float solarLight = mix(nightFloor, 1.06, dayTerminator);
        float hillShade = mix(1.0, 0.62 + 0.54 * sunDiff, (1.0 - waterMask * 0.82) * (0.45 + 0.55 * dayTerminator));

        // Real-Time Cloud Drop-Shadow projected from the floating cloud deck onto ocean & continents below!
        float sunEast = dot(T, uSunDir);
        float sunNorth = dot(B, uSunDir);
        vec2 shadowUv = vec2(
          fract(vUv.x - uCloudDriftU + sunEast * 0.0085),
          clamp(1.0 - vUv.y - sunNorth * 0.0085, 0.002, 0.998)
        );
        float cloudCoverAbove = texture2D(uCloudMap, shadowUv).a;
        float shadowFactor = 1.0 - cloudCoverAbove * uCloudShadowStrength * dayTerminator;

        vec3 color = baseColor * solarLight * hillShade * shadowFactor;

        // Broad Orbital Ocean Sun Glint + Close-Up Animated Coastal Wave Ripples & Shoreline Surf!
        if (waterMask > 0.5 && uUseCustomAlbedo < 0.5) {
          float closeWater = smoothstep(58.0, 12.0, distToPixel);
          vec3 waterN = N;
          if (closeWater > 0.01) {
            float wA = vnoise(vModelPos * 18.0 + vec3(uTime * 0.65, 0.0, uTime * 0.45));
            float wB = vnoise(vModelPos * 38.0 - vec3(uTime * 0.50, uTime * 0.35, 0.0));
            waterN = normalize(N + T * (wA - 0.5) * 0.22 * closeWater + B * (wB - 0.5) * 0.22 * closeWater);
            float fresnelW = pow(1.0 - max(0.0, dot(waterN, V)), 3.0);
            color = mix(color, vec3(0.45, 0.74, 0.98) * solarLight, fresnelW * closeWater * 0.48);
          }
          vec3 H = normalize(uSunDir + V);
          float glintMask = dayTerminator * (1.0 - cloudCoverAbove * 0.85);
          float broadSpec = pow(max(0.0, dot(waterN, H)), 22.0) * glintMask;
          float tightSpec = pow(max(0.0, dot(waterN, H)), 96.0) * glintMask;
          color += vec3(0.20, 0.38, 0.62) * broadSpec * 0.38 + vec3(0.55, 0.75, 0.95) * tightSpec * (0.35 + 0.45 * closeWater);
        }

        if (lavaGlow > 0.05 && uUseCustomAlbedo < 0.5) {
          color += vec3(0.95, 0.35, 0.20) * (lavaGlow * 0.48);
        }

        // Orbital Rayleigh Atmospheric Scattering Veil
        float orbitalFactor = smoothstep(24.0, 105.0, uCameraAltitude);
        float viewAngle = 1.0 - max(0.0, dot(N, V));
        float rayleigh = (0.09 + 0.42 * pow(viewAngle, 2.3)) * orbitalFactor * (0.22 + 0.78 * dayTerminator);
        vec3 rayleighSky = vec3(0.28, 0.56, 0.96);
        color = mix(color, rayleighSky, clamp(rayleigh, 0.0, 0.58));

        // Close-up Oblique Horizon Atmospheric Perspective Haze (matches skyDome horizonDay = vec3(0.60, 0.81, 0.98) when < 28 alt!)
        float inTroposphere = smoothstep(28.0, 11.0, uCameraAltitude);
        float distFog = smoothstep(14.0, 62.0, distToPixel);
        float limbBlend = pow(viewAngle, 2.0);
        float obliqueHaze = inTroposphere * clamp(distFog * 0.62 + limbBlend * 0.75, 0.0, 0.96);
        vec3 horizonMistCol = mix(vec3(0.08, 0.15, 0.28), vec3(0.60, 0.81, 0.98), dayTerminator);
        color = mix(color, horizonMistCol, obliqueHaze);

        gl_FragColor = vec4(color, 1.0);
      }
    `,
  });
}

/**
 * Volumetric-Look 3D Billowing Cloud Shader:
 * - Self-shadowed cumulus tops & cool slate-blue cloud bases using encoded cloud-top normal gradients
 * - Real-time GPU 3D FBM micro-cumulus evolution (crispy fluffy edges even when diving close!)
 * - Mie forward-scattering silver lining + smooth twilight dimming across the night terminator
 */
export function createCloudShaderMaterial(cloudMap: THREE.DataTexture): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uCloudMap: { value: cloudMap },
      uSunDir: { value: new THREE.Vector3(0.58, 0.34, 0.74).normalize() },
      uOpacity: { value: 0.92 },
      uTime: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      varying vec3 vLocalPos;
      void main() {
        vUv = uv;
        vLocalPos = position;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uCloudMap;
      uniform vec3 uSunDir;
      uniform float uOpacity;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      varying vec3 vLocalPos;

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
          mix(mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
              mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
              mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
          f.z
        );
      }

      float fbmCloudDetail(vec3 p) {
        float v = 0.0;
        float a = 0.52;
        for (int i = 0; i < 3; i++) {
          v += a * vnoise(p);
          p *= 2.15;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec4 c = texture2D(uCloudMap, vec2(vUv.x, 1.0 - vUv.y));
        if (c.a < 0.01) discard;

        // Live GPU micro-cumulus billowing so cloud fringes boil gently & stay sharp at close zoom!
        vec3 pDetail = vLocalPos * 0.62 + vec3(uTime * 0.035, -uTime * 0.015, uTime * 0.025);
        float microWisp = fbmCloudDetail(pDetail);
        float sculptedAlpha = clamp(c.a * (0.76 + microWisp * 0.48) - (1.0 - c.a) * (1.0 - microWisp) * 0.18, 0.0, 1.0);
        if (sculptedAlpha < 0.015) discard;

        // Reconstruct 3D billowing cloud-top normal for crisp cumulus self-shadowing!
        vec3 N = normalize(vNormal);
        vec3 upRef = abs(N.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
        vec3 T = normalize(cross(upRef, N));
        vec3 B = cross(N, T);
        vec2 grad = c.gb * 2.0 - 1.0;
        vec3 cloudN = normalize(N + T * grad.x * 0.55 + B * grad.y * 0.55);

        float ndotl = dot(N, uSunDir);
        float bumpDiff = clamp(dot(cloudN, uSunDir) * 0.5 + 0.5, 0.0, 1.0);
        float day = smoothstep(-0.24, 0.25, ndotl);
        float sunsetBand = smoothstep(-0.22, 0.02, ndotl) * (1.0 - smoothstep(0.02, 0.28, ndotl));

        // Sunlit snow-white cumulus crowns vs cool atmospheric blue-grey cloud undersides
        vec3 cloudShadowTone = vec3(0.68, 0.77, 0.90);
        vec3 cloudBrightTop = vec3(1.0, 1.0, 1.0);
        vec3 dayCloud = mix(cloudShadowTone, cloudBrightTop, smoothstep(0.28, 0.82, bumpDiff * (0.65 + 0.35 * c.r)));

        // Subtle warm golden-rose tint right along the sunset/sunrise terminator!
        dayCloud = mix(dayCloud, vec3(1.0, 0.84, 0.72), sunsetBand * 0.38);

        // Mie silver-lining rim boost near horizon
        vec3 V = normalize(cameraPosition - vWorldPos);
        float rim = 1.0 - max(0.0, dot(N, V));
        dayCloud += vec3(0.08, 0.12, 0.18) * pow(rim, 2.5) * day;

        vec3 finalCloud = mix(vec3(0.08, 0.12, 0.22), dayCloud, day);
        gl_FragColor = vec4(finalCloud, sculptedAlpha * uOpacity);
      }
    `,
    transparent: true,
    depthWrite: false,
  });
}

/**
 * Tight Rayleigh Atmosphere Corona Halo (Safely clears 3D mountain peaks with ZERO thin-arc clipping!)
 */
export function createAtmosphereHaloMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uSunDir: { value: new THREE.Vector3(0.58, 0.34, 0.74).normalize() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      void main() {
        vNormal = normalize(mat3(modelMatrix) * normal);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uSunDir;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      void main() {
        vec3 V = normalize(cameraPosition - vWorldPos);
        float rim = dot(vNormal, V);
        float intensity = pow(clamp(0.58 + rim, 0.0, 1.0), 5.4);
        float daySide = 0.18 + 0.82 * smoothstep(-0.25, 0.45, dot(-vNormal, uSunDir));
        vec3 glow = mix(vec3(0.16, 0.48, 0.94), vec3(0.52, 0.80, 1.0), intensity) * daySide;
        gl_FragColor = vec4(glow, intensity * 0.65 * daySide);
      }
    `,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  });
}

