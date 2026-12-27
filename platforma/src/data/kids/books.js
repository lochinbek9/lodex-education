import { textLoader } from '../../text.js';
// "Yangi O'zbekiston universiteti" chiqargan "Sun'iy idrok" to'plami (fayllar public/kitoblar/ da)
export const BOOKS = [
  { file: 'boshlangich', kind: 'first', age: '7–10', pages: 50, mb: 6.7, course: 'si-bolalar' },
  { file: '11-13', kind: 'pupil', age: '11–13', pages: 49, mb: 4.9, course: 'si-11-13' },
  { file: '14-15', kind: 'pupil', age: '14–15', pages: 53, mb: 6.9, course: 'si-14-15' },
  { file: '16-18', kind: 'pupil', age: '16–18', pages: 53, mb: 5.5, course: 'si-16-18' },
  { file: 'metodik-11-13', kind: 'teacher', age: '11–13', pages: 37, mb: 1.3 },
  { file: 'metodik-14-15', kind: 'teacher', age: '14–15', pages: 53, mb: 1.8 },
  { file: 'metodik-16-18', kind: 'teacher', age: '16–18', pages: 57, mb: 1.9 },
];
const files = import.meta.glob('./guide/*.md', { query: '?raw', import: 'default' });
export const GUIDES = ['si-bolalar', 'si-11-13', 'si-14-15', 'si-16-18'];
export const loadGuide = textLoader(slug => files[`./guide/${slug}.md`]());
