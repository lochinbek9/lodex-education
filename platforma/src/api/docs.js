import { read, write } from './client.js';

// "Python darslik" hisobsiz ishlaydi: bajarilgan mashqlar va yozilgan kod shu brauzerda saqlanadi
export const doneTopics = () => read('docs:done', []);
export function markTopicDone(slug) {
  const all = doneTopics();
  const next = all.includes(slug) ? all : [...all, slug];
  write('docs:done', next);
  return next;
}
