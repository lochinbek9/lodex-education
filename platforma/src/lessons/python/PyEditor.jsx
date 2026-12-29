import { useEffect, useImperativeHandle, useMemo, useRef } from 'react';
import { highlightPython } from './highlight.js';

// Python muharriri: shaffof textarea ostida bo'yalgan nusxa turadi, ikkalasi birga suriladi.
// Tab — 4 bo'sh joy, Enter — oldingi satr surilishini davom ettiradi, Ctrl/Cmd+Enter — ishga tushirish.
// paintCode, opens va tab boshqa til (Arduino C++) uchun almashtiriladi.
// activeLine — hozir bajarilayotgan satr, api.addLine(matn) — kursor turgan satrdan keyin yangi satr qo'shadi.
// className balandlikni beradi; berilmasa, muharrir kod uzunligiga moslashadi.
export default function PyEditor({ value, onChange, onRun, label, className = '', paintCode = highlightPython, opens = /:\s*$/, tab = '    ', activeLine, api }) {
  const area = useRef(null);
  const gutter = useRef(null);
  const paint = useRef(null);
  const lines = value.split('\n').length;
  const html = useMemo(() => paintCode(value), [value, paintCode]);

  const insert = text => {
    const el = area.current;
    el.focus();
    // execCommand brauzerning "bekor qilish" (Ctrl+Z) tarixini saqlaydi
    if (!document.execCommand('insertText', false, text)) {
      el.setRangeText(text, el.selectionStart, el.selectionEnd, 'end');
      onChange(el.value);
    }
  };
  useImperativeHandle(api, () => ({
    addLine: text => {
      const el = area.current, end = value.indexOf('\n', el.selectionEnd), at = end < 0 ? value.length : end;
      const start = value.lastIndexOf('\n', at - 1) + 1, line = value.slice(start, at);
      el.focus({ preventScroll: true });
      el.setSelectionRange(at, at);
      // «:» dan keyin ichkariga, else/elif esa bir pog'ona tashqariga
      let gap = line.match(/^ */)[0].length;
      if (opens.test(line)) gap += tab.length;
      else if (/^(else|elif)\b/.test(text)) gap = Math.max(0, gap - tab.length);
      insert(line.trim() ? `\n${' '.repeat(gap)}${text}` : text);
    },
  }));
  const onKeyDown = e => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); onRun(); return; }
    // Esc muharrirdan chiqaradi: klaviatura bilan ishlaydiganlar Tab tuzog'ida qolmaydi
    if (e.key === 'Escape') { e.currentTarget.blur(); return; }
    if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); insert(tab); return; }
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
      const before = value.slice(0, e.currentTarget.selectionStart);
      const line = before.slice(before.lastIndexOf('\n') + 1);
      const indent = line.match(/^ */)[0] + (opens.test(line) ? tab : '');
      if (indent) { e.preventDefault(); insert(`\n${indent}`); }
    }
  };
  // Bajarilayotgan satr ko'rinmay qolsa, muharrir o'zi suriladi
  useEffect(() => {
    const el = area.current, y = (activeLine - 1) * 24;
    if (activeLine && (y < el.scrollTop || y > el.scrollTop + el.clientHeight - 48)) el.scrollTop = y - el.clientHeight / 3;
  }, [activeLine]);
  const onScroll = e => {
    const { scrollTop, scrollLeft } = e.currentTarget;
    gutter.current.scrollTop = scrollTop;
    paint.current.style.transform = `translate(${-scrollLeft}px, ${-scrollTop}px)`;
  };

  return (
    <div className={`flex bg-slate-900 font-mono text-[13.5px] leading-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-brand-500 ${className}`}
      style={className ? undefined : { height: `${lines * 24 + 40}px` }}>
      <div ref={gutter} aria-hidden="true" className="w-11 shrink-0 select-none overflow-hidden py-3 pr-2 text-right text-slate-500">
        {Array.from({ length: lines }, (_, i) => <div key={i} className={i + 1 === activeLine ? 'bg-amber-400 font-bold text-[#0f172a]' : ''}>{i + 1}</div>)}
        <div className="h-8" />
      </div>
      <div className="relative min-w-0 flex-1 overflow-hidden">
        <pre ref={paint} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 whitespace-pre py-3 pl-2 pr-4 text-slate-100" dangerouslySetInnerHTML={{ __html: html }} />
        <textarea ref={area} value={value} aria-label={label} spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off" wrap="off"
          onChange={e => onChange(e.target.value)} onKeyDown={onKeyDown} onScroll={onScroll}
          className="relative block h-full w-full resize-none overflow-auto whitespace-pre bg-transparent py-3 pl-2 pr-4 text-transparent caret-white outline-none selection:bg-brand-500/40 focus-visible:ring-0 focus-visible:ring-offset-0" />
      </div>
    </div>
  );
}
