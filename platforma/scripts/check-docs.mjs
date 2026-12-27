// "Python darslik" bo'limini tekshiradi: har bir misol ishlashi, yechim o'tishi, boshlang'ich kod o'tmasligi kerak.
// Ishga tushirish: npm run test:docs   (python3 >= 3.10, numpy va pandas kerak)
//   --write — "Kutilgan natija" qismlarini yechim natijasidan qayta yozadi
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parseTopic } from '../src/data/pydocs/parse.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'src/data/pydocs');
const slugs = [...fs.readFileSync(path.join(dir, 'index.js'), 'utf8').matchAll(/^ {6}\['([\w-]+)'/gm)].map(m => m[1]);
const files = fs.readdirSync(path.join(dir, 'lessons')).map(f => f.replace(/\.md$/, ''));
const problems = [];
for (const s of slugs) if (!files.includes(s)) problems.push(`${s}: dars fayli yo'q`);
for (const f of files) if (!slugs.includes(f)) problems.push(`${f}: index.js da yo'q`);

const topics = slugs.filter(s => files.includes(s)).map(slug => ({ slug, raw: fs.readFileSync(path.join(dir, 'lessons', `${slug}.md`), 'utf8') }))
  .map(x => ({ ...x, ...parseTopic(x.raw) }));
for (const x of topics) {
  for (const k of ['task', 'starter', 'checks', 'solution']) if (!x[k]) problems.push(`${x.slug}: ${k} yo'q`);
  if (!x.hints.length) problems.push(`${x.slug}: maslahat yo'q`);
  if (!x.parts.some(p => p.type === 'run')) problems.push(`${x.slug}: ishlaydigan misol yo'q`);
  if (x.parts.some(p => p.type === 'md' && p.text.includes('```python run'))) problems.push(`${x.slug}: yopilmagan misol`);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pydocs-'));
fs.writeFileSync(path.join(tmp, 'topics.json'), JSON.stringify(topics));
fs.writeFileSync(path.join(tmp, 'run.py'), `import json, sys
exec(open(sys.argv[1], encoding='utf-8').read())
bad, out = 0, {}
def fail(*a):
    global bad
    bad += 1; print(*a, file=sys.stderr)
for x in json.load(open('topics.json', encoding='utf-8')):
    for i, p in enumerate(x['parts']):
        if p['type'] != 'run': continue
        r = run_code(p['code'], '', p['stdin'] or '')
        if bool(r['error']) != p['error']: fail('MISOL', x['slug'], i, r['error'] or 'xato kutilgan edi')
        if not r['out'].strip() and not p['error']: fail('MISOL natijasiz', x['slug'], i)
    r = run_code(x['solution'], x['checks'], x['stdin'] or '')
    if r['passed'] is not True: fail('YECHIM OTMADI', x['slug'], r['error'] or r['message'])
    out[x['slug']] = r['out'].strip('\\n').rstrip()
    r = run_code(x['starter'], x['checks'], x['stdin'] or '')
    if r['error']: fail('BOSHLANGICH KOD XATO BERADI', x['slug'], r['error'])
    if r['passed'] is True: fail('BOSHLANGICH KOD OTIB KETDI', x['slug'])
json.dump(out, open('out.json', 'w', encoding='utf-8'))
sys.exit(bad > 0)
`);
const r = spawnSync('python3', ['run.py', path.join(root, 'src/lessons/python/harness.py')], { cwd: tmp, encoding: 'utf8' });
process.stdout.write(r.stdout + r.stderr);
if (fs.existsSync(path.join(tmp, 'out.json'))) {
  const out = JSON.parse(fs.readFileSync(path.join(tmp, 'out.json'), 'utf8'));
  for (const x of topics) {
    if (out[x.slug] === x.expected) continue;
    if (!process.argv.includes('--write')) { problems.push(`${x.slug}: kutilgan natija yechimnikidan farq qiladi`); continue; }
    const base = x.raw.replace(/^--- expected\n[\s\S]*?(?=^--- |(?![\s\S]))/m, '').trimEnd();
    fs.writeFileSync(path.join(dir, 'lessons', `${x.slug}.md`), `${base}\n--- expected\n${out[x.slug]}\n`);
  }
}
fs.rmSync(tmp, { recursive: true, force: true });
problems.forEach(p => console.log(p));
if (r.status !== 0 || problems.length) process.exit(1);
console.log(`OK: ${topics.length} mavzu, ${topics.reduce((n, x) => n + x.parts.filter(p => p.type === 'run').length, 0)} misol, ${topics.length} mashq`);
