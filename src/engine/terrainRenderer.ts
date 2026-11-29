import type { BiomeType, MapNode, NodeScaleType, SuperDomainInfo } from '../types/world';

export function resolveNodeScale(node: MapNode): NodeScaleType {
  if (node.scale_type) return node.scale_type;
  if (node.province_suffix === '境' && node.parent_node_id) return 'lair_dungeon';
  const nm = node.name || '';
  if (/皇城|圣城|大洲|中枢/.test(nm) || (!node.parent_node_id && node.province_suffix)) {
    return 'continent_hub';
  }
  if (/城|总坛|山门|内殿|大营|关|港|堡|坊/.test(nm) || node.tier_level >= 3) {
    return 'town';
  }
  if (/巢|窟|秘境|遗迹|封魔|禁地/.test(nm)) {
    return 'lair_dungeon';
  }
  return 'village';
}

function hash2D(ix: number, iy: number, seed: number): number {
  let n = ix * 374761393 + iy * 668265263 + seed * 1442695041;
  n = (n ^ (n >> 13)) * 1274126177;
  return ((n ^ (n >> 16)) >>> 0) / 4294967296;
}

function smoothNoise(x: number, y: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2D(ix, iy, seed);
  const b = hash2D(ix + 1, iy, seed);
  const c = hash2D(ix, iy + 1, seed);
  const d = hash2D(ix + 1, iy + 1, seed);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x: number, y: number, seed: number): number {
  let val = 0;
  let amp = 0.52;
  let freq = 1;
  for (let i = 0; i < 4; i++) {
    val += amp * smoothNoise(x * freq, y * freq, seed + i * 97);
    freq *= 2.05;
    amp *= 0.5;
  }
  return val;
}

const BIOME_PALETTES: Record<
  BiomeType,
  { low: [number, number, number]; mid: [number, number, number]; high: [number, number, number]; shore: [number, number, number] }
> = {
  // 天衍域：苍翠灵脉沃野
  tianyan_lush: { low: [25, 50, 39], mid: [36, 63, 44], high: [66, 84, 68], shore: [62, 82, 70] },
  // 沧溟域：珊瑚礁与火山群岛
  cangming_island: { low: [24, 58, 58], mid: [34, 72, 62], high: [68, 86, 78], shore: [78, 118, 112] },
  // 百瘴域：南荒墨绿毒瘴雨林
  baizhang_jungle: { low: [22, 42, 34], mid: [38, 34, 52], high: [58, 42, 68], shore: [48, 64, 54] },
  // 剑冢域：西南赤铜玄铁险峰
  jianzhong_metal: { low: [44, 38, 34], mid: [66, 52, 40], high: [102, 82, 64], shore: [68, 60, 52] },
  // 大梵域：西极黄沙戈壁
  dafan_desert: { low: [64, 52, 32], mid: [86, 68, 38], high: [110, 88, 52], shore: [82, 72, 48] },
  // 陨星域：东北焦黑天坑雷泽
  yunxing_crater: { low: [32, 28, 38], mid: [48, 38, 58], high: [74, 58, 88], shore: [50, 44, 62] },
  // 玄冰域：北冥极寒雪原冻土
  xuanbing_tundra: { low: [48, 66, 84], mid: [72, 94, 114], high: [122, 144, 164], shore: [74, 98, 118] },
  // 裂渊域：幽冥黑紫万丈深渊
  lieyuan_abyss: { low: [24, 16, 34], mid: [40, 22, 54], high: [66, 36, 82], shore: [46, 30, 62] },
};

export interface CachedWorldAtlas {
  canvas: HTMLCanvasElement;
  minX: number;
  minY: number;
  width: number;
  height: number;
  domainBanners: {
    name: string;
    subtitle: string;
    factions: string;
    category: 'human_prosperous' | 'alien_perilous';
    x: number;
    y: number;
  }[];
}

/**
 * Renders the planetary Flat World Map onto an offscreen canvas cache.
 * Supports both the 8-Super-Domain planetary world (with 8 distinct ecological biomes)
 * and smaller regional maps cleanly in < 40ms!
 */
export function buildWorldAtlasCache(
  nodes: MapNode[],
  worldId: string,
  superDomains?: SuperDomainInfo[]
): CachedWorldAtlas {
  // Use major anchors (exclude tiny sub-villages/lairs) for landmass silhouette so thousands of sub-points cost 0 terrain time!
  const majorNodes = nodes.filter((n) => !n.parent_node_id);
  const refNodes = majorNodes.length > 0 ? majorNodes : nodes;

  let minNodeX = Infinity,
    maxNodeX = -Infinity,
    minNodeY = Infinity,
    maxNodeY = -Infinity;

  for (const n of nodes) {
    minNodeX = Math.min(minNodeX, n.x);
    maxNodeX = Math.max(maxNodeX, n.x);
    minNodeY = Math.min(minNodeY, n.y);
    maxNodeY = Math.max(maxNodeY, n.y);
  }
  if (!Number.isFinite(minNodeX)) {
    minNodeX = 0;
    maxNodeX = 2400;
    minNodeY = 0;
    maxNodeY = 1400;
  }

  const padX = 420;
  const padY = 340;
  const minX = Math.floor(minNodeX - padX);
  const minY = Math.floor(minNodeY - padY);
  const width = Math.max(1600, Math.ceil(maxNodeX - minNodeX + padX * 2));
  const height = Math.max(1000, Math.ceil(maxNodeY - minNodeY + padY * 2));

  // Keep grid ~520x340 pixels max so even huge 5500x3400 planetary maps generate in ~25ms!
  const scaleDown = Math.max(4, Math.ceil(Math.max(width / 540, height / 360)));
  const gw = Math.ceil(width / scaleDown);
  const gh = Math.ceil(height / scaleDown);

  let seed = 2026;
  for (let i = 0; i < worldId.length; i++) {
    seed = (seed * 31 + worldId.charCodeAt(i)) | 0;
  }

  const nodeMap = new Map(refNodes.map((n) => [n.node_id, n]));
  const landAnchors: {
    x: number;
    y: number;
    radius: number;
    elevBoost: number;
    biome: BiomeType;
  }[] = [];

  for (const n of refNodes) {
    const biome: BiomeType = n.biome || 'tianyan_lush';
    const isIslandBiome = biome === 'cangming_island';
    const radius = isIslandBiome ? 150 : 255;
    const elevBoost =
      biome === 'jianzhong_metal' || biome === 'xuanbing_tundra' || /山|峰|谷|境/.test(n.name)
        ? 0.24
        : 0.08;
    landAnchors.push({ x: n.x, y: n.y, radius, elevBoost, biome });

    // Add continental land bridges for overland routes (skip sea/island routes so Cangming stays an archipelago!)
    if (!isIslandBiome) {
      for (const c of n.connected_nodes || []) {
        const tgt = nodeMap.get(c.target_id);
        if (!tgt || n.node_id > tgt.node_id) continue;
        if (tgt.biome === 'cangming_island') continue;
        if (c.travel_hours <= 220) {
          landAnchors.push({
            x: (n.x + tgt.x) / 2,
            y: (n.y + tgt.y) / 2,
            radius: 175,
            elevBoost: 0.04,
            biome,
          });
        }
      }
    }
  }

  const lowCanvas = document.createElement('canvas');
  lowCanvas.width = gw;
  lowCanvas.height = gh;
  const lowCtx = lowCanvas.getContext('2d')!;
  const imgData = lowCtx.createImageData(gw, gh);
  const data = imgData.data;

  const elevGrid = new Float32Array(gw * gh);
  const biomeGrid: BiomeType[] = new Array(gw * gh);

  for (let py = 0; py < gh; py++) {
    const wy = minY + py * scaleDown;
    for (let px = 0; px < gw; px++) {
      const wx = minX + px * scaleDown;

      let influence = 0;
      let peakBoost = 0;
      let dominantBiome: BiomeType = 'tianyan_lush';
      let bestWeight = -1;

      for (let i = 0; i < landAnchors.length; i++) {
        const a = landAnchors[i];
        const dx = wx - a.x;
        const dy = wy - a.y;
        const d2 = dx * dx + dy * dy;
        const r2 = a.radius * a.radius;
        if (d2 < r2 * 3.0) {
          const w = Math.exp(-d2 / (r2 * 0.85));
          influence += w;
          if (w > bestWeight) {
            bestWeight = w;
            dominantBiome = a.biome;
          }
          if (w * a.elevBoost > peakBoost) peakBoost = w * a.elevBoost;
        }
      }

      const nVal = fbm(wx / 360, wy / 360, seed);
      const detail = fbm(wx / 120, wy / 120, seed + 503) * 0.18;
      const e = Math.min(1.38, influence * 0.56 + nVal * 0.50 + detail - 0.17 + peakBoost);
      const cellIdx = py * gw + px;
      elevGrid[cellIdx] = e;
      biomeGrid[cellIdx] = dominantBiome;
    }
  }

  for (let py = 0; py < gh; py++) {
    for (let px = 0; px < gw; px++) {
      const idx = py * gw + px;
      const e = elevGrid[idx];
      const pal = BIOME_PALETTES[biomeGrid[idx]] || BIOME_PALETTES.tianyan_lush;

      let r = 7,
        g = 15,
        b = 30;

      if (e < 0.34) {
        const t = Math.max(0, e / 0.34);
        r = Math.round(5 + t * 6);
        g = Math.round(12 + t * 12);
        b = Math.round(25 + t * 18);
      } else if (e < 0.47) {
        const t = (e - 0.34) / 0.13;
        r = Math.round(11 + t * 8);
        g = Math.round(24 + t * 18);
        b = Math.round(43 + t * 24);
      } else if (e < 0.5) {
        const t = (e - 0.47) / 0.03;
        r = Math.round(19 + t * 14);
        g = Math.round(42 + t * 20);
        b = Math.round(67 + t * 16);
      } else if (e < 0.535) {
        [r, g, b] = pal.shore;
      } else if (e < 0.76) {
        const t = (e - 0.535) / 0.225;
        r = Math.round(pal.low[0] + (pal.mid[0] - pal.low[0]) * t);
        g = Math.round(pal.low[1] + (pal.mid[1] - pal.low[1]) * t);
        b = Math.round(pal.low[2] + (pal.mid[2] - pal.low[2]) * t);
      } else {
        const t = Math.min(1, (e - 0.76) / 0.42);
        r = Math.round(pal.mid[0] + (pal.high[0] - pal.mid[0]) * t);
        g = Math.round(pal.mid[1] + (pal.high[1] - pal.mid[1]) * t);
        b = Math.round(pal.mid[2] + (pal.high[2] - pal.mid[2]) * t);
      }

      // NW directional relief hillshade
      if (e >= 0.5 && px > 0 && py > 0) {
        const slope = (e - elevGrid[(py - 1) * gw + (px - 1)]) * 95;
        r = Math.max(0, Math.min(255, Math.round(r + slope)));
        g = Math.max(0, Math.min(255, Math.round(g + slope)));
        b = Math.max(0, Math.min(255, Math.round(b + slope)));
      }

      // Crisp coastline outline
      if (e >= 0.5 && px > 0 && py > 0 && px < gw - 1 && py < gh - 1) {
        if (
          elevGrid[idx - 1] < 0.5 ||
          elevGrid[idx + 1] < 0.5 ||
          elevGrid[idx - gw] < 0.5 ||
          elevGrid[idx + gw] < 0.5
        ) {
          r = Math.min(255, pal.shore[0] + 36);
          g = Math.min(255, pal.shore[1] + 46);
          b = Math.min(255, pal.shore[2] + 48);
        }
      }

      const o = idx * 4;
      data[o] = r;
      data[o + 1] = g;
      data[o + 2] = b;
      data[o + 3] = 255;
    }
  }
  lowCtx.putImageData(imgData, 0, 0);

  // Upscale max canvas dimension safely within browser GPU limits (cap to 4096px)
  const maxCanvasDim = 3800;
  const renderRatio = Math.min(1, maxCanvasDim / Math.max(width, height));
  const cw = Math.round(width * renderRatio);
  const ch = Math.round(height * renderRatio);

  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(lowCanvas, 0, 0, cw, ch);

  ctx.save();
  ctx.scale(renderRatio, renderRatio);

  // Planetary Latitude & Longitude Graticule
  ctx.strokeStyle = 'rgba(125, 211, 252, 0.06)';
  ctx.lineWidth = 1.2 / renderRatio;
  for (let x = 320; x < width; x += 320) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 260; y < height; y += 260) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Subtle Super-Domain Territory Boundary Ellipses when superDomains are present
  if (superDomains && superDomains.length > 0) {
    for (const dom of superDomains) {
      const dx = dom.center_x - minX;
      const dy = dom.center_y - minY;
      ctx.save();
      ctx.strokeStyle =
        dom.category === 'human_prosperous'
          ? 'rgba(56, 189, 248, 0.20)'
          : 'rgba(244, 63, 94, 0.20)';
      ctx.lineWidth = 2 / renderRatio;
      ctx.setLineDash([16, 12]);
      ctx.beginPath();
      ctx.ellipse(dx, dy, dom.radius_x * 1.02, dom.radius_y * 1.02, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  // Outer Planetary Map Frame
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.30)';
  ctx.lineWidth = 5 / renderRatio;
  ctx.strokeRect(10, 10, width - 20, height - 20);
  ctx.restore();

  // Domain Banners
  let domainBanners: CachedWorldAtlas['domainBanners'] = [];
  if (superDomains && superDomains.length > 0) {
    domainBanners = superDomains.map((d) => ({
      name: d.name,
      subtitle: d.subtitle,
      factions: d.dominant_factions.slice(0, 3).join(' · '),
      category: d.category,
      x: d.center_x,
      y: d.center_y - d.radius_y * 0.78,
    }));
  } else {
    const grouped = new Map<string, { sx: number; sy: number; c: number }>();
    for (const n of refNodes) {
      const r = (n.super_domain || n.region || '未知州域').split('·')[0].trim();
      const cur = grouped.get(r) || { sx: 0, sy: 0, c: 0 };
      cur.sx += n.x;
      cur.sy += n.y;
      cur.c += 1;
      grouped.set(r, cur);
    }
    domainBanners = Array.from(grouped.entries()).map(([name, v]) => ({
      name,
      subtitle: '',
      factions: '',
      category: 'human_prosperous',
      x: v.sx / v.c,
      y: v.sy / v.c - 70,
    }));
  }

  return {
    canvas,
    minX,
    minY,
    width,
    height,
    domainBanners,
  };
}
