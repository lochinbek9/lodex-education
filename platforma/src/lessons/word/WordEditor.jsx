import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { EditorContent, useEditorState } from '@tiptap/react';
import { calcAt, current, isActive, isToggle, pageAt, pocket, proposed, run, sectionAt, sortArea, targets, touchedCells } from './commands.js';
import { mathDom, mathml, splitNumber } from './math.js';
import { bandOf, frame, pagesOf, sectionsOf, sizeOf } from './sections.js';
import { choice, colorName, COLORS, FILLS, FONTS, FORMS, LABELS, LINES, MARKS, SHOWS, SIZES, SYMBOLS, TABS, name, sign, tabOf } from './ribbon.js';
import { MARGINS, PICS, STYLE_IDS, styleSheet } from './defaults.js';
import { threads, wordAt } from './review.js';
import { Draft, Speller, Stats, StatusBar, Threads } from './ReviewPane.jsx';
import Dialog from './Dialog.jsx';
import { Letters, Recipients } from './MailPane.jsx';
import { letters, LISTS, mailOf, mergeAll } from './mail.js';
import { guess } from './hisob.js';
import { saveFile } from './fayl.js';
import './word.css';

// Belgilar o'zimizniki, faqat vazifasi Word'dagiga mos
const LINE = {
  undo: 'M9 7 4 12l5 5M4 12h10a5 5 0 0 1 0 10h-2', redo: 'm15 7 5 5-5 5M20 12H10a5 5 0 0 0 0 10h2',
  left: 'M4 6h16M4 10h10M4 14h16M4 18h10', center: 'M4 6h16M7 10h10M4 14h16M7 18h10', right: 'M4 6h16M10 10h10M4 14h16M10 18h10', justify: 'M4 6h16M4 10h16M4 14h16M4 18h16',
  bullets: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01', numbers: 'M10 6h10M10 12h10M10 18h10M4 4.5 5.5 4v4M4 11.5c.5-1 2-.8 2 .2 0 .8-2 1.3-2 2.3h2M4 16.5h2l-1 1.3c1.500 0 1.500 2 0 2-.500 0-.800-.200-1-.500',
  line: 'M11 6h9M11 12h9M11 18h9M5 5v14M3 7l2-2 2 2M3 17l2 2 2-2', clear: 'M6 5h9M10.500 5 8 15M14 15l6 6M20 15l-6 6',
  table: 'M3 5h18v14H3zM3 10h18M3 14.500h18M9 5v14M15 5v14', margins: 'M5 3h14v18H5zM8 3v18M16 3v18M5 7h14M5 17h14', orientation: 'M4 4h9v12H4zM13 11h7v9H8v-4',
  pageBreak: 'M5 9V3h14v6M5 15v6h14v-6M3 12h3M9 12h2M13 12h2M18 12h3', picture: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5M16 9h.01', link: 'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1',
  header: 'M5 3h14v18H5zM5 8h14M8 5.500h8', footer: 'M5 3h14v18H5zM5 16h14M8 18.500h8', pageNum: 'M5 3h14v18H5zM10 10h4M10 14h4M11.500 8l-1 8M14 8l-1 8',
  toc: 'M4 6h11M4 12h11M4 18h11M19 6h1M19 12h1M19 18h1', tocUpdate: 'M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5', caption: 'M4 4h16v10H4zM7 18h10M9 21h6',
  fill: 'M4 11l7-7 7 7-7 7zM20 15c1.500 2 1.500 4 0 4s-1.500-2 0-4M4 11h14', borders: 'M4 4h16v16H4zM12 4v16M4 12h16', picWidth: 'M3 12h18M6 9l-3 3 3 3M18 9l3 3-3 3', alt: 'M4 5h16v11h-8l-4 4v-4H4zM8 9h8M8 12h5',
  paste: 'M8 4H5v17h7M16 4h3v5M9 2.500h6v4H9zM12 11h8v10h-8z', cut: 'M7 4l8.500 11M17 4 8.500 15M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0z', copy: 'M4 3h10v13H4zM9 8h11v13H9z', painter: 'M4 4h13v5H4zM17 6h3v5h-9v3M9.500 14h3v7h-3z',
  multi: 'M4 5h.01M8 5h12M8 12h.01M12 12h8M12 19h.01M16 19h4M4 5v7h2M8 12v7h2', indent: 'M4 5h16M11 10h9M11 14h9M4 19h16M4 9.500l3.500 2.500L4 14.500', outdent: 'M4 5h16M11 10h9M11 14h9M4 19h16M7.500 9.500 4 12l3.500 2.500',
  breaks: 'M5 9V3h14v6M5 15v6h14v-6M2 12h20M9 6h6M9 18h6', note: 'M4 6h9M4 10h7M4 19h16M4 15h16M17 10V4l-2 1.500', xref: 'M4 4h9v7H4zM13 13h7v7h-7zM8 14v3h2.500M9 15.500l2 1.500-2 1.500', tof: 'M4 4h7v6H4zM14 5h6M14 9h6M4 14h16M4 18h16', tofUpdate: 'M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5',
  equation: 'M4 13l2-1 3 7 4-15h7M14 11l5 6M19 11l-5 6', symbol: 'M5 20h4.500c0-2-4-4-4-8.500a6.500 6.500 0 0 1 13 0c0 4.500-4 6.500-4 8.500H19',
  spell: 'M4 14 8 4l4 10M5.500 10.500h5M12 17l3 3 6-8', stats: 'M5 3h14v18H5zM8 7h8M8 10.500h8M8 14h3M14 14h2v3h-2z', lang: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18',
  comment: 'M4 5h16v11h-8l-4 4v-4H4zM12 8v5M9.500 10.500h5', delComment: 'M4 5h16v11h-8l-4 4v-4H4zM10 8.500l4 4M14 8.500l-4 4', track: 'M4 20h16M6 16l1-4 8-8 3 3-8 8zM13 6l3 3', view: 'M3 12c4-7 14-7 18 0-4 7-14 7-18 0zM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z',
  mailStart: 'M3 6h12v10H3zM3 6l6 5 6-5M9 19h12V9', mailList: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM3 20c0-8 12-8 12 0M17 8h4M17 12h4M18 16h3', mailEdit: 'M8 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19c0-6 7-7 9-3M12 21l1-4 6-6 3 3-6 6z', mailField: 'M4 7V4h16v3M4 17v3h16v-3M7 12h10M9.500 9.500 7 12l2.500 2.500M14.500 9.500 17 12l-2.500 2.500', mailShow: 'M5 3h14v12M5 3v18h7M8 7h8M8 11h5M17 20a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.500 19.500 22 22', mailPrev: 'M16 5v14L7 12z', mailNext: 'M8 5v14l9-7z', mailDone: 'M4 3h9v12H4zM8 6h9v12H8zM12 9h8v12h-8z',
  accept: 'M5 3h14v18H5zM8 12l3 3 5-6', reject: 'M5 3h14v18H5zM9 9l6 6M15 9l-6 6', prevChange: 'M20 12H5M11 6l-6 6 6 6', nextChange: 'M4 12h15M13 6l6 6-6 6', protect: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3M12 14.500v2', unprotect: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 6.800-1.200M12 14.500v2',
};
const Glyph = ({ id, big }) => <svg viewBox="0 0 24 24" className={big ? 'h-7 w-7' : 'h-4 w-4'} fill="none" stroke="currentColor" strokeWidth={big ? 1.4 : 1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={LINE[id]} /></svg>;
const mac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);
const tip = (id, w, key) => `${name(id, w)}${key ? ` (${mac ? '⌘' : 'Ctrl+'}${key})` : ''}`;
const KEYS = { undo: 'Z', redo: 'Y', bold: 'B', italic: 'I', underline: 'U' };
const num = s => { const v = Number(String(s).replace(',', '.').trim()); return String(s).trim() && Number.isFinite(v) ? v : null; };
const show = n => String(n).replace('.', ',');

// Ochilgan ro'yxat mashq oynasining o'ng chetidan chiqib kesilmasin
const fit = el => {
  const host = el?.closest('[data-word]')?.getBoundingClientRect();
  if (!host) return;
  const r = el.getBoundingClientRect(), over = Math.min(r.right - host.right + 8, r.left - host.left - 8);
  if (over > 0) el.style.marginLeft = `${-over}px`;
};
// Tashqariga bosilsa yoki Esc bosilsa yopiladigan ro'yxat
function Menu({ id, w, hint, big, face, cls, children }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const away = e => { if (!box.current?.contains(e.target)) setOpen(false); };
    const esc = e => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', away); document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); };
  }, [open]);
  return (
    <span className="relative" ref={box}>
      <button type="button" className={`${cls || 'w-btn'} ${big ? 'w-big' : ''} ${hint === id && !open ? 'w-hint' : ''}`} data-cmd={id} title={name(id, w)} aria-label={name(id, w)} aria-haspopup="true" aria-expanded={open} onMouseDown={e => e.preventDefault()} onClick={() => setOpen(o => !o)}>
        {face}{big && <span>{name(id, w)}</span>}{!cls && <span className="text-[9px]" aria-hidden="true">▾</span>}
      </button>
      {open && <div ref={fit} className="w-menu">{children(() => setOpen(false))}</div>}
    </span>
  );
}
const Item = ({ onClick, children, ...rest }) => <button type="button" className="w-item" onMouseDown={e => e.preventDefault()} onClick={onClick} {...rest}>{children}</button>;

function TableGrid({ w, pick }) {
  const [[r, c], set] = useState([0, 0]);
  return (
    <div className="p-2">
      <div className="mb-1.5 text-xs">{name('table', w)}{r > 0 && ` ${c}×${r}`}</div>
      <div className="grid grid-cols-8 gap-0.5">
        {Array.from({ length: 48 }, (_, i) => {
          const y = Math.floor(i / 8) + 1, x = (i % 8) + 1;
          return <button key={i} type="button" aria-label={`${x}×${y}`} className={`h-4 w-4 border ${y <= r && x <= c ? 'border-brand-500 bg-brand-100' : 'border-slate-300'}`} onMouseDown={e => e.preventDefault()} onMouseEnter={() => set([y, x])} onFocus={() => set([y, x])} onClick={() => pick({ rows: y, cols: x })} />;
        })}
      </div>
    </div>
  );
}

// Har ochilgan oynaning o'z raqami bor: eskisining kechikkan «yopildi» xabari yangisini yopib qo'ymaydi
let formNo = 0;
const UNITS = { ru: { cm: 'см', pt: 'пт' }, en: { cm: 'cm', pt: 'pt' } };
const ALIGNS = [['left', 'sLeft'], ['center', 'sCenter'], ['right', 'sRight'], ['justify', 'sJustify']];
const NUMERIC = ['cm', 'pt', '×', 'int', 'intOpt'];

// Barcha oynalar bitta ko'rinishda: maydonlar ribbon.js dagi FORMS da yozilgan
// Bu tugmalar belgilanmagan holda tayyor matnni o'zgartirmaydi
const TEXT_ONLY = ['bold', 'italic', 'underline', 'strike', 'font', 'size', 'grow', 'shrink', 'color', 'mark'];

// Amal bajarilmasa, sababi pastda aytiladi
const NOTES = { cut: 'clipNone', copy: 'clipNone', paste: 'pasteNone', indent: 'indentNone', fields: 'fieldsNone', tofUpdate: 'fieldsNone', linkPrev: 'linkNone', lang: 'langNone', comment: 'commentNone', delComment: 'threadNone', accept: 'changeNone', reject: 'changeNone', nextChange: 'changeNone', prevChange: 'changeNone', track: 'guarded', sort: 'sortNone', calc: 'calcNone', mailNext: 'mail.last', mailPrev: 'mail.first' };

// Formula maydoni: yozuv, tayyor qoliplar va natijasi
const MATH = [['a/b', '()/()'], ['x²', '^2'], ['x₁', '_1'], ['√', '√()'], ['∑', '∑_(i=1)^n '], ['×', '×'], ['÷', '÷'], ['±', '±'], ['≤', '≤'], ['≥', '≥'], ['π', 'π'], ['(1)', '#(1)']];
function MathField({ value, onChange, max }) {
  const input = useRef(null), view = useRef(null);
  const { body, num } = splitNumber(value);
  useEffect(() => { view.current.replaceChildren(mathDom(mathml(body, true))); }, [body]);
  const add = x => { const e = input.current, a = e.selectionStart, b = e.selectionEnd; onChange((value.slice(0, a) + x + value.slice(b)).slice(0, max)); requestAnimationFrame(() => { const at = a + (x.indexOf('()') >= 0 ? x.indexOf('()') + 1 : x.length); e.focus(); e.setSelectionRange(at, at); }); };
  return (
    <span className="block w-full">
      <input ref={input} data-field="src" className="input w-full px-2 py-1.5 font-mono text-sm" value={value} maxLength={max} spellCheck={false} onChange={e => onChange(e.target.value)} />
      <span className="mt-2 flex flex-wrap gap-1">{MATH.map(([face, x]) => <button key={face} type="button" className="w-btn border border-slate-200 px-2" onClick={() => add(x)}>{face}</button>)}</span>
      <span className="yorug mt-2 flex min-h-[4rem] items-center rounded border border-slate-200 bg-white px-3 text-lg text-black" aria-hidden="true"><span ref={view} className="flex-1 text-center" />{num}</span>
    </span>
  );
}

function Form({ id, w, field, init, note, about, more, items, cols, onOk, onClose }) {
  const { title, ok, fields, all } = FORMS[id];
  const [v, set] = useState(() => Object.fromEntries(fields.map(([k, , type]) => [k, NUMERIC.includes(type) ? show(init[k] ?? '') : init[k] ?? ''])));
  const touched = useRef(new Set());
  const put = (k, x) => { touched.current.add(k); set(o => ({ ...o, [k]: x, ...(id === 'xref' && k === 'kind' && { show: SHOWS[x][0][0], item: '' }), ...(id === 'sort' && k === 'by' && { type: cols.guess(x) }) })); };
  const value = ([k, , type, min, max]) => {
    if (type === 'math') return v[k].trim() ? v[k].trim() : undefined;
    if (type === 'col') return Number(v[k]);
    if (type === 'item') return v[k] === '' ? undefined : Number(v[k]);
    if (type === 'intOpt' && !v[k].trim()) return null;
    if (type === 'text') return (id === 'replace' ? v[k] : v[k].trim()).length >= min && v[k].length <= max ? v[k] : undefined;
    if (!NUMERIC.includes(type)) return type === 'size' ? Number(v[k]) : type === 'color' ? v[k] || null : v[k];
    const n = num(v[k]);
    return n == null || n < min || n > max || (type.startsWith('int') && !Number.isInteger(n)) ? undefined : n;
  };
  const done = () => {
    const out = {};
    for (const f of fields) { const x = value(f); if (x === undefined) return false; if (all || touched.current.has(f[0])) out[f[0]] = x; }
    if (Object.keys(out).length) onOk(out);
    return true;
  };
  const select = (k, options) => <select data-field={k} className="input w-44 px-2 py-1" value={v[k]} onChange={e => put(k, e.target.value)}>{options.map(([x, label]) => <option key={x} value={x}>{label}</option>)}</select>;
  const control = ([k, n, type, , max]) => {
    if (NUMERIC.includes(type)) return <span className="flex items-center gap-1.5"><input data-field={k} className="input w-20 px-2 py-1 text-right" inputMode="decimal" value={v[k]} aria-invalid={value(fields.find(f => f[0] === k)) === undefined} onChange={e => put(k, e.target.value)} onFocus={e => e.target.select()} /><span className="w-6 text-xs text-ink-mute">{type.startsWith('int') ? '' : UNITS[w][type] || type}</span></span>;
    switch (type) {
      case 'text': return <input data-field={k} className="input w-52 px-2 py-1" value={v[k]} maxLength={max} onChange={e => put(k, e.target.value)} onFocus={e => e.target.select()} />;
      case 'check': return <input type="checkbox" data-field={k} className="h-4 w-4" checked={!!v[k]} onChange={e => put(k, e.target.checked)} />;
      case 'align': return select(k, ALIGNS.map(([x, y]) => [x, name(y, w)]));
      case 'font': return select(k, FONTS.map(x => [x, x]));
      case 'size': return select(k, [...new Set([...SIZES, Number(v[k])])].sort((a, b) => a - b).map(x => [x, x]));
      case 'color': return select(k, [['', name('autoColor', w)], ...[...new Set([...(v[k] ? [v[k]] : []), ...COLORS.slice(1)])].map(x => [x, colorName(x, w)])]);
      case 'pick': return select(k, FORMS[id].fields.find(f => f[0] === k)[3].map(([x, y]) => [x, name(y, w)]));
      case 'show': return select(k, SHOWS[v.kind].map(([x, y]) => [x, name(y, w)]));
      case 'item': return <select data-field={k} size={5} className="input mt-1 w-full px-2 py-1" value={v[k]} onChange={e => put(k, e.target.value)}>{items(v.kind).map((x, i) => <option key={i} value={i}>{x}</option>)}</select>;
      case 'col': return select(k, cols.names.map((x, i) => [i, v.head === 'yes' && x ? x : `${name('soCol', w)} ${i + 1}`]));
      case 'math': return <MathField value={v[k]} onChange={x => put(k, x)} max={max} />;
      case 'label': return select(k, LABELS.map(x => [x, x]));
      case 'pic': return <span className="flex gap-2">{Object.keys(PICS).map(x => <label key={x} className={`w-24 cursor-pointer rounded border p-1 text-center text-[11px] ${v[k] === x ? 'border-brand-500 bg-brand-50' : 'border-slate-200'}`}><img src={`/word/${x}.png`} alt="" className="h-12 w-full bg-white object-contain" /><input type="radio" className="sr-only" name="pic" data-field={k} value={x} checked={v[k] === x} onChange={() => put(k, x)} />{x}.png</label>)}</span>;
      default: return n;
    }
  };
  return (
    <Dialog title={name(title, w) + (about ? `: ${about}` : '')} w={w} ok={ok && name(ok, w)} onClose={onClose} onOk={done}>
      <div>{fields.map(f => <label key={f[0]} className={`${['item', 'math'].includes(f[2]) ? 'block' : 'flex items-center justify-between gap-4'} rounded-lg px-2 py-1 text-sm ${field === f[0] || field === f[1] ? 'w-hint' : ''}`}>{['pic', 'math'].includes(f[2]) ? null : name(f[1], w)}{control(f)}</label>)}</div>
      {more}
      {note && <p className="px-2 text-xs text-ink-mute">{note}</p>}
    </Dialog>
  );
}
// Saralash oynasi uchun ustunlar: nomi va undagi qiymatlarning turi
function columns(editor) {
  const a = sortArea(editor.state);
  if (!a) return { names: [], guess: () => 'text', from: 0 };
  return { names: a.grid[a.from], from: a.from, guess: i => guess(a.grid.slice(a.from + (a.from ? 0 : 1), a.to).map(r => r[i] ?? '')) };
}
// Ustoz va o'quvchi ko'radigan boshlang'ich qiymatlar
function initial(id, editor, more) {
  const { attrs } = editor.state.doc, sec = sectionsOf(editor.state.doc)[sectionAt(editor.state).index], pic = editor.state.selection.node?.type.name === 'picture' ? editor.state.selection.node.attrs : {};
  switch (id) {
    case 'paraDialog': return current(editor).para;
    case 'margins': return sec.margins;
    case 'pnFormat': return { fmt: sec.fmt || 'arabic', start: sec.start };
    case 'xref': return { kind: 'num', show: 'num', item: '' };
    case 'tof': return { label: 'Rasm' };
    case 'equation': return { src: editor.state.selection.node?.type.name === 'formula' ? editor.state.selection.node.attrs.src : '' };
    case 'styleEdit': return styleSheet(attrs)[more];
    case 'toc': return { levels: 3 };
    case 'tabs': return { pos: '', align: 'left', leader: 'none' };
    case 'picture': return { src: 'diagramma' };
    case 'picWidth': return pic;
    case 'alt': return { text: pic.alt };
    case 'caption': return { label: editor.isActive('table') ? 'Jadval' : 'Rasm' };
    case 'colWidth': return { width: touchedCells(editor.state)[0]?.[1].attrs.cw ?? '' };
    case 'link': return { url: editor.getAttributes('link').href?.replace(/^mailto:/, '') };
    case 'print': return { copies: 1 };
    case 'lang': return { lang: attrs.lang };
    case 'sort': { const c = columns(editor); return { by: 0, type: c.guess(0), dir: 'asc', head: c.from ? 'no' : 'yes' }; }
    case 'calc': { let old = null; calcAt(editor.state)?.cell.descendants(n => { if (n.type.name === 'calc') old = n.attrs; }); return old ?? { expr: proposed(editor.state), fmt: '' }; }
    case 'mailList': return { list: mailOf(attrs).list ?? Object.keys(LISTS)[0] };
    case 'mailDone': return { range: 'all' };
    case 'protect': return { kind: 'read' };
    case 'pdf': return { name: more, pdfA: false };
    default: return {};
  }
}

// Uslublar varaqda: hujjatdagi qiymatlar CSS qoidalariga aylanadi
const pageCss = sheet => Object.entries(sheet).map(([id, s]) => `.w-page .ProseMirror p${id === 'normal' ? '' : `[data-style="${id}"]`}{font-family:"${s.font}",Carlito,Arial,sans-serif;font-size:${s.size}pt;font-weight:${s.bold ? 700 : 400};font-style:${s.italic ? 'italic' : 'normal'};color:${s.color || '#000'};text-align:${s.align};line-height:${(s.line * 1.18).toFixed(3)};margin:${s.before}pt 0 ${s.after}pt}`).join('\n') + `\n.w-notes{font-family:"${sheet.normal.font}",Carlito,Arial,sans-serif}`;

// hint — yoritiladigan tugma (id) yoki null, field — oynadagi yoritiladigan maydon
// aim — yoritiladigan tugmaning kerakli qiymati (masalan, qaysi uslub)
export default function WordEditor({ editor, w, hint: want, aim, field, fileName, onSave, onPrint, onPdf, onMerge, t, busy, onStop }) {
  const [tab, setTab] = useState('home');
  const [dialog, setDialog] = useState(null);      // { id, more }
  const [band, setBand] = useState(null);          // ochiq kolontitul: 'header' | 'footer'
  const [context, setContext] = useState(null);    // o'ng tugma bosilgan uslub
  const bandRef = useRef(null);
  const [file, setFile] = useState(null);   // null — yopiq, matn — «Saqlash» oynasidagi fayl nomi
  const [saving, setSaving] = useState(null);
  const [kind, setKind] = useState('docx');
  const [people, setPeople] = useState(false);     // qabul qiluvchilar oynasi
  const [sheets, setSheets] = useState(null);      // birlashtirilgan xatlar: { json, range }
  const [zoom, setZoom] = useState(1);
  const [speller, setSpeller] = useState(false);
  const [draft, setDraft] = useState(null);        // yozilayotgan izoh turgan matn
  const [stats, setStats] = useState(false);
  useEffect(() => { setDraft(null); setStats(false); setPeople(false); setSheets(null); if (!busy) setSpeller(false); }, [busy]);
  const area = useRef(null);
  const st = useEditorState({
    editor,
    selector: ({ editor: e }) => ({ ...current(e), table: e.isActive('table'), pic: e.state.selection.node?.type.name === 'picture', sec: sectionAt(e.state).index, secs: sectionsOf(e.state.doc), pages: pagesOf(e.state.doc), on: TABS.flatMap(x => x.groups.flatMap(g => g.rows.flat())).filter(id => isToggle(id) && isActive(e, id)).join(), doc: e.state.doc.attrs, talk: threads(e.state.doc).length > 0, undo: e.can().undo(), redo: e.can().redo() }),
    equalityFn: (a, b) => JSON.stringify(a) === JSON.stringify(b),
  });
  const opened = { table: st.table, pic: st.pic, hf: !!band };
  const tabs = TABS.filter(x => !x.when || opened[x.when]);
  useEffect(() => { if (!tabs.some(x => x.id === tab)) setTab('home'); }, [tab, st.table, st.pic, band]);
  // Bo'limlar bir nechta bo'lsa, kolontitul kursor turgan sahifada ochiladi
  const [spot, setSpot] = useState(null);
  const place0 = (side, i) => {
    if (side === 'header' ? i === 0 : i === st.pages.length - 1) return null;
    const page = area.current.querySelector('.w-page'), r = page.getBoundingClientRect(), k = r.width / page.offsetWidth || 1, br = page.querySelectorAll('.w-break')[side === 'header' ? i - 1 : i], b = br?.querySelector(side === 'header' ? '.w-br-head' : '.w-br-foot').getBoundingClientRect();
    return b ? { top: `${(b.top - r.top) / k + (side === 'header' ? 30 : b.height / k - 56)}px`, bottom: 'auto' } : null;
  };
  const openBand = side => { setSpot(st.secs.length > 1 ? place0(side, pageAt(editor.state)) : null); setBand(side); setTab('hfTab'); setTimeout(() => bandRef.current?.focus(), 30); };
  const closeBand = () => { setBand(null); setTab('home'); };
  useEffect(() => { setBand(null); setContext(null); }, [busy]);
  useEffect(() => {
    if (!context) return undefined;
    const away = e => { if (e.type === 'keydown' ? e.key === 'Escape' : !e.target.closest?.('.w-menu')) setContext(null); };
    document.addEventListener('pointerdown', away); document.addEventListener('keydown', away);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', away); };
  }, [context]);

  const sheet = styleSheet(st.doc);
  const box = frame(st.secs), pageCm = [box.width, sizeOf(st.secs[0])[1]];
  // Tor oynada varaq kichrayadi, xuddi Word'dagi masshtab kabi
  useLayoutEffect(() => {
    const fit = () => setZoom(Math.min(1, (area.current.clientWidth - 32) / (pageCm[0] * 37.8)));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(area.current);
    return () => ro.disconnect();
  }, [pageCm[0]]);

  const [note, setNote] = useState(null);          // ko'rinmaydigan amal natijasi: almashtirish, chop etish
  useEffect(() => { const off = () => setNote(null); editor.on('selectionUpdate', off); return () => editor.off('selectionUpdate', off); }, [editor]);
  const exec = (id, v) => { const was = editor.state.doc; const bare = TEXT_ONLY.includes(id) && editor.state.selection.empty; const done = run(editor, id, v); if (bare) setNote('nothing'); if (id === 'replace') setNote(done === false ? 'replaceNone' : 'replaceDone'); if (done === false && NOTES[id]) setNote(NOTES[id]); if (was.attrs.protect && id !== 'view' && editor.state.doc.eq(was) && !['copy', 'marks', 'nextChange', 'prevChange'].includes(id)) setNote('guarded'); requestAnimationFrame(() => {
    if (editor.isDestroyed) return;
    // Yangi snoskada kursor varaq tagidagi maydonga o'tadi
    const empty = id === 'note' && [...area.current.querySelectorAll('textarea[data-note]')].find(x => !x.value);
    if (empty) { empty.focus({ preventScroll: true }); empty.scrollIntoView({ block: 'nearest' }); } else editor.commands.focus(null, { scrollIntoView: false });
  }); };
  const openForm = (id, more) => setDialog({ n: ++formNo, id, more });
  const openSave = () => { setSaving(null); setKind('docx'); setFile(fileName); };
  const startComment = () => { const s = editor.state.selection, r = s.empty ? wordAt(editor.state) : s; if (!r) { setNote('commentNone'); return; } setDraft(editor.state.doc.textBetween(r.from, r.to, ' ')); };
  const keys = e => { if (busy) return;
    // Himoyalangan hujjatga yozib bo'lmaydi: sababi aytiladi
    const kind = editor.state.doc.attrs.protect?.kind;
    if (kind && kind !== 'track' && e.target.closest('.ProseMirror') && !e.ctrlKey && !e.metaKey && (e.key.length === 1 || ['Enter', 'Backspace', 'Delete'].includes(e.key))) setNote('guarded');
    if (e.key === 'Escape' && pocket(editor).painter) exec('painter'); if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 's') { e.preventDefault(); openSave(); } };
  // Word'dagi tugmalar muharrirning o'z tugmalaridan oldin ishlaydi (Ctrl + Shift + 8 unda ro'yxat ochadi)
  const early = e => {
    if (busy || !e.target.closest('.ProseMirror') || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'F7') { e.preventDefault(); setTab('review'); setSpeller(true); return; }
    if (e.key === 'F9') { e.preventDefault(); exec('fields'); return; }
    if (e.altKey && e.code === 'Equal') { e.preventDefault(); e.stopPropagation(); openForm('equation'); return; }
    if (!(e.ctrlKey || e.metaKey)) return;
    if (e.shiftKey && e.code === 'KeyG') { e.preventDefault(); setStats(true); return; }
    if (e.altKey && e.code === 'KeyM') { e.preventDefault(); e.stopPropagation(); startComment(); return; }
    const id = e.shiftKey && e.code === 'KeyE' ? 'track' : e.shiftKey && e.code === 'Digit8' ? 'marks' : e.altKey && e.code === 'KeyF' ? 'note' : e.code === 'Equal' && !e.altKey ? (e.shiftKey ? 'sup' : 'sub') : e.shiftKey && e.code === 'Space' ? 'nbsp' : e.altKey && e.code === 'KeyC' ? 'fmtCopy' : e.altKey && e.code === 'KeyV' ? 'fmtPaste' : null;
    if (id) { e.preventDefault(); e.stopPropagation(); if (id === 'nbsp') exec('symbol', '\u00a0'); else exec(id); }
  };
  // «Формат по образцу» yoqilgan: matn belgilab bo'lingach format o'sha joyga qo'yiladi
  const paint = () => { if (!busy && pocket(editor).painter) setTimeout(() => { if (!editor.isDestroyed && !editor.state.selection.empty) exec('paint'); }, 0); };
  const save = async e => {
    e.preventDefault();
    setSaving('busy');
    try { await onSave(file, kind); setSaving(null); setFile(null); } catch { setSaving('error'); }
  };

  // Kolontitul yopiq bo'lsa, avval uni ochadigan tugma yoritiladi
  const hint = ['titlePg', 'closeHF', 'linkPrev'].includes(want) && !band ? (aim === 'footer' ? 'footer' : 'header') : want === 'pnFormat' ? (dialog ? null : 'pageNum') : want;
  const wantTab = hint && tabOf(hint);
  const tabHint = id => (wantTab === id && tab !== id ? 'w-hint' : '');
  const onPara = ['paraDialog', 'tabs'].includes(hint) && !dialog;
  // Maydon yoki ro'yxat ustida o'ng tugma: «Обновить поле»
  const [fieldMenu, setFieldMenu] = useState(null);
  const onField = e => {
    const el = e.target.closest('.w-field, .w-toc');
    if (!el || busy) return;
    e.preventDefault();
    const at = editor.view.posAtDOM(el, 0), pos = [at, at - 1].find(x => x >= 0 && ['xref', 'toc', 'calc'].includes(editor.state.doc.nodeAt(x)?.type.name));
    if (pos == null) return;
    editor.commands.setNodeSelection(pos);
    const r = area.current.parentElement.getBoundingClientRect();
    setFieldMenu({ left: e.clientX - r.left, top: e.clientY - r.top });
  };
  useEffect(() => {
    if (!fieldMenu) return undefined;
    const away = e => { if (e.type === 'keydown' ? e.key === 'Escape' : !e.target.closest?.('.w-menu')) setFieldMenu(null); };
    document.addEventListener('pointerdown', away); document.addEventListener('keydown', away);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', away); };
  }, [fieldMenu]);
  const FORM_BUTTONS = ['picture', 'picWidth', 'alt', 'caption', 'colWidth', 'link', 'replace', 'tof', 'xref', 'equation', 'lang', 'protect', 'sort', 'calc'];
  const press = id => { if (id === 'mailEdit') setPeople(true); else if (id === 'spell') setSpeller(true); else if (id === 'stats') setStats(true); else if (id === 'comment') startComment(); else if (id === 'closeHF') closeBand(); else if (id === 'linkPrev') { exec(id, band); setTimeout(() => bandRef.current?.focus(), 40); } else if (FORM_BUTTONS.includes(id)) openForm(id); else exec(id); };

  const mail = mailOf(st.doc), MAIL = ['mailEdit', 'mailShow'];
  const btn = (id, big, text) => <button key={id} type="button" data-cmd={id} title={tip(id, w, KEYS[id])} aria-label={name(id, w)} disabled={(id === 'linkPrev' && !st.sec) || (MAIL.includes(id) && !mail.list) || (['mailPrev', 'mailNext'].includes(id) && mail.show == null)} aria-pressed={id === 'linkPrev' ? st.sec > 0 && band != null && st.secs[st.sec].from[band] !== st.sec : isToggle(id) ? st.on.split(',').includes(id) : undefined} className={`w-btn disabled:opacity-40 ${big ? 'w-big' : ''} ${text ? 'px-2 text-xs' : ''} ${hint === id ? 'w-hint' : ''}`} onMouseDown={e => e.preventDefault()} onClick={() => press(id)} onDoubleClick={id === 'painter' ? () => run(editor, 'painter', true) : undefined}>
    {text ? name(id, w) : big ? <><Glyph id={id} big />{['mailPrev', 'mailNext'].includes(id) ? id === 'mailNext' && mail.show != null && <span>{mail.show + 1}/{letters(mail).length}</span> : <span>{name(id, w)}</span>}</> : id === 'strike' ? <s>abc</s> : sign(id, w) ? <span className={{ bold: 'font-bold', italic: 'font-serif italic', underline: 'underline' }[id] || 'text-[13px]'}>{sign(id, w)}</span> : <Glyph id={id} />}
  </button>;
  const control = (id, big, text) => {
    const menu = (face, body) => <Menu key={id} id={id} w={w} hint={hint} big={big} face={face}>{body}</Menu>;
    const pick = (v, close) => () => { exec(id, v); close(); };
    const list = (values, glyph) => menu(glyph, close => values.map(v => <Item key={v} data-val={v} onClick={pick(v, close)}><span className={hint === id && aim === v ? 'w-hint rounded px-1' : ''}>{choice(id, v, w)}</span></Item>));
    switch (id) {
      case 'paste': return list(['keep', 'text'], <Glyph id="paste" />);
      case 'breaks': return menu(<Glyph id="breaks" big />, close => [['hBreakP', 'page'], ['hBreakS', 'next']].map(([h, v]) => <div key={v}><div className="px-2.5 pt-1 text-[11px] font-semibold text-ink-mute">{name(h, w)}</div><Item data-val={v} onClick={pick(v, close)}><span className={hint === id && aim === v ? 'w-hint rounded px-1' : ''}>{choice(id, v, w)}</span></Item></div>));
      case 'view': return menu(<Glyph id="view" big />, close => ['all', 'none', 'orig'].map(v => <Item key={v} data-val={v} onClick={pick(v, close)}><span className={hint === id && aim === v ? 'w-hint rounded px-1' : ''}>{choice(id, v, w)}{st.doc.view === v && ' ✓'}</span></Item>));
      case 'accept': case 'reject': return menu(<Glyph id={id} big />, close => ['next', 'all', 'stop'].map(v => <Item key={v} data-val={v} onClick={pick(v, close)}><span className={hint === id && aim === v ? 'w-hint rounded px-1' : ''}>{choice(id, v, w)}</span></Item>));
      case 'delComment': return menu(<Glyph id="delComment" big />, close => ['one', 'all'].map(v => <Item key={v} data-val={v} onClick={pick(v, close)}><span className={hint === id && aim === v ? 'w-hint rounded px-1' : ''}>{choice(id, v, w)}</span></Item>));
      case 'mailStart': return list(['letters', 'normal'], <Glyph id={id} big />);
      case 'mailList': return menu(<Glyph id={id} big />, close => <Item data-val="old" onClick={() => { close(); openForm(id); }}><span className={hint === id ? 'w-hint rounded px-1' : ''}>{name('mailOld', w)}</span></Item>);
      case 'mailField': return menu(<Glyph id={id} big />, close => (mail.list ? LISTS[mail.list].cols.map(v => <Item key={v} data-val={v} onClick={pick(v, close)}><span className={hint === id && aim === v ? 'w-hint rounded px-1' : ''}>{v}</span></Item>) : <p className="w-48 p-2 text-xs">{t('word.mail.noList')}</p>));
      case 'mailDone': return menu(<Glyph id={id} big />, close => (mail.list ? <Item data-val="docs" onClick={() => { close(); openForm(id); }}><span className={hint === id ? 'w-hint rounded px-1' : ''}>{name('mailDocs', w)}</span></Item> : <p className="w-48 p-2 text-xs">{t('word.mail.noList')}</p>));
      case 'protect': return btn(st.doc.protect ? 'unprotect' : id, big, text);
      case 'symbol': return menu(<Glyph id="symbol" big />, close => <div className="w-56 p-1"><div className="grid grid-cols-5 gap-1">{SYMBOLS.slice(0, -1).map(c => <button key={c} type="button" data-val={c} aria-label={c} className={`h-9 rounded border border-slate-200 text-base hover:bg-slate-100 ${hint === id && aim === c ? 'w-hint' : ''}`} onMouseDown={e => e.preventDefault()} onClick={pick(c, close)}>{c}</button>)}</div><Item data-val={'\u00a0'} onClick={pick('\u00a0', close)}><span className={hint === id && aim === '\u00a0' ? 'w-hint rounded px-1' : ''}>{name('nbsp', w)}</span></Item></div>);
      case 'multi': return list(['legal'], <Glyph id="multi" />);
      case 'font': return <select key={id} data-cmd={id} className={`w-select w-[7.75rem] ${hint === id ? 'w-hint' : ''}`} title={name(id, w)} aria-label={name(id, w)} value={st.font} onChange={e => exec(id, e.target.value)}>{(FONTS.includes(st.font) ? FONTS : [st.font, ...FONTS]).map(f => <option key={f}>{f}</option>)}</select>;
      case 'size': return <select key={id} data-cmd={id} className={`w-select w-14 ${hint === id ? 'w-hint' : ''}`} title={name(id, w)} aria-label={name(id, w)} value={st.size} onChange={e => exec(id, Number(e.target.value))}>{(SIZES.includes(st.size) ? SIZES : [st.size, ...SIZES]).map(n => <option key={n}>{n}</option>)}</select>;
      case 'color': return menu(<span className="border-b-[3px] border-red-600 px-0.5 text-[13px] font-semibold leading-4">A</span>, close => <div className="p-2"><Item onClick={pick(null, close)}>{name('autoColor', w)}</Item><div className="mt-1 grid grid-cols-4 gap-1.5">{COLORS.map(c => <button key={c} type="button" data-val={c} aria-label={colorName(c, w)} title={colorName(c, w)} className="h-6 w-6 rounded border border-slate-300" style={{ background: c }} onMouseDown={e => e.preventDefault()} onClick={pick(c, close)} />)}</div></div>);
      case 'mark': return menu(<span className="border-b-[3px] border-yellow-400 px-0.5 text-[13px] leading-4">ab</span>, close => <div className="p-2"><div className="flex gap-1.5">{Object.keys(MARKS).map(c => <button key={c} type="button" data-val={c} aria-label={c} className="h-6 w-6 rounded border border-slate-300" style={{ background: c }} onMouseDown={e => e.preventDefault()} onClick={pick(c, close)} />)}</div><Item onClick={pick(null, close)}>{name('noColor', w)}</Item></div>);
      case 'line': return menu(<Glyph id="line" />, close => LINES.map(n => <Item key={n} data-val={n} onClick={pick(n, close)}>{w === 'ru' ? show(n) : n}{st.para.line === n && ' ✓'}</Item>));
      case 'table': return menu(<Glyph id="table" big />, close => <TableGrid w={w} pick={v => { exec(id, v); close(); }} />);
      case 'margins': return menu(<Glyph id="margins" big />, close => <><Item onClick={pick(MARGINS, close)}>{name('normal', w)}</Item><Item onClick={pick({ top: 1.27, bottom: 1.27, left: 1.27, right: 1.27 }, close)}>{name('narrow', w)}</Item><Item data-val="custom" onClick={() => { close(); openForm('margins'); }}><span className={hint === id ? 'w-hint rounded px-1' : ''}>{name('customMargins', w)}</span></Item></>);
      case 'orientation': return menu(<Glyph id="orientation" big />, close => ['portrait', 'landscape'].map(v => <Item key={v} data-val={v} onClick={pick(v, close)}>{name(v, w)}</Item>));
      case 'del': return menu(<span className="px-1 text-xs">{name('del', w)}</span>, close => ['delRow', 'delCol', 'delTable'].map(v => <Item key={v} data-val={v} onClick={pick(v, close)}>{name(v, w)}</Item>));
      case 'style': return (
        <div key={id} className="grid grid-cols-3 gap-1" role="group" aria-label={name('gStyles', w)}>
          {STYLE_IDS.map(x => {
            const css = sheet[x], hot = hint === 'style' || hint === 'styleEdit' ? aim === x && context !== x : false;
            return (
              <span key={x} className="relative">
                <button type="button" data-cmd="style" data-val={x} aria-pressed={st.styleId === x} title={name(`s_${x}`, w)} className={`h-7 w-[4.75rem] truncate rounded border px-1 text-left text-[11px] ${st.styleId === x ? 'border-brand-500 bg-brand-50' : 'border-slate-200 hover:bg-slate-100'} ${hot ? 'w-hint' : ''}`} style={{ fontFamily: `"${css.font}", Carlito, Arial, sans-serif`, fontWeight: css.bold ? 700 : 400, fontStyle: css.italic ? 'italic' : 'normal' }} onMouseDown={e => e.preventDefault()} onClick={() => exec('style', x)} onContextMenu={e => { e.preventDefault(); setContext(x); }}>{name(`s_${x}`, w)}</button>
                {context === x && <div ref={fit} className="w-menu"><Item data-val="modify" onClick={() => { setContext(null); openForm('styleEdit', x); }}><span className={hint === 'styleEdit' ? 'w-hint rounded px-1' : ''}>{name('styleEdit', w)}</span></Item></div>}
              </span>
            );
          })}
        </div>
      );
      case 'header': case 'footer': return menu(<Glyph id={id} big />, close => <><Item data-val="blank" onClick={() => { close(); openBand(id); }}>{name('hfBlank', w)}</Item><Item data-val="edit" onClick={() => { close(); openBand(id); }}>{name(id === 'header' ? 'editHeader' : 'editFooter', w)}</Item></>);
      case 'pageNum': return menu(<Glyph id="pageNum" big />, close => ['bc', 'br', 'tc', 'tr', 'none'].map(v => <Item key={v} data-val={v} onClick={pick(v, close)}><span className={hint === id && aim === v ? 'w-hint rounded px-1' : ''}>{choice(id, v, w)}</span></Item>).concat(<Item key="format" data-val="format" onClick={() => { close(); openForm('pnFormat'); }}><span className={want === 'pnFormat' ? 'w-hint rounded px-1' : ''}>{name('pnFormat', w)}</span></Item>));
      case 'borders': return menu(<Glyph id="borders" big />, close => ['all', 'none'].map(v => <Item key={v} data-val={v} onClick={pick(v, close)}>{choice(id, v, w)}</Item>));
      case 'fill': return menu(<Glyph id="fill" big />, close => <div className="p-2"><div className="flex gap-1.5">{FILLS.map(c => <button key={c} type="button" data-val={c} aria-label={c} className="h-6 w-6 rounded border border-slate-300" style={{ background: c }} onMouseDown={e => e.preventDefault()} onClick={pick(c, close)} />)}</div><Item onClick={pick(null, close)}>{name('noColor', w)}</Item></div>);
      case 'toc': return menu(<Glyph id="toc" big />, close => <Item data-val="custom" onClick={() => { close(); openForm('toc'); }}><span className={hint === id ? 'w-hint rounded px-1' : ''}>{name('customToc', w)}</span></Item>);
      default: return btn(id, big, text);
    }
  };
  const open = tabs.find(x => x.id === tab) || TABS[0];

  return (
    <div data-word className={`relative flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-white shadow-card ${busy ? 'border-brand-500 ring-2 ring-brand-200' : 'border-slate-200'}`} onKeyDown={keys} onKeyDownCapture={early}>
      {busy && <div className="absolute inset-0 z-40"><button type="button" className="btn-secondary absolute right-2 top-1.5 px-3 py-1 text-xs" onClick={onStop}>{t('word.stop')}</button></div>}
      <div className="flex items-center gap-1 border-b border-slate-200 bg-slate-50 px-2 pt-1.5">
        {['undo', 'redo'].map(id => <button key={id} type="button" className="w-btn disabled:opacity-40" title={tip(id, w, KEYS[id])} aria-label={name(id, w)} disabled={!st[id]} onMouseDown={e => e.preventDefault()} onClick={() => exec(id)}><Glyph id={id} /></button>)}
        <div className="ml-2 flex" role="group">
          <Menu id="file" w={w} hint={wantTab === 'file' && file == null && !dialog ? 'file' : null} face={name('file', w)} cls="w-tab">{close => <><Item data-cmd="saveAs" onClick={() => { close(); openSave(); }}><span className={hint === 'saveAs' ? 'w-hint rounded px-1' : ''}>{name('saveAs', w)}</span></Item><Item data-cmd="print" onClick={() => { close(); openForm('print'); }}><span className={hint === 'print' ? 'w-hint rounded px-1' : ''}>{name('print', w)}</span></Item><div className="px-2.5 pt-1.5 text-[11px] font-semibold text-ink-mute">{name('hInfo', w)}</div><Item data-cmd="encrypt" onClick={() => { close(); openForm('encrypt'); }}><span className={hint === 'encrypt' ? 'w-hint rounded px-1' : ''}>{name('encrypt', w)}</span></Item><div className="px-2.5 pt-1.5 text-[11px] font-semibold text-ink-mute">{name('hExport', w)}</div><Item data-cmd="pdf" onClick={() => { close(); openForm('pdf', fileName); }}><span className={hint === 'pdf' ? 'w-hint rounded px-1' : ''}>{name('pdf', w)}</span></Item></>}</Menu>
          {tabs.map(x => <button key={x.id} type="button" data-cmd={x.id} aria-pressed={open.id === x.id} className={`w-tab ${open.id === x.id ? 'w-tab-on' : ''} ${tabHint(x.id)}`} onMouseDown={e => e.preventDefault()} onClick={() => setTab(x.id)}>{name(x.id, w)}</button>)}
        </div>
      </div>
      <div className="flex min-h-[5.75rem] flex-wrap items-stretch gap-x-0.5 border-b border-slate-200 px-2 py-1.5">
        {open.groups.map(g => (
          <div key={g.id} className="flex flex-col justify-between border-r border-slate-200 pr-1 last:border-0">
            <div className="flex flex-1 flex-col justify-center gap-1">{g.rows.map(r => <div key={r[0]} className="flex items-center gap-0.5">{r.map(id => control(id, g.big, g.text))}</div>)}</div>
            <div className={`${open.id === 'mail' ? 'w-0 min-w-full' : ''} flex items-center justify-center gap-1 text-[11px] text-ink-mute`}><span className="truncate" title={name(g.id, w)}>{name(g.id, w)}</span>
              {g.dialog && <button type="button" data-cmd={g.dialog} className={`rounded px-1 hover:bg-slate-200 ${onPara ? 'w-hint' : ''}`} title={name(g.dialog, w)} aria-label={name(g.dialog, w)} onMouseDown={e => e.preventDefault()} onClick={() => openForm('paraDialog')}>↘</button>}
            </div>
          </div>
        ))}
      </div>

      <div className="flex min-h-0">
      <div ref={area} className={`w-area min-w-0 flex-1 ${st.on.split(',').includes('painter') ? 'w-paint' : ''}`} onMouseUp={paint}>
        <style>{pageCss(sheet)}</style>
        <div className={`w-page yorug ${band ? 'w-band-on' : ''}`} onContextMenu={onField} style={{ zoom, width: `${box.width}cm`, minHeight: `${pageCm[1]}cm`, padding: `${st.secs[0].margins.top}cm ${box.right}cm ${st.secs.at(-1).margins.bottom}cm ${box.left}cm`, '--mt': `${st.secs[0].margins.top}cm`, '--mb': `${st.secs.at(-1).margins.bottom}cm`, '--ml': `${box.left}cm`, '--mr': `${box.right}cm` }}>
          {['header', 'footer'].map(side => {
            // Birinchi sahifaning kolontituli alohida bo'lsa, u bo'sh turadi
            const page = side === 'header' ? st.pages[0] : st.pages.at(-1), { text, num } = bandOf(page, st.secs, side), pad = box.pads[page.sec], here = band === side && !spot;
            const input = <input ref={bandRef} data-band className="w-band-in" aria-label={name(side, w)} value={st.secs[st.sec][side]} maxLength={120} onChange={e => run(editor, side, e.target.value)} onKeyDown={e => { if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); closeBand(); } }} />;
            const tag = band === side && st.secs.length > 1 && <span className="w-band-tag">{name(side, w)} — {name('section', w)} {st.sec + 1}{st.sec > 0 && st.secs[st.sec].from[side] !== st.sec && ` — ${name('linkPrev', w)}`}</span>;
            const own = st.secs[st.sec].pageNum, at = own?.[0] === (side === 'header' ? 't' : 'b') && own[1];
            return (
              <Fragment key={side}>
                <div className={`w-band w-${side}`} style={{ left: `${pad.left}cm`, right: `${pad.right}cm` }} onDoubleClick={() => openBand(side)}>
                  {here ? <>{tag}{input}</> : <span>{text}</span>}
                  {num && <b data-at={num}>{page.label}</b>}
                </div>
                {band === side && spot && <div className="w-band w-band-spot" style={{ ...spot, left: `${box.pads[st.sec].left}cm`, right: `${box.pads[st.sec].right}cm` }}>{tag}{input}{at && <b data-at={at}>{st.pages[pageAt(editor.state)].label}</b>}</div>}
              </Fragment>
            );
          })}
          <EditorContent editor={editor} />
        </div>
      </div>
      {(speller || draft != null || st.talk) && (
        <aside data-review className="w-64 shrink-0 overflow-y-auto border-l border-slate-200 bg-slate-50" style={{ height: 'min(70vh, 46rem)' }}>
          {speller && <Speller editor={editor} w={w} t={t} exec={exec} aim={hint === 'spell' ? aim : null} onClose={() => setSpeller(false)} />}
          <Threads editor={editor} w={w} t={t} exec={exec} hint={hint} aim={aim}>{draft != null && <Draft w={w} t={t} quote={draft} hint={hint === 'comment'} onPost={v => { exec('comment', v); setDraft(null); }} onClose={() => setDraft(null)} />}</Threads>
        </aside>
      )}
      </div>
      <StatusBar editor={editor} w={w} t={t} onStats={() => setStats(true)} />
      <p role="status" className={note ? 'border-t border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-ink-soft' : 'sr-only'}>{note && t(`word.${note}`)}</p>

      {fieldMenu && <div ref={fit} className="w-menu" style={fieldMenu}><Item data-cmd="fields" onClick={() => { setFieldMenu(null); exec('fields'); }}>{name('fields', w)}</Item></div>}

      {dialog && <Form items={kind => targets(editor.state.doc).filter(x => x.kind === kind).map(x => (x.num ? `${x.num}. ${x.text}` : x.text))} key={dialog.n} id={dialog.id} w={w} field={field} init={initial(dialog.id, editor, dialog.more)} note={{ print: t('word.printNote'), equation: t('word.eqNote'), pnFormat: t('word.pnNote'), lang: t('word.langHow'), protect: t('word.protectNote'), encrypt: t('word.encryptNote'), pdf: t('word.pdfNote'), sort: t('word.sortNote'), calc: t('word.calcNote'), mailList: t('word.mail.listNote') }[dialog.id]} cols={dialog.id === 'sort' ? columns(editor) : null} about={dialog.id === 'styleEdit' ? name(`s_${dialog.more}`, w) : null} more={dialog.id === 'paraDialog' ? <button type="button" data-cmd="tabs" className={`btn-secondary px-3 py-1 text-sm ${hint === 'tabs' ? 'w-hint' : ''}`} onClick={() => openForm('tabs')}>{name('tabs', w)}</button> : null} onClose={() => setDialog(d => (d === dialog ? null : d))}
        onOk={v => (dialog.id === 'mailDone' ? (onMerge({ ...v, n: v.range === 'cur' ? 1 : letters(mail).length }), busy || setSheets({ json: editor.getJSON(), range: v.range })) : dialog.id === 'print' ? (onPrint(v), setNote('printDone')) : dialog.id === 'pdf' ? (onPdf(v), setNote('pdfDone')) : exec(dialog.id, dialog.more ? { id: dialog.more, ...v } : v))} />}
      {people && <Recipients editor={editor} w={w} t={t} hint={hint === 'mailEdit'} onOk={v => exec('mailEdit', v)} onClose={() => setPeople(false)} />}
      {sheets && <Letters {...sheets} w={w} t={t} onSave={() => saveFile(mergeAll(sheets.json, sheets.range), t('word.mail.file'))} onClose={() => setSheets(null)} />}
      {stats && <Stats editor={editor} w={w} pages={st.pages.length} onClose={() => setStats(false)} />}
      {file != null && (
        <SaveDialog title={name('saveAs', w)} onClose={() => setFile(null)}>
          {close => (
            <form onSubmit={save}>
              <div className="border-b border-slate-200 px-4 py-2.5 text-sm font-semibold">{name('saveAs', w)}</div>
              <div className="space-y-2 p-4 text-sm">
                <label className="block">{name('fileName', w)}<span className="mt-1 flex items-center gap-2"><input className="input" value={file} maxLength={80} required onChange={e => setFile(e.target.value)} onFocus={e => e.target.select()} />.{kind}</span></label>
                <label className="block">{name('fileType', w)}<select data-field="type" className="input mt-1" value={kind} onChange={e => setKind(e.target.value)}>{['docx', 'dotx'].map(k => <option key={k} value={k}>{name(`ft_${k}`, w)}</option>)}</select></label>
                <p className="text-xs text-ink-mute">{t('word.saveNote')}</p>
                {saving === 'error' && <p className="text-xs text-red-600" role="alert">{t('word.saveError')}</p>}
              </div>
              <div className="flex justify-end gap-2 border-t border-slate-200 p-3">
                <button type="submit" className={`btn-primary px-5 py-1.5 ${wantTab === 'file' ? 'w-hint' : ''}`} disabled={saving === 'busy'}>{name('save', w)}</button>
                <button type="button" className="btn-secondary px-4 py-1.5" onClick={close}>{name('cancel', w)}</button>
              </div>
            </form>
          )}
        </SaveDialog>
      )}
    </div>
  );
}

function SaveDialog({ title, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => { ref.current.showModal(); }, []);
  return <dialog ref={ref} className="w-dialog" aria-label={title} onClose={onClose}>{children(() => ref.current.close())}</dialog>;
}
