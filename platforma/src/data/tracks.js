import { LINKS } from '../config.js';

// Platforma yo'nalishlari. Matnlari i18n'da (tracks.<id>), kurslar esa `track` maydoni orqali bog'lanadi.
// books — mavzulardan iborat kurslar (data/books.js), kurslar bilan birga kartochkada chiqadi
// extras — kursdan tashqari o'quv vositalari: ichki sahifa (to) yoki alohida ilova (href), label — i18n kaliti
export const TRACKS = [
  { id: 'ai', icon: 'network', color: 'from-violet-600 to-fuchsia-500' },
  { id: 'bolalar', icon: 'sparkle', color: 'from-amber-500 to-pink-500', extras: [{ to: '/bolalar', label: 'tracks.bolalar.extra' }] },
  { id: 'dasturlash', icon: 'code', color: 'from-sky-600 to-emerald-500', books: [
    // topics — mavzular soni: test:docs, test:html, test:jsdocs, test:sql va test:git ro'yxatga mosligini tekshiradi
    { to: '/python', ns: 'docs', topics: 59, icon: 'code', color: 'from-sky-600 to-emerald-500' },
    { to: '/html-css', ns: 'htmldocs', topics: 70, icon: 'layers', color: 'from-rose-500 to-indigo-600' },
    { to: '/javascript', ns: 'jsdocs', topics: 175, icon: 'code', color: 'from-amber-500 to-orange-600' },
    { to: '/sql', ns: 'sqldocs', topics: 50, icon: 'layers', color: 'from-teal-600 to-blue-600' },
    { to: '/git', ns: 'gitdocs', topics: 14, icon: 'network', color: 'from-orange-500 to-rose-600' },
  ] },
  { id: 'ofis', icon: 'doc', color: 'from-blue-700 to-cyan-500' },
  { id: 'robototexnika', icon: 'robot', color: 'from-brand-600 to-indigo-500', extras: [{ href: LINKS.simulator, label: 'tracks.robototexnika.extra' }] },
];
