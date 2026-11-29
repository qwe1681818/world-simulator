import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Clock,
  Copy,
  Check,
  GitFork,
  MapPin,
  Sparkles,
  Swords,
  UserCheck,
} from 'lucide-react';
import type { WorldModel } from '../types/world';
import {
  buildReservedWriterSlice,
  computeShortestHoursMap,
  getEdgePerceptionsAtTick,
  type ResolvedCharState,
} from '../engine/spatialEngine';

interface InspectorPanelProps {
  world: WorldModel;
  tickIndex: number;
  protagonistId: string;
  onSetProtagonist: (charId: string) => void;
  selectedCharId: string | null;
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  onSelectChar: (charId: string) => void;
  onSelectEdge: (edgeId: string) => void;
  charStates: Map<string, ResolvedCharState>;
  nodeOccupants: Map<string, ResolvedCharState[]>;
  reachabilityHorizonHours: number;
  autoCollisions: WorldModel['timeline'][number]['highlight_events'];
}

export const InspectorPanel: React.FC<InspectorPanelProps> = ({
  world,
  tickIndex,
  protagonistId,
  onSetProtagonist,
  selectedCharId,
  selectedNodeId,
  selectedEdgeId,
  onSelectChar,
  onSelectEdge,
  charStates,
  nodeOccupants,
  reachabilityHorizonHours,
  autoCollisions,
}) => {
  const [activeTab, setActiveTab] = useState<'entity' | 'dual_edge' | 'events'>('entity');
  const [writerPreviewNodeId, setWriterPreviewNodeId] = useState<string | null>(null);
  const [copiedSlice, setCopiedSlice] = useState(false);

  useEffect(() => {
    if (selectedEdgeId) setActiveTab('dual_edge');
  }, [selectedEdgeId]);

  useEffect(() => {
    if (selectedCharId || selectedNodeId) setActiveTab('entity');
  }, [selectedCharId, selectedNodeId]);

  const currentTick = world.timeline[tickIndex] || world.timeline[0];
  const activeCharId = selectedCharId || protagonistId;
  const activeCharState = charStates.get(activeCharId);
  const activeNode = selectedNodeId ? world.map_nodes.find((n) => n.node_id === selectedNodeId) : null;

  const activeEdge =
    world.relationships.find((e) => e.edge_id === selectedEdgeId) ||
    world.relationships.find((e) => e.source_id === activeCharId || e.target_id === activeCharId) ||
    world.relationships[0];

  // Deduplicate bidirectional relationship pairs so A<->B only lists once in Ego sidebar
  const seenRelPairs = new Set<string>();
  const charEdges = world.relationships.filter((e) => {
    if (e.source_id !== activeCharId && e.target_id !== activeCharId) return false;
    const k = e.source_id < e.target_id ? `${e.source_id}__${e.target_id}` : `${e.target_id}__${e.source_id}`;
    if (seenRelPairs.has(k)) return false;
    seenRelPairs.add(k);
    return true;
  });

  // Compute live physical message propagation delay between activeEdge's two characters
  let livePropagationHours = activeEdge?.info_delay_hours ?? 0;
  if (activeEdge) {
    const sLoc = charStates.get(activeEdge.source_id)?.locationId;
    const tLoc = charStates.get(activeEdge.target_id)?.locationId;
    if (sLoc && tLoc) {
      if (sLoc === tLoc) {
        livePropagationHours = 0;
      } else {
        const dMap = computeShortestHoursMap(world.map_nodes, sLoc);
        const h = dMap.get(tLoc);
        if (h !== undefined && h < Infinity) livePropagationHours = Math.round(h);
      }
    }
  }

  const allEvents = [
    ...(currentTick?.highlight_events || []),
    ...autoCollisions.filter(
      (ac) => !(currentTick?.highlight_events || []).some((he) => he.location_id === ac.location_id)
    ),
  ];

  const writerSlice = writerPreviewNodeId
    ? buildReservedWriterSlice(
        world,
        tickIndex,
        writerPreviewNodeId,
        protagonistId,
        reachabilityHorizonHours
      )
    : null;

  const copyWriterSlice = () => {
    if (!writerSlice) return;
    navigator.clipboard.writeText(JSON.stringify(writerSlice, null, 2));
    setCopiedSlice(true);
    setTimeout(() => setCopiedSlice(false), 1800);
  };

  return (
    <aside className="inspector-sidebar">
      <div className="inspector-tabs">
        <button
          className={`inspector-tab ${activeTab === 'entity' ? 'active' : ''}`}
          onClick={() => setActiveTab('entity')}
        >
          <UserCheck size={14} />
          角色 / 地标
        </button>
        <button
          className={`inspector-tab ${activeTab === 'dual_edge' ? 'active' : ''}`}
          onClick={() => setActiveTab('dual_edge')}
        >
          <GitFork size={14} />
          双层关系差
        </button>
        <button
          className={`inspector-tab ${activeTab === 'events' ? 'active' : ''}`}
          onClick={() => setActiveTab('events')}
        >
          <Swords size={14} />
          交汇 & 写作口
        </button>
      </div>

      <div className="inspector-content">
        {activeTab === 'entity' && (
          <>
            {/* If user clicked a MapNode directly, show Landmark Card on top */}
            {activeNode && (
              <div className="card" style={{ borderColor: 'rgba(56, 189, 248, 0.4)' }}>
                <div className="card-title">
                  <span>
                    <MapPin size={14} color="#38bdf8" style={{ verticalAlign: -2, marginRight: 5 }} />
                    {activeNode.name}
                  </span>
                  <span className="tag">Tier {activeNode.tier_level} 地标</span>
                </div>
                <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>
                  所属疆域：{activeNode.region}
                  {activeNode.ruling_faction ? (
                    <div style={{ color: '#fde68a', marginTop: 3 }}>
                      本土主宰势力：{activeNode.ruling_faction}
                    </div>
                  ) : null}
                </div>
                <p style={{ fontSize: 12.5, lineHeight: 1.55, color: '#cbd5e1', marginBottom: 8 }}>
                  {activeNode.description}
                </p>
                {activeNode.active_resources?.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 10 }}>
                    {activeNode.active_resources.map((res, idx) => (
                      <span key={idx} className="tag tag-amber">
                        {res}
                      </span>
                    ))}
                  </div>
                )}
                <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 5 }}>
                  当前在场角色（{(nodeOccupants.get(activeNode.node_id) || []).length} 人）：
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {(nodeOccupants.get(activeNode.node_id) || []).slice(0, 24).map((occ) => (
                    <button
                      key={occ.character.char_id}
                      className="btn"
                      style={{ padding: '3px 8px', fontSize: 11.5 }}
                      onClick={() => onSelectChar(occ.character.char_id)}
                    >
                      {occ.character.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Selected Character Profile & Ego-Centric Relationships */}
            {activeCharState && (
              <>
                <div className="card">
                  <div className="card-title">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                      <span style={{ fontSize: 15, fontWeight: 700 }}>{activeCharState.character.name}</span>
                      {activeCharState.character.alias && (
                        <span style={{ fontSize: 11.5, color: '#94a3b8' }}>
                          ({activeCharState.character.alias})
                        </span>
                      )}
                    </div>
                    <span
                      className={`tag ${
                        activeCharState.status === 'awakened'
                          ? 'tag-emerald'
                          : activeCharState.status === 'deceased'
                          ? 'tag-rose'
                          : 'tag-slate'
                      }`}
                    >
                      {activeCharState.status === 'awakened'
                        ? '近景唤醒态'
                        : activeCharState.status === 'deceased'
                        ? '已殒命'
                        : '远景骨架态'}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
                    <span className="tag">{activeCharState.character.faction}</span>
                    <span className="tag tag-amber">{activeCharState.character.power_level}</span>
                    {activeCharState.character.char_id !== protagonistId ? (
                      <button
                        className="btn"
                        style={{ padding: '2px 7px', fontSize: 11 }}
                        onClick={() => onSetProtagonist(activeCharState.character.char_id)}
                        title="将该角色切换为空间隔离计算的主角视角中心"
                      >
                        设为主角视角
                      </button>
                    ) : (
                      <span className="tag" style={{ background: 'rgba(56,189,248,0.22)', color: '#fff' }}>
                        ★ 当前主角视角
                      </span>
                    )}
                  </div>

                  <p style={{ fontSize: 12.5, color: '#cbd5e1', lineHeight: 1.55, marginBottom: 10 }}>
                    {activeCharState.character.summary}
                  </p>

                  <div
                    style={{
                      background: 'rgba(6, 9, 17, 0.55)',
                      borderRadius: 8,
                      padding: '8px 10px',
                      fontSize: 12,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 5,
                    }}
                  >
                    <div>
                      <span style={{ color: '#94a3b8' }}>核心欲望：</span>
                      <span style={{ color: '#fde68a' }}>{activeCharState.character.core_desire}</span>
                    </div>
                    <div>
                      <span style={{ color: '#94a3b8' }}>当前坐标：</span>
                      <span style={{ color: '#7dd3fc' }}>
                        {world.map_nodes.find((n) => n.node_id === activeCharState.locationId)?.name ||
                          activeCharState.locationId}
                      </span>
                      <span style={{ color: '#64748b', marginLeft: 6 }}>
                        (
                        {activeCharState.distanceHoursFromProtagonist === 0
                          ? '与主角同地'
                          : activeCharState.distanceHoursFromProtagonist < Infinity
                          ? `距主角 ${activeCharState.distanceHoursFromProtagonist}h · ${
                              activeCharState.isolationZone === 'isolated' ? '物理隔离' : '可达圈内'
                            }`
                          : '物理隔绝'}
                        )
                      </span>
                    </div>
                    <div>
                      <span style={{ color: '#94a3b8' }}>本步行动：</span>
                      <span style={{ color: '#e2e8f0' }}>{activeCharState.action}</span>
                    </div>
                  </div>
                </div>

                {/* Ego-centric Relationship List */}
                <div className="card">
                  <div className="card-title">
                    <span>随身关系丝线（{charEdges.length} 条随人迁移）</span>
                  </div>
                  {charEdges.length === 0 ? (
                    <div style={{ fontSize: 12, color: '#64748b' }}>暂无已登记关系连线</div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                      {charEdges.map((edge) => {
                        const otherId = edge.source_id === activeCharId ? edge.target_id : edge.source_id;
                        const other = world.characters.find((c) => c.char_id === otherId);
                        const otherLocId = charStates.get(otherId)?.locationId;
                        const otherLocName =
                          world.map_nodes.find((n) => n.node_id === otherLocId)?.name || otherLocId;
                        return (
                          <div
                            key={edge.edge_id}
                            onClick={() => {
                              onSelectEdge(edge.edge_id);
                              setActiveTab('dual_edge');
                            }}
                            style={{
                              padding: '8px 10px',
                              borderRadius: 8,
                              background: 'rgba(15, 23, 42, 0.7)',
                              border: '1px solid rgba(148, 163, 184, 0.16)',
                              cursor: 'pointer',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: 4,
                              }}
                            >
                              <span style={{ fontSize: 12.5, fontWeight: 600, color: '#f1f5f9' }}>
                                ↔ {other?.name || otherId}
                                <span style={{ fontSize: 11, color: '#64748b', marginLeft: 5 }}>
                                  @{otherLocName}
                                </span>
                              </span>
                              <span
                                className={`tag ${
                                  edge.objective_layer.conflict_potential >= 75 ? 'tag-rose' : 'tag-emerald'
                                }`}
                              >
                                {edge.objective_layer.relation_type}
                              </span>
                            </div>
                            <div style={{ fontSize: 11.5, color: '#94a3b8' }}>
                              冲突势能 {edge.objective_layer.conflict_potential} · 信息差张力{' '}
                              {edge.subjective_layer.asymmetry_score}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Full Movement Trajectory */}
                <div className="card">
                  <div className="card-title">
                    <span>时间轴移动轨迹（{activeCharState.character.trajectory_plan.length} 步）</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                    {activeCharState.character.trajectory_plan.map((pt, idx) => {
                      const isCur = idx === tickIndex;
                      const locName =
                        world.map_nodes.find((n) => n.node_id === pt.location)?.name || pt.location;
                      return (
                        <div
                          key={`${pt.tick_id}_${idx}`}
                          style={{
                            padding: '6px 9px',
                            borderRadius: 7,
                            borderLeft: `3px solid ${isCur ? '#38bdf8' : '#334155'}`,
                            background: isCur ? 'rgba(56, 189, 248, 0.1)' : 'rgba(6, 9, 17, 0.4)',
                            fontSize: 12,
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8' }}>
                            <strong style={{ color: isCur ? '#38bdf8' : '#cbd5e1' }}>{pt.tick_id}</strong>
                            <span>{locName}</span>
                          </div>
                          <div style={{ color: '#cbd5e1', marginTop: 2 }}>{pt.action}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </>
        )}

        {activeTab === 'dual_edge' && activeEdge && (
          <>
            {(() => {
              const srcChar = world.characters.find((c) => c.char_id === activeEdge.source_id);
              const tgtChar = world.characters.find((c) => c.char_id === activeEdge.target_id);
              const { sourcePerception, targetPerception } = getEdgePerceptionsAtTick(
                activeEdge,
                world.timeline,
                tickIndex
              );
              return (
                <>
                  <div className="card" style={{ borderColor: 'rgba(168, 85, 247, 0.45)' }}>
                    <div className="card-title">
                      <span>
                        {srcChar?.name || activeEdge.source_id} ↔ {tgtChar?.name || activeEdge.target_id}
                      </span>
                      <span className="tag tag-rose">{activeEdge.objective_layer.secret_level}</span>
                    </div>
                    <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 10 }}>
                      <Clock size={12} style={{ verticalAlign: -2, marginRight: 4 }} />
                      当前两地实时传信延迟：
                      <strong style={{ color: '#38bdf8', marginLeft: 4 }}>
                        {livePropagationHours === 0
                          ? '0 小时（当前同处一地，零延迟当面博弈）'
                          : `${livePropagationHours} 小时（消息需沿地图路径传播）`}
                      </strong>
                    </div>

                    <div
                      style={{
                        background: 'rgba(244, 63, 94, 0.09)',
                        border: '1px solid rgba(244, 63, 94, 0.3)',
                        borderRadius: 8,
                        padding: 10,
                        marginBottom: 10,
                      }}
                    >
                      <div style={{ fontSize: 11.5, fontWeight: 700, color: '#fda4af', marginBottom: 4 }}>
                        【客观事实层 · 上帝真相】{activeEdge.objective_layer.relation_type}
                      </div>
                      <div style={{ fontSize: 12.5, color: '#f1f5f9', lineHeight: 1.55 }}>
                        {activeEdge.objective_layer.truth_summary}
                      </div>
                    </div>

                    <div
                      style={{
                        background: 'rgba(56, 189, 248, 0.08)',
                        border: '1px solid rgba(56, 189, 248, 0.28)',
                        borderRadius: 8,
                        padding: 10,
                        marginBottom: 8,
                      }}
                    >
                      <div style={{ fontSize: 11.5, fontWeight: 700, color: '#7dd3fc', marginBottom: 4 }}>
                        【主观认知 A】{srcChar?.name} 对 {tgtChar?.name} 的当前看法（{currentTick?.tick_id}）
                      </div>
                      <div style={{ fontSize: 12.5, color: '#e2e8f0', lineHeight: 1.55 }}>
                        “{sourcePerception}”
                      </div>
                    </div>

                    <div
                      style={{
                        background: 'rgba(16, 185, 129, 0.08)',
                        border: '1px solid rgba(16, 185, 129, 0.28)',
                        borderRadius: 8,
                        padding: 10,
                      }}
                    >
                      <div style={{ fontSize: 11.5, fontWeight: 700, color: '#6ee7b7', marginBottom: 4 }}>
                        【主观认知 B】{tgtChar?.name} 对 {srcChar?.name} 的当前看法（{currentTick?.tick_id}）
                      </div>
                      <div style={{ fontSize: 12.5, color: '#e2e8f0', lineHeight: 1.55 }}>
                        “{targetPerception}”
                      </div>
                    </div>
                  </div>

                  <div className="card">
                    <div className="card-title">切换查看其他关系边</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 220, overflowY: 'auto' }}>
                      {world.relationships.slice(0, 50).map((r) => {
                        const s = world.characters.find((c) => c.char_id === r.source_id)?.name || r.source_id;
                        const t = world.characters.find((c) => c.char_id === r.target_id)?.name || r.target_id;
                        return (
                          <button
                            key={r.edge_id}
                            className="btn"
                            style={{
                              justifyContent: 'space-between',
                              borderColor: r.edge_id === activeEdge.edge_id ? '#a855f7' : undefined,
                            }}
                            onClick={() => onSelectEdge(r.edge_id)}
                          >
                            <span>
                              {s} ↔ {t}
                            </span>
                            <span style={{ fontSize: 11, color: '#94a3b8' }}>
                              信息差 {r.subjective_layer.asymmetry_score}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              );
            })()}
          </>
        )}

        {activeTab === 'events' && (
          <>
            <div className="card">
              <div className="card-title">
                <span>{currentTick?.label} · 态势总览</span>
                <span className="tag">{currentTick?.time_span}</span>
              </div>
              <p style={{ fontSize: 12.5, color: '#cbd5e1', lineHeight: 1.6 }}>{currentTick?.summary}</p>
            </div>

            {currentTick?.info_packets && currentTick.info_packets.length > 0 && (
              <div className="card">
                <div className="card-title">信息传递延迟队列（防上帝视角剧透）</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {currentTick.info_packets.map((pkt) => (
                    <div
                      key={pkt.packet_id}
                      style={{
                        padding: 8,
                        borderRadius: 7,
                        background: 'rgba(6, 9, 17, 0.5)',
                        fontSize: 12,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                        <span
                          className={`tag ${
                            pkt.status === 'delivered'
                              ? 'tag-emerald'
                              : pkt.status === 'concealed'
                              ? 'tag-rose'
                              : 'tag-amber'
                          }`}
                        >
                          {pkt.status === 'delivered'
                            ? '已送达刷新认知'
                            : pkt.status === 'concealed'
                            ? '秘密封锁中'
                            : `在途传播 (${pkt.delay_hours}h)`}
                        </span>
                        <span style={{ color: '#64748b', fontSize: 11 }}>路途延迟 {pkt.delay_hours}h</span>
                      </div>
                      <div style={{ color: '#e2e8f0' }}>{pkt.fact}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="card">
              <div className="card-title">
                <span>高张力轨迹交汇事件</span>
                <span className="tag tag-amber">导演捕获</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                {allEvents.map((ev, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: 10,
                      borderRadius: 8,
                      background: 'rgba(15, 23, 42, 0.72)',
                      border: '1px solid rgba(245, 158, 11, 0.25)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <strong style={{ fontSize: 12.5, color: '#fde68a' }}>{ev.title}</strong>
                      <span className="tag tag-rose">张力 {ev.drama_score}</span>
                    </div>
                    <p style={{ fontSize: 12, color: '#cbd5e1', lineHeight: 1.5, marginBottom: 8 }}>
                      {ev.description}
                    </p>
                    <button
                      className="btn btn-violet"
                      style={{ width: '100%', padding: '5px 10px', fontSize: 11.5 }}
                      onClick={() => setWriterPreviewNodeId(ev.location_id)}
                    >
                      <BookOpen size={13} />
                      生成【写小说预留口】局部世界切片包
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {writerSlice && (
              <div className="card" style={{ borderColor: 'rgba(168, 85, 247, 0.55)' }}>
                <div className="card-title">
                  <span>
                    <Sparkles size={13} color="#c084fc" style={{ verticalAlign: -2, marginRight: 4 }} />
                    写小说预留接口 · 局部地图上下文包
                  </span>
                  <button className="btn" style={{ padding: '2px 8px', fontSize: 11 }} onClick={copyWriterSlice}>
                    {copiedSlice ? <Check size={12} color="#10b981" /> : <Copy size={12} />}
                    {copiedSlice ? '已复制' : '复制 JSON'}
                  </button>
                </div>
                <div style={{ fontSize: 11.5, color: '#c4b5fd', marginBottom: 6 }}>
                  空间隔离成效：全图 {writerSlice.spatial_isolation_audit.total_world_characters} 人中仅提取在场{' '}
                  {writerSlice.spatial_isolation_audit.present_in_scene} 人（
                  {writerSlice.spatial_isolation_audit.context_compression_ratio}），后续接写作模型时直接喂此切片即可杜绝乱入与吃书。
                </div>
                <pre
                  style={{
                    background: '#060911',
                    padding: 9,
                    borderRadius: 7,
                    fontSize: 11,
                    color: '#93c5fd',
                    maxHeight: 220,
                    overflow: 'auto',
                    lineHeight: 1.45,
                  }}
                >
                  {JSON.stringify(writerSlice, null, 2)}
                </pre>
              </div>
            )}
          </>
        )}
      </div>
    </aside>
  );
};
