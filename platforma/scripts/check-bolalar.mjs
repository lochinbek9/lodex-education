// Bolalar Python kursini tekshiradi: misollar xatosiz chizadi, yechim o'tadi, boshlang'ich kod o'tmaydi, tayyor rasmlar kodga mos.
// Ishga tushirish: npm run test:bolalar            rasm/mN.json ni qayta yozish: npm run test:bolalar -- --write
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { quizBalance } from './quiz-balance.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'src/data/kidspy'), write = process.argv.includes('--write');
const server = await createServer({ root, configFile: false, logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true } });
const { parseModule } = await server.ssrLoadModule('/src/data/python/parse.js');
const { FIGURES } = await server.ssrLoadModule('/src/lessons/figures.js');
const { COLORS, outside } = await server.ssrLoadModule('/src/lessons/turtle/stage.js');
await server.close();

const bad = [], jobs = [], all = [];
const files = fs.readdirSync(dir).filter(f => /^m\d+\.md$/.test(f)).sort((a, b) => parseInt(a.slice(1), 10) - parseInt(b.slice(1), 10));
for (const f of files) for (const l of parseModule(f, fs.readFileSync(path.join(dir, f), 'utf8')).lessons) {
  all.push(l);
  const n = f.match(/\d+/)[0];
  if (!l.id.startsWith(`kp${n}-`) || !l.title || !l.minutes) bad.push(`${l.id}: sarlavha`);
  if (l.type !== 'turtle') continue;
  for (const k of ['task', 'checks', 'solution']) if (!l[k]) bad.push(`${l.id}: ${k} yo'q`);
  if (l.hints.length < 2 || !l.chips.length) bad.push(`${l.id}: maslahat yoki tugmalar kam`);
  for (const [, x] of l.body.matchAll(/^\[\[([\w-]+)\]\]$/gm)) if (!FIGURES[x]) bad.push(`${l.id}: chizma yo'q: ${x}`);
  if (!/^\[\[/m.test(l.body)) bad.push(`${l.id}: tushuntiruvchi rasm yo'q`);
  const misol = [...l.body.matchAll(/^```python chiz\n([\s\S]*?)^```$/gm)].map(m => m[1]);
  if (!misol.length) bad.push(`${l.id}: misol yo'q`);
  const checks = `_yechim = ${JSON.stringify(l.solution)}\n${l.checks}`;
  jobs.push({ m: n, id: l.id, misol, solution: l.solution, starter: l.starter, checks, stdin: l.stdin || '' });
}
bad.push(...quizBalance(all.filter(l => l.type === 'quiz')));

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bolalar-'));
fs.writeFileSync(path.join(tmp, 'jobs.json'), JSON.stringify(jobs));
fs.writeFileSync(path.join(tmp, 'run.py'), `import json, sys
exec(open(sys.argv[1], encoding='utf-8').read())
P = open(sys.argv[2], encoding='utf-8').read()
bad, out = [], {}
def r(kod, checks='', stdin=''): return run_code(kod, checks, stdin, prelude=P)
LIVE = __import__('re').compile(r'\\brandom\\b|\\binput\\(|\\btanla\\(')
for j in json.load(open('jobs.json', encoding='utf-8')):
    misol = []
    for i, k in enumerate(j['misol']):
        x = r(k)
        if x['error']: bad.append(f"{j['id']}: {i + 1}-misol: {x['error']}")
        misol.append(None if LIVE.search(k) else json.loads(x['yol']))   # tasodif va savol: rasm oldindan tayyorlanmaydi
    s = r(j['solution'], j['checks'], j['stdin'])
    if s['passed'] is not True: bad.append(f"{j['id']}: yechim otmadi: {s['error'] or s['message']}")
    b = r(j['starter'], j['checks'], j['stdin'])
    if b['passed'] is True or b['error']: bad.append(f"{j['id']}: boshlangich kod: {b}")
    out.setdefault(j['m'], {})[j['id']] = {'misol': misol, 'namuna': [v for v in json.loads(s['yol']) if v[0] != 'v']}
# Bolalar ko'p qiladigan xatolar: maslahat aniq bo'lishi kerak
XATO = [('Oldinga(100)', 'oldinga(100)'), ('oldinga 100', 'qavs kerak'), ('oldinga(100', 'yopilmagan'), ('oldinga', 'qavs kerak'), ('oldinga()', 'bitta son'),
        ('oldinga("100")', "qo'shtirnoqsiz"), ('rang(qizil)', "qo'shtirnoq"), ('rang("qizl")', '«qizil»'), ('rang("qizil)', "Qo'shtirnoq yopilmagan"), ('oldnga(5)', 'oldinga(100)'),
        ('toldir("sariq")', 'shakl chizing'), ('while True:\\n    ongga(1)', 'charchadi'), ('kotar(1)', "bo'sh"), ('oldinga(100))', 'Ortiqcha qavs'),
        ('for i in range(4)\\n    oldinga(5)', 'ikki nuqta'), ('for i in range(4):\\noldinga(5)', '4 ta'), ('if 1 = 2:\\n    oldinga(5)', '=='), ('  oldinga(5)', 'ortiqcha ichkariga'),
        ('rang = "qizil"\\nrang("qizil")', 'boshqa nom'), ('print("a" + 5)', 'str('), ('joyga(5)', 'ikkita son')]
for kod, kerak in XATO:
    e = r('ongga(90)\\n' + kod)['error']
    if not e or kerak not in e['hint'] or (e['line'] or 0) < 2: bad.append(f'xato maslahati: {kod!r}: {e}')
# Boshqa yo'l bilan chizilgan to'g'ri rasm ham qabul qilinadi, boshqa rasm esa yo'q
K = '_yechim = "for i in range(4):\\\\n    oldinga(100)\\\\n    ongga(90)"\\nmos()'
for kod, javob in (('for i in range(4):\\n    chapga(90)\\n    oldinga(50)\\n    oldinga(50)', True), ('for i in range(4):\\n    oldinga(90)\\n    ongga(90)', False),
                   ('for i in range(3):\\n    oldinga(100)\\n    ongga(120)', False), ('', False), ('rang("qizil")\\nkotar()\\noldinga(40)\\ntushir()\\nfor i in range(4):\\n    orqaga(100)\\n    ongga(90)', True)):
    if (r(kod, K)['passed'] is True) != javob: bad.append(f'mos(): {kod!r}: {r(kod, K)}')
json.dump({'bad': bad, 'out': out, 'rang': list((lambda n: (exec(P, n), n)[1])({})['_RANG'].items())}, open('out.json', 'w'), ensure_ascii=False)
`);
const r = spawnSync('python3', ['run.py', path.join(root, 'src/lessons/python/harness.py'), path.join(root, 'src/lessons/turtle/toshbaqa.py')], { cwd: tmp, encoding: 'utf8' });
if (r.status !== 0) { console.log(r.stdout + r.stderr); process.exit(1); }
const res = JSON.parse(fs.readFileSync(path.join(tmp, 'out.json'), 'utf8'));
fs.rmSync(tmp, { recursive: true, force: true });
bad.push(...res.bad);
if (JSON.stringify(res.rang) !== JSON.stringify(Object.entries(COLORS))) bad.push('ranglar: toshbaqa.py va stage.js har xil');
for (const [m, rasm] of Object.entries(res.out)) {
  for (const [id, x] of Object.entries(rasm)) for (const e of [...x.misol.filter(Boolean), x.namuna]) if (outside(e)) bad.push(`${id}: rasm maydondan chiqib ketgan`);
  const file = path.join(dir, `rasm/m${m}.json`), text = `${JSON.stringify(rasm)}\n`;
  if (write) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); }
  else if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== text) bad.push(`rasm/m${m}.json eskirgan: npm run test:bolalar -- --write`);
}
bad.forEach(x => console.log(x));
if (bad.length) process.exit(1);
console.log(`OK: ${files.length} modul, ${all.length} dars, ${jobs.reduce((n, j) => n + j.misol.length, 0)} misol, ${jobs.length} chizish vazifasi, 21 xato maslahati`);
process.exit(0);
