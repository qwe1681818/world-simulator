import type { NovelGeography } from '../types/world';
import { genreOptions, ruleLabels } from '../engine/novelGeography';

export function GeographyPanel({ geography, issues, change }: {
  geography: NovelGeography; issues: string[]; change: (value: NovelGeography) => void;
}) {
  const warnings = [...geography.warnings, ...issues];
  return <details className="novel-geography">
    <summary>世界地理 · {geography.genres.join(' / ') || '题材待定'} · {geography.clues.length} 条线索</summary>
    <div className="geography-content">
      <p>原文范围 · {geography.scope || "区域"}　已读取 {geography.chunks} 个文本段</p>
      <p>题材判定</p>
      {genreOptions.map(tag=><label key={tag}><input type="checkbox" checked={geography.genres.includes(tag)}
        onChange={e=>change({...geography,genres:e.target.checked?[...geography.genres,tag]:geography.genres.filter(t=>t!==tag)})}/>{tag} </label>)}
      {!!geography.genreEvidence?.length && <details><summary>题材依据</summary>{geography.genreEvidence.map((e,i)=><p key={i}>{e.tag} · {e.chapter}「{e.quote}」</p>)}</details>}
      <p>地形种子 {geography.seed}　<button className="btn" onClick={()=>change({...geography,seed:crypto.getRandomValues(new Uint32Array(1))[0]})}>重生成地形</button></p>
      <small>地点方位随原文固定，山形和海岸由种子补全。修改后可使用顶部保存按钮。</small>
      <p>{warnings.length ? '需要复核' : (geography.clues.some(c=>['north','south','east','west','outlet'].includes(c.kind)) ? '方位与出海路线检查通过' : '原文未指定方位或出海路线')}</p>
      {warnings.map((msg,i)=><div key={i}>{msg}</div>)}
      {geography.clues.map((c,i)=><details key={i}><summary>{c.place} · {ruleLabels[c.kind]} {c.target}</summary>
        <small>{c.chapter} · 第 {c.offset+1} 字</small><p>{c.quote}</p></details>)}
    </div>
  </details>;
}

