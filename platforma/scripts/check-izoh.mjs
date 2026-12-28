// «Tushunmadim» izohlarini tekshiradi: har darsda bor-yo'qligi, tuzilishi va keltirilgan xabarlar kodda haqiqatan borligi
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const store = {};
globalThis.localStorage = { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = v; }, removeItem: k => { delete store[k]; } };
const server = await createServer({ root, logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true } });
const { findCourse, courseLessons } = await server.ssrLoadModule('/src/data/courses.js');
const { hasExplain } = await server.ssrLoadModule('/src/data/izoh/index.js');

const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const SIM = ['../simulyator/app.js', '../simulyator/mashqlar.js', '../simulyator/pyrunner.js'];
const STOL = ['src/data/arduino/stol.js', ...fs.readdirSync(path.join(root, 'src/lessons/arduino')).filter(f => f.endsWith('.js')).map(f => `src/lessons/arduino/${f}`)];
// Koddagi matnlarning o'zgarmas bo'laklari: `… ${x} …` dan o'zgaruvchi joylari tushirib qoldiriladi
const plain = s => s.replace(/\\(['"`])/g, '$1');
const literals = files => files.flatMap(f => [...read(f).matchAll(/'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`/g)].map(m => plain(m[0].slice(1, -1))));
// Qo'shimchalar kodda alohida qo'shiladi (`${nom}dan`), dasturdagi nomlar ('tomon') esa o'quvchiniki
const stem = w => w.replace(/(dan|ning|gacha)$/, '');
const words = s => s.toLowerCase().match(/[a-z']{3,}/g) || [];

const errors = [];
const need = (ok, text) => { if (!ok) errors.push(text); };
let total = 0, quoted = 0;
for (const [slug, file, sources] of [['virtual-robototexnika', 'robot', SIM], ['python-robototexnika', 'ev3', SIM], ['arduino-asoslari', 'arduino', STOL]]) {
  const course = findCourse(slug), data = (await server.ssrLoadModule(`/src/data/izoh/${file}.js`)).default;
  const lessons = courseLessons(course).filter(l => hasExplain(course, l)), ids = new Set(lessons.map(l => l.id));
  const known = new Set(literals(sources).flatMap(words));
  for (const id of Object.keys(data)) need(ids.has(id), `${file}/${id}: bunday dars yo'q`);
  for (const l of lessons) {
    const x = data[l.id], at = `${file}/${l.id}`;
    need(x, `${at}: izoh yo'q`);
    if (!x) continue;
    total++;
    need(x.oddiy?.length > 200 && x.oddiy.length < 1400, `${at}: soddaroq bayon uzunligi ${x.oddiy?.length}`);
    need(x.xato?.length >= 3 && x.xato.length <= 4, `${at}: xatolar soni ${x.xato?.length}`);
    need((x.oddiy.match(/\*\*/g) || []).length % 2 === 0 && (x.oddiy.match(/`/g) || []).length % 2 === 0, `${at}: ** yoki \` yopilmagan`);
    for (const [sign, fix] of x.xato) {
      need(sign && fix && fix.length > 20, `${at}: xato to'liq emas — ${sign}`);
      need(![sign, fix].some(s => (s.match(/`/g) || []).length % 2), `${at}: \` yopilmagan — ${sign}`);
      const msg = l.type !== 'text' && sign.match(/^«(.+)»/)?.[1];
      if (!msg || words(msg).length < 4) continue;
      quoted++;
      const miss = words(msg.replace(/'\w+' nomi/, 'nomi')).filter(w => !known.has(w) && !known.has(stem(w)));
      need(!miss.length, `${at}: kodda yo'q so'zlar «${miss.join(', ')}» — ${msg}`);
    }
  }
}
await server.close();
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`OK: ${total} darsga izoh bor, ${quoted} ta keltirilgan xabar kodda topildi`);
