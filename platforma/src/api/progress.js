import { read, write, delay } from './client.js';
import { courseLessons, findCourse } from '../data/courses.js';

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
    // Ketma-ket ochilish: oldingi dars tugagan bo'lsa ochiq. Kursga keyin yangi dars qo'shilsa,
    // o'quvchi yetib borgan darslar qayta yopilmaydi: undan keyingi biror dars tugagan bo'lsa ham ochiq
    isUnlocked: id => {
      const i = lessons.findIndex(l => l.id === id);
      return i >= 0 && (openAll || i === 0 || lessons.slice(i - 1).some(l => p.lessons[l.id]));
    },
    nextLesson: lessons.find(l => !p.lessons[l.id]) || null,
  };
}

const isBetter = (result, prev) => !prev
  || (result.score != null && (prev.score == null || result.score > prev.score))
  || (result.time != null && (prev.time == null || result.time < prev.time));

// Modullari hali chiqayotgan kurs (upcoming) tugallangan hisoblanmaydi
function finishIfDone(cp, course) {
  if (!cp.completedAt && !course.upcoming?.length && required(course).every(l => cp.lessons[l.id])) cp.completedAt = new Date().toISOString();
}

// Bir o'quvchi natijasini boshqasiga qo'shadi: har darsda yaxshirog'i qoladi, hech bir dars yo'qolmaydi
export function mergeProgress(from, to) {
  const { [from]: extra, ...data } = all();
  if (!extra) return;
  const mine = (data[to] ||= {});
  for (const [slug, theirs] of Object.entries(extra)) {
    const cp = mine[slug];
    if (!cp) { mine[slug] = theirs; continue; }
    for (const [id, r] of Object.entries(theirs.lessons)) if (isBetter(r, cp.lessons[id])) cp.lessons[id] = r;
    cp.startedAt = [cp.startedAt, theirs.startedAt].filter(Boolean).sort()[0];
    cp.completedAt ||= theirs.completedAt;
    const course = findCourse(slug);
    if (course) finishIfDone(cp, course);
  }
  write('progress', data);
}

export async function completeLesson(userId, course, lessonId, result = {}, openAll = false) {
  await delay(120);
  const data = all();
  const user = (data[userId] ||= {});
  const cp = (user[course.slug] ||= { lessons: {}, startedAt: new Date().toISOString() });
  // Takroriy urinishda eng yaxshi natija saqlanadi
  if (isBetter(result, cp.lessons[lessonId])) cp.lessons[lessonId] = { at: new Date().toISOString(), ...result };
  finishIfDone(cp, course);
  write('progress', data);
  return getCourseProgress(userId, course, openAll);
}

// Yopilgan kursni (data/archive.js) o'z vaqtida tugatganlar sanasi va tugatilgan darslari
export const archivedDate = (userId, slug) => all()[userId]?.[slug]?.completedAt || null;
export const archivedLessons = (userId, slug) => all()[userId]?.[slug]?.lessons || {};

// Sertifikat raqami: foydalanuvchi + kurs + tugatish sanasidan barqaror kod
export function certificateId(userId, course, completedAt) {
  const s = `${userId}|${course.slug}|${completedAt}`;
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return `LX-${(h >>> 0).toString(36).toUpperCase().padStart(7, '0')}`;
}
