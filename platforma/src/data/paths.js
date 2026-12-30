// «Qayerdan boshlayman?» yo'llari. Matnlari i18n'da (path.items.<id>): steps tartibi shu yerdagi bilan bir xil.
// Qadam — kurs slug'i yoki saytdagi boshqa sahifa: { to, key } (nomi path.pages.<key>), alohida ilova bo'lsa { href, key }
import { LINKS } from '../config.js';

const WEB = { to: '/html-css', key: 'htmldocs' };
const JS = { to: '/javascript', key: 'jsdocs' };
const SQL = { to: '/sql', key: 'sqldocs' };
const GIT = { to: '/git', key: 'gitdocs' };
const PY = { to: '/python', key: 'docs' };

export const PATHS = [
  { id: '7-10', icon: 'sparkle', steps: ['si-bolalar', 'si-11-13'] },
  { id: '11-13', icon: 'puzzle', steps: ['si-11-13', 'python-bolalar', 'virtual-robototexnika', { to: '/bolalar/loyihalar', key: 'projects' }] },
  { id: '14-15', icon: 'bulb', steps: ['si-14-15', 'python-bolalar', PY, { to: '/bolalar/loyihalar', key: 'projects' }] },
  { id: '16-18', icon: 'network', steps: ['si-16-18', PY, 'ai-noldan'] },
  { id: 'robot', icon: 'robot', steps: ['virtual-robototexnika', 'python-robototexnika', 'arduino-asoslari'] },
  { id: 'python', icon: 'code', steps: [PY, SQL, GIT] },
  { id: 'web', icon: 'layers', steps: [WEB, JS, GIT] },
  { id: 'ai', icon: 'layers', steps: [PY, 'ai-noldan'] },
  { id: 'ofis', icon: 'doc', steps: ['word-noldan'] },
  { id: 'mentor', icon: 'book', steps: [{ to: '/mentorlar', key: 'mentors' }, { to: '/bolalar', key: 'kids' }, { href: LINKS.mentorGuide, key: 'robotGuide' }] },
];
