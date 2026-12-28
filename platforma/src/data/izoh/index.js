// «Tushunmadim» izohlari: kurs → { darsId: { oddiy, xato: [[belgi, tuzatish], …] } }. Tugma bosilgandagina yuklanadi
export const IZOH = {
  'virtual-robototexnika': () => import('./robot.js'),
  'python-robototexnika': () => import('./ev3.js'),
  'arduino-asoslari': () => import('./arduino.js'),
};
export const hasExplain = (course, lesson) => course.slug in IZOH && !['quiz', 'match'].includes(lesson.type);
