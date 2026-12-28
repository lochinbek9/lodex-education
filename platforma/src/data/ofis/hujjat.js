// Mashq hujjatlarini yozish uchun qisqa yordamchilar
export const t = (text, marks) => ({ type: 'text', text, ...(marks ? { marks } : {}) });
export const p = (content, attrs) => ({ type: 'paragraph', ...(attrs ? { attrs } : {}), ...(content ? { content: [content].flat().map(c => (typeof c === 'string' ? t(c) : c)) } : {}) });
export const doc = (...content) => ({ type: 'doc', content });
export const font = (fontFamily, fontSize, color) => ({ type: 'textStyle', attrs: { fontFamily, fontSize, color } });
export const TNR = 'Times New Roman';
export const tnr = (size = 14, ...more) => [font(TNR, `${size}pt`, null), ...more];
export const full = (text, attrs, marks) => p(t(text, marks || tnr()), attrs);
// Uslubli abzas: st('h1', 'Matn')
export const st = (styleId, text) => p(text, { styleId });
export const br = { type: 'pageBreak' };
export const tbl = (rows, attrs) => ({ type: 'table', ...(attrs ? { attrs } : {}), content: rows.map(r => ({ type: 'tableRow', content: r.map(c => ({ type: 'tableCell', content: [p(c || null)] })) })) });
export const withAttrs = (d, attrs) => ({ ...d, attrs });
// Raqamli ro'yxat, rasm va uning nomi
export const ol = (...items) => ({ type: 'orderedList', content: items.map(x => ({ type: 'listItem', content: [p(x)] })) });
export const pic = src => p({ type: 'picture', attrs: { src, width: 14 } }, { textAlign: 'center' });
export const cap = text => p(text, { styleId: 'caption' });
