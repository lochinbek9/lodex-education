import { useState } from 'react';
import Dialog from './Dialog.jsx';
import { chosen, letterOf, LISTS, mailOf } from './mail.js';
import { textIn } from './hisob.js';
import { name } from './ribbon.js';

// Kimga xat boradi: belgisi olib tashlangan qatorga xat tayyorlanmaydi
export function Recipients({ editor, w, t, hint, onOk, onClose }) {
  const m = mailOf(editor.state.doc.attrs), { cols, rows } = LISTS[m.list];
  const [skip, set] = useState(m.skip);
  return (
    <Dialog wide title={name('dMailEdit', w)} w={w} onClose={onClose} onOk={() => skip.length < rows.length && onOk({ skip })}>
      <p className="text-xs text-ink-mute">{t('word.mail.pick')}</p>
      <div className={`max-h-72 overflow-auto rounded border border-slate-200 ${hint ? 'w-hint' : ''}`}>
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50"><tr><th className="p-1.5"><span className="sr-only">✓</span></th>{cols.map(c => <th key={c} className="whitespace-nowrap p-1.5">{c}</th>)}</tr></thead>
          <tbody>{rows.map((r, i) => <tr key={i} className="border-t border-slate-200"><td className="p-1.5"><input type="checkbox" data-row={i} aria-label={r[0]} checked={!skip.includes(i)} onChange={e => set(s => (e.target.checked ? s.filter(x => x !== i) : [...s, i]))} /></td>{r.map((x, j) => <td key={j} className="whitespace-nowrap p-1.5">{x}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="text-xs" role="status">{t('word.mail.count', { n: rows.length - skip.length })}</p>
    </Dialog>
  );
}

// Birlashtirish natijasi. Word yangi hujjat ochadi, mashqda xatlar shu oynada ko'rinadi
export function Letters({ json, range, w, t, onSave, onClose }) {
  const m = mailOf(json.attrs), list = chosen(m, range).map(row => letterOf(json, m, row)), [i, set] = useState(0), [bad, setBad] = useState(false);
  const lines = n => (n.type === 'paragraph' ? [textIn(n)] : n.type === 'tableRow' ? [n.content.map(textIn).join('   ')] : (n.content || []).flatMap(lines));
  return (
    <Dialog wide title={t('word.mail.result', { n: list.length })} w={w} ok={t('word.mail.ok')} onClose={onClose}>
      <div className="flex items-center gap-2 text-sm">
        <button type="button" className="w-btn px-2 disabled:opacity-40" disabled={!i} aria-label={name('mailPrev', w)} onClick={() => set(i - 1)}>◀</button>
        <span role="status">{t('word.mail.at', { i: i + 1, n: list.length })}</span>
        <button type="button" className="w-btn px-2 disabled:opacity-40" disabled={i > list.length - 2} aria-label={name('mailNext', w)} onClick={() => set(i + 1)}>▶</button>
        <button type="button" className="link ml-auto text-xs" onClick={() => onSave().then(() => setBad(false), () => setBad(true))}>{t('word.mail.save')}</button>
      </div>
      {bad && <p className="text-xs text-red-600" role="alert">{t('word.saveError')}</p>}
      <div className="yorug max-h-80 space-y-1.5 overflow-auto rounded border border-slate-200 bg-white p-4 font-serif text-[13px] leading-6 text-black">{lines(list[i]).map((x, k) => <p key={k} className="min-h-[0.5rem] whitespace-pre-wrap">{x}</p>)}</div>
      <p className="text-xs text-ink-mute">{t('word.mail.note')}</p>
    </Dialog>
  );
}
