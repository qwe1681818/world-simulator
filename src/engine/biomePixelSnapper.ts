import type { BiomeType, DangerLevel, MapNode, WorldModel } from '../types/world';
import { lonLatToWorldXY, worldXYToLonLat } from './planetGlobeTextures';

export const MIN_SAFE_LAT = -72;
export const MAX_SAFE_LAT = 78;

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0 || 1)));
  return t * t * (3 - 2 * t);
}

/**
 * Offscreen Canvas Spherical UV Preprocessor:
 * 1. If source image has Robinson/oval dark outer corners (like planet_base.webp), unprojects each scanline
 *    smoothly to full 2:1 Equirectangular width and trims the thin oval rim so zero black wedges remain.
 * 2. Mirrors & blends the left/right 2% longitude edges so the ±180° seam is 100% invisible on SphereGeometry.
 * 3. Smoothly feathers the top 4% into a uniform North Polar Ice-Cap tone (#dce8f2) and bottom 4% into a uniform
 *    South Polar Deep-Sea / Ice-Reef tone (#0b2239), completely eliminating SphereGeometry polar radial pinching!
 */
export function preprocessPlanetCanvasUV(
  source: HTMLImageElement | HTMLCanvasElement,
  outW = 2048,
  outH = 1024
): { canvas: HTMLCanvasElement; imageData: ImageData } {
  const srcW = source instanceof HTMLImageElement ? source.naturalWidth || source.width : source.width;
  const srcH = source instanceof HTMLImageElement ? source.naturalHeight || source.height : source.height;

  const rawCanvas = document.createElement('canvas');
  rawCanvas.width = srcW;
  rawCanvas.height = srcH;
  const rawCtx = rawCanvas.getContext('2d')!;
  rawCtx.drawImage(source, 0, 0, srcW, srcH);
  const rawData = rawCtx.getImageData(0, 0, srcW, srcH).data;

  // Detect Robinson/Winkel oval projection dark outer corners
  const cornerIdx = [
    0,
    (srcW - 1) * 4,
    ((srcH - 1) * srcW) * 4,
    ((srcH - 1) * srcW + (srcW - 1)) * 4,
  ];
  let darkCorners = 0;
  for (const ci of cornerIdx) {
    if (rawData[ci] < 18 && rawData[ci + 1] < 28 && rawData[ci + 2] < 40) {
      darkCorners++;
    }
  }
  const midRowLeft = ((srcH >> 1) * srcW + 6) * 4;
  const isOvalProjection =
    darkCorners >= 3 && (rawData[midRowLeft] > 18 || rawData[midRowLeft + 1] > 28 || rawData[midRowLeft + 2] > 42);

  const outCanvas = document.createElement('canvas');
  outCanvas.width = outW;
  outCanvas.height = outH;
  const outCtx = outCanvas.getContext('2d')!;

  if (isOvalProjection) {
    const xLeftArr = new Float32Array(srcH);
    const xRightArr = new Float32Array(srcH);
    for (let y = 0; y < srcH; y++) {
      let xl = 0;
      let xr = srcW - 1;
      for (let x = 0; x < srcW >> 1; x++) {
        const o = (y * srcW + x) * 4;
        if (rawData[o] > 16 || rawData[o + 1] > 26 || rawData[o + 2] > 40) {
          xl = x;
          break;
        }
      }
      for (let x = srcW - 1; x > srcW >> 1; x--) {
        const o = (y * srcW + x) * 4;
        if (rawData[o] > 16 || rawData[o + 1] > 26 || rawData[o + 2] > 40) {
          xr = x;
          break;
        }
      }
      // Trim 5px inner rim to remove anti-aliased oval frame border line cleanly
      xLeftArr[y] = Math.min(srcW * 0.42, xl + 5);
      xRightArr[y] = Math.max(srcW * 0.58, xr - 5);
    }

    const smL = new Float32Array(srcH);
    const smR = new Float32Array(srcH);
    for (let y = 0; y < srcH; y++) {
      let sl = 0,
        sr = 0,
        c = 0;
      for (let k = -6; k <= 6; k++) {
        const yy = Math.max(0, Math.min(srcH - 1, y + k));
        sl += xLeftArr[yy];
        sr += xRightArr[yy];
        c++;
      }
      smL[y] = sl / c;
      smR[y] = sr / c;
    }

    const outImg = outCtx.createImageData(outW, outH);
    const dst = outImg.data;

    for (let py = 0; py < outH; py++) {
      const sy = (py / (outH - 1)) * (srcH - 1);
      const sy0 = Math.floor(sy);
      const sy1 = Math.min(srcH - 1, sy0 + 1);
      const ty = sy - sy0;

      const rowL = smL[sy0] * (1 - ty) + smL[sy1] * ty;
      const rowR = smR[sy0] * (1 - ty) + smR[sy1] * ty;
      const span = Math.max(10, rowR - rowL);

      for (let px = 0; px < outW; px++) {
        const sx = rowL + (px / (outW - 1)) * span;
        const sx0 = Math.floor(sx);
        const sx1 = Math.min(srcW - 1, sx0 + 1);
        const tx = sx - sx0;

        const o00 = (sy0 * srcW + sx0) * 4;
        const o10 = (sy0 * srcW + sx1) * 4;
        const o01 = (sy1 * srcW + sx0) * 4;
        const o11 = (sy1 * srcW + sx1) * 4;

        const di = (py * outW + px) * 4;
        for (let ch = 0; ch < 3; ch++) {
          const top = rawData[o00 + ch] * (1 - tx) + rawData[o10 + ch] * tx;
          const bot = rawData[o01 + ch] * (1 - tx) + rawData[o11 + ch] * tx;
          dst[di + ch] = Math.round(top * (1 - ty) + bot * ty);
        }
        dst[di + 3] = 255;
      }
    }
    outCtx.putImageData(outImg, 0, 0);
  } else {
    outCtx.imageSmoothingEnabled = true;
    outCtx.imageSmoothingQuality = 'high';
    outCtx.drawImage(source, 0, 0, outW, outH);
  }

  const outImg = outCtx.getImageData(0, 0, outW, outH);
  const pix = outImg.data;

  // 1. Horizontal ±180° Seam Mirror-Blend Feathering across left 2% & right 2% widths!
  const seamBand = Math.max(8, Math.round(outW * 0.02));
  const rowSnap = new Uint8ClampedArray(outW * 4);
  for (let py = 0; py < outH; py++) {
    const rowByteOffset = py * outW * 4;
    rowSnap.set(pix.subarray(rowByteOffset, rowByteOffset + outW * 4));

    for (let dx = 0; dx < seamBand; dx++) {
      // alpha = 0 at exact ±180° edge (identical 50/50 mirror average) -> 1 at 2% inward (100% original interior)
      const alpha = smoothstep(0, seamBand - 1, dx);
      const li = dx * 4;
      const ri = (outW - 1 - dx) * 4;
      const lMirror = Math.min(outW - 1, seamBand * 2 - 1 - dx) * 4;
      const rMirror = Math.max(0, outW - seamBand * 2 + dx) * 4;

      const dstL = rowByteOffset + li;
      const dstR = rowByteOffset + ri;
      for (let ch = 0; ch < 3; ch++) {
        const lRef = rowSnap[li + ch] * 0.72 + rowSnap[rMirror + ch] * 0.28;
        const rRef = rowSnap[ri + ch] * 0.72 + rowSnap[lMirror + ch] * 0.28;
        const seamMid = (lRef + rRef) * 0.5;
        pix[dstL + ch] = Math.round(seamMid * (1 - alpha) + rowSnap[li + ch] * alpha);
        pix[dstR + ch] = Math.round(seamMid * (1 - alpha) + rowSnap[ri + ch] * alpha);
      }
    }
  }

  // 2. Top 4% Smooth Feathering into Uniform North Polar Ice-Cap Tone (#dce8f2 -> RGB 220, 232, 242)
  const northCapRows = Math.max(12, Math.round(outH * 0.04));
  const northIceRGB = [220, 232, 242];
  for (let py = 0; py < northCapRows; py++) {
    // Pure uniform ice cap on the outer pole ring (0..18% of band) so collapsed pole triangles have 0 variance
    const t = smoothstep(northCapRows * 0.18, northCapRows - 1, py);
    const rowBase = py * outW;
    for (let px = 0; px < outW; px++) {
      const i = (rowBase + px) * 4;
      pix[i] = Math.round(northIceRGB[0] * (1 - t) + pix[i] * t);
      pix[i + 1] = Math.round(northIceRGB[1] * (1 - t) + pix[i + 1] * t);
      pix[i + 2] = Math.round(northIceRGB[2] * (1 - t) + pix[i + 2] * t);
    }
  }

  // 3. Bottom 4% Smooth Feathering into Uniform South Polar Deep-Sea / Ice-Reef Tone (#0b2239 -> RGB 11, 34, 57)
  const southCapRows = Math.max(12, Math.round(outH * 0.045));
  const southSeaRGB = [11, 34, 57];
  for (let dy = 0; dy < southCapRows; dy++) {
    const py = outH - 1 - dy;
    const t = smoothstep(southCapRows * 0.22, southCapRows - 1, dy);
    const rowBase = py * outW;
    for (let px = 0; px < outW; px++) {
      const i = (rowBase + px) * 4;
      pix[i] = Math.round(southSeaRGB[0] * (1 - t) + pix[i] * t);
      pix[i + 1] = Math.round(southSeaRGB[1] * (1 - t) + pix[i + 1] * t);
      pix[i + 2] = Math.round(southSeaRGB[2] * (1 - t) + pix[i + 2] * t);
    }
  }

  outCtx.putImageData(outImg, 0, 0);
  return { canvas: outCanvas, imageData: outImg };
}

/**
 * Accurate Pixel-RGB Ocean Classifier:
 * Distinguishes deep navy sea, mid-ocean blue, and turquoise coastal lagoons/shoals
 * while NEVER misclassifying dark green rainforest/island foliage (where G > B + 6)!
 */
export function isOceanRGB(r: number, g: number, b: number): boolean {
  // Deep navy / abyssal ocean
  if (r < 26 && g < 56 && b > 34 && b >= g - 4) return true;
  // Classic blue water where blue exceeds red AND is not green foliage (b >= g - 6)
  if (b > r + 15 && b >= g - 6 && b > 48 && !(r > 165 && g > 170 && b > 175)) return true;
  // Bright turquoise / cyan coastal lagoons & shoals (high G and high B, very low R, B close to or above G)
  if (g > r + 28 && b > r + 28 && b > 82 && b >= g - 14) return true;
  return false;
}

export function sampleRGBAtLonLat(img: ImageData, lon: number, lat: number): [number, number, number] {
  const u = (((lon + 180) / 360) % 1 + 1) % 1;
  const v = Math.max(0, Math.min(0.9999, (90 - lat) / 180));
  const px = Math.min(img.width - 1, Math.max(0, Math.floor(u * img.width)));
  const py = Math.min(img.height - 1, Math.max(0, Math.floor(v * img.height)));
  const o = (py * img.width + px) * 4;
  return [img.data[o], img.data[o + 1], img.data[o + 2]];
}

/**
 * Checks a 3x3 neighborhood around (lon, lat) within [-72°, +78°] so continental settlements
 * sit solidly on land and never dangle on a 1px water coastline!
 */
export function isSolidLandAtLonLat(img: ImageData, lon: number, lat: number): boolean {
  if (lat < MIN_SAFE_LAT || lat > MAX_SAFE_LAT) return false;
  for (const dLat of [-0.35, 0, 0.35]) {
    for (const dLon of [-0.45, 0, 0.45]) {
      const [r, g, b] = sampleRGBAtLonLat(img, lon + dLon, lat + dLat);
      if (isOceanRGB(r, g, b)) return false;
    }
  }
  return true;
}

/**
 * Scores how strongly a pixel's RGB & spherical coordinate matches each of the 8 Super-Domains:
 * - 陨星域 (yunxing_crater): 深褐/暗灰陨石坑大陆 (NE)
 * - 大梵域 (dafan_desert): 沙黄色沙漠 (W)
 * - 剑冢域 (jianzhong_metal): 高海拔雪山与金铁山脊 (SW)
 * - 百瘴域 (baizhang_jungle): 深绿雨林 (S)
 * - 玄冰域 (xuanbing_tundra): 北境冰原 (N)
 * - 天衍域 (tianyan_lush): 中央绿地平原 (Center)
 * - 裂渊域 (lieyuan_abyss): 幽冥深谷暗色裂谷岩带 (SW-S canyon)
 * - 沧溟域 (cangming_island): 东海群岛与海域 (E)
 */
function scoreBiomeMatch(
  biome: BiomeType | undefined,
  r: number,
  g: number,
  b: number,
  lon: number,
  lat: number
): number {
  if (lat < MIN_SAFE_LAT || lat > MAX_SAFE_LAT) return -999;
  const ocean = isOceanRGB(r, g, b);

  if (biome === 'cangming_island') {
    if (lon < 42 || lat > 42 || lat < -58) return -120;
    // Prefer eastern archipelago islands first, while allowing turquoise sea lanes
    if (!ocean) return 112 - Math.hypot((lon - 116) * 0.35, lat + 6) * 0.45;
    return 48 - Math.hypot((lon - 112) * 0.35, lat + 6) * 0.35;
  }

  // All 7 land Super-Domains are strictly forbidden from sitting on ocean pixels!
  if (ocean) return -999;

  switch (biome) {
    case 'xuanbing_tundra': {
      // 北境冰原：高纬雪白/冰灰冻土大陆
      if (lat < 40 || lon > 48) return -140;
      const whiteness = (r + g + b) / 3;
      const isIce = r > 158 && g > 165 && b > 165;
      return (isIce ? 115 + whiteness * 0.08 : 22) - Math.hypot((lon + 28) * 0.35, lat - 64) * 0.65;
    }
    case 'yunxing_crater': {
      // 东北深褐/暗灰陨石坑大陆
      if (lat < 20 || lon < 12 || lon > 135) return -140;
      const isDarkCrater = r >= 32 && r <= 152 && Math.abs(r - g) < 30 && r >= b - 8 && g < 128;
      return (isDarkCrater ? 118 : 20) - Math.hypot((lon - 64) * 0.45, lat - 49) * 0.7;
    }
    case 'dafan_desert': {
      // 西极沙黄色沙漠
      if (lon > -16 || lat > 42 || lat < -26) return -140;
      const isSandYellow = r > 142 && g > 102 && r > b + 30 && r >= g + 6;
      return (isSandYellow ? 122 : 18) - Math.hypot((lon + 92) * 0.42, lat - 8) * 0.65;
    }
    case 'jianzhong_metal': {
      // 西南高海拔雪山与金铁险峰
      if (lat > -12 || lon > -62) return -140;
      const isSnowPeak = r > 148 && g > 148 && b > 138;
      const isMetalRidge = r > 78 && g > 68 && r >= b + 8;
      return (isSnowPeak ? 120 : isMetalRidge ? 92 : 30) - Math.hypot((lon + 112) * 0.45, lat + 40) * 0.7;
    }
    case 'lieyuan_abyss': {
      // 西南-南侧幽冥深谷暗色裂谷带
      if (lat > -14 || lon > -32 || lon < -102) return -140;
      const lum = (r + g + b) / 3;
      const isDarkAbyss = lum < 96;
      return (isDarkAbyss ? 118 : 38) - Math.hypot((lon + 68) * 0.55, lat + 43) * 0.75;
    }
    case 'baizhang_jungle': {
      // 南荒深绿雨林大陆
      if (lat > -12 || lon < -58 || lon > 48) return -140;
      const isDeepRainforest = g > 40 && g >= r + 4 && g >= b && r < 108;
      return (isDeepRainforest ? 120 : 28) - Math.hypot((lon + 18) * 0.5, lat + 45) * 0.7;
    }
    case 'tianyan_lush':
    default: {
      // 中央绿地平原腹地
      if (lon < -38 || lon > 64 || lat < -26 || lat > 46) return -100;
      const isLushPlain = g > 58 && g >= r - 16 && g > b + 8;
      return (isLushPlain ? 118 : 36) - Math.hypot((lon - 8) * 0.48, lat - 8) * 0.65;
    }
  }
}

/**
 * Automatically validates & snaps all 8 Super-Domains, 60 Provinces, and 1,200+ Sub-Settlements
 * onto matching continental pixel regions of the preprocessed offscreen Canvas within lat [-72°, +78°],
 * and rewires intra-domain overland roads so roads & arcs sit cleanly on continental plates!
 */
export function snapWorldNodesToCanvasPixels(world: WorldModel, img: ImageData): WorldModel {
  const isPlanetary = Boolean(world.super_domains && world.super_domains.length > 0);
  if (!isPlanetary) return world;

  const majorProvs = world.map_nodes.filter((n) => !n.parent_node_id);
  const subNodes = world.map_nodes.filter((n) => Boolean(n.parent_node_id));

  const placedProvLL = new Map<string, { lon: number; lat: number }>();

  // 1. Snap all 60 Major Provinces (州/国/境) onto high-scoring biome land pixels with mutual spacing
  const updatedMajors: MapNode[] = majorProvs.map((prov) => {
    const rawLL = worldXYToLonLat(prov.x, prov.y, true);
    let bestLon = rawLL.lon;
    let bestLat = Math.max(MIN_SAFE_LAT, Math.min(MAX_SAFE_LAT, rawLL.lat));

    const checkSpacing = (cLon: number, cLat: number, minDeg: number) => {
      for (const other of placedProvLL.values()) {
        const dLon = (((cLon - other.lon + 540) % 360) - 180) * Math.cos((cLat * Math.PI) / 180);
        if (Math.hypot(dLon, cLat - other.lat) < minDeg) return false;
      }
      return true;
    };

    const [r0, g0, b0] = sampleRGBAtLonLat(img, bestLon, bestLat);
    const curValid =
      prov.biome === 'cangming_island'
        ? scoreBiomeMatch(prov.biome, r0, g0, b0, bestLon, bestLat) > 35 && checkSpacing(bestLon, bestLat, 3.2)
        : isSolidLandAtLonLat(img, bestLon, bestLat) &&
          scoreBiomeMatch(prov.biome, r0, g0, b0, bestLon, bestLat) >= 72 &&
          checkSpacing(bestLon, bestLat, 3.2);

    if (!curValid) {
      let bestScore = -99999;
      const golden = 2.39996323;
      // Spiral search from 0.8° out to 75° to guarantee finding matching biome continent pixels!
      for (let step = 1; step <= 560; step++) {
        const radDeg = 0.8 + (step / 560) * 75;
        const ang = step * golden;
        const candLat = Math.max(MIN_SAFE_LAT, Math.min(MAX_SAFE_LAT, bestLat + Math.sin(ang) * radDeg * 0.82));
        const cosL = Math.max(0.28, Math.cos((candLat * Math.PI) / 180));
        let candLon = bestLon + (Math.cos(ang) * radDeg) / cosL;
        if (candLon > 180) candLon -= 360;
        if (candLon < -180) candLon += 360;

        if (prov.biome !== 'cangming_island' && !isSolidLandAtLonLat(img, candLon, candLat)) continue;
        if (!checkSpacing(candLon, candLat, step < 340 ? 3.4 : 2.0)) continue;

        const [cr, cg, cb] = sampleRGBAtLonLat(img, candLon, candLat);
        const sc = scoreBiomeMatch(prov.biome, cr, cg, cb, candLon, candLat) - radDeg * 0.32;
        if (sc > bestScore) {
          bestScore = sc;
          bestLon = candLon;
          bestLat = candLat;
          if (sc > 95 && radDeg < 20) break;
        }
      }
    }

    placedProvLL.set(prov.node_id, { lon: bestLon, lat: bestLat });
    const xy = lonLatToWorldXY(bestLon, bestLat);
    return { ...prov, x: xy.x, y: xy.y };
  });

  // 2. Snap all 1,200+ Sub-Settlements (村镇/妖巢) strictly onto dry land around their snapped parent province!
  const updatedSubs: MapNode[] = subNodes.map((sub, idx) => {
    const parentLL = placedProvLL.get(sub.parent_node_id || '') || worldXYToLonLat(sub.x, sub.y, true);
    const rawLL = worldXYToLonLat(sub.x, sub.y, true);

    let sLon = rawLL.lon;
    let sLat = Math.max(MIN_SAFE_LAT, Math.min(MAX_SAFE_LAT, rawLL.lat));

    const dLonParent = (((sLon - parentLL.lon + 540) % 360) - 180) * Math.cos((parentLL.lat * Math.PI) / 180);
    const distFromParent = Math.hypot(dLonParent, sLat - parentLL.lat);
    const needsRelocate =
      distFromParent > 6.5 ||
      (sub.biome !== 'cangming_island' && !isSolidLandAtLonLat(img, sLon, sLat));

    if (needsRelocate) {
      const golden = 2.39996323;
      let found = false;
      for (let k = 0; k < 64; k++) {
        const ang = (idx + k * 0.63) * golden;
        const maxR = sub.biome === 'cangming_island' ? 3.4 : 5.0;
        const rDeg = 0.65 + ((k % 16) / 16) * maxR;
        const cLat = Math.max(MIN_SAFE_LAT, Math.min(MAX_SAFE_LAT, parentLL.lat + Math.sin(ang) * rDeg * 0.85));
        const cosL = Math.max(0.28, Math.cos((cLat * Math.PI) / 180));
        let cLon = parentLL.lon + (Math.cos(ang) * rDeg) / cosL;
        if (cLon > 180) cLon -= 360;
        if (cLon < -180) cLon += 360;

        if (sub.biome === 'cangming_island') {
          const [r, g, b] = sampleRGBAtLonLat(img, cLon, cLat);
          if (!isOceanRGB(r, g, b) || k > 28) {
            sLon = cLon;
            sLat = cLat;
            found = true;
            break;
          }
        } else if (isSolidLandAtLonLat(img, cLon, cLat)) {
          sLon = cLon;
          sLat = cLat;
          found = true;
          break;
        }
      }
      if (!found) {
        sLon = parentLL.lon;
        sLat = Math.max(MIN_SAFE_LAT, Math.min(MAX_SAFE_LAT, parentLL.lat));
      }
    }

    const xy = lonLatToWorldXY(sLon, sLat);
    return { ...sub, x: xy.x, y: xy.y };
  });

  // 3. Rebuild intra-domain overland roads using snapped coordinates so golden roads stay cleanly on continents!
  const subIdsByParent = new Map<string, MapNode[]>();
  for (const s of updatedSubs) {
    if (!s.parent_node_id) continue;
    if (!subIdsByParent.has(s.parent_node_id)) subIdsByParent.set(s.parent_node_id, []);
    subIdsByParent.get(s.parent_node_id)!.push(s);
  }

  const majorById = new Map(updatedMajors.map((m) => [m.node_id, m]));
  // Preserve cross-domain strategic routes while replacing intra-domain links with clean nearest-neighbor graph
  for (const m of updatedMajors) {
    const crossDomainLinks = (m.connected_nodes || []).filter((c) => {
      const tgt = majorById.get(c.target_id);
      return tgt && tgt.super_domain !== m.super_domain;
    });
    m.connected_nodes = [...crossDomainLinks];
  }

  const domainNames = Array.from(new Set(updatedMajors.map((m) => m.super_domain)));
  for (const domName of domainNames) {
    const domProvs = updatedMajors.filter((m) => m.super_domain === domName);
    for (const a of domProvs) {
      const llA = placedProvLL.get(a.node_id)!;
      const neighbors = domProvs
        .filter((b) => b.node_id !== a.node_id)
        .map((b) => {
          const llB = placedProvLL.get(b.node_id)!;
          const dLon = (((llB.lon - llA.lon + 540) % 360) - 180) * Math.cos((llA.lat * Math.PI) / 180);
          return { b, degDist: Math.hypot(dLon, llB.lat - llA.lat) };
        })
        .sort((x, y) => x.degDist - y.degDist)
        .slice(0, 2);

      for (const { b, degDist } of neighbors) {
        const hours = Math.max(24, Math.round(degDist * 4.2));
        const danger: DangerLevel =
          a.province_suffix === '境' || b.province_suffix === '境' ? 'high' : 'medium';
        if (!a.connected_nodes.some((c) => c.target_id === b.node_id)) {
          a.connected_nodes.push({ target_id: b.node_id, travel_hours: hours, danger_level: danger });
        }
        if (!b.connected_nodes.some((c) => c.target_id === a.node_id)) {
          b.connected_nodes.push({ target_id: a.node_id, travel_hours: hours, danger_level: danger });
        }
      }
    }
  }

  // Re-attach child village/lair connections with updated distances
  for (const m of updatedMajors) {
    const children = subIdsByParent.get(m.node_id) || [];
    for (const s of children) {
      const actualDist = Math.hypot(s.x - m.x, s.y - m.y);
      const isMortal = s.scale_type === 'village';
      const travelHours = isMortal ? Math.round(6 + actualDist * 0.22) : Math.round(14 + actualDist * 0.4);
      const danger = s.connected_nodes[0]?.danger_level || (isMortal ? 'safe' : 'high');
      s.connected_nodes = [{ target_id: m.node_id, travel_hours: travelHours, danger_level: danger }];
      m.connected_nodes.push({ target_id: s.node_id, travel_hours: travelHours, danger_level: danger });
    }
  }

  // 4. Recompute Super-Domain Banner Centroids directly from snapped provinces (and ensure land banner sits on land!)
  const updatedDomains = world.super_domains?.map((dom) => {
    const domProvs = updatedMajors.filter((p) => p.super_domain === dom.name);
    if (domProvs.length === 0) return dom;

    // Circular mean for longitude, clamped mean for latitude
    let sumSin = 0,
      sumCos = 0,
      sumLat = 0;
    for (const p of domProvs) {
      const ll = placedProvLL.get(p.node_id)!;
      const rad = (ll.lon * Math.PI) / 180;
      sumSin += Math.sin(rad);
      sumCos += Math.cos(rad);
      sumLat += ll.lat;
    }
    let cLon = (Math.atan2(sumSin / domProvs.length, sumCos / domProvs.length) * 180) / Math.PI;
    let cLat = Math.max(MIN_SAFE_LAT, Math.min(MAX_SAFE_LAT, sumLat / domProvs.length));

    if (dom.biome !== 'cangming_island' && !isSolidLandAtLonLat(img, cLon, cLat)) {
      // Snap domain title to the province closest to centroid so domain title never floats on an ocean bay!
      let nearest = placedProvLL.get(domProvs[0].node_id)!;
      let minD = Infinity;
      for (const p of domProvs) {
        const ll = placedProvLL.get(p.node_id)!;
        const d = Math.hypot(ll.lon - cLon, ll.lat - cLat);
        if (d < minD) {
          minD = d;
          nearest = ll;
        }
      }
      cLon = nearest.lon;
      cLat = nearest.lat;
    }

    const xy = lonLatToWorldXY(cLon, cLat);
    return { ...dom, center_x: Math.round(xy.x), center_y: Math.round(xy.y) };
  });

  return {
    ...world,
    super_domains: updatedDomains,
    map_nodes: [...updatedMajors, ...updatedSubs],
  };
}
