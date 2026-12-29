import { toHtml, toInline } from './python/markdown.js';
import { FIGURES } from './figures.js';

// Bolalar darslari matni: markdown + suhbat ("@Zukko gap") + chizma ("[[nom]]" alohida qatorda)
const FACES = {
  Zukko: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4v5" stroke="#6d28d9" stroke-width="2"/><circle cx="20" cy="4" r="2.5" fill="#f59e0b"/><rect x="5" y="9" width="30" height="25" rx="10" fill="#8b5cf6"/><rect x="9" y="14" width="22" height="13" rx="6.5" fill="#1e1b4b"/><circle cx="16" cy="20" r="2.4" fill="#67e8f9"/><circle cx="24" cy="20" r="2.4" fill="#67e8f9"/><path d="M17 30h6" stroke="#ede9fe" stroke-width="2" stroke-linecap="round"/></svg>`,
  Dilnoza: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 36V18a13 13 0 0 1 26 0v18z" fill="#4a2c1a"/><circle cx="20" cy="20" r="10" fill="#f3c9a5"/><path d="M10 18c4 0 9-2 11-6 2 4 5 6 9 6a10 10 0 0 0-20 0z" fill="#4a2c1a"/><circle cx="16.5" cy="21" r="1.4"/><circle cx="23.5" cy="21" r="1.4"/><path d="M17 25.5q3 2 6 0" stroke="#7c2d12" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M9 40a11 9 0 0 1 22 0z" fill="#ec4899"/></svg>`,
  Sardor: `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="10" fill="#e8b88f"/><path d="M9 19C8 9 14 6 20 6s12 3 11 13c-2-3-4-5-6-5-4 1-10 0-12 1-2 1-3 2-4 4z" fill="#1f2937"/><circle cx="16.5" cy="21" r="1.4"/><circle cx="23.5" cy="21" r="1.4"/><path d="M16.5 25q3.5 3 7 0" stroke="#7c2d12" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M9 40a11 9 0 0 1 22 0z" fill="#0ea5e9"/></svg>`,
  Toshvoy: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 27a14 13 0 0 1 28 0z" fill="#15803d"/><path d="M12 27a5 8 0 0 1 8-7 5 8 0 0 1 8 7z" fill="#22c55e"/><rect x="4" y="26" width="32" height="4" rx="2" fill="#65a30d"/><rect x="9" y="29" width="5" height="6" rx="2" fill="#65a30d"/><rect x="25" y="29" width="5" height="6" rx="2" fill="#65a30d"/><circle cx="31" cy="13" r="7" fill="#84cc16"/><path d="M27 17l-1 9h7l1-9z" fill="#84cc16"/><circle cx="29" cy="12" r="1.4"/><circle cx="34" cy="12" r="1.4"/><path d="M29 16q2.5 2 5 0" stroke="#14532d" stroke-width="1.3" fill="none" stroke-linecap="round"/></svg>`,
};

export function storyHtml(text = '') {
  const out = [];
  let buf = [];
  const flush = () => { if (buf.join('').trim()) out.push(toHtml(buf.join('\n'))); buf = []; };
  for (const line of text.split('\n')) {
    const say = line.match(/^@(\w+) (.+)$/), fig = line.match(/^\[\[([\w-]+)\]\]$/);
    if (say && FACES[say[1]]) { flush(); out.push(`<div class="say${say[1] === 'Zukko' ? ' say-bot' : ''}"><span class="say-face">${FACES[say[1]]}</span><div><b>${say[1]}</b><p>${toInline(say[2])}</p></div></div>`); }
    else if (fig && FIGURES[fig[1]]) { flush(); out.push(`<figure class="kid-fig yorug">${FIGURES[fig[1]]}</figure>`); }
    else buf.push(line);
  }
  flush();
  return out.join('\n');
}
