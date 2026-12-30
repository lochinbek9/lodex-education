// Darslik natijalari hisobga bog'langanini tekshiradi: ikki hisob aralashmaydi, eski natija ko'chganda yo'qolmaydi,
// har sertifikat manzili vercel.json da bor va ruscha matnlar to'liq.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { docsStore, hasGuestBooks, moveBooksTo, splitOldBooks } from '../src/api/docs.js';
import uz from '../src/i18n/uz.js';
import ru from '../src/i18n/ru.js';

const PROTO = {
  getItem(k) { return Object.hasOwn(this, k) ? this[k] : null; },
  setItem(k, v) { if (this.full && !Object.hasOwn(this, k)) throw new Error('to\'ldi'); this[k] = String(v); },
  removeItem(k) { delete this[k]; },
};
const fresh = () => { globalThis.localStorage = Object.create(Object.create(PROTO)); };
const put = (k, v) => localStorage.setItem(`lodex:${k}`, JSON.stringify(v));
const has = k => Object.hasOwn(localStorage, `lodex:${k}`);
const accounts = () => put('users', { 'a@x': { id: 'a' }, 'b@x': { id: 'b' } });
const enter = id => put('session', { userId: id, email: `${id}@x` });
const leave = () => localStorage.removeItem('lodex:session');
const git = docsStore('gitdocs');
const SECTIONS = [{ id: 's1', title: 'S', topics: [] }, { id: 'ex', exam: true, topics: [{ slug: 'l1', title: 'L' }] }];
const finish = () => { git.saveQuiz('s1', 90); git.saveQuiz('ex', 85); git.markExercise('l1', 0, 1); return git.certificate(SECTIONS).completedAt; };

// Yangi hisob boshqasining natijasini ham, sertifikatini ham ko'rmaydi
fresh(); accounts(); splitOldBooks(); enter('a');
assert.ok(finish()); assert.equal(git.exercisesDone(), 1);
enter('b');
assert.equal(git.savedCert(), null); assert.equal(git.certificate(SECTIONS).completedAt, null); assert.deepEqual(git.doneTopics(), []); assert.equal(git.exercisesDone(), 0);
leave(); assert.deepEqual(git.doneTopics(), []); assert.equal(hasGuestBooks(), false);

// Eski umumiy natija: kirgan holatda brauzerdagi hamma hisobga o'tadi, faqat bir marta
fresh(); accounts(); const old = finish(); put('gitdocs:code:l1', 'kod'); enter('a'); splitOldBooks();
for (const id of ['a', 'b']) { enter(id); assert.equal(git.savedCert(), old); assert.deepEqual(git.doneTopics(), ['l1']); assert.ok(has(`gitdocs@${id}:code:l1`)); }
assert.ok(!has('gitdocs:done') && !has('gitdocs:code:l1'));
leave(); git.markTopicDone('l2'); enter('a'); splitOldBooks(); assert.deepEqual(git.doneTopics(), ['l1']);

// Hisobga kirilmagan: natija joyida qoladi, kirishda so'ralgandan keyin qo'shiladi, yaxshirog'i saqlanadi
fresh(); accounts(); git.saveQuiz('s1', 90); git.markTopicDone('l1'); splitOldBooks();
assert.ok(hasGuestBooks()); enter('a'); git.saveQuiz('s1', 40); git.saveQuiz('s2', 70); git.markTopicDone('l2'); moveBooksTo('a');
assert.equal(git.quizBest('s1'), 90); assert.equal(git.quizBest('s2'), 70); assert.deepEqual(git.doneTopics().sort(), ['l1', 'l2']); assert.equal(hasGuestBooks(), false);

// Xotira to'lgan bo'lsa, eski yozuv o'chirilmaydi
fresh(); accounts(); finish(); Object.getPrototypeOf(localStorage).full = true; moveBooksTo('a'); assert.ok(has('gitdocs:done') && has('gitdocs:cert'));

// Sertifikat manzillari va tillar
const routes = JSON.parse(fs.readFileSync(new URL('../../vercel.json', import.meta.url), 'utf8')).rewrites.map(r => r.source);
const app = fs.readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
const certs = [...app.matchAll(/\['([a-z-]+\/sertifikat)'/g)].map(m => `/${m[1]}`);
assert.ok(certs.length >= 4); for (const c of certs) assert.ok(routes.includes(c), `vercel.json da yo'q: ${c}`);
const keys = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? keys(v, `${p}${k}.`) : [p + k]));
const inRu = new Set(keys(ru)); assert.deepEqual(keys(uz).filter(k => !inRu.has(k)), [], "ru.js da yo'q");
console.log(`OK: natijalar hisobga bog'langan, ${certs.length} sertifikat manzili, ${inRu.size} matn ikki tilda`);
