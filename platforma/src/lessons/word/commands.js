// Lenta tugmalari bajaradigan amallar. Tugma ham, tekshiruv skripti ham shu yerdan foydalanadi
import { NodeSelection, Selection } from '@tiptap/pm/state';
import { CellSelection, TableMap } from '@tiptap/pm/tables';
import { PICS, styleSheet } from './defaults.js';
import { SIZES } from './ribbon.js';
import { addComment, changeOf, decide, dropThreads, editThread, fixWord, step as stepChange, tidy } from './review.js';
import { pagesOf, sectionsOf } from './sections.js';
import { evaluate, format, gridOf, sorted } from './hisob.js';
import { letters, LISTS, mailOf } from './mail.js';

const FIELDS = ['xref', 'calc', 'mfield'];   // matni maydonning o'zida turadigan bo'laklar

const base = e => styleSheet(e.state.doc.attrs)[e.getAttributes('paragraph').styleId || 'normal'];
const fontSize = e => parseFloat(e.getAttributes('textStyle').fontSize) || base(e).size;
const setSize = (e, n) => e.chain().setFontSize(`${n}pt`).run();
const setPara = (e, attrs) => e.commands.updateAttributes('paragraph', attrs);
const setDoc = (e, attrs) => e.commands.command(({ tr }) => { for (const [k, v] of Object.entries(attrs)) tr.setDocAttribute(k, v); return true; });

const only = fn => (e, v) => e.commands.command(({ tr, state }) => fn(tr, state, v) !== false);

// Kursor turgan eng tashqi blok: sahifa uzilishi, mundarija va rasm nomi shuning oldiga yoki keyiniga qo'yiladi
function block(state) {
  const { $from } = state.selection;
  if (!$from.depth) return { before: $from.pos, after: $from.pos + ($from.nodeAfter?.nodeSize || 0), node: $from.nodeAfter };
  return { before: $from.before(1), after: $from.after(1), node: $from.node(1), start: $from.depth === 1 && $from.parentOffset === 0, middle: $from.depth === 1 && $from.parentOffset > 0 && $from.parentOffset < $from.parent.content.size };
}
function insertBlock(tr, state, node) {
  const b = block(state);
  if (b.node?.type.name === 'paragraph' && !b.node.content.size) tr.replaceWith(b.before, b.after, node);
  else if (b.middle) { tr.split(state.selection.from); tr.insert(tr.mapping.map(state.selection.from, -1) + 1, node); }
  else tr.insert(b.start ? b.before : b.after, node);
}
// Havola va ro'yxatlar uchun abzaslar: raqamli bandlar, rasm va jadval nomlari, sarlavhalar
export function targets(doc) {
  const out = [], pages = pagesOf(doc); let page = 0;
  const walk = (node, pos, ctx) => {
    const { name } = node.type;
    if (name === 'pageBreak') { page++; return; }
    if (name === 'paragraph') {
      const text = node.textBetween(0, node.content.size, '', x => (FIELDS.includes(x.type.name) ? x.attrs.text : '')).trim(), base = { pos, anchor: node.attrs.anchor, text, page: pages[page].label }, cap = node.attrs.styleId === 'caption' && text.match(/^(Rasm|Jadval) (\d+)/), level = Number(node.attrs.styleId?.match(/^h(\d)$/)?.[1]);
      if (ctx.num && !ctx.taken.has(ctx.num)) { ctx.taken.add(ctx.num); out.push({ ...base, kind: 'num', num: ctx.num.replace(/\.$/, '') }); }
      else if (cap) out.push({ ...base, kind: cap[1], label: cap[0] });
      else if (level && text) out.push({ ...base, kind: 'heading', level });
      return;
    }
    let i = 0;
    node.forEach((c, off) => {
      const at = pos + 1 + off;
      if (c.type.name === 'orderedList' || c.type.name === 'bulletList') walk(c, at, { ...ctx, multi: ctx.multi || !!c.attrs.multi, num: null });
      else if (c.type.name === 'listItem') { const path = [...(ctx.path || []), ++i]; walk(c, at, { ...ctx, path, taken: new Set(), num: name === 'orderedList' ? `${(ctx.multi ? path : [i]).join('.')}.` : null }); }
      else walk(c, at, ctx);
    });
  };
  walk(doc, -1, {});
  return out;
}
// Mundarija uchun sarlavhalar: matni, darajasi va sahifasi. label — rasm yoki jadval nomlari
export const headings = (doc, levels = 3, label = null) => targets(doc).filter(x => (label ? x.kind === label : x.kind === 'heading' && x.level <= levels)).map(x => ({ text: x.text, level: label ? 1 : x.level, page: x.page }));
const LOST = 'Ошибка! Источник ссылки не найден.';
export const refText = (x, show) => (!x ? LOST : show === 'page' ? x.page : show === 'num' ? x.num ?? LOST : show === 'label' ? x.label ?? LOST : x.text);

// Kursor turgan bo'lim va uni ochgan uzilish o'rni
export function sectionAt(state) {
  let index = 0, pos = null;
  state.doc.forEach((n, p) => { if (n.type.name === 'pageBreak' && n.attrs.section && p < state.selection.from) { index++; pos = p; } });
  return { index, pos };
}
export const pageAt = state => { let i = 0; state.doc.forEach((n, p) => { if (n.type.name === 'pageBreak' && p < state.selection.from) i++; }); return i; };
export const section = state => sectionsOf(state.doc)[sectionAt(state).index];
// patch(bo'lim) — index-bo'limga yoziladigan qiymatlar
function setSection(tr, index, patch) {
  if (!index) { for (const [k, v] of Object.entries(patch)) tr.setDocAttribute(k, v); return; }
  let i = 0, at = null;
  tr.doc.forEach((n, p) => { if (n.type.name === 'pageBreak' && n.attrs.section && ++i === index) at = [n, p]; });
  tr.setNodeAttribute(at[1], 'section', { ...at[0].attrs.section, ...patch });
}
const setSec = patch => only((tr, state, v) => { const s = section(state), x = patch(s, v); if (!x) return false; setSection(tr, s.index, x); });
// Kolontitul bog'langan bo'lsa, o'zgarish egasiga — oldingi bo'limga tushadi
const setBand = side => only((tr, state, v) => setSection(tr, section(state).from[side], { [side]: v }));
// Nomlar tartib bilan qayta raqamlanadi
function renumber(tr) {
  const n = {}, jobs = [];
  tr.doc.descendants((x, pos) => {
    const t = x.attrs.styleId === 'caption' && x.firstChild?.isText && x.firstChild.text.match(/^(Rasm|Jadval) (\d+)/);
    if (t) { n[t[1]] = (n[t[1]] || 0) + 1; if (Number(t[2]) !== n[t[1]]) jobs.push([pos + 2 + t[1].length, t[2].length, n[t[1]]]); }
  });
  jobs.reverse().forEach(([at, len, v]) => tr.insertText(String(v), at, at + len));
}
const updateToc = (tr, pos, n) => tr.setNodeAttribute(pos, 'entries', headings(tr.doc, n.attrs.levels, n.attrs.label));
const updateLists = own => only((tr, state) => { let n = 0; state.doc.forEach((x, pos) => { if (x.type.name === 'toc' && !!x.attrs.label === own) { n++; updateToc(tr, pos, x); } }); return n > 0; });
// Belgi yoki maydon atrofidagi yozuv ko'rinishini oladi
const drop = (tr, state, name, attrs) => { const marks = (state.storedMarks || state.selection.$from.marks()).filter(m => !['superscript', 'subscript'].includes(m.type.name)); tr.replaceSelectionWith(state.schema.nodes[name].create(attrs, null, marks), false).setStoredMarks(marks); };

// Belgilangan (yoki kursor turgan) kataklar: [o'rni, katak]
export function touchedCells(state) {
  const out = [], sel = state.selection;
  if (sel instanceof CellSelection) sel.forEachCell((n, pos) => out.push([pos, n]));
  else state.doc.nodesBetween(sel.from, sel.to, (n, pos) => { if (n.type.name === 'tableCell') out.push([pos, n]); });
  return out;
}
function tableAt(state) {
  const { $from } = state.selection;
  for (let d = $from.depth; d > 0; d--) if ($from.node(d).type.name === 'table') return { node: $from.node(d), pos: $from.before(d) };
  return null;
}
const setTable = (tr, state, attrs) => { const t = tableAt(state); if (!t) return false; tr.setNodeMarkup(t.pos, null, { ...t.node.attrs, ...attrs(t.node.attrs) }); };
// Saralanadigan qatorlar: bir necha qator belgilangan bo'lsa — shular, aks holda butun jadval
export function sortArea(state) {
  const t = tableAt(state);
  if (!t) return null;
  const map = TableMap.get(t.node), rows = touchedCells(state).filter(([pos]) => pos > t.pos && pos < t.pos + t.node.nodeSize).map(([pos]) => map.findCell(pos - t.pos - 1).top), from = Math.min(...rows), to = Math.max(...rows);
  return { ...t, grid: gridOf(t.node.toJSON()), ...(to > from ? { from, to: to + 1 } : { from: 0, to: t.node.childCount }) };
}
// Formula turgan katak: { t, row, col, cell, pos }
export function calcAt(state, doc = state.doc, at = null) {
  const pos = at ?? touchedCells(state)[0]?.[0];
  if (pos == null) return null;
  const $p = doc.resolve(pos), node = $p.node(-1);
  return { table: node, row: $p.index(-1), col: $p.index(), cell: doc.nodeAt(pos), pos };
}
const count = (x, expr, fmt) => format(evaluate(gridOf(x.table.toJSON()), x.row, x.col, expr, x.table.attrs.repeatHead ? 1 : 0), fmt);
// Word o'zi taklif qiladigan formula: tepada son bo'lsa ustun, bo'lmasa chapdagi qator yig'indisi
export const proposed = state => { const x = calcAt(state); if (!x) return '='; const g = gridOf(x.table.toJSON()); return ['ABOVE', 'LEFT'].map(d => `=SUM(${d})`).find(e => typeof evaluate(g, x.row, x.col, e, x.table.attrs.repeatHead ? 1 : 0) === 'number') ?? '='; };
const setMail = patch => only((tr, state, v) => { const m = mailOf(state.doc.attrs), x = patch(m, v); if (!x) return false; tr.setDocAttribute('mail', { ...m, ...x }); });
const setPic = (tr, state, attrs) => { const { selection: s } = state; if (s.node?.type.name !== 'picture') return false; tr.setNodeMarkup(s.from, null, { ...s.node.attrs, ...attrs }); tr.setSelection(NodeSelection.create(tr.doc, s.from)); };
const PARA0 = { textAlign: null, line: null, before: null, after: null, firstLine: null, left: null, tabs: null };
const DIRECT = ['textStyle', 'bold', 'italic', 'underline', 'strike', 'highlight', 'superscript', 'subscript'];

// Bufer va format nusxasi hujjatda emas, muharrirning o'zida turadi: { clip: { slice, text }, painter: { marks, para, keep } }
export const pocket = e => (e.storage.qol ??= {});
const nudge = e => { e.view?.dispatch?.(e.state.tr); };
export function take(e) {
  if (e.state.selection.empty) return false;
  const slice = tidy(e.state.selection.content()), { content } = slice;
  pocket(e).clip = { slice, text: content.textBetween(0, content.size, '\n', x => (x.type.name === 'tab' ? '\t' : FIELDS.includes(x.type.name) ? x.attrs.text : '')) };
  return true;
}
const near = (doc, a, b) => (a < 0 || b > doc.content.size ? '' : doc.textBetween(a, b, '\n', ' '));
// Abzas butunlay belgilanganmi (yoki kursor turibdimi): shunda uning sozlamalari ham birga ko'chadi
const wholePara = ({ selection: s }) => s.empty || (s.$from.parentOffset === 0 && s.$to.parentOffset === s.$to.parent.content.size);
const rootList = state => { const { $from } = state.selection; for (let d = 1; d <= $from.depth; d++) if ($from.node(d).type.name === 'orderedList') return { node: $from.node(d), pos: $from.before(d) }; return null; };
const inList = e => e.isActive('listItem');
const markMulti = on => only((tr, state) => { const l = rootList(state); if (!l) return false; tr.setNodeMarkup(l.pos, null, { ...l.node.attrs, multi: on || null }); });
// Yangi qator: ro'yxatda yangi band ochiladi
export const newLine = (e, keepMarks = false) => (inList(e) ? e.commands.splitListItem('listItem') : e.commands.splitBlock({ keepMarks }));

// Tab belgisi atrofidagi yozuv ko'rinishini oladi, keyin yozilgan matn ham shunday chiqadi
export const tabKey = e => only((tr, state) => {
  const marks = state.storedMarks || state.selection.$from.marks();
  tr.replaceSelectionWith(state.schema.nodes.tab.create(null, null, marks), false).setStoredMarks(marks);
})(e);

// Namuna: harf ko'rinishi, abzas butun bo'lsa uning sozlamalari ham
function sample({ state }) {
  const { $from, from, to } = state.selection;
  let first = null;
  state.doc.nodesBetween(from, to, n => { if (n.isText && !first) first = n.marks; });
  return { marks: (first || $from.marks()).filter(m => DIRECT.includes(m.type.name)), para: wholePara(state) ? $from.parent.attrs : null };
}
const brush = p => only((tr, state) => {
  const { from, to } = state.selection;
  DIRECT.forEach(m => tr.removeMark(from, to, state.schema.marks[m]));
  p.marks.forEach(m => tr.addMark(from, to, state.schema.marks[m.type.name].create(m.attrs)));
  if (p.para) state.doc.nodesBetween(from, to, (n, pos) => { if (n.type.name === 'paragraph') tr.setNodeMarkup(pos, null, { ...p.para, anchor: n.attrs.anchor }); });
});

const RUN = {
  marks: e => setDoc(e, { marks: !e.state.doc.attrs.marks }),
  copy: e => { if (!take(e)) return false; nudge(e); return true; },
  // Word kesilgan joyda ikki probel qoldirmaydi, qo'yilgan joyda esa so'zlarni yopishtirib qo'ymaydi
  cut: e => take(e) && only((tr, state) => {
    const { from, to } = state.selection, l = near(state.doc, from - 1, from), r = near(state.doc, to, to + 1);
    if (l === ' ' && (r === ' ' || r === '')) tr.delete(from - 1, to); else if (r === ' ' && l === '') tr.delete(from, to + 1); else tr.deleteSelection();
  })(e),
  paste: (e, v = 'keep') => {
    const { clip } = pocket(e);
    if (!clip) return false;
    return only((tr, state) => {
      const { from, to } = state.selection, l = near(state.doc, from - 1, from), r = near(state.doc, to, to + 1), word = /[^\s([«"]/;
      if (v === 'text') tr.insertText(clip.text.replace(/\s*\n\s*/g, ' '), from, to); else tr.replaceSelection(clip.slice);
      const end = tr.mapping.map(to);
      if (/[\p{L}\d]/u.test(r) && /\S$/.test(clip.text)) tr.insertText(' ', end);
      if (word.test(l) && /^[\p{L}\d«]/u.test(clip.text)) tr.insertText(' ', from);
    })(e);
  },
  painter: (e, keep) => {
    const box = pocket(e);
    box.painter = box.painter && !keep ? null : { ...sample(e), keep: !!keep };
    nudge(e); return true;
  },
  // Klaviaturadan: Ctrl + Alt + C formatni oladi, Ctrl + Alt + V belgilangan joyga qo'yadi
  fmtCopy: e => { pocket(e).fmt = sample(e); return true; },
  fmtPaste: e => { const { fmt } = pocket(e); return !!fmt && brush(fmt)(e); },
  // Olingan format belgilangan joyga qo'yiladi
  paint: e => {
    const box = pocket(e), p = box.painter;
    if (!p) return false;
    if (!p.keep) box.painter = null;
    return brush(p)(e);
  },
  tabs: (e, v) => setPara(e, { tabs: [...(e.getAttributes('paragraph').tabs || []).filter(x => x.pos !== v.pos), v].sort((a, b) => a.pos - b.pos) }),
  multi: e => {
    if (isActive(e, 'multi')) return markMulti(false)(e);
    if (!e.isActive('orderedList')) e.commands.toggleOrderedList();
    return markMulti(true)(e);
  },
  indent: e => (inList(e) ? e.commands.sinkListItem('listItem') : setPara(e, { left: Math.min(15, Math.round(((e.getAttributes('paragraph').left ?? base(e).left) + 1.27) * 100) / 100) })),
  outdent: e => (inList(e) ? e.commands.liftListItem('listItem') : setPara(e, { left: Math.max(0, Math.round(((e.getAttributes('paragraph').left ?? base(e).left) - 1.27) * 100) / 100) })),
  // Uslub qo'llanganda abzasga qo'lda berilgan bezak ketadi; harflardagi bezak abzasning yarmidan ko'pida bo'lsa, u ham ketadi
  style: only((tr, state, v) => {
    const { from, to } = state.selection;
    state.doc.nodesBetween(from, to, (n, pos) => {
      if (n.type.name !== 'paragraph') return true;
      tr.setNodeMarkup(pos, null, { ...n.attrs, ...PARA0, styleId: v === 'normal' ? null : v });
      for (const m of DIRECT) {
        let len = 0;
        n.forEach(c => { if (c.marks.some(x => x.type.name === m)) len += c.nodeSize; });
        if (len * 2 > n.content.size) tr.removeMark(pos + 1, pos + 1 + n.content.size, state.schema.marks[m]);
      }
      return false;
    });
  }),
  styleEdit: (e, { id, ...v }) => {
    const { styles } = e.state.doc.attrs, now = styleSheet(e.state.doc.attrs)[id];
    const diff = Object.fromEntries(Object.entries(v).filter(([k, x]) => now[k] !== x));
    return setDoc(e, { styles: { ...styles, [id]: { ...styles?.[id], ...diff } } });
  },
  pageBreak: only((tr, state) => insertBlock(tr, state, state.schema.nodes.pageBreak.create())),
  // Yangi bo'lim oldingisining sahifa sozlamalarini oladi, kolontituli esa unga bog'langan bo'ladi
  breaks: only((tr, state, v) => {
    const s = section(state), at = state.selection.from;
    insertBlock(tr, state, state.schema.nodes.pageBreak.create(v === 'page' ? null : { section: { landscape: !!s.landscape, margins: s.margins, titlePg: !!s.titlePg, fmt: s.fmt, start: null, header: '', footer: '', pageNum: null, links: { header: true, footer: true } } }));
    let next = null;
    tr.doc.forEach((n, p) => { if (n.type.name === 'pageBreak' && next == null && p + n.nodeSize >= at) next = p + 1; });
    if (next != null && next < tr.doc.content.size) tr.setSelection(Selection.near(tr.doc.resolve(next), 1));
  }),
  toc: only((tr, state, { levels }) => insertBlock(tr, state, state.schema.nodes.toc.create({ levels, entries: headings(state.doc, levels) }))),
  tocUpdate: updateLists(false),
  tof: only((tr, state, { label }) => insertBlock(tr, state, state.schema.nodes.toc.create({ label, levels: 1, entries: headings(state.doc, 1, label) }))),
  tofUpdate: updateLists(true),
  // Matn belgilangan bo'lsa, u o'chmaydi: snoska undan keyin qo'yiladi
  note: only((tr, state, text) => {
    const { schema, selection: { $to } } = state;
    if (!$to.parent.isTextblock) return false;
    tr.insert($to.pos, schema.nodes.note.create({ text: text || '' })).setSelection(Selection.near(tr.doc.resolve($to.pos + 1), 1));
  }),
  // item — shu turdagi nechanchi abzas (0 dan)
  xref: only((tr, state, { kind, show, item }) => {
    const x = targets(state.doc).filter(y => y.kind === kind)[item];
    if (!x) return false;
    const used = new Set(targets(state.doc).map(y => y.anchor)); let id = x.anchor;
    for (let i = 1; !id; i++) if (!used.has(`_Ref${i}`)) id = `_Ref${i}`;
    if (!x.anchor) tr.setNodeAttribute(x.pos, 'anchor', id);
    drop(tr, state, 'xref', { to: id, show, text: refText(x, show) });
  }),
  // F9: belgilangan joydagi maydonlar yangilanadi
  fields: only((tr, state) => {
    const { from, to, empty } = state.selection; let n = 0;
    // Kursor hisoblangan katakda tursa ham shu maydon yangilanadi
    if (empty && !touchedCells(state).some(([, c]) => { let hit = false; c.descendants(x => { hit ||= x.type.name === 'calc'; }); return hit; })) return false;
    renumber(tr);
    const at = p => tr.mapping.map(p), all = targets(tr.doc);
    state.doc.nodesBetween(from, to, (x, pos) => {
      if (x.type.name === 'xref') { n++; tr.setNodeAttribute(at(pos), 'text', refText(all.find(y => y.anchor === x.attrs.to), x.attrs.show)); }
      if (x.type.name === 'toc') { n++; updateToc(tr, at(pos), x); }
      if (x.type.name === 'tableCell') x.descendants((y, off) => { if (y.type.name === 'calc') { n++; const p = at(pos + 1 + off); tr.setNodeAttribute(p, 'text', count(calcAt(state, tr.doc, at(pos)), y.attrs.expr, y.attrs.fmt)); } });
    });
    return n > 0 || tr.docChanged;
  }),
  sort: only((tr, state, { by, type, dir, head }) => {
    const a = sortArea(state);
    if (!a) return false;
    const from = a.from + (head === 'yes' ? 1 : 0), rows = []; a.node.forEach(r => rows.push(r));
    const part = rows.slice(from, a.to);
    // Birlashtirilgan katakli qatorlarni Word ham saralamaydi
    if (part.length < 2 || !a.grid.slice(from, a.to).every(r => r[by] != null) || part.some(r => { let x = false; r.forEach(c => { x ||= c.attrs.colspan > 1 || c.attrs.rowspan > 1; }); return x; })) return false;
    const order = sorted(a.grid.slice(from, a.to).map(r => r[by]), type, dir);
    tr.replaceWith(a.pos + 1, a.pos + a.node.nodeSize - 1, [...rows.slice(0, from), ...order.map(i => part[i]), ...rows.slice(a.to)]).setSelection(Selection.near(tr.doc.resolve(a.pos + 1)));
  }),
  calc: only((tr, state, { expr, fmt }) => {
    const x = calcAt(state);
    if (!x) return false;
    const node = state.schema.nodes.calc.create({ expr: expr.trim().replace(/^=?/, '='), fmt, text: count(x, expr, fmt) }, null, state.storedMarks || state.selection.$from.marks());
    let old = null;
    x.cell.descendants((n, off) => { if (n.type.name === 'calc') old = x.pos + 1 + off; });
    if (old != null) tr.setNodeMarkup(old, null, node.attrs); else { const at = state.selection instanceof CellSelection ? x.pos + x.cell.nodeSize - 2 : state.selection.from; tr.insert(at, node).setSelection(Selection.near(tr.doc.resolve(at + 1))); }
  }),
  // Ommaviy xat
  mailStart: setMail((m, v) => (v === 'normal' ? { type: null, list: null, skip: [], show: null } : { type: v })),
  mailList: setMail((m, { list }) => Object.hasOwn(LISTS, list) && { list, skip: [], show: null }),
  mailEdit: setMail((m, { skip }) => (!m.list || skip.length >= LISTS[m.list].rows.length ? null : { skip: [...skip].sort((a, b) => a - b), show: m.show == null ? null : 0 })),
  mailField: only((tr, state, v) => { const m = mailOf(state.doc.attrs); if (!LISTS[m.list]?.cols.includes(v) || !state.selection.$from.parent.isTextblock) return false; drop(tr, state, 'mfield', { name: v, text: `«${v}»` }); }),
  mailShow: setMail(m => m.list && { show: m.show == null ? 0 : null }),
  mailNext: setMail(m => m.show != null && m.show < letters(m).length - 1 && { show: m.show + 1 }),
  mailPrev: setMail(m => !!m.show && { show: m.show - 1 }),
  symbol: only((tr, state, v) => { tr.insertText(v); }),
  equation: only((tr, state, { src }) => { if (state.selection.node?.type.name === 'formula') tr.setNodeAttribute(state.selection.from, 'src', src); else drop(tr, state, 'formula', { src }); }),
  sup: e => e.commands.toggleMark('superscript'),
  sub: e => e.commands.toggleMark('subscript'),
  header: setBand('header'),
  footer: setBand('footer'),
  pageNum: only((tr, state, v) => {
    const { from } = section(state);
    if (v === 'none') new Set([from.header, from.footer]).forEach(i => setSection(tr, i, { pageNum: null })); else setSection(tr, from[v[0] === 'b' ? 'footer' : 'header'], { pageNum: v });
  }),
  pnFormat: setSec((s, { fmt, start }) => ({ fmt: fmt === 'arabic' ? null : fmt, start })),
  titlePg: setSec(s => ({ titlePg: !s.titlePg })),
  // Bog'lanish uzilganda kolontitul nusxasi shu bo'limning o'zida qoladi
  linkPrev: setSec((s, side) => {
    if (!s.index) return false;
    const own = s.from[side] === s.index, links = { header: s.from.header !== s.index, footer: s.from.footer !== s.index, [side]: own }, num = s.pageNum && (s.pageNum[0] === 't') === (side === 'header') ? s.pageNum : null;
    return own ? { links, [side]: '', ...(num && { pageNum: null }) } : { links, [side]: s[side], ...(num && { pageNum: num }) };
  }),
  picture: (e, { src }) => e.commands.insertContent({ type: 'picture', attrs: { src, width: PICS[src].width } }),
  picWidth: only((tr, state, v) => setPic(tr, state, v)),
  alt: only((tr, state, { text }) => setPic(tr, state, { alt: text.trim() })),
  // «Rasm» nomi obyekt tagiga, «Jadval» nomi ustiga tushadi, raqam o'zi qo'yiladi
  caption: only((tr, state, { label, text }) => {
    const b = block(state);
    tr.insert(label === 'Jadval' ? b.before : b.after, state.schema.nodes.paragraph.create({ styleId: 'caption' }, state.schema.text(`${label} 0. ${text.trim()}`)));
    renumber(tr);
  }),
  fill: only((tr, state, v) => { const list = touchedCells(state); list.forEach(([pos, n]) => tr.setNodeMarkup(pos, null, { ...n.attrs, fill: v })); return list.length > 0; }),
  borders: only((tr, state, v) => setTable(tr, state, () => ({ borders: v === 'none' ? 'none' : null }))),
  repeatHead: only((tr, state) => setTable(tr, state, a => ({ repeatHead: a.repeatHead ? null : true }))),
  colWidth: only((tr, state, { width }) => {
    const t = tableAt(state), list = touchedCells(state);
    if (!t || !list.length) return false;
    const map = TableMap.get(t.node), cols = list.map(([pos]) => map.findCell(pos - t.pos - 1));
    const rect = { left: Math.min(...cols.map(c => c.left)), right: Math.max(...cols.map(c => c.right)), top: 0, bottom: map.height };
    map.cellsInRect(rect).forEach(pos => { const n = t.node.nodeAt(pos); if (n.attrs.colspan === 1) tr.setNodeMarkup(t.pos + 1 + pos, null, { ...n.attrs, cw: width }); });
    return true;
  }),
  link: (e, { url }) => e.commands.setLink({ href: address(url) }),
  replace: only((tr, state, { find, to }) => {
    const hits = [];
    state.doc.descendants((n, pos) => {
      if (!n.isTextblock) return true;
      const flat = x => x.replace(/[’‘ʻʼ`´]/g, "'").toLowerCase(), text = flat(n.textBetween(0, n.content.size, '', '\n')), what = flat(find);
      for (let i = text.indexOf(what); i >= 0; i = text.indexOf(what, i + what.length)) hits.push([pos + 1 + i, pos + 1 + i + what.length]);
      return false;
    });
    hits.reverse().forEach(([a, b]) => (to ? tr.insertText(to, a, b) : tr.delete(a, b)));
    return hits.length > 0;
  }),
  // Tekshirish bo'limi
  lang: (e, { lang }) => { const { from, to } = e.state.selection; return from <= 1 && to >= e.state.doc.content.size - 1 && setDoc(e, { lang }); },
  spell: only((tr, state, v) => fixWord(tr, state, v)),
  comment: only((tr, state, v) => { tr.setMeta('izoh', true); return addComment(tr, state, v); }),
  reply: only((tr, state, { id, text }) => { tr.setMeta('izoh', true); return !!text.trim() && editThread(tr, state, id, c => ({ replies: [...c.replies, { by: null, at: null, text: text.trim() }] })); }),
  resolve: only((tr, state, { id }) => { tr.setMeta('izoh', true); return editThread(tr, state, id, c => ({ done: !c.done })); }),
  delThread: only((tr, state, { id }) => { tr.setMeta('izoh', true); return dropThreads(tr, state, id); }),
  delComment: only((tr, state, v) => {
    tr.setMeta('izoh', true);
    if (v === 'all') return dropThreads(tr, state);
    const m = [...state.selection.$from.marks(), ...(state.selection.$from.nodeAfter?.marks || [])].find(x => x.type.name === 'comment');
    return !!m && dropThreads(tr, state, m.attrs.id);
  }),
  track: e => !e.state.doc.attrs.protect && setDoc(e, { track: !e.state.doc.attrs.track }),
  view: (e, v) => only(tr => { tr.setDocAttribute('view', v).setMeta('himoya', true); })(e),
  accept: only((tr, state, v) => decide(tr, state, true, v)),
  reject: only((tr, state, v) => decide(tr, state, false, v)),
  nextChange: only((tr, state) => stepChange(tr, state, 1)),
  prevChange: only((tr, state) => stepChange(tr, state, -1)),
  // Parolning o'zi hech qayerda saqlanmaydi, faqat qo'yilgani
  protect: only((tr, state, { kind, pass }) => { tr.setMeta('himoya', true).setDocAttribute('protect', { kind, lock: !!pass?.trim() }); if (kind === 'track') tr.setDocAttribute('track', true); }),
  unprotect: only((tr, state) => { if (!state.doc.attrs.protect) return false; tr.setMeta('himoya', true).setDocAttribute('protect', null); }),
  encrypt: only((tr, state, { pass }) => { tr.setMeta('himoya', true).setDocAttribute('locked', !!pass.trim()); }),
  undo: e => e.commands.undo(),
  redo: e => e.commands.redo(),
  font: (e, v) => e.chain().setFontFamily(v).run(),
  size: (e, v) => setSize(e, v),
  grow: e => setSize(e, SIZES.find(s => s > fontSize(e)) ?? fontSize(e)),
  shrink: e => setSize(e, SIZES.findLast(s => s < fontSize(e)) ?? fontSize(e)),
  clear: e => e.chain().command(({ tr, state }) => { const { from, to } = state.selection; [...DIRECT, 'link'].forEach(m => tr.removeMark(from, to, state.schema.marks[m])); return true; }).updateAttributes('paragraph', { ...PARA0, styleId: null }).run(),
  bold: e => e.commands.toggleBold(),
  italic: e => e.commands.toggleItalic(),
  underline: e => e.commands.toggleUnderline(),
  strike: e => e.commands.toggleStrike(),
  color: (e, v) => (v ? e.commands.setColor(v) : e.commands.unsetColor()),
  mark: (e, v) => (v ? e.commands.setHighlight({ color: v }) : e.commands.unsetHighlight()),
  bullets: e => e.commands.toggleBulletList(),
  numbers: e => e.commands.toggleOrderedList(),
  left: e => e.commands.setTextAlign('left'),
  center: e => e.commands.setTextAlign('center'),
  right: e => e.commands.setTextAlign('right'),
  justify: e => e.commands.setTextAlign('justify'),
  line: (e, v) => setPara(e, { line: v }),
  paraDialog: (e, v) => setPara(e, v),
  table: (e, { rows, cols }) => e.commands.insertTable({ rows, cols, withHeaderRow: false }),
  margins: setSec((s, v) => ({ margins: { ...s.margins, ...v } })),
  orientation: setSec((s, v) => ({ landscape: v === 'landscape' })),
  rowAbove: e => e.commands.addRowBefore(),
  rowBelow: e => e.commands.addRowAfter(),
  colLeft: e => e.commands.addColumnBefore(),
  colRight: e => e.commands.addColumnAfter(),
  del: (e, v) => ({ delRow: () => e.commands.deleteRow(), delCol: () => e.commands.deleteColumn(), delTable: () => e.commands.deleteTable() })[v](),
  merge: e => e.commands.mergeCells(),
  split: e => e.commands.splitCell(),
};
export const run = (editor, id, value) => RUN[id](editor, value);
// Word manzilni o'zi to'ldiradi: pochta oldiga mailto:, sayt oldiga https://
export const address = s => { const x = s.trim(); return /^[a-z]+:/i.test(x) ? x : x.includes('@') ? `mailto:${x}` : `https://${x}`; };
const aligned = (e, v) => current(e).para.textAlign === v;

const ACTIVE = {
  mailShow: e => mailOf(e.state.doc.attrs).show != null,
  bold: e => e.isActive('bold'), italic: e => e.isActive('italic'), underline: e => e.isActive('underline'), strike: e => e.isActive('strike'),
  bullets: e => e.isActive('bulletList'), numbers: e => e.isActive('orderedList'),
  left: e => aligned(e, 'left'), center: e => aligned(e, 'center'), right: e => aligned(e, 'right'), justify: e => aligned(e, 'justify'),
  marks: e => !!e.state.doc.attrs.marks, painter: e => !!pocket(e).painter, multi: e => !!rootList(e.state)?.node.attrs.multi,
  track: e => !!e.state.doc.attrs.track, titlePg: e => !!section(e.state).titlePg, sup: e => e.isActive('superscript'), sub: e => e.isActive('subscript'), repeatHead: e => !!e.getAttributes('table').repeatHead,
};
export const isActive = (editor, id) => !!ACTIVE[id]?.(editor);
export const isToggle = id => id in ACTIVE;
// Belgilangan matnda shrift yoki o'lcham har xil bo'lsa, Word'dagidek bo'sh qiymat qaytadi
function mixed(editor, attr, value) {
  const { from, to, empty } = editor.state.selection, seen = new Set();
  if (empty) return value;
  editor.state.doc.nodesBetween(from, to, n => { if (n.isText) seen.add(n.marks.find(m => m.type.name === 'textStyle')?.attrs[attr] ?? null); });
  return seen.size > 1 ? '' : value;
}
export const current = editor => {
  const s = editor.getAttributes('textStyle'), p = editor.getAttributes('paragraph'), b = base(editor);
  return {
    font: mixed(editor, 'fontFamily', s.fontFamily || b.font), size: mixed(editor, 'fontSize', fontSize(editor)),
    styleId: p.styleId || 'normal',
    para: { textAlign: p.textAlign || b.align, left: p.left ?? b.left, firstLine: p.firstLine ?? b.firstLine, before: p.before ?? b.before, after: p.after ?? b.after, line: p.line ?? b.line },
  };
};

// Matn bo'lagining hujjatdagi o'rni. Topilmasa (o'quvchi o'chirib yuborgan) null
export function findText(doc, text) {
  let hit = null;
  doc.descendants((node, pos) => {
    if (hit) return false;
    if (!node.isTextblock) return true;
    const i = node.textBetween(0, node.content.size, '', '\n').indexOf(text);
    if (i >= 0) hit = { from: pos + 1 + i, to: pos + 1 + i + text.length, start: pos + 1, end: pos + 1 + node.content.size };
    return false;
  });
  return hit;
}
export const cells = state => { const out = []; state.doc.descendants((n, pos) => { if (n.type.name === 'tableCell') out.push({ from: pos + 2, to: pos + n.nodeSize - 2, start: pos + 1, end: pos + n.nodeSize - 1 }); }); return out; };
const findPic = (doc, i) => { const out = []; doc.descendants((n, pos) => { if (n.type.name === 'picture') out.push(pos); }); return out[i]; };
// pic — i-rasm belgilanadi (0 dan), cells: [i, j] — hujjatdagi i-katakdan j-katakkacha. Qadam uchun kerakli joy: select — shu matn (yoki [birinchi, oxirgi] oralig'i) belgilanadi, at — kursor shu abzasda turadi
export function place(doc, step) {
  if (step.select === '*') return { from: 1, to: doc.content.size - 1 };
  if (step.pic != null) { const pos = findPic(doc, step.pic); return pos == null ? null : { from: pos, to: pos + 1 }; }
  if (step.cells) { const all = cells({ doc }), [a, b] = step.cells; return all[a] && all[b] ? { from: all[a].from, to: all[b].to, anchorCell: all[a].start - 1, headCell: all[b].start - 1 } : null; }
  // change — ichida shu matn bor tuzatish
  if (step.change) return changeOf(doc, step.change);
  // gap — shu matndan keyingi probellar (yoki qo'lda terilgan nuqta va chiziqlar)
  if (step.gap) { const g = findText(doc, step.gap), n = g && doc.textBetween(g.to, g.end, '', ' ').match(/^[\s._]{2,}/)?.[0].length; return n ? { from: g.to, to: g.to + n, start: g.start, end: g.end } : null; }
  const [a, b] = [step.select ?? step.at].flat();
  const x = a && findText(doc, a), y = b ? findText(doc, b) : x;
  // tail — belgilangan matnning faqat oxirgi belgilari (m2 dagi 2)
  return x && y ? { from: step.tail ? y.to - step.tail : x.from, to: y.to, start: x.start, end: y.end } : null;
}
// Ikki katak orasidagi to'rtburchakka kirgan kataklar
export function cellsBetween(doc, p) { const out = []; CellSelection.create(doc, p.anchorCell, p.headCell).forEachCell((n, pos) => out.push([pos, n])); return out; }
export function placed(state, step) {
  const need = place(state.doc, step), { ranges } = state.selection;
  // Jadval kataklari belgilanganda har katak alohida oraliq bo'ladi
  const from = Math.min(...ranges.map(r => r.$from.pos)), to = Math.max(...ranges.map(r => r.$to.pos));
  if (!need) return true;
  if (step.pic != null) return state.selection.node?.type.name === 'picture' && from === need.from;
  if (step.cells) { const has = touchedCells(state).map(([pos]) => pos); return has.includes(need.anchorCell) && has.includes(need.headCell); }
  if (step.edge === 'after' || step.tail) return to === need.to && (!step.tail || from === need.from);
  if (step.change) return from < need.to && to > need.from || (from === to && from >= need.from && from <= need.to);
  if (step.select || step.gap) return from <= need.from && to >= need.to;
  // Abzas sozlamalari uchun har abzasdan ozgina belgilansa yoki kursor tursa ham yetadi, xuddi Word'dagidek
  const [a, b = a] = [step.at].flat();
  return from <= findText(state.doc, a).end && to >= findText(state.doc, b).start;
}
export function selectPlace(editor, step) {
  if (step.select === '*') return editor.commands.selectAll();
  const p = place(editor.state.doc, step);
  if (!p) throw new Error(`joy topilmadi: ${JSON.stringify(step.select ?? step.at ?? step.gap ?? step.change ?? step.pic ?? step.cells)}`);
  if (step.pic != null) return editor.commands.setNodeSelection(p.from);
  if (step.cells) return editor.commands.setCellSelection({ anchorCell: p.anchorCell, headCell: p.headCell });
  // «at» da kursor abzas oxirida turadi, edge: 'start' bo'lsa — boshida, 'after' bo'lsa — shu matndan keyin
  return editor.commands.setTextSelection(step.select || step.gap || step.change || Array.isArray(step.at) ? { from: p.from, to: p.to } : step.edge === 'start' ? p.start : step.edge === 'after' ? p.to : p.end);
}
