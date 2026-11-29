import assert from 'node:assert/strict';
import test from 'node:test';
import { chapterChunks, classifyChapter, explicitClues, placeNovelNodes, verifiedClue } from './novelGeography.ts';
import { buildNovelTerrain } from './novelTerrain.ts';

test('long manuscripts preserve later chapter offsets', () => {
  const text='第一章 开篇\n'+'夜色渐深。'.repeat(1900)+'\n第二章 行旅\n青牛镇位于五里沟北面。';
  const parts=[...chapterChunks(text)];
  assert.equal(parts.map(p=>p.body).join(''),text);
  const [clue]=explicitClues(parts.at(-1));
  assert.equal(clue.kind,'north');
  assert.equal(text.slice(clue.offset,clue.offset+clue.quote.length),clue.quote);
  assert.equal(verifiedClue({...clue,kind:'south'},parts.at(-1)),undefined);
});

test('explicit directions, outlet and fixed towns survive rerolls', () => {
  const part={body:'五里沟属于镜州。青牛镇位于五里沟北面。白石峰是镜州西部的高山。',start:0,chapter:'镜州'};
  const geo={seed:0,genres:['修仙'],clues:[...explicitClues(part),{kind:'outlet',place:'青牛镇',target:'',quote:'青牛镇可顺江出海',chapter:'镜州',offset:0}],warnings:[],chunks:1};
  const nodes=placeNovelNodes([],geo);
  const town=nodes.find(n=>n.name==='青牛镇');
  assert.ok(town.y<nodes.find(n=>n.name==='五里沟').y);
  assert.ok(nodes.find(n=>n.name==='白石峰').x<nodes.find(n=>n.name==='镜州').x);
  const make=seed=>buildNovelTerrain({...geo,seed},nodes,512,256);
  const first=make(1);
  assert.deepEqual(first.height,make(1).height);
  for(const seed of [2,3,19]){
    const terrain=make(seed);
    assert.deepEqual(terrain.issues,[]);
    assert.ok(terrain.channels.includes(1));
    assert.notDeepEqual(terrain.height,first.height);
  }
  geo.clues.push({...geo.clues.find(c=>c.kind==='north'),kind:'south'});
  placeNovelNodes([],geo);
  assert.ok(geo.warnings.some(issue=>issue.includes('循环')));
});

test('genre evidence supports mixed settings',()=>{
  assert.deepEqual([...classifyChapter('义体维修店就在地铁口。',[]).keys()].sort(),['赛博','都市'].sort());
  assert.deepEqual([...classifyChapter('五里沟属于镜州。御剑飞行。',[{tag:'历史',quote:'五里沟属于镜州。'}]).keys()],['修仙']);
});

test('geophysical clues synthesize islands, lakes, canyons and natural coastlines without NaN', () => {
  const part = {
    body: '海中有一座名山，唤为花果山。云梦泽是楚州南部的大泽。黑风涧是楚州北部的大峡谷。流沙海是西域的沙漠。',
    start: 0,
    chapter: '第一章 山海志',
  };
  const clues = explicitClues(part);
  assert.ok(clues.some((c) => c.kind === 'island' && c.place === '花果山'));
  assert.ok(clues.some((c) => c.kind === 'lake' && c.place === '云梦泽'));
  assert.ok(clues.some((c) => c.kind === 'canyon' && c.place === '黑风涧'));
  assert.ok(clues.some((c) => c.kind === 'desert' && c.place === '流沙海'));

  const geo = { seed: 20261128, genres: ['修仙'], clues, warnings: [], chunks: 1, scope: '区域' };
  const nodes = placeNovelNodes([], geo);
  const terrain = buildNovelTerrain(geo, nodes, 512, 256);
  assert.equal(terrain.issues.length, 0);
  assert.ok(terrain.height.every((v) => Number.isFinite(v)));
  assert.ok(terrain.pixels.some((v) => v > 0));
});
