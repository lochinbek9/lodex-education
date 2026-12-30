// SQL kursini (/sql) tekshiradi: har misol ishlaydi, yechim o'tadi, boshlang'ich kod va qo'lda yozilgan javob o'tmaydi.
// npm run test:sql [mavzu…]   --write — "Kutilgan natija" jadvalini yechim natijasidan qayta yozadi
// Misol belgilari: ```sql run rows=5 — oxirgi natijada 5 qator bo'lsin;  error — ataylab xato (o'zbekcha izohi ham bo'lishi shart);  note — ogohlantirish chiqadi.
// Koddagi "-- → qiymat" izohi: shu satrdagi SELECT ning birinchi katagi.
import fs from 'node:fs';
import path from 'node:path';
import initSqlJs from 'sql.js';
import { SEED, TABLES, VARIANT } from '../src/data/sqldocs/baza.js';
import { runSql } from '../src/lessons/sql/engine.js';
import { parseTopic } from '../src/data/pydocs/parse.js';
import { parseQuiz } from '../src/data/pydocs/quiz.js';
import { quizBalance } from './quiz-balance.mjs';

const SQL = await initSqlJs({ useOldExtensionFunctions: false });
const root = path.resolve(import.meta.dirname, '..'), dir = path.join(root, 'src/data/sqldocs'), read = f => fs.readFileSync(path.join(dir, f), 'utf8');
const write = process.argv.includes('--write'), only = process.argv.slice(2).filter(a => !a.startsWith('-'));
const sections = read('index.js').split(/^ {4}id: '/m).slice(1).map(s => ({ id: s.slice(0, s.indexOf("'")), exam: /exam: true/.test(s), slugs: [...s.matchAll(/^ {6}\['([\w-]+)'/gm)].map(m => m[1]) }));
const slugs = sections.flatMap(s => s.slugs), files = fs.readdirSync(path.join(dir, 'lessons')).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3));
const problems = [], names = TABLES.flatMap(t => [t.name, ...t.cols.map(c => c[0])]);
let examples = 0, exercises = 0, questions = 0;

// Bazaning o'zi: tashqi kalitlar to'g'ri, summa qatorlardan chiqadi
for (const [name, more] of [['baza', ''], ["o'zgargan baza", VARIANT]]) {
  const db = new SQL.Database(); db.run(`PRAGMA foreign_keys = ON; ${SEED} ${more}`);
  if (db.exec('PRAGMA foreign_key_check').length) problems.push(`${name}: tashqi kalit buzilgan`);
  if (db.exec('SELECT 1 FROM buyurtmalar b WHERE summa <> (SELECT sum(soni * narx) FROM buyurtma_qatorlari WHERE buyurtma_id = b.id)').length) problems.push(`${name}: summa qatorlarga mos emas`);
}
if (!only.length) {
  for (const s of slugs) if (!files.includes(s)) problems.push(`${s}: dars fayli yo'q`);
  for (const f of files) if (!slugs.includes(f)) problems.push(`${f}: index.js da yo'q`);
  const card = Number(fs.readFileSync(path.join(root, 'src/data/tracks.js'), 'utf8').match(/ns: 'sqldocs', topics: (\d+)/)?.[1]);
  if (card !== slugs.length) problems.push(`tracks.js: kartochkada ${card} mavzu, aslida ${slugs.length}`);
}

const cell = v => (v == null ? 'NULL' : String(v).replace(/\|/g, '\\|'));
const table = t => [`| ${t.columns.map(cell).join(' | ')} |`, `|${t.columns.map((_, i) => (t.rows.length && t.rows.every(r => r[i] == null || typeof r[i] === 'number') ? ' ---: |' : ' --- |')).join('')}`, ...t.rows.map(r => `| ${r.map(cell).join(' | ')} |`)].join('\n');
const final = r => r.tables.filter(t => t.columns).at(-1);
// Javobni ko'chirib qo'ygan "yechim": natija to'g'ri, so'rov emas
const lit = v => (v == null ? 'NULL' : typeof v === 'number' ? v : `'${v.replace(/'/g, "''")}'`);
const fake = t => (t.rows.length ? t.rows.map((r, k) => `SELECT ${r.map((v, i) => `${lit(v)}${k ? '' : ` AS "${t.columns[i]}"`}`).join(', ')}`).join('\nUNION ALL ') : 'SELECT 1 WHERE 0');

for (const slug of files.filter(f => !only.length || only.includes(f))) {
  let raw = read(`lessons/${slug}.md`);
  const t = parseTopic(raw), fences = [...raw.matchAll(/^```sql run([^\n]*)$/gm)].map(m => m[1]);
  if (!t.exercises.length) problems.push(`${slug}: mashq yo'q`);
  if (!/^## Xulosa$/m.test(raw)) problems.push(`${slug}: Xulosa yo'q`);
  let n = 0;
  for (const p of t.parts) {
    if (p.type === 'md') {
      for (const [, l] of p.text.matchAll(/\]\((\/[^)#]+)[^)]*\)/g)) if (!(l.startsWith('/sql/') && slugs.includes(l.slice(5)))) problems.push(`${slug}: noto'g'ri havola ${l}`);
      if (/^```sql \S/m.test(p.text)) problems.push(`${slug}: tanilmagan misol belgisi`);
      const rest = p.text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
      if (/<[a-z/]|&[a-z]+;|`/i.test(rest)) problems.push(`${slug}: matnda ortiqcha belgi: ${rest.match(/.{0,20}(<[a-z/]|&[a-z]+;|`).{0,20}/i)[0]}`);
      continue;
    }
    const flags = fences[n++], r = runSql(SQL, { src: p.code }), what = `${slug}: misol «${p.code.split('\n').find(l => !l.startsWith('--')).slice(0, 60)}»`;
    examples++;
    if (p.error) { if (!r.error) problems.push(`${what}: xato chiqishi kerak edi`); else if (!r.error.hint) problems.push(`${what}: xatoga izoh yo'q: ${r.error.msg}`); if (process.argv.includes('--xato')) console.log(`${what}\n   ${r.error?.line}-satr: ${r.error?.msg}\n   ${r.error?.hint}`); continue; }
    if (r.error) { problems.push(`${what}: ${r.error.msg}`); continue; }
    if (/\bnote\b/.test(flags) !== r.notes.length > 0) problems.push(`${what}: ogohlantirish ${r.notes.length ? `kutilmagan edi: ${r.notes[0]}` : 'chiqmadi'}`);
    const rows = flags.match(/rows=(\d+)/)?.[1], last = final(r);
    if (rows != null ? last?.total !== Number(rows) : last && !last.total) problems.push(`${what}: ${last?.total} qator chiqdi${rows != null ? `, ${rows} kutilgan edi` : ''}`);
    // Izohdagi qiymatlar: satr tugaguncha bajarilgan oxirgi SELECT
    for (const m of p.code.matchAll(/-- → (.+)$/gm)) {
      const one = final(runSql(SQL, { src: p.code.slice(0, m.index) })), want = m[1].trim(), got = one.rows[0].map(cell).join(', ');
      if (got !== want) problems.push(`${what}: izohda ${want}, aslida ${got}`);
    }
  }
  for (const [i, x] of t.exercises.entries()) {
    const what = `${slug} #${i + 1}`; exercises++;
    const run = src => runSql(SQL, { src, solution: x.solution, checks: x.checks || '' });
    let s;
    try { s = run(x.solution); } catch (e) { problems.push(`${what}: ${e.message}`); continue; }
    if (!s.passed) { problems.push(`${what} yechim: ${s.error?.msg || s.message}`); continue; }
    // Teng qiymatlarda tartib tasodifiy bo'lmasin: qatorlar teskari o'qilganda ham yechim o'tishi kerak
    const rev = runSql(SQL, { src: `PRAGMA reverse_unordered_selects(1); ${x.solution}`, solution: x.solution, checks: (x.checks || '').replace(/^(kerak|mumkinemas) .*$/gm, '') });
    if (!rev.passed) problems.push(`${what}: tartib tasodifga bog'liq: ${rev.error?.msg || rev.message}`);
    const st = run(x.starter);
    if (st.passed) problems.push(`${what}: boshlang'ich kod o'tib ketdi`);
    if (st.error && !st.error.hint) problems.push(`${what} boshlang'ich: izohsiz xato ${st.error.msg}`);
    const res = final(s);
    if (!/^keyin /m.test(x.checks || '') && run(fake(res)).passed) problems.push(`${what}: qo'lda yozilgan javob o'tib ketdi`);
    if (!res.total) problems.push(`${what}: natija bo'sh`);
    let top = x.solution; while (/\([^()]*\)/.test(top)) top = top.replace(/\([^()]*\)/g, '');
    const keyin = /^keyin /m.test(x.checks || '');
    if (!keyin && /\btartib/.test(x.checks || '') !== /order by/i.test(top)) problems.push(`${what}: "tartib" va ORDER BY mos emas`);
    if (x.hints.length < 2) problems.push(`${what}: maslahat kam`);
    const want = table(res);
    if (x.expected !== want) {
      if (!write) problems.push(`${what}: kutilgan natija eskirgan (--write)`);
      else {
        const parts = raw.split(/^(?=--- task$)/m), at = i + 1;
        parts[at] = /^--- expected$/m.test(parts[at]) ? parts[at].replace(/^--- expected\n[\s\S]*?(?=^--- |$(?![\s\S]))/m, () => `--- expected\n${want}\n`) : parts[at].replace(/^--- hints$/m, () => `--- expected\n${want}\n--- hints`);
        raw = parts.join(''); fs.writeFileSync(path.join(dir, `lessons/${slug}.md`), raw);
      }
    }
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
    // Savoldagi kod ishga tushadi, bitta qiymat chiqarsa, u to'g'ri javob bilan solishtiriladi
    const code = q.question.match(/^```sql\n([\s\S]*?)^```$/m)?.[1];
    if (code) { const r = runSql(SQL, { src: code }), x = !r.error && final(r); if (x?.total === 1 && x.columns.length === 1 && cell(x.rows[0][0]) !== q.correct[0].replace(/`/g, '')) problems.push(`${q.name}: javob ${q.correct[0]}, aslida ${cell(x.rows[0][0])}`); }
  }
  problems.push(...quizBalance([{ id: `test ${s.id}`, questions: qs.filter(q => q.correct.length).map(q => ({ options: [q.correct[0], ...q.wrong], answer: 0 })) }]));
}
if (problems.length) { console.log(problems.join('\n')); console.log(`XATO: ${problems.length} ta`); process.exit(1); }
console.log(`OK: ${files.length} mavzu, ${examples} misol, ${exercises} mashq, ${questions} test savoli (${names.length} nom)`);
