// Git kursini (/git) tekshiradi. Har misol va yechim o'z dvigatelimizda ham, kompyuterdagi haqiqiy Git'da ham bajariladi va
// chiqish matni, xato kodi, commit hash'lari solishtiriladi. Boshlang'ich holat va "--- wrong" ssenariylari mashqdan o'tmasligi, "--- alt" lar o'tishi kerak.
// npm run test:git [mavzu…]   --korsat — misollar natijasini chiqaradi
// Misol belgilari: ```git run error — kamida bitta buyruq xato beradi (o'zbekcha izohi bo'lishi shart);  clean — sozlanmagan Git.
import fs from 'node:fs';
import path from 'node:path';
import { parseTopic } from '../src/data/pydocs/parse.js';
import { parseQuiz } from '../src/data/pydocs/quiz.js';
import { check, parseSteps, runStep, start } from '../src/lessons/git/book.js';
import { SCENARIOS } from './git-solishtirish.mjs';
import { compare } from './real-git.mjs';
import { quizBalance } from './quiz-balance.mjs';

const root = path.resolve(import.meta.dirname, '..'), dir = path.join(root, 'src/data/gitdocs'), read = f => fs.readFileSync(path.join(dir, f), 'utf8');
const show = process.argv.includes('--korsat'), only = process.argv.slice(2).filter(a => !a.startsWith('-'));
const sections = read('index.js').split(/^ {4}id: '/m).slice(1).map(s => ({ id: s.slice(0, s.indexOf("'")), exam: /exam: true/.test(s), slugs: [...s.matchAll(/^ {6}\['([\w-]+)'/gm)].map(m => m[1]) }));
const slugs = sections.flatMap(s => s.slugs), files = fs.readdirSync(path.join(dir, 'lessons')).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3));
const problems = [], jobs = [];
let examples = 0, exercises = 0, questions = 0, commands = 0;

if (!only.length) {
  for (const s of slugs) if (!files.includes(s)) problems.push(`${s}: dars fayli yo'q`);
  for (const f of files) if (!slugs.includes(f)) problems.push(`${f}: index.js da yo'q`);
  const card = Number(fs.readFileSync(path.join(root, 'src/data/tracks.js'), 'utf8').match(/ns: 'gitdocs', topics: (\d+)/)?.[1]);
  if (card !== slugs.length) problems.push(`tracks.js: kartochkada ${card} mavzu, aslida ${slugs.length}`);
  for (const [name, steps] of Object.entries(SCENARIOS)) jobs.push([`ssenariy ${name}`, steps, name === 'sozlash']);
}
const flat = list => list.flatMap(s => (s.text == null ? [s.cmd] : [s.cmd, { text: s.text }]));
const text = r => r.out.map(o => o.text).join('');

for (const slug of files.filter(f => !only.length || only.includes(f))) {
  const raw = read(`lessons/${slug}.md`), t = parseTopic(raw), fences = [...raw.split(/^--- task$/m)[0].matchAll(/^```git run([^\n]*)$/gm)].map(m => m[1]);
  if (!t.exercises.length) problems.push(`${slug}: mashq yo'q`);
  if (!/^## Xulosa$/m.test(raw)) problems.push(`${slug}: Xulosa yo'q`);
  let n = 0;
  for (const p of t.parts) {
    if (p.type === 'md') {
      for (const [, l] of p.text.matchAll(/\]\((\/[^)#]+)[^)]*\)/g)) if (!(l.startsWith('/git/') && slugs.includes(l.slice(5))) && !(l.startsWith('/python/') && fs.existsSync(path.join(root, `src/data/pydocs/lessons/${l.slice(8)}.md`))) && l !== '/html-css/github-pages') problems.push(`${slug}: noto'g'ri havola ${l}`);
      if (/^```git \S/m.test(p.text)) problems.push(`${slug}: tanilmagan misol belgisi`);
      const rest = p.text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
      if (/<[a-z/]|&[a-z]+;|`/i.test(rest)) problems.push(`${slug}: matnda ortiqcha belgi: ${rest.match(/.{0,20}(<[a-z/]|&[a-z]+;|`).{0,20}/i)[0]}`);
      continue;
    }
    examples++;
    const flags = fences[n++], { setup, steps } = parseSteps(p.code), vm = start(setup, { clean: p.clean }), bad = [];
    if (show) console.log(`\n=== ${slug} #${n}`);
    for (const s of steps) {
      const r = runStep(vm, s); commands++;
      if (show) console.log(`$ ${s.cmd}\n${text(r)}${r.note ? `  >> ${r.note}` : ''}`);
      if (vm.edit) problems.push(`${slug}: «${s.cmd}» muharrirni ochiq qoldirdi`);
      if (r.code) { bad.push(s.cmd); if (!r.note && text(r)) problems.push(`${slug}: «${s.cmd}» xatosiga izoh yo'q: ${text(r).slice(0, 80)}`); }
    }
    if (bad.length > 0 !== /\berror\b/.test(flags)) problems.push(`${slug} #${n}: ${bad.length ? `kutilmagan xato: ${bad.join(' | ')}` : 'xato chiqishi kerak edi'}`);
    jobs.push([`${slug} #${n}`, flat([...setup, ...steps]), p.clean]);
  }
  for (const [i, x] of t.exercises.entries()) {
    const what = `${slug} mashq ${i + 1}`, clean = x.clean != null, p = parseSteps(x.setup), setup = [...p.setup, ...p.steps]; exercises++;
    const go = src => { const vm = start(setup, { clean }), notes = []; for (const s of parseSteps(src).steps) { const r = runStep(vm, s); if (r.code && !/^(cat|ls|grep|git (diff|show|log|status|check-ignore))\b/.test(s.cmd)) notes.push(`${s.cmd}: ${text(r).slice(0, 100)}`); } return { ...check(vm, x.checks), notes }; };
    try {
      const s = go(x.solution);
      if (!s.passed) problems.push(`${what} yechim o'tmadi: ${s.message}`);
      if (s.notes.length && !/^\s*xato/m.test(x.flags ?? '')) problems.push(`${what} yechimda xato: ${s.notes.join(' | ')}`);
      if (go('').passed) problems.push(`${what}: hech narsa qilmasdan o'tib ketdi`);
      const cases = (k, list = x[k]) => (list ?? '').split(/^-$/m).filter(c => c.trim());
      for (const c of cases('alt')) { const r = go(c); if (!r.passed) problems.push(`${what}: boshqa yo'l o'tmadi (${c.trim().split('\n').at(-1)}): ${r.message}`); }
      for (const c of cases('wrong')) { const r = go(c); if (r.passed) problems.push(`${what}: noto'g'ri yo'l o'tib ketdi: ${c.trim()}`); else if (show) console.log(`${what} xato yo'l «${c.trim().split('\n').at(-1)}» → ${r.message}`); }
      if (!cases('wrong').length) problems.push(`${what}: "--- wrong" yo'q`);
      jobs.push([`${what} yechim`, flat([...setup, ...parseSteps(x.solution).steps]), clean]);
    } catch (e) { problems.push(`${what}: ${e.message}`); }
    if (x.hints.length < 2) problems.push(`${what}: maslahat kam`);
  }
}

if (!only.length) for (const s of sections) {
  if (!fs.existsSync(path.join(dir, `quiz/${s.id}.md`))) { problems.push(`${s.id}: bo'lim testi yo'q`); continue; }
  const qs = parseQuiz(read(`quiz/${s.id}.md`)).map((q, i) => ({ ...q, name: `test ${s.id} #${i + 1}` }));
  questions += qs.length;
  if (s.exam) { for (const o of sections) if (!o.exam && !qs.some(q => o.slugs.includes(q.slug))) problems.push(`imtihon: "${o.id}" bo'limidan savol yo'q`); if (qs.length !== 30) problems.push(`imtihonda ${qs.length} savol`); }
  else for (const x of s.slugs) if (!qs.some(q => q.slug === x)) problems.push(`test ${s.id}: "${x}" bo'yicha savol yo'q`);
  for (const q of qs) {
    if (!(s.exam ? slugs : s.slugs).includes(q.slug)) problems.push(`${q.name}: "${q.slug}" bu bo'limda yo'q`);
    if (!q.question || !q.why) problems.push(`${q.name}: savol matni yoki izoh yo'q`);
    if (q.correct.length !== 1 || new Set([...q.correct, ...q.wrong]).size !== 4) problems.push(`${q.name}: 1 ta to'g'ri va 3 ta har xil noto'g'ri variant kerak`);
  }
  problems.push(...quizBalance([{ id: `test ${s.id}`, questions: qs.filter(q => q.correct.length).map(q => ({ options: [q.correct[0], ...q.wrong], answer: 0 })) }]));
}

// Haqiqiy Git bilan solishtirish: bir vaqtda 8 tadan
await Promise.all(Array.from({ length: 8 }, async () => {
  for (let j; (j = jobs.shift());) for (const b of await compare(j[1], { clean: j[2] })) problems.push(`${j[0]}: haqiqiy Git boshqacha [${b.k}] $ ${b.step}\n--- git\n${b.want}\n--- biz\n${b.got}`);
}));
if (problems.length) { console.log(problems.join('\n')); console.log(`XATO: ${problems.length} ta`); process.exit(1); }
console.log(`OK: ${files.length} mavzu, ${examples} misol (${commands} buyruq), ${exercises} mashq, ${questions} test savoli; hammasi haqiqiy Git bilan bir xil`);
