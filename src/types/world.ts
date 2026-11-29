export type DangerLevel = 'safe' | 'low' | 'medium' | 'high' | 'extreme';

/**
 * Planetary Geographic Hierarchy:
 * - domain_capital: 超级域中枢/域标 (特大点)
 * - continent_hub: 州 / 国 / 境 核心主城或主宰据点 (大点)
 * - town: 大宗门 / 重镇 / 要塞 (中点)
 * - village: 凡人聚落（五里沟、七里村、青牛镇、乱葬岗等，由“州/国”后缀自动刷出）(小点)
 * - lair_dungeon: 高阶妖兽巢穴 / 上古秘境入口（由“境”后缀自动刷出，凡人聚落近乎为零）(异色小点)
 */
export type NodeScaleType =
  | 'domain_capital'
  | 'continent_hub'
  | 'town'
  | 'village'
  | 'lair_dungeon';

export type BiomeType =
  | 'tianyan_lush'      // 天衍域：中枢灵脉大陆
  | 'cangming_island'   // 沧溟域：无尽海疆群岛
  | 'baizhang_jungle'   // 百瘴域：南荒十万大山毒瘴雨林
  | 'jianzhong_metal'   // 剑冢域：西南金铁群峰
  | 'dafan_desert'      // 大梵域：西极黄沙戈壁
  | 'yunxing_crater'    // 陨星域：东北天坑焦土
  | 'xuanbing_tundra'   // 玄冰域：北冥极寒冻土
  | 'lieyuan_abyss';    // 裂渊域：幽冥地底深渊

export interface SuperDomainInfo {
  domain_id: string;
  name: string;
  subtitle: string;
  category: 'human_prosperous' | 'alien_perilous';
  biome: BiomeType;
  ecology_summary: string;
  dominant_factions: string[];
  center_x: number;
  center_y: number;
  radius_x: number;
  radius_y: number;
}

export interface NodeConnection {
  target_id: string;
  travel_hours: number;
  danger_level: DangerLevel;
  route_note?: string;
}

export interface MapNode {
  node_id: string;
  name: string;
  super_domain?: string;      // 所属超级域（如：天衍域、玄冰域）
  province_name?: string;     // 所属版图：州 / 国 / 境（如：镜州、越国、碎星境）
  province_suffix?: '州' | '国' | '境' | '域';
  ruling_faction?: string;    // 驻守/主宰势力
  biome?: BiomeType;
  parent_node_id?: string;    // 基层聚落/妖巢归属的上级州/国/境节点ID
  region: string;             // 兼容展示字符串，如 "天衍域 · 镜州"
  tier_level: number;         // 1..6 战力/危险位阶
  scale_type?: NodeScaleType;
  description: string;
  x: number;
  y: number;
  connected_nodes: NodeConnection[];
  active_resources: string[];
}

export type RoleTier =
  | 'protagonist'
  | 'major_antagonist'
  | 'hidden_antagonist'
  | 'faction_leader'
  | 'supporting'
  | 'minor';

export type CharacterStatus = 'awakened' | 'skeleton' | 'deceased' | 'missing';

export interface TrajectoryPoint {
  tick_id: string;
  location: string;
  action: string;
  status_override?: CharacterStatus;
  mood?: string;
}

export interface Character {
  char_id: string;
  name: string;
  alias?: string;
  faction: string;
  role_tier: RoleTier;
  status: CharacterStatus;
  power_level: string;
  current_location: string;
  core_desire: string;
  summary: string;
  tags: string[];
  trajectory_plan: TrajectoryPoint[];
}

export interface ObjectiveRelationLayer {
  relation_type: string;
  secret_level: 'public' | 'low' | 'medium' | 'high' | 'top_secret';
  conflict_potential: number;
  truth_summary: string;
}

export interface SubjectiveRelationLayer {
  source_perception: string;
  target_perception: string;
  source_perception_by_tick?: Record<string, string>;
  target_perception_by_tick?: Record<string, string>;
  asymmetry_score: number;
}

export interface RelationshipEdge {
  edge_id: string;
  source_id: string;
  target_id: string;
  objective_layer: ObjectiveRelationLayer;
  subjective_layer: SubjectiveRelationLayer;
  info_delay_hours: number;
}

export interface InfoPacket {
  packet_id: string;
  fact: string;
  origin_node: string;
  target_node: string;
  target_char_ids: string[];
  delay_hours: number;
  status: 'in_transit' | 'delivered' | 'concealed';
}

export interface HighlightEvent {
  title: string;
  location_id: string;
  involved_chars: string[];
  drama_score: number;
  event_type: 'conflict' | 'scheme' | 'encounter' | 'discovery' | 'transition';
  description: string;
}

export interface TimelineTick {
  tick_id: string;
  label: string;
  time_span: string;
  summary: string;
  highlight_events: HighlightEvent[];
  info_packets?: InfoPacket[];
}

export interface WorldMeta {
  title: string;
  subtitle: string;
  genre: string;
  source_type: 'sample' | 'novel' | 'setting' | 'llm_extracted' | 'procedural' | 'imported';
  description: string;
  updated_at?: string;
}

export type GeoRule =
  | 'place'
  | 'north'
  | 'south'
  | 'east'
  | 'west'
  | 'belongs'
  | 'outlet'
  | 'mountain'
  | 'forest'
  | 'desert'
  | 'lake'
  | 'river'
  | 'coast'
  | 'island'
  | 'basin'
  | 'canyon'
  | 'route';
export interface GeoClue {
  kind: GeoRule;
  place: string;
  target: string;
  quote: string;
  chapter: string;
  offset: number;
}
export interface NovelGeography {
  seed: number;
  genres: string[];
  genreEvidence?: {tag:string; quote:string; chapter:string}[];
  scope?: '单城' | '区域' | '全球' | '多世界';
  clues: GeoClue[];
  warnings: string[];
  chunks: number;
}
export interface WorldModel {
  geography?: NovelGeography;
  world_id: string;
  meta: WorldMeta;
  super_domains?: SuperDomainInfo[];
  map_nodes: MapNode[];
  characters: Character[];
  relationships: RelationshipEdge[];
  timeline: TimelineTick[];
}

export interface WorldSummary {
  id: string;
  name: string;
  subtitle: string;
  source_type: string;
  updated_at: string;
  builtin: boolean;
  stats: {
    nodes: number;
    characters: number;
    relationships: number;
    ticks: number;
  };
}

export interface LlmConfig {
  preset: 'qwen_27b_local' | 'deepseek_api' | 'custom_openai';
  baseUrl: string;
  apiKey: string;
  model: string;
}

export type RelationFilterMode = 'selected_ego' | 'protagonist_2hop' | 'all' | 'high_conflict' | 'none';
