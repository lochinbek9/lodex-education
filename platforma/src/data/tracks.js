import { LINKS } from '../config.js';

// Platforma yo'nalishlari. Matnlari i18n'da (tracks.<id>), kurslar esa `track` maydoni orqali bog'lanadi.
// extras — kursdan tashqari o'quv vositalari: ichki sahifa (to) yoki alohida ilova (href), label — i18n kaliti
export const TRACKS = [
  { id: 'ai', icon: 'network', color: 'from-violet-600 to-fuchsia-500' },
  { id: 'bolalar', icon: 'sparkle', color: 'from-amber-500 to-pink-500', extras: [{ to: '/bolalar', label: 'tracks.bolalar.extra' }] },
  { id: 'dasturlash', icon: 'code', color: 'from-sky-600 to-emerald-500', extras: [{ to: '/python', label: 'docs.title' }, { to: '/javascript', label: 'jsdocs.title' }] },
  { id: 'ofis', icon: 'doc', color: 'from-blue-700 to-cyan-500' },
  { id: 'robototexnika', icon: 'robot', color: 'from-brand-600 to-indigo-500', extras: [{ href: LINKS.simulator, label: 'tracks.robototexnika.extra' }] },
];
