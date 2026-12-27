import { read, write, delay } from './client.js';
import { courseLessons } from '../data/courses.js';

// progress[userId][courseSlug] = { lessons: { [lessonId]: { at, score?, time? } }, startedAt, completedAt? }
// Qo'shimcha (majburiy bo'lmagan) modullar foiz va sertifikatga kirmaydi
const required = course => (course.optional ? courseLessons({ ...course, modules: course.modules.filter(m => !course.optional.includes(m.id)) }) : courseLessons(course));
const all = () => read('progress', {});

export const extraLessons = course => courseLessons(course).length - required(course).length;

// openAll: mentor hisobida darslar ketma-ketliksiz ochiladi
export function getCourseProgress(userId, course, openAll = false) {
  const p = (userId && all()[userId]?.[course.slug]) || { lessons: {} };
  const lessons = courseLessons(course);
  const need = required(course);
  const done = need.filter(l => p.lessons[l.id]).length;
  return {
    ...p,
    done,
    total: need.length,
    percent: need.length ? Math.round((done / need.length) * 100) : 0,
    isDone: id => !!p.lessons[id],
    // Ketma-ket ochilish: oldingi darslarning hammasi tugagan bo'lsa ochiq
    isUnlocked: id => {
      const i = lessons.findIndex(l => l.id === id);
      return i >= 0 && (openAll || lessons.slice(0, i).every(l => p.lessons[l.id]));
    },
    nextLesson: lessons.find(l => !p.lessons[l.id]) || null,
  };
}

export async function completeLesson(userId, course, lessonId, result = {}, openAll = false) {
  await delay(120);
  const data = all();
  const user = (data[userId] ||= {});
  const cp = (user[course.slug] ||= { lessons: {}, startedAt: new Date().toISOString() });
  const prev = cp.lessons[lessonId];
  // Takroriy urinishda eng yaxshi natija saqlanadi
  const better = !prev
    || (result.score != null && (prev.score == null || result.score > prev.score))
    || (result.time != null && (prev.time == null || result.time < prev.time));
  if (better) cp.lessons[lessonId] = { at: new Date().toISOString(), ...result };
  const lessons = required(course);
  // Modullari hali chiqayotgan kurs (upcoming) tugallangan hisoblanmaydi
  if (!cp.completedAt && !course.upcoming?.length && lessons.every(l => cp.lessons[l.id])) cp.completedAt = new Date().toISOString();
  write('progress', data);
  return getCourseProgress(userId, course, openAll);
}

// Sertifikat raqami: foydalanuvchi + kurs + tugatish sanasidan barqaror kod
export function certificateId(userId, course, completedAt) {
  const s = `${userId}|${course.slug}|${completedAt}`;
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return `LX-${(h >>> 0).toString(36).toUpperCase().padStart(7, '0')}`;
}
