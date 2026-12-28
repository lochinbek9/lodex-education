// AI yuborgan harakatni tekshirib, ustoz bajara oladigan ko'rinishga keltiradi. Ro'yxatda yo'q tugma va qiymat o'tmaydi
import { PICS, STYLE_IDS } from './defaults.js';
import { LISTS } from './mail.js';
import { COLORS, FILLS, FONTS, FORMS, LABELS, LINES, MARKS, SHOWS, SIZES, SYMBOLS } from './ribbon.js';

const n = s => { const v = Number(String(s).replace(',', '.')); return String(s).trim() !== '' && Number.isFinite(v) ? v : null; };
const oneOf = list => v => list.find(x => String(x).toLowerCase() === String(v).trim().toLowerCase());
const pairs = (v, limits) => {
  const out = {};
  for (const part of v.split(';').filter(x => x.trim())) {
    const [k, x] = part.split('=').map(y => y.trim());
    if (k === 'textAlign' && limits.textAlign) { if (!['left', 'center', 'right', 'justify'].includes(x)) return undefined; out[k] = x; continue; }
    const y = n(x ?? '');
    if (!Array.isArray(limits[k]) || y == null || y < limits[k][0] || y > limits[k][1]) return undefined;
    out[k] = y;
  }
  return Object.keys(out).length ? out : undefined;
};
// Oynali tugmalar: «kalit=qiymat;kalit=qiymat». Maydonlar va chegaralar FORMS dan olinadi, matn ichida «;» bo'lmaydi
const ALIGNS = ['left', 'center', 'right', 'justify'];
const FIELD = {
  text: (x, min, max) => (x.trim().length >= min && x.length <= max ? x.trim() : undefined), check: x => ({ true: true, false: false })[x], align: oneOf(ALIGNS),
  font: oneOf(FONTS), size: oneOf(SIZES), color: x => (x === 'auto' ? null : oneOf(COLORS)(x)), label: oneOf(LABELS), math: (x, min, max) => (x.trim() && x.length <= max ? x.trim() : undefined), show: x => Object.values(SHOWS).flat().find(o => o[0] === x)?.[0], item: x => (/^\d{1,3}$/.test(x) ? Number(x) : undefined), intOpt: (x, min, max) => (x === 'continue' ? null : /^\d+$/.test(x) && +x >= min && +x <= max ? Number(x) : undefined),
  col: x => (/^\d$/.test(x) ? Number(x) : undefined),
  pick: (x, list) => list.find(o => o[0] === x)?.[0], pic: oneOf(Object.keys(PICS)),
};
const form = (id, extra = {}) => v => {
  const out = {}, fields = Object.fromEntries(FORMS[id].fields.map(([k, , type, min, max]) => [k, [type, min, max]]));
  for (const part of v.split(';').filter(x => x.trim())) {
    const i = part.indexOf('='), k = part.slice(0, i).trim(), x = part.slice(i + 1);
    if (Object.hasOwn(extra, k)) { const y = extra[k](x.trim()); if (y === undefined) return undefined; out[k] = y; continue; }
    if (i < 1 || !Object.hasOwn(fields, k)) return undefined;
    const [type, min, max] = fields[k], num = n(x);
    const y = FIELD[type] ? FIELD[type](['text', 'math'].includes(type) ? x : x.trim(), min, max) : num != null && num >= min && num <= max && (type !== 'int' || Number.isInteger(num)) ? num : undefined;
    if (y === undefined) return undefined;
    out[k] = y;
  }
  const need = FORMS[id].all ? Object.keys(fields).filter(k => !(fields[k][0] === 'text' && fields[k][1] === 0)) : [];
  if (!need.every(k => k in out) || !Object.keys(extra).every(k => k in out) || Object.keys(out).length <= Object.keys(extra).length) return undefined;
  for (const [k, [type]] of Object.entries(fields)) if (FORMS[id].all && type === 'text' && !(k in out)) out[k] = '';
  return out;
};
const idOf = v => { const m = v.match(/^\s*id=(\d{1,3})\s*$/); return m ? { id: Number(m[1]) } : undefined; };
const text = v => (v.trim() && v.length <= 120 ? v.trim() : undefined);
const VALUE = {
  style: oneOf(STYLE_IDS), styleEdit: form('styleEdit', { id: oneOf(STYLE_IDS) }), toc: form('toc'), picture: form('picture'), picWidth: form('picWidth'), alt: form('alt'),
  caption: form('caption'), colWidth: form('colWidth'), link: form('link'), replace: form('replace'), print: form('print'),
  lang: form('lang'), protect: form('protect'), encrypt: form('encrypt'), pdf: form('pdf'), view: oneOf(['all', 'none', 'orig']), accept: oneOf(['next', 'all', 'stop']), reject: oneOf(['next', 'all', 'stop']), delComment: oneOf(['one', 'all']),
  comment: v => (v.trim() && v.length <= 300 ? v.trim() : undefined), resolve: idOf, delThread: idOf,
  reply: v => { const m = v.match(/^\s*id=(\d{1,3})\s*;\s*text=(.+)$/s); return m && m[2].trim() ? { id: Number(m[1]), text: m[2].trim() } : undefined; },
  spell: v => { const m = v.match(/^\s*word=([^;]+);\s*act=(change|all|skip|add)(?:;\s*to=([^;]+))?\s*$/); return m && (m[3] || ['skip', 'add'].includes(m[2])) ? { word: m[1].trim(), act: m[2], ...(m[3] && { to: m[3].trim() }) } : undefined; },
  sort: v => { const x = form('sort')(v); return x && Number.isInteger(x.by) ? x : undefined; }, calc: form('calc'), mailStart: oneOf(['letters', 'normal']), mailList: form('mailList'), mailField: oneOf([...new Set(Object.values(LISTS).flatMap(x => x.cols))]), mailDone: form('mailDone'),
  mailEdit: v => { const m = v.match(/^\s*skip=((?:\d{1,2}\s*,\s*)*\d{1,2})\s*$/); return m ? { skip: m[1].split(',').map(Number) } : undefined; },
  tabs: form('tabs'), multi: oneOf(['legal']), paste: oneOf(['keep', 'text']),
  note: text, breaks: oneOf(['page', 'next']), linkPrev: oneOf(['header', 'footer']), pnFormat: form('pnFormat'), tof: form('tof'), xref: form('xref'), equation: form('equation'), symbol: oneOf(SYMBOLS),
  header: text, footer: text, pageNum: oneOf(['bc', 'br', 'tc', 'tr', 'none']), fill: oneOf(FILLS), borders: oneOf(['none', 'all']),
  font: oneOf(FONTS), size: oneOf(SIZES), color: oneOf(COLORS), mark: oneOf(Object.keys(MARKS)), line: v => LINES.find(x => x === n(v)),
  table: v => { const m = v.match(/^\s*([1-8])\s*[x×]\s*([1-6])\s*$/i); return m ? { cols: +m[1], rows: +m[2] } : undefined; },
  paraDialog: v => pairs(v, { textAlign: true, left: [0, 15], firstLine: [0, 10], before: [0, 200], after: [0, 200], line: [0.5, 10] }),
  margins: v => pairs(v, { top: [0, 8], bottom: [0, 8], left: [0, 8], right: [0, 8] }),
  orientation: oneOf(['portrait', 'landscape']), del: oneOf(['delRow', 'delCol', 'delTable']),
};
const PLAIN = ['pageBreak', 'tocUpdate', 'titlePg', 'repeatHead', 'grow', 'shrink', 'clear', 'bold', 'italic', 'underline', 'strike', 'bullets', 'numbers', 'left', 'center', 'right', 'justify', 'rowAbove', 'rowBelow', 'colLeft', 'colRight', 'merge', 'split', 'marks', 'indent', 'outdent', 'cut', 'copy', 'tofUpdate', 'fields', 'sup', 'sub', 'track', 'nextChange', 'prevChange', 'unprotect', 'mailShow', 'mailNext', 'mailPrev'];
export const COMMANDS = ['none', 'type', ...Object.keys(VALUE), ...PLAIN];

export function parseBeat(b) {
  const str = (k, max) => (typeof b?.[k] === 'string' ? b[k].slice(0, max) : '');
  const say = str('say', 300), cmd = str('cmd', 20), value = str('value', 300), a = str('select', 300), z = str('to', 300);
  if (!COMMANDS.includes(cmd)) return null;
  const out = { say, ...(a && (a === '#picture' ? { pic: 0 } : { select: z && a !== '*' ? [a, z] : a })) };
  if (cmd === 'type') return value ? { ...out, text: value } : null;
  if (cmd === 'none') return a ? out : null;
  if (PLAIN.includes(cmd)) return { ...out, run: [cmd] };
  const v = VALUE[cmd](value);
  return v === undefined ? null : { ...out, run: [cmd, v] };
}
// Bitta harakat yaramasa, undan keyingilari ham ma'nosiz
export function parseAnswer(raw) {
  if (typeof raw?.say !== 'string' || !raw.say.trim() || !Array.isArray(raw.beats)) return null;
  const beats = [];
  for (const b of raw.beats.slice(0, 8)) { const x = parseBeat(b); if (!x) break; beats.push(x); }
  return { say: raw.say.trim().slice(0, 1500), beats };
}
