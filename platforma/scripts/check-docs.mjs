// "Python darslik" bo'limini tekshiradi: har bir misol ishlashi, yechim o'tishi, boshlang'ich kod o'tmasligi kerak.
// Ishga tushirish: npm run test:docs   (python3 >= 3.12; numpy, pandas, pytest, fastapi, httpx kerak)
//   --write — "Kutilgan natija" qismlarini yechim natijasidan qayta yozadi
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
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
  if (!x.exercises.length) problems.push(`${x.slug}: mashq yo'q`);
  x.exercises.forEach((e, i) => {
    for (const k of ['task', 'starter', 'checks', 'solution']) if (!e[k]) problems.push(`${x.slug} #${i + 1}: ${k} yo'q`);
    if (!e.hints.length) problems.push(`${x.slug} #${i + 1}: maslahat yo'q`);
  });
  // Git va ish topish darslarida Python misoli bo'lmasligi tabiiy
  if (!x.parts.some(p => p.type === 'run') && !x.local.length && !['git', 'ishga-tayyorlik'].includes(x.slug)) problems.push(`${x.slug}: ishlaydigan misol yo'q`);
  if (x.parts.some(p => p.type === 'md' && /```python \S/.test(p.text))) problems.push(`${x.slug}: yopilmagan misol`);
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
    for i, e in enumerate(x['exercises']):
        r = run_code(e['solution'], e['checks'], e['stdin'] or '')
        if r['passed'] is not True: fail('YECHIM OTMADI', x['slug'], i + 1, r['error'] or r['message'])
        out.setdefault(x['slug'], []).append(r['out'].strip('\\n').rstrip())
        r = run_code(e['starter'], e['checks'], e['stdin'] or '')
        if r['error']: fail('BOSHLANGICH KOD XATO BERADI', x['slug'], i + 1, r['error'])
        if r['passed'] is True: fail('BOSHLANGICH KOD OTIB KETDI', x['slug'], i + 1)
json.dump(out, open('out.json', 'w', encoding='utf-8'))
sys.exit(bad > 0)
`);
const r = spawnSync('python3', ['run.py', path.join(root, 'src/lessons/python/harness.py')], { cwd: tmp, encoding: 'utf8' });
process.stdout.write(r.stdout + r.stderr);
if (fs.existsSync(path.join(tmp, 'out.json'))) {
  const out = JSON.parse(fs.readFileSync(path.join(tmp, 'out.json'), 'utf8'));
  for (const x of topics) {
    if (x.exercises.every((e, i) => e.expected === out[x.slug]?.[i])) continue;
    if (!process.argv.includes('--write')) { problems.push(`${x.slug}: kutilgan natija yechimnikidan farq qiladi`); continue; }
    const [body, ...rest] = x.raw.split(/^--- (?=\w+$)/m);
    let text = body.trimEnd(), n = -1;
    const close = () => { if (n >= 0) text += `\n--- expected\n${out[x.slug][n]}`; };
    for (const part of rest) {
      if (part.startsWith('expected\n')) continue;
      if (part.startsWith('task\n')) { close(); n++; }
      text += `\n--- ${part.trimEnd()}`;
    }
    close();
    fs.writeFileSync(path.join(dir, 'lessons', `${x.slug}.md`), `${text}\n`);
  }
}

// Brauzerda ishlamaydigan misollar: har biri alohida jarayonda, bir vaqtda 6 tagacha
const queue = topics.flatMap(x => x.local.map((l, i) => ({ ...l, name: `${x.slug} [${i}]`, dir: path.join(tmp, `${x.slug}-${i}`) })));
const localCount = queue.length;
const show = process.argv.includes('--show');
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let job; (job = queue.shift());) {
    fs.mkdirSync(job.dir);
    const file = job.kind === 'pytest' ? 'test_misol.py' : 'misol.py';
    fs.writeFileSync(path.join(job.dir, file), job.code);
    const args = job.kind === 'pytest' ? ['-m', 'pytest', '-q', '-p', 'no:cacheprovider', file] : [file];
    const { code, text } = await new Promise(done => {
      const c = spawn('python3', args, { cwd: job.dir, timeout: 30000 });
      let text = '';
      c.stdout.on('data', d => { text += d; });
      c.stderr.on('data', d => { text += d; });
      c.on('error', e => done({ code: 1, text: String(e) }));
      c.on('close', code => done({ code, text }));
    });
    if (code !== 0) problems.push(`${job.name}: mahalliy misol ishlamadi\n${text}`);
    else if (show) console.log(`## ${job.name}\n${text}`);
  }
}));
fs.rmSync(tmp, { recursive: true, force: true });
problems.forEach(p => console.log(p));
if (r.status !== 0 || problems.length) process.exit(1);
console.log(`OK: ${topics.length} mavzu, ${topics.reduce((n, x) => n + x.parts.filter(p => p.type === 'run').length, 0)} misol (yana ${localCount} ta mahalliy), ${topics.reduce((n, x) => n + x.exercises.length, 0)} mashq`);
