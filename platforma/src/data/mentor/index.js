import { textLoader } from '../../text.js';
// Katta yoshdagi kurslar uchun mentor qo'llanmalari: fayl nomi — kurs slug'i
const files = import.meta.glob('./*.md', { query: '?raw', import: 'default' });
export const MENTOR_GUIDES = ['ai-noldan', 'python-noldan'];
export const loadMentorGuide = textLoader(slug => files[`./${slug}.md`]());
