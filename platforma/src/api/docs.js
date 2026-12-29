import { read, write } from './client.js';

// Darsliklar hisobsiz ishlaydi: bajarilgan mashqlar va yozilgan kod shu brauzerda saqlanadi.
// id — saqlash nomining boshi: Python kursi uchun "docs", JavaScript uchun "jsdocs".
export const QUIZ_PASS = 80;
export function docsStore(id) {
  const doneTopics = () => read(`${id}:done`, []);
  // Bir darsda bir nechta mashq bo'lishi mumkin: hammasi to'g'ri bajarilganda mavzu yopiladi
  const passedExercises = slug => read(`${id}:passed:${slug}`, []);
  function markTopicDone(slug) {
    const all = doneTopics();
    const next = all.includes(slug) ? all : [...all, slug];
    write(`${id}:done`, next);
    return next;
  }
  function markExercise(slug, index, total) {
    const passed = [...new Set([...passedExercises(slug), index])];
    write(`${id}:passed:${slug}`, passed);
    return { passed, done: passed.length >= total ? markTopicDone(slug) : doneTopics() };
  }
  // Bo'lim testlari: eng yaxshi natija (foizda) saqlanadi
  const quizBest = section => read(`${id}:quiz`, {})[section] ?? null;
  function saveQuiz(section, percent) {
    const all = read(`${id}:quiz`, {});
    const best = Math.max(percent, all[section] ?? 0);
    write(`${id}:quiz`, { ...all, [section]: best });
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
    if (!completedAt && steps.every(s => s.done)) { completedAt = new Date().toISOString(); write(`${id}:cert`, completedAt); }
    return { completedAt, steps };
  }
  const savedCert = () => read(`${id}:cert`, null);
  return { id, certificate, savedCert, doneTopics, passedExercises, markTopicDone, markExercise, quizBest, saveQuiz };
}
