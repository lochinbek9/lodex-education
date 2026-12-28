// /api/ai — Python darslik va Word kursining AI ustozi.
//   GET  -> { on, provider }                tugmalarni ko'rsatish kerakmi va kod qaysi kompaniyaga ketadi
//   POST { kind: 'word', mode, lesson, ... } -> Word ustozi: {"a":{say,beats}} {"end":"ok"} (word.js)
//   POST { kind: 'ask', slug, section, question, history, lang, user } -> dars bo'yicha savol yoki «tushunmadim»
//   POST { kind, slug, exercise, code, result, lang, user } -> NDJSON oqim: {"t":"matn"} ... {"end":"ok"}
// API kalit faqat shu yerda, muhit o'zgaruvchisida turadi va brauzerga chiqmaydi.
import * as claude from './claude.js';
import * as gemini from './gemini.js';
import * as neuron from './neuron.js';
import { limitsReady, reserve } from './limits.js';
import { headings } from '../src/data/pydocs/parse.js';
import { askPrompt, buildPrompt, loadLesson } from './prompt.js';
import { parseWord, wordAnswer, wordPrompt } from './word.js';

const MAX_TOKENS = 4000;   // o'ylash ham shu songa kiradi
const MAX = { code: 6000, result: 2000, body: 40000 };

// Bir nechta kalit bo'lsa, birinchisi ishlaydi
const provider = () => (process.env.NEURONAI_API_KEY ? 'neuron' : process.env.GOOGLE_GEMINI_KEY ? 'google' : process.env.ANTHROPIC_API_KEY ? 'anthropic' : null);
const enabled = () => !!provider() && process.env.AI_OFF !== '1' && limitsReady(provider());
const json = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const fail = (status, error) => json(status, { error });

// Savol yoki tushunarsiz bo'lim; ikkalasi ham bo'lmasa, butun mavzu soddaroq tushuntiriladi
function parseAsk(b) {
  const str = (v, max) => typeof v === 'string' && v.length <= max;
  if (!['uz', 'ru'].includes(b.lang) || !str(b.slug, 60) || !str(b.user, 64) || !str(b.question ?? '', 500)) return null;
  const history = b.history ?? [];
  if (!Array.isArray(history) || history.length > 3 || !history.every(h => str(h?.q, 500) && str(h?.a, 3000))) return null;
  const lesson = loadLesson(b.slug);
  if (!lesson || (b.section != null && !headings(lesson.text).includes(b.section))) return null;
  return { kind: 'ask', lang: b.lang, user: b.user, lesson, section: b.section ?? null, question: (b.question ?? '').trim(), history };
}

function parseBody(b) {
  const str = (v, max) => typeof v === 'string' && v.length <= max;
  if (!b || typeof b !== 'object') return null;
  if (b.kind === 'word') return parseWord(b);
  if (b.kind === 'ask') return parseAsk(b);
  if (!['error', 'explain', 'hint'].includes(b.kind) || !['uz', 'ru'].includes(b.lang)) return null;
  if (!str(b.slug, 60) || !str(b.code, MAX.code) || !str(b.user, 64) || !str(b.result ?? '', MAX.result)) return null;
  if (b.kind !== 'hint' && !b.code.trim()) return null;
  const lesson = loadLesson(b.slug);
  if (!lesson) return null;
  const exercise = b.exercise == null ? null : Number.isInteger(b.exercise) && lesson.exercises[b.exercise];
  if (exercise === false || exercise === undefined || (b.kind === 'hint' && !exercise)) return null;
  return { kind: b.kind, lang: b.lang, code: b.code, result: b.result || '', user: b.user, lesson, exercise };
}

export default async function handler(request) {
  if (request.method === 'GET') return json(200, { on: enabled(), provider: provider() });
  if (request.method !== 'POST') return fail(405, 'bad');
  if (!enabled()) return fail(503, 'off');
  // Boshqa saytlar bu manzildan bizning hisobimizga foydalana olmasin
  let origin = null;
  try { origin = new URL(request.headers.get('origin')).host; } catch { /* origin yo'q */ }
  if (!origin || origin !== request.headers.get('host')) return fail(403, 'bad');

  let q = null;
  try {
    const text = await request.text();
    if (text.length <= MAX.body) q = parseBody(JSON.parse(text));
  } catch { /* JSON emas */ }
  if (!q) return fail(400, 'bad');

  const ai = { neuron, google: gemini, anthropic: claude }[provider()];
  const model = process.env.AI_MODEL || ai.defaultModel;
  const prompt = q.kind === 'word' ? wordPrompt(q) : q.kind === 'ask' ? askPrompt(q) : buildPrompt(q);
  // Mikrodollar (NeuronAI'da mikroso'm) = token soni * 1 mln token narxi. Bitta token kamida 2 belgi deb olinadi
  const [priceIn, priceOut] = ai.maxPrice(model);
  const cost = Math.ceil(priceIn * (JSON.stringify(prompt).length / 2) + priceOut * MAX_TOKENS);

  let slot;
  try {
    const ip = (request.headers.get('x-vercel-forwarded-for') || request.headers.get('x-forwarded-for') || 'local').split(',')[0].trim();
    slot = await reserve({ user: q.user, ip, cost, unit: ai.unit });
  } catch (e) {
    console.error('ai limits:', e.message);
    return fail(503, 'down');   // hisoblagich ishlamasa, savol ham yuborilmaydi
  }
  if (slot.denied) return fail(429, slot.denied);

  const enc = new TextEncoder();
  let gone = false;
  const body = new ReadableStream({
    async start(ctrl) {
      const send = o => { if (!gone) ctrl.enqueue(enc.encode(`${JSON.stringify(o)}\n`)); };
      let end = 'down';
      let whole = '';   // Word ustozi javobi JSON: to'liq kelgach tekshirilib yuboriladi
      try {
        const r = await ai.run(prompt, { model, maxTokens: MAX_TOKENS, onText: t => { if (q.kind === 'word') whole += t; else send({ t }); } });
        end = r.end;
        if (q.kind === 'word' && end === 'ok') { const a = wordAnswer(q, whole); if (a) send({ a }); else end = 'down'; }
        console.log('ai', JSON.stringify({ kind: q.kind, ...r.log, [ai.unit || 'usd']: +(r.cost / 1e6).toFixed(4) }));
        await slot.settle(r.cost).catch(e => console.error('ai limits:', e.message));
      } catch (e) {
        console.error('ai:', e.status || e.name, e.rejected || '');
        // So'rov umuman qabul qilinmagan bo'lsa (kalit, limit, server xatosi), savol hisobga yozilmaydi
        if (e.rejected) { end = e.rejected; await slot.undo().catch(() => {}); }
      }
      send({ end });
      if (!gone) ctrl.close();
    },
    // O'quvchi javobni yopsa ham so'rov oxirigacha o'qiladi: haqiqiy narx hisobga yoziladi
    cancel() { gone = true; },
  });
  return new Response(body, { headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no' } });
}
