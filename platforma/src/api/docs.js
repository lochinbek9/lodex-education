import { read, remove, write } from './client.js';

// Darsliklar hisobsiz ishlaydi: bajarilgan mashqlar va yozilgan kod shu brauzerda saqlanadi.
// Hisobga kirgan o'quvchining natijasi o'z nomiga alohida yoziladi: bitta kompyuterdagi ikki kishining natijasi
// va sertifikati aralashmaydi. Hisobsiz: "docs:done", hisob bilan: "docs@<id>:done".
// id — saqlash nomining boshi: Python kursi uchun "docs", JavaScript uchun "jsdocs".
export const QUIZ_PASS = 80;
const BOOKS = ['docs', 'jsdocs', 'htmldocs', 'sqldocs', 'gitdocs'];

function sessionUser() {
  const s = read('session', null);
  return s && read('users', {})[s.email]?.id === s.userId ? s.userId : null;
}
const spot = (id, userId) => (userId ? `${id}@${userId}` : id);

// Hisobsiz yozilgan kalitlar: [darslik, qolgan qismi]
function guestKeys() {
  try {
    return Object.keys(localStorage).map(k => k.match(/^lodex:([a-z]+):((?:done|quiz|cert|passed:|code:).*)$/s)).filter(m => m && BOOKS.includes(m[1])).map(m => [m[1], m[2]]);
  } catch { return []; }
}
export const hasGuestBooks = () => guestKeys().some(([, k]) => /^(done|quiz|passed)/.test(k));

// Hisobsiz natijani hisoblarga qo'shadi: hech narsa yo'qolmaydi, testda yaxshirog'i, hisobning o'z kodi va sanasi qoladi.
// Eski yozuv faqat hammasiga ko'chgani tekshirilgach o'chiriladi (xotira to'lgan bo'lishi mumkin)
export function moveBooksTo(...userIds) {
  for (const [id, k] of guestKeys()) {
    const theirs = read(`${id}:${k}`, null);
    const moved = userIds.every(u => {
      const key = `${spot(id, u)}:${k}`, mine = read(key, null);
      let next = mine ?? theirs;
      if (mine != null && k === 'quiz') { next = { ...theirs }; for (const [s, p] of Object.entries(mine)) next[s] = Math.max(p, next[s] ?? 0); }
      else if (mine != null && /^(done|passed:)/.test(k)) next = [...new Set([...mine, ...theirs])];
      write(key, next);
      return JSON.stringify(read(key, null)) === JSON.stringify(next);
    });
    if (moved) remove(`${id}:${k}`);
  }
}

// Ilgari darslik natijasi brauzerdagi hamma hisobga umumiy edi. Bir marta, kirgan holatda, u shu brauzerdagi
// hisoblarning har biriga ko'chiriladi. Hisobga kirilmagan bo'lsa, joyida qoladi va kirishda ko'chirish taklif qilinadi
export function splitOldBooks() {
  if (read('books:split', false)) return;
  if (sessionUser()) moveBooksTo(...Object.values(read('users', {})).map(u => u.id));
  write('books:split', true);
}

export function docsStore(id) {
  const at = k => `${spot(id, sessionUser())}:${k}`;
  const doneTopics = () => read(at('done'), []);
  // Bir darsda bir nechta mashq bo'lishi mumkin: hammasi to'g'ri bajarilganda mavzu yopiladi
  const passedExercises = slug => read(at(`passed:${slug}`), []);
  function markTopicDone(slug) {
    const all = doneTopics();
    const next = all.includes(slug) ? all : [...all, slug];
    write(at('done'), next);
    return next;
  }
  function markExercise(slug, index, total) {
    const passed = [...new Set([...passedExercises(slug), index])];
    write(at(`passed:${slug}`), passed);
    return { passed, done: passed.length >= total ? markTopicDone(slug) : doneTopics() };
  }
  // Bo'lim testlari: eng yaxshi natija (foizda) saqlanadi
  const quizBest = section => read(at('quiz'), {})[section] ?? null;
  function saveQuiz(section, percent) {
    const all = read(at('quiz'), {});
    const best = Math.max(percent, all[section] ?? 0);
    write(at('quiz'), { ...all, [section]: best });
    return best;
  }
  // Sertifikat sharti: oddiy bo'limlarning testi, loyihalar bo'limidagi (exam) hamma mavzu va yakuniy imtihon.
  // Sana birinchi marta hammasi bajarilganda yoziladi va keyin o'zgarmaydi
  function certificate(sections) {
    const done = doneTopics();
    const passed = s => (quizBest(s.id) ?? 0) >= QUIZ_PASS;
    const steps = sections.flatMap(s => (s.exam
      ? [...s.topics.map(x => ({ kind: 'project', id: x.slug, title: x.title, done: done.includes(x.slug) })), { kind: 'exam', id: s.id, done: passed(s) }]
      : [{ kind: 'quiz', id: s.id, title: s.title, done: passed(s) }]));
    let completedAt = savedCert();
    if (!completedAt && steps.every(s => s.done)) { completedAt = new Date().toISOString(); write(at('cert'), completedAt); }
    return { completedAt, steps };
  }
  const savedCert = () => read(at('cert'), null);
  // Bajarilgan mashqlar soni (kabinet uchun)
  function exercisesDone() {
    const start = `lodex:${at('passed:')}`;
    try { return Object.keys(localStorage).filter(k => k.startsWith(start)).reduce((n, k) => n + read(k.slice(6), []).length, 0); } catch { return 0; }
  }
  return { id, at, exercisesDone, certificate, savedCert, doneTopics, passedExercises, markTopicDone, markExercise, quizBest, saveQuiz };
}
