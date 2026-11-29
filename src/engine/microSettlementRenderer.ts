import type { BiomeType, MapNode, NodeScaleType } from '../types/world';
import { resolveNodeScale } from './terrainRenderer';

export interface BuildingFootprint {
  dx: number;       // local world offset from node.x
  dy: number;       // local world offset from node.y
  w: number;        // world width
  h: number;        // world depth
  angle: number;    // radians
  roofColor: string;
  ridgeColor: string;
  kind: 'hall' | 'shop' | 'house' | 'tower' | 'ruin' | 'altar' | 'bone';
  label?: string;
}

export interface FieldPatch {
  dx: number;
  dy: number;
  w: number;
  h: number;
  angle: number;
  fillColor: string;
  stripeColor: string;
}

export interface TreeClump {
  dx: number;
  dy: number;
  r: number;
  color: string;
}

export interface SettlementMicroLayout {
  scaleType: NodeScaleType;
  outerRadius: number;
  wallRadius: number; // >0 for walled cities/towns
  isGraveyard: boolean;
  isBeastLair: boolean;
  streamPoints: [number, number][];
  roads: [[number, number], [number, number]][];
  fields: FieldPatch[];
  buildings: BuildingFootprint[];
  trees: TreeClump[];
}

const layoutCache = new Map<string, SettlementMicroLayout>();

function seededRand(seedStr: string) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let a = h >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const VILLAGE_BUILDING_NAMES = [
  '村正老宅', '铁匠铺', '草药庐', '村口茶棚', '土地祠', '老槐酒肆', '杂货铺', '晒谷大院',
];
const CITY_BUILDING_NAMES = [
  '镇域主殿', '万宝拍卖阁', '百草丹坊', '天工炼器楼', '跨州传送殿', '迎仙大客栈', '藏经高阁', '执事巡防司', '灵石钱庄', '演武擂台',
];

function getBiomeFoliageColor(biome?: BiomeType): [string, string] {
  switch (biome) {
    case 'xuanbing_tundra':
      return ['#cbd5e1', '#94a3b8']; // snow-laden pines
    case 'dafan_desert':
      return ['#4d7c0f', '#65a30d']; // oasis palms
    case 'baizhang_jungle':
      return ['#14532d', '#4c1d95']; // dense rainforest + purple miasma flora
    case 'yunxing_crater':
      return ['#44403c', '#78350f']; // charred scrub
    case 'lieyuan_abyss':
      return ['#3b0764', '#581c87']; // subterranean crystal mushrooms
    case 'jianzhong_metal':
      return ['#57534e', '#ca8a04']; // ironwood & autumn ginkgo
    default:
      return ['#15803d', '#166534']; // lush green trees
  }
}

/**
 * Deterministically generates and caches the micro-scale settlement layout
 * (farmlands, city walls, streets, streams, courtyards, pitched-roof buildings, or monster lairs/ancient altars)
 * for any MapNode!
 */
export function getSettlementMicroLayout(node: MapNode): SettlementMicroLayout {
  const cached = layoutCache.get(node.node_id);
  if (cached) return cached;

  const rand = seededRand(`${node.node_id}_${node.name}`);
  const scaleType = resolveNodeScale(node);
  const isGraveyard = /乱葬|白骨|坟|冢/.test(node.name);
  const isBeastLair = scaleType === 'lair_dungeon' && /巢|窟|渊|母|王庭|骨/.test(node.name);
  const [treeC1, treeC2] = getBiomeFoliageColor(node.biome);

  const fields: FieldPatch[] = [];
  const buildings: BuildingFootprint[] = [];
  const trees: TreeClump[] = [];
  const roads: [[number, number], [number, number]][] = [];
  const streamPoints: [number, number][] = [];

  if (scaleType === 'lair_dungeon') {
    // ====== 妖兽巢穴 / 上古秘境入口（无凡人农田房屋！）======
    const outerRadius = 26;
    if (isBeastLair) {
      // Monster Lair: central abyssal crater + giant beast bone ribs + toxic/lava vents
      buildings.push({
        dx: 0,
        dy: 0,
        w: 9.5,
        h: 7.5,
        angle: rand() * Math.PI,
        roofColor: '#450a0a',
        ridgeColor: '#f43f5e',
        kind: 'bone',
        label: '妖王主巢窟',
      });
      for (let i = 0; i < 9; i++) {
        const ang = (i / 9) * Math.PI * 2 + rand() * 0.3;
        const d = 8 + rand() * 11;
        buildings.push({
          dx: Math.cos(ang) * d,
          dy: Math.sin(ang) * d,
          w: 4.2,
          h: 1.5,
          angle: ang + Math.PI / 2,
          roofColor: '#e2e8f0',
          ridgeColor: '#94a3b8',
          kind: 'bone',
          label: i === 0 ? '巨兽骸骨群' : undefined,
        });
      }
    } else {
      // Ancient Secret Realm Entrance: central glowing rune altar + broken marble pillars + ancient gate
      buildings.push({
        dx: 0,
        dy: 0,
        w: 8,
        h: 8,
        angle: Math.PI / 4,
        roofColor: '#3b0764',
        ridgeColor: '#c084fc',
        kind: 'altar',
        label: '上古秘境阵心',
      });
      const pillarCount = 8;
      for (let i = 0; i < pillarCount; i++) {
        const ang = (i / pillarCount) * Math.PI * 2;
        const d = 11.5;
        buildings.push({
          dx: Math.cos(ang) * d,
          dy: Math.sin(ang) * d,
          w: 2.6,
          h: 2.6,
          angle: ang,
          roofColor: '#475569',
          ridgeColor: '#38bdf8',
          kind: 'ruin',
          label: i === 0 ? '断龙石柱' : i === 4 ? '残破天门' : undefined,
        });
      }
      roads.push(
        [[-16, 0], [16, 0]],
        [[0, -16], [0, 16]]
      );
    }

    for (let t = 0; t < 14; t++) {
      const a = rand() * Math.PI * 2;
      const d = 13 + rand() * 12;
      trees.push({
        dx: Math.cos(a) * d,
        dy: Math.sin(a) * d,
        r: 1.4 + rand() * 1.4,
        color: rand() > 0.5 ? treeC1 : treeC2,
      });
    }

    const layout: SettlementMicroLayout = {
      scaleType,
      outerRadius,
      wallRadius: 0,
      isGraveyard: false,
      isBeastLair,
      streamPoints,
      roads,
      fields,
      buildings,
      trees,
    };
    layoutCache.set(node.node_id, layout);
    return layout;
  }

  if (scaleType === 'domain_capital' || scaleType === 'continent_hub' || scaleType === 'town') {
    // ====== 州城 / 修仙国皇都 / 宗门巨镇（带护城河、瓮城城墙、十字长街、宏伟宫殿坊市、城外良田）======
    const isCapital = scaleType !== 'town';
    const wallRadius = isCapital ? 34 : 24;
    const outerRadius = wallRadius + 24;

    // Main cardinal avenues (十字朱雀玄武主街) & ring street
    roads.push(
      [[-wallRadius * 1.25, 0], [wallRadius * 1.25, 0]],
      [[0, -wallRadius * 1.25], [0, wallRadius * 1.25]],
      [[-wallRadius * 0.52, -wallRadius * 0.85], [-wallRadius * 0.52, wallRadius * 0.85]],
      [[wallRadius * 0.52, -wallRadius * 0.85], [wallRadius * 0.52, wallRadius * 0.85]]
    );

    // Central Grand Palace / Sect Main Hall
    buildings.push({
      dx: 0,
      dy: -2.5,
      w: isCapital ? 11.5 : 8.5,
      h: isCapital ? 7.5 : 5.8,
      angle: 0,
      roofColor: node.province_suffix === '国' ? '#b45309' : '#0f4c81',
      ridgeColor: '#fde047',
      kind: 'hall',
      label: CITY_BUILDING_NAMES[0],
    });

    // 4 Gate Towers (东西南北四座城门楼)
    const gateCoords: [number, number, number, string][] = [
      [0, -wallRadius, 0, '北玄门'],
      [0, wallRadius, 0, '南朱雀门'],
      [-wallRadius, 0, Math.PI / 2, '西白虎门'],
      [wallRadius, 0, Math.PI / 2, '东青龙门'],
    ];
    for (const [gx, gy, gang, glbl] of gateCoords) {
      buildings.push({
        dx: gx,
        dy: gy,
        w: 5.6,
        h: 3.2,
        angle: gang,
        roofColor: '#334155',
        ridgeColor: '#94a3b8',
        kind: 'tower',
        label: glbl,
      });
    }

    // Ward blocks filled with shops, pavilions, residences
    const blockCount = isCapital ? 34 : 20;
    let namedIdx = 1;
    for (let i = 0; i < blockCount; i++) {
      const ang = i * 2.39996 + 0.4;
      const r = 8 + Math.sqrt((i + 1) / blockCount) * (wallRadius - 10);
      const bx = Math.cos(ang) * r;
      const by = Math.sin(ang) * r;
      // Leave clearance along main cross streets
      if (Math.abs(bx) < 3.2 || Math.abs(by) < 3.2) continue;
      const isShop = i < 9;
      buildings.push({
        dx: bx,
        dy: by,
        w: isShop ? 4.6 + rand() * 1.8 : 3.2 + rand() * 1.6,
        h: isShop ? 3.2 + rand() * 1.2 : 2.4 + rand() * 1.1,
        angle: rand() < 0.85 ? 0 : Math.PI / 2,
        roofColor: isShop ? '#1e3a5f' : '#334155',
        ridgeColor: isShop ? '#7dd3fc' : '#94a3b8',
        kind: isShop ? 'shop' : 'house',
        label: namedIdx < CITY_BUILDING_NAMES.length && isShop ? CITY_BUILDING_NAMES[namedIdx++] : undefined,
      });
    }

    // Suburban patchwork farmland outside city walls (unless in extreme barren realm)
    if (node.province_suffix !== '境' && node.biome !== 'xuanbing_tundra' && node.biome !== 'lieyuan_abyss') {
      for (let f = 0; f < 14; f++) {
        const fang = (f / 14) * Math.PI * 2 + rand() * 0.2;
        if (Math.abs(Math.cos(fang)) > 0.92 || Math.abs(Math.sin(fang)) > 0.92) continue; // skip main roads
        const fd = wallRadius + 8 + rand() * 10;
        const isGolden = (f + Math.floor(rand() * 3)) % 2 === 0;
        fields.push({
          dx: Math.cos(fang) * fd,
          dy: Math.sin(fang) * fd,
          w: 7 + rand() * 4,
          h: 5 + rand() * 3,
          angle: fang,
          fillColor: isGolden ? 'rgba(161, 98, 7, 0.42)' : 'rgba(21, 128, 61, 0.40)',
          stripeColor: isGolden ? 'rgba(234, 179, 8, 0.35)' : 'rgba(74, 222, 128, 0.28)',
        });
      }
    }

    for (let t = 0; t < 20; t++) {
      const a = rand() * Math.PI * 2;
      const d = wallRadius + 4 + rand() * 16;
      trees.push({
        dx: Math.cos(a) * d,
        dy: Math.sin(a) * d,
        r: 1.5 + rand() * 1.5,
        color: rand() > 0.45 ? treeC1 : treeC2,
      });
    }

    const layout: SettlementMicroLayout = {
      scaleType,
      outerRadius,
      wallRadius,
      isGraveyard: false,
      isBeastLair: false,
      streamPoints,
      roads,
      fields,
      buildings,
      trees,
    };
    layoutCache.set(node.node_id, layout);
    return layout;
  }

  // ====== 基层凡人村镇（五里沟、青牛镇、七里村、乱葬岗等：蜿蜒小溪、阡陌农田、村道、农家小院屋瓦）======
  const outerRadius = 24;

  // Winding village stream
  const streamAngle = rand() * Math.PI;
  const cosS = Math.cos(streamAngle);
  const sinS = Math.sin(streamAngle);
  for (let s = -4; s <= 4; s++) {
    const along = s * 5.5;
    const wave = Math.sin(s * 0.9 + rand()) * 3.5 + 7.5;
    streamPoints.push([along * cosS - wave * sinS, along * sinS + wave * cosS]);
  }

  // Village dirt crossroads
  roads.push(
    [[-16, -2], [16, 2]],
    [[-2, -14], [3, 15]]
  );

  // Farmland plots around village (unless 乱葬岗!)
  if (!isGraveyard && node.biome !== 'xuanbing_tundra') {
    const fieldCount = 9;
    for (let f = 0; f < fieldCount; f++) {
      const ang = (f / fieldCount) * Math.PI * 2 + 0.25;
      const dist = 11.5 + (f % 2) * 4.5;
      const isWheat = f % 2 === 0;
      fields.push({
        dx: Math.cos(ang) * dist,
        dy: Math.sin(ang) * dist,
        w: 6.2 + rand() * 2.5,
        h: 4.2 + rand() * 2.0,
        angle: ang + 0.15,
        fillColor: isWheat ? 'rgba(146, 100, 18, 0.45)' : 'rgba(22, 101, 52, 0.45)',
        stripeColor: isWheat ? 'rgba(250, 204, 21, 0.32)' : 'rgba(74, 222, 128, 0.28)',
      });
    }
  }

  // Village Houses / Courtyards (or Tombstones if 乱葬岗)
  const houseCount = isGraveyard ? 12 : 13;
  for (let i = 0; i < houseCount; i++) {
    const ang = i * 2.39996;
    const dist = i === 0 ? 1.5 : 3.5 + Math.sqrt(i) * 2.6;
    buildings.push({
      dx: Math.cos(ang) * dist,
      dy: Math.sin(ang) * dist,
      w: isGraveyard ? 1.8 : i === 0 ? 4.4 : 2.8 + rand() * 1.4,
      h: isGraveyard ? 1.8 : i === 0 ? 3.2 : 2.1 + rand() * 0.9,
      angle: (rand() - 0.5) * 0.5,
      roofColor: isGraveyard ? '#475569' : i < 3 ? '#57534e' : '#78350f',
      ridgeColor: isGraveyard ? '#94a3b8' : '#d6d3d1',
      kind: isGraveyard ? 'ruin' : i === 0 ? 'hall' : 'house',
      label: isGraveyard
        ? i === 0
          ? '荒冢孤碑'
          : undefined
        : i < 5
        ? VILLAGE_BUILDING_NAMES[i]
        : undefined,
    });
  }

  for (let t = 0; t < 16; t++) {
    const a = rand() * Math.PI * 2;
    const d = 6 + rand() * 14;
    trees.push({
      dx: Math.cos(a) * d,
      dy: Math.sin(a) * d,
      r: 1.1 + rand() * 1.2,
      color: rand() > 0.5 ? treeC1 : treeC2,
    });
  }

  const layout: SettlementMicroLayout = {
    scaleType,
    outerRadius,
    wallRadius: 0,
    isGraveyard,
    isBeastLair: false,
    streamPoints,
    roads,
    fields,
    buildings,
    trees,
  };
  layoutCache.set(node.node_id, layout);
  return layout;
}

/**
 * Renders the micro-landscape & individual buildings of a single settlement in World Space!
 * Called ONLY for settlements inside the current camera viewport when camera.scale >= 1.75!
 */
export function drawSettlementMicroView(
  ctx: CanvasRenderingContext2D,
  node: MapNode,
  scale: number
) {
  const layout = getSettlementMicroLayout(node);
  // Smooth fade-in from scale 1.75 -> 3.0
  const fade = Math.min(1, Math.max(0, (scale - 1.75) / 1.25));
  if (fade <= 0.02) return;

  ctx.save();
  ctx.translate(node.x, node.y);
  ctx.globalAlpha = fade;

  // 1. Subtle settlement cleared ground pad
  ctx.fillStyle =
    layout.scaleType === 'lair_dungeon'
      ? layout.isBeastLair
        ? 'rgba(69, 10, 10, 0.48)'
        : 'rgba(59, 7, 100, 0.42)'
      : 'rgba(30, 41, 35, 0.38)';
  ctx.beginPath();
  ctx.arc(0, 0, layout.outerRadius, 0, Math.PI * 2);
  ctx.fill();

  // 2. Patchwork Farmlands (阡陌农田与犁沟)
  for (const f of layout.fields) {
    ctx.save();
    ctx.translate(f.dx, f.dy);
    ctx.rotate(f.angle);
    ctx.fillStyle = f.fillColor;
    ctx.fillRect(-f.w / 2, -f.h / 2, f.w, f.h);
    if (scale >= 3.2) {
      ctx.strokeStyle = f.stripeColor;
      ctx.lineWidth = 0.25;
      for (let sy = -f.h / 2 + 0.8; sy < f.h / 2; sy += 0.9) {
        ctx.beginPath();
        ctx.moveTo(-f.w / 2 + 0.3, sy);
        ctx.lineTo(f.w / 2 - 0.3, sy);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // 3. Winding Village Brook / City Moat (绕村溪流与护城河)
  if (layout.streamPoints.length > 1) {
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
    ctx.lineWidth = 1.3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(layout.streamPoints[0][0], layout.streamPoints[0][1]);
    for (let i = 1; i < layout.streamPoints.length; i++) {
      ctx.lineTo(layout.streamPoints[i][0], layout.streamPoints[i][1]);
    }
    ctx.stroke();
  }

  if (layout.wallRadius > 0) {
    // City Moat
    ctx.strokeStyle = 'rgba(14, 165, 233, 0.45)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, 0, layout.wallRadius + 2.4, 0, Math.PI * 2);
    ctx.stroke();

    // Fortified Stone City Wall
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, layout.wallRadius, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 4. Ancient Secret Realm Magic Array Rings
  if (layout.scaleType === 'lair_dungeon' && !layout.isBeastLair) {
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.68)';
    ctx.lineWidth = 0.45;
    ctx.beginPath();
    ctx.arc(0, 0, 11.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 5. Internal Streets & Dirt Paths
  ctx.strokeStyle = layout.wallRadius > 0 ? 'rgba(148, 163, 184, 0.55)' : 'rgba(180, 145, 98, 0.52)';
  ctx.lineWidth = layout.wallRadius > 0 ? 1.1 : 0.75;
  for (const [p1, p2] of layout.roads) {
    ctx.beginPath();
    ctx.moveTo(p1[0], p1[1]);
    ctx.lineTo(p2[0], p2[1]);
    ctx.stroke();
  }

  // 6. Individual Buildings, Courtyards & Pitched Roof Ridges (Zoom >= 2.6x)
  if (scale >= 2.5) {
    const bAlpha = Math.min(1, (scale - 2.5) / 1.5);
    ctx.save();
    ctx.globalAlpha = fade * bAlpha;
    for (const b of layout.buildings) {
      ctx.save();
      ctx.translate(b.dx, b.dy);
      ctx.rotate(b.angle);

      // Building ground shadow
      ctx.fillStyle = 'rgba(2, 6, 14, 0.65)';
      ctx.fillRect(-b.w / 2 + 0.35, -b.h / 2 + 0.35, b.w, b.h);

      // Main roof body
      ctx.fillStyle = b.roofColor;
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 0.22;
      ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
      ctx.strokeRect(-b.w / 2, -b.h / 2, b.w, b.h);

      // Pitched roof central ridge beam (屋脊线) when zoomed closer
      if (scale >= 5.5) {
        ctx.strokeStyle = b.ridgeColor;
        ctx.lineWidth = 0.28;
        ctx.beginPath();
        ctx.moveTo(-b.w * 0.38, 0);
        ctx.lineTo(b.w * 0.38, 0);
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  // 7. Surrounding Trees & Bamboo Groves
  if (scale >= 2.8) {
    for (const tr of layout.trees) {
      ctx.fillStyle = tr.color;
      ctx.beginPath();
      ctx.arc(tr.dx, tr.dy, tr.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}
