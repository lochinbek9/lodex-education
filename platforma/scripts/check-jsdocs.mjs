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
import { runPages } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'src/data/jsdocs');

const readHarness = () => ['harness.js', 'server.js'].map(f => fs.readFileSync(path.join(root, 'src/lessons/js', f), 'utf8')).join('\n');

// ---- ishchi oqim: har bir dasturni toza muhitda, brauzerdagi kabi oddiy skript qilib ishlatadi
if (!isMainThread) {
  const harness = readHarness();
  let fail = null;
  process.on('uncaughtException', e => fail?.(e));
  process.on('unhandledRejection', e => fail?.(e));
  // Brauzerda taymer funksiyalari begona this bilan chaqirilsa, xato beradi, Node'da esa yo'q. Farqni shu yerda ham sezish uchun
  const browserTimers = Object.fromEntries(Object.entries({ setTimeout, clearTimeout, setInterval, clearInterval }).map(([name, f]) => [name, function (...a) {
    if (this !== undefined) throw new TypeError('Illegal invocation');
    return f(...a);
  }]));
  const run = job => new Promise(resolve => {
    const G = vm.createContext({ ...browserTimers, structuredClone, queueMicrotask, performance, URL, URLSearchParams, TextEncoder, TextDecoder, AbortController, AbortSignal, Blob, File, FormData, Headers, Request, Response, ReadableStream, WritableStream, TransformStream, TextDecoderStream, CompressionStream, DecompressionStream, EventTarget, Event, DOMException, crypto, btoa, atob });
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
    }, job.src + (job.checks || ''));
    try { vm.runInContext(job.src, G, { filename: 'dastur.js', timeout: 4000 }); } catch (e) { if (e?.code === 'ERR_SCRIPT_EXECUTION_TIMEOUT') end({ timeout: true }); else fail(e); }
  });
  for (const job of workerData) parentPort.postMessage({ id: job.id, ...(await run(job)) });
  process.exit(0);
}

const args = process.argv.slice(2), write = args.includes('--write'), only = args.filter(a => !a.startsWith('-'));
const sections = fs.readFileSync(path.join(dir, 'index.js'), 'utf8').split(/^ {4}id: '/m).slice(1)
  .map(s => ({ id: s.slice(0, s.indexOf("'")), exam: /exam: true/.test(s), slugs: [...s.matchAll(/^ {6}\['([\w-]+)'/gm)].map(m => m[1]) }));
const slugs = sections.flatMap(s => s.slugs);
const files = fs.readdirSync(path.join(dir, 'lessons')).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3));
const problems = [], jobs = [], pageJobs = [];
const read = f => fs.readFileSync(path.join(dir, f), 'utf8');
if (new Set(slugs).size !== slugs.length) problems.push('index.js: takror slug');
if (!only.length) {
  for (const s of slugs) if (!files.includes(s)) problems.push(`${s}: dars fayli yo'q`);
  for (const f of files) if (!slugs.includes(f)) problems.push(`${f}: index.js da yo'q`);
  const card = Number(fs.readFileSync(path.join(root, 'src/data/tracks.js'), 'utf8').match(/ns: 'jsdocs', topics: (\d+)/)?.[1]);
  if (card !== slugs.length) problems.push(`tracks.js: kartochkada ${card} mavzu yozilgan, aslida ${slugs.length}`);
}
// Sahifa ishlari Chrome'da bajariladi. Misoldan keyingi «<!-- sinov: b.click() -->» izohi foydalanuvchi amallarini takrorlaydi
const addPage = (what, code, lang, height, checks, check) => pageJobs.push({ id: pageJobs.length, what, code, lang, height, checks, check });
const WATCH = (drive, src) => `__lodex.capture = null;\n${drive}\nawait kut(${/requestAnimationFrame|\.animate\(|animation:|transition:/.test(src) ? 900 : 150});`;
// IndexedDB Node'da yo'q: bunday dasturlar ham Chrome'da, saytdagi kabi worker ichida ishlaydi. --brauzer: hammasi Chrome'da
const inChrome = (src, extra) => process.argv.includes('--brauzer') && !extra.stdin || /\bindexedDB\b/.test(src + (extra.checks || ''));
const add = (what, src, extra, check) => (inChrome(src, extra) ? pageJobs : jobs).push(inChrome(src, extra) ? { id: pageJobs.length, what, code: src, worker: true, solo: /\bindexedDB\b/.test(src + (extra.checks || '')), checks: extra.checks || '', check: r => check({ ...r, out: (r.lines || []).join('\n') }) } : { id: jobs.length, what, src, stdin: '', ...extra, check });
const topics = files.filter(f => !only.length || only.includes(f)).map(slug => ({ slug, raw: read(`lessons/${slug}.md`) })).map(x => ({ ...x, ...parseTopic(x.raw) }));
const NO_EXERCISE = ['javascript-nima', 'manbalar', 'muharrirlar'];
let pages = 0, claims = 0;

for (const x of topics) {
  if (!x.exercises.length && !NO_EXERCISE.includes(x.slug)) problems.push(`${x.slug}: mashq yo'q`);
  for (const [k, p] of x.parts.entries()) {
    if (p.type === 'md') {
      if (/```(js|html) \S/.test(p.text)) problems.push(`${x.slug}: tanilmagan yoki yopilmagan misol`);
      for (const [, l] of p.text.matchAll(/\]\((\/[^)]+)\)/g)) if (!(l.startsWith('/javascript/') && slugs.includes(l.slice(12))) && !l.startsWith('/python')) problems.push(`${x.slug}: noto'g'ri havola ${l}`);
      continue;
    }
    const name = `${x.slug}: misol «${p.code.split('\n').find(l => l.trim() && !l.startsWith('//'))?.slice(0, 50)}»`;
    // console.log(...); // natija — izoh:  chiziqchagacha bo'lgan qism haqiqiy natija bo'lishi shart
    const verify = r => {
      if (r.timeout) return 'vaqtida tugamadi';
      if (p.error && !r.error) return 'xato kutilgan edi, chiqmadi';
      if (!p.error && r.error) return `kutilmagan xato: ${r.error.name}: ${r.error.msg} (${r.error.line}-satr)`;
      if (r.message) return r.message;
      const bad = [];
      for (const line of p.code.split('\n')) {
        const m = line.match(/^\s*(?!\/\/).*\b(?:console\.\w+|alert)\(.*\);?(?:\s*[})]+;?)*\s*\/\/ (.+)$/);
        if (!m || m[1].startsWith('— ')) continue;
        claims++;
        const want = m[1].split(' — ')[0].trim();
        if (want.startsWith('xato')) { if (!r.error) bad.push(`${want} (xato chiqmadi)`); continue; }
        if (!r.lines.some(l => l === want || l === `[alert] ${want}` || l.replace(/\s+/g, ' ') === want)) bad.push(want);
      }
      return bad.length ? `izohdagi natija topilmadi: ${bad.join(' | ')}  (chiqdi: ${r.lines.join(' | ').slice(0, 500)})` : null;
    };
    if (p.page) pages++;
    if (p.lang === 'html') {
      const drive = x.parts[k + 1]?.text?.match(/^\s*<!-- sinov: ([\s\S]*?) -->/)?.[1] || '';
      addPage(name, p.code, 'html', p.height, WATCH(drive, p.code), verify);
      continue;
    }
    add(name, p.code, { stdin: p.stdin || '' }, verify);
  }
  x.exercises.forEach((e, i) => {
    const name = `${x.slug} #${i + 1}`;
    for (const k of ['task', 'starter', 'checks', 'solution']) if (!e[k]) problems.push(`${name}: ${k} yo'q`);
    if (!e.hints.length) problems.push(`${name}: maslahat yo'q`);
    if (e.page) {
      addPage(`${name} yechim`, e.solution || '', 'html', e.page.height, e.checks || '', r => (r.timeout ? 'vaqtida tugamadi' : r.error ? `xato: ${r.error.name}: ${r.error.msg} (${r.error.line}-satr)` : r.passed ? null : r.message || "o'tmadi"));
      addPage(`${name} boshlang'ich kod`, e.starter, 'html', e.page.height, e.checks || '', r => (r.passed ? "boshlang'ich kod tekshiruvdan o'tib ketdi" : /Tekshirish paytida xato/.test(r.message) ? `boshlang'ich kodda tushunarsiz xabar: ${r.message}` : null));
      return;
    }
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
  // Yakuniy imtihon butun kursdan so'raydi: har bo'limdan savol bo'lishi kerak, soni matnda aytilgan
  if (s.exam) {
    for (const o of sections) if (!o.exam && !qs.some(q => o.slugs.includes(q.slug))) problems.push(`imtihon: "${o.id}" bo'limidan savol yo'q`);
    if (qs.length !== 30) problems.push(`imtihonda 30 savol bo'lishi kerak, hozir ${qs.length}`);
  } else for (const x of s.slugs) if (!qs.some(q => q.slug === x)) problems.push(`test ${s.id}: "${x}" bo'yicha savol yo'q`);
  for (const q of qs) {
    if (!(s.exam ? slugs : s.slugs).includes(q.slug)) problems.push(`${q.name}: "${q.slug}" bu bo'limda yo'q`);
    if (!q.question || !q.why) problems.push(`${q.name}: savol matni yoki izoh yo'q`);
    if (q.correct.length !== 1 || new Set([...q.correct, ...q.wrong]).size !== 4) problems.push(`${q.name}: 1 ta to'g'ri va 3 ta har xil noto'g'ri variant kerak`);
    if (q.code) add(q.name, q.code, {}, r => {
      const got = r.error ? r.error.name : r.lines.join(' '), want = (q.correct[0] || '').replace(/`/g, '');
      return got === want || (r.error && want.includes(r.error.name)) ? null : `kod «${got}» chiqardi, to'g'ri javob esa «${want}»`;
    });
  }
  problems.push(...quizBalance([{ id: `test ${s.id}`, questions: qs.filter(q => !q.code && q.correct.length).map(q => ({ options: [q.correct[0], ...q.wrong], answer: 0 })) }]));
}

// Brauzer va ishchi oqimlar birga ishlaydi: ikkalasi ham asosan kutadi
const browser = pageJobs.length ? runPages(readHarness(), pageJobs) : null;
browser?.catch(() => {});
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

if (pageJobs.length) {
  const done = await browser;
  if (!done) problems.push("Chrome topilmadi: sahifa misollari tekshirilmadi (CHROME=/yo'l bilan ko'rsating)");
  else for (const r of done) { const j = pageJobs[r.id], p = j.check(r); if (p) problems.push(`${j.what}: ${p}`); }
}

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
console.log(`OK: ${topics.length} mavzu, ${jobs.length} dastur va brauzerda ${pageJobs.length} sahifa ishladi (${claims} natija izohi mos), ${pages} sahifa misoli, ${topics.reduce((a, x) => a + x.exercises.length, 0)} mashq, ${questions} test savoli`);
