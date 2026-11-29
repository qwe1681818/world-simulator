import type {
  BiomeType,
  Character,
  DangerLevel,
  MapNode,
  RelationshipEdge,
  RoleTier,
  SuperDomainInfo,
  TimelineTick,
  WorldModel,
} from '../types/world';
import {
  evaluatePlanetSurface,
  lonLatToWorldXY,
  SPHERICAL_DOMAIN_CENTERS,
  worldXYToLonLat,
} from './planetGlobeTextures';

/**
 * 八大超级域与下辖 60 个同级版图（州 / 修仙国 / 境）完整设定表
 * 星球尺度远超地球：域 > 州/国/境 > 基层凡人聚落(州/国后缀自动刷出) 或 妖兽巢穴/上古秘境(境后缀自动刷出)
 */
export const EIGHT_SUPER_DOMAINS: (SuperDomainInfo & {
  tier_range: [number, number];
  provinces: string[];
  factions_pool: string[];
})[] = [
  {
    domain_id: 'DOM_TIANYAN',
    name: '天衍域',
    subtitle: '中枢灵脉大陆（15版图）',
    category: 'human_prosperous',
    biome: 'tianyan_lush',
    ecology_summary: '人类修仙文明最鼎盛的腹地，名门大派林立，凡人国度与修仙州交错，沃野万里。',
    dominant_factions: ['天衍道盟', '太华剑宗', '紫阳仙朝', '镜州七玄盟', '丹鼎阁'],
    center_x: 2680,
    center_y: 1380,
    radius_x: 620,
    radius_y: 560,
    tier_range: [1, 3],
    provinces: [
      '镜州', '岚州', '云梦州', '青冥州', '落霞州',
      '太华州', '白鹭州', '玉京州', '苍梧州', '天元国',
      '大周国', '紫阳国', '长宁国', '听雨境', '丹鼎境',
    ],
    factions_pool: [
      '七玄门/惊蛟盟', '岚州墨氏商会', '云梦泽大派', '青冥宗', '落霞仙宗',
      '太华剑派', '白鹭书院', '玉京皇族供奉院', '苍梧灵木宗', '天元皇室仙监',
      '大周镇武司', '紫阳宗', '长宁世家联盟', '听雨仙宫', '丹鼎丹师盟',
    ],
  },
  {
    domain_id: 'DOM_CANGMING',
    name: '沧溟域',
    subtitle: '无尽海疆群岛（10版图）',
    category: 'human_prosperous',
    biome: 'cangming_island',
    ecology_summary: '汪洋分隔出大小岛屿，海族与人族散修混居，跨海商路与海盗并存。',
    dominant_factions: ['越国七派盟', '归墟海皇殿', '千帆海商盟', '蓬莱散修盟'],
    center_x: 4100,
    center_y: 1680,
    radius_x: 680,
    radius_y: 720,
    tier_range: [2, 4],
    provinces: [
      '越国', '归墟国', '珊瑚国', '潮音国', '碧波州',
      '流火州', '千帆州', '蓬莱境', '万鲨境', '溟渊境',
    ],
    factions_pool: [
      '越国黄枫谷/掩月宗', '归墟海盟', '珊瑚鲛人国师府', '潮音听涛阁', '碧波水府',
      '流火熔岩岛盟', '千帆远洋商会', '蓬莱仙岛遗脉', '万鲨海盗王庭', '溟渊深海妖殿',
    ],
  },
  {
    domain_id: 'DOM_BAIZHANG',
    name: '百瘴域',
    subtitle: '南荒十万大山（8版图）',
    category: 'human_prosperous',
    biome: 'baizhang_jungle',
    ecology_summary: '毒瘴与原始雨林交织，普通凡人极难存活，蛊修、毒宗与妖虫部落占主导。',
    dominant_factions: ['南荒五仙蛊教', '万毒神宗', '血藤巫族', '千虫妖母殿'],
    center_x: 2350,
    center_y: 2320,
    radius_x: 560,
    radius_y: 340,
    tier_range: [2, 4],
    provinces: [
      '万毒州', '血藤州', '赤蟒州', '蛊神国',
      '迷雾国', '黑水境', '千虫境', '蛮荒境',
    ],
    factions_pool: [
      '万毒神宗', '血藤大巫寨', '赤蟒化形族', '蛊神祭司殿',
      '迷雾沼泽隐宗', '黑水玄蛇殿', '千虫噬灵巢盟', '蛮荒古巫遗族',
    ],
  },
  {
    domain_id: 'DOM_JIANZHONG',
    name: '剑冢域',
    subtitle: '西南金铁群峰（7版图）',
    category: 'alien_perilous',
    biome: 'jianzhong_metal',
    ecology_summary: '锐金之气割裂空气，本土多为金系灵兽、剑灵与狂热剑修，民风极其好战。',
    dominant_factions: ['万剑冢圣地', '铸兵神山', '白帝金皇阁', '西凉铁剑盟'],
    center_x: 840,
    center_y: 2280,
    radius_x: 460,
    radius_y: 340,
    tier_range: [3, 5],
    provinces: [
      '断剑州', '铸兵州', '千刃州', '西凉国',
      '孤云国', '藏锋境', '白帝境',
    ],
    factions_pool: [
      '断剑崖剑修盟', '铸兵神炉宗', '千刃庚金族', '西凉铁血剑朝',
      '孤云独行剑庐', '藏锋古剑灵窟', '白帝锐金圣殿',
    ],
  },
  {
    domain_id: 'DOM_DAFAN',
    name: '大梵域',
    subtitle: '西极黄沙戈壁（6版图）',
    category: 'alien_perilous',
    biome: 'dafan_desert',
    ecology_summary: '水源稀缺，仅绿洲可住人；大漠深处盘踞着沙妖、古佛遗族与苦行体修。',
    dominant_factions: ['大梵苦行金刚寺', '楼兰绿洲遗族', '赤炎沙妖王庭', '菩提古佛宗'],
    center_x: 1260,
    center_y: 1460,
    radius_x: 680,
    radius_y: 420,
    tier_range: [3, 5],
    provinces: [
      '赤炎州', '金刚州', '沙海国', '楼兰国', '菩提境', '流沙境',
    ],
    factions_pool: [
      '赤炎焚天谷', '不坏金刚禅院', '沙海绿洲王庭', '楼兰古国祭坛', '菩提舍利秘寺', '流沙蝎皇魔窟',
    ],
  },
  {
    domain_id: 'DOM_YUNXING',
    name: '陨星域',
    subtitle: '东北天坑焦土（5版图）',
    category: 'alien_perilous',
    biome: 'yunxing_crater',
    ecology_summary: '灵气狂暴异变，凡人绝迹；星骸异兽、雷灵与疯癫阵法师在此挖上古残片。',
    dominant_factions: ['天机疯阵盟', '雷泽真灵族', '碎星猎骸团'],
    center_x: 3520,
    center_y: 540,
    radius_x: 560,
    radius_y: 360,
    tier_range: [4, 6],
    provinces: [
      '荒芜州', '雷泽州', '焦土国', '碎星境', '磁暴境',
    ],
    factions_pool: [
      '荒芜拾荒阵盟', '雷泽紫电灵族', '焦土铁堡遗民', '碎星天坑星骸殿', '磁暴元磁古阵宗',
    ],
  },
  {
    domain_id: 'DOM_XUANBING',
    name: '玄冰域',
    subtitle: '北冥极寒冻土（5版图）',
    category: 'alien_perilous',
    biome: 'xuanbing_tundra',
    ecology_summary: '终年极夜暴雪，普通修士灵力都会冻结；冰霜巨兽、雪妖与寒魄古族的领地。',
    dominant_factions: ['寒魄古族王庭', '雪妖皇宫', '极夜冰神殿'],
    center_x: 1840,
    center_y: 390,
    radius_x: 780,
    radius_y: 320,
    tier_range: [4, 6],
    provinces: [
      '寒渊州', '极夜国', '霜狼国', '凛冬境', '雪妖境',
    ],
    factions_pool: [
      '寒魄古族冰城', '极夜永冻皇族', '霜狼骑兵部落', '凛冬万年冰川殿', '雪妖女皇冰宫',
    ],
  },
  {
    domain_id: 'DOM_LIEYUAN',
    name: '裂渊域',
    subtitle: '幽冥地底深渊（4版图）',
    category: 'alien_perilous',
    biome: 'lieyuan_abyss',
    ecology_summary: '地底万丈无光，活人阳气迅速流逝；完全是鬼修、魔族与地底盲眼异种的天下。',
    dominant_factions: ['黄泉森罗鬼殿', '白骨魔宗', '无光暗影异族'],
    center_x: 1440,
    center_y: 2240,
    radius_x: 280,
    radius_y: 360,
    tier_range: [4, 6],
    provinces: [
      '白骨州', '幽冥国', '黄泉境', '无光境',
    ],
    factions_pool: [
      '白骨魔君坛', '幽冥鬼朝阴司', '黄泉冥河渡口', '无光盲眼魔渊',
    ],
  },
];

// 烟火气十足的凡人聚落命名词库（供“州”与“国”后缀自动刷出！）
const MORTAL_PREFIXES = [
  '五里', '七里', '十里', '青牛', '狗子', '老槐', '白水', '黑石', '柳树', '杏花',
  '芦苇', '牛角', '马蹄', '黄泥', '铁匠', '乱葬', '野猪', '落雁', '清水', '石桥',
  '葫芦', '苦水', '望山', '太平', '长丰', '瓦罐', '草鞋', '铜锣', '白羊', '枣林',
];
const MORTAL_SUFFIXES = [
  '沟', '村', '屯', '镇', '庄', '岗', '渡', '集', '坪', '湾', '店', '寨', '坡', '堡',
];

// 绝域边塞/绿洲特殊聚落词库（供险恶绝域中的“州/国”刷出极少数绿洲/堡寨）
const FRONTIER_PREFIXES = ['饮马', '断魂', '铁壁', '残阳', '枯井', '骆驼', '篝火', '碎石', '避风', '苦泉'];
const FRONTIER_SUFFIXES = ['绿洲', '驿堡', '石寨', '边屯', '矿营', '哨所'];

// “境”后缀专属：高阶妖兽巢穴 & 上古秘境入口词库（凡人聚落数归零！）
const BEAST_LAIR_PREFIXES = [
  '九幽冥螭', '太古雷鹏', '万年玄冰蟾', '吞天血蟒', '裂海玄鲸', '噬魂魔蛛',
  '赤瞳金猊', '千目妖母', '白骨尸王', '紫电狂龙', '寒霜巨龙', '沙海毒蝎王',
];
const BEAST_LAIR_SUFFIXES = ['巢穴', '妖窟', '王庭', '母巢', '盘踞渊', '栖骨地'];

const ANCIENT_REALM_PREFIXES = [
  '上古剑仙', '太初丹圣', '虚天残破', '真魔封印', '陨神天坑', '大梵古佛',
  '玄牝洞天', '岁星坠落', '九转仙墟', '幽冥轮回', '太古星辰', '无名古修',
];
const ANCIENT_REALM_SUFFIXES = ['秘境入口', '古洞府', '传承残阵', '封魔井', '遗迹裂隙', '试炼天门'];

const SURNAMES = [
  '韩', '厉', '墨', '陆', '林', '萧', '苏', '楚', '叶', '顾', '白', '沈', '秦', '魏',
  '南宫', '慕容', '司马', '独孤', '宇文', '燕', '宁', '宋', '裴', '谢', '温', '洛', '玄', '苍',
];
const GIVEN_A = [
  '立', '玄', '尘', '长', '清', '沧', '寒', '凌', '子', '无', '千', '景', '星', '青', '浮', '明', '怀', '断', '孤', '惊',
];
const GIVEN_B = [
  '风', '雪', '河', '霄', '渊', '霜', '崖', '舟', '月', '辰', '锋', '澜', '鹤', '冥', '川', '羽', '山', '骨', '歌', '',
];

const RELATION_TEMPLATES = [
  {
    type: '师徒授业 · 暗藏夺舍',
    secret: 'top_secret' as const,
    conflict: 95,
    asymmetry: 96,
    truth: '表面传授功法庇护成长，实则待其突破瓶颈后将其作为夺舍续命容器',
    srcP: '虽是伪灵根却韧性极佳，正是老夫千挑万选的完美躯壳',
    tgtP: '恩师待我虽严厉古怪，但授业之恩不可忘，唯需暗留一手底牌',
  },
  {
    type: '生死至交 · 互托后背',
    secret: 'low' as const,
    conflict: 18,
    asymmetry: 15,
    truth: '微末之时于底层聚落以丹药武学互换，历经截杀结为过命兄弟',
    srcP: '此人重诺狠辣不矫情，修仙界尔虞我诈中唯一可信之友',
    tgtP: '看似平平无奇实则深不可测，与他结善缘乃毕生幸事',
  },
  {
    type: '跨州血仇 · 潜伏卧底',
    secret: 'high' as const,
    conflict: 93,
    asymmetry: 89,
    truth: '当年家族覆灭唯一幸存者，改换姓名混入仇敌势力静待反戈一击',
    srcP: '血债必以血偿，今日越是恭顺听命，他日出剑越是必杀',
    tgtP: '近来新提拔的外门执事颇为机敏得力，可派往险地打前站',
  },
  {
    type: '域界争霸 · 灵脉死敌',
    secret: 'public' as const,
    conflict: 88,
    asymmetry: 32,
    truth: '两大主宰势力围绕州界高阶灵矿与秘境入口征战百年，势同水火',
    srcP: '此獠不除，本宗永无宁日，必在下次秘境开启前将其围杀',
    tgtP: '对方蠢蠢欲动暗调高手，须抢先联合盟友设伏断其羽翼',
  },
  {
    type: '秘境同盟 · 各怀鬼胎',
    secret: 'medium' as const,
    conflict: 72,
    asymmetry: 68,
    truth: '为破开境级上古禁制临时联手，实则双方都准备在宝物出土瞬间杀人夺宝',
    srcP: '破阵还需借他几分蛮力，等进了主殿第一个便祭旗除之',
    tgtP: '老狐狸定然没安好心，我已备好遁符随时反抢脱身',
  },
  {
    type: '凡俗旧亲 · 仙凡隔绝',
    secret: 'medium' as const,
    conflict: 24,
    asymmetry: 76,
    truth: '远隔亿万里州域的故乡亲眷，因行星广袤信息断绝，长年不知彼此生死',
    srcP: '仙途凶险仇家众多，唯有彻底隐瞒行踪方能护故土亲族平安',
    tgtP: '自他当年离开村子拜入仙门已过数载，不知如今是死是活',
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
 * 核心后缀规则生成器（Suffix-Driven Sub-Location Rule Engine）：
 * - 后缀为 "州" 或 "国"：在繁华大域自动刷出烟火气十足的凡人聚落（五里沟、七里村、乱葬岗、青牛镇等）；
 *   在险恶绝域则刷出少量苦寒绿洲/边塞驿堡 + 零星险地。
 * - 后缀为 "境"：凡人聚落数量强制归零！全部刷出【高阶妖兽巢穴】与【上古秘境入口】！
 */
function generateSubNodesForProvince(
  provNode: MapNode,
  domainCategory: 'human_prosperous' | 'alien_perilous',
  subNodesPerProvince: number,
  rand: () => number,
  usedSubNames: Set<string>
): MapNode[] {
  if (subNodesPerProvince <= 0) return [];
  const suffix = provNode.province_suffix || (provNode.name.slice(-1) as '州' | '国' | '境');
  const results: MapNode[] = [];
  const pick = <T,>(arr: T[]): T => arr[Math.floor(rand() * arr.length)];

  // Determine exact counts strictly by suffix rule!
  let mortalCount = 0;
  let lairOrDungeonCount = 0;

  if (suffix === '境') {
    // 铁律：一旦读取到名字带“境”的版图（黄泉境、碎星境、雪妖境等），凡人村落调成 0，全刷高阶妖巢与上古秘境入口！
    mortalCount = 0;
    lairOrDungeonCount = subNodesPerProvince;
  } else {
    // 读取到带“国”或“州”的版图：
    if (domainCategory === 'human_prosperous') {
      // 人类繁华大域的州/国：满地烟火气十足的凡人村镇（占92%），仅极个别后山险地
      mortalCount = Math.max(1, Math.round(subNodesPerProvince * 0.92));
      lairOrDungeonCount = Math.max(0, subNodesPerProvince - mortalCount);
    } else {
      // 险恶绝域中的州/国（如断剑州、沙海国、寒渊州）：少量人类龟缩的绿洲/要塞堡寨 + 周边妖兽险地
      mortalCount = Math.max(1, Math.round(subNodesPerProvince * 0.35));
      lairOrDungeonCount = Math.max(1, subNodesPerProvince - mortalCount);
    }
  }

  const total = mortalCount + lairOrDungeonCount;
  const goldenAngle = 2.39996323;

  for (let i = 0; i < total; i++) {
    const isMortal = i < mortalCount;
    let x = provNode.x;
    let y = provNode.y;
    const pLL = worldXYToLonLat(provNode.x, provNode.y, true);
    // Sample strictly onto valid 3D globe land/island surface within [-72°, +78°]!
    for (let tryPos = 0; tryPos < 32; tryPos++) {
      const angle = (i + tryPos * 0.41) * goldenAngle + rand() * 0.3;
      const maxDeg = provNode.biome === 'cangming_island' ? 3.6 : 5.2;
      const rDeg = 1.1 + Math.sqrt((i + 1) / total) * maxDeg + (rand() - 0.5) * 0.5;
      const candLat = Math.max(-72, Math.min(78, pLL.lat + Math.sin(angle) * rDeg));
      const cosLat = Math.max(0.28, Math.cos((candLat * Math.PI) / 180));
      let candLon = pLL.lon + (Math.cos(angle) * rDeg) / cosLat;
      if (candLon > 180) candLon -= 360;
      if (candLon < -180) candLon += 360;

      const surf = evaluatePlanetSurface(candLon, candLat);
      if (surf.elevation > 0.02 || provNode.biome === 'lieyuan_abyss') {
        const xy = lonLatToWorldXY(candLon, candLat);
        x = xy.x;
        y = xy.y;
        break;
      }
      if (tryPos === 31) {
        const fallbackLat = Math.max(-72, Math.min(78, pLL.lat + Math.sin(angle) * 0.8));
        const xy = lonLatToWorldXY(pLL.lon + Math.cos(angle) * 1.0, fallbackLat);
        x = xy.x;
        y = xy.y;
      }
    }

    let subName = '';
    for (let attempt = 0; attempt < 40; attempt++) {
      if (isMortal) {
        subName =
          domainCategory === 'human_prosperous'
            ? `${pick(MORTAL_PREFIXES)}${pick(MORTAL_SUFFIXES)}`
            : `${pick(FRONTIER_PREFIXES)}${pick(FRONTIER_SUFFIXES)}`;
      } else {
        subName =
          rand() < 0.52
            ? `${pick(BEAST_LAIR_PREFIXES)}${pick(BEAST_LAIR_SUFFIXES)}`
            : `${pick(ANCIENT_REALM_PREFIXES)}${pick(ANCIENT_REALM_SUFFIXES)}`;
      }
      const scopedKey = `${provNode.node_id}_${subName}`;
      if (!usedSubNames.has(scopedKey)) {
        usedSubNames.add(scopedKey);
        break;
      }
    }

    const subId = `${provNode.node_id}_SUB_${String(i + 1).padStart(2, '0')}`;
    const actualDist = Math.hypot(x - provNode.x, y - provNode.y);
    const travelHours = isMortal ? Math.round(6 + actualDist * 0.25) : Math.round(14 + actualDist * 0.45);
    const danger: DangerLevel = isMortal
      ? domainCategory === 'human_prosperous'
        ? 'safe'
        : 'medium'
      : provNode.tier_level >= 5
      ? 'extreme'
      : 'high';

    results.push({
      node_id: subId,
      name: subName,
      super_domain: provNode.super_domain,
      province_name: provNode.name,
      province_suffix: suffix,
      ruling_faction: isMortal ? `${provNode.ruling_faction}·辖下凡俗` : '高阶异兽 / 上古禁制',
      biome: provNode.biome,
      parent_node_id: provNode.node_id,
      region: `${provNode.super_domain} · ${provNode.name}`,
      tier_level: isMortal ? Math.max(1, provNode.tier_level - 1) : Math.min(6, provNode.tier_level + 1),
      scale_type: isMortal ? 'village' : 'lair_dungeon',
      description: isMortal
        ? `【后缀“${suffix}”自动生成凡人聚落】隶属${provNode.super_domain}${provNode.name}的基层烟火聚落，受「${provNode.ruling_faction}」外围庇护。`
        : `【后缀“${suffix}”自动生成险地】位于${provNode.super_domain}${provNode.name}深处，凡人绝迹，盘踞着恐怖妖兽或上古修士遗留禁制。`,
      x,
      y,
      connected_nodes: [
        {
          target_id: provNode.node_id,
          travel_hours: travelHours,
          danger_level: danger,
        },
      ],
      active_resources: isMortal
        ? ['凡俗烟火人口', '粗浅草药', '民间流言']
        : ['高阶妖丹', '上古残片', '天地灵物'],
    });
  }

  return results;
}

export interface EightDomainsGenOptions {
  subNodesPerProvince?: number; // 默认每个州/国/境刷出 18 个（全图约 1100+ 基层村镇与秘境妖巢；也可选 25 个刷出 1500+ 点，或 0 仅看域与60州）
  characterCount?: number;      // 默认 180 名主角+重要角色+次角散落在八域各势力中
  protagonistName?: string;
  seed?: number;
}

/**
 * 构建完整的《八大超级域 · 六十州国境》超巨型星球世界模型
 */
export function generateEightDomainsWorld(opts: EightDomainsGenOptions = {}): WorldModel {
  const seed = opts.seed ?? Date.now();
  const rand = mulberry32(seed);
  const pick = <T,>(arr: T[]): T => arr[Math.floor(rand() * arr.length)];

  const subPerProv = opts.subNodesPerProvince ?? 18;
  const charCount = Math.max(30, Math.min(800, opts.characterCount ?? 180));

  const map_nodes: MapNode[] = [];
  const provinceNodes: MapNode[] = [];
  const usedSubNames = new Set<string>();

  // 1. Place 8 Super-Domains & all 60 Provinces (州 / 国 / 境) onto exact 3D Spherical Continents & Islands!
  EIGHT_SUPER_DOMAINS.forEach((dom, dIdx) => {
    const sphereCenter = SPHERICAL_DOMAIN_CENTERS.find((s) => s.domain_id === dom.domain_id)!;
    const domXY = lonLatToWorldXY(sphereCenter.lon, sphereCenter.lat);
    dom.center_x = domXY.x;
    dom.center_y = domXY.y;

    // Sample well-spaced land/island coordinates within this Super-Domain on the 3D sphere
    const candidates: { lon: number; lat: number }[] = [];
    const span = sphereCenter.spreadDeg * 0.86;
    for (let dLat = -span * 0.78; dLat <= span * 0.78; dLat += 2.2) {
      for (let dLon = -span; dLon <= span; dLon += 2.4) {
        const lat = Math.max(-72, Math.min(78, sphereCenter.lat + dLat));
        let lon = sphereCenter.lon + dLon / Math.max(0.32, Math.cos((lat * Math.PI) / 180));
        if (lon > 180) lon -= 360;
        if (lon < -180) lon += 360;
        const surf = evaluatePlanetSurface(lon, lat);
        if (surf.elevation > 0.04 || (dom.biome === 'lieyuan_abyss' && surf.elevation > -0.15)) {
          candidates.push({ lon, lat });
        }
      }
    }

    // Farthest-point selection so all provinces in the domain are evenly distributed across the continent/archipelago
    const chosen: { lon: number; lat: number }[] =
      candidates.length > 0
        ? [candidates[Math.floor((rand() * 0.4 + 0.3) * candidates.length)]]
        : [{ lon: sphereCenter.lon, lat: sphereCenter.lat }];

    while (chosen.length < dom.provinces.length && candidates.length > 0) {
      let bestC = candidates[0];
      let bestMinD = -1;
      for (let k = 0; k < candidates.length; k += 2) {
        const c = candidates[k];
        let minD = Infinity;
        for (const p of chosen) {
          const d = Math.hypot((c.lon - p.lon) * Math.cos((c.lat * Math.PI) / 180), c.lat - p.lat);
          if (d < minD) minD = d;
        }
        if (minD > bestMinD) {
          bestMinD = minD;
          bestC = c;
        }
      }
      chosen.push(bestC);
    }

    const domProvs: MapNode[] = [];

    dom.provinces.forEach((pName, pIdx) => {
      const suffix = (['州', '国', '境'].includes(pName.slice(-1)) ? pName.slice(-1) : '州') as
        | '州'
        | '国'
        | '境';
      const pt = chosen[pIdx % chosen.length];
      const { x, y } = lonLatToWorldXY(pt.lon, pt.lat);

      const baseTier =
        suffix === '境'
          ? dom.tier_range[1]
          : Math.round((dom.tier_range[0] + dom.tier_range[1]) / 2);

      const faction = dom.factions_pool[pIdx % dom.factions_pool.length];
      const isDomainCapital = pIdx === 0;

      const pNode: MapNode = {
        node_id: `PROV_${dIdx + 1}_${String(pIdx + 1).padStart(2, '0')}`,
        name: pName,
        super_domain: dom.name,
        province_name: pName,
        province_suffix: suffix,
        ruling_faction: faction,
        biome: dom.biome,
        region: `${dom.name} · ${pName}`,
        tier_level: suffix === '境' ? Math.min(6, baseTier + 1) : baseTier,
        scale_type: isDomainCapital ? 'domain_capital' : 'continent_hub',
        description:
          suffix === '境'
            ? `【${dom.name}·绝险秘境版图】${dom.ecology_summary} 此境凡人绝迹，由「${faction}」与高阶异种盘踞，遍布妖兽巢穴与上古遗迹。`
            : `【${dom.name}·${suffix === '国' ? '修仙国度' : '浩瀚大州'}】主宰势力为「${faction}」。辖境广袤远超世俗地球洲陆，底层散布众多凡人村镇或边塞绿洲。`,
        x,
        y,
        connected_nodes: [],
        active_resources:
          suffix === '境'
            ? ['上古法则残片', '高阶妖兽王内丹', '绝品天材地宝']
            : suffix === '国'
            ? ['仙朝气运龙脉', '亿万凡俗香火', '坊市灵石税赋']
            : ['大型宗门灵脉', '仙苗选拔源地', '九州商道枢纽'],
      };

      domProvs.push(pNode);
      provinceNodes.push(pNode);
      map_nodes.push(pNode);
    });

    // Connect provinces within the same Super-Domain via nearest-neighbor spanning graph
    for (let i = 0; i < domProvs.length; i++) {
      const a = domProvs[i];
      const neighbors = domProvs
        .filter((b) => b.node_id !== a.node_id)
        .map((b) => ({ b, dist: Math.hypot(b.x - a.x, b.y - a.y) }))
        .sort((x, y) => x.dist - y.dist)
        .slice(0, 2);

      for (const { b, dist } of neighbors) {
        const hours = Math.max(24, Math.round(dist * 0.28)); // Planetary scale: tens to hundreds of hours between provinces!
        const danger: DangerLevel =
          a.province_suffix === '境' || b.province_suffix === '境'
            ? 'high'
            : dom.category === 'alien_perilous'
            ? 'high'
            : 'medium';
        if (!a.connected_nodes.some((c) => c.target_id === b.node_id)) {
          a.connected_nodes.push({ target_id: b.node_id, travel_hours: hours, danger_level: danger });
        }
        if (!b.connected_nodes.some((c) => c.target_id === a.node_id)) {
          b.connected_nodes.push({ target_id: a.node_id, travel_hours: hours, danger_level: danger });
        }
      }
    }
  });

  // Connect adjacent Super-Domains via strategic cross-domain corridors (hundreds of hours travel -> true planetary isolation!)
  const connectDomains = (pNameA: string, pNameB: string, hours: number, danger: DangerLevel) => {
    const a = provinceNodes.find((n) => n.name === pNameA);
    const b = provinceNodes.find((n) => n.name === pNameB);
    if (!a || !b) return;
    a.connected_nodes.push({ target_id: b.node_id, travel_hours: hours, danger_level: danger, route_note: '跨超级域远征通道' });
    b.connected_nodes.push({ target_id: a.node_id, travel_hours: hours, danger_level: danger, route_note: '跨超级域远征通道' });
  };

  connectDomains('岚州', '越国', 240, 'high');       // 天衍域 <-> 沧溟域（跨海通道）
  connectDomains('白鹭州', '碧波州', 280, 'high');   // 天衍域 <-> 沧溟域
  connectDomains('苍梧州', '万毒州', 210, 'high');   // 天衍域 <-> 百瘴域（南荒山关）
  connectDomains('落霞州', '断剑州', 230, 'high');   // 天衍域 <-> 剑冢域
  connectDomains('青冥州', '赤炎州', 260, 'high');   // 天衍域 <-> 大梵域（西出阳关）
  connectDomains('玉京州', '荒芜州', 300, 'extreme');// 天衍域 <-> 陨星域
  connectDomains('太华州', '寒渊州', 320, 'extreme');// 天衍域 <-> 玄冰域（北冥冰原）
  connectDomains('青冥州', '白骨州', 360, 'extreme');// 天衍域 <-> 裂渊域（地渊入口）
  connectDomains('赤炎州', '白骨州', 290, 'extreme');// 大梵域 <-> 裂渊域
  connectDomains('断剑州', '血藤州', 250, 'high');   // 剑冢域 <-> 百瘴域
  connectDomains('寒渊州', '荒芜州', 270, 'extreme');// 玄冰域 <-> 陨星域

  // 2. Apply Suffix Rule Engine to spawn基层凡人聚落 (for 州/国) & 妖兽巢穴/上古秘境入口 (for 境)!
  for (const dom of EIGHT_SUPER_DOMAINS) {
    const domProvNodes = provinceNodes.filter((p) => p.super_domain === dom.name);
    for (const pNode of domProvNodes) {
      const subs = generateSubNodesForProvince(
        pNode,
        dom.category,
        subPerProv,
        rand,
        usedSubNames
      );
      for (const s of subs) {
        map_nodes.push(s);
        // Link parent province back to sub-node so characters can freely enter/leave villages & dungeons!
        pNode.connected_nodes.push({
          target_id: s.node_id,
          travel_hours: s.connected_nodes[0].travel_hours,
          danger_level: s.connected_nodes[0].danger_level,
        });
      }
    }
  }

  // Ensure Jingzhou (镜州) has classic iconic villages like 青牛镇 & 五里沟 for immediate immersion!
  const jingzhou = provinceNodes.find((n) => n.name === '镜州') || provinceNodes[0];
  const jingzhouSubs = map_nodes.filter((n) => n.parent_node_id === jingzhou.node_id && n.scale_type === 'village');
  if (jingzhouSubs[0]) jingzhouSubs[0].name = '青牛镇';
  if (jingzhouSubs[1]) jingzhouSubs[1].name = '五里沟';
  if (jingzhouSubs[2]) jingzhouSubs[2].name = '七里村';
  if (jingzhouSubs[3]) jingzhouSubs[3].name = '乱葬岗';

  // 3. Spawn Random Protagonist + Major Faction Figures + Supporting & Minor Cast across the 8 Super-Domains!
  const characters: Character[] = [];
  const usedCharNames = new Set<string>();
  const genName = () => {
    for (let k = 0; k < 60; k++) {
      const nm = `${pick(SURNAMES)}${pick(GIVEN_A)}${pick(GIVEN_B)}`;
      if (!usedCharNames.has(nm)) {
        usedCharNames.add(nm);
        return nm;
      }
    }
    return `修士${characters.length + 1}`;
  };

  const starterVillage = jingzhouSubs[1] || jingzhouSubs[0] || jingzhou;
  const protName = opts.protagonistName?.trim() || genName();
  usedCharNames.add(protName);

  const ticksMeta = [
    { id: 'T1', label: 'T1 · 凡村微末', span: '纪元第 1 年' },
    { id: 'T2', label: 'T2 · 入州拜门', span: '纪元第 3 年' },
    { id: 'T3', label: 'T3 · 州境暗涌', span: '纪元第 6 年' },
    { id: 'T4', label: 'T4 · 秘境夺宝', span: '纪元第 12 年' },
    { id: 'T5', label: 'T5 · 跨州扬名', span: '纪元第 25 年' },
    { id: 'T6', label: 'T6 · 远渡沧溟', span: '纪元第 50 年' },
  ];

  // Build protagonist realistic progression path starting from 天衍域·镜州·五里沟 -> 青牛镇 -> 镜州 -> 丹鼎境 -> 岚州 -> 越国
  const lanzhou = provinceNodes.find((n) => n.name === '岚州') || jingzhou;
  const danding = provinceNodes.find((n) => n.name === '丹鼎境') || lanzhou;
  const dandingDungeon = map_nodes.find((n) => n.parent_node_id === danding.node_id) || danding;
  const yueguo = provinceNodes.find((n) => n.name === '越国') || lanzhou;

  const protPath = [
    starterVillage.node_id,
    (jingzhouSubs[0] || jingzhou).node_id,
    jingzhou.node_id,
    dandingDungeon.node_id,
    lanzhou.node_id,
    yueguo.node_id,
  ];
  const protActs = [
    `降生于天衍域镜州辖下的${starterVillage.name}，偶得神秘机缘踏上修途`,
    `走出山沟抵达${(jingzhouSubs[0] || jingzhou).name}，初识江湖与底层散修险恶`,
    `进入镜州修仙势力「${jingzhou.ruling_faction}」潜心苦修，识破同门算计`,
    `冒险深入凡人绝迹的「丹鼎境·${dandingDungeon.name}」，九死一生夺取筑基灵物`,
    `横跨州界抵达天衍域重镇「岚州」，卷入世家与宗门博弈`,
    `跨越万里海疆踏足沧溟域「越国」，正式迈向更广阔的八域舞台`,
  ];

  characters.push({
    char_id: 'CHAR_PROT',
    name: protName,
    alias: `${starterVillage.name}走出的少年`,
    faction: jingzhou.ruling_faction || '天衍域散修',
    role_tier: 'protagonist',
    status: 'awakened',
    power_level: '凡胎引气 → 筑基初期',
    current_location: starterVillage.node_id,
    core_desire: '从镜州底层凡人村落一步步横跨八大超级域，证道长生大道',
    summary: `出身于天衍域·镜州·${starterVillage.name}的草根主角，受严格行星空间隔离约束，前期只能在镜州村镇历练，绝不可能无故撞见玄冰域或裂渊域的高阶老怪。`,
    tags: ['天命主角', '草根崛起', jingzhou.name],
    trajectory_plan: ticksMeta.map((t, idx) => ({
      tick_id: t.id,
      location: protPath[idx],
      action: protActs[idx],
      status_override: 'awakened' as const,
      mood: '沉稳果决',
    })),
  });

  const powerByTier: Record<number, string> = {
    1: '凡俗武者 / 炼气初期',
    2: '炼气圆满 / 筑基修士',
    3: '筑基长老 / 假丹真人',
    4: '结丹宗主 / 妖王',
    5: '元婴老怪 / 大妖皇',
    6: '化神尊者 / 绝域古祖',
  };

  // Spawn Major Lords (1 per Super-Domain + key Province Rulers) + Supporting & Minor Characters
  for (let i = 1; i < charCount; i++) {
    // Distribute characters across all 60 provinces & their sub-villages/lairs
    let anchorProv: MapNode;
    if (i <= 8) {
      // Ensure every one of the 8 Super-Domains gets a flagship Overlord!
      const domName = EIGHT_SUPER_DOMAINS[(i - 1) % EIGHT_SUPER_DOMAINS.length].name;
      const domProvs = provinceNodes.filter((p) => p.super_domain === domName);
      anchorProv = pick(domProvs);
    } else if (i < 26) {
      // Seed rich supporting/antagonist cast around Tianyan Domain (镜州/岚州/天元国) so protagonist's home region is lively!
      const homeProvs = provinceNodes.filter((p) => p.super_domain === '天衍域');
      anchorProv = i < 16 ? jingzhou : pick(homeProvs);
    } else {
      anchorProv = pick(provinceNodes);
    }

    const subCandidates = map_nodes.filter((n) => n.parent_node_id === anchorProv.node_id);
    const startNode =
      subCandidates.length > 0 && rand() < 0.68 ? pick(subCandidates) : anchorProv;

    const isMajor = i <= 22;
    const isSupporting = !isMajor && i <= 65;
    const roleTier: RoleTier =
      i <= 8
        ? 'faction_leader'
        : i <= 16
        ? 'major_antagonist'
        : i <= 22
        ? 'hidden_antagonist'
        : isSupporting
        ? 'supporting'
        : 'minor';

    const isNearHome = anchorProv.name === '镜州' || anchorProv.name === '岚州';
    const status = isNearHome || isMajor ? 'awakened' : 'skeleton';
    const name = genName();

    // Generate realistic connected movement trajectory across local villages/dungeons & neighboring provinces
    let curLoc = startNode.node_id;
    const trajectory = ticksMeta.map((t, tIdx) => {
      if (tIdx > 0 && rand() < 0.6) {
        const curObj = map_nodes.find((n) => n.node_id === curLoc);
        const conns = curObj?.connected_nodes || [];
        if (conns.length > 0) {
          curLoc = pick(conns).target_id;
        }
      }
      const curObj = map_nodes.find((n) => n.node_id === curLoc)!;
      const actText =
        curObj.scale_type === 'lair_dungeon'
          ? `深入【${curObj.name}】猎杀高阶异兽、探寻上古禁制残片`
          : curObj.scale_type === 'village'
          ? `巡行至${curObj.province_name}基层聚落「${curObj.name}」搜寻仙苗与线索`
          : `坐镇${curObj.super_domain}「${curObj.name}」统筹「${curObj.ruling_faction}」大局`;

      return {
        tick_id: t.id,
        location: curLoc,
        action: actText,
        status_override: (status === 'awakened' || curLoc === protPath[tIdx] ? 'awakened' : 'skeleton') as Character['status'],
      };
    });

    const roleLabel =
      roleTier === 'faction_leader'
        ? `${anchorProv.super_domain}·一方巨擘`
        : roleTier === 'major_antagonist'
        ? `${anchorProv.name}·枭雄强敌`
        : roleTier === 'supporting'
        ? `${anchorProv.name}·核心人物`
        : `${anchorProv.name}·底层修士`;

    characters.push({
      char_id: `CHAR_${String(i + 1).padStart(4, '0')}`,
      name,
      alias: roleLabel,
      faction: anchorProv.ruling_faction || `${anchorProv.super_domain}修士`,
      role_tier: roleTier,
      status,
      power_level: powerByTier[anchorProv.tier_level] || '炼气修士',
      current_location: startNode.node_id,
      core_desire:
        anchorProv.province_suffix === '境'
          ? `独占${anchorProv.name}内的上古秘境传承，晋升更高大境界`
          : `在${anchorProv.super_domain}乱局中壮大「${anchorProv.ruling_faction}」并夺取长生机缘`,
      summary: `${roleLabel}，活跃于${anchorProv.super_domain}·${anchorProv.name}一带（主宰势力：${anchorProv.ruling_faction}）。`,
      tags: [anchorProv.super_domain || '八域', anchorProv.name, status === 'awakened' ? '已唤醒' : '远景骨架'],
      trajectory_plan: trajectory,
    });
  }

  // 4. Wire Ego-Centric Dual-Layer Relationships (intra-domain dense + cross-domain strategic links)
  const relationships: RelationshipEdge[] = [];
  const pairSet = new Set<string>();
  const addRel = (a: Character, b: Character) => {
    if (a.char_id === b.char_id) return;
    const key = a.char_id < b.char_id ? `${a.char_id}_${b.char_id}` : `${b.char_id}_${a.char_id}`;
    if (pairSet.has(key)) return;
    pairSet.add(key);
    const tpl = pick(RELATION_TEMPLATES);
    relationships.push({
      edge_id: `REL_${String(relationships.length + 1).padStart(4, '0')}`,
      source_id: a.char_id,
      target_id: b.char_id,
      objective_layer: {
        relation_type: tpl.type,
        secret_level: tpl.secret,
        conflict_potential: Math.min(100, Math.max(12, tpl.conflict + Math.floor(rand() * 12 - 6))),
        truth_summary: tpl.truth,
      },
      subjective_layer: {
        source_perception: tpl.srcP,
        target_perception: tpl.tgtP,
        asymmetry_score: Math.min(100, Math.max(12, tpl.asymmetry + Math.floor(rand() * 12 - 6))),
      },
      info_delay_hours: 36 + Math.floor(rand() * 180),
    });
  };

  // Connect Protagonist with Jingzhou/Tianyan peers
  const homeChars = characters.filter((c, idx) => idx > 0 && c.tags[0] === '天衍域');
  for (let k = 0; k < Math.min(9, homeChars.length); k++) {
    addRel(characters[0], homeChars[k]);
  }

  const targetEdges = Math.min(Math.round(charCount * 2.1), 1500);
  let tries = 0;
  while (relationships.length < targetEdges && tries < targetEdges * 10) {
    tries++;
    const a = pick(characters);
    const sameDomain = characters.filter((x) => x.tags[0] === a.tags[0] && x.char_id !== a.char_id);
    const b = rand() < 0.84 && sameDomain.length > 0 ? pick(sameDomain) : pick(characters);
    addRel(a, b);
  }

  const villageTotal = map_nodes.filter((n) => n.scale_type === 'village').length;
  const lairTotal = map_nodes.filter((n) => n.scale_type === 'lair_dungeon').length;

  const timeline: TimelineTick[] = ticksMeta.map((t, idx) => {
    const pLoc = map_nodes.find((n) => n.node_id === protPath[idx]);
    return {
      tick_id: t.id,
      label: t.label,
      time_span: t.span,
      summary: `主角「${protName}」当前位于【${pLoc?.super_domain}·${pLoc?.province_name}·${pLoc?.name}】；全星球 8 大超级域、60 州/国/境、${villageTotal} 个凡人聚落与 ${lairTotal} 处妖巢秘境中，${charCount} 名角色正携随身关系网同步演化。`,
      highlight_events: [
        {
          title: `${t.label.split('·')[1]?.trim()}：${pLoc?.name}`,
          location_id: protPath[idx],
          involved_chars: ['CHAR_PROT'],
          drama_score: 76 + (idx % 3) * 7,
          event_type: pLoc?.scale_type === 'lair_dungeon' ? 'conflict' : 'discovery',
          description: protActs[idx],
        },
      ],
    };
  });

  return {
    world_id: 'eight_domains_globe_v4',
    meta: {
      title: `八域六十州 · 浩瀚修仙界`,
      subtitle: `8大超级域 · 60州/国/境 · ${villageTotal}凡人村镇 · ${lairTotal}妖巢秘境 · ${charCount}名角色`,
      genre: '超巨型行星修仙沙盘（后缀规则驱动）',
      source_type: 'procedural',
      description:
        '按“域 > 州/国/境 > 基层点”构建的超巨型修仙星球：带“州/国”后缀自动刷出五里沟、青牛镇等烟火凡人聚落；带“境”后缀自动清空凡人村落，刷出高阶妖兽巢穴与上古秘境入口。',
      updated_at: new Date().toISOString(),
    },
    super_domains: EIGHT_SUPER_DOMAINS.map(({ tier_range: _t, provinces: _p, factions_pool: _f, ...info }) => info),
    map_nodes,
    characters,
    relationships,
    timeline,
  };
}
