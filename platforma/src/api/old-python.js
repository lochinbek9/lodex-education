import { OLD_PROJECTS } from '../data/archive.js';
import { archivedLessons } from './progress.js';

// Yopilgan Python kursida loyihani bajargan o'quvchiga shu loyihaning birinchi mashqi hisoblanadi (har birida ikkita mashq bor)
export function importOldProjects(userId, store) {
  const lessons = archivedLessons(userId, 'python-noldan');
  for (const [old, slug] of Object.entries(OLD_PROJECTS)) {
    if (lessons[old] && !store.passedExercises(slug).includes(0)) store.markExercise(slug, 0, 2);
  }
}
