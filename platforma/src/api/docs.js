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
