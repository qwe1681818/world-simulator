import type { GeoRule, GeoClue, MapNode, NovelGeography } from '../types/world';

export const geoRules = [
  'place',
  'north',
  'south',
  'east',
  'west',
  'belongs',
  'outlet',
  'mountain',
  'forest',
  'desert',
  'lake',
  'river',
  'coast',
  'island',
  'basin',
  'canyon',
  'route',
] as const;

export const ruleLabels: Record<GeoRule, string> = {
  place: '地点',
  north: '位于北面',
  south: '位于南面',
  east: '位于东面',
  west: '位于西面',
  belongs: '隶属',
  outlet: '沿河入海',
  mountain: '山脉雪峰',
  forest: '森林密林',
  desert: '荒漠戈壁',
  lake: '湖泊大泽',
  river: '江河流域',
  coast: '临海海岸',
  island: '海中岛屿',
  basin: '盆地平原',
  canyon: '峡谷深渊',
  route: '通路',
};

export const genreOptions = ['修仙', '赛博', '都市', '奇幻', '科幻', '历史', '其他'];

export function hashText(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function* chapterChunks(text: string) {
  let chapter = '正文',
    start = 0;
  const headings = [
    ...text.matchAll(
      /^(?:#{1,5}[ \t]+[^\n]+|[ \t]*第[零〇一二三四五六七八九十百千万两\d]+[章节卷回部][^\n]*)/gm
    ),
  ];
  for (const heading of [...headings, { index: text.length, 0: '' }]) {
    const end = heading.index!;
    while (start < end) {
      let next = Math.min(start + 3600, end);
      if (next < end) {
        const boundary = Math.max(text.lastIndexOf('。', next - 1), text.lastIndexOf('\n', next - 1));
        if (boundary > start + 1000) next = boundary + 1;
      }
      const body = text.slice(start, next);
      if (body.trim()) yield { chapter, start, body };
      start = next;
    }
    chapter = heading[0].trim();
  }
}

// Longest-path ranks preserve every consistent inequality on each axis.
function rankAxis(names: string[], pairs: [string, string][], warnings: string[]) {
  const rank = new Map(names.map((n) => [n, 0]));
  const edges = new Map(names.map((n) => [n, new Set<string>()]));
  const indegree = new Map(names.map((n) => [n, 0]));
  for (const [a, b] of pairs) {
    if (edges.get(a)!.has(b)) continue;
    edges.get(a)!.add(b);
    indegree.set(b, indegree.get(b)! + 1);
  }
  const queue = names.filter((n) => !indegree.get(n));
  for (let i = 0; i < queue.length; i++) {
    const a = queue[i];
    for (const b of edges.get(a)!) {
      rank.set(b, Math.max(rank.get(b)!, rank.get(a)! + 1));
      indegree.set(b, indegree.get(b)! - 1);
      if (!indegree.get(b)) queue.push(b);
    }
  }
  if (queue.length < names.length)
    warnings.push('方位线索存在循环，请复核涉及地点：' + names.filter((n) => indegree.get(n)).join('、'));
  return rank;
}

export function placeNovelNodes(original: MapNode[], geography: NovelGeography) {
  const nodes = original.map((n) => ({ ...n, connected_nodes: [...n.connected_nodes] }));
  const byName = new Map(nodes.map((n) => [n.name, n]));
  const ids = new Set(nodes.map((n) => n.node_id));
  for (const c of geography.clues) {
    for (const name of [c.place, c.target].filter(Boolean)) {
      if (byName.has(name)) continue;
      let id = 'G_' + hashText(name).toString(36);
      while (ids.has(id)) id += '_';
      ids.add(id);
      const n: MapNode = {
        node_id: id,
        name,
        region: '未注明',
        description: c.quote,
        tier_level: 1,
        x: 0,
        y: 0,
        active_resources: [],
        connected_nodes: [],
      };
      byName.set(name, n);
      nodes.push(n);
    }
  }
  const names = Array.from(byName.keys());
  const axes: [string, string][][] = [[], []];
  const constrainedInAxis = [new Set<string>(), new Set<string>()];

  for (const c of geography.clues) {
    if (!c.target) continue;
    if (c.kind === 'east' || c.kind === 'west') {
      const pair: [string, string] = c.kind === 'east' ? [c.target, c.place] : [c.place, c.target];
      axes[0].push(pair);
      constrainedInAxis[0].add(pair[0]);
      constrainedInAxis[0].add(pair[1]);
    }
    if (c.kind === 'north' || c.kind === 'south') {
      const pair: [string, string] = c.kind === 'south' ? [c.target, c.place] : [c.place, c.target];
      axes[1].push(pair);
      constrainedInAxis[1].add(pair[0]);
      constrainedInAxis[1].add(pair[1]);
    }
    if (c.kind === 'belongs') {
      const n = byName.get(c.place)!;
      if (n.parent_node_id && n.parent_node_id !== byName.get(c.target)!.node_id)
        geography.warnings.push(c.place + ' 有多个归属，请复核原文');
      else {
        n.region = c.target;
        n.parent_node_id = byName.get(c.target)!.node_id;
      }
    }
    if (c.kind === 'route') {
      const n = byName.get(c.place)!,
        target = byName.get(c.target)!;
      if (!n.connected_nodes.some((edge) => edge.target_id === target.node_id))
        n.connected_nodes.push({
          target_id: target.node_id,
          travel_hours: 6,
          danger_level: 'low',
          route_note: '原文可通行，耗时为推演',
        });
    }
  }

  const ranks = axes.map((pairs) => rankAxis(names, pairs, geography.warnings));
  const spans = ranks.map((r) => Math.max(0, ...r.values()) + 1);
  const span = geography.scope === '单城' ? 0.25 : 1;

  for (const n of nodes) {
    const position = ranks.map(
      (r, i) => (r.get(n.name)! + 0.1 + (0.8 * hashText(i + n.name)) / 0xffffffff) / spans[i]
    );
    n.x = 1000 + 1040 * (position[0] - 0.5) * span;
    n.y = 600 + 680 * (position[1] - 0.5) * span;
  }

  // Gently cluster unconstrained child locations near their parent region so sub-locations don't scatter across continents
  const byId = new Map(nodes.map((n) => [n.node_id, n]));
  for (let pass = 0; pass < 2; pass++) {
    for (const n of nodes) {
      if (!n.parent_node_id) continue;
      const parent = byId.get(n.parent_node_id);
      if (!parent) continue;
      const jitterX = (((hashText('cx_' + n.name) % 1000) / 1000) - 0.5) * 180 * span;
      const jitterY = (((hashText('cy_' + n.name) % 1000) / 1000) - 0.5) * 140 * span;
      if (!constrainedInAxis[0].has(n.name)) {
        n.x = parent.x * 0.68 + n.x * 0.32 + jitterX;
      }
      if (!constrainedInAxis[1].has(n.name)) {
        n.y = parent.y * 0.68 + n.y * 0.32 + jitterY;
      }
    }
  }

  for (const [axis, pairs] of axes.entries()) {
    const key = axis === 0 ? 'x' : 'y';
    for (const [a, b] of pairs)
      if (byName.get(a)![key] >= byName.get(b)![key])
        geography.warnings.push(a + ' / ' + b + ' 的方位未满足');
  }
  return nodes;
}

const genreSignals: Record<string, RegExp> = {
  修仙: /修仙|修士|御剑|炼气|灵根|筑基|渡劫|灵脉/,
  赛博: /赛博|义体|脑机|神经接口|企业城邦/,
  都市: /地铁|写字楼|派出所|小区|便利店|公交站/,
  历史: /年号|贞观|大明|大宋|大唐|康熙|万历|汉末|三国时期/,
  科幻: /星舰|曲率引擎|太空站|星际|外星文明/,
  奇幻: /魔法|法师|精灵|矮人|魔杖/,
};

export function classifyChapter(body: string, suggestions: { tag: string; quote: string }[]) {
  const evidence = new Map<string, string>();
  for (const { tag, quote } of suggestions) {
    if (
      genreOptions.includes(tag) &&
      quote.trim() &&
      body.includes(quote) &&
      (genreSignals[tag]?.test(quote) ?? true)
    )
      evidence.set(tag, quote);
  }
  for (const [tag, re] of Object.entries(genreSignals)) {
    const hit = re.exec(body);
    if (hit && !evidence.has(tag)) {
      const start = Math.max(0, body.lastIndexOf('。', hit.index) + 1, body.lastIndexOf('\n', hit.index) + 1);
      const end = body.indexOf('。', hit.index);
      evidence.set(tag, body.slice(start, end < 0 ? Math.min(body.length, hit.index + 50) : end + 1));
    }
  }
  return evidence;
}

// Direct declarative sentences are unambiguous even when the model drops a place.
export function explicitClues(part: { body: string; chapter: string; start: number }): GeoClue[] {
  const clues: GeoClue[] = [];
  for (const sentence of part.body.matchAll(/[^。！？；\n]+[。！？；]?/g)) {
    const quote = sentence[0].trim();
    const loc = '([\\u4e00-\\u9fff]{2,10}?)';
    const direction = quote.match(
      new RegExp('^' + loc + '(?:位于|在|是)' + loc + '(?:的)?([东西南北])(?:部|面|侧|方|边)')
    );
    const belongs = quote.match(new RegExp('^' + loc + '(?:隶属|属于)' + loc + '[。！？；]?$'));
    const mountain = quote.match(new RegExp('^' + loc + '(?:是|为).*?(?:高山|山脉|雪峰|群山|险峰)'));
    const lake = quote.match(new RegExp('^' + loc + '(?:是|为).*?(?:大湖|湖泊|大泽|天池|内湖)'));
    const desert = quote.match(new RegExp('^' + loc + '(?:是|为).*?(?:沙漠|戈壁|荒漠|沙海)'));
    const forest = quote.match(new RegExp('^' + loc + '(?:是|为).*?(?:森林|密林|雨林|林海)'));
    const island =
      quote.match(new RegExp('海中有一座(?:名山|海岛|仙岛|孤岛)，?(?:唤为|名叫|名为)' + loc + '[。！？；]?$')) ||
      quote.match(new RegExp('^' + loc + '(?:是|为).*?(?:海岛|群岛|仙岛|海外孤岛)'));
    const coast = quote.match(new RegExp('^' + loc + '(?:临海|濒海|近大海|位于海边|东临大海)'));
    const canyon = quote.match(new RegExp('^' + loc + '(?:是|为).*?(?:大峡谷|深渊|裂谷|天堑)'));

    const add = (kind: GeoRule, place: string, target = '') =>
      clues.push({
        kind,
        place,
        target,
        chapter: part.chapter,
        quote,
        offset: part.start + sentence.index! + sentence[0].indexOf(quote),
      });

    if (direction)
      add(
        ({ 东: 'east', 西: 'west', 南: 'south', 北: 'north' } as const)[
          direction[3] as '东' | '西' | '南' | '北'
        ],
        direction[1],
        direction[2]
      );
    if (belongs) add('belongs', belongs[1], belongs[2]);
    if (mountain) add('mountain', mountain[1]);
    if (lake) add('lake', lake[1]);
    if (desert) add('desert', desert[1]);
    if (forest) add('forest', forest[1]);
    if (island) add('island', island[1]);
    if (coast) add('coast', coast[1]);
    if (canyon) add('canyon', canyon[1]);
  }
  return clues;
}

export function verifiedClue(
  raw: Omit<GeoClue, 'chapter' | 'offset'>,
  part: { body: string; chapter: string; start: number }
): GeoClue | undefined {
  const quote = raw.quote.trim(),
    place = raw.place.trim();
  const relational = ['north', 'south', 'east', 'west', 'belongs', 'route'].includes(raw.kind);
  const target = relational ? raw.target.trim() : '';
  if (!quote || !place || !quote.includes(place) || !geoRules.includes(raw.kind)) return;
  if (relational && (!target || target === place || !quote.includes(target))) return;
  const direction = { north: '北', south: '南', east: '东', west: '西' } as const;
  if (raw.kind in direction && !quote.includes(direction[raw.kind as keyof typeof direction])) return;
  const offset = part.body.indexOf(quote);
  if (offset >= 0)
    return { kind: raw.kind, place, target, quote, chapter: part.chapter, offset: part.start + offset };
}
