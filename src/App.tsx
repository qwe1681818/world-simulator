import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Network,
  Pause,
  Play,
} from 'lucide-react';
import type { RelationFilterMode, WorldModel, WorldSummary } from './types/world';
import { resolveWorldAtTick } from './engine/spatialEngine';
import { generateEightDomainsWorld } from './engine/eightDomainsGenerator';
import { WorldCanvas } from './components/WorldCanvas';
import { InspectorPanel } from './components/InspectorPanel';

export const App: React.FC = () => {
  const [worldsList, setWorldsList] = useState<WorldSummary[]>([]);
  const [world, setWorld] = useState<WorldModel | null>(null);
  const [tickIndex, setTickIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const [protagonistId, setProtagonistId] = useState<string>('CHAR_PROT');
  const [selectedCharId, setSelectedCharId] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);

  const [relationMode, setRelationMode] = useState<RelationFilterMode>('selected_ego');
  const [reachabilityHorizonHours, setReachabilityHorizonHours] = useState<number>(84);
  const [showSkeletons, setShowSkeletons] = useState<boolean>(true);
  const [showIsolationZone, setShowIsolationZone] = useState<boolean>(true);

  const applyLoadedWorld = useCallback((loaded: WorldModel) => {
    setWorld(loaded);
    setTickIndex(0);
    setIsPlaying(false);
    const lead = loaded.characters.find(character => character.role_tier === 'protagonist');
    if (lead) {
      setProtagonistId(lead.char_id);
      setSelectedCharId(lead.char_id);
    }
  }, []);

  useEffect(() => {
    const demo = generateEightDomainsWorld({ subNodesPerProvince:20, characterCount:220, seed:20261127 });
    applyLoadedWorld(demo);
  }, [applyLoadedWorld]);

  const loadWorldById = (_id: string) => {};
  useEffect(() => {
    if (!isPlaying || !world) return;
    const timer = setInterval(() => {
      setTickIndex((prev) => {
        if (prev + 1 >= world.timeline.length) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1850);
    return () => clearInterval(timer);
  }, [isPlaying, world]);

  const resolved = useMemo(() => {
    if (!world) return null;
    return resolveWorldAtTick(world, tickIndex, protagonistId, reachabilityHorizonHours);
  }, [world, tickIndex, protagonistId, reachabilityHorizonHours]);

  const exportWorldJson = () => {
    if (!world) return;
    const blob = new Blob([JSON.stringify(world, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${world.world_id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAutoSnapWorld = useCallback((snapped: WorldModel) => setWorld(snapped), []);

  if (!world || !resolved) {
    return (
      <div
        style={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#94a3b8',
        }}
      >
        正在构建八大超级域六十州星球沙盘...
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-group">
          <div className="brand-badge">
            <Network size={18} />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: 0.3 }}>
              世界模拟器
            </div>
            <div style={{ fontSize: 11, color: '#64748b' }}>
              八大超级域 × 后缀规则地图 × 随身双层关系网
            </div>
          </div>

          <select
            className="world-selector"
            value={world.world_id}
            onChange={(e) => loadWorldById(e.target.value)}
          >
            {worldsList.map((w) => (
              <option key={w.id} value={w.id}>
                {w.builtin ? '★ ' : ''}
                {w.name} ({w.stats.nodes}点/{w.stats.characters}人)
              </option>
            ))}
            {!worldsList.some((w) => w.id === world.world_id) && (
              <option value={world.world_id}>{world.meta.title}</option>
            )}
          </select>

          <div className="stat-pills">
            {world.super_domains && (
              <span className="stat-pill">{world.super_domains.length}超级域</span>
            )}
            <span className="stat-pill">总地标 {world.map_nodes.length}</span>
            <span className="stat-pill">角色 {world.characters.length}</span>
            <span className="stat-pill">关系线 {world.relationships.length}</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <a className="btn" href="/">返回个人项目站</a>
          <button className="btn" onClick={exportWorldJson} title="导出当前世界模型 JSON">
            <Download size={14} />
          </button>
        </div>
      </header>

      <div className="workspace-body">
        <WorldCanvas
          world={world}
          tickIndex={tickIndex}
          protagonistId={protagonistId}
          selectedCharId={selectedCharId}
          selectedNodeId={selectedNodeId}
          selectedEdgeId={selectedEdgeId}
          charStates={resolved.charStates}
          hoursFromProtagonist={resolved.hoursFromProtagonist}
          reachabilityHorizonHours={reachabilityHorizonHours}
          onChangeHorizon={setReachabilityHorizonHours}
          relationMode={relationMode}
          onChangeRelationMode={setRelationMode}
          showSkeletons={showSkeletons}
          onToggleSkeletons={() => setShowSkeletons((v) => !v)}
          showIsolationZone={showIsolationZone}
          onToggleIsolationZone={() => setShowIsolationZone((v) => !v)}
          onSelectChar={(id) => {
            setSelectedCharId(id);
            setSelectedNodeId(null);
          }}
          onSelectNode={(nid) => setSelectedNodeId(nid)}
          onSelectEdge={(eid) => setSelectedEdgeId(eid)}

          onAutoSnapWorld={handleAutoSnapWorld}
          onChangeGeography={geography => setWorld(current => current ? { ...current, geography } : current)}
        />

        <InspectorPanel
          world={world}
          tickIndex={tickIndex}
          protagonistId={protagonistId}
          onSetProtagonist={(cid) => setProtagonistId(cid)}
          selectedCharId={selectedCharId}
          selectedNodeId={selectedNodeId}
          selectedEdgeId={selectedEdgeId}
          onSelectChar={(cid) => setSelectedCharId(cid)}
          onSelectEdge={(eid) => setSelectedEdgeId(eid)}
          charStates={resolved.charStates}
          nodeOccupants={resolved.nodeOccupants}
          reachabilityHorizonHours={reachabilityHorizonHours}
          autoCollisions={resolved.autoCollisions}
        />
      </div>

      <footer className="timeline-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            className="btn"
            style={{ padding: '7px 9px' }}
            disabled={tickIndex <= 0}
            onClick={() => {
              setIsPlaying(false);
              setTickIndex((i) => Math.max(0, i - 1));
            }}
          >
            <ChevronLeft size={15} />
          </button>

          <button
            className="btn btn-primary"
            style={{ padding: '7px 14px' }}
            onClick={() => {
              if (!isPlaying && tickIndex >= world.timeline.length - 1) {
                setTickIndex(0);
              }
              setIsPlaying((p) => !p);
            }}
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            {isPlaying ? '暂停演化' : '播放轨迹'}
          </button>

          <button
            className="btn"
            style={{ padding: '7px 9px' }}
            disabled={tickIndex >= world.timeline.length - 1}
            onClick={() => {
              setIsPlaying(false);
              setTickIndex((i) => Math.min(world.timeline.length - 1, i + 1));
            }}
          >
            <ChevronRight size={15} />
          </button>
        </div>

        <div className="tick-Step-pills">
          {world.timeline.map((t, idx) => (
            <button
              key={t.tick_id}
              className={`tick-pill ${idx === tickIndex ? 'active' : ''}`}
              onClick={() => {
                setIsPlaying(false);
                setTickIndex(idx);
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

</footer>


    </div>
  );
};

export default App;
