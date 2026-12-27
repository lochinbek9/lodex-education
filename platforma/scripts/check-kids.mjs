// Bolalar darslarini tekshiradi: tuzilma, chizmalar, robot yo'llari, to'plam va mezon mashqlari yechiladimi.
// Ishga tushirish: npm run test:kids
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { quizBalance } from './quiz-balance.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const server = await createServer({ root, configFile: false, logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true } });
const { parseModule } = await server.ssrLoadModule('/src/data/python/parse.js');
const L = await server.ssrLoadModule('/src/lessons/labs/logic.js');
const { FIGURES } = await server.ssrLoadModule('/src/lessons/figures.js');
const { storyHtml } = await server.ssrLoadModule('/src/lessons/story.js');
const bad = [];
const count = {};

function robot(level) {
  const [x, y] = L.findCell(level.map, 'S');
  let front = [{ x, y, d: level.dir }];
  const seen = new Set();
  for (let n = 0; n <= level.max; n++) {
    if (front.some(p => level.map[p.y][p.x] === 'G')) return n;
    front = front.flatMap(p => ['F', 'L', 'R'].map(c => L.robotStep(level.map, p, c))).filter(p => { const k = `${p.x},${p.y},${p.d}`; if (p.crash || seen.has(k)) return false; seen.add(k); return true; });
  }
  return -1;
}
function dataset(c) {
  const score = tr => c.test.filter(t => L.nearestLabel(tr, t.x)?.y === t.y).length;
  if (score(c.train.filter(t => t.on)) === c.test.length) return 'boshidan yechilgan';
  const n = c.train.length;
  for (let a = 1; a < 1 << n; a++) for (let b = 0; b < 1 << n; b++) {
    if (score(c.train.map((t, i) => ({ ...t, y: (t.y + ((b >> i) & 1)) % c.labels.length })).filter((_, i) => (a >> i) & 1)) === c.test.length) return '';
  }
  return 'yechimi yo\'q';
}
const LAB = {
  sort: (c, e) => { c.items.forEach(i => { if (!c.buckets[i.b] || !i.why || !i.t) e(`"${i.t}" to'liq emas`); }); c.buckets.forEach((b, k) => { if (!c.items.some(i => i.b === k)) e(`"${b}" guruhi bo'sh`); }); },
  order: (c, e) => c.rounds.forEach(r => { if (new Set(r.steps).size !== r.steps.length || !r.why) e(r.title); }),
  robot: (c, e) => c.levels.forEach((l, i) => {
    if (new Set(l.map.map(r => r.length)).size !== 1) e(`${i + 1}-bosqich xaritasi notekis`);
    if (robot(l) < 0) e(`${i + 1}-bosqich ${l.max} buyruqda yechilmaydi`);
    if (l.start && (l.start.length > l.max || L.robotRun(l, l.start).end === 'goal')) e(`${i + 1}-bosqich dasturida xato yo'q yoki u uzun`);
  }),
  draw: (c, e) => { if (c.classes.length < 2 || !c.need || !c.tests) e('sozlama'); },
  dataset: (c, e) => { const r = dataset(c); if (r) e(r); },
  nextword: (c, e) => c.starts.forEach(w => { if (!L.nextWords(c.corpus, w).length) e(`"${w}" davomi yo'q`); }),
  pixels: (c, e) => c.rounds.forEach(r => { if (new Set(r.rows.map(x => x.length)).size !== 1 || !r.options[r.a]) e('piksel qatorlari'); }),
  criteria: (c, e) => c.goals.forEach(g => {
    let ok = false;
    const n = c.criteria.length;
    for (let k = 0; k < 6 ** n && !ok; k++) { const w = c.criteria.map((_, i) => Math.floor(k / 6 ** i) % 6), r = L.rankBy(c.items, w); ok = r[0].i === g && r[0].score > r[1].score; }
    if (!ok) e(`${c.items[g].t} birinchi bo'la olmaydi`);
    c.items.forEach(i => { if ((i.d.match(/\d/g) || []).join() !== i.v.join()) e(`${i.t}: izoh va son mos emas`); });
  }),
  prompt: (c, e) => c.targets.forEach(t => { if (t.length !== c.slots.length || t.some((v, i) => !c.slots[i].options[v])) e('namuna'); }),
  profile: (c, e) => c.rounds.forEach(r => { if (!r.data.some(d => d.need) || r.infer.some(x => x.need.some(k => !r.data[k]))) e(r.app); }),
  feed: (c, e) => { if (c.wide > c.topics.length) e('kenglik'); },
  neuron: (c, e) => { let w = [0, 0, 0], n = 0; while (L.neuronGood(w, c.points) < c.points.length && n < 60) { w = L.neuronStep(w, c.points).w; n++; } if (L.neuronGood(w, c.points) < c.points.length) e("neyron 60 qadamda o'rganmadi"); },
  threshold: (c, e) => c.rounds.forEach((r, i) => { const it = c.items[r.set || 0]; if (L.thresholdCost(it, 50, r.cost) === L.bestCost(it, r.cost)) e(`${i + 1}-bosqich boshidan yechilgan`); }),
  cluster: (c, e) => { if (c.points.some(p => p.some(v => v < 0 || v > 10)) || c.rounds.some(r => r.k > 5 || !r.why)) e('nuqtalar'); },
  reward: (c, e) => c.levels.forEach((l, i) => {
    const end = rw => L.greedyPath(l.map, rw, L.trainQ(l.map, rw, L.newQ(l.map), 300, L.seeded(5))).end;
    if (new Set(l.map.map(r => r.length)).size !== 1) e(`${i + 1}-bosqich xaritasi notekis`);
    if (l.edit ? end(l.rewards) === 'goal' : end(l.rewards) !== 'goal') e(`${i + 1}-bosqich boshlang'ich mukofoti: ${end(l.rewards)}`);
    const good = { goal: 10, step: -1, ...('coin' in l.rewards && { coin: 0 }), ...('trap' in l.rewards && { trap: -10 }) };
    if (end(good) !== 'goal') e(`${i + 1}-bosqich to'g'ri mukofot bilan ham yechilmaydi`);
  }),
  noise: (c, e) => c.rounds.forEach((r, i) => { if (new Set(r.rows.map(x => x.length)).size !== 1 || !r.options[r.a] || !r.why) e(`${i + 1}-rasm`); }),
  descent: (c, e) => c.rounds.forEach((r, i) => {
    if (L.descentOk(L.descend(r.start, r.lr, r.steps), r.goal)) e(`${i + 1}-bosqich boshidan yechilgan`);
    const st = r.move ? Array.from({ length: 21 }, (_, k) => k / 2) : [r.start];
    const n = st.flatMap(s => Array.from({ length: 200 }, (_, k) => L.descentOk(L.descend(s, (k + 1) / 100, r.steps), r.goal))).filter(Boolean).length;
    if (n < 10 || !r.why) e(`${i + 1}-bosqich yechimi kam: ${n}`);
  }),
  fit: (c, e) => c.rounds.forEach((r, i) => { const b = L.bestDegree(r.train, r.test, 8), er = d => L.polyErr(L.polyFit(r.train, d), r.test); if (b < 2 || er(1) < er(b) + 0.1 || !r.why) e(`${i + 1}-bosqich darajasi ${b}`); }),
  bpe: (c, e) => { for (let t = 0; t < 40; t++) { const rnd = L.seeded(t + 1); let w = L.bpeStart(c.text); for (let i = 0; i < c.merges; i++) { const p = L.bpePairs(w); if (p[0].n < 2) return e('juftlik kam'); const top = p.filter(x => x.n === p[0].n); w = L.bpeMerge(w, top[Math.floor(rnd() * top.length)]); } if ((c.expect || []).some(x => !w.flat().includes(x))) return e(`kutilgan bo'lak chiqmadi: ${w.map(x => x.join('·')).join(' ')}`); } return undefined; },
  temp: (c, e) => c.goals.forEach((g, i) => { const v = c.words.map(w => w.v), ts = Array.from({ length: 30 }, (_, k) => (k + 1) / 10).filter(t => L.tempOk(v, t, g)); if (!ts.length || ts.length > 20 || !g.why || (!i && ts.includes(1))) e(`${i + 1}-maqsad`); }),
  fair: (c, e) => c.rounds.forEach((r, i) => { let n = 0; for (let a = 0; a <= 100; a += 5) for (let b = 0; b <= 100; b += 5) n += L.fairOk(c.groups, [a, b], r.goal); if (!n || L.fairOk(c.groups, [50, 50], r.goal) || !r.why || !r.hint) e(`${i + 1}-bosqich: ${n} yechim`); }),
  anon: (c, e) => { let n = 0; const go = (lv, i) => { if (i === c.cols.length) { const a = L.kAnon(c.cols, c.rows, lv); if (a.k >= c.k && a.loss <= c.budget) n++; return; } c.cols[i].levels.forEach((_, k) => go([...lv, k], i + 1)); }; go([], 0); if (!n || n > 4 || L.kAnon(c.cols, c.rows, c.cols.map(() => 0)).k > 1 || c.rows.some(r => r.length !== c.cols.length + 1)) e(`${n} yechim`); c.cols.forEach((o, i) => o.levels.forEach(l => l.map && c.rows.forEach(r => { if (!(r[i] in l.map)) e(`${r[i]} uchun guruh yo'q`); }))); },
  project: (c, e) => { if (c.steps.length < 3 || c.fields.some(f => !f.min)) e('qadamlar'); },
};

for (const dir of fs.readdirSync(path.join(root, 'src/data/kids'), { withFileTypes: true }).filter(d => d.isDirectory() && /^b\d+$/.test(d.name))) {
  const ids = new Set();
  for (const f of fs.readdirSync(path.join(root, 'src/data/kids', dir.name)).filter(x => x.endsWith('.md'))) {
    const raw = fs.readFileSync(path.join(root, 'src/data/kids', dir.name, f), 'utf8');
    let mod;
    try { mod = parseModule(f, raw); } catch (err) { bad.push(`${dir.name}/${f}: ${err.message}`); continue; }
    for (const l of mod.lessons) {
      const e = m => bad.push(`${dir.name}/${l.id}: ${m}`);
      count[l.type] = (count[l.type] || 0) + 1;
      if (ids.has(l.id)) e('id takrorlangan');
      ids.add(l.id);
      if (!l.title || !l.minutes) e("sarlavha yoki vaqt yo'q");
      if (l.type === 'quiz') {
        l.questions.forEach((q, i) => { if (q.options.length < 3 || q.answer < 0 || !q.why || new Set(q.options).size !== q.options.length) e(`${i + 1}-savol`); });
        bad.push(...quizBalance([l]));
        if (new Set(l.questions.map(q => q.answer)).size < 2) e('javoblar bir xil joyda');
      } else if (l.type === 'match') { if (!l.intro || l.pairs.length < 4 || l.pairs.some(p => !p.right)) e('juftliklar'); }
      else if (l.type === 'lab') { if (!LAB[l.kind]) e(`noma'lum mashq: ${l.kind}`); else { count[l.kind] = (count[l.kind] || 0) + 1; LAB[l.kind](l.config, e); } }
      else if (l.type === 'code') { if (!l.task || !l.solution || !l.checks) e('kod darsi'); } // yechimlarni check-python.mjs tekshiradi
      else if (l.type !== 'story' || !l.body) e('tur yoki matn');
      for (const [, n] of (l.body || '').matchAll(/^\[\[(.+)\]\]$/gm)) if (!FIGURES[n]) e(`chizma yo'q: ${n}`);
      if (l.body && /<p>@\w/.test(storyHtml(l.body))) e('suhbat qatori tanilmadi');
    }
  }
}
// Chizma tanuvchi model: aylana va uchburchakni ajratishi kerak
const ring = (cx, cy, r) => [Array.from({ length: 25 }, (_, i) => [cx + r * Math.cos(i / 4), cy + r * Math.sin(i / 4)])];
const tri = (cx, cy, r) => [[[cx, cy - r], [cx + r, cy + r], [cx - r, cy + r], [cx, cy - r]]];
const ex = [ring(0.5, 0.5, 0.3), ring(0.3, 0.4, 0.1), ring(0.6, 0.6, 0.2)].map(s => ({ y: 0, grid: L.drawingToGrid(s) })).concat([tri(0.5, 0.5, 0.3), tri(0.3, 0.4, 0.1), tri(0.6, 0.6, 0.2)].map(s => ({ y: 1, grid: L.drawingToGrid(s) })));
if (!(L.classifyDrawing(ex, L.drawingToGrid(ring(0.7, 0.3, 0.15)), 2)[0] > 0.6 && L.classifyDrawing(ex, L.drawingToGrid(tri(0.7, 0.3, 0.15)), 2)[1] > 0.6)) bad.push('chizma modeli shakllarni ajratmadi');

// "12 ta loyiha" kitobi: tuzilish, havolalar, ballar, kodlarning haqiqiy natijasi va PDF nusxasi
const { BOOK, PROJECTS, loadProject } = await server.ssrLoadModule('/src/data/kids/loyihalar/index.js');
const { parseProject } = await server.ssrLoadModule('/src/data/kids/loyihalar/render.js');
const { TOPICS } = await server.ssrLoadModule('/src/data/pydocs/index.js');
const dir = path.join(root, 'src/data/kids/loyihalar');
const slugs = new Set(PROJECTS.map(p => p.slug));
if (fs.readdirSync(dir).filter(f => f.endsWith('.md')).length !== slugs.size + 1) bad.push("loyihalar: fayl va ro'yxat mos emas");
for (const p of PROJECTS) {
  const e = m => bad.push(`loyiha/${p.slug}: ${m}`);
  const md = await loadProject(p.slug), doc = parseProject(md), all = doc.parts.map(x => x.html || '').join('') + doc.teacher;
  if (!doc.teacher || (p.part < 3 && ['## Sinaymiz', "## O'ylab ko'ring", '## Davom ettiring', '## Kerak bo'].some(h => !md.includes(h)))) e("bo'lim yetishmaydi");
  if (/\[\[|undefined|```/.test(all)) e("chizma yoki kod bo'lagi ochilmadi");
  if ((md.match(/^```python$/gm) || []).length !== doc.parts.filter(x => x.code).length) e('kodning natijasi yozilmagan');
  for (const [, l] of md.matchAll(/\]\(([^)]+)\)/g)) if (!(l.startsWith('/python/') ? TOPICS.some(x => x.slug === l.slice(8)) : slugs.has(l.replace('/bolalar/loyihalar/', '')))) e(`havola yo'q: ${l}`);
  for (const x of doc.parts.filter(y => y.code)) {
    const r = spawnSync('python3', ['-W', 'error', '-c', x.code], { encoding: 'utf8' });
    count.loyihaKodi = (count.loyihaKodi || 0) + 1;
    if (r.stdout.trimEnd() !== x.out) e(`natija mos emas:\n${r.stdout}${r.stderr}`);
  }
  const rubric = md.match(/\| Mezon \| Ball \|\n\| ---[^\n]*\n((?:\|.*\n)+)/);
  if (rubric && !md.includes(`**Jami: ${[...rubric[1].matchAll(/\| (\d+) \|/g)].reduce((a, x) => a + +x[1], 0)} ball.**`)) e("ballar yig'indisi");
}
for (const x of ['pdf', 'jpg']) if (!fs.existsSync(path.join(root, 'public/kitoblar', `${BOOK.file}.${x}`))) bad.push(`kitob fayli yo'q: ${x} (npm run book)`);

await server.close();
bad.forEach(b => console.log(b));
if (bad.length) process.exit(1);
console.log('OK:', JSON.stringify(count));
