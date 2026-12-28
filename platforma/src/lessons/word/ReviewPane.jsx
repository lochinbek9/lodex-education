// Varaq yonidagi panel: imlo tekshiruvi va izohlar. Pastdagi holat qatori ham shu yerda
import { useEffect, useRef, useState } from 'react';
import { useEditorState } from '@tiptap/react';
import { tally } from './checks.js';
import { changes, errorAt, misspelt, threads } from './review.js';
import { name } from './ribbon.js';

const keep = e => e.preventDefault();
const day = at => (at ? at.split('-').reverse().join('.') : '');

export function Speller({ editor, w, aim, exec, onClose, t }) {
  const st = useEditorState({ editor, selector: ({ editor: e }) => { const x = errorAt(e.state); return { x, left: misspelt(e.state.doc).length, lang: e.state.doc.attrs.lang, on: !!e.state.doc.attrs.spell }; }, equalityFn: (a, b) => JSON.stringify(a) === JSON.stringify(b) });
  const { x } = st, [to, setTo] = useState('');
  const want = aim && typeof aim === 'object' && aim.word === x?.word ? aim : null;
  useEffect(() => { setTo(x?.tips[0] || ''); if (x) { const s = editor.state.selection; if (s.from !== x.from || s.to !== x.to) editor.chain().setTextSelection({ from: x.from, to: x.to }).scrollIntoView().run(); } }, [x?.from, x?.word, st.lang]);
  const act = id => () => exec('spell', { word: x.word, act: id, ...(id === 'change' || id === 'all' ? { to } : {}) });
  const btn = (id, off) => <button key={id} type="button" data-cmd={`sp_${id}`} disabled={off} className={`btn-secondary px-2.5 py-1 text-xs disabled:opacity-40 ${want?.act === id ? 'w-hint' : ''}`} onMouseDown={keep} onClick={act(id)}>{name(`sp_${id}`, w)}</button>;
  return (
    <section data-speller className="border-b border-slate-200 p-3 text-sm" aria-label={name('spell', w)}>
      <div className="flex items-center justify-between font-semibold">{name('spell', w)}<button type="button" className="w-btn" aria-label={t('word.closeHow')} onClick={onClose}>×</button></div>
      {!x ? <p className="mt-2 text-xs leading-5 text-ink-soft" role="status">{t(st.on ? 'word.spellDone' : 'word.spellOff')}</p> : (
        <>
          <p className="mt-2 font-semibold text-red-700">{x.word}</p>
          <p className="text-xs text-ink-mute">{t('word.spellLeft', { n: st.left })}</p>
          {x.tips.length ? <div className="mt-2 space-y-1" role="radiogroup" aria-label={x.word}>{x.tips.map(s => <button key={s} type="button" role="radio" data-val={s} aria-checked={to === s} className={`block w-full rounded border px-2 py-1 text-left ${to === s ? 'border-brand-500 bg-brand-50' : 'border-slate-200 hover:bg-slate-50'} ${want?.to === s && to !== s ? 'w-hint' : ''}`} onMouseDown={keep} onClick={() => setTo(s)}>{s}</button>)}</div> : <p className="mt-2 text-xs leading-5 text-ink-soft">{t(st.lang === 'uz' ? 'word.spellNoTips' : 'word.spellLang')}</p>}
          <div className="mt-3 flex flex-wrap gap-1.5">{btn('change', !to)}{btn('all', !to)}{btn('skip')}{btn('add')}</div>
        </>
      )}
    </section>
  );
}

// Yozilayotgan izoh: hali hujjatga qo'shilmagan
export function Draft({ w, quote, hint, onPost, onClose, t }) {
  const [v, set] = useState(''), box = useRef(null);
  useEffect(() => { box.current.focus({ preventScroll: true }); box.current.scrollIntoView({ block: 'nearest' }); }, []);
  const post = () => v.trim() && onPost(v);
  return (
    <div className="rounded-lg border border-brand-500 bg-white p-2.5 text-sm shadow">
      <p className="truncate text-xs text-ink-mute">«{quote}»</p>
      <textarea ref={box} data-draft rows={3} maxLength={400} aria-label={name('comment', w)} className="input mt-1.5 w-full px-2 py-1.5 text-sm" value={v} onChange={e => set(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); post(); } if (e.key === 'Escape') { e.stopPropagation(); onClose(); } }} />
      <div className="mt-1.5 flex gap-1.5"><button type="button" data-cmd="post" disabled={!v.trim()} className={`btn-primary px-2.5 py-1 text-xs ${hint ? 'w-hint' : ''}`} onClick={post}>{name('post', w)}</button><button type="button" className="btn-secondary px-2.5 py-1 text-xs" onClick={onClose}>{name('cancel', w)}</button></div>
    </div>
  );
}
function Card({ c, w, hint, active, exec, onPick, t }) {
  const [v, set] = useState('');
  const send = () => { if (v.trim()) { exec('reply', { id: c.id, text: v }); set(''); } };
  const who = x => <p className="text-xs"><b className="text-ink">{x.by || t('word.you')}</b> <span className="text-ink-mute">{day(x.at)}</span></p>;
  const act = (id, label) => <button type="button" data-cmd={id} className={`rounded px-1.5 py-0.5 text-xs font-semibold text-brand-700 hover:bg-slate-100 ${hint === id ? 'w-hint' : ''}`} onClick={() => exec(id, { id: c.id })}>{name(label || id, w)}</button>;
  return (
    <div data-thread={c.id} className={`rounded-lg border bg-white p-2.5 text-sm ${active ? 'border-brand-500 shadow' : 'border-slate-200'} ${c.done ? 'opacity-70' : ''}`}>
      <button type="button" className="block w-full truncate text-left text-xs text-ink-mute hover:underline" onClick={onPick}>«{c.quote}»</button>
      {c.done && <p className="mt-1 text-xs font-semibold text-emerald-700">✓ {name('resolvedTag', w)}</p>}
      <div className="mt-1">{who(c)}<p className="leading-5">{c.text}</p></div>
      {c.replies.map((r, i) => <div key={i} className="mt-2 border-l-2 border-slate-200 pl-2">{who(r)}<p className="leading-5">{r.text}</p></div>)}
      {!c.done && <div className="mt-2"><textarea data-reply rows={v ? 2 : 1} maxLength={400} aria-label={name('reply', w)} placeholder={name('reply', w)} className="input w-full px-2 py-1 text-sm" value={v} onChange={e => set(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send(); } }} />{(v.trim() || hint === 'reply') && <button type="button" data-cmd="reply" disabled={!v.trim()} className={`btn-primary mt-1 px-2.5 py-1 text-xs ${hint === 'reply' ? 'w-hint' : ''}`} onClick={send}>{name('reply', w)}</button>}</div>}
      <div className="mt-1.5 flex flex-wrap gap-1">{act('resolve', c.done ? 'reopen' : 'resolve')}{act('delThread')}</div>
    </div>
  );
}
export function Threads({ editor, w, hint, aim, exec, t, children }) {
  const list = useEditorState({ editor, selector: ({ editor: e }) => { const { from, to } = e.state.selection; return threads(e.state.doc).map(c => ({ ...c, active: c.from <= to && c.to >= from })); }, equalityFn: (a, b) => JSON.stringify(a) === JSON.stringify(b) });
  if (!list.length && !children) return null;
  return (
    <section className="space-y-2 p-3" aria-label={name('gComments', w)}>
      <div className="text-xs font-semibold text-ink-mute">{name('gComments', w)}</div>
      {children}
      {list.map(c => <Card key={c.id} c={c} w={w} active={c.active} exec={exec} t={t} hint={aim === c.id ? hint : null} onPick={() => editor.chain().setTextSelection({ from: c.from, to: c.to }).scrollIntoView().run()} />)}
    </section>
  );
}

const sums = (editor, part) => { const { state } = editor, { from, to, empty } = state.selection; return tally((part && !empty ? state.doc.cut(from, to) : state.doc).toJSON()); };
export function Stats({ editor, w, pages, onClose }) {
  const ref = useRef(null), [n] = useState(() => sums(editor, true)), rows = [['pages', 'stPages', pages], ['words', 'stWords', n.words], ['chars', 'stChars', n.chars], ['spaces', 'stSpaces', n.spaces], ['paras', 'stParas', n.paras]];
  useEffect(() => { ref.current.showModal(); }, []);
  return (
    <dialog ref={ref} className="w-dialog" aria-label={name('stats', w)} onClose={onClose}>
      <div className="border-b border-slate-200 px-4 py-2.5 text-sm font-semibold">{name('stats', w)}</div>
      <dl className="space-y-1.5 p-4 text-sm">{rows.map(([k, label, v]) => <div key={k} data-stat={k} data-n={v} className="flex justify-between gap-4"><dt>{name(label, w)}</dt><dd className="font-semibold tabular-nums">{v}</dd></div>)}</dl>
      <div className="flex justify-end border-t border-slate-200 p-3"><button type="button" data-cmd="close" className="btn-primary px-5 py-1.5" onClick={() => ref.current.close()}>{name('close', w)}</button></div>
    </dialog>
  );
}
export function StatusBar({ editor, w, t, onStats }) {
  const st = useEditorState({
    editor,
    selector: ({ editor: e }) => {
      const { from, to } = e.state.selection, { attrs } = e.state.doc, c = changes(e.state.doc).find(x => x.from <= to && x.to >= from);
      return { all: sums(e, false).words, part: e.state.selection.empty ? null : sums(e, true).words, lang: attrs.spell ? attrs.lang : null, track: attrs.track, kind: attrs.protect?.kind, locked: attrs.locked, c: c && { by: c.by, at: c.at, type: c.type } };
    },
    equalityFn: (a, b) => JSON.stringify(a) === JSON.stringify(b),
  });
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-200 bg-slate-50 px-3 py-1 text-xs text-ink-soft">
      <button type="button" className="hover:underline" onMouseDown={keep} onClick={onStats}>{name('stBar', w)}: {st.part != null && `${st.part} / `}{st.all}</button>
      {st.lang && <span>{name(`lg_${st.lang}`, w)}</span>}
      {st.track && <span className="font-semibold text-red-700">{name('track', w)}: {w === 'ru' ? 'вкл.' : 'On'}</span>}
      {st.kind && <span className="font-semibold text-amber-800">{name('protect', w)}: {name(`pr_${st.kind}`, w)}</span>}
      {st.locked && <span>{name('pass', w)} ✓</span>}
      {st.c && <span className="ml-auto text-ink">{t(`word.change.${st.c.type}`, { a: st.c.by || t('word.you') })}{st.c.at && `, ${day(st.c.at)}`}</span>}
    </div>
  );
}
