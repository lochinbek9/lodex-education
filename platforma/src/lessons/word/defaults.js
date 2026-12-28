// Word'dagi boshlang'ich ko'rinish. Atribut null bo'lsa, abzas uslubidagi qiymat amal qiladi
export const DEFAULTS = { font: 'Calibri', size: 11, line: 1.08, before: 0, after: 8, firstLine: 0, left: 0, align: 'left' };
export const MARGINS = { top: 2.54, bottom: 2.54, left: 2.54, right: 2.54 };
// Uslublar «Обычный» dan meros oladi, bu yerda faqat farqi yozilgan
const STYLES = {
  title: { font: 'Calibri Light', size: 28, line: 1, after: 0 },
  h1: { font: 'Calibri Light', size: 16, color: '#2f5496', before: 12, after: 0 },
  h2: { font: 'Calibri Light', size: 13, color: '#2f5496', before: 2, after: 0 },
  h3: { font: 'Calibri Light', size: 12, color: '#1f3763', before: 2, after: 0 },
  caption: { size: 9, italic: true, color: '#44546a', line: 1, after: 10 },
};
export const STYLE_IDS = ['normal', 'h1', 'h2', 'h3', 'title', 'caption'];
// Hujjatdagi uslublarning to'liq qiymatlari: o'quvchi o'zgartirgani (attrs.styles) ustun
export function styleSheet(attrs) {
  const own = attrs?.styles || {};
  const normal = { bold: false, italic: false, color: null, ...DEFAULTS, ...own.normal };
  return { normal, ...Object.fromEntries(Object.entries(STYLES).map(([id, s]) => [id, { ...normal, firstLine: 0, ...s, ...own[id] }])) };
}
// Mashq uchun tayyor rasmlar: public/word/<nom>.png. ratio — eni bo'yiga nisbatan
export const PICS = { diagramma: { width: 15, ratio: 0.5 }, sxema: { width: 15, ratio: 0.3 }, logotip: { width: 6, ratio: 0.5 } };
