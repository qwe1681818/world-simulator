import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const WORLDS_DIR = path.join(ROOT_DIR, 'data', 'worlds');
const SAMPLES_DIR = path.join(ROOT_DIR, 'samples');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PORT = Number(process.env.PORT || 3456);

const DEFAULT_LLM = {
  baseUrl: process.env.LLM_BASE_URL || 'http://127.0.0.1:8088/v1',
  model: process.env.LLM_MODEL || 'gpt-4o-mini',
  apiKey: process.env.LLM_API_KEY || '',
};

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
  });
  res.end(body);
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf-8');
  return raw ? JSON.parse(raw) : {};
}

function sanitizeId(raw) {
  return String(raw || '')
    .trim()
    .replace(/[^a-zA-Z0-9_\-\u4e00-\u9fa5]/g, '_')
    .slice(0, 64);
}

function extractCleanJsonText(rawText) {
  let cleaned = String(rawText || '').replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
  const codeBlock = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (codeBlock) {
    cleaned = codeBlock[1].trim();
  }
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  }
  return cleaned;
}

async function listWorlds() {
  await fs.mkdir(WORLDS_DIR, { recursive: true });
  const files = await fs.readdir(WORLDS_DIR);
  const worlds = [];
  for (const file of files) {
    if (!file.endsWith('.json')) continue;
    try {
      const content = await fs.readFile(path.join(WORLDS_DIR, file), 'utf-8');
      const data = JSON.parse(content);
      worlds.push({
        id: data.world_id || file.replace(/\.json$/, ''),
        name: data.meta?.title || file.replace(/\.json$/, ''),
        subtitle: data.meta?.subtitle || '',
        source_type: data.meta?.source_type || 'sample',
        updated_at: data.meta?.updated_at || '',
        stats: {
          nodes: data.map_nodes?.length || 0,
          characters: data.characters?.length || 0,
          relationships: data.relationships?.length || 0,
          ticks: data.timeline?.length || 0,
        },
        builtin: file === 'sample_qixuanmen.json',
      });
    } catch {
      // skip invalid json
    }
  }
  worlds.sort((a, b) => (a.builtin === b.builtin ? a.name.localeCompare(b.name, 'zh-CN') : a.builtin ? -1 : 1));
  return worlds;
}

async function handleApi(req, res, urlObj) {
  const pathname = urlObj.pathname;

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,DELETE,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type,Authorization',
    });
    res.end();
    return;
  }

  if (pathname === '/api/health' && req.method === 'GET') {
    return sendJson(res, 200, { ok: true, service: 'world-simulator', version: '0.1.0' });
  }

  if (pathname === '/api/llm/status' && req.method === 'POST') {
    const body = await readBody(req);
    const baseUrl = String(body.baseUrl || DEFAULT_LLM.baseUrl).replace(/\/+$/, '');
    const apiKey = body.apiKey || DEFAULT_LLM.apiKey;
    const t0 = Date.now();
    try {
      const rootBase = baseUrl.replace(/\/v1$/, '');
      let ok = false;
      let detail = '';
      try {
        const hRes = await fetch(`${rootBase}/health`, { signal: AbortSignal.timeout(2500) });
        if (hRes.ok) {
          const hj = await hRes.json();
          ok = hj.status === 'ok' || Boolean(hj);
          detail = `local-llm (${hj.status || 'ok'})`;
        }
      } catch {
        // fallback to /models
      }
      if (!ok) {
        const headers = {};
        if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
        const mRes = await fetch(`${baseUrl}/models`, { headers, signal: AbortSignal.timeout(3500) });
        ok = mRes.ok;
        detail = ok ? 'OpenAI 兼容服务在线' : `HTTP ${mRes.status}`;
      }
      return sendJson(res, 200, { online: ok, latencyMs: Date.now() - t0, detail });
    } catch (err) {
      return sendJson(res, 200, {
        online: false,
        latencyMs: Date.now() - t0,
        detail: err instanceof Error ? err.message : String(err),
      });
    }
  }

  if (pathname === '/api/worlds' && req.method === 'GET') {
    const worlds = await listWorlds();
    return sendJson(res, 200, { worlds });
  }

  if (pathname.startsWith('/api/worlds/') && req.method === 'GET') {
    const id = sanitizeId(decodeURIComponent(pathname.slice('/api/worlds/'.length)));
    const filePath = path.join(WORLDS_DIR, `${id}.json`);
    try {
      const content = await fs.readFile(filePath, 'utf-8');
      return sendJson(res, 200, JSON.parse(content));
    } catch {
      return sendJson(res, 404, { error: `未找到世界存档：${id}` });
    }
  }

  if (pathname === '/api/worlds' && req.method === 'POST') {
    const payload = await readBody(req);
    const worldId = sanitizeId(payload.world_id || `world_${Date.now()}`);
    payload.world_id = worldId;
    payload.meta = {
      ...(payload.meta || {}),
      updated_at: new Date().toISOString(),
    };
    await fs.mkdir(WORLDS_DIR, { recursive: true });
    await fs.writeFile(path.join(WORLDS_DIR, `${worldId}.json`), JSON.stringify(payload, null, 2), 'utf-8');
    return sendJson(res, 200, { ok: true, world_id: worldId });
  }

  if (pathname.startsWith('/api/worlds/') && req.method === 'DELETE') {
    const id = sanitizeId(decodeURIComponent(pathname.slice('/api/worlds/'.length)));
    if (id === 'sample_qixuanmen') {
      return sendJson(res, 400, { error: '内置标杆样本不可删除' });
    }
    const filePath = path.join(WORLDS_DIR, `${id}.json`);
    try {
      await fs.unlink(filePath);
      return sendJson(res, 200, { ok: true });
    } catch {
      return sendJson(res, 404, { error: `未找到世界存档：${id}` });
    }
  }

  if (pathname === '/api/llm/structured' && req.method === 'POST') {
    try {
      const {
        baseUrl = DEFAULT_LLM.baseUrl,
        apiKey = DEFAULT_LLM.apiKey,
        model = DEFAULT_LLM.model,
        systemPrompt,
        userPrompt,
        schemaName = 'structured_output',
        jsonSchema = null,
        temperature = 0.25,
        maxTokens = 3200,
        enableThinking = false,
      } = await readBody(req);

      if (!userPrompt) {
        return sendJson(res, 400, { error: '缺少 userPrompt' });
      }

      const endpoint = `${String(baseUrl).replace(/\/+$/, '')}/chat/completions`;
      const headers = { 'Content-Type': 'application/json' };
      if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

      const isLocalLlama = endpoint.includes('127.0.0.1:8088') || endpoint.includes('localhost:8088');
      const reqPayload = {
        model,
        temperature,
        max_tokens: maxTokens,
        messages: [
          { role: 'system', content: systemPrompt || '请严格输出合法的 JSON 对象。' },
          { role: 'user', content: userPrompt },
        ],
      };

      if (isLocalLlama) {
        reqPayload.chat_template_kwargs = { enable_thinking: Boolean(enableThinking) };
      }
      if (jsonSchema && isLocalLlama) {
        reqPayload.response_format = {
          type: 'json_schema',
          json_schema: {
            name: schemaName,
            strict: true,
            schema: jsonSchema,
          },
        };
      } else {
        reqPayload.response_format = { type: 'json_object' };
      }

      const t0 = Date.now();
      const upstream = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify(reqPayload),
      });

      const rawResp = await upstream.text();
      if (!upstream.ok) {
        return sendJson(res, upstream.status, {
          error: `模型接口返回错误 (${upstream.status})`,
          detail: rawResp.slice(0, 800),
        });
      }

      const parsedResp = JSON.parse(rawResp);
      const rawContent = parsedResp.choices?.[0]?.message?.content || '{}';
      const cleaned = extractCleanJsonText(rawContent);
      const data = JSON.parse(cleaned);
      return sendJson(res, 200, {
        data,
        elapsedMs: Date.now() - t0,
        timings: parsedResp.timings || null,
        usage: parsedResp.usage || null,
      });
    } catch (err) {
      return sendJson(res, 502, {
        error: `结构化推理失败：${err instanceof Error ? err.message : String(err)}`,
      });
    }
  }

  if (pathname === '/api/samples/text' && req.method === 'GET') {
    const name = sanitizeId(urlObj.searchParams.get('name') || 'sample');
    const target = path.join(SAMPLES_DIR, `${name}.txt`);
    try {
      const text = await fs.readFile(target, 'utf-8');
      return sendJson(res, 200, { name, text });
    } catch {
      return sendJson(res, 404, { error: '未找到样本文本（可在 samples/ 目录自行放置 .txt 小说片段）' });
    }
  }

  return sendJson(res, 404, { error: 'Unknown API endpoint' });
}

async function serveStatic(res, urlObj) {
  let reqPath = decodeURIComponent(urlObj.pathname);
  if (reqPath === '/') reqPath = '/index.html';
  const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
  let fullPath = path.join(DIST_DIR, safePath);

  try {
    const stat = await fs.stat(fullPath);
    if (stat.isDirectory()) {
      fullPath = path.join(fullPath, 'index.html');
    }
  } catch {
    fullPath = path.join(DIST_DIR, 'index.html');
  }

  try {
    const data = await fs.readFile(fullPath);
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('前端尚未构建，请先运行 npm run build。');
  }
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url || '/', `http://localhost:${PORT}`);
  if (urlObj.pathname.startsWith('/api/')) {
    await handleApi(req, res, urlObj);
  } else {
    await serveStatic(res, urlObj);
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`\n================================================`);
  console.log(`  世界模拟器后端服务已启动`);
  console.log(`  本地访问地址: http://localhost:${PORT}`);
  console.log(`  模型接口配置: ${DEFAULT_LLM.baseUrl} (${DEFAULT_LLM.model})`);
  console.log(`================================================\n`);
});
