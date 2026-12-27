// «Qayerdan boshlayman?» yo'llari. Matnlari i18n'da (path.items.<id>): steps tartibi shu yerdagi bilan bir xil.
// Qadam — kurs slug'i yoki saytdagi boshqa sahifa: { to, key } (nomi path.pages.<key>), alohida ilova bo'lsa { href, key }
import { LINKS } from '../config.js';

export const PATHS = [
  { id: '7-10', icon: 'sparkle', steps: ['si-bolalar', 'si-11-13'] },
  { id: '11-13', icon: 'puzzle', steps: ['si-11-13', 'virtual-robototexnika', { to: '/bolalar/loyihalar', key: 'projects' }] },
  { id: '14-15', icon: 'bulb', steps: ['si-14-15', 'python-noldan', { to: '/bolalar/loyihalar', key: 'projects' }] },
  { id: '16-18', icon: 'network', steps: ['si-16-18', 'python-noldan', 'ai-noldan'] },
  { id: 'robot', icon: 'robot', steps: ['virtual-robototexnika', 'python-robototexnika', 'arduino-asoslari'] },
  { id: 'python', icon: 'code', steps: ['python-noldan', { to: '/python', key: 'docs' }] },
  { id: 'ai', icon: 'layers', steps: ['python-noldan', 'ai-noldan'] },
  { id: 'mentor', icon: 'book', steps: [{ to: '/mentorlar', key: 'mentors' }, { to: '/bolalar', key: 'kids' }, { href: LINKS.mentorGuide, key: 'robotGuide' }] },
];
