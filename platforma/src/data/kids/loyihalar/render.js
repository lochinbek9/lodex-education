import { toHtml } from '../../../lessons/python/markdown.js';

const T = 'text-anchor="middle" font-family="inherit"';
const box = (x, y, w, t, fill, color = '#1e293b') => `<rect x="${x}" y="${y}" width="${w}" height="42" rx="12" fill="${fill}"/><text x="${x + w / 2}" y="${y + 27}" font-size="15" font-weight="600" fill="${color}" ${T}>${t}</text>`;
const line = (x1, y1, x2, y2, t) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#64748b" stroke-width="2"/><text x="${(x1 + x2) / 2 + (x2 > x1 ? 20 : -20)}" y="${(y1 + y2) / 2}" font-size="14" fill="#475569" ${T}>${t}</text>`;
const cup = (n, i) => {
  const x = 12 + i * 84, notes = n === 1 ? ['1', '1'] : ['1', '1', '2', '2'];
  return `<path d="M${x} 44h70l-9 92h-52z" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/><text x="${x + 35}" y="30" font-size="18" font-weight="700" fill="#0c4a6e" ${T}>${n}</text>`
    + notes.map((m, k) => { const cx = x + 23 + (k % 2) * 24, cy = 116 - Math.floor(k / 2) * 28; return `<rect x="${cx - 10}" y="${cy - 12}" width="20" height="22" rx="3" fill="${m === '1' ? '#fef3c7' : '#ede9fe'}" stroke="#94a3b8"/><text x="${cx}" y="${cy + 4}" font-size="13" fill="#1e293b" ${T}>${m}</text>`; }).join('');
};
const FIGURES = {
  daraxt: `<svg viewBox="0 0 600 220" role="img" aria-label="Qaror daraxti qolipi: birinchi savol, ha va yo'q shoxlari, ikkinchi savol va javoblar">${line(300, 52, 150, 90, "yo'q")}${line(300, 52, 430, 90, 'ha')}${line(430, 132, 330, 168, "yo'q")}${line(430, 132, 520, 168, 'ha')}${box(205, 10, 190, '1-savol: ........?', '#ddd6fe')}${box(75, 90, 150, 'javob: ........', '#fef3c7')}${box(335, 90, 190, '2-savol: ........?', '#ddd6fe')}${box(255, 168, 150, 'javob: ........', '#fef3c7')}${box(440, 168, 150, 'javob: ........', '#fef3c7')}</svg>`,
  stakanlar: `<svg viewBox="0 0 600 150" role="img" aria-label="Yettita stakan: 1-stakanda ikkita 1, qolganlarida ikkitadan 1 va 2 qog'ozi">${[1, 2, 3, 4, 5, 6, 7].map(cup).join('')}</svg>`,
};

// "4 #.#/#.#/###" satri — nomi va katakli rasmi
const grid = row => {
  const [, name, cells] = row.match(/^(\S+) ([#./]+)$/), r = cells.split('/');
  const rects = r.flatMap((l, y) => [...l].map((c, x) => `<rect x="${x * 16 + 1}" y="${y * 16 + 1}" width="16" height="16" fill="${c === '#' ? '#334155' : '#fff'}" stroke="#94a3b8"/>`)).join('');
  return `<div class="katak"><svg viewBox="0 0 ${r[0].length * 16 + 2} ${r.length * 16 + 2}" role="img" aria-label="${name}: ${r.join(' ').replace(/#/g, "to'la ").replace(/\./g, "bo'sh ")}">${rects}</svg><b>${name}</b></div>`;
};

const html = text => toHtml(text
  .replace(/^```katak\n([\s\S]*?)^```$/gm, (_, b) => `<div class="kataklar">${b.trim().split('\n').map(grid).join('')}</div>`)
  .replace(/^\[\[(\w+)\]\]$/gm, (_, n) => `<figure class="kid-fig yorug">${FIGURES[n]}</figure>`));

// Loyiha matni -> ko'rsatiladigan bo'laklar. Kod va uning natijasi alohida: sahifada u ishga tushadi, PDF da bosiladi
export function parseProject(md) {
  const [body, teacher = ''] = md.split(/^## O'qituvchiga\n/m);
  const parts = [];
  let last = 0;
  for (const m of body.matchAll(/^```python\n([\s\S]*?)^```\n\n```text\n([\s\S]*?)^```$/gm)) {
    parts.push({ html: html(body.slice(last, m.index)) }, { code: m[1].trimEnd(), out: m[2].trimEnd() });
    last = m.index + m[0].length;
  }
  parts.push({ html: html(body.slice(last)) });
  return { parts, teacher: teacher && html(teacher) };
}
