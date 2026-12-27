import { read, write } from './client.js';

// "Python darslik" hisobsiz ishlaydi: bajarilgan mashqlar va yozilgan kod shu brauzerda saqlanadi
export const doneTopics = () => read('docs:done', []);
// Bir darsda bir nechta mashq bo'lishi mumkin: hammasi to'g'ri bajarilganda mavzu yopiladi
export const passedExercises = slug => read(`docs:passed:${slug}`, []);
export function markExercise(slug, index, total) {
  const passed = [...new Set([...passedExercises(slug), index])];
  write(`docs:passed:${slug}`, passed);
  return { passed, done: passed.length >= total ? markTopicDone(slug) : doneTopics() };
}
export function markTopicDone(slug) {
  const all = doneTopics();
  const next = all.includes(slug) ? all : [...all, slug];
  write('docs:done', next);
  return next;
}

// Bo'lim testlari: eng yaxshi natija (foizda) saqlanadi
export const QUIZ_PASS = 80;
export const quizBest = id => read('docs:quiz', {})[id] ?? null;
export function saveQuiz(id, percent) {
  const all = read('docs:quiz', {});
  const best = Math.max(percent, all[id] ?? 0);
  write('docs:quiz', { ...all, [id]: best });
  return best;
}
