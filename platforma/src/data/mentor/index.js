// Katta yoshdagi kurslar uchun mentor qo'llanmalari: fayl nomi — kurs slug'i
const files = import.meta.glob('./*.md', { query: '?raw', import: 'default' });
export const MENTOR_GUIDES = ['ai-noldan', 'python-noldan'];
export const loadMentorGuide = slug => files[`./${slug}.md`]();
