// «Рецензирование» bo'limi: tuzatishlarni kuzatish, izohlar, imlo, himoya. by: null — o'quvchining o'zi, aks holda hamkasbning ismi
import { Extension, Mark } from '@tiptap/core';
import { Fragment, Slice } from '@tiptap/pm/model';
import { Plugin, PluginKey, TextSelection } from '@tiptap/pm/state';
import { Decoration, DecorationSet } from '@tiptap/pm/view';

const own = (n, name) => n.marks.find(m => m.type.name === name);
const same = (a, b) => (a.by || null) === (b.by || null);

// Hujjatdagi tuzatishlar: { from, to, type: 'ins' | 'del', by, at }. Yonma-yon turgan bir muallifniki bitta hisoblanadi
export function changes(doc) {
  const out = [];
  doc.descendants((n, pos) => {
    if (!n.isInline) return true;
    const type = own(n, 'del') ? 'del' : own(n, 'ins') ? 'ins' : null, last = out.at(-1);
    if (!type) return false;
    const { by, at } = own(n, type).attrs;
    if (last && last.to === pos && last.type === type && same(last, { by })) last.to = pos + n.nodeSize; else out.push({ from: pos, to: pos + n.nodeSize, type, by, at });
    return false;
  });
  return out;
}
// Almashtirish ikki tuzatishdan iborat: o'chirilgani va yozilgani. Shu matn turgan guruh birga topiladi
export function changeOf(doc, text) {
  const groups = [];
  for (const c of changes(doc)) { const g = groups.at(-1); if (g && g.to === c.from) g.to = c.to; else groups.push({ from: c.from, to: c.to }); }
  const g = groups.find(x => doc.textBetween(x.from, x.to, '\n').includes(text));
  return g ? { ...g, start: doc.resolve(g.from).start(), end: doc.resolve(g.from).end() } : null;
}
export const FREE = 'kuzatilmaydi';   // qabul va rad qilishning o'zi tuzatish bo'lib yozilmaydi

// how: 'next' — kursor turgan yoki belgilangan joydagisi, 'all', 'stop' — hammasi va kuzatish o'chadi
export function decide(tr, state, ok, how) {
  const list = changes(state.doc), { from, to, empty } = state.selection;
  if (!list.length || state.doc.attrs.protect) return false;
  let mine = list;
  if (how === 'next') {
    mine = empty ? [list.find(c => c.from <= from && from < c.to) || list.find(c => c.to === from)].filter(Boolean) : list.filter(c => c.from < to && c.to > from);
    if (!mine.length) { select(tr, list.find(c => c.from >= from) || list[0]); return true; }
  }
  tr.setMeta(FREE, true);
  const { ins, del } = state.schema.marks;
  let first = null;
  for (const c of [...mine].reverse()) {
    if ((c.type === 'ins') === ok) { tr.removeMark(c.from, c.to, c.type === 'ins' ? ins : del); first = c.from; continue; }
    const at = tr.doc.resolve(c.from), whole = c.from === at.start() && c.to === at.end() && at.depth === 1 && tr.doc.childCount > 1;
    // Abzas butunlay o'chsa, o'rnida bo'sh qator qolmaydi
    if (whole) tr.delete(at.before(), at.after()); else tr.delete(c.from, c.to);
    first = Math.min(whole ? c.from - 1 : c.from, tr.doc.content.size);
  }
  if (how === 'stop') tr.setDocAttribute('track', false);
  if (how === 'next') { const rest = changes(tr.doc), next = rest.find(c => c.from >= first) || rest[0]; if (next) select(tr, next); }
  return true;
}
const select = (tr, c) => tr.setSelection(TextSelection.create(tr.doc, c.from, c.to)).scrollIntoView();
export function step(tr, state, dir) {
  const list = changes(state.doc), { from, to } = state.selection;
  if (!list.length) return false;
  select(tr, dir > 0 ? list.find(c => c.from >= to && c.to > to) || list[0] : list.findLast(c => c.to <= from) || list.at(-1));
  return true;
}

// Izohlar: matni hujjat atributida, joyi matndagi belgida. Joyi o'chib ketgan izoh ko'rinmaydi
export function anchors(doc) {
  const out = new Map();
  doc.descendants((n, pos) => { for (const m of n.marks) if (m.type.name === 'comment') { const a = out.get(m.attrs.id); out.set(m.attrs.id, a ? { from: a.from, to: pos + n.nodeSize } : { from: pos, to: pos + n.nodeSize }); } });
  return out;
}
export function threads(doc) {
  const at = anchors(doc);
  return (doc.attrs.comments || []).filter(c => at.has(c.id)).map(c => ({ ...c, ...at.get(c.id), quote: doc.textBetween(at.get(c.id).from, at.get(c.id).to, ' ') })).sort((a, b) => a.from - b.from || a.id - b.id);
}
// Kursor turgan so'z: Word belgilanmagan holda izohni shu so'zga qo'yadi
export function wordAt(state) {
  const { $from } = state.selection;
  if (!$from.parent.isTextblock) return null;
  const s = $from.parent.textBetween(0, $from.parent.content.size, '', '\n'), i = $from.parentOffset;
  const a = s.slice(0, i).match(/\S*$/)[0].length, b = s.slice(i).match(/^\S*/)[0].length;
  return a + b ? { from: $from.pos - a, to: $from.pos + b } : null;
}
export function addComment(tr, state, text) {
  const s = state.selection, r = s.empty ? wordAt(state) : { from: s.from, to: s.to };
  if (!r || !text.trim()) return false;
  const list = state.doc.attrs.comments || [], id = Math.max(0, ...list.map(c => c.id)) + 1;
  tr.addMark(r.from, r.to, state.schema.marks.comment.create({ id }));
  tr.setDocAttribute('comments', [...list, { id, by: null, at: null, text: text.trim(), done: false, replies: [] }]);
  return true;
}
export function editThread(tr, state, id, patch) {
  const list = state.doc.attrs.comments || [];
  if (!threads(state.doc).some(c => c.id === id)) return false;
  tr.setDocAttribute('comments', list.map(c => (c.id === id ? { ...c, ...patch(c) } : c)));
  return true;
}
// id berilmasa — hammasi
export function dropThreads(tr, state, id = null) {
  const at = anchors(state.doc), list = state.doc.attrs.comments || [];
  if (id == null ? !at.size : !at.has(id)) return false;
  for (const [k, r] of at) if (id == null || k === id) tr.removeMark(r.from, r.to, state.schema.marks.comment.create({ id: k }));
  tr.setDocAttribute('comments', id == null ? [] : list.filter(c => c.id !== id));
  return true;
}

// Imlo: mashq oynasida lug'at yo'q, xatolar hujjatning o'zida sanab qo'yilgan: spell = { words: { xato: [takliflar] }, skip: [] }.
// lang matn tiliga to'g'ri kelmasa, Word'dagidek har so'z tagi chiziladi
const WORD = /[\p{L}\p{M}'’‘ʻʼ-]{2,}/gu;
export function misspelt(doc) {
  const { spell, lang } = doc.attrs, out = [];
  if (!spell) return out;
  doc.descendants((n, pos) => {
    if (!n.isTextblock) return true;
    const s = n.textBetween(0, n.content.size, '', '\n');
    for (const m of s.matchAll(WORD)) if (!(spell.skip || []).includes(m[0]) && (lang !== 'uz' || Object.hasOwn(spell.words, m[0]))) out.push({ from: pos + 1 + m.index, to: pos + 1 + m.index + m[0].length, word: m[0], tips: lang === 'uz' ? spell.words[m[0]] : [] });
    return false;
  });
  return out;
}
// Panelda ko'rsatiladigan xato: kursor turgani yoki undan keyingisi
export const errorAt = state => { const list = misspelt(state.doc), { from } = state.selection; return list.find(x => x.to >= from) || list[0] || null; };
export function fixWord(tr, state, { word, act, to }) {
  const { spell } = state.doc.attrs, list = misspelt(state.doc).filter(x => x.word === word), { from } = state.selection;
  if (!list.length) return false;
  if (act === 'skip' || act === 'add') { tr.setDocAttribute('spell', { ...spell, skip: [...(spell.skip || []), word] }); return true; }
  if (!list[0].tips.includes(to)) return false;
  for (const x of act === 'all' ? list.reverse() : [list.find(y => y.to >= from) || list[0]]) tr.insertText(to, x.from, x.to);
  return true;
}

const REVIEW = ['ins', 'del', 'comment'];
export const tidy = slice => { const go = f => { const out = []; f.forEach(n => { if (!own(n, 'del')) out.push(n.isInline ? n.mark(n.marks.filter(m => !REVIEW.includes(m.type.name))) : n.copy(go(n.content))); }); return Fragment.from(out); }; return new Slice(go(slice.content), slice.openStart, slice.openEnd); };

const change = name => Mark.create({
  name, inclusive: false, excludes: name,
  addAttributes: () => ({ by: { default: null, rendered: false }, at: { default: null, rendered: false } }),
  parseHTML: () => [{ tag: `${name}[data-rev]` }],
  renderHTML: ({ mark: { attrs: a } }) => [name, { 'data-rev': a.by ? 'other' : 'me', ...(a.by && { title: `${a.by}${a.at ? `, ${a.at}` : ''}` }) }, 0],
});
const Comment = Mark.create({
  name: 'comment', inclusive: false, excludes: '',
  addAttributes: () => ({ id: { default: 0, parseHTML: e => Number(e.getAttribute('data-c')) || 0, renderHTML: a => ({ 'data-c': a.id }) } }),
  parseHTML: () => [{ tag: 'span[data-c]' }],
  renderHTML: ({ HTMLAttributes }) => ['span', { class: 'w-c', ...HTMLAttributes }, 0],
});

// O'chirilgan bo'lakdan qayta qo'yiladigani: o'quvchining o'zi hozir yozgani haqiqatan o'chadi, qolgani chizib qo'yiladi
function ghost(fragment, del) {
  const out = [];
  fragment.forEach(n => {
    if (!n.isInline) { out.push(n.copy(ghost(n.content, del))); return; }
    const ins = own(n, 'ins');
    if (ins && !ins.attrs.by && !own(n, 'del')) return;
    out.push(own(n, 'del') ? n : n.mark(del.addToSet(n.marks)));
  });
  return Fragment.from(out);
}
const hasInline = f => { let hit = false; f.descendants(n => { if (n.isInline) hit = true; return !hit; }); return hit; };
const skipped = tr => !tr.docChanged || tr.getMeta(FREE) || tr.getMeta('history$') || tr.getMeta('preventUpdate') !== undefined;

export const trackerKey = new PluginKey('tracker');
const Tracker = Extension.create({
  name: 'tracker',
  addProseMirrorPlugins: () => [new Plugin({
    key: trackerKey,
    // Himoya: 'read' va 'forms' — hech narsa, 'comments' — faqat izoh, 'track' — faqat kuzatiladigan o'zgarish
    filterTransaction(tr, state) {
      const kind = state.doc.attrs.protect?.kind;
      if (!kind || skipped(tr) || tr.getMeta('himoya')) return true;
      if (kind === 'track') return tr.doc.attrs.track;
      return kind === 'comments' && tr.getMeta('izoh') === true;
    },
    appendTransaction(trs, old, state) {
      if (!state.doc.attrs.track) return null;
      const list = trs.filter(t => !skipped(t) && t.before.attrs.track);
      if (!list.length) return null;
      const { ins, del } = state.schema.marks, me = ins.create(), cut = del.create(), jobs = [];
      trs.forEach((t, k) => {
        if (!list.includes(t)) return;
        t.steps.forEach((s, i) => {
          if (!(s.slice instanceof Slice) || s.gapFrom != null) return;
          const doc = t.docs[i], gone = doc.slice(s.from, s.to);
          if (!s.slice.size && !hasInline(gone.content)) return;
          // Shu qadamdan keyingi o'zgarishlar orqali hozirgi hujjatdagi o'rni
          const later = p => { let x = t.mapping.slice(i + 1).map(p.at, p.side); for (const n of trs.slice(k + 1)) x = n.mapping.map(x, p.side); return x; };
          jobs.push({ from: later({ at: s.from, side: -1 }), to: later({ at: s.from + s.slice.size, side: 1 }), gone, back: old.selection.empty && s.to === old.selection.from });
        });
      });
      if (!jobs.length) return null;
      const tr = state.tr;
      let caret = null;
      for (const j of jobs) {
        const from = tr.mapping.map(j.from, 1), to = Math.max(from, tr.mapping.map(j.to, -1));
        if (to > from) tr.removeMark(from, to, del).removeMark(from, to, ins).addMark(from, to, me);
        const kept = ghost(j.gone.content, cut);
        if (hasInline(kept)) {
          tr.replace(from, from, new Slice(kept, j.gone.openStart, j.gone.openEnd));
          if (to === from && j.back) caret = from;
        }
      }
      if (!tr.docChanged) return null;
      if (caret != null) tr.setSelection(TextSelection.near(tr.doc.resolve(caret), -1));
      return tr.setMeta(FREE, true);
    },
    props: {
      attributes: ({ doc }) => ({ ...(doc.attrs.view !== 'all' && { 'data-view': doc.attrs.view }) }),
      decorations({ doc }) {
        const done = (doc.attrs.comments || []).filter(c => c.done).map(c => c.id), at = done.length ? anchors(doc) : new Map();
        return DecorationSet.create(doc, [
          ...misspelt(doc).map(x => Decoration.inline(x.from, x.to, { class: 'w-typo' })),
          ...done.filter(id => at.has(id)).map(id => Decoration.inline(at.get(id).from, at.get(id).to, { class: 'w-c-done' })),
        ]);
      },
    },
  })],
});
export const reviewKit = () => [change('ins'), change('del'), Comment, Tracker];
