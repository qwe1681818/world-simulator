import type { NovelGeography, MapNode } from '../types/world';

/**
 * 5-Layer Sparse-Constraint Geophysical Planet Synthesizer (Google-Earth / NASA Blue Marble Grade)
 *
 * Synthesizes photorealistic continents, inland seas, island arcs, folded mountain cordilleras,
 * dendritic river valleys, turquoise lakes, meandering estuaries, and 2D rain-shadow climate zones
 * around the 10% sparse novel geography anchors.
 */
export function buildNovelTerrain(geo: NovelGeography, nodes: MapNode[], w: number, h: number) {
  const N = w * h;
  const height = new Float32Array(N);
  const moisture = new Float32Array(N);
  const lakeMask = new Uint8Array(N);
  const urbanMask = new Uint8Array(N);
  const channels = new Uint8Array(N);
  const plume = new Float32Array(N);
  const issues: string[] = [];

  // --- 1. Seeded Deterministic PRNG & Fast 3D Spherical Lattice Noise ---
  let rngState = (geo.seed >>> 0) || 0x9e3779b9;
  const rand = () => {
    rngState = (Math.imul(rngState, 1664525) + 1013904223) >>> 0;
    return rngState / 4294967296;
  };

  const ox = new Float32Array(12);
  const oy = new Float32Array(12);
  const oz = new Float32Array(12);
  for (let i = 0; i < 12; i++) {
    ox[i] = (rand() - 0.5) * 89.7;
    oy[i] = (rand() - 0.5) * 89.7;
    oz[i] = (rand() - 0.5) * 89.7;
  }
  const seedSalt = (geo.seed >>> 0) ^ 0x85ebca6b;

  const hash3 = (ix: number, iy: number, iz: number): number => {
    let n = Math.imul(ix, 374761393) ^ Math.imul(iy, 668265263) ^ Math.imul(iz, 1442695041) ^ seedSalt;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  };

  const noise3 = (x: number, y: number, z: number): number => {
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
    return x00 + (x10 - x00) * uy + (x01 + (x11 - x01) * uy - (x00 + (x10 - x00) * uy)) * uz;
  };

  const fbm = (x: number, y: number, z: number, octaves: number, baseIdx = 0): number => {
    let sum = 0;
    let amp = 0.53;
    let freq = 1.0;
    for (let i = 0; i < octaves; i++) {
      const k = (baseIdx + i) % 12;
      sum += amp * noise3(x * freq + ox[k], y * freq + oy[k], z * freq + oz[k]);
      freq *= 2.08;
      amp *= 0.5;
    }
    return sum;
  };

  const ridgedFbm = (x: number, y: number, z: number, octaves: number, baseIdx = 4): number => {
    let sum = 0;
    let amp = 0.56;
    let freq = 1.0;
    let weight = 1.0;
    for (let i = 0; i < octaves; i++) {
      const k = (baseIdx + i) % 12;
      let sig = 1.0 - Math.abs(noise3(x * freq + ox[k], y * freq + oy[k], z * freq + oz[k]) * 2.0 - 1.0);
      sig = sig * sig * weight;
      weight = Math.max(0.22, Math.min(1.0, sig * 1.85));
      sum += sig * amp;
      freq *= 2.15;
      amp *= 0.48;
    }
    return sum;
  };

  // --- 2. Sprawling Fractal Supercontinents, Inland Seas, Island Arcs & Folded Cordilleras ---
  // Precompute macro domain-warped tectonic fields on a 1/2 coarse grid then bilinearly upsample + add crisp fine detail
  const cw = Math.max(128, w >> 1);
  const ch = Math.max(64, h >> 1);
  const macroPlate = new Float32Array(cw * ch);
  const macroOrogen = new Float32Array(cw * ch);
  const macroClimWarp = new Float32Array(cw * ch);

  const farContinentLon = -112 + (rand() - 0.5) * 32;
  const southContinentLon = 134 + (rand() - 0.5) * 30;

  for (let cyIdx = 0; cyIdx < ch; cyIdx++) {
    const lat = 90 - ((cyIdx + 0.5) * 180) / ch;
    const latRad = (lat * Math.PI) / 180;
    const cosL = Math.cos(latRad);
    const sinL = Math.sin(latRad);
    // Keep Southern Ocean open below -66° and taper extreme North Pole
    const polarEnvelope =
      lat < -62 ? Math.max(0, (lat + 72) / 10) : lat > 74 ? Math.max(0.2, (86 - lat) / 12) : 1.0;

    for (let cxIdx = 0; cxIdx < cw; cxIdx++) {
      const lon = ((cxIdx + 0.5) * 360) / cw - 180;
      const lonRad = (lon * Math.PI) / 180;
      const ux = cosL * Math.cos(lonRad);
      const uy = sinL;
      const uz = -cosL * Math.sin(lonRad);

      // Strong 2-layer Domain Warping -> creates Eurasia/Mediterranean-like peninsulas, bays, inland seas & island arcs!
      const wx = fbm(ux * 1.85, uy * 1.85, uz * 1.85, 3, 0) - 0.5;
      const wy = fbm(ux * 1.85 + 6.7, uy * 1.85 - 4.2, uz * 1.85 + 3.9, 3, 2) - 0.5;
      const wz = fbm(ux * 1.85 - 5.1, uy * 1.85 + 5.8, uz * 1.85 - 3.3, 3, 5) - 0.5;

      const px = ux + wx * 0.72;
      const py = uy + wy * 0.72;
      const pz = uz + wz * 0.72;

      // Rich fractal continental field (dominant weight so coastlines are deeply irregular, NEVER round blobs!)
      const contFbm = fbm(px * 1.95, py * 1.95, pz * 1.95, 5, 1);
      const archipelagoBelt = ridgedFbm(px * 5.4, py * 5.4, pz * 5.4, 3, 8);

      // Broad tectonic plate envelopes (~38% global land cover):
      // 1) Main Eurasian-scale landmass spanning (-45..+52 lon, -26..+64 lat)
      const dMain = Math.hypot((lon - 2 + wx * 55) / 64, (lat - 16 + wy * 42) / 48);
      const mainBias = Math.max(-0.22, 0.24 - dMain * 0.34);

      // 2) Guaranteed Eastern Ocean Basin around lon +68..+108 so East-flowing `outlet` rivers reach deep open ocean!
      const eastSeaTrench = Math.exp(-Math.pow((((lon - 84 - wx * 18 + 540) % 360) - 180) / 22, 2)) * 0.44;

      // 3) Western Americas-like elongated N-S continent & Southern Australia-like landmass
      const dWest = Math.hypot((((lon - farContinentLon + wx * 38 + 540) % 360) - 180) / 36, (lat - 8 + wy * 30) / 58);
      const westBias = Math.max(-0.22, 0.22 - dWest * 0.34);

      const dSouth = Math.hypot((((lon - southContinentLon + wx * 32 + 540) % 360) - 180) / 36, (lat + 26 + wy * 22) / 28);
      const southBias = Math.max(-0.22, 0.19 - dSouth * 0.36);

      const plateBias = Math.max(mainBias, westBias, southBias) - eastSeaTrench;
      let rawCont = (contFbm - 0.485) * 1.18 + plateBias;

      // Volcanic island arcs along continental margins (like Japan / Ryukyu / Indonesia!)
      if (rawCont > -0.14 && rawCont < 0.02 && archipelagoBelt > 0.66) {
        rawCont += (archipelagoBelt - 0.66) * 0.55;
      }

      rawCont = rawCont * polarEnvelope - (1 - polarEnvelope) * 0.42;

      // Tectonic collision mountain cordillera belts (narrow, sinuous high mountain chains like Himalayas / Kunlun / Andes!)
      const beltSpine = ridgedFbm(px * 2.8 + 8.3, py * 2.8 - 4.1, pz * 2.8 + 2.7, 3, 3);
      const orogen = Math.pow(Math.max(0, beltSpine - 0.36) / 0.64, 1.55);

      const cIdx = cyIdx * cw + cxIdx;
      macroPlate[cIdx] = rawCont;
      macroOrogen[cIdx] = orogen;
      macroClimWarp[cIdx] = wx * 22 + wy * 18;
    }
  }

  const sampleCoarse = (grid: Float32Array, x: number, y: number): number => {
    const fx = ((x + 0.5) / w) * cw - 0.5;
    const fy = Math.max(0, Math.min(ch - 1.001, ((y + 0.5) / h) * ch - 0.5));
    const x0 = ((Math.floor(fx) % cw) + cw) % cw;
    const x1 = (x0 + 1) % cw;
    const y0 = Math.floor(fy);
    const y1 = Math.min(ch - 1, y0 + 1);
    const tx = fx - Math.floor(fx);
    const ty = fy - y0;
    const v0 = grid[y0 * cw + x0] * (1 - tx) + grid[y0 * cw + x1] * tx;
    const v1 = grid[y1 * cw + x0] * (1 - tx) + grid[y1 * cw + x1] * tx;
    return v0 * (1 - ty) + v1 * ty;
  };

  // Full-resolution synthesis with fine fractal coastlines, folded ridges, dendritic valleys & ocean bathymetry
  const climLatShift = new Float32Array(N);
  for (let y = 0; y < h; y++) {
    const lat = 90 - ((y + 0.5) * 180) / h;
    const latRad = (lat * Math.PI) / 180;
    const cosL = Math.cos(latRad);
    const sinL = Math.sin(latRad);

    for (let x = 0; x < w; x++) {
      const lon = ((x + 0.5) * 360) / w - 180;
      const lonRad = (lon * Math.PI) / 180;
      const ux = cosL * Math.cos(lonRad);
      const uy = sinL;
      const uz = -cosL * Math.sin(lonRad);

      const i = y * w + x;
      const basePlate = sampleCoarse(macroPlate, x, y);
      const orogen = sampleCoarse(macroOrogen, x, y);
      climLatShift[i] = sampleCoarse(macroClimWarp, x, y);

      // Fine coastal fjords, rias, bays & offshore islets
      const fineCoast = fbm(ux * 14.5, uy * 14.5, uz * 14.5, 3, 6) - 0.5;
      const elevRaw = basePlate + fineCoast * 0.14;

      if (elevRaw > 0) {
        const foldDetail = ridgedFbm(ux * 11.2 + fineCoast * 0.8, uy * 11.2, uz * 11.2 + fineCoast * 0.8, 3, 4);
        const valleyTree = ridgedFbm(ux * 26.0, uy * 26.0, uz * 26.0, 2, 7);

        // Broad flat alluvial plains & gentle basins + towering folded mountain ranges strictly along tectonic belts!
        const plainBase = Math.min(0.14, elevRaw * 0.32);
        const hillBelt = Math.max(0, elevRaw - 0.22) * 0.42;
        const mtnSpine = orogen * (0.34 + foldDetail * 0.62) * Math.min(1, elevRaw * 5.0);
        let landH = plainBase + hillBelt + mtnSpine;

        // Dendritic fluvial valley incision primarily inside hills & mountain cordilleras (keeps lowlands smooth!)
        const valleyCut = Math.max(0, landH - 0.12) * (1.0 - valleyTree) * 0.46;
        landH = Math.max(0.006, landH - valleyCut);
        height[i] = Math.min(0.96, landH);
      } else {
        // Seafloor Bathymetry: wide shallow continental shelf -> continental slope -> abyssal plain & mid-ocean ridge!
        let seaD = elevRaw < -0.09 ? -0.09 + (elevRaw + 0.09) * 1.45 : elevRaw * 0.85;
        if (seaD < -0.15) {
          const midRidge = orogen * 0.16 + fineCoast * 0.04;
          seaD = Math.min(-0.05, seaD + midRidge);
        }
        height[i] = Math.max(-0.88, seaD);
      }
    }
  }

  // --- 3. Assimilate 10% Sparse Novel Geomorphological Clues (Soft Organic Fields, ZERO hard circles!) ---
  const byName = new Map(nodes.map((n) => [n.name, n]));
  const point = (n: MapNode) => ({
    x: Math.max(2, Math.min(w - 3, Math.floor(((148 + (n.x / 2000) * 74) * w) / 360))),
    y: Math.max(2, Math.min(h - 3, Math.floor(((56 + (n.y / 1200) * 52) * h) / 180))),
  });

  const urban = geo.genres.some((t) => t === '都市' || t === '赛博');
  const clueKindsByPlace = new Map<string, Set<string>>();
  for (const c of geo.clues) {
    if (!clueKindsByPlace.has(c.place)) clueKindsByPlace.set(c.place, new Set());
    clueKindsByPlace.get(c.place)!.add(c.kind);
  }
  for (const n of nodes) {
    const s = clueKindsByPlace.get(n.name) ?? new Set<string>();
    if (/(?:雪山|神山|剑峰|高峰|山脉|灵山|方寸山)/.test(n.name) && !s.has('island')) s.add('mountain');
    if (/(?:密林|森林|雨林|林海|毒瘴)/.test(n.name)) s.add('forest');
    if (/(?:沙漠|戈壁|沙海|瀚海|荒漠)/.test(n.name)) s.add('desert');
    if (/(?:大泽|仙湖|圣湖|天池|镜湖|青海)/.test(n.name)) s.add('lake');
    if (/(?:裂渊|深渊|海眼|大峡谷|绝谷)/.test(n.name)) s.add('canyon');
    if (/(?:仙岛|海岛|群岛)/.test(n.name)) s.add('island');
    clueKindsByPlace.set(n.name, s);
  }

  const moistureBias = new Float32Array(N); // Soft additive climate bias (+ for forest, - for desert)

  for (const [placeName, kinds] of clueKindsByPlace.entries()) {
    const n = byName.get(placeName);
    if (!n) continue;
    const p = point(n);
    const placeAngle = ((placeName.charCodeAt(0) * 37 + (placeName.charCodeAt(1) || 13)) % 360) * (Math.PI / 180);
    const cosA = Math.cos(placeAngle);
    const sinA = Math.sin(placeAngle);

    // Ensure story settlements sit on coherent continental/island land rather than tiny 3x3 dots
    if (!kinds.has('island')) {
      const landR = Math.max(7, Math.round(w / 38));
      for (let dy = -landR; dy <= landR; dy++) {
        const yy = p.y + dy;
        if (yy < 2 || yy >= h - 2) continue;
        for (let dx = -landR; dx <= landR; dx++) {
          const xx = (p.x + dx + w) % w;
          const idx = yy * w + xx;
          const warp = (noise3(xx * 0.16, yy * 0.16, 6.1) - 0.5) * 0.45;
          const fall = Math.max(0, 1 - Math.hypot(dx, dy) / landR + warp);
          if (fall > 0 && height[idx] < 0.08 * fall) {
            height[idx] = height[idx] * (1 - fall) + (0.09 * fall);
          }
        }
      }
    }

    if (kinds.has('island')) {
      const seaR = Math.max(8, Math.round(w / 34));
      for (let dy = -seaR; dy <= seaR; dy++) {
        const yy = p.y + dy;
        if (yy < 1 || yy >= h - 1) continue;
        for (let dx = -seaR; dx <= seaR; dx++) {
          const xx = (p.x + dx + w) % w;
          const idx = yy * w + xx;
          const dist = Math.hypot(dx, dy) / seaR;
          if (dist > 1) continue;
          const rNorm = dist + (noise3(xx * 0.22, yy * 0.22, 3.7) - 0.5) * 0.28;
          if (rNorm < 0.28) {
            height[idx] = Math.max(height[idx], 0.36 * (1 - rNorm / 0.28) + 0.08);
          } else if (rNorm < 0.9) {
            const moat = Math.sin(((rNorm - 0.28) / 0.62) * Math.PI);
            height[idx] = Math.min(height[idx], -0.15 * moat - 0.02);
          }
        }
      }
    }

    if (kinds.has('coast')) {
      const bayR = Math.max(6, Math.round(w / 42));
      for (let dy = -bayR; dy <= bayR; dy++) {
        const yy = p.y + dy;
        if (yy < 1 || yy >= h - 1) continue;
        for (let dx = 2; dx <= bayR * 1.4; dx++) {
          const xx = (p.x + dx + w) % w;
          const wgt = Math.max(0, 1 - Math.hypot(dx - bayR * 0.5, dy) / bayR);
          if (wgt > 0.15) height[yy * w + xx] = Math.min(height[yy * w + xx], -0.09 * wgt);
        }
      }
    }

    if (kinds.has('mountain')) {
      const rad = Math.max(8, Math.round(w / 30));
      for (let dy = -rad; dy <= rad; dy++) {
        const yy = p.y + dy;
        if (yy < 1 || yy >= h - 1) continue;
        for (let dx = -rad; dx <= rad; dx++) {
          const xx = (p.x + dx + w) % w;
          // Curved, branched cordillera spine instead of round bump!
          const curve = Math.sin((dx * cosA + dy * sinA) * 0.18) * (rad * 0.16);
          const along = (dx * cosA + dy * sinA) / (rad * 1.05);
          const across = (-dx * sinA + dy * cosA + curve) / (rad * 0.46);
          const d = Math.hypot(along, across);
          if (d >= 1.15) continue;
          const ridgeMod = ridgedFbm(xx * 0.15, yy * 0.15, 5.1, 3, 4);
          const fall = Math.max(0, 1 - d);
          const uplift = (0.38 + 0.36 * ridgeMod) * fall * fall + 0.2 * Math.pow(fall, 3);
          const idx = yy * w + xx;
          height[idx] = Math.min(0.95, Math.max(0.06, height[idx]) + uplift);
        }
      }
    }

    if (kinds.has('basin')) {
      const rad = Math.max(6, Math.round(w / 42));
      for (let dy = -rad; dy <= rad; dy++) {
        const yy = p.y + dy;
        if (yy < 1 || yy >= h - 1) continue;
        for (let dx = -rad; dx <= rad; dx++) {
          const xx = (p.x + dx + w) % w;
          const wgt = Math.max(0, 1 - Math.hypot(dx, dy) / rad);
          if (wgt > 0) {
            const idx = yy * w + xx;
            height[idx] = height[idx] * (1 - wgt * 0.75) + 0.07 * (wgt * 0.75);
          }
        }
      }
    }

    if (kinds.has('canyon')) {
      const rad = Math.max(6, Math.round(w / 48));
      for (let dy = -rad; dy <= rad; dy++) {
        const yy = p.y + dy;
        if (yy < 1 || yy >= h - 1) continue;
        for (let dx = -rad; dx <= rad; dx++) {
          const xx = (p.x + dx + w) % w;
          const along = (dx * cosA + dy * sinA) / rad;
          const across = (-dx * sinA + dy * cosA + Math.sin(along * 4.2) * 1.5) / (rad * 0.25);
          const trench = Math.exp(-across * across * 2.2) * Math.max(0, 1 - Math.abs(along));
          if (trench > 0.05) {
            const idx = yy * w + xx;
            height[idx] = Math.max(0.015, height[idx] * (1 - trench * 0.75));
          }
        }
      }
    }

    if (kinds.has('lake')) {
      const rad = Math.max(4, Math.round(w / 78));
      for (let dy = -rad; dy <= rad; dy++) {
        const yy = p.y + dy;
        if (yy < 1 || yy >= h - 1) continue;
        for (let dx = -rad; dx <= rad; dx++) {
          const xx = (p.x + dx + w) % w;
          const nJitter = (noise3(xx * 0.32, yy * 0.32, 9.2) - 0.5) * 0.48;
          if (Math.hypot(dx * 0.85, dy * 1.15) / rad + nJitter < 0.76 && (dx !== 0 || dy !== 0)) {
            const idx = yy * w + xx;
            if (height[idx] > 0) {
              lakeMask[idx] = 1;
              height[idx] = Math.max(0.02, height[idx] * 0.65);
            }
          }
        }
      }
    }

    if (kinds.has('forest') || kinds.has('desert')) {
      const delta = kinds.has('forest') ? 0.52 : -0.58;
      const rad = Math.max(10, Math.round(w / 22));
      for (let dy = -rad; dy <= rad; dy++) {
        const yy = p.y + dy;
        if (yy < 1 || yy >= h - 1) continue;
        for (let dx = -rad; dx <= rad; dx++) {
          const xx = (p.x + dx + w) % w;
          const warp = (fbm(xx * 0.08, yy * 0.08, 2.4, 2, 1) - 0.5) * 0.55;
          const fall = Math.max(0, Math.min(1, 1 - Math.hypot(dx, dy) / rad + warp));
          if (fall > 0) {
            const smooth = fall * fall * (3 - 2 * fall);
            moistureBias[yy * w + xx] += delta * smooth;
          }
        }
      }
    }
  }

  // Guarantee dry banks for all story settlements
  const anchors = nodes.map(point);
  const dryBanks = new Set<number>();
  for (let idxNode = 0; idxNode < nodes.length; idxNode++) {
    const p = anchors[idxNode];
    dryBanks.add(p.y * w + p.x);
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const ii = Math.max(0, Math.min(h - 1, p.y + dy)) * w + ((p.x + dx + w) % w);
        height[ii] = Math.max(0.048, height[ii]);
        lakeMask[ii] = 0;
      }
    }
    if (urban) {
      const uRad = Math.max(2, Math.round(w / 170));
      for (let dy = -uRad; dy <= uRad; dy++) {
        for (let dx = -uRad; dx <= uRad; dx++) {
          if (Math.hypot(dx, dy) <= uRad + 0.4) {
            urbanMask[Math.max(0, Math.min(h - 1, p.y + dy)) * w + ((p.x + dx + w) % w)] = 1;
          }
        }
      }
    }
  }

  // --- 4. True Ocean BFS Flood-Fill from Deepest Equatorial Water ---
  const ocean = new Uint8Array(N);
  const queue = new Int32Array(N);
  const equator = Math.floor(h / 2) * w;
  let deepest = equator;
  for (let i = equator + 1; i < equator + w; i++) {
    if (height[i] < height[deepest]) deepest = i;
  }
  if (height[deepest] > -0.05) height[deepest] = -0.45;

  let qTail = 0;
  const enqueue = (i: number) => {
    if (i < 0 || i >= N || height[i] > 0 || ocean[i]) return;
    ocean[i] = 1;
    queue[qTail++] = i;
  };
  enqueue(deepest);
  for (let qHead = 0; qHead < qTail; qHead++) {
    const i = queue[qHead];
    const x = i % w;
    enqueue(x === 0 ? i + w - 1 : i - 1);
    enqueue(x === w - 1 ? i - w + 1 : i + 1);
    enqueue(i - w);
    enqueue(i + w);
  }

  // Convert any inland below-sea-level basins that weren't connected to the true ocean into endorheic lakes or plains
  for (let i = 0; i < N; i++) {
    if (height[i] <= 0 && !ocean[i]) {
      height[i] = 0.035;
      lakeMask[i] = 1;
    }
  }

  // --- 5. Natural Dendritic Runoff Rivers + Guaranteed Meandering `outlet` Estuaries ---
  const riverFlow = new Float32Array(N);
  const buckets: number[][] = Array.from({ length: 64 }, () => []);
  for (let i = 0; i < N; i++) {
    if (height[i] > 0.01) {
      buckets[Math.min(63, Math.max(0, Math.floor(height[i] * 63)))].push(i);
      riverFlow[i] = height[i] > 0.38 ? 2.6 : height[i] > 0.18 ? 1.1 : 0.35;
    }
  }
  const d8 = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ];
  for (let b = 63; b >= 0; b--) {
    const cellList = buckets[b];
    for (let k = 0; k < cellList.length; k++) {
      const idx = cellList[k];
      const cx = idx % w;
      const cy = (idx / w) | 0;
      if (cy <= 1 || cy >= h - 2) continue;

      let bestNext = -1;
      let minH = height[idx];
      for (let d = 0; d < 8; d++) {
        const nx = (cx + d8[d][0] + w) % w;
        const ny = cy + d8[d][1];
        const nIdx = ny * w + nx;
        if (height[nIdx] < minH && !dryBanks.has(nIdx)) {
          minH = height[nIdx];
          bestNext = nIdx;
        }
      }
      if (bestNext >= 0) {
        riverFlow[bestNext] += riverFlow[idx];
      } else if (riverFlow[idx] > 32 && !dryBanks.has(idx) && height[idx] < 0.42) {
        lakeMask[idx] = 1;
      }
    }
  }

  // Carve guaranteed `outlet` navigable rivers to connected `ocean`
  const outletNames = new Set(geo.clues.filter((c) => c.kind === 'outlet').map((c) => c.place));
  for (const name of outletNames) {
    const n = byName.get(name);
    if (!n) continue;
    const p = point(n);

    let path: number[] = [];
    let reached = false;
    let y = p.y + 1;
    const meanderPhase = rand() * Math.PI * 2;

    for (let x = p.x; x < w - 1; x++) {
      const waveY =
        p.y + 1 + Math.round(2.5 * Math.sin((x - p.x) * 0.08 + meanderPhase) - 2.5 * Math.sin(meanderPhase));
      let bestY = y;
      let bestScore = 1e9;
      for (const candY of [y - 1, y, y + 1]) {
        if (candY < 2 || candY >= h - 2) continue;
        const ci = candY * w + x;
        if (dryBanks.has(ci)) continue;
        const sc = height[ci] * 3.2 + Math.abs(candY - waveY) * 0.08;
        if (sc < bestScore) {
          bestScore = sc;
          bestY = candY;
        }
      }
      if (dryBanks.has(bestY * w + x)) break;
      y = bestY;
      const i = y * w + x;
      if (ocean[i]) {
        reached = true;
        break;
      }
      path.push(i);
    }

    if (!reached) {
      path = [];
      y = p.y + 1;
      for (let x = p.x; x > 1; x--) {
        const ci = y * w + x;
        if (dryBanks.has(ci)) {
          if (!dryBanks.has((y + 1) * w + x)) y = y + 1;
          else break;
        }
        const ii = y * w + x;
        if (ocean[ii]) {
          reached = true;
          break;
        }
        path.push(ii);
      }
    }

    if (!reached) {
      issues.push(name + ' 的水路未能接到海面');
      continue;
    }

    for (let j = 0; j < path.length; j++) {
      const i = path[j];
      const prog = j / Math.max(1, path.length);
      height[i] = -(0.012 + 0.055 * prog);
      channels[i] = 1;
      if (prog > 0.7 && i + w < N && !dryBanks.has(i + w)) {
        height[i + w] = Math.min(height[i + w], -0.018);
        channels[i + w] = 1;
      }
    }

    const mouthIdx = path[path.length - 1] ?? p.y * w + p.x;
    const mx = mouthIdx % w;
    const my = (mouthIdx / w) | 0;
    const plumeR = Math.max(5, Math.round(w / 64));
    for (let dy = -plumeR; dy <= plumeR; dy++) {
      const yy = my + dy;
      if (yy < 1 || yy >= h - 1) continue;
      for (let dx = -2; dx <= plumeR * 1.5; dx++) {
        const xx = (mx + dx + w) % w;
        const ii = yy * w + xx;
        if (ocean[ii] || channels[ii]) {
          plume[ii] = Math.max(plume[ii], Math.max(0, 1 - Math.hypot(dx * 0.75, dy) / plumeR));
        }
      }
    }
  }

  // --- 6. Continuous 2D Prevailing Wind & Orographic Rain-Shadow Moisture Simulation (ZERO horizontal stripes!) ---
  // Sweep BOTH East->West (monsoon/trades) and West->East (westerlies) weighted smoothly by domain-warped latitude,
  // with vertical meridional mixing + 2D spatial smoothing so biome transitions curve naturally like Google Earth!
  const vaporWestward = new Float32Array(N);
  const vaporEastward = new Float32Array(N);

  for (let step = 0; step < w; step++) {
    // Pass 1: East -> West maritime monsoon & trade wind advection
    const xW = w - 1 - step;
    const xPrevW = (xW + 1) % w;
    for (let y = 0; y < h; y++) {
      const i = y * w + xW;
      if (ocean[i] || height[i] <= 0 || lakeMask[i]) {
        vaporWestward[i] = 1.0;
      } else {
        const vMid = vaporWestward[y * w + xPrevW];
        const vUp = vaporWestward[Math.max(0, y - 1) * w + xPrevW];
        const vDn = vaporWestward[Math.min(h - 1, y + 1) * w + xPrevW];
        const advected = vMid * 0.6 + (vUp + vDn) * 0.2;
        const upslope = Math.max(0, height[i] - Math.max(0, height[y * w + xPrevW]));
        const scaleStep = 512 / w;
        vaporWestward[i] = Math.max(
          0.04,
          advected - 0.0055 * scaleStep - upslope * 1.45 - (height[i] > 0.38 ? 0.024 * scaleStep : 0)
        );
      }
    }

    // Pass 2: West -> East mid-latitude westerly advection
    const xE = step;
    const xPrevE = (xE - 1 + w) % w;
    for (let y = 0; y < h; y++) {
      const i = y * w + xE;
      if (ocean[i] || height[i] <= 0 || lakeMask[i]) {
        vaporEastward[i] = 1.0;
      } else {
        const vMid = vaporEastward[y * w + xPrevE];
        const vUp = vaporEastward[Math.max(0, y - 1) * w + xPrevE];
        const vDn = vaporEastward[Math.min(h - 1, y + 1) * w + xPrevE];
        const advected = vMid * 0.6 + (vUp + vDn) * 0.2;
        const upslope = Math.max(0, height[i] - Math.max(0, height[y * w + xPrevE]));
        const scaleStep = 512 / w;
        vaporEastward[i] = Math.max(
          0.04,
          advected - 0.0055 * scaleStep - upslope * 1.45 - (height[i] > 0.38 ? 0.024 * scaleStep : 0)
        );
      }
    }
  }

  const rawMoist = new Float32Array(N);
  for (let y = 0; y < h; y++) {
    const lat = 90 - ((y + 0.5) * 180) / h;
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      // Domain-warped effective climate latitude -> wavy, organic Sahara/Sahel/Rainforest boundaries!
      const effAbsLat = Math.max(0, Math.abs(lat + climLatShift[i] * 0.65));

      // Smooth cosine blend between trade winds (low lat -> westward) and westerlies (mid lat -> eastward)
      const westerlyMix = Math.max(0, Math.min(1, (effAbsLat - 22) / 22));
      const smoothW = westerlyMix * westerlyMix * (3 - 2 * westerlyMix);
      const advectedVapor = vaporWestward[i] * (1 - smoothW) + vaporEastward[i] * smoothW;

      // Smooth Hadley cell precipitation curve: wet equator, dry subtropical ridge (~25°), wet temperate (~48°)
      const eqWet = Math.exp(-Math.pow(effAbsLat / 15, 2)) * 0.34;
      const subtropDry = Math.exp(-Math.pow((effAbsLat - 25) / 10.5, 2)) * 0.34;
      const tempWet = Math.exp(-Math.pow((effAbsLat - 50) / 16, 2)) * 0.22;

      const riverHumid = Math.min(0.24, riverFlow[i] * 0.01);
      const m = advectedVapor * 0.72 + 0.22 + eqWet + tempWet - subtropDry + riverHumid + moistureBias[i];
      rawMoist[i] = Math.max(0.02, Math.min(1.0, m));
    }
  }

  // 2-pass separable 2D smoothing on moisture so zero pixel/scanline artifacts exist anywhere!
  const tmpMoist = new Float32Array(N);
  const radM = Math.max(2, Math.round(w / 180));
  for (let y = 0; y < h; y++) {
    const row = y * w;
    for (let x = 0; x < w; x++) {
      let s = 0;
      for (let k = -radM; k <= radM; k++) s += rawMoist[row + ((x + k + w) % w)];
      tmpMoist[row + x] = s / (radM * 2 + 1);
    }
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let s = 0;
      for (let k = -radM; k <= radM; k++) s += tmpMoist[Math.max(0, Math.min(h - 1, y + k)) * w + x];
      moisture[y * w + x] = s / (radM * 2 + 1);
    }
  }

  // --- 7. NASA Blue Marble / Google Earth Satellite Coloring ---
  const pixels = new Uint8ClampedArray(N * 4);
  const riverThreshold = w >= 900 ? 40 : 22;

  const lerpRGB = (
    c1: [number, number, number],
    c2: [number, number, number],
    t: number
  ): [number, number, number] => {
    const u = Math.max(0, Math.min(1, t));
    return [c1[0] + (c2[0] - c1[0]) * u, c1[1] + (c2[1] - c1[1]) * u, c1[2] + (c2[2] - c1[2]) * u];
  };

  for (let y = 0; y < h; y++) {
    const lat = 90 - ((y + 0.5) * 180) / h;
    const absLat = Math.abs(lat);
    const temp = Math.max(0, 1.0 - Math.pow(absLat / 78, 1.45));
    const yUp = Math.max(0, y - 1);
    const yDn = Math.min(h - 1, y + 1);

    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const e = height[i];
      const xL = x === 0 ? w - 1 : x - 1;
      const xR = x === w - 1 ? 0 : x + 1;

      const dzdx = (height[y * w + xR] - height[y * w + xL]) * (w / 512);
      const dzdy = (height[yDn * w + x] - height[yUp * w + x]) * (h / 256);
      const slope = Math.hypot(dzdx, dzdy);
      const sunIllum = (-dzdx * 0.72 - dzdy * 0.55) * 3.2;
      const shade =
        e <= 0
          ? 1.0 + Math.max(-0.07, Math.min(0.07, sunIllum * 0.32))
          : 0.96 + Math.max(-0.24, Math.min(0.2, sunIllum));

      let r = 0,
        g = 0,
        b = 0;

      if (e <= 0) {
        if (channels[i]) {
          const sed = plume[i] * 0.55;
          r = 40 + sed * 80;
          g = 108 + sed * 30;
          b = 148 - sed * 28;
        } else {
          // Luminous Google-Earth Azure Bathymetry: cyan-blue shallow shelf -> rich orbital cobalt -> deep navy trenches!
          const shelf = Math.exp(e * 12.0);
          const trench = Math.max(0, Math.min(1, (-e - 0.16) * 1.7));
          r = 32 + shelf * 46 - trench * 10;
          g = 78 + shelf * 68 - trench * 20;
          b = 158 + shelf * 52 - trench * 26;

          if (plume[i] > 0.01) {
            const pf = Math.min(0.76, plume[i] * 0.76);
            r = r * (1 - pf) + 148 * pf;
            g = g * (1 - pf) + 136 * pf;
            b = b * (1 - pf) + 108 * pf;
          }
        }
      } else if (lakeMask[i]) {
        r = 30;
        g = 114;
        b = 148;
      } else if (riverFlow[i] >= riverThreshold && e < 0.44 && !dryBanks.has(i)) {
        r = 40;
        g = 104;
        b = 140;
      } else if (urbanMask[i]) {
        const tex = (noise3(x * 0.7, y * 0.7, 4.1) - 0.5) * 18;
        r = 126 + tex;
        g = 130 + tex;
        b = 136 + tex;
      } else {
        const m = moisture[i];
        const texFine = (noise3(x * 0.35, y * 0.35, 1.9) - 0.5) * 14;
        const snowLine = 0.44 + temp * 0.32;
        const isSteepCliff = slope > 0.065 && e > 0.22;

        // Continuous multi-stop NASA Blue Marble biome ramp along moisture `m`:
        // Sahara Sand -> Pinkish Sandstone / Dry Steppe -> Olive Savanna -> Temperate Green -> Deep Monsoon Forest
        let groundRGB: [number, number, number];
        if (m < 0.24) {
          groundRGB = lerpRGB([226, 198, 166], [194, 164, 128], m / 0.24);
        } else if (m < 0.42) {
          groundRGB = lerpRGB([194, 164, 128], [134, 134, 92], (m - 0.24) / 0.18);
        } else if (m < 0.66) {
          groundRGB = lerpRGB([134, 134, 92], [72, 108, 68], (m - 0.42) / 0.24);
        } else {
          groundRGB = lerpRGB([72, 108, 68], [38, 78, 48], (m - 0.66) / 0.34);
        }

        // High-altitude rocky plateau transition (Tibetan / Alpine brownish-grey above e = 0.30)
        if (e > 0.28) {
          const rockMix = Math.min(0.85, (e - 0.28) * 2.1);
          groundRGB = lerpRGB(groundRGB, [132, 118, 104], rockMix);
        }

        if (absLat > 78 && slope < 0.08) {
          groundRGB = [226, 235, 243];
        } else if (e > snowLine && !isSteepCliff) {
          const snowMix = Math.min(1, (e - snowLine) * 8.0);
          groundRGB = lerpRGB([126, 118, 110], [242, 246, 250], snowMix);
        } else if (isSteepCliff) {
          groundRGB = lerpRGB(groundRGB, [106, 98, 92], Math.min(0.9, (slope - 0.065) * 12));
        }

        const rLand = groundRGB[0] + texFine * 0.75;
        const gLand = groundRGB[1] + texFine * 0.7;
        const bLand = groundRGB[2] + texFine * 0.55;

        // Smooth sub-pixel coastal shoreline anti-aliasing (eliminates blocky coastline stair-steps!)
        if (e < 0.018) {
          const shoreT = Math.max(0, Math.min(1, e / 0.018));
          const smoothShore = shoreT * shoreT * (3 - 2 * shoreT);
          r = 74 * (1 - smoothShore) + rLand * smoothShore;
          g = 138 * (1 - smoothShore) + gLand * smoothShore;
          b = 188 * (1 - smoothShore) + bLand * smoothShore;
        } else {
          r = rLand;
          g = gLand;
          b = bLand;
        }
      }

      const p4 = i * 4;
      pixels[p4] = Math.max(0, Math.min(255, Math.round(r * shade)));
      pixels[p4 + 1] = Math.max(0, Math.min(255, Math.round(g * shade)));
      pixels[p4 + 2] = Math.max(0, Math.min(255, Math.round(b * shade)));
      pixels[p4 + 3] = 255;
    }
  }

  return { height, pixels, issues, channels };
}
