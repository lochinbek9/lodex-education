// "JavaScript darslik"ni tekshiradi: har bir misol ishlaydi, izohda yozilgan natija haqiqiy, yechim o'tadi, boshlang'ich kod o'tmaydi.
// Ishga tushirish: npm run test:jsdocs [slug...]   (--write — "expected" qismini yechim natijasidan qayta yozadi)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { parseTopic } from '../src/data/pydocs/parse.js';
import { parseQuiz } from '../src/data/pydocs/quiz.js';
import { quizBalance } from './quiz-balance.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'src/data/jsdocs');

// ---- ishchi oqim: har bir dasturni toza muhitda, brauzerdagi kabi oddiy skript qilib ishlatadi
if (!isMainThread) {
  const harness = fs.readFileSync(path.join(root, 'src/lessons/js/harness.js'), 'utf8');
  let fail = null;
  process.on('uncaughtException', e => fail?.(e));
  process.on('unhandledRejection', e => fail?.(e));
  // Brauzerda taymer funksiyalari begona this bilan chaqirilsa, xato beradi, Node'da esa yo'q. Farqni shu yerda ham sezish uchun
  const browserTimers = Object.fromEntries(Object.entries({ setTimeout, clearTimeout, setInterval, clearInterval }).map(([name, f]) => [name, function (...a) {
    if (this !== undefined) throw new TypeError('Illegal invocation');
    return f(...a);
  }]));
  const run = job => new Promise(resolve => {
    const G = vm.createContext({ ...browserTimers, structuredClone, queueMicrotask, performance, URL, URLSearchParams, TextEncoder, TextDecoder, AbortController, Blob, btoa, atob });
    vm.runInContext('globalThis.self = globalThis;', G);
    vm.runInContext(harness, G);
    const H = G.__lodex;
    H.fakeDialogs(job.stdin ? job.stdin.split('\n') : []);
    let error = null, over = false;
    const end = extra => { if (over) return; over = true; clearTimeout(limit); resolve({ out: H.lines.join('\n'), lines: [...H.lines], error, ...extra }); };
    const limit = setTimeout(() => end({ timeout: true }), 9000);
    fail = e => { error ??= { ...H.describe(e), line: Number(String(e?.stack || '').match(/dastur\.js:(\d+)/)?.[1] || 0) }; };
    H.idle(async () => {
      if (!job.checks || error) return end({});
      try { vm.runInContext(H.wrapChecks(job.checks), G, { filename: 'tekshiruv.js' }); } catch (e) { return end({ passed: false, message: `checks sintaksisi: ${e.message}` }); }
      end(await H.check(G.__lodexChecks, job.src));
    });
    try { vm.runInContext(job.src, G, { filename: 'dastur.js', timeout: 4000 }); } catch (e) { if (e?.code === 'ERR_SCRIPT_EXECUTION_TIMEOUT') end({ timeout: true }); else fail(e); }
  });
  for (const job of workerData) parentPort.postMessage({ id: job.id, ...(await run(job)) });
  process.exit(0);
}

const args = process.argv.slice(2), write = args.includes('--write'), only = args.filter(a => !a.startsWith('-'));
const sections = fs.readFileSync(path.join(dir, 'index.js'), 'utf8').split(/^ {4}id: '/m).slice(1)
  .map(s => ({ id: s.slice(0, s.indexOf("'")), slugs: [...s.matchAll(/^ {6}\['([\w-]+)'/gm)].map(m => m[1]) }));
const slugs = sections.flatMap(s => s.slugs);
const files = fs.readdirSync(path.join(dir, 'lessons')).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3));
const problems = [], jobs = [];
const read = f => fs.readFileSync(path.join(dir, f), 'utf8');
if (new Set(slugs).size !== slugs.length) problems.push('index.js: takror slug');
if (!only.length) {
  for (const s of slugs) if (!files.includes(s)) problems.push(`${s}: dars fayli yo'q`);
  for (const f of files) if (!slugs.includes(f)) problems.push(`${f}: index.js da yo'q`);
}
const add = (what, src, extra, check) => jobs.push({ id: jobs.length, what, src, stdin: '', ...extra, check });
const topics = files.filter(f => !only.length || only.includes(f)).map(slug => ({ slug, raw: read(`lessons/${slug}.md`) })).map(x => ({ ...x, ...parseTopic(x.raw) }));
const NO_EXERCISE = ['javascript-nima', 'manbalar', 'muharrirlar'];
let pages = 0, claims = 0;

for (const x of topics) {
  if (!x.exercises.length && !NO_EXERCISE.includes(x.slug)) problems.push(`${x.slug}: mashq yo'q`);
  for (const p of x.parts) {
    if (p.type === 'md') {
      if (/```(js|html) \S/.test(p.text)) problems.push(`${x.slug}: tanilmagan yoki yopilmagan misol`);
      for (const [, l] of p.text.matchAll(/\]\((\/[^)]+)\)/g)) if (!(l.startsWith('/javascript/') && slugs.includes(l.slice(12))) && !l.startsWith('/python')) problems.push(`${x.slug}: noto'g'ri havola ${l}`);
      continue;
    }
    if (p.lang === 'html') { pages++; continue; }
    if (p.page) pages++;
    add(`${x.slug}: misol «${p.code.split('\n').find(l => l.trim() && !l.startsWith('//'))?.slice(0, 50)}»`, p.code, { stdin: p.stdin || '' }, r => {
      if (r.timeout) return 'vaqtida tugamadi';
      if (p.error && !r.error) return 'xato kutilgan edi, chiqmadi';
      if (!p.error && r.error) return `kutilmagan xato: ${r.error.name}: ${r.error.msg} (${r.error.line}-satr)`;
      // console.log(...); // natija — izoh:  chiziqchagacha bo'lgan qism haqiqiy natija bo'lishi shart
      const bad = [];
      for (const line of p.code.split('\n')) {
        const m = line.match(/^\s*(?!\/\/).*\b(?:console\.\w+|alert)\(.*\);?\s*\/\/ (.+)$/);
        if (!m || m[1].startsWith('— ')) continue;
        claims++;
        const want = m[1].split(' — ')[0].trim();
        if (want.startsWith('xato')) { if (!r.error) bad.push(`${want} (xato chiqmadi)`); continue; }
        if (!r.lines.some(l => l === want || l === `[alert] ${want}` || l.replace(/\s+/g, ' ') === want)) bad.push(want);
      }
      return bad.length ? `izohdagi natija topilmadi: ${bad.join(' | ')}  (chiqdi: ${r.lines.join(' | ').slice(0, 500)})` : null;
    });
  }
  x.exercises.forEach((e, i) => {
    const name = `${x.slug} #${i + 1}`;
    for (const k of ['task', 'starter', 'checks', 'solution']) if (!e[k]) problems.push(`${name}: ${k} yo'q`);
    if (!e.hints.length) problems.push(`${name}: maslahat yo'q`);
    add(`${name} yechim`, e.solution || '', { checks: e.checks, stdin: e.stdin || '' }, r => {
      if (r.error) return `xato: ${r.error.name}: ${r.error.msg} (${r.error.line}-satr)`;
      if (!r.passed) return r.message || 'vaqtida tugamadi';
      if (write && r.out !== e.expected) e.fresh = r.out;
      else if (!write && r.out !== e.expected) return `expected eskirgan (--write): ${r.out.slice(0, 200)}`;
      return null;
    });
    add(`${name} boshlang'ich kod`, e.starter, { checks: e.checks, stdin: e.stdin || '' }, r => (r.passed ? "boshlang'ich kod tekshiruvdan o'tib ketdi" : null));
  });
}

// Bo'lim testlari
let questions = 0;
if (!only.length) for (const s of sections) {
  if (!fs.existsSync(path.join(dir, 'quiz', `${s.id}.md`))) { problems.push(`${s.id}: bo'lim testi yo'q`); continue; }
  const qs = parseQuiz(read(`quiz/${s.id}.md`)).map((q, i) => ({ ...q, name: `test ${s.id} #${i + 1}` }));
  questions += qs.length;
  for (const x of s.slugs) if (!qs.some(q => q.slug === x)) problems.push(`test ${s.id}: "${x}" bo'yicha savol yo'q`);
  for (const q of qs) {
    if (!s.slugs.includes(q.slug)) problems.push(`${q.name}: "${q.slug}" bu bo'limda yo'q`);
    if (!q.question || !q.why) problems.push(`${q.name}: savol matni yoki izoh yo'q`);
    if (q.correct.length !== 1 || new Set([...q.correct, ...q.wrong]).size !== 4) problems.push(`${q.name}: 1 ta to'g'ri va 3 ta har xil noto'g'ri variant kerak`);
    if (q.code) add(q.name, q.code, {}, r => {
      const got = r.error ? r.error.name : r.lines.join(' '), want = (q.correct[0] || '').replace(/`/g, '');
      return got === want || (r.error && want.includes(r.error.name)) ? null : `kod «${got}» chiqardi, to'g'ri javob esa «${want}»`;
    });
  }
  problems.push(...quizBalance([{ id: `test ${s.id}`, questions: qs.filter(q => !q.code && q.correct.length).map(q => ({ options: [q.correct[0], ...q.wrong], answer: 0 })) }]));
}

const n = Math.min(Math.max(2, os.cpus().length - 2), 8);
await Promise.all(Array.from({ length: n }, (_, k) => {
  const mine = jobs.filter((_, i) => i % n === k).map(({ check, ...j }) => j);
  return mine.length && new Promise((ok, no) => {
    const w = new Worker(fileURLToPath(import.meta.url), { workerData: mine, stdout: true, stderr: true });
    let left = mine.length;
    w.on('message', r => { left--; const j = jobs[r.id], p = j.check(r); if (p) problems.push(`${j.what}: ${p}`); });
    w.on('error', no);
    w.on('exit', () => { if (left) problems.push(`${left} ta dastur javob bermadi`); ok(); });
  });
}));

if (write) for (const x of topics) {
  if (!x.exercises.some(e => e.fresh != null)) continue;
  const parts = x.raw.split(/^(?=--- task$)/m);
  x.exercises.forEach((e, i) => {
    if (e.fresh == null) return;
    const block = `--- expected\n${e.fresh}\n`;
    parts[i + 1] = /^--- expected$/m.test(parts[i + 1]) ? parts[i + 1].replace(/^--- expected\n[\s\S]*?(?=^--- |(?![\s\S]))/m, () => block) : parts[i + 1].replace(/^--- hints$/m, () => `${block}--- hints`);
  });
  fs.writeFileSync(path.join(dir, 'lessons', `${x.slug}.md`), parts.join(''));
}
if (problems.length) { console.log(problems.join('\n')); console.log(`XATO: ${problems.length} ta`); process.exit(1); }
console.log(`OK: ${topics.length} mavzu, ${jobs.length} dastur ishladi (${claims} natija izohi mos), ${pages} sahifa misoli, ${topics.reduce((a, x) => a + x.exercises.length, 0)} mashq, ${questions} test savoli`);
