// Virtual Arduino stoli: har dars yechimi o'tadimi, noto'g'ri sxema va dasturlar to'g'ri sabab bilan qaytariladimi.
import { createServer } from 'vite';
import { STOL } from '../src/data/arduino/stol.js';
import { checkDesk } from '../src/lessons/arduino/check.js';
import { pinHoles } from '../src/lessons/arduino/circuit.js';
import { YECHIM } from './arduino-yechim.mjs';

const errors = [], need = (ok, text) => { if (!ok) errors.push(text); };
let good = 0, bad = 0;
const answers = [0, 0, 0, 0];
const busy = (name, { parts, wires }) => {
  const holes = [...parts.flatMap(p => Object.values(pinHoles(p) || { x: null })), ...wires.flatMap(x => [x.a, x.b])];
  need(!holes.includes(null), `${name}: qism stoldan chiqib ketgan`);
  need(new Set(holes).size === holes.length, `${name}: bitta teshikda ikki narsa: ${holes.filter((x, i) => holes.indexOf(x) !== i)}`);
};
const server = await createServer({ logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true } });
const { findCourse, courseLessons } = await server.ssrLoadModule('/src/data/courses.js');
const lessons = courseLessons(findCourse('arduino-asoslari')), ids = lessons.map(l => l.id);
for (let i = 1; i <= 12; i++) need(ids.includes(`a${i}`), `eski dars a${i} yo'qolgan`);
need(new Set(ids).size === ids.length, 'takrorlangan dars id si');
for (const l of lessons.filter(x => x.type === 'arduino')) { const full = await l.load(); need(full.desk && full.title && l.minutes, `${l.id}: dars yuklanmadi`); }
need(lessons.filter(x => x.type === 'arduino').length === Object.keys(STOL).length, 'stol darslari soni mos emas');
for (const [id, l] of Object.entries(STOL)) {
  need(l.body && l.task && l.extra && l.real && l.hints?.length === 3, `${id}: dars matni to'liq emas`);
  need(l.guess?.why && new Set(l.guess.options).size === 4 && l.guess.answer in l.guess.options, `${id}: taxmin savoli noto'g'ri`);
  answers[l.guess.answer]++;
  if (l.desk.starter) { busy(`${id} boshlang'ich sxema`, l.desk.starter); need(!checkDesk(l.desk, { ...l.desk.starter, code: 'void setup() {}\nvoid loop() {}' }).ok, `${id}: boshlang'ich holat o'zi o'tib ketdi`); }
  for (const [i, s] of YECHIM[id].ok.entries()) { busy(`${id} yechim ${i + 1}`, s); const r = checkDesk(l.desk, s); good++; need(r.ok, `${id}: ${i + 1}-yechim o'tmadi — ${r.text}`); }
  for (const [i, [s, word]] of YECHIM[id].bad.entries()) { const r = checkDesk(l.desk, s); bad++; need(!r.ok && r.text.includes(word), `${id}: ${i + 1}-xato variant — kutilgan «${word}», chiqdi: ${r.ok ? "O'TDI" : r.text}`); if (process.argv.includes('-v')) console.log(`${id} ✗ ${r.text}`); }
}
await server.close();
if (errors.length) { console.error(errors.map(e => '✗ ' + e).join('\n')); process.exit(1); }
console.log(`OK: ${Object.keys(STOL).length} dars, ${good} yechim o'tdi, ${bad} xato variant sababi bilan qaytdi; javoblar ${answers}`);
