// AI yordamchi serverini tekshiradi: haqiqiy SDK, lekin Anthropic, Google va Redis o'rnida soxta serverlar. Pul sarflanmaydi.
// Ishga tushirish: npm run test:ai
import http from 'node:http';
import assert from 'node:assert/strict';
import fs from 'node:fs';

let mode = 'ok';
let last = null;
let reply = null;   // Word ustozi sinovida javob matni
const listen = fn => new Promise(done => { const s = http.createServer(fn).listen(0, '127.0.0.1', () => done([s, `http://127.0.0.1:${s.address().port}`])); });
const read = async req => JSON.parse(Buffer.concat(await req.toArray()).toString());

const [api, apiUrl] = await listen(async (req, res) => {
  last = { body: await read(req), headers: req.headers };
  if (mode === '401' || mode === '429') { res.writeHead(+mode, { 'content-type': 'application/json', 'x-should-retry': 'false' }); return res.end(JSON.stringify({ type: 'error', error: { type: 'x', message: 'x' } })); }
  res.writeHead(200, { 'content-type': 'text/event-stream' });
  const ev = o => res.write(`event: ${o.type}\ndata: ${JSON.stringify(o)}\n\n`);
  ev({ type: 'message_start', message: { id: 'msg_1', type: 'message', role: 'assistant', model: last.body.model, content: [], stop_reason: null, stop_sequence: null, usage: { input_tokens: 1000, output_tokens: 1 } } });
  ev({ type: 'content_block_start', index: 0, content_block: { type: 'thinking', thinking: '', signature: '' } });
  ev({ type: 'content_block_stop', index: 0 });
  ev({ type: 'content_block_start', index: 1, content_block: { type: 'text', text: '' } });
  for (const text of reply != null ? [reply.slice(0, 9), reply.slice(9)] : ["O'zgaruvchi ", 'aniqlanmagan.']) ev({ type: 'content_block_delta', index: 1, delta: { type: 'text_delta', text } });
  if (mode === 'drop') return res.destroy();
  ev({ type: 'content_block_stop', index: 1 });
  ev({ type: 'message_delta', delta: { stop_reason: { ok: 'end_turn', refusal: 'refusal', cut: 'max_tokens' }[mode], stop_sequence: null }, usage: { input_tokens: 1000, output_tokens: 500 } });
  ev({ type: 'message_stop' });
  res.end();
});

const [goog, googUrl] = await listen(async (req, res) => {
  last = { body: await read(req), headers: req.headers, url: req.url };
  if (mode === 'busyMain' && req.url.includes('3.5')) { res.writeHead(503); return res.end('{}'); }
  if (mode === 'hangMain' && req.url.includes('3.5')) return;
  if (mode === '503') { res.writeHead(503); return res.end('{}'); }
  if (mode === '401' || mode === '429' || mode === 'day') { res.writeHead(mode === 'day' ? 429 : +mode); return res.end(mode === 'day' ? '{"quotaId":"GenerateRequestsPerDayPerProject"}' : '{}'); }
  res.writeHead(200, { 'content-type': 'text/event-stream' });
  const usageMetadata = { promptTokenCount: 1000, candidatesTokenCount: 300, thoughtsTokenCount: 200 };
  if (mode === 'blocked') return res.end(`data: ${JSON.stringify({ promptFeedback: { blockReason: 'SAFETY' }, usageMetadata })}\r\n\r\n`);
  const raw = Buffer.from([{ candidates: [{ content: { parts: [{ text: 'fikr', thought: true }, { text: reply != null ? reply.slice(0, 9) : "O‘zgaruvchi " }] } }] }, { candidates: [{ content: { parts: [{ text: reply != null ? reply.slice(9) : 'aniqlanmagan.' }] } }] }].map(o => `data: ${JSON.stringify(o)}\r\n\r\n`).join(''));
  // Bo'laklar harf o'rtasidan ham uzilishi mumkin
  for (let i = 0; i < raw.length; i += 7) { res.write(raw.subarray(i, i + 7)); await new Promise(r => setImmediate(r)); }
  if (mode === 'drop') return res.destroy();
  if (mode === 'silent') return res.end();
  res.end(`data: ${JSON.stringify({ candidates: [{ finishReason: { ok: 'STOP', busyMain: 'STOP', hangMain: 'STOP', refusal: 'SAFETY', cut: 'MAX_TOKENS' }[mode] }], usageMetadata })}\r\n\r\n`);
});

let clash = 0;   // shuncha marta «bir vaqtda ko'p so'rov» xatosi
const [neur, neurUrl] = await listen(async (req, res) => {
  last = { body: await read(req), headers: req.headers, url: req.url };
  const err = (st, code) => { res.writeHead(st, { 'content-type': 'application/json' }); res.end(JSON.stringify({ error: { type: 'x', code, message: 'x' } })); };
  if (clash > 0) { clash--; return err(429, 'concurrency_limit_exceeded'); }
  if (mode === '401') return err(401, 'invalid_api_key');
  if (mode === '402') return err(402, 'insufficient_balance');
  if (mode === '429') return err(429, 'rate_limit_exceeded');
  if (mode === '503') return err(503, 'service_unavailable');
  if (mode === 'hang') return;
  res.writeHead(200, { 'content-type': 'text/event-stream' });
  const tool = !!last.body.tools, texts = reply != null ? [reply.slice(0, 9), reply.slice(9)] : ['O‘zgaruvchi ', 'aniqlanmagan.'];
  const ev = o => `data: ${JSON.stringify(o)}\n\n`;
  const raw = Buffer.from([{ choices: [{ delta: { role: 'assistant' }, finish_reason: null }] }, ...texts.map(x => ({ choices: [{ delta: tool ? { tool_calls: [{ index: 0, function: { arguments: x } }] } : { content: x }, finish_reason: null }] }))].map(ev).join(''));
  for (let i = 0; i < raw.length; i += 7) { res.write(raw.subarray(i, i + 7)); await new Promise(r => setImmediate(r)); }
  if (mode === 'drop') return res.destroy();
  if (mode === 'silent') return res.end();
  res.end(`${ev({ choices: [{ delta: {}, finish_reason: mode === 'cut' ? 'length' : tool ? 'tool_calls' : 'stop' }] })}${ev({ choices: [], usage: { prompt_tokens: 1000, completion_tokens: 500 } })}data: [DONE]\n\n`);
});

const db = new Map();
let dbDown = false;
const [redis, redisUrl] = await listen(async (req, res) => {
  const rows = await read(req);
  if (dbDown || req.url !== '/pipeline' || req.headers.authorization !== 'Bearer t') { res.writeHead(500); return res.end('{}'); }
  res.end(JSON.stringify(rows.map(([c, k, v]) => {
    if (c === 'EXPIRE') return { result: 1 };
    assert.equal(c, 'INCRBY'); assert.ok(Number.isInteger(v), `butun son emas: ${v}`);
    db.set(k, (db.get(k) || 0) + v); return { result: db.get(k) };
  })));
});

for (const k of Object.keys(process.env)) if (/^(ANTHROPIC_|NEURONAI_|GOOGLE_|GEMINI_|AI_|KV_|UPSTASH_|VERCEL)/.test(k)) delete process.env[k];
process.env.ANTHROPIC_BASE_URL = apiUrl; process.env.GEMINI_BASE_URL = googUrl; process.env.NEURONAI_BASE_URL = neurUrl;
console.log = () => {}; console.error = () => {};
const { default: { fetch: handler } } = await import('../../api/ai.mjs');

const base = { kind: 'error', slug: 'ozgaruvchilar', exercise: null, code: 'print(x)', result: "NameError: name 'x' is not defined", lang: 'uz', user: 'u1' };
const post = async (o = {}, headers = {}) => {
  const r = await handler(new Request('http://lodex.test/api/ai', { method: 'POST', headers: { host: 'lodex.test', origin: 'http://lodex.test', 'x-vercel-forwarded-for': '1.1.1.1', ...headers }, body: typeof o === 'string' ? o : JSON.stringify({ ...base, ...o }) }));
  if (!r.ok) return { status: r.status, ...(await r.json()) };
  const lines = (await r.text()).trim().split('\n').map(x => JSON.parse(x));
  return { status: 200, text: lines.map(x => x.t || '').join(''), end: lines.at(-1).end };
};
const on = async () => (await (await handler(new Request('http://lodex.test/api/ai'))).json()).on;
const money = () => [...db].find(([k]) => /^ai:(usd|som)/.test(k))?.[1] ?? 0;
const asked = () => [...db].find(([k]) => k.startsWith('ai:all'))?.[1] ?? 0;
let n = 0;
const test = async (name, fn) => { mode = 'ok'; last = null; dbDown = false; db.clear(); try { await fn(); n++; } catch (e) { process.stderr.write(`XATO ${name}: ${e.message}\n`); process.exitCode = 1; } };

await test('kalitsiz o\'chiq', async () => { assert.equal(await on(), false); assert.equal((await post()).error, 'off'); assert.equal(last, null); });
process.env.ANTHROPIC_API_KEY = 'sk-test';
process.env.VERCEL = '1';
await test('Vercel\'da hisoblagichsiz o\'chiq', async () => { assert.equal(await on(), false); assert.equal((await post()).error, 'off'); });
process.env.KV_REST_API_URL = redisUrl; process.env.KV_REST_API_TOKEN = 't';
await test('oddiy javob', async () => {
  assert.equal(await on(), true);
  assert.deepEqual(await post(), { status: 200, text: "O'zgaruvchi aniqlanmagan.", end: 'ok' });
  const b = last.body;
  assert.equal(b.model, 'claude-opus-5-6'); assert.equal(b.fallbacks, 'default'); assert.match(last.headers['anthropic-beta'], /server-side-fallback-2026-07-01/);
  assert.equal(money(), 4 * 1000 + 20 * 500); assert.equal(asked(), 1);
  assert.ok(![...db.keys()].some(k => k.includes('1.1.1.1') || k.includes('u1')), 'IP ochiq saqlangan');
  assert.ok(!JSON.stringify(b).includes('1.1.1.1'));
});
await test('yo\'l ko\'rsatish: yechim faqat hint\'da yuboriladi', async () => {
  const has = () => JSON.stringify(last.body).includes('<reference_solution>');
  await post({ kind: 'hint', exercise: 1, lang: 'ru' }); assert.ok(has()); assert.match(last.body.messages[0].content, /Russian/);
  await post({ kind: 'explain', exercise: 1 }); assert.ok(!has());
  assert.ok(!/^--- \w+$/m.test(last.body.system[1].text), 'dars matnida mashq qismi bor');
});
await test('barcha darslar', async () => {
  process.env.AI_DAILY_PER_USER = '999'; process.env.AI_DAILY_PER_IP = '999';
  const slugs = fs.readdirSync(new URL('../src/data/pydocs/lessons/', import.meta.url)).map(f => f.replace('.md', ''));
  for (const slug of slugs) assert.equal((await post({ slug, kind: 'hint', exercise: 0 })).end, 'ok', slug);
  delete process.env.AI_DAILY_PER_USER; delete process.env.AI_DAILY_PER_IP;
});
await test('noto\'g\'ri so\'rovlar', async () => {
  for (const o of ['{', 'null', { kind: 'chat' }, { slug: '../../../package' }, { slug: 'yoq' }, { code: 'x'.repeat(6001) }, { code: ' ' }, { exercise: 9 }, { exercise: '0' }, { exercise: -1 }, { kind: 'hint' }, { lang: 'en' }, { user: 5 }, { result: 'x'.repeat(2001) }])
    assert.equal((await post(o)).status, 400, JSON.stringify(o).slice(0, 60));
  assert.equal((await post({}, { origin: 'http://evil.test' })).status, 403);
  assert.equal(last, null); assert.equal(asked(), 0);
});
const W = { kind: 'word', mode: 'ask', lesson: 'w1-1', part: 'guided', step: 1, w: 'ru', page: "1. [] E'LON", question: 'Qanday qalin qilaman?', slug: undefined, code: undefined, result: undefined };
const good = JSON.stringify({ say: 'Belgilab, bosaman.', beats: [{ say: 'a', select: "E'LON", to: '', cmd: 'bold', value: '' }, { say: 'b', select: '', to: '', cmd: 'format c:', value: '' }, { say: 'c', select: '', to: '', cmd: 'italic', value: '' }] });
const askWord = async o => {
  const r = await handler(new Request('http://lodex.test/api/ai', { method: 'POST', headers: { host: 'lodex.test', origin: 'http://lodex.test' }, body: JSON.stringify({ ...base, ...W, ...o }) }));
  if (!r.ok) return { status: r.status, ...(await r.json()) };
  const l = (await r.text()).trim().split('\n').map(x => JSON.parse(x)); return { a: l.find(x => x.a)?.a, t: l.some(x => x.t), end: l.at(-1).end };
};
const wordTests = async who => {
  reply = good; let r = await askWord(); assert.equal(r.end, 'ok'); assert.equal(r.t, false);
  assert.deepEqual(r.a.beats, [{ say: 'a', select: "E'LON", run: ['bold'] }], 'notanish amal va undan keyingilari tashlanadi');
  const s = JSON.stringify(last.body); assert.ok(s.includes('Полужирный') && s.includes('Times New Roman') && s.includes('Qanday qalin'), who);
  r = await askWord({ mode: 'review', question: undefined, left: ["«E'LON»: 12, kerak 16"] }); assert.deepEqual(r.a.beats, []); assert.ok(JSON.stringify(last.body).includes('still_wrong'));
  reply = JSON.stringify({ say: '«Numbers» tugmasi, «Word» emas', beats: [] }); r = await askWord(); assert.equal(r.a.say, '«Нумерация» tugmasi, «Word» emas');
  for (const bad of ['matn', '{"say":""}', '[]', 'null']) { reply = bad; r = await askWord(); assert.equal(r.end, 'down', bad); assert.equal(r.a, undefined); }
  reply = null;
};
await test('Word ustozi: Claude', async () => {
  process.env.AI_DAILY_PER_USER = '999'; await wordTests('claude'); delete process.env.AI_DAILY_PER_USER;
  assert.equal(last.body.output_config.format.type, 'json_schema'); assert.equal(last.body.output_config.effort, 'low');
  await post(); assert.equal(last.body.output_config.format, undefined);
  last = null;
  for (const o of [{ lesson: 'constructor' }, { lesson: 'yoq' }, { step: 99 }, { step: '1' }, { part: 'x' }, { w: 'uz' }, { question: ' ' }, { question: 'x'.repeat(501) }, { page: 'x'.repeat(6001) }, { page: null }, { mode: 'review' }, { mode: 'review', left: [] }, { mode: 'review', left: [5] }, { history: [{}] }, { history: 'a' }, { mode: 'chat' }]) assert.equal((await askWord(o)).status, 400, JSON.stringify(o).slice(0, 50));
  assert.equal(last, null);
});
await test('kunlik limitlar', async () => {
  for (let i = 0; i < 20; i++) assert.equal((await post()).status, 200);
  assert.equal((await post()).error, 'limit');
  assert.equal((await post({ user: 'u2' })).status, 200);
  assert.equal(asked(), 21);
  process.env.AI_DAILY_PER_IP = '21'; assert.equal((await post({ user: 'u3' })).error, 'limit');
  assert.equal((await post({ user: 'u3' }, { 'x-vercel-forwarded-for': '2.2.2.2' })).status, 200);
  delete process.env.AI_DAILY_PER_IP;
  process.env.AI_DAILY_TOTAL = '22'; assert.equal((await post({ user: 'u4' })).error, 'budget'); delete process.env.AI_DAILY_TOTAL;
});
await test('oylik chegara', async () => {
  process.env.AI_MONTHLY_USD = '0.2';
  let ok = 0; for (let i = 0; i < 20; i++) if ((await post()).status === 200) ok++;
  assert.ok(ok > 0 && ok < 20, `${ok}`); assert.ok(money() <= 200000); last = null;
  assert.equal((await post()).error, 'budget'); assert.equal(last, null); delete process.env.AI_MONTHLY_USD;
});
await test('hisoblagich ishlamasa savol yuborilmaydi', async () => { dbDown = true; assert.equal((await post()).error, 'down'); assert.equal(last, null); });
await test('AI xizmati xatolari', async () => {
  mode = '401'; assert.equal((await post()).end, 'down'); assert.equal(asked(), 0); assert.equal(money(), 0);
  mode = '429'; assert.equal((await post()).end, 'busy'); assert.equal(money(), 0);
  mode = 'refusal'; assert.equal((await post()).end, 'refused');
  mode = 'cut'; assert.equal((await post()).end, 'cut');
  db.clear(); mode = 'drop'; assert.equal((await post()).end, 'down'); assert.ok(money() > 14000, 'uzilgan javob narxi hisobga yozilmagan');
});
await test('Haiku\'da zaxira model so\'ralmaydi', async () => { process.env.AI_MODEL = 'claude-haiku-5-5'; assert.equal((await post()).end, 'ok'); assert.equal(last.body.fallbacks, undefined); assert.equal(money(), 350); });

process.env.GOOGLE_GEMINI_KEY = 'g-test';
await test('Gemini', async () => {
  delete process.env.AI_MODEL;
  assert.deepEqual(await (await handler(new Request('http://lodex.test/api/ai'))).json(), { on: true, provider: 'google' });
  assert.deepEqual(await post(), { status: 200, text: 'O‘zgaruvchi aniqlanmagan.', end: 'ok' });
  assert.equal(last.headers['x-goog-api-key'], 'g-test'); assert.ok(!last.url.includes('g-test')); assert.match(last.url, /gemini-3\.5-flash-lite:streamGenerateContent/);
  assert.equal(last.body.systemInstruction.parts.length, 2); assert.equal(money(), 0.3 * 1000 + 2.5 * 500);
  for (const [m, end] of [['refusal', 'refused'], ['blocked', 'refused'], ['cut', 'cut'], ['drop', 'down'], ['silent', 'down']]) { mode = m; assert.equal((await post()).end, end, m); }
  mode = 'ok'; await wordTests('gemini'); assert.equal(last.body.generationConfig.responseMimeType, 'application/json'); assert.ok(last.body.generationConfig.responseJsonSchema.properties.beats);
  process.env.GEMINI_WAIT_MS = '300';
  for (const m of ['busyMain', 'hangMain']) { mode = m; assert.equal((await post()).end, 'ok', m); assert.match(last.url, /gemini-3\.6-flash/); }
  db.clear();
  for (const [m, end] of [['503', 'busy'], ['401', 'down'], ['429', 'busy'], ['day', 'budget']]) { mode = m; assert.equal((await post()).end, end, m); assert.equal(money(), 0); assert.equal(asked(), 0); }
});

process.env.NEURONAI_API_KEY = 'n-test';
const { headings } = await import('../src/data/pydocs/parse.js');
await test('NeuronAI', async () => {
  assert.deepEqual(await (await handler(new Request('http://lodex.test/api/ai'))).json(), { on: true, provider: 'neuron' });
  assert.deepEqual(await post(), { status: 200, text: 'O‘zgaruvchi aniqlanmagan.', end: 'ok' });
  assert.equal(last.headers.authorization, 'Bearer n-test'); assert.equal(last.url, '/chat/completions'); assert.equal(last.body.tools, undefined);
  assert.equal(money(), 1500 * 1000 + 6000 * 500); assert.ok([...db.keys()].some(k => k.startsWith('ai:som:')));
  for (const [m, end] of [['cut', 'cut'], ['drop', 'down'], ['silent', 'down']]) { mode = m; assert.equal((await post()).end, end, m); }
  mode = 'ok'; await wordTests('neuron'); assert.equal(last.body.tool_choice.function.name, 'reply'); assert.ok(last.body.tools[0].function.parameters.properties.beats);
  db.clear(); process.env.NEURONAI_WAIT_MS = '300';
  for (const [m, end] of [['503', 'busy'], ['401', 'down'], ['429', 'busy'], ['402', 'budget'], ['hang', 'busy']]) { mode = m; assert.equal((await post()).end, end, m); assert.equal(money(), 0, m); assert.equal(asked(), 0, m); }
  db.clear(); mode = 'ok'; reply = 'Boshlanishi. ' + "balki natija 4 va argument 4 ning ko'paytmasi 16 emas, ".repeat(60); assert.equal((await post()).end, 'loop'); assert.ok(money() > 0);
  reply = Array.from({ length: 80 }, (_, i) => `${i}-qator: x = ${i * 7}`).join('\n'); assert.equal((await post()).end, 'ok'); reply = null;
  mode = 'ok'; clash = 1; assert.equal((await post()).end, 'ok'); assert.equal(clash, 0);
  process.env.AI_MONTHLY_SOM = '1'; assert.equal((await post()).error, 'budget'); delete process.env.AI_MONTHLY_SOM;
});
await test('Redis\'siz: faqat NeuronAI, limit xotirada', async () => {
  const { KV_REST_API_URL: url, KV_REST_API_TOKEN: token, NEURONAI_API_KEY: key } = process.env;
  delete process.env.KV_REST_API_URL; delete process.env.KV_REST_API_TOKEN;
  assert.equal(await on(), true);
  for (let i = 0; i < 20; i++) assert.equal((await post({ user: 'xotira' })).end, 'ok');
  last = null; assert.equal((await post({ user: 'xotira' })).error, 'limit'); assert.equal(last, null); assert.equal(db.size, 0);
  mode = '402'; assert.equal((await post({ user: 'xotira2' })).end, 'budget');
  delete process.env.NEURONAI_API_KEY; assert.equal(await on(), false);
  Object.assign(process.env, { KV_REST_API_URL: url, KV_REST_API_TOKEN: token, NEURONAI_API_KEY: key });
});
await test('dars bo\'yicha savol', async () => {
  process.env.AI_DAILY_PER_USER = '999';
  const q = o => post({ kind: 'ask', code: undefined, result: undefined, ...o }), said = () => last.body.messages[1].content;
  assert.equal((await q({ question: 'Nega?' })).end, 'ok'); assert.match(said(), /<question>\nNega\?/);
  assert.ok(!/^--- \w+$/m.test(last.body.messages[0].content), 'dars matnida mashq qismi bor');
  assert.equal((await q({})).end, 'ok'); assert.match(said(), /did not understand this lesson/);
  for (const f of fs.readdirSync(new URL('../src/data/pydocs/lessons/', import.meta.url))) {
    const hs = headings(fs.readFileSync(new URL(`../src/data/pydocs/lessons/${f}`, import.meta.url), 'utf8')); assert.ok(hs.length > 1, f);
    assert.equal((await q({ slug: f.replace('.md', ''), section: hs.at(-1) })).end, 'ok', f); assert.ok(said().includes(hs.at(-1)));
  }
  await q({ question: 'b', history: [{ q: 'a1', a: 'j1' }] }); assert.match(said(), /Reader: a1\nTutor: j1/);
  last = null;
  for (const o of [{ section: "yo'q bo'lim" }, { section: 1 }, { question: 'x'.repeat(501) }, { question: 5 }, { history: [{}] }, { history: [1, 2, 3, 4] }, { slug: 'yoq' }, { lang: 'en' }]) assert.equal((await q(o)).status, 400, JSON.stringify(o).slice(0, 50));
  assert.equal(last, null); delete process.env.AI_DAILY_PER_USER;
});

neur.close(); neur.closeAllConnections();
goog.close(); goog.closeAllConnections();
api.close(); redis.close(); api.closeAllConnections(); redis.closeAllConnections();
process.stdout.write(process.exitCode ? `${n} ta tekshiruv o'tdi, xatolar bor\n` : `OK: ${n} ta tekshiruv\n`);
