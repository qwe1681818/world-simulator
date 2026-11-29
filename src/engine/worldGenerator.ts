import type {
  Character,
  DangerLevel,
  MapNode,
  NodeScaleType,
  RelationshipEdge,
  RoleTier,
  TimelineTick,
  WorldModel,
} from '../types/world';

const SURNAMES = [
  '韩', '厉', '墨', '温', '南宫', '慕容', '萧', '林', '苏', '楚', '叶', '顾', '白', '沈',
  '陆', '陈', '赵', '魏', '秦', '柳', '宁', '宋', '许', '唐', '周', '裴', '谢', '司马', '宇文', '洛',
];
const GIVEN_A = [
  '玄', '云', '清', '沧', '凌', '子', '长', '无', '千', '景', '寒', '星', '青', '浮', '明', '知', '怀', '断', '孤', '惊',
];
const GIVEN_B = [
  '尘', '风', '雪', '河', '霄', '渊', '歌', '霜', '崖', '舟', '月', '辰', '锋', '松', '澜', '鹤', '冥', '川', '羽', '山',
];

const DESIRES_BY_TIER: Record<number, string[]> = {
  1: ['攒够银两走出大山拜入武林名门', '寻得祖传药方救治亲族', '在山门考核中脱颖而出改变命运', '暗中调查同村好友失踪真相'],
  2: ['夺取镜州盟主之位吞并宿敌帮派', '搜集千年灵草突破先天瓶颈', '为师门血案寻仇追索幕后真凶', '借黑市交易暗攒进入仙门的盘缠'],
  3: ['掌控皇城密谍司左右朝局更迭', '在九州拍卖会截胡筑基丹主药', '借联姻掩护渗透敌对世家核心', '守护家族秘宝不被修仙散修觊觎'],
  4: ['冲击结丹大道统御宗门一脉', '寻找合适伪灵根容器完成秘术夺舍', '探明古修洞府禁制独吞传承', '平定魔道渗透稳固护山大阵'],
  5: ['猎杀高阶妖兽换取化神机缘', '破解上古传送阵重返内陆复仇', '独占虚天残图参悟长生法则', '抹除一切知晓自身真名的旧敌'],
};

const RELATION_TEMPLATES = [
  {
    type: '师徒传承 · 暗藏算计',
    secret: 'top_secret' as const,
    conflict: 92,
    asymmetry: 94,
    truth: '表面倾囊相授功法，实则将徒弟视作试药药引与备选夺舍容器',
    srcP: '资质尚可且听话好拿捏，待其功成便是收网之时',
    tgtP: '师尊虽性情古怪严苛，但对我有知遇再造之恩，仍需留三分心眼',
  },
  {
    type: '过命同门 · 利益互换',
    secret: 'low' as const,
    conflict: 22,
    asymmetry: 18,
    truth: '起初因丹药与功法各取所需，历经生死后结为可托付后背的挚友',
    srcP: '此人行事谨慎讲信义，乱世之中难得的真朋友',
    tgtP: '虽然出手狠辣，但重诺守信，关键时刻靠得住',
  },
  {
    type: '世仇死敌 · 卧底潜伏',
    secret: 'high' as const,
    conflict: 95,
    asymmetry: 88,
    truth: '背负灭门血仇隐姓埋名混入对方麾下，伺机在决战关头致命背刺',
    srcP: '每夜不忘血海深仇，表面越恭顺，出剑越无情',
    tgtP: '新招揽的得力干将，办事稳妥忠心，可委以重任',
  },
  {
    type: '阵营宿敌 · 争夺资源',
    secret: 'public' as const,
    conflict: 85,
    asymmetry: 35,
    truth: '双方势力围绕灵矿与地盘常年火并，彼此欲除之而后快',
    srcP: '卧榻之侧岂容他人酣睡，早晚踏平对方总坛',
    tgtP: '此獠野心勃勃，必须联合外援提前设伏遏制',
  },
  {
    type: '血脉至亲 · 信息隔绝',
    secret: 'medium' as const,
    conflict: 28,
    asymmetry: 72,
    truth: '远隔千山万水的至亲家眷，因路途遥远长期不知对方已卷入生死漩涡',
    srcP: '报喜不报忧，绝不能让仇家顺藤摸瓜牵连家中亲人',
    tgtP: '离家数载音讯寥寥，只盼他在外平安顺遂早日归家',
  },
  {
    type: '雇佣同盟 · 互相提防',
    secret: 'medium' as const,
    conflict: 66,
    asymmetry: 64,
    truth: '因共同强敌临时结盟，但各自暗藏底牌随时准备卖友求生',
    srcP: '不过是拿来探路挡刀的棋子，好处绝不分他一半',
    tgtP: '此人城府深沉不可尽信，事成之后需立刻远遁防其翻脸',
  },
];

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates a wide 2D Flat World Atlas (3 continents/archipelagos, 24 tiered landmarks:
 * 村镇 small dots / 城镇 medium dots / 大洲中枢 large dots) and populates up to 1,000+ moving characters.
 */
export function generateLargeWorldSandbox(options: {
  characterCount: number;
  worldTitle?: string;
  protagonistName?: string;
  seed?: number;
}): WorldModel {
  const count = Math.max(20, Math.min(1200, options.characterCount || 200));
  const rand = mulberry32(options.seed ?? Date.now());
  const pick = <T,>(arr: T[]): T => arr[Math.floor(rand() * arr.length)];

  const nodesBlueprint: (Omit<MapNode, 'connected_nodes'> & { scale_type: NodeScaleType })[] = [
    // 西陆：青州边陲（新手村镇群）
    { node_id: 'LOC_01_VILLAGE', name: '溪山村', region: '青州边陲洲·新手域', tier_level: 1, scale_type: 'village', x: 150, y: 880, description: '偏远贫瘠的边陲小山村，主角出身地，周边仅产凡药。', active_resources: ['凡俗草药', '残缺古玉'] },
    { node_id: 'LOC_02_POST', name: '青枫古驿', region: '青州边陲洲·新手域', tier_level: 1, scale_type: 'village', x: 310, y: 760, description: '走出大山的必经古驿镇，马帮与游侠歇脚处。', active_resources: ['驿马商队', '边地流言'] },
    { node_id: 'LOC_03_VALLEY', name: '药王幽谷', region: '青州边陲洲·新手域', tier_level: 1, scale_type: 'village', x: 260, y: 510, description: '云雾遮蔽的采药山谷，外门医师隐居之所。', active_resources: ['百年黄精', '隐秘石室'] },
    { node_id: 'LOC_04_SECT', name: '玄剑门镇坛', region: '青州边陲洲·新手域', tier_level: 1, scale_type: 'town', x: 470, y: 600, description: '青州地界第一武林门派驻地，统辖周边十余村镇。', active_resources: ['基础剑诀', '外门试炼榜'] },
    { node_id: 'LOC_05_MINE', name: '灰铁矿屯', region: '青州边陲洲·新手域', tier_level: 1, scale_type: 'village', x: 430, y: 920, description: '盛产精铁矿石的苦寒村屯，流民与矿工聚居。', active_resources: ['百锻玄铁'] },

    // 西陆腹地：镜州武林
    { node_id: 'LOC_06_PASS', name: '黑风两界关', region: '镜州中原洲·武林域', tier_level: 2, scale_type: 'town', x: 670, y: 770, description: '扼守青州与镜州咽喉的雄关重镇，兵家必争。', active_resources: ['关隘税银', '边军铁骑'] },
    { node_id: 'LOC_07_HALL', name: '镜州大都督府', region: '镜州中原洲·武林域', tier_level: 2, scale_type: 'continent_hub', x: 820, y: 540, description: '统御镜州万里山河的中枢巨城，正邪帮派皆设分舵于此。', active_resources: ['先天武典', '百锻兵坊', '九州舆图'] },
    { node_id: 'LOC_08_MARKET', name: '云渡黑市村', region: '镜州中原洲·武林域', tier_level: 2, scale_type: 'village', x: 740, y: 310, description: '藏于芦苇水泽间的地下黑市村落，暗流涌动。', active_resources: ['抽髓禁药', '残破符箓'] },
    { node_id: 'LOC_09_CAMP', name: '血狼城寨', region: '镜州中原洲·武林域', tier_level: 2, scale_type: 'town', x: 960, y: 820, description: '凶名赫赫的枭雄城寨，暗中延揽散修客卿。', active_resources: ['劫掠金银', '散修客卿'] },
    { node_id: 'LOC_10_TEMPLE', name: '寒山古刹', region: '镜州中原洲·武林域', tier_level: 2, scale_type: 'village', x: 980, y: 320, description: '深山荒废古寺，传说地下埋有前朝秘藏。', active_resources: ['洗髓古经'] },

    // 中陆：岚州皇朝
    { node_id: 'LOC_11_CITY', name: '天枢帝洲皇城', region: '岚州皇朝洲·世俗极巅', tier_level: 3, scale_type: 'continent_hub', x: 1240, y: 560, description: '中陆大洲核心皇都，百万人口汇聚，世家与皇权交织。', active_resources: ['皇室秘库', '世家商号', '升仙线索'] },
    { node_id: 'LOC_12_PORT', name: '沧澜海港城', region: '岚州皇朝洲·世俗极巅', tier_level: 3, scale_type: 'town', x: 1340, y: 860, description: '濒临内海的巨型港口城镇，远洋商船往来不绝。', active_resources: ['远洋灵材', '跨海宝船'] },
    { node_id: 'LOC_13_MANOR', name: '听雨小筑', region: '岚州皇朝洲·世俗极巅', tier_level: 3, scale_type: 'village', x: 1180, y: 290, description: '江南水乡僻静村庄，实为修仙世家暗设的灵根观测点。', active_resources: ['测灵盘', '暖阳宝玉'] },
    { node_id: 'LOC_14_RUINS', name: '栖霞碑林镇', region: '岚州皇朝洲·世俗极巅', tier_level: 3, scale_type: 'town', x: 1460, y: 440, description: '凡俗通往天南修仙大陆的迷雾边镇，非灵根者难渡。', active_resources: ['迷踪古阵', '仙门路引'] },

    // 东陆北境：天南修仙大洲
    { node_id: 'LOC_15_BAZAAR', name: '太南仙洲中枢', region: '天南修仙洲·七派域', tier_level: 4, scale_type: 'continent_hub', x: 1750, y: 320, description: '东陆修仙大洲核心仙城，十年一度的升仙大会圣地。', active_resources: ['下品灵石', '法器阁', '升仙令通道'] },
    { node_id: 'LOC_16_SECT_A', name: '青云宗山门', region: '天南修仙洲·七派域', tier_level: 4, scale_type: 'town', x: 1890, y: 560, description: '坐拥三阶灵脉的正道大宗，筑基与结丹修士镇守。', active_resources: ['筑基丹', '三阶灵药园'] },
    { node_id: 'LOC_17_SECT_B', name: '掩月灵谷', region: '天南修仙洲·七派域', tier_level: 4, scale_type: 'village', x: 1980, y: 210, description: '云海深处的清修灵谷，外人罕至。', active_resources: ['冰属性灵泉'] },
    { node_id: 'LOC_18_DEMON', name: '幽冥魔镇', region: '天南修仙洲·七派域', tier_level: 4, scale_type: 'town', x: 1960, y: 820, description: '魔道修士盘踞的边境重镇，常年与正道摩擦。', active_resources: ['炼魂幡', '血灵丹'] },
    { node_id: 'LOC_19_CAVE', name: '血色禁地谷', region: '天南修仙洲·七派域', tier_level: 4, scale_type: 'village', x: 1680, y: 670, description: '五年一开的试炼荒谷，盛产筑基丹主药。', active_resources: ['玉髓芝', '妖兽内丹'] },

    // 海外孤悬群岛：乱星绝域（跨海隔离！）
    { node_id: 'LOC_20_TELEPORT', name: '古传送阵荒村', region: '乱星群岛洲·海外绝域', tier_level: 5, scale_type: 'village', x: 2260, y: 620, description: '孤悬海外礁岛上的荒废渔村，地底深藏跨洲古传送阵。', active_resources: ['上古阵盘'] },
    { node_id: 'LOC_21_STAR_CITY', name: '天星海洲圣城', region: '乱星群岛洲·海外绝域', tier_level: 5, scale_type: 'continent_hub', x: 2460, y: 380, description: '统御海外亿万生灵的修仙圣城，元婴老祖坐镇中枢。', active_resources: ['结丹灵物', '天星圣殿'] },
    { node_id: 'LOC_22_ABYSS', name: '虚天外岛镇', region: '乱星群岛洲·海外绝域', tier_level: 5, scale_type: 'town', x: 2490, y: 780, description: '高阶修士出海猎妖的补给岛镇，凶险异常。', active_resources: ['虚天残图', '高阶妖丹'] },
    { node_id: 'LOC_23_ISLAND', name: '噬魂珊瑚礁', region: '乱星群岛洲·海外绝域', tier_level: 5, scale_type: 'village', x: 2330, y: 190, description: '魔修隐匿的偏僻孤岛小点，距新手溪山村隔海万里。', active_resources: ['古宝残片'] },
  ];

  const links: [string, string, number, DangerLevel][] = [
    ['LOC_01_VILLAGE', 'LOC_02_POST', 10, 'low'],
    ['LOC_01_VILLAGE', 'LOC_05_MINE', 12, 'low'],
    ['LOC_02_POST', 'LOC_03_VALLEY', 8, 'low'],
    ['LOC_02_POST', 'LOC_04_SECT', 9, 'safe'],
    ['LOC_05_MINE', 'LOC_06_PASS', 16, 'medium'],
    ['LOC_03_VALLEY', 'LOC_04_SECT', 5, 'safe'],
    ['LOC_04_SECT', 'LOC_06_PASS', 20, 'medium'],
    ['LOC_04_SECT', 'LOC_07_HALL', 26, 'medium'],
    ['LOC_06_PASS', 'LOC_07_HALL', 14, 'medium'],
    ['LOC_06_PASS', 'LOC_09_CAMP', 18, 'high'],
    ['LOC_07_HALL', 'LOC_08_MARKET', 12, 'medium'],
    ['LOC_07_HALL', 'LOC_09_CAMP', 20, 'high'],
    ['LOC_07_HALL', 'LOC_10_TEMPLE', 15, 'low'],
    ['LOC_07_HALL', 'LOC_11_CITY', 42, 'medium'],
    ['LOC_08_MARKET', 'LOC_10_TEMPLE', 11, 'medium'],
    ['LOC_10_TEMPLE', 'LOC_13_MANOR', 24, 'low'],
    ['LOC_09_CAMP', 'LOC_12_PORT', 36, 'high'],
    ['LOC_11_CITY', 'LOC_12_PORT', 16, 'low'],
    ['LOC_11_CITY', 'LOC_13_MANOR', 14, 'low'],
    ['LOC_11_CITY', 'LOC_14_RUINS', 24, 'medium'],
    ['LOC_13_MANOR', 'LOC_14_RUINS', 22, 'medium'],
    ['LOC_14_RUINS', 'LOC_15_BAZAAR', 64, 'high'],
    ['LOC_14_RUINS', 'LOC_19_CAVE', 48, 'high'],
    ['LOC_15_BAZAAR', 'LOC_16_SECT_A', 20, 'medium'],
    ['LOC_15_BAZAAR', 'LOC_17_SECT_B', 22, 'low'],
    ['LOC_16_SECT_A', 'LOC_17_SECT_B', 18, 'low'],
    ['LOC_16_SECT_A', 'LOC_18_DEMON', 32, 'high'],
    ['LOC_16_SECT_A', 'LOC_19_CAVE', 16, 'medium'],
    // Cross-ocean routes (>= 95h so terrain renderer leaves real sea strait between continents!)
    ['LOC_12_PORT', 'LOC_20_TELEPORT', 140, 'extreme'],
    ['LOC_18_DEMON', 'LOC_20_TELEPORT', 110, 'extreme'],
    ['LOC_20_TELEPORT', 'LOC_21_STAR_CITY', 32, 'high'],
    ['LOC_20_TELEPORT', 'LOC_22_ABYSS', 28, 'extreme'],
    ['LOC_21_STAR_CITY', 'LOC_22_ABYSS', 34, 'high'],
    ['LOC_21_STAR_CITY', 'LOC_23_ISLAND', 26, 'extreme'],
  ];

  const connMap = new Map<string, MapNode['connected_nodes']>();
  for (const n of nodesBlueprint) connMap.set(n.node_id, []);
  for (const [a, b, h, d] of links) {
    connMap.get(a)?.push({ target_id: b, travel_hours: h, danger_level: d });
    connMap.get(b)?.push({ target_id: a, travel_hours: h, danger_level: d });
  }

  const map_nodes: MapNode[] = nodesBlueprint.map((n) => ({
    ...n,
    connected_nodes: connMap.get(n.node_id) || [],
  }));

  const ticksMeta = [
    { id: 'T1', label: 'T1 · 边村启程', span: '第 1 年 · 春' },
    { id: 'T2', label: 'T2 · 镇坛试炼', span: '第 1 年 · 秋' },
    { id: 'T3', label: 'T3 · 药谷暗流', span: '第 2 年 · 夏' },
    { id: 'T4', label: 'T4 · 雄关夜战', span: '第 3 年 · 冬' },
    { id: 'T5', label: 'T5 · 镜州风云', span: '第 4 年 · 春' },
    { id: 'T6', label: 'T6 · 黑市截杀', span: '第 5 年 · 秋' },
    { id: 'T7', label: 'T7 · 帝城破局', span: '第 6 年 · 夏' },
    { id: 'T8', label: 'T8 · 迈入仙洲', span: '第 7 年 · 冬' },
  ];

  const protagonistRoute = [
    'LOC_01_VILLAGE',
    'LOC_02_POST',
    'LOC_04_SECT',
    'LOC_03_VALLEY',
    'LOC_06_PASS',
    'LOC_07_HALL',
    'LOC_08_MARKET',
    'LOC_11_CITY',
  ];

  const protagonistActions = [
    '在溪山村偶获残缺古玉，辞别乡邻踏上求武之路',
    '途经青枫古驿遭遇刀客盘查，谨慎藏拙过关',
    '参加玄剑门镇坛大选，被药王幽谷怪医暗中收入门下',
    '在药王幽谷苦修内息，识破师尊试药企图并提前备毒自保',
    '随宗门驰援黑风两界关，暗中反杀潜伏截杀的敌派暗哨',
    '抵达镜州大都督府，于群雄会武中结交生死好友',
    '夜赴云渡黑市村换取修仙残卷，夺得通往中陆的灵根路引',
    '抵达天枢帝洲皇城，筹备穿行栖霞碑林正式踏足修仙大洲',
  ];

  const characters: Character[] = [];
  const usedNames = new Set<string>();
  const genUniqueName = () => {
    for (let attempt = 0; attempt < 60; attempt++) {
      const nm = `${pick(SURNAMES)}${pick(GIVEN_A)}${rand() > 0.25 ? pick(GIVEN_B) : ''}`;
      if (!usedNames.has(nm)) {
        usedNames.add(nm);
        return nm;
      }
    }
    return `修士${characters.length + 1}`;
  };

  const pName = options.protagonistName?.trim() || '林玄尘';
  usedNames.add(pName);

  characters.push({
    char_id: 'CHAR_0001',
    name: pName,
    alias: '青衫客',
    faction: '青州边陲洲·药王幽谷',
    role_tier: 'protagonist',
    status: 'awakened',
    power_level: '凡俗少年 → 先天圆满（半步炼气）',
    current_location: 'LOC_01_VILLAGE',
    core_desire: '借神秘古玉稳健求存，一步步跨洲历练登临长生大道',
    summary: '出身青州边陲溪山村，心智沉稳克制，从不越级莽撞，善用信息差后发制人。',
    tags: ['主角', '谨慎苟道', '古玉宿主'],
    trajectory_plan: ticksMeta.map((t, idx) => ({
      tick_id: t.id,
      location: protagonistRoute[idx],
      action: protagonistActions[idx],
      status_override: 'awakened' as const,
      mood: idx % 2 === 0 ? '沉静警觉' : '暗藏锋芒',
    })),
  });

  const powerLabelsByTier: Record<number, string> = {
    1: '凡俗武徒 / 采药学徒',
    2: '江湖一流 / 先天高手',
    3: '世家供奉 / 半步炼气',
    4: '炼气修士 / 筑基长老',
    5: '结丹老祖 / 元婴巨擘',
  };

  // Weight node selection so continent_hubs & towns naturally hold more population than tiny villages!
  const weightedPool: MapNode[] = [];
  for (const n of map_nodes) {
    const w = n.scale_type === 'continent_hub' ? 4 : n.scale_type === 'town' ? 2 : 1;
    for (let k = 0; k < w; k++) weightedPool.push(n);
  }

  for (let i = 1; i < count; i++) {
    const startNode = pick(weightedPool);
    const tier = startNode.tier_level;
    const isImportant = i <= Math.max(8, Math.min(28, Math.floor(count * 0.08)));
    const isSupporting = !isImportant && i <= Math.max(22, Math.min(90, Math.floor(count * 0.25)));

    const roleTier: RoleTier =
      i <= 5
        ? 'major_antagonist'
        : isImportant
        ? 'faction_leader'
        : isSupporting
        ? 'supporting'
        : 'minor';

    const status = tier === 1 && i < 20 ? 'awakened' : isImportant ? 'awakened' : 'skeleton';
    const name = genUniqueName();

    let curLoc = startNode.node_id;
    const trajectory = ticksMeta.map((t, tIdx) => {
      if (tIdx > 0 && rand() < 0.55) {
        const curNode = map_nodes.find((n) => n.node_id === curLoc);
        const candidates = (curNode?.connected_nodes || []).filter((c) => {
          const targetNode = map_nodes.find((n) => n.node_id === c.target_id);
          if (!targetNode) return false;
          if (tier >= 4 && targetNode.tier_level <= 2) return false;
          if (tier === 5 && targetNode.tier_level <= 3) return false;
          return true;
        });
        if (candidates.length > 0) {
          curLoc = pick(candidates).target_id;
        }
      }
      const locObj = map_nodes.find((n) => n.node_id === curLoc)!;
      const acts = [
        `于${locObj.name}搜集${locObj.active_resources[0] || '资源'}`,
        `巡防${locObj.name}并联络同道势力`,
        `在${locObj.name}暗中追查宿敌线索`,
        `押运物资途经${locObj.name}休整`,
      ];
      const willAwaken =
        status === 'awakened' || curLoc === protagonistRoute[tIdx]
          ? ('awakened' as const)
          : ('skeleton' as const);
      return {
        tick_id: t.id,
        location: curLoc,
        action: pick(acts),
        status_override: willAwaken,
      };
    });

    characters.push({
      char_id: `CHAR_${String(i + 1).padStart(4, '0')}`,
      name,
      faction: startNode.region.split('·')[0],
      role_tier: roleTier,
      status,
      power_level: powerLabelsByTier[tier] || '江湖好手',
      current_location: startNode.node_id,
      core_desire: pick(DESIRES_BY_TIER[tier] || DESIRES_BY_TIER[1]),
      summary:
        status === 'awakened'
          ? `活跃于${startNode.region}的重要角色（${roleTier === 'minor' ? '次要角色' : '核心人物'}），牵动周边势力格局。`
          : `【远景骨架角色】分布于${startNode.name}，随大陆时间轴自主迁徙演化，待主角临近时动态唤醒完整细节。`,
      tags: [startNode.region.split('·')[0], status === 'awakened' ? '已唤醒' : '骨架态'],
      trajectory_plan: trajectory,
    });
  }

  const relationships: RelationshipEdge[] = [];
  const usedPairs = new Set<string>();
  const addEdge = (src: Character, tgt: Character) => {
    if (src.char_id === tgt.char_id) return;
    const key = src.char_id < tgt.char_id ? `${src.char_id}_${tgt.char_id}` : `${tgt.char_id}_${src.char_id}`;
    if (usedPairs.has(key)) return;
    usedPairs.add(key);
    const tpl = pick(RELATION_TEMPLATES);
    relationships.push({
      edge_id: `REL_${String(relationships.length + 1).padStart(4, '0')}`,
      source_id: src.char_id,
      target_id: tgt.char_id,
      objective_layer: {
        relation_type: tpl.type,
        secret_level: tpl.secret,
        conflict_potential: Math.min(100, Math.max(10, tpl.conflict + Math.floor(rand() * 14 - 7))),
        truth_summary: tpl.truth,
      },
      subjective_layer: {
        source_perception: tpl.srcP,
        target_perception: tpl.tgtP,
        asymmetry_score: Math.min(100, Math.max(10, tpl.asymmetry + Math.floor(rand() * 14 - 7))),
      },
      info_delay_hours: 12 + Math.floor(rand() * 48),
    });
  };

  const earlyPeers = characters.filter((c, idx) => idx > 0 && (c.faction.includes('青州') || c.faction.includes('镜州')));
  for (let k = 0; k < Math.min(10, earlyPeers.length); k++) {
    addEdge(characters[0], earlyPeers[k]);
  }

  const targetEdgeCount = Math.min(Math.round(count * 2.1), 1800);
  let guard = 0;
  while (relationships.length < targetEdgeCount && guard < targetEdgeCount * 8) {
    guard++;
    const a = characters[Math.floor(rand() * characters.length)];
    let b: Character;
    if (rand() < 0.82) {
      const sameRegion = characters.filter((x) => x.faction === a.faction && x.char_id !== a.char_id);
      b = sameRegion.length > 0 ? pick(sameRegion) : characters[Math.floor(rand() * characters.length)];
    } else {
      b = characters[Math.floor(rand() * characters.length)];
    }
    addEdge(a, b);
  }

  const timeline: TimelineTick[] = ticksMeta.map((t, idx) => ({
    tick_id: t.id,
    label: t.label,
    time_span: t.span,
    summary: `【大陆纪元推演】主角${pName}行至「${
      map_nodes.find((n) => n.node_id === protagonistRoute[idx])?.name
    }」；整幅大陆与海外群岛共 ${count} 个大小角色点同步沿道路迁徙，随身关系网实时延伸。`,
    highlight_events: [
      {
        title: `${t.label.split('·')[1]?.trim() || t.label}：主角局部交互`,
        location_id: protagonistRoute[idx],
        involved_chars: ['CHAR_0001'],
        drama_score: 74 + (idx % 3) * 7,
        event_type: idx % 2 === 0 ? 'discovery' : 'conflict',
        description: protagonistActions[idx],
      },
    ],
  }));

  return {
    world_id: `sandbox_${count}p_${Date.now().toString().slice(-5)}`,
    meta: {
      title: options.worldTitle?.trim() || `九州山海平铺世界 (${count}人)`,
      subtitle: `三大陆板块 · 23座村镇/城镇/大洲中枢 · ${count}名动态角色`,
      genre: '大陆沙盘 / 空间隔离验证',
      source_type: 'procedural',
      description: `平铺大陆世界地图：大点代表大洲中枢与重要角色，中点代表城镇宗门与核心配角，小点代表村镇山谷与次要角色。`,
      updated_at: new Date().toISOString(),
    },
    map_nodes,
    characters,
    relationships,
    timeline,
  };
}

/**
 * Cleanly lays out extracted map nodes across a spacious flat world map (1900 x 1060)
 * with generous separation so landmarks never crowd each other.
 */
export function layoutExtractedNodes(nodes: MapNode[]): MapNode[] {
  if (nodes.length === 0) return [];
  const sorted = [...nodes].sort((a, b) => (a.tier_level || 1) - (b.tier_level || 1));
  const cols = Math.max(2, Math.ceil(Math.sqrt(sorted.length * 1.6)));
  const rows = Math.max(2, Math.ceil(sorted.length / cols));

  const positioned = sorted.map((n, idx) => {
    if (typeof n.x === 'number' && typeof n.y === 'number' && (n.x > 30 || n.y > 30)) {
      return { ...n };
    }
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const jitterX = ((idx * 97) % 110) - 55;
    const jitterY = ((idx * 61) % 90) - 45;
    return {
      ...n,
      x: Math.round(220 + (col / Math.max(1, cols - 1)) * 1500 + jitterX),
      y: Math.round(180 + (row / Math.max(1, rows - 1)) * 720 + jitterY),
    };
  });

  // Strong repulsion pass (min 260px distance!) so towns & villages stay cleanly separated
  for (let iter = 0; iter < 45; iter++) {
    for (let i = 0; i < positioned.length; i++) {
      for (let j = i + 1; j < positioned.length; j++) {
        const dx = positioned[j].x - positioned[i].x;
        const dy = positioned[j].y - positioned[i].y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 260) {
          const push = (260 - dist) * 0.38;
          const ux = dx / dist;
          const uy = dy / dist;
          positioned[i].x -= ux * push;
          positioned[i].y -= uy * push;
          positioned[j].x += ux * push;
          positioned[j].y += uy * push;
        }
      }
    }
  }
  return positioned.map((n) => ({
    ...n,
    x: Math.round(n.x),
    y: Math.round(n.y),
  }));
}
