// AI kursi, bolalar kurslaridagi kod darslari va mentor qo'llanmalarini tekshiradi (Python kursi: npm run test:docs): har bir yechim topshiriqdan o'tishi, boshlang'ich kod esa o'tmasligi kerak.
// Ishga tushirish: npm run test:python   (python3 >= 3.10, numpy va scikit-learn kerak)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { quizBalance } from './quiz-balance.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'src/data/python');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pykurs-'));
// Node JSON importi Vite'dagidan farq qiladi, shuning uchun parserni moslab yuklaymiz
const src = fs.readFileSync(path.join(dir, 'parse.js'), 'utf8')
  .replace(/^import SO_TITLES.*$/m, `const SO_TITLES = ${fs.readFileSync(path.join(dir, 'so-titles.json'), 'utf8')};`);
fs.writeFileSync(path.join(tmp, 'parse.mjs'), src);
const { parseModule } = await import(path.join(tmp, 'parse.mjs'));

const lessons = [path.join(root, 'src/data/ai')].flatMap(d => fs.readdirSync(d).filter(f => /^m\d+\.md$/.test(f)).sort()
  .flatMap(f => parseModule(f, fs.readFileSync(path.join(d, f), 'utf8')).lessons));
// Bolalar kurslaridagi kod darslari ham shu yerda tekshiriladi (qolgan turlari check-kids.mjs da)
const kids = path.join(root, 'src/data/kids');
for (const d of fs.readdirSync(kids).filter(x => /^b\d+$/.test(x))) for (const f of fs.readdirSync(path.join(kids, d))) lessons.push(...parseModule(f, fs.readFileSync(path.join(kids, d, f), 'utf8')).lessons.filter(l => l.type === 'code'));
const problems = [];
const ids = new Set();
for (const l of lessons) {
  if (ids.has(l.id)) problems.push(`${l.id}: id takrorlangan`);
  ids.add(l.id);
  if (!l.title || !l.minutes) problems.push(`${l.id}: sarlavha yoki vaqt yo'q`);
  if (l.type === 'quiz') l.questions.forEach((q, i) => { if (q.options.length !== 4 || q.answer < 0) problems.push(`${l.id}: ${i + 1}-savol noto'g'ri`); });
  else if (l.type === 'text') { if (!l.body) problems.push(`${l.id}: matn yo'q`); }
  else {
    for (const k of ['body', 'task', 'checks', 'solution']) if (!l[k]) problems.push(`${l.id}: ${k} yo'q`);
    if (!l.hints.length) problems.push(`${l.id}: maslahat yo'q`);
    for (const s of l.so) if (!s.title || !s.note) problems.push(`${l.id}: Stack Overflow savoli ${s.id} to'liq emas`);
  }
}
// AI kursining har darsida o'z maqsadi bor, takrorlanmaydi
const goals = new Map();
for (const l of lessons.filter(x => /^ai\d+-/.test(x.id))) {
  if (!l.goal || l.goal.length < 40 || l.goal.length > 170 || !l.goal.endsWith('.')) problems.push(`${l.id}: maqsad yo'q yoki uzunligi mos emas`);
  if (goals.has(l.goal)) problems.push(`${l.id}: maqsad ${goals.get(l.goal)} bilan bir xil`);
  goals.set(l.goal, l.id);
}
problems.push(...quizBalance(lessons.filter(l => l.type === 'quiz')));

// Mentor qo'llanmalari: modullari, dars soni va mashg'ulotlar yig'indisi kursga mos, havolalari bor, kodlari yozilgan natijani beradi
const mavzular = new Set([...fs.readFileSync(path.join(root, 'src/data/pydocs/index.js'), 'utf8').matchAll(/^\s+\['([a-z0-9-]+)',/gm)].map(m => m[1]));
let namuna = 0;
for (const [slug, prefix] of [['python', 'py'], ['ai-noldan', 'ai']]) {
  const md = fs.readFileSync(path.join(root, `src/data/mentor/${slug}.md`), 'utf8');
  const err = m => problems.push(`mentor/${slug}: ${m}`);
  // Python kursi mavzulardan iborat: qo'llanmasi ulardan 8 bosqichli yo'l tuzadi
  const py = slug === 'python', own = lessons.filter(l => new RegExp(`^${prefix}\\d+-`).test(l.id)), modules = py ? 8 : new Set(own.map(l => l.id.split('-')[0])).size;
  const [, m, d] = md.match(/Kursda (\d+) modul, (\d+) dars bor/) || [], [, meets] = md.match(/Reja (\d+) mashg'ulotga/) || [];
  if (py) { if (+md.match(/Kursda (\d+) mavzu bor/)?.[1] !== mavzular.size) err(`kursda ${mavzular.size} mavzu bor`); }
  else if (+m !== modules || +d !== own.length) err(`kursda ${modules} modul, ${own.length} dars bor`);
  const plan = [...md.matchAll(/^\| \d+\. [^|]+\| (\d+) \|/gm)].map(x => +x[1]);
  if (plan.length !== modules || plan.reduce((a, b) => a + b, 0) !== +meets) err("mashg'ulotlar jadvali umumiy songa mos emas");
  if ([...md.matchAll(/^## (\d+)\. /gm)].map(x => x[1]).join() !== Array.from({ length: modules }, (_, i) => i + 1).join()) err("bo'limlar modullarga mos emas");
  for (const [, link] of md.matchAll(/\]\(([^)]+)\)/g)) if (link !== '/python' && !(link.startsWith('/python/') && mavzular.has(link.slice(8)))) err(`havola yo'q: ${link}`);
  for (const [, table] of md.matchAll(/\| Mezon \| Ball [^\n]*\n\| ---[^\n]*\n((?:\|.*\n)+)/g)) {
    const sum = [...table.matchAll(/^\| [^|]+\| (\d+) \|/gm)].reduce((a, x) => a + +x[1], 0);
    if (!md.includes(`**Baholash, ${sum} ball**`)) err(`mezonlar yig'indisi ${sum}`);
  }
  const blocks = md.split('```python\n').slice(1);
  for (const b of blocks) {
    const [, kod, natija] = b.match(/^([\s\S]*?)```\n\n```text\n([\s\S]*?)```/) || [];
    if (!kod) { err("kodning natijasi yozilmagan"); continue; }
    const res = spawnSync('python3', ['-c', kod], { cwd: tmp, encoding: 'utf8' });
    namuna++;
    if (res.stdout !== natija) err(`natija mos emas:\n${kod}\n${res.stdout}${res.stderr}`);
  }
}
const count = t => lessons.filter(l => l.type === t).length;
const code = lessons.filter(l => l.type === 'code');
fs.writeFileSync(path.join(tmp, 'lessons.json'), JSON.stringify(code));
fs.writeFileSync(path.join(tmp, 'run.py'), `import json, sys
exec(open(sys.argv[1], encoding='utf-8').read())
bad = 0
for l in json.load(open('lessons.json', encoding='utf-8')):
    r = run_code(l['solution'], l['checks'], l['stdin'] or '')
    if r['passed'] is not True:
        bad += 1; print('YECHIM OTMADI', l['id'], r['error'] or r['message'])
    r = run_code(l['starter'], l['checks'], l['stdin'] or '')
    if r['passed'] is True:
        bad += 1; print('BOSHLANGICH KOD OTIB KETDI', l['id'])
sys.exit(bad > 0)
`);
const r = spawnSync('python3', ['run.py', path.join(root, 'src/lessons/python/harness.py')], { cwd: tmp, encoding: 'utf8' });
process.stdout.write(r.stdout + r.stderr);
problems.forEach(p => console.log(p));
fs.rmSync(tmp, { recursive: true, force: true });
if (r.status !== 0 || problems.length) process.exit(1);
console.log(`OK: ${lessons.length} dars, ${code.length} amaliy topshiriq, ${count('text')} matn, ${count('quiz')} test, ${namuna} mentor namunasi`);
