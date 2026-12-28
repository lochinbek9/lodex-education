// Robototexnika simulyator darslarini tekshiradi: maydon bormi, matn to'liqmi, taxmin javoblari va eski darslar joyidami.
// Yechimlarning o'zi brauzerda (3D fizika bilan) sinaladi: har maydonning `example` dasturi topshiriqdan o'tishi kerak.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { FIELDS } from '../../simulyator/fields.js';
import { MASHQLAR } from '../../simulyator/mashqlar.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const saved = {};
globalThis.localStorage = { getItem: k => saved[k] ?? null, setItem: (k, v) => { saved[k] = v; }, removeItem: k => { delete saved[k]; } };
const server = await createServer({ root, logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true } });
const { findCourse, courseLessons } = await server.ssrLoadModule('/src/data/courses.js');
const { getCourseProgress } = await server.ssrLoadModule('/src/api/progress.js');
const { write } = await server.ssrLoadModule('/src/api/client.js');
const course = findCourse('virtual-robototexnika');

const errors = [];
const need = (ok, text) => { if (!ok) errors.push(text); };
const fields = new Map([...FIELDS, ...MASHQLAR].map(f => [f.id, f]));
need(fields.size === FIELDS.length + MASHQLAR.length, 'maydon id takrorlangan');

for (const f of MASHQLAR) {
  need(f.task?.type === 'mission' && f.task.title && f.task.text && f.task.limit > 0, `${f.id}: topshiriq to'liq emas`);
  need(f.task.points || f.task.stop || f.task.survive, `${f.id}: maqsad yo'q`);
  need(!f.task.points || f.task.radius > 0, `${f.id}: nuqta radiusi yo'q`);
  need(f.example, `${f.id}: namuna yechim yo'q`);
}

const lessons = courseLessons(course);
need(new Set(lessons.map(l => l.id)).size === lessons.length, 'dars id takrorlangan');
// O'quvchilarning saqlangan natijasi shu id larga bog'langan
for (let i = 1; i <= 15; i++) need(lessons.some(l => l.id === `l${i}`), `eski l${i} darsi yo'qolgan`);
const answers = [0, 0, 0, 0];
for (const l of lessons.filter(x => x.type === 'sim')) {
  need(fields.has(l.field), `${l.id}: «${l.field}» maydoni simulyatorda yo'q`);
  need(l.task && l.hints?.length >= 2, `${l.id}: topshiriq yoki maslahatlar yo'q`);
  if (!l.id.startsWith('s')) continue;
  need(l.body && l.extra && l.minutes, `${l.id}: tushuntirish yoki qo'shimcha ish yo'q`);
  const g = l.guess;
  need(g?.q && g.why && g.options?.length === 4 && new Set(g.options).size === 4 && g.answer in g.options, `${l.id}: taxmin savoli noto'g'ri`);
  answers[g.answer]++;
}
for (const f of MASHQLAR) need(lessons.some(l => l.field === f.id), `${f.id}: maydon hech bir darsda ishlatilmagan`);
need(Math.max(...answers) <= 9, `to'g'ri javoblar bir o'ringa to'plangan: ${answers}`);

// Yangi darslar qo'shilgach ham, avval l10 gacha yetib borgan o'quvchida o'sha darslar ochiq qoladi, undan keyingisi esa yopiq
const open = done => {
  write('progress', { u: { [course.slug]: { lessons: Object.fromEntries(done.map(id => [id, { at: '2026-01-01' }])) } } });
  const p = getCourseProgress('u', course);
  return id => p.isUnlocked(id);
};
const old = open(['l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8', 'l9', 'l10']);
need(['l1', 's1', 's9', 's15', 's23', 'l10', 's24'].every(old) && !old('l12'), "eski o'quvchida darslar noto'g'ri ochilgan");
const fresh = open([]), second = open(['l1']);
need(fresh('l1') && !fresh('l2') && second('l2') && !second('s1'), "yangi o'quvchida ketma-ketlik buzilgan");

await server.close();
if (errors.length) { console.error(errors.map(e => '✗ ' + e).join('\n')); process.exit(1); }
console.log(`OK: ${lessons.length} dars, ${lessons.filter(l => l.type === 'sim').length} simulyator topshirig'i, ${fields.size} maydon; javoblar ${answers}`);
