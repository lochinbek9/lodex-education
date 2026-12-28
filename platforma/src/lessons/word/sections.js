// Bo'limlar va sahifa raqamlari. Bo'lim sozlamasi uni ochgan uzilishda (pageBreak.section) turadi, birinchi bo'limniki — hujjatning o'zida
import { MARGINS } from './defaults.js';

const OWN = ['landscape', 'margins', 'titlePg', 'fmt', 'start', 'header', 'footer', 'pageNum'];
const ROMAN = [[1000, 'm'], [900, 'cm'], [500, 'd'], [400, 'cd'], [100, 'c'], [90, 'xc'], [50, 'l'], [40, 'xl'], [10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']];
const roman = n => { let s = ''; for (const [v, x] of ROMAN) while (n >= v) { s += x; n -= v; } return s; };
export const pageLabel = (n, fmt) => (fmt === 'roman' && n > 0 ? roman(n) : fmt === 'ROMAN' && n > 0 ? roman(n).toUpperCase() : String(n));

// Hujjat JSON ham, ProseMirror hujjati ham bo'lishi mumkin
const top = doc => (Array.isArray(doc.content) ? doc.content.map(n => ({ type: n.type, attrs: n.attrs })) : doc.content ? doc.content.content.map(n => ({ type: n.type.name, attrs: n.attrs })) : []);
// Har bo'lim: o'z sozlamasi, ko'rinadigan kolontituli va raqami. from — kolontitul egasi (bo'lim raqami): bog'langan bo'lsa, oldingisiniki ko'rinadi
export function sectionsOf(doc) {
  const raw = [doc.attrs || {}, ...top(doc).filter(n => n.type === 'pageBreak' && n.attrs?.section).map(n => n.attrs.section)];
  const out = [];
  raw.forEach((a, i) => {
    const s = { ...Object.fromEntries(OWN.map(k => [k, a[k] ?? null])), margins: { ...MARGINS, ...a.margins }, index: i };
    s.from = Object.fromEntries(['header', 'footer'].map(k => [k, i && a.links?.[k] !== false ? out[i - 1].from[k] : i]));
    const f = raw[s.from.footer].pageNum, h = raw[s.from.header].pageNum;
    out.push({ ...s, header: raw[s.from.header].header || '', footer: raw[s.from.footer].footer || '', pageNum: f?.[0] === 'b' ? f : h?.[0] === 't' ? h : null });
  });
  return out;
}
export const sizeOf = s => (s.landscape ? [29.7, 21] : [21, 29.7]);
// Sahifalar: qaysi bo'lim, yoziladigan raqami, bo'limning birinchi sahifasimi
export function pagesOf(doc, sections = sectionsOf(doc)) {
  let sec = 0, n = sections[0].start ?? 1;
  const make = first => ({ sec, first, label: pageLabel(n, sections[sec].fmt) });
  const out = [make(true)];
  for (const x of top(doc)) if (x.type === 'pageBreak') {
    if (x.attrs?.section) { sec++; n = sections[sec].start ?? n + 1; out.push(make(true)); } else { n++; out.push(make(false)); }
  }
  return out;
}
// Shu sahifaning yuqori va pastki kolontituli: matn va raqam o'rni (c, r)
export function bandOf(page, sections, side) {
  const s = sections[page.sec];
  if (s.titlePg && page.first) return { text: '', num: null };
  return { text: s[side], num: s.pageNum?.[0] === (side === 'header' ? 't' : 'b') ? s.pageNum[1] : null };
}
// Bo'limlar eni har xil bo'lsa, tor bo'lim keng varaq o'rtasida turadi
export function frame(sections) {
  const width = Math.max(...sections.map(s => sizeOf(s)[0]));
  const pads = sections.map(s => { const inset = (width - sizeOf(s)[0]) / 2; return { inset, left: inset + s.margins.left, right: inset + s.margins.right }; });
  return { width, pads, left: Math.min(...pads.map(p => p.left)), right: Math.min(...pads.map(p => p.right)) };
}
