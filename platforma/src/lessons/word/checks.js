// Hujjatni tekshirish: har funksiya shart qaytaradi, shart esa ({ doc, saved }) => true/false. doc — TipTap JSON
import { styleSheet } from './defaults.js';
import { sameMath } from './math.js';
import { pagesOf, sectionsOf } from './sections.js';
import { calcsOf, gridOf } from './hisob.js';
import { letters, mailOf } from './mail.js';

const PARA_KEYS = ['line', 'before', 'after', 'firstLine', 'left'];
// Klaviaturadagi turli tutuq belgilari bitta belgi deb hisoblanadi
export const plain = s => s.replace(/[’‘ʻʼ`´]/g, "'").replace(/\s+/g, ' ').trim();
const same = (a, b) => plain(a).toLowerCase() === plain(b).toLowerCase();

// page — nechanchi sahifada (qo'yilgan uzilishlar bo'yicha), pa — uslub va qo'lda berilgan sozlama birga hisoblangan ko'rinishi
export function blocks(doc) {
  const out = [], sheet = styleSheet(doc.attrs), pages = pagesOf(doc);
  let page = 1;
  const walk = (node, ctx) => {
    if (node.type === 'pageBreak') { page++; return; }
    if (node.type === 'paragraph') {
      const attrs = node.attrs || {}, styleId = attrs.styleId || 'normal', base = sheet[styleId] || sheet.normal;
      // O'chirilgan deb belgilangan matn hujjatning hozirgi matniga kirmaydi
      const inner = (node.content || []).filter(c => !c.marks?.some(m => m.type === 'del')), runs = inner.filter(c => ['text', 'tab', 'xref', 'calc', 'mfield'].includes(c.type)).map(c => ({ text: c.type === 'tab' ? '\t' : c.type !== 'text' ? c.attrs.text : c.text, style: styleOf(c, base), link: c.marks?.find(m => m.type === 'link')?.attrs.href || null }));
      const pa = { align: attrs.textAlign || base.align, ...Object.fromEntries(PARA_KEYS.map(k => [k, attrs[k] ?? base[k]])) };
      let gone = '';   // snoskadan oldingi matn
      const notes = [];
      for (const c of inner) { if (c.type === 'text') gone += c.text; else if (['xref', 'calc', 'mfield'].includes(c.type)) gone += c.attrs.text; else if (c.type === 'note') notes.push({ after: gone, text: c.attrs.text }); }
      const math = inner.filter(c => c.type === 'formula').map(c => c.attrs.src);
      out.push({ fields: inner.filter(c => c.type === 'mfield').map(c => c.attrs.name), notes, math, alone: inner.length === 1, refs: inner.filter(c => c.type === 'xref').map(c => c.attrs), sec: pages[page - 1].sec, label: pages[page - 1].label, ...ctx, page, styleId, pa, text: runs.map(r => r.text).join(''), runs, attrs, pics: inner.filter(c => c.type === 'picture').map(c => c.attrs) });
      return;
    }
    const next = { ...ctx };
    if (node.type === 'bulletList' || node.type === 'orderedList') { next.list = node.type; next.listNode = node; next.multi = ctx.multi || !!node.attrs?.multi; next.path = ctx.path || []; }
    if (node.type === 'table') next.table = node;
    if (node.type === 'tableCell') next.cell = node;
    (node.content || []).forEach((c, i) => {
      // Band raqami: oddiy ro'yxatda 1., ko'p darajalida 2.1.
      if (c.type === 'listItem') { const path = [...next.path, i + 1]; walk(c, { ...next, path, num: next.list === 'orderedList' ? `${(next.multi ? path : [i + 1]).join('.')}.` : null }); } else walk(c, next);
    });
  };
  walk(doc, { list: null, table: null, cell: null });
  return out;
}
function styleOf(run, base) {
  const mark = t => run.marks?.find(m => m.type === t);
  const s = mark('textStyle')?.attrs || {};
  return {
    bold: !!mark('bold') || base.bold, italic: !!mark('italic') || base.italic, underline: !!mark('underline'), strike: !!mark('strike'), highlight: !!mark('highlight'), sup: !!mark('superscript'), sub: !!mark('subscript'),
    font: s.fontFamily || base.font, size: parseFloat(s.fontSize) || base.size, color: ink0(s.color || base.color),
  };
}
const ink0 = c => (c && c !== '#000000' ? c : null);
const fits = (have, want) => Object.entries(want).every(([k, v]) => have[k] === v);
const chars = b => b.runs.flatMap(r => [...r.text].map(c => ({ c, style: r.style })));
const ink = x => x.c.trim() !== '';

// Shu matn aynan shunday ko'rinishda
export const style = (text, want) => ({ doc }) => {
  const b = blocks(doc).find(x => x.text.includes(text));
  if (!b) return false;
  const all = b.runs.flatMap(r => Array.from({ length: r.text.length }, () => r.style)), i = b.text.indexOf(text);
  return all.slice(i, i + text.length).every((s, k) => text[k] === ' ' || fits(s, want));
};
// Butun hujjat matni shunday (except — bundan mustasno bo'laklar)
export const allText = (want, except = []) => ({ doc }) => {
  const list = blocks(doc).filter(b => b.text.trim());
  return list.length > 0 && list.every(b => {
    const skip = except.filter(e => b.text.includes(e)).map(e => [b.text.indexOf(e), b.text.indexOf(e) + e.length]);
    let i = 0;
    return b.runs.every(r => { const from = i; i += r.text.length; return fits(r.style, want) || [...r.text].every((c, k) => c.trim() === '' || skip.some(([s, e]) => from + k >= s && from + k < e)); });
  });
};
// Shu matnlar turgan abzaslar shunday sozlangan
export const para = (texts, want) => ({ doc }) => {
  const bs = blocks(doc);
  return [texts].flat().every(t => {
    const b = bs.find(x => x.text.includes(t));
    return !!b && fits(b.pa, want);
  });
};
// Shu qatorlar bitta ro'yxatda va undagi yagona bandlar
export const list = (texts, type) => ({ doc }) => {
  const bs = blocks(doc), found = texts.map(t => bs.find(b => b.text.includes(t)));
  return found.every(b => b && b.list === type && b.listNode === found[0].listNode) && found[0].listNode.content.length === texts.length;
};
const tables = doc => { const out = []; const walk = n => { if (n.type === 'table') out.push(n); else (n.content || []).forEach(walk); }; walk(doc); return out; };
const inside = c => blocks({ type: 'doc', content: c.content });
const cellText = c => inside(c).map(b => b.text).join(' ').trim();
// Kamida bitta jadval shunday. merged — birinchi qatori bitta katak va unda shu matn, headRow — ustun nomlari turgan qator (0 dan),
// fillHead — o'sha qator bo'yalgan, noBorders — chiziqsiz, right — raqamli ustun o'ngga tekislangan, width: [ustun, sm], has — ichida shu matn bor
export const table = ({ rows, cols, head, full, boldHead, headRow = 0, merged, fillHead, centerHead, noBorders, repeatHead, right, width, has }) => ({ doc }) => tables(doc).some(t => {
  const grid = t.content.map(r => r.content), top = grid[headRow];
  if (!top) return false;
  return (!rows || grid.length === rows) && (!cols || grid[0].reduce((n, c) => n + (c.attrs?.colspan || 1), 0) === cols)
    && (!merged || (grid[0].length === 1 && grid[0][0].attrs?.colspan > 1 && same(cellText(grid[0][0]), merged)))
    && (!has || grid.flat().some(c => plain(cellText(c)).includes(plain(has))))
    && (!fillHead || top.every(c => c.attrs?.fill))
    && (!centerHead || top.flatMap(inside).every(b => b.pa.align === 'center'))
    && (!noBorders || t.attrs?.borders === 'none')
    && (!repeatHead || !!t.attrs?.repeatHead)
    && (right == null || grid.slice(headRow + 1).every(r => r[right] && inside(r[right]).every(b => b.pa.align === 'right')))
    && (!width || grid.every(r => r.length === 1 || r[width[0]]?.attrs?.cw === width[1]))
    && (!head || head.every((h, i) => top[i] && same(cellText(top[i]), h)))
    && (!full || grid.flat().every(c => cellText(c)))
    && (!boldHead || blocks({ type: 'doc', attrs: doc.attrs, content: top }).every(b => b.text.trim() && chars(b).filter(ink).every(x => x.style.bold)));
});
const fitsSection = (s, want) => Object.entries(want).every(([k, v]) => (k === 'landscape' || k === 'titlePg' ? !!s[k] === v : k in s.margins ? s.margins[k] === v : ['header', 'footer'].includes(k) ? same(s[k], v) : s[k] === v));
export const page = want => ({ doc }) => fitsSection(sectionsOf(doc)[0], want);
// Kolontitul, sahifa raqami va birinchi sahifa sozlamasi
export const band = want => ({ doc }) => { const s = sectionsOf(doc)[0]; return Object.entries(want).every(([k, v]) => (typeof v === 'string' && k !== 'pageNum' ? same(s[k] || '', v) : (s[k] || null) === (v || null))); };
// Shu matn turgan bo'lim shunday sozlangan. label — sahifasiga yoziladigan raqam, own — kolontituli o'ziniki ('footer')
export const section = (text, { label, own, ...want }) => ({ doc }) => { const b = blocks(doc).find(x => x.text.includes(text)), s = b && sectionsOf(doc)[b.sec]; return !!s && fitsSection(s, want) && (label == null || b.label === label) && (!own || s.from[own] === b.sec); };
export const apart = (...texts) => ({ doc }) => { const bs = blocks(doc), at = texts.map(t => bs.find(b => b.text.includes(t))?.sec); return at.every((x, i) => x != null && (!i || x > at[i - 1])); };
// Snoska aynan shu matndan keyin turibdi, izohida has bor yoki kamida min belgi yozilgan
export const noted = (after, { has, min = 1 } = {}) => ({ doc }) => blocks(doc).some(b => b.notes.some(n => plain(n.after).endsWith(plain(after)) && plain(n.text).length >= min && (!has || plain(n.text).toLowerCase().includes(plain(has).toLowerCase()))));
// Havola hozir nimani ko'rsatishi kerak
const refNow = (bs, r) => { const b = bs.find(x => x.attrs.anchor === r.to); return !b ? null : r.show === 'page' ? b.label : r.show === 'num' ? b.num?.replace(/\.$/, '') : r.show === 'label' ? b.text.match(/^(Rasm|Jadval) \d+/)?.[0] : b.text.trim(); };
// near turgan abzasda to abzasiga havola bor va u eskirmagan
export const refers = (near, to, show) => ({ doc }) => { const bs = blocks(doc); return bs.some(b => plain(b.text).includes(plain(near)) && b.refs.some(r => (!show || r.show === show) && bs.some(x => x.attrs.anchor === r.to && x.text.includes(to)) && r.text === refNow(bs, r))); };
export const staleRefs = doc => { const bs = blocks(doc); return bs.flatMap(b => b.refs).filter(r => r.text !== refNow(bs, r)).length; };
export const formula = (src, alone = true) => ({ doc }) => blocks(doc).some(b => (!alone || b.alone) && b.math.some(m => sameMath(m, src)));
// Hamma bo'limda shunday
export const pages = want => ({ doc }) => sectionsOf(doc).every(s => fitsSection(s, want));
// Matnning oxirgi belgisi yuqori yoki pastki indeksda, qolgani oddiy: raised('m2', 'sup')
export const raised = (text, kind) => ({ doc }) => blocks(doc).some(b => { const all = chars(b), i = all.map(x => x.c).join('').indexOf(text); return i >= 0 && all.slice(i, i + text.length).every((x, k) => x.style[kind] === (k === text.length - 1)); });
// Ikki bo'lak orasida uzilmas probel turibdi
export const glued = (a, b) => ({ doc }) => blocks(doc).some(x => x.text.includes(`${a}\u00a0${b}`));
export const styled = (texts, id) => ({ doc }) => { const bs = blocks(doc); return [texts].flat().every(t => bs.some(b => b.styleId === id && b.text.includes(t))); };
// Uslubning o'zi shunday sozlangan
export const sheet = (id, want) => ({ doc }) => { const s = styleSheet(doc.attrs)[id]; return fits({ ...s, color: ink0(s.color) }, want); };
// Shu matn yangi sahifadan boshlanadi
export const newPage = texts => ({ doc }) => {
  const bs = blocks(doc).filter(b => b.text.trim() || b.pics.length || b.math.length);
  return [texts].flat().every(t => { const i = bs.findIndex(b => b.text.trim().startsWith(t)); return i > 0 && bs[i].page > bs[i - 1].page; });
};
export function headingsOf(doc, levels) {
  return blocks(doc).filter(b => !b.table && !b.list && b.text.trim() && Number(b.styleId.slice(1)) <= levels && /^h\d$/.test(b.styleId)).map(b => ({ text: b.text.trim(), level: Number(b.styleId[1]), page: b.label }));
}
const captionsOf = (doc, label) => blocks(doc).filter(b => b.styleId === 'caption' && b.text.startsWith(`${label} `)).map(b => ({ text: b.text.trim(), level: 1, page: b.label }));
const tocs = (doc, label = null) => (doc.content || []).filter(n => n.type === 'toc' && (n.attrs.label || null) === label);
const flat = list => JSON.stringify(list.map(x => [x.text, x.level, String(x.page)]));
export const tocState = (doc, label = null) => { const t = tocs(doc, label); return !t.length ? 'none' : t.every(n => flat(n.attrs.entries) === flat(label ? captionsOf(doc, label) : headingsOf(doc, n.attrs.levels))) ? 'fresh' : 'stale'; };
// Bitta mundarija (label — rasm yoki jadvallar ro'yxati) bor, u yangilangan va unda kamida min ta yozuv
export const toc = (min = 1, label = null) => ({ doc }) => tocs(doc, label).length === 1 && tocs(doc, label)[0].attrs.entries.length >= min && tocState(doc, label) === 'fresh';
export const picture = ({ src, width, alt, align }) => ({ doc }) => blocks(doc).some(b => (!align || b.pa.align === align) && b.pics.some(p => (!src || p.src === src) && (!width || p.width === width) && (!alt || plain(p.alt).length >= alt)));
// Nomi bor: rasmniki rasm tagida, jadvalniki jadval ustida
export const caption = label => ({ doc }) => {
  const c = doc.content || [], bare = n => (n?.type === 'paragraph' ? (n.content || []).filter(x => x.type === 'text').map(x => x.text).join('') : '');
  return c.some((n, i) => n.attrs?.styleId === 'caption' && new RegExp(`^${label} \\d+\\. \\S`).test(bare(n)) && (label === 'Rasm' ? (c[i - 1]?.content || []).some(x => x.type === 'picture') : c[i + 1]?.type === 'table'));
};
const allOf = doc => plain(blocks(doc).map(b => b.text).join('\n'));
export const hasText = (text, times = 1) => ({ doc }) => allOf(doc).split(plain(text)).length - 1 >= times;
// Matn roppa-rosa bir marta uchraydi: ko'chirilgan, nusxasi qolmagan
export const once = text => ({ doc }) => allOf(doc).split(plain(text)).length === 2;
export const noText = text => ({ doc }) => blocks(doc).some(b => b.text.trim()) && !allOf(doc).toLowerCase().includes(plain(text).toLowerCase());
export const linked = (text, url) => ({ doc }) => blocks(doc).some(b => b.text.includes(text) && plain(b.runs.filter(r => r.link === url).map(r => r.text).join('')) === plain(text));
export const printed = want => ({ printed: p }) => !!p && (!want.copies || p.copies === want.copies) && (want.pages == null || p.pages.replace(/\s/g, '').replace(/[–—]/g, '-') === want.pages);
// Matnga qo'lda shrift berilmagan: ko'rinish faqat uslubdan keladi
export const noDirect = () => ({ doc }) => { const text = blocks(doc).some(b => b.text.trim()), raw = JSON.stringify(doc.content); return text && !raw.includes('"textStyle"'); };
export const noEmpties = () => ({ doc }) => { const c = doc.content || []; return blocks(doc).some(b => b.text.trim()) && c.slice(0, -1).every((n, i) => n.type !== 'paragraph' || n.content?.length || c[i + 1].type === 'table'); };
export const noDoubleSpaces = () => ({ doc }) => blocks(doc).some(b => b.text.trim()) && !blocks(doc).some(b => /\S {2,}\S/.test(b.text));
export const noBrackets = () => ({ doc }) => blocks(doc).some(b => b.text.trim()) && !blocks(doc).some(b => /\[[^\]]+\]/.test(b.text));
// Bandlar aynan shu avtomatik raqamlar bilan turadi: { 'matn': '2.1.' }, null — istalgan raqam
export const numbered = want => ({ doc }) => { const bs = blocks(doc); return Object.entries(want).every(([x, num]) => bs.some(b => b.multi && (num == null || b.num === num) && b.text.includes(x))); };
// Yashirin belgilar ko'rsatilgan (on) yoki yashirilgan
export const signs = on => ({ doc }) => blocks(doc).some(b => b.text.trim()) && !!doc.attrs?.marks === on;
// Shu matnli abzaslarda Tab bor, qo'lda surilgan probel va nuqtalar yo'q
export const tabbed = texts => ({ doc }) => { const bs = blocks(doc); return [texts].flat().every(x => { const b = bs.find(y => y.text.includes(x)); return !!b && /\t/.test(b.text.trimStart()) && !/ {2,}|\.{3,}|_{2,}/.test(b.text); }); };
export const tabStop = (texts, want) => ({ doc }) => { const bs = blocks(doc); return [texts].flat().every(x => (bs.find(y => y.text.includes(x))?.attrs.tabs || []).some(s => fits(s, want))); };
export const saved = () => ({ saved: s }) => !!s;
// Abzas boshida bo'sh joylar yo'q: matn probel bilan surilmagan
export const noSpaces = () => ({ doc }) => blocks(doc).every(b => !/^\s/.test(b.text) || !b.text.trim());
// [qavsdagi] joylar to'ldirilgan va matn berilgan bo'laklar orasida kamida min belgi yozilgan
export const filled = (start, min) => ({ doc }) => {
  const b = blocks(doc).find(x => x.text.includes(start));
  return !!b && !/[[\]]/.test(b.text) && b.text.slice(b.text.indexOf(start) + start.length).trim().length >= min;
};

// Tekshirish bo'limi (review.js). Tuzatishlar: { type, by, text }, izohlar: joyi matnda qolganlari
export function edits(doc) {
  const out = [];
  const walk = n => {
    let last = null;
    for (const c of n.content || []) {
      const m = c.marks?.find(x => x.type === 'del') || c.marks?.find(x => x.type === 'ins');
      if (c.content) walk(c);
      if (!m) { last = null; continue; }
      const by = m.attrs?.by || null, text = c.text ?? '';
      if (last && last.type === m.type && last.by === by) last.text += text; else { last = { type: m.type, by, text }; out.push(last); }
    }
  };
  walk(doc);
  return out;
}
export function talks(doc) {
  const at = new Map();
  const walk = n => (n.content || []).forEach(c => { for (const m of c.marks || []) if (m.type === 'comment') at.set(m.attrs.id, (at.get(m.attrs.id) || '') + (c.text ?? '')); walk(c); });
  walk(doc);
  return (doc.attrs?.comments || []).filter(c => at.has(c.id)).map(c => ({ ...c, quote: at.get(c.id) }));
}
const hasLen = (s, { has, min = 1 } = {}) => plain(s).length >= min && (!has || plain(s).toLowerCase().includes(plain(has).toLowerCase()));
// O'quvchi shu matnga izoh yozgan
export const commented = (text, want) => ({ doc }) => talks(doc).some(c => !c.by && plain(c.quote).includes(plain(text)) && hasLen(c.text, want));
export const replied = (id, want) => ({ doc }) => talks(doc).some(c => c.id === id && c.replies.some(r => !r.by && hasLen(r.text, want)));
export const resolved = id => ({ doc }) => talks(doc).some(c => c.id === id && c.done);
export const noThread = id => ({ doc }) => filledDoc(doc) && !talks(doc).some(c => id == null || c.id === id);
const filledDoc = doc => blocks(doc).some(b => b.text.trim());
export const tracking = on => ({ doc }) => filledDoc(doc) && !!doc.attrs?.track === on;
export const viewed = v => ({ doc }) => filledDoc(doc) && (doc.attrs?.view || 'all') === v;
// Hal qilinmagan tuzatish yo'q. by berilsa — faqat o'sha odamniki, null — o'quvchiniki
export const noEdits = by => ({ doc }) => filledDoc(doc) && !edits(doc).some(e => by === undefined || e.by === by);
// Matnning hozirgi holati shunday va unda hal qilinmagan tuzatish yo'q
export const settled = text => ({ doc }) => {
  let ok = false;
  const walk = n => { if (n.type === 'paragraph') { const all = (n.content || []).map(c => ({ s: c.text ?? '', m: !!c.marks?.some(x => x.type === 'ins' || x.type === 'del') })), s = all.map(x => x.s).join(''), i = s.indexOf(text); if (i >= 0) { let k = 0; ok ||= all.every(x => { const a = k; k += x.s.length; return !x.m || k <= i || a >= i + text.length; }); } } else (n.content || []).forEach(walk); };
  walk(doc);
  return ok;
};
// O'quvchining tuzatishi kuzatuvda qolgan: eskisi chizilgan, yangisi yozilgan
export const edited = (gone, text) => ({ doc }) => { const e = edits(doc).filter(x => !x.by); return (!gone || e.some(x => x.type === 'del' && x.text.includes(gone))) && (!text || e.some(x => x.type === 'ins' && x.text.includes(text))); };
// Imloda qolgan xatolar (review.js dagi misspelt bilan bir xil qoida)
export const typos = doc => { const { spell, lang } = doc.attrs || {}; return !spell ? [] : blocks(doc).flatMap(b => [...b.text.matchAll(/[\p{L}\p{M}'’‘ʻʼ-]{2,}/gu)].map(m => m[0])).filter(x => !(spell.skip || []).includes(x) && ((lang || 'uz') !== 'uz' || Object.hasOwn(spell.words, x))); };
export const spelt = (bad, good, times = 1) => ({ doc }) => !typos(doc).includes(bad) && !blocks(doc).some(b => b.text.includes(bad)) && allOf(doc).split(plain(good)).length - 1 >= times;
export const accepted = word => ({ doc }) => !!doc.attrs?.spell?.skip?.includes(word) && allOf(doc).includes(plain(word));
export const noTypos = () => ({ doc }) => filledDoc(doc) && !!doc.attrs?.spell && typos(doc).length === 0;
export const language = id => ({ doc }) => filledDoc(doc) && (doc.attrs?.lang || 'uz') === id;
// Word'dagi «Статистика»: so'z — probellar orasidagi bo'lak
export function tally(doc) {
  const bs = blocks(doc), all = [...bs.map(b => b.text), ...bs.flatMap(b => b.notes.map(n => n.text))].filter(s => s.trim());
  return { words: all.reduce((n, s) => n + s.trim().split(/\s+/).length, 0), chars: all.join('').replace(/\s/g, '').length, spaces: all.join('').length, paras: all.length };
}
export const wordsOf = (doc, start) => { const b = blocks(doc).find(x => x.text.includes(start)); return b ? b.text.trim().split(/\s+/).length : 0; };
// Yorliqdan keyin yozilgan son shu abzasning haqiqiy so'zlar soniga teng
export const counted = (label, start) => ({ doc }) => { const n = blocks(doc).find(x => x.text.includes(label))?.text.split(label)[1]?.match(/\d+/)?.[0]; return !!n && Number(n) === wordsOf(doc, start); };
export const maxWords = (start, max, min = 1) => ({ doc }) => { const n = wordsOf(doc, start); return n >= min && n <= max; };
export const guarded = (kind, lock) => ({ doc }) => filledDoc(doc) && doc.attrs?.protect?.kind === kind && (!lock || !!doc.attrs.protect.lock);
export const locked = () => ({ doc }) => filledDoc(doc) && !!doc.attrs?.locked;
// PDF qilib chiqarilgan. name — nomi shu ko'rinishda (regex)
export const exported = ({ name, pages } = {}) => ({ pdf }) => !!pdf && (!name || name.test(pdf.name.trim().replace(/\.pdf$/i, ''))) && (pages == null || pdf.pages.replace(/\s/g, '').replace(/[–—]/g, '-') === pages);
// Jadvalda shu kataklar bilan boshlanadigan qator bor: row('Kartrij', ['Kartrij', '20'])
export const row = (key, cells) => ({ doc }) => tables(doc).some(t => gridOf(t).some(r => r[0]?.startsWith(key) && cells.every((x, i) => r[i].replaceAll('\u00a0', ' ') === x)));
// Jadval: shu matnli qatorlar aynan shu tartibda ketma-ket turadi. last — oxirgi qatorda shu matn bor
export const ordered = (keys, { last } = {}) => ({ doc }) => tables(doc).some(t => {
  const rows = t.content.map(r => r.content.map(c => plain(cellText(c))).join(' | ')), at = keys.map(k => rows.findIndex(r => r.includes(plain(k))));
  return at.every((x, i) => x >= 0 && (!i || x === at[i - 1] + 1)) && (!last || rows.at(-1).includes(plain(last)));
});
// Shu yozuvli qatorda formula turibdi, natijasi value va eskirmagan. fmt — son ko'rinishi, fn — formulada shu nom bor
export const computed = (row, value, { fmt, fn } = {}) => ({ doc }) => calcsOf(doc).some(c => c.row.some(x => plain(x).includes(plain(row))) && c.value === value && c.text === c.now && (!fmt || c.fmt === fmt) && (!fn || c.expr.toUpperCase().includes(fn)));
// Shu abzasda qo'lda yozilgan emas, haqiqiy birlashtirish maydoni bor
export const fielded = (near, ...names) => ({ doc }) => blocks(doc).some(b => plain(b.text).includes(plain(near)) && names.every(n => b.fields.includes(n)));
export const mailed = want => ({ doc }) => { const m = mailOf(doc.attrs); return Object.entries(want).every(([k, v]) => (k === 'count' ? letters(m).length === v : k === 'shown' ? (m.show != null) === v : k === 'skip' ? m.skip.join() === v.join() : m[k] === v)); };
export const merged = (n, range = 'all') => ({ merged: x }) => !!x && x.n === n && x.range === range;
export const templated = () => ({ saved: s }) => s === 'dotx';
export const every = (...tests) => ctx => tests.every(t => t(ctx));
