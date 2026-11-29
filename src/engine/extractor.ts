import type {
  Character,
  LlmConfig,
  MapNode,
  RelationshipEdge,
  TimelineTick,
  WorldModel,
} from '../types/world';
import type { GeoClue, NovelGeography } from '../types/world';
import { explicitClues, classifyChapter, chapterChunks, geoRules, genreOptions, hashText, placeNovelNodes, verifiedClue } from './novelGeography';
import { resolveWorldAtTick } from './spatialEngine';

export interface ExtractionProgress {
  step: number;
  totalSteps: number;
  stageTitle: string;
  detail: string;
}

async function callStructuredLLM<T>(
  llm: LlmConfig,
  params: {
    schemaName: string;
    systemPrompt: string;
    userPrompt: string;
    jsonSchema: Record<string, unknown>;
    maxTokens?: number;
    enableThinking?: boolean;
  }
): Promise<T> {
  const res = await fetch('/api/llm/structured', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      baseUrl: llm.baseUrl,
      apiKey: llm.apiKey,
      model: llm.model,
      schemaName: params.schemaName,
      systemPrompt: params.systemPrompt,
      userPrompt: params.userPrompt,
      jsonSchema: params.jsonSchema,
      maxTokens: params.maxTokens ?? 3000,
      enableThinking: params.enableThinking ?? false,
    }),
  });
  const json = await res.json();
  if (!res.ok || json.error) {
    throw new Error(json.error || `HTTP ${res.status}`);
  }
  return json.data as T;
}

/**
 * 4-Step World Model Extractor optimized specifically for Local Qwen3.5-9B (strict JSON schema per step).
 * Accepts either a novel excerpt/chapters OR a worldbuilding setting document.
 */
export async function extractWorldWithLLM(
  rawText: string,
  docType: 'novel' | 'setting',
  customTitle: string,
  llm: LlmConfig,
  onProgress?: (p: ExtractionProgress) => void,
  geographyOnly = false
): Promise<WorldModel> {
  // Trim snippet to fit comfortably inside Qwen3.5-9B's fastest prefill window (~7000 chars)
  const trimmedText = rawText.trim().slice(0, 7500);
  const geography: NovelGeography = { seed:hashText(rawText), genres:[], clues:[], warnings:[], chunks:0 };
  const segments = [...chapterChunks(rawText)];
  const seen = new Set<string>();
  const scopes = ['单城','区域','全球','多世界'] as const;
  for (const part of segments) {
    onProgress?.({step:1,totalSteps:4,stageTitle:'读取地理线索',detail:`${part.chapter} · ${++geography.chunks}/${segments.length}`});
    const result = await callStructuredLLM<{ genres:{tag:string; quote:string}[]; scope: NonNullable<NovelGeography["scope"]>; clues:Omit<GeoClue,'chapter'|'offset'>[] }>(llm,{
      schemaName:'chapter_geography',
      systemPrompt:'从本段抽取明确地理事实。place 是原文地名。north/south/east/west 表示 place 位于 target 的哪个方向。belongs 表示 place 属于 target。outlet 仅用于明确能顺河到海的地点。mountain(山脉雪峰)、forest(森林密林)、desert(荒漠戈壁)、lake(湖泊大泽)、river(临江沿河)、coast(临海海滨)、island(海岛/海中名山)、basin(盆地平原)、canyon(峡谷深渊) 表示地点地貌。route 代表可从 place 到 target。没有关系的专名用 place。quote 必须逐字复制包含地名及关系的原文，不改写，不确定则略过。题材可多选，每个题材必须给出足以支持它的逐字引文。古风人名、山村或镇名不足以判定历史题材。区域涉及多个独立城镇时 scope 取区域。',
      userPrompt:part.body,
      jsonSchema:{type:'object',additionalProperties:false,required:['genres','scope','clues'],properties:{
        genres:{type:'array',items:{type:'object',additionalProperties:false,required:['tag','quote'],properties:{tag:{type:'string',enum:genreOptions},quote:{type:'string'}}}}, scope:{type:'string',enum:scopes},
        clues:{type:'array',items:{type:'object',additionalProperties:false,required:['kind','place','target','quote'],properties:{
          kind:{type:'string',enum:geoRules},place:{type:'string'},target:{type:'string'},quote:{type:'string'}
        }}}
      }}
    });
    if (scopes.indexOf(result.scope) > scopes.indexOf(geography.scope!)) geography.scope = result.scope;
    let dropped = 0;
    for (const clue of explicitClues(part)) {
      const key=JSON.stringify([clue.kind,clue.place,clue.target,clue.offset]);
      if (!seen.has(key)) {geography.clues.push(clue);seen.add(key);}
    }
    for (const raw of result.clues || []) {
      const c = verifiedClue(raw,part);
      if (!c) { dropped++; continue; }
      const key = JSON.stringify([c.kind,c.place,c.target,c.offset]);
      if (!seen.has(key)) { geography.clues.push(c); seen.add(key); }
    }
    if (dropped) geography.warnings.push(part.chapter + ' 有 ' + dropped + ' 条候选线索无法与原文核对，已略过');
    for (const [tag, quote] of classifyChapter(part.body,result.genres || [])) {
      if (!geography.genres.includes(tag)) geography.genres.push(tag);
      (geography.genreEvidence ??= []).push({tag,quote,chapter:part.chapter});
    }
  }
  if (geographyOnly) {
    const map_nodes = placeNovelNodes([],geography);
    if (!map_nodes.length) throw new Error('没有可核对原文的地名，请加入含地名或地理关系的段落。');
    return {
      world_id: 'novel_' + crypto.randomUUID(), geography, map_nodes, characters:[], relationships:[],
      meta:{title:customTitle.trim() || map_nodes[0].name + '地理志',subtitle:'小说地理 · ' + map_nodes.length + ' 个地点',genre:geography.genres.join(' / '),source_type:docType,description:'依照原文地理线索生成',updated_at:new Date().toISOString()},
      timeline:[{tick_id:'T1',label:'地理总览',time_span:'',summary:'',highlight_events:[]}]
    };
  }
  const modeHint =
    docType === 'setting'
      ? '这是一份【小说世界观与角色设定集】，请提炼其地理结构、角色设定、潜在关系网，并推演出合理的阶段移动轨迹。'
      : '这是一段【小说正文文本】，请逆向抽取其中出现的地理节点、核心角色、人物双层关系（客观事实 vs 主观认知），并按剧情先后还原各角色的移动轨迹。';

  // STEP 1: Map Topology
  onProgress?.({
    step: 1,
    totalSteps: 4,
    stageTitle: '第 1/4 步：构建动态地图节点与通行耗时',
    detail: `正在调用 ${llm.model} 提取地标、所属区域与连接路径...`,
  });

  const step1 = await callStructuredLLM<{
    world_title: string;
    genre: string;
    world_summary: string;
    nodes: {
      node_id: string;
      name: string;
      region: string;
      tier_level: number;
      description: string;
      resources: string[];
      connections: { target_id: string; travel_hours: number; danger_level: string }[];
    }[];
  }>(llm, {
    schemaName: 'step1_map',
    systemPrompt:
      '你是世界动态模型架构师。请从文本中提取 5 到 10 个核心地理节点（MapNode），构建连通拓扑图并估算通行耗时（小时）。所有连接 target_id 必须引用 nodes 中的 node_id。使用简体中文。',
    userPrompt: `${modeHint}\n\n【输入文本】：\n${trimmedText}`,
    jsonSchema: {
      type: 'object',
      properties: {
        world_title: { type: 'string' },
        genre: { type: 'string' },
        world_summary: { type: 'string' },
        nodes: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              node_id: { type: 'string' },
              name: { type: 'string' },
              region: { type: 'string' },
              tier_level: { type: 'integer' },
              description: { type: 'string' },
              resources: { type: 'array', items: { type: 'string' } },
              connections: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    target_id: { type: 'string' },
                    travel_hours: { type: 'number' },
                    danger_level: { type: 'string', enum: ['safe', 'low', 'medium', 'high', 'extreme'] },
                  },
                  required: ['target_id', 'travel_hours', 'danger_level'],
                  additionalProperties: false,
                },
              },
            },
            required: ['node_id', 'name', 'region', 'tier_level', 'description', 'resources', 'connections'],
            additionalProperties: false,
          },
        },
      },
      required: ['world_title', 'genre', 'world_summary', 'nodes'],
      additionalProperties: false,
    },
  });

  const validNodesRaw: MapNode[] = (step1.nodes || []).slice(0, 14).map((n, idx) => ({
    node_id: n.node_id || `LOC_${idx + 1}`,
    name: n.name || `未知地点${idx + 1}`,
    region: n.region || '核心区域',
    tier_level: Math.max(1, Math.min(5, Number(n.tier_level) || 1)),
    description: n.description || '',
    x: 0,
    y: 0,
    active_resources: n.resources || [],
    connected_nodes: [],
  }));

  if (validNodesRaw.length === 0) {
    validNodesRaw.push({
      node_id: 'LOC_MAIN',
      name: '核心场景',
      region: '初始地域',
      tier_level: 1,
      description: '故事起始核心区域',
      x: 500,
      y: 350,
      active_resources: [],
      connected_nodes: [],
    });
  }

  const nodeIdSet = new Set(validNodesRaw.map((n) => n.node_id));
  validNodesRaw.forEach((n, idx) => {
    const rawConns = step1.nodes?.[idx]?.connections || [];
    const filtered = rawConns
      .filter((c) => nodeIdSet.has(c.target_id) && c.target_id !== n.node_id)
      .map((c) => ({
        target_id: c.target_id,
        travel_hours: Math.max(1, Math.round(Number(c.travel_hours) || 6)),
        danger_level: (['safe', 'low', 'medium', 'high', 'extreme'].includes(c.danger_level)
          ? c.danger_level
          : 'medium') as MapNode['connected_nodes'][number]['danger_level'],
      }));

    n.connected_nodes = filtered;
  });

  const map_nodes = placeNovelNodes(validNodesRaw, geography);
  const nodeCatalogText = map_nodes.slice(0, 80).map((n) => `${n.node_id}: ${n.name} (${n.region})`).join('\n');

  // STEP 2: Characters
  onProgress?.({
    step: 2,
    totalSteps: 4,
    stageTitle: '第 2/4 步：提取角色档案与起始地理坐标',
    detail: `已建好 ${map_nodes.length} 座地标，正在提取主角、核心角色与远景骨架角色...`,
  });

  const step2 = await callStructuredLLM<{
    characters: {
      char_id: string;
      name: string;
      alias: string;
      faction: string;
      role_tier: string;
      status: string;
      power_level: string;
      start_location: string;
      core_desire: string;
      summary: string;
    }[];
  }>(llm, {
    schemaName: 'step2_characters',
    maxTokens: 4500,
    systemPrompt:
      '只提取原文明示的关键角色，最多 8 人，每项描述限一句，人物少时允许只输出一人（合并同一人物的别名，必须指定 1 名 protagonist 主角）。start_location 必须从给定的地图节点 ID 中选择。远端未正式登场的背景角色可设为 skeleton 骨架态，当前活跃角色设为 awakened。',
    userPrompt: `【可用地图节点】：\n${nodeCatalogText}\n\n【输入文本】：\n${trimmedText}`,
    jsonSchema: {
      type: 'object',
      properties: {
        characters: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              char_id: { type: 'string' },
              name: { type: 'string' },
              alias: { type: 'string' },
              faction: { type: 'string' },
              role_tier: {
                type: 'string',
                enum: ['protagonist', 'major_antagonist', 'hidden_antagonist', 'faction_leader', 'supporting', 'minor'],
              },
              status: { type: 'string', enum: ['awakened', 'skeleton'] },
              power_level: { type: 'string' },
              start_location: { type: 'string' },
              core_desire: { type: 'string' },
              summary: { type: 'string' },
            },
            required: [
              'char_id',
              'name',
              'alias',
              'faction',
              'role_tier',
              'status',
              'power_level',
              'start_location',
              'core_desire',
              'summary',
            ],
            additionalProperties: false,
          },
        },
      },
      required: ['characters'],
      additionalProperties: false,
    },
  });

  const defaultLoc = map_nodes[0].node_id;
  const characters: Character[] = (step2.characters || []).slice(0, 18).map((c, idx) => ({
    char_id: c.char_id || `CHAR_${idx + 1}`,
    name: c.name || `角色${idx + 1}`,
    alias: c.alias || '',
    faction: c.faction || '独立阵营',
    role_tier: (idx === 0 && !step2.characters.some((x) => x.role_tier === 'protagonist')
      ? 'protagonist'
      : c.role_tier) as Character['role_tier'],
    status: (c.status === 'skeleton' ? 'skeleton' : 'awakened') as Character['status'],
    power_level: c.power_level || '未知层级',
    current_location: nodeIdSet.has(c.start_location) ? c.start_location : defaultLoc,
    core_desire: c.core_desire || '追求自身目标',
    summary: c.summary || '',
    tags: [c.faction || '角色', c.status === 'skeleton' ? '远景骨架' : '核心唤醒'],
    trajectory_plan: [],
  }));

  const charIdSet = new Set(characters.map((c) => c.char_id));
  const charCatalogText = characters.map((c) => `${c.char_id}: ${c.name}（${c.faction}，初位于${c.current_location}）`).join('\n');

  // STEP 3: Dual-Layer Social Graph
  onProgress?.({
    step: 3,
    totalSteps: 4,
    stageTitle: '第 3/4 步：串联随身双层社会关系网（客观事实 vs 主观认知差）',
    detail: `已识别 ${characters.length} 名角色，正在分析人物关系与暗藏的信息差...`,
  });

  const step3 = await callStructuredLLM<{
    relationships: {
      source_id: string;
      target_id: string;
      relation_type: string;
      secret_level: string;
      conflict_potential: number;
      truth_summary: string;
      source_perception: string;
      target_perception: string;
      asymmetry_score: number;
    }[];
  }>(llm, {
    schemaName: 'step3_relations',
    systemPrompt:
      '请构建角色之间的【双层动态关系边】。每条边必须区分 objective（客观真实关系）与 subjective（source_id 眼中的对方 vs target_id 眼中的对方，体现误解、隐瞒、算计或信任）。source_id 与 target_id 必须引用角色列表中的 char_id。',
    userPrompt: `【角色列表】：\n${charCatalogText}\n\n【输入文本】：\n${trimmedText}`,
    jsonSchema: {
      type: 'object',
      properties: {
        relationships: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              source_id: { type: 'string' },
              target_id: { type: 'string' },
              relation_type: { type: 'string' },
              secret_level: { type: 'string', enum: ['public', 'low', 'medium', 'high', 'top_secret'] },
              conflict_potential: { type: 'integer' },
              truth_summary: { type: 'string' },
              source_perception: { type: 'string' },
              target_perception: { type: 'string' },
              asymmetry_score: { type: 'integer' },
            },
            required: [
              'source_id',
              'target_id',
              'relation_type',
              'secret_level',
              'conflict_potential',
              'truth_summary',
              'source_perception',
              'target_perception',
              'asymmetry_score',
            ],
            additionalProperties: false,
          },
        },
      },
      required: ['relationships'],
      additionalProperties: false,
    },
  });

  const relationships: RelationshipEdge[] = (step3.relationships || [])
    .filter((r) => charIdSet.has(r.source_id) && charIdSet.has(r.target_id) && r.source_id !== r.target_id)
    .map((r, idx) => ({
      edge_id: `REL_${idx + 1}`,
      source_id: r.source_id,
      target_id: r.target_id,
      objective_layer: {
        relation_type: r.relation_type,
        secret_level: r.secret_level as RelationshipEdge['objective_layer']['secret_level'],
        conflict_potential: Math.max(0, Math.min(100, Number(r.conflict_potential) || 50)),
        truth_summary: r.truth_summary,
      },
      subjective_layer: {
        source_perception: r.source_perception,
        target_perception: r.target_perception,
        asymmetry_score: Math.max(0, Math.min(100, Number(r.asymmetry_score) || 40)),
      },
      info_delay_hours: 12,
    }));

  // STEP 4: Timeline & Movement Trajectories
  onProgress?.({
    step: 4,
    totalSteps: 4,
    stageTitle: '第 4/4 步：匹配时间轴与角色动态移动轨迹',
    detail: '正在排布 T1 ~ T5 关键时间步及各角色在地标间的迁移轨迹...',
  });

  const step4 = await callStructuredLLM<{
    ticks: {
      tick_id: string;
      label: string;
      time_span: string;
      summary: string;
      movements: { char_id: string; location_id: string; action: string }[];
    }[];
  }>(llm, {
    schemaName: 'step4_timeline',
    maxTokens: 3600,
    systemPrompt:
      '请按剧情或推演逻辑划分 4 到 6 个时间节点（T1, T2, T3...），为每个时间节点列出主要角色所在的地图节点 location_id 与行动摘要 action，展现角色在地图上的真实移动与交汇冲突。',
    userPrompt: `【地图节点】：\n${nodeCatalogText}\n\n【角色列表】：\n${charCatalogText}\n\n【输入文本】：\n${trimmedText}`,
    jsonSchema: {
      type: 'object',
      properties: {
        ticks: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              tick_id: { type: 'string' },
              label: { type: 'string' },
              time_span: { type: 'string' },
              summary: { type: 'string' },
              movements: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    char_id: { type: 'string' },
                    location_id: { type: 'string' },
                    action: { type: 'string' },
                  },
                  required: ['char_id', 'location_id', 'action'],
                  additionalProperties: false,
                },
              },
            },
            required: ['tick_id', 'label', 'time_span', 'summary', 'movements'],
            additionalProperties: false,
          },
        },
      },
      required: ['ticks'],
      additionalProperties: false,
    },
  });

  const rawTicks = step4.ticks?.length ? step4.ticks : [{ tick_id: 'T1', label: 'T1 · 初始态势', time_span: '开篇', summary: step1.world_summary, movements: [] }];

  const timeline: TimelineTick[] = rawTicks.map((t, idx) => {
    const tid = `T${idx + 1}`;
    for (const c of characters) {
      const mv = t.movements?.find((m) => m.char_id === c.char_id);
      const prevLoc = c.trajectory_plan[c.trajectory_plan.length - 1]?.location || c.current_location;
      const validLoc = mv && nodeIdSet.has(mv.location_id) ? mv.location_id : prevLoc;
      c.trajectory_plan.push({
        tick_id: tid,
        location: validLoc,
        action: mv?.action || '驻守当地按计划行事',
      });
    }
    return {
      tick_id: tid,
      label: t.label?.startsWith('T') ? t.label : `${tid} · ${t.label || '阶段推进'}`,
      time_span: t.time_span || `阶段 ${idx + 1}`,
      summary: t.summary || '',
      highlight_events: [],
    };
  });

  const finalTitle = customTitle.trim() || step1.world_title || '导入世界模型';
  return {
    world_id: `extracted_${crypto.randomUUID()}`,
    geography,
    meta: {
      title: finalTitle,
      subtitle: `由 ${llm.model} 自动拆解匹配（${map_nodes.length}地标 · ${characters.length}角色 · ${relationships.length}关系）`,
      genre: step1.genre || '长篇叙事世界',
      source_type: docType,
      description: step1.world_summary || '通过本地模型从文本自动构建的动态世界模型。',
      updated_at: new Date().toISOString(),
    },
    map_nodes,
    characters,
    relationships,
    timeline,
  };
}

/**
 * Autonomous +1 Tick World Evolution using Local Qwen3.5-9B for awakened characters
 * and fast deterministic graph-walk for distant skeleton characters!
 */
export async function evolveNextTickWithLLM(
  world: WorldModel,
  protagonistId: string,
  horizonHours: number,
  userDirective: string,
  llm: LlmConfig
): Promise<WorldModel> {
  const lastIdx = world.timeline.length - 1;
  const nextNum = world.timeline.length + 1;
  const nextTickId = `T${nextNum}`;
  const resolved = resolveWorldAtTick(world, lastIdx, protagonistId, horizonHours);

  // Pick up to 10 awakened characters near protagonist for LLM autonomous reasoning
  const activeStates = Array.from(resolved.charStates.values())
    .filter((s) => s.status !== 'deceased' && (s.isolationZone !== 'isolated' || s.character.role_tier === 'protagonist'))
    .slice(0, 10);

  const mapContext = world.map_nodes
    .map(
      (n) =>
        `${n.node_id}(${n.name}) -> 可通往: ${n.connected_nodes
          .map((c) => `${c.target_id}[${c.travel_hours}h]`)
          .join(', ')}`
    )
    .join('\n');

  const charContext = activeStates
    .map((s) => {
      const node = world.map_nodes.find((n) => n.node_id === s.locationId);
      const reachableIds = [s.locationId, ...(node?.connected_nodes.map((c) => c.target_id) || [])];
      return `${s.character.char_id} | ${s.character.name} (${s.character.role_tier}) | 当前在 ${s.locationId} | 欲望: ${s.character.core_desire} | 下一步合法去向: [${reachableIds.join(', ')}]`;
    })
    .join('\n');

  const aiResult = await callStructuredLLM<{
    tick_label: string;
    time_span: string;
    summary: string;
    decisions: { char_id: string; next_location_id: string; action: string; mood: string }[];
  }>(llm, {
    schemaName: 'next_tick_evolution',
    systemPrompt:
      '你是动态世界推演引擎。请严格遵守空间隔离规则：每个角色的 next_location_id 只能留在原地或移动到相邻连通节点（严禁瞬移到不相连的远方节点）！根据各角色核心欲望与用户推演指令推进下一时间步。',
    userPrompt: `【地图拓扑】：\n${mapContext}\n\n【近景活跃角色】：\n${charContext}\n\n【本轮推演引导】：${
      userDirective.trim() || '按各角色核心欲望与当前局势自然推进下一步行动与交汇冲突'
    }`,
    jsonSchema: {
      type: 'object',
      properties: {
        tick_label: { type: 'string' },
        time_span: { type: 'string' },
        summary: { type: 'string' },
        decisions: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              char_id: { type: 'string' },
              next_location_id: { type: 'string' },
              action: { type: 'string' },
              mood: { type: 'string' },
            },
            required: ['char_id', 'next_location_id', 'action', 'mood'],
            additionalProperties: false,
          },
        },
      },
      required: ['tick_label', 'time_span', 'summary', 'decisions'],
      additionalProperties: false,
    },
  });

  const decisionMap = new Map((aiResult.decisions || []).map((d) => [d.char_id, d]));
  const validNodeIds = new Set(world.map_nodes.map((n) => n.node_id));

  const nextCharacters: Character[] = world.characters.map((char, idx) => {
    const curState = resolved.charStates.get(char.char_id)!;
    if (curState.status === 'deceased') {
      return {
        ...char,
        trajectory_plan: [
          ...char.trajectory_plan,
          { tick_id: nextTickId, location: curState.locationId, action: '已故', status_override: 'deceased' },
        ],
      };
    }

    const curNode = world.map_nodes.find((n) => n.node_id === curState.locationId);
    const legalTargets = new Set([
      curState.locationId,
      ...(curNode?.connected_nodes.map((c) => c.target_id) || []),
    ]);

    const aiDec = decisionMap.get(char.char_id);
    if (aiDec) {
      const targetLoc =
        validNodeIds.has(aiDec.next_location_id) && legalTargets.has(aiDec.next_location_id)
          ? aiDec.next_location_id
          : curState.locationId;
      return {
        ...char,
        status: 'awakened',
        trajectory_plan: [
          ...char.trajectory_plan,
          {
            tick_id: nextTickId,
            location: targetLoc,
            action: aiDec.action,
            mood: aiDec.mood,
            status_override: 'awakened',
          },
        ],
      };
    }

    // Background skeleton evolution: move deterministically along connected edges within region tier
    const neighbors = curNode?.connected_nodes || [];
    let bgLoc = curState.locationId;
    if (neighbors.length > 0 && (idx + nextNum) % 2 === 0) {
      const candidate = neighbors[(idx + nextNum) % neighbors.length];
      const targetNode = world.map_nodes.find((n) => n.node_id === candidate.target_id);
      if (targetNode && Math.abs(targetNode.tier_level - (curNode?.tier_level || 1)) <= 1) {
        bgLoc = candidate.target_id;
      }
    }
    const bgNodeName = world.map_nodes.find((n) => n.node_id === bgLoc)?.name || bgLoc;
    return {
      ...char,
      trajectory_plan: [
        ...char.trajectory_plan,
        {
          tick_id: nextTickId,
          location: bgLoc,
          action: bgLoc === curState.locationId ? `驻留${bgNodeName}推演日常事务` : `沿道路迁徙至${bgNodeName}`,
          status_override: curState.status,
        },
      ],
    };
  });

  const newTick: TimelineTick = {
    tick_id: nextTickId,
    label: aiResult.tick_label?.startsWith('T') ? aiResult.tick_label : `${nextTickId} · ${aiResult.tick_label || '自主演化'}`,
    time_span: aiResult.time_span || `阶段 ${nextNum}`,
    summary: aiResult.summary || '世界按空间约束与角色欲望向前推演一步。',
    highlight_events: [],
  };

  return {
    ...world,
    meta: { ...world.meta, updated_at: new Date().toISOString() },
    characters: nextCharacters,
    timeline: [...world.timeline, newTick],
  };
}
