import React, { useRef, useState } from 'react';
import { Cpu, Dices, FileText, Globe2, Loader2, Upload, X } from 'lucide-react';
import type { LlmConfig, WorldModel } from '../types/world';
import { extractWorldWithLLM, type ExtractionProgress } from '../engine/extractor';
import { EIGHT_SUPER_DOMAINS, generateEightDomainsWorld } from '../engine/eightDomainsGenerator';

interface ModalProps {
  initialTab: 'import' | 'generate' | 'llm';
  llmConfig: LlmConfig;
  llmOnline: boolean;
  llmStatusDetail: string;
  onSaveLlmConfig: (cfg: LlmConfig) => void;
  onTestLlm: (cfg: LlmConfig) => void;
  onWorldCreated: (world: WorldModel, autoSave: boolean) => void;
  onClose: () => void;
}

const SAMPLE_SETTING_DOC = `# 《烬海长生录》世界观与人物设定集

## 一、地理疆域设定
1. 【灰石矿镇】（青冥州边陲，Tier 1）：苦寒矿镇，凡人矿工聚居，离落云宗外门需跋涉 18 小时山路。
2. 【落云宗·外门药坪】（青冥州，Tier 1）：正道宗门外围据点，距内门大殿 4 小时车程，距黑鸦林 6 小时。
3. 【黑鸦密林】（青冥州，Tier 2）：妖兽与劫修出没的险地，连通外门药坪（6h）与白帝境（36h），深处藏有古修洞府遗迹。
4. 【落云宗·紫霄内殿】（青冥州，Tier 2）：宗门掌教与长老清修之地，戒备森严。
5. 【白帝城】（太华州腹地，Tier 3）：繁华修仙世家重镇，距黑鸦林 36 小时、距黄泉境 96 小时。
6. 【黄泉境海眼】（裂渊域禁区，Tier 5）：高阶老怪镇守的禁区，凡人与低阶修士物理隔绝无法靠近。

## 二、核心角色与双层关系网
1. 【陆沉】（主角，灰石矿镇少年 -> 落云宗药童）：身怀残破镇魂碑，表面木讷顺从，实则心思极慎。
2. 【鹤云真人】（落云宗外门执事，反派）：表面慈祥提携陆沉入药坪，实则暗中用饲灵丹把陆沉养成换血鼎炉（陆沉起初感恩戴德，三年后察觉药渣剧毒反生杀心）。
3. 【秦霜】（落云宗内门剑修，盟友）：为查兄长失踪真相，暗中与陆沉以剑诀交换解毒灵草，结为生死同盟。
4. 【沈万钧】（白帝城沈家少主，远景骨架）：盘踞白帝城操控灵石商路，暂未察觉边陲矿镇异动。`;

export const ImportAndGenerateModal: React.FC<ModalProps> = ({
  initialTab,
  llmConfig,
  llmOnline,
  llmStatusDetail,
  onSaveLlmConfig,
  onTestLlm,
  onWorldCreated,
  onClose,
}) => {
  const [tab, setTab] = useState<'import' | 'generate' | 'llm'>(initialTab);

  // Import state
  const [docType, setDocType] = useState<'setting' | 'novel'>('setting');
  const [customTitle, setCustomTitle] = useState('');
  const [rawText, setRawText] = useState(SAMPLE_SETTING_DOC);
  const [extracting, setExtracting] = useState(false);
  const [progress, setProgress] = useState<ExtractionProgress | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 8 Super-Domains Planetary Generator state
  const [subPerProv, setSubPerProv] = useState<number>(22); // 22 * 60 = 1,320 villages & monster lairs!
  const [charCount, setCharCount] = useState<number>(220);
  const [protName, setProtName] = useState('');

  // LLM config state
  const [draftLlm, setDraftLlm] = useState<LlmConfig>(llmConfig);

  const loadBuiltinSampleText = async (name: 'xiyouji' | 'sanguo') => {
    setErrorMsg('');
    try {
      const res = await fetch(`/api/samples/text?name=${name}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || '读取失败');
      setDocType('novel');
      setCustomTitle(name === 'xiyouji' ? '西游记 · 自动抽取沙盘' : '三国演义 · 自动抽取沙盘');
      setRawText(json.text);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err));
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');
    const content = await file.text();
    if (file.name.endsWith('.json')) {
      try {
        const parsed = JSON.parse(content) as WorldModel;
        if (parsed.map_nodes && parsed.characters) {
          onWorldCreated(parsed, true);
          onClose();
          return;
        }
      } catch {
        setErrorMsg('JSON 格式不符合世界模型结构');
        return;
      }
    }
    setCustomTitle(file.name.replace(/\.(txt|md|markdown)$/i, ''));
    setRawText(content);
  };

  const runExtraction = async (geographyOnly: boolean) => {
    if (!rawText.trim()) {
      setErrorMsg('请先粘贴或上传小说正文 / 设定集内容');
      return;
    }
    setExtracting(true);
    setErrorMsg('');
    try {
      const world = await extractWorldWithLLM(rawText, docType, customTitle, llmConfig, (p) =>
        setProgress(p), geographyOnly
      );
      onWorldCreated(world, true);
      onClose();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err));
    } finally {
      setExtracting(false);
    }
  };

  const runEightDomainsGenerate = () => {
    const world = generateEightDomainsWorld({
      subNodesPerProvince: subPerProv,
      characterCount: charCount,
      protagonistName: protName,
      seed: Date.now(),
    });
    world.world_id = `eight_domains_${Date.now().toString().slice(-5)}`;
    onWorldCreated(world, true);
    onClose();
  };

  const applyPreset = (preset: LlmConfig['preset']) => {
    if (preset === 'qwen_27b_local') {
      setDraftLlm({
        preset,
        baseUrl: 'http://127.0.0.1:8088/v1',
        apiKey: '',
        model: 'qwen3.8-queen-27b',
      });
    } else if (preset === 'deepseek_api') {
      setDraftLlm({
        preset,
        baseUrl: 'https://api.deepseek.com/v1',
        apiKey: draftLlm.apiKey,
        model: 'deepseek-flash',
      });
    } else {
      setDraftLlm({ ...draftLlm, preset });
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            padding: '14px 18px',
            borderBottom: '1px solid rgba(148, 163, 184, 0.18)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              className={`btn ${tab === 'generate' ? 'btn-primary' : ''}`}
              onClick={() => setTab('generate')}
            >
              <Globe2 size={14} />
              八大超级域 · 后缀规则地图生成器
            </button>
            <button
              className={`btn ${tab === 'import' ? 'btn-primary' : ''}`}
              onClick={() => setTab('import')}
            >
              <FileText size={14} />
              导入小说 / 设定集自动匹配
            </button>
            <button
              className={`btn ${tab === 'llm' ? 'btn-primary' : ''}`}
              onClick={() => setTab('llm')}
            >
              <Cpu size={14} />
              模型引擎设置
            </button>
          </div>
          <button className="btn" style={{ padding: 6 }} onClick={onClose}>
            <X size={15} />
          </button>
        </div>

        <div style={{ padding: 18, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {tab === 'generate' && (
            <>
              <div
                style={{
                  background: 'rgba(14, 165, 233, 0.08)',
                  border: '1px solid rgba(56, 189, 248, 0.30)',
                  borderRadius: 9,
                  padding: 12,
                  fontSize: 12.5,
                  color: '#cbd5e1',
                  lineHeight: 1.6,
                }}
              >
                <strong>超巨型星球架构（域 &gt; 州/国/境 &gt; 后缀规则自动刷点）</strong>：
                <br />• <strong>人类繁华大域（33版图）</strong>：天衍域(15)、沧溟域(10)、百瘴域(8)
                <br />• <strong>异族险恶绝域（27版图）</strong>：剑冢域(7)、大梵域(6)、陨星域(5)、玄冰域(5)、裂渊域(4)
                <br />• <strong>后缀绑定生成铁律</strong>：读取到<strong>「州 / 国」</strong>自动刷出二三十个五里沟、七里村、青牛镇、乱葬岗等烟火凡人聚落；读取到<strong>「境」</strong>（如黄泉境、碎星境、雪妖境）凡人村落归零，自动刷出大量<strong>高阶妖兽巢穴与上古秘境入口</strong>！
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                {EIGHT_SUPER_DOMAINS.map((d) => (
                  <div
                    key={d.domain_id}
                    style={{
                      padding: '8px 10px',
                      borderRadius: 8,
                      background: 'rgba(15, 23, 42, 0.72)',
                      border: `1px solid ${
                        d.category === 'human_prosperous'
                          ? 'rgba(56,189,248,0.28)'
                          : 'rgba(244,63,94,0.28)'
                      }`,
                      fontSize: 11.5,
                    }}
                  >
                    <div style={{ fontWeight: 700, color: d.category === 'human_prosperous' ? '#7dd3fc' : '#fda4af' }}>
                      {d.name} ({d.provinces.length}版图)
                    </div>
                    <div style={{ color: '#94a3b8', fontSize: 10.5, marginTop: 2 }}>
                      {d.dominant_factions.slice(0, 2).join(' · ')}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 6 }}>
                    每个州/国/境自动刷出的基层点数量（共 60 个版图）：
                  </label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {[0, 12, 22, 30].map((n) => (
                      <button
                        key={n}
                        className={`btn ${subPerProv === n ? 'btn-primary' : ''}`}
                        style={{ flex: 1 }}
                        onClick={() => setSubPerProv(n)}
                      >
                        {n === 0 ? '0 (仅域+60州)' : `${n}个/州 (${60 * n}点)`}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 6 }}>
                    随机投放主角 + 各域重要角色与次角总数：
                  </label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {[120, 220, 450, 750].map((c) => (
                      <button
                        key={c}
                        className={`btn ${charCount === c ? 'btn-primary' : ''}`}
                        style={{ flex: 1 }}
                        onClick={() => setCharCount(c)}
                      >
                        {c}人
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 5 }}>
                  主角姓名（留空自动随机生成，默认出身天衍域·镜州底层村落）：
                </label>
                <input
                  className="input-field"
                  placeholder="留空随机生成姓名..."
                  value={protName}
                  onChange={(e) => setProtName(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 4 }}>
                <button className="btn" onClick={onClose}>
                  取消
                </button>
                <button className="btn btn-primary" onClick={runEightDomainsGenerate}>
                  <Dices size={15} />
                  按八域规则重新生成星球与随机群像
                </button>
              </div>
            </>
          )}

          {tab === 'import' && (
            <>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{ fontSize: 12.5, color: '#94a3b8' }}>文本类型：</span>
                  <button
                    className={`btn ${docType === 'setting' ? 'btn-emerald' : ''}`}
                    onClick={() => setDocType('setting')}
                  >
                    原创设定集 / 大纲
                  </button>
                  <button
                    className={`btn ${docType === 'novel' ? 'btn-emerald' : ''}`}
                    onClick={() => setDocType('novel')}
                  >
                    小说章节正文
                  </button>
                </div>

                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <button
                    className="btn"
                    onClick={() => {
                      setDocType('setting');
                      setCustomTitle('烬海长生录');
                      setRawText(SAMPLE_SETTING_DOC);
                    }}
                  >
                    填入修仙设定集模板
                  </button>
                  <button className="btn" onClick={() => loadBuiltinSampleText('xiyouji')}>
                    填入《西游记-样本》
                  </button>
                  <button className="btn" onClick={() => loadBuiltinSampleText('sanguo')}>
                    填入《三国演义-样本》
                  </button>
                  <button className="btn" onClick={() => fileInputRef.current?.click()}>
                    <Upload size={13} />
                    上传 .txt / .md / .json
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".txt,.md,.markdown,.json"
                    style={{ display: 'none' }}
                    onChange={handleFileUpload}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 5 }}>
                  世界存档标题（可选）
                </label>
                <input
                  className="input-field"
                  placeholder="例如：我的新书世界v1"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                />
              </div>

              <div>
                <textarea
                  className="textarea-field"
                  rows={10}
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                />
              </div>

              {progress && extracting && (
                <div
                  style={{
                    background: 'rgba(14, 165, 233, 0.1)',
                    border: '1px solid rgba(56, 189, 248, 0.4)',
                    borderRadius: 9,
                    padding: 12,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, color: '#7dd3fc' }}>
                    <Loader2 size={15} />
                    {progress.stageTitle}
                  </div>
                  <div style={{ fontSize: 12, color: '#cbd5e1', marginTop: 4 }}>{progress.detail}</div>
                </div>
              )}

              {errorMsg && (
                <div
                  style={{
                    background: 'rgba(244, 63, 94, 0.12)',
                    border: '1px solid rgba(244, 63, 94, 0.4)',
                    padding: 10,
                    borderRadius: 8,
                    color: '#fda4af',
                    fontSize: 12.5,
                  }}
                >
                  {errorMsg}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button className="btn" onClick={onClose} disabled={extracting}>
                  取消
                </button>
                <button className="btn" onClick={() => runExtraction(false)} disabled={extracting}>地理与人物推演</button>
                <button className="btn btn-primary" onClick={() => runExtraction(true)} disabled={extracting}>
                  {extracting ? '正在构建...' : '生成小说地理'}
                </button>
              </div>
            </>
          )}

          {tab === 'llm' && (
            <>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  className={`btn ${draftLlm.preset === 'qwen_27b_local' ? 'btn-emerald' : ''}`}
                  onClick={() => applyPreset('qwen_27b_local')}
                >
                  本地千问 Qwen3.8-Queen-27B (:8088)
                </button>
                <button
                  className={`btn ${draftLlm.preset === 'deepseek_api' ? 'btn-emerald' : ''}`}
                  onClick={() => applyPreset('deepseek_api')}
                >
                  DeepSeek 官方 API
                </button>
                <button
                  className={`btn ${draftLlm.preset === 'custom_openai' ? 'btn-emerald' : ''}`}
                  onClick={() => applyPreset('custom_openai')}
                >
                  自定义 OpenAI 兼容端点
                </button>
              </div>

              <div>
                <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 5 }}>
                  API Base URL
                </label>
                <input
                  className="input-field"
                  value={draftLlm.baseUrl}
                  onChange={(e) => setDraftLlm({ ...draftLlm, baseUrl: e.target.value })}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 5 }}>
                    模型名称
                  </label>
                  <input
                    className="input-field"
                    value={draftLlm.model}
                    onChange={(e) => setDraftLlm({ ...draftLlm, model: e.target.value })}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 5 }}>
                    API Key
                  </label>
                  <input
                    type="password"
                    className="input-field"
                    value={draftLlm.apiKey}
                    onChange={(e) => setDraftLlm({ ...draftLlm, apiKey: e.target.value })}
                  />
                </div>
              </div>

              <div
                style={{
                  padding: '9px 12px',
                  borderRadius: 8,
                  background: 'rgba(15, 23, 42, 0.7)',
                  fontSize: 12,
                  color: llmOnline ? '#34d399' : '#fca5a5',
                }}
              >
                当前连接检测：{llmOnline ? '● 在线可用' : '○ 未连通'} — {llmStatusDetail}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button className="btn" onClick={() => onTestLlm(draftLlm)}>
                  测试连通性
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    onSaveLlmConfig(draftLlm);
                    onTestLlm(draftLlm);
                    onClose();
                  }}
                >
                  保存配置
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
