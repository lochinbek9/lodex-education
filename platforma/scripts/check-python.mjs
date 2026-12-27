// Python va AI kurslarini tekshiradi: har bir yechim topshiriqdan o'tishi, boshlang'ich kod esa o'tmasligi kerak.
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

const lessons = [dir, path.join(root, 'src/data/ai')].flatMap(d => fs.readdirSync(d).filter(f => /^m\d+\.md$/.test(f)).sort()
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
problems.push(...quizBalance(lessons.filter(l => l.type === 'quiz')));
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
console.log(`OK: ${lessons.length} dars, ${code.length} amaliy topshiriq, ${count('text')} matn, ${count('quiz')} test`);
