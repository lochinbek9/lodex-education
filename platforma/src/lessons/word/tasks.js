// Ustozning ishi: namunaviy yechimni hujjatga qo'llash, natijani solishtirish, qolgan farqni aytish.
// Topshiriq qismi (harakat): { select | at | pic | cells | gap | change (shu matnli tuzatish), edge ('start' | 'after'), tail, enter ('keep' — formati bilan), text, key: 'tab' | 'F9', trim, squeeze (bo'sh abzaslarni o'chirish), run: [tugma, qiymat], say }. enter — joy tanlangach yangi abzas ochiladi
import { Editor } from '@tiptap/core';
import { blocks, edits, staleRefs, talks, tocState, typos } from './checks.js';
import { cells, newLine, run, selectPlace, tabKey } from './commands.js';
import { DEFAULTS, MARGINS, styleSheet } from './defaults.js';
import { trackerKey } from './review.js';
import { extensions } from './schema.js';
import { sectionsOf } from './sections.js';
import { calcsOf, gridOf, staleCalcs } from './hisob.js';
import { chosen, letters, mailOf } from './mail.js';

export { cells };
export const located = a => a.select != null || a.at != null || a.pic != null || a.cells != null || a.gap != null || a.change != null;
// Kataklarga yoziladigan matn: ro'yxat (birinchi katakdan) yoki { from, words }
export const words = v => (Array.isArray(v) ? { from: 0, words: v } : v);
const headCells = state => { let n = 0; state.doc.descendants(x => { if (!n && x.type.name === 'tableRow') n = x.childCount; }); return cells(state).slice(0, n); };
export const leading = state => { let hit = null; state.doc.descendants((n, pos) => { const s = !hit && n.isTextblock && n.textContent.match(/^\s+(?=\S)/); if (s) hit = { from: pos + 1, to: pos + 1 + s[0].length }; }); return hit; };
// Matnlar orasidagi birinchi bo'sh abzas
export const emptyLine = state => { let hit = null; state.doc.forEach((n, pos, i) => { if (!hit && n.type.name === 'paragraph' && !n.content.size && i < state.doc.childCount - 1 && state.doc.child(i + 1).type.name !== 'table') hit = { from: pos, to: pos + n.nodeSize }; }); return hit; };
export const headRange = state => { const h = headCells(state); return { from: h[0].from, to: h.at(-1).to }; };

const EXTRA = {
  save: (e, v, ctx) => { ctx.saved = v === 'dotx' ? v : true; },
  print: (e, v, ctx) => { ctx.printed = v; },
  pdf: (e, v, ctx) => { ctx.pdf = v; },
  mailDone: (e, { range }, ctx) => { const m = mailOf(e.state.doc.attrs); if (!m.list) throw new Error('ro\'yxat yo\'q'); ctx.merged = { range, n: chosen(m, range).length }; },
  stats: () => {},
  cells: (e, v) => words(v).words.forEach((x, i) => { const c = cells(e.state)[words(v).from + i]; e.commands.insertContentAt({ from: c.start, to: c.end }, { type: 'paragraph', content: [{ type: 'text', text: x }] }); }),
  boldHead: e => headCells(e.state).forEach((_, i) => { const c = headCells(e.state)[i]; e.chain().setTextSelection({ from: c.from, to: c.to }).setBold().run(); }),
};
export function apply(e, ctx, a) {
  if (a.trim) for (let r = leading(e.state); r; r = leading(e.state)) e.commands.deleteRange(r);
  if (a.squeeze) for (let r = emptyLine(e.state); r; r = emptyLine(e.state)) e.commands.deleteRange(r);
  if (located(a)) selectPlace(e, a);
  if (a.enter) newLine(e, a.enter === 'keep');
  if (a.text) e.commands.insertContent({ type: 'text', text: a.text });
  if (a.key === 'tab') tabKey(e);
  if (a.key === 'F9' && run(e, 'fields') === false) throw new Error('bajarilmadi: F9');
  if (a.run) { const [id, v] = a.run; if (EXTRA[id]) EXTRA[id](e, v, ctx); else if (run(e, id, v) === false) throw new Error(`bajarilmadi: ${id}`); }
}
// Ko'rsatib o'tiladigan qadamda joy qadamning o'zida, mustaqil bandda har harakatda yozilgan
// Mustaqil ishda bandni bajarishdan oldin nimani belgilash kerak: yechimdan olinadi
export const brief = raw => { const s = raw.replace(/[«»]/g, ''); return (s.length > 40 ? `${s.slice(0, 38).replace(/[\s,;:]+\S*$/, '')}…` : s); };
export function aims(task) {
  const out = [];
  for (const a of task.solve || []) {
    if (Array.isArray(a)) continue;
    const x = [a.select ?? a.at ?? []].flat();
    const one = a.select === '*' ? ['all'] : a.cells ? ['cells'] : a.pic != null ? ['pic'] : a.gap ? ['gap', { a: brief(a.gap) }] : a.change ? ['change', { a: brief(a.change) }] : a.run?.[0] === 'boldHead' ? ['head'] : x.length > 1 ? ['range', { a: brief(x[0]), b: brief(x[1]) }] : a.tail ? ['tail', { a: brief(x[0]) }] : a.select ? ['part', { a: brief(x[0]) }] : x.length ? [a.edge || 'at', { a: brief(x[0]) }] : null;
    if (one && !out.some(o => JSON.stringify(o) === JSON.stringify(one))) out.push(one);
  }
  return out;
}

export const actions = task => task.solve.map((a, i) => (Array.isArray(a) ? { ...(i === 0 && Object.fromEntries(['select', 'at', 'pic', 'cells', 'gap', 'change', 'edge', 'tail', 'enter'].filter(k => task[k] != null).map(k => [k, task[k]]))), run: a } : a));
// full — oldingi bandlar bajarilmagan bo'lsa, ular bilan birga to'liq yo'l
const ways = task => [actions(task), ...(task.full ? [task.full] : [])];
// Ko'rinmas nusxa. Oynasiz muharrirda qo'shimchalar ulanmaydi, tuzatishlarni kuzatish esa bu yerda ham ishlashi kerak
export function headless(doc) {
  const e = new Editor({ element: null, extensions: extensions(), content: doc });
  e.editorState = e.state.reconfigure({ plugins: e.extensionManager.plugins.filter(p => p.spec.key === trackerKey) });
  return e;
}
// Harakatlarni ko'rinmas nusxada bajaradi. Bajarib bo'lmasa null
export function attempt(doc, list) {
  const e = headless(doc), ctx = {};
  try { list.forEach(a => apply(e, ctx, a)); return { doc: e.getJSON(), saved: ctx.saved || false, printed: ctx.printed, pdf: ctx.pdf, merged: ctx.merged }; } catch { return null; } finally { e.destroy(); }
}
const tasksOf = part => part.steps || part.items;
// i-topshiriq oldidagi namunaviy hujjat
export const before = (part, i) => attempt(part.doc, tasksOf(part).slice(0, i).flatMap(x => actions(x)))?.doc ?? part.doc;
// Topshiriqni qaysi hujjatda ko'rsatish mumkin: avval o'quvchiniki, u yaramasa namunaviysi
export function plan(doc, part, i) {
  const task = tasksOf(part)[i];
  for (const [from, own, list] of [...ways(task).map(x => [doc, true, x]), [before(part, i), false, actions(task)]]) {
    const r = attempt(from, list);
    if (r && task.check(r)) return { doc: from, list, own, want: r.doc };
  }
  return null;
}

const STYLE = ['font', 'size', 'bold', 'italic', 'underline', 'strike', 'color', 'highlight', 'sup', 'sub'];
const PARA = ['align', 'line', 'before', 'after', 'firstLine', 'left'];
const SHEET = ['font', 'size', 'bold', 'color', 'align', 'line', 'before', 'after'];
const trim0 = s => s.replace(/\s+/g, ' ').trim();
const tables = doc => (doc.content || []).filter(n => n.type === 'table').map(n => `${n.content[0].content.reduce((s, c) => s + (c.attrs?.colspan || 1), 0)}×${n.content.length}`);
// Hozirgi hujjat namunadan nimasi bilan farq qiladi: [{ what, text, have, want }]. Matnning o'zi solishtirilmaydi
export function diff(have, want) {
  const out = [], add = (what, text, h, w) => { if (h !== w) out.push({ what, text, have: h, want: w }); };
  const sa = sectionsOf(have), sb = sectionsOf(want);
  add('sections', '', sa.length, sb.length);
  if (sa.length === sb.length) sb.forEach((y, i) => {
    const x = sa[i], where = sb.length > 1 ? `section:${i + 1}` : '';
    for (const k of Object.keys(MARGINS)) add(`margin.${k}`, where, x.margins[k], y.margins[k]);
    for (const k of ['landscape', 'titlePg']) add(k, where, !!x[k], !!y[k]);
    for (const k of ['header', 'footer']) { add(k, where, x[k], y[k]); add(`own.${k}`, where, x.from[k] === i, y.from[k] === i); }
    add('pageNum', where, x.pageNum, y.pageNum); add('fmt', where, x.fmt || null, y.fmt || null); add('start', where, x.start, y.start);
  });
  add('marks', '', !!have.attrs?.marks, !!want.attrs?.marks);
  // Tekshirish bo'limi
  const at0 = (d, k, v) => d.attrs?.[k] ?? v;
  add('lang', '', at0(have, 'lang', 'uz'), at0(want, 'lang', 'uz'));
  if (at0(have, 'lang', 'uz') === at0(want, 'lang', 'uz')) add('typos', '', typos(have).length, typos(want).length);
  add('track', '', !!have.attrs?.track, !!want.attrs?.track); add('view', '', at0(have, 'view', 'all'), at0(want, 'view', 'all'));
  add('protect', '', have.attrs?.protect?.kind ?? null, want.attrs?.protect?.kind ?? null); add('locked', '', !!have.attrs?.locked, !!want.attrs?.locked);
  const byMe = d => edits(d).filter(x => !x.by).length, others = d => edits(d).length - byMe(d);
  add('pending', '', others(have), others(want)); add('mine', '', byMe(have), byMe(want));
  const cw = talks(want), ch = talks(have);
  add('threads', '', ch.length, cw.length);
  for (const c of cw) { const x = ch.find(y => y.id === c.id); if (!x) continue; add('replies', c.quote, x.replies.length, c.replies.length); add('done', c.quote, !!x.done, !!c.done); }
  add('table', '', tables(have).join(', '), tables(want).join(', '));
  add('toc', '', tocState(have), tocState(want));
  for (const x of ['Rasm', 'Jadval']) add(`tof.${x}`, '', tocState(have, x), tocState(want, x));
  add('fields', '', staleRefs(have) + staleCalcs(have), staleRefs(want) + staleCalcs(want));
  add('calc', '', calcsOf(have).length, calcsOf(want).length);
  const mh = mailOf(have.attrs), mw = mailOf(want.attrs);
  add('mailType', '', mh.type, mw.type); add('mailList', '', mh.list, mw.list); add('mailShow', '', mh.show != null, mw.show != null);
  if (mh.list === mw.list && mh.skip.join() !== mw.skip.join()) out.push({ what: 'mailSkip', text: '', have: letters(mh).length, want: letters(mw).length });
  const maths = d => blocks(d).flatMap(b => b.math).map(m => m.replace(/\s/g, '')).sort().join('; ');
  add('math', '', maths(have), maths(want));
  const marksOf = (d, f) => blocks(d).flatMap(f).sort(), only = (x, y) => { const z = [...y]; return x.filter(v => { const i = z.indexOf(v); if (i >= 0) z.splice(i, 1); return i < 0; }); };
  // Snoska: qaysi matndan keyin; izohi yozilmagan bo'lsa ham aytiladi
  const at = b => b.notes.map(n => trim0(n.after).split(' ').slice(-4).join(' '));
  for (const x of only(marksOf(want, at), marksOf(have, at))) add('note', x, false, true);
  add('noteText', '', blocks(have).flatMap(b => b.notes).filter(n => !n.text.trim()).length, 0);
  const fieldsIn = b => b.fields;
  for (const x of only(marksOf(want, fieldsIn), marksOf(have, fieldsIn))) add('mfield', x, false, true);
  const refs = d => blocks(d).flatMap(b => b.refs).length;
  add('xref', '', refs(have), refs(want));
  // Uslubning o'zidagi farq har abzasda qaytarilmaydi
  const sh = styleSheet(have.attrs), sw = styleSheet(want.attrs), told = new Set();
  for (const id of Object.keys(sw)) for (const k of SHEET) if (sh[id][k] !== sw[id][k]) {
    told.add(`${id}|${k}`);
    if (want.attrs?.styles?.[id]?.[k] !== undefined || have.attrs?.styles?.[id]?.[k] !== undefined) add(`sheet.${k}`, `style:${id}`, sh[id][k], sw[id][k]);
  }
  const caps = d => blocks(d).filter(b => b.styleId === 'caption').length;
  add('caption', '', caps(have), caps(want));
  const pics = d => blocks(d).flatMap(b => b.pics.map(x => ({ ...x, align: b.pa.align }))), ph = pics(have), pw = pics(want);
  add('picture', '', ph.length, pw.length);
  if (ph.length === pw.length) pw.forEach((p, i) => { add('picWidth', '', ph[i].width, p.width); add('picAlign', '', ph[i].align, p.align); add('alt', '', !!ph[i].alt.trim(), !!p.alt.trim()); });
  const tableNodes = d => (d.content || []).filter(n => n.type === 'table'), th = tableNodes(have);
  if (tables(have).join() === tables(want).join()) tableNodes(want).forEach((t, i) => {
    const keys = x => gridOf(x).map(r => r.filter(s => !/^=/.test(s)).join('|')), kh = keys(th[i]), kw = keys(t);
    if (kh.join('\n') !== kw.join('\n') && [...kh].sort().join('\n') === [...kw].sort().join('\n')) add('order', '', false, true);
    add('borders', '', th[i].attrs?.borders !== 'none', t.attrs?.borders !== 'none');
    add('repeatHead', '', !!th[i].attrs?.repeatHead, !!t.attrs?.repeatHead);
    const grid = x => x.content.flatMap(r => r.content), gh = grid(th[i]), gw = grid(t);
    add('merge', '', gh.length !== gw.length, false);
    if (gh.length === gw.length) { const k = gw.findIndex((c, j) => !!c.attrs.fill !== !!gh[j].attrs.fill); if (k >= 0) add('fill', '', !!gh[k].attrs.fill, !!gw[k].attrs.fill); const m = gw.findIndex((c, j) => (c.attrs.cw ?? null) !== (gh[j].attrs.cw ?? null)); if (m >= 0) add('colWidth', '', gh[m].attrs.cw ?? null, gw[m].attrs.cw ?? null); }
  });
  const rest = blocks(have), trim = s => s.replace(/\s+/g, ' ').trim();
  // Qo'lda qo'yilgan uzilishlar: qaysi abzas yangi sahifadan boshlanishi kerak
  const starts = d => { const bs = blocks(d).filter(b => trim(b.text)); return new Set(bs.filter((b, i) => i && b.page > bs[i - 1].page).map(b => trim(b.text))); };
  const nh = starts(have), nw = starts(want);
  for (const x of new Set([...nh, ...nw])) add('newPage', x, nh.has(x), nw.has(x));
  for (const b of blocks(want)) {
    const i = trim(b.text) ? rest.findIndex(x => trim(x.text) === trim(b.text)) : -1;
    if (i < 0) continue;
    const [a] = rest.splice(i, 1), text = trim(b.text);
    if (/^\s/.test(a.text) && !/^\s/.test(b.text)) add('spaces', text, true, false);
    add('list', text, a.list, b.list);
    if (a.list && b.list) add('num', text, a.num, b.num);
    const count = x => x.text.split('\t').length - 1, stops = x => (x.attrs.tabs || []).map(s => `${s.pos} ${s.align} ${s.leader}`).join('; ');
    add('tabKey', text, count(a), count(b));
    if (stops(a) !== stops(b)) out.push({ what: 'tabs', text, have: a.attrs.tabs || [], want: b.attrs.tabs || [] });
    if (a.styleId !== b.styleId) { add('style', text, a.styleId, b.styleId); continue; }
    for (const k of PARA) if (!told.has(`${b.styleId}|${k}`)) add(k, text, a.pa[k], b.pa[k]);
    const url = x => [...new Set(x.runs.map(r => r.link).filter(Boolean))].join(', ');
    add('link', text, url(a) || null, url(b) || null);
    const chars = x => x.runs.flatMap(r => [...r.text].map(c => ({ c, s: r.style }))).slice(x.text.length - x.text.trimStart().length);
    const ca = chars(a), cb = chars(b);
    // Probellar soni boshqa bo'lsa, harflar bir-biriga to'g'ri kelmaydi
    for (const k of ca.length === cb.length ? STYLE : []) {
      if (told.has(`${b.styleId}|${k}`)) continue;
      const off = i => cb[i] && ca[i] && cb[i].c.trim() !== '' && ca[i].s[k] !== cb[i].s[k];
      const s = cb.findIndex((_, i) => off(i));
      if (s < 0) continue;
      let e = s;
      while (e + 1 < cb.length && (off(e + 1) || cb[e + 1].c === ' ')) e++;
      add(k, trim(cb.slice(s, e + 1).map(x => x.c).join('')), ca[s].s[k], cb[s].s[k]);
    }
  }
  return out;
}
// Bajarilmagan topshiriqda aynan nima qolgan
export function left(doc, task) {
  const r = ways(task).map(x => attempt(doc, x)).find(x => x && task.check(x));
  return r ? diff(doc, r.doc) : [];
}
// AI rejasidagi maqsad: ustoz o'zgartirgan joylar o'quvchida ham shunday bo'lsa, bajarilgan
const key = d => `${d.what}|${d.text}|${d.want}`;
export function goalLeft(start, want, now) {
  const goals = new Set(diff(start, want).map(key));
  return diff(now, want).filter(d => goals.has(key(d)));
}

const short = s => (s.length > 60 ? `${s.slice(0, 57)}...` : s);
// AI uchun hujjatning qisqa tavsifi
export function describe(doc, selected) {
  const m = { ...MARGINS, ...doc.attrs?.margins };
  const rows = blocks(doc).map((b, i) => {
    const seen = STYLE.map(k => [k, [...new Set(b.runs.filter(r => r.text.trim()).map(r => r.style[k]))]]);
    const st = seen.map(([k, v]) => (v.length > 1 ? `${k}: mixed` : v[0] === true ? k : v[0] ? `${v[0]}` : '')).filter(Boolean);
    const pa = PARA.filter(k => b.pa[k] !== DEFAULTS[k]).map(k => `${k}=${b.pa[k]}`);
    return `${i + 1}. [${[b.page > 1 && `page ${b.page}`, b.styleId !== 'normal' && `style ${b.styleId}`, b.pics.length && 'has picture', b.math.length && `formula ${b.math.join(' ; ')}`, b.notes.length && `footnotes: ${b.notes.map(n => n.text || 'empty').join(' | ')}`, b.sec > 0 && `section ${b.sec + 1}`, b.table && 'table cell', b.list, ...st, ...pa].filter(Boolean).join(', ')}] ${b.text}`;
  });
  const m0 = mailOf(doc.attrs);
  const more = [m0.list && `Mail merge list: ${m0.list}, letters: ${letters(m0).length}, preview ${m0.show == null ? 'off' : 'on'}`, ...calcsOf(doc).map(c => `Table formula ${c.expr} shows ${c.text}${c.now !== c.text ? ' (outdated, F9 needed)' : ''}`), doc.attrs?.track && 'Track changes is on', doc.attrs?.protect && `Protected: ${doc.attrs.protect.kind}`, ...edits(doc).map(e => `Tracked ${e.type === 'del' ? 'deletion' : 'insertion'} by ${e.by || 'the learner'}: ${short(e.text)}`), ...talks(doc).map(c => `Comment id=${c.id} by ${c.by || 'the learner'} on "${short(c.quote)}"${c.done ? ' (resolved)' : ''}: ${short(c.text)}${c.replies.map(r => ` | reply by ${r.by || 'the learner'}: ${short(r.text)}`).join('')}`), typos(doc).length && `Spelling errors: ${[...new Set(typos(doc))].slice(0, 15).join(', ')}`].filter(Boolean);
  return [`Margins cm: ${Object.entries(m).map(([k, v]) => `${k} ${v}`).join(', ')}${doc.attrs?.landscape ? '; landscape' : ''}. Header: ${doc.attrs?.header || 'none'}. Footer: ${doc.attrs?.footer || 'none'}. Page numbers: ${doc.attrs?.pageNum || 'none'}. Table of contents: ${tocState(doc)}`, ...more, ...rows, `Selected text: ${selected ? short(selected) : 'none, only a cursor'}`].join('\n').slice(0, 6000);
}
