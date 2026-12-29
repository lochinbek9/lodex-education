import { textLoader } from '../../text.js';
// Katta yoshdagi kurslar uchun mentor qo'llanmalari: fayl nomi — kurs slug'i, python — /python kursi
const files = import.meta.glob('./*.md', { query: '?raw', import: 'default' });
export const MENTOR_GUIDES = ['ai-noldan', 'python'];
export const loadMentorGuide = textLoader(slug => files[`./${slug}.md`]());
