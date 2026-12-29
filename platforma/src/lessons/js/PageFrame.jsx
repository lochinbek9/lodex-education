import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '../../i18n/index.jsx';
import RunResult from '../python/RunResult.jsx';
import { ALLOW, SANDBOX } from './page.js';
import { pageSource, withHint } from './runner.js';

const LIMIT_MS = 10000;
const WIDTHS = [['phone', 360], ['tablet', 768], ['desktop', 1100]];

// Oyna enini o'zgartirib ko'rish. Tanlangan en joyga sig'masa, oyna kichraytirib ko'rsatiladi: @media esa haqiqiy enni ko'radi
function Sized({ height, children }) {
  const { t } = useI18n();
  const box = useRef(null);
  const [width, setWidth] = useState(360);
  const [room, setRoom] = useState(0);
  useEffect(() => { const o = new ResizeObserver(([e]) => setRoom(e.contentRect.width)); o.observe(box.current); return () => o.disconnect(); }, []);
  const scale = room ? Math.min(1, room / width) : 1;
  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-2 text-sm text-ink-soft">
        {WIDTHS.map(([k, w]) => <button key={k} type="button" aria-pressed={width === w} onClick={() => setWidth(w)} className={`rounded-lg border px-3 py-1.5 font-medium ${width === w ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-slate-200 bg-white hover:bg-slate-50'}`}>{t(`htmldocs.width.${k}`)}</button>)}
        <label className="flex min-w-48 flex-1 items-center gap-2"><span className="sr-only">{t('htmldocs.width.label')}</span>
          <input type="range" min="320" max="1100" step="10" value={width} onChange={e => setWidth(+e.target.value)} className="w-full accent-brand-600" />
          <output className="w-16 shrink-0 text-right tabular-nums">{width} px</output></label>
      </div>
      <div ref={box} className="overflow-hidden" style={{ height: height * scale }}>
        <div style={{ width, height, transform: scale < 1 ? `scale(${scale})` : undefined, transformOrigin: '0 0' }}>{children}</div>
      </div>
    </div>
  );
}

// Kodni alohida ajratilgan sahifada ishlatadi: natija jonli qoladi, tugmalarini bosib ko'rish mumkin.
// checks berilsa, sahifa ichida tekshiruv o'tadi va natijasi onResult ga keladi.
export default function PageFrame({ code, lang, height, checks = '', onResult, guard = false, sized = false }) {
  const { t } = useI18n();
  const frame = useRef(null);
  const report = useRef(onResult);
  report.current = onResult;
  const [lines, setLines] = useState([]);
  const [error, setError] = useState(null);
  // Avval oyna joylashadi, keyin kod yuklanadi: aks holda skript sahifa o'lchamini 0 deb ko'rishi mumkin
  const [placed, setPlaced] = useState(false);
  useEffect(() => { const id = setTimeout(() => setPlaced(true), 40); return () => clearTimeout(id); }, []);
  const src = useMemo(() => pageSource(code, lang, checks, guard), [code, lang, checks, guard]);
  useEffect(() => {
    let first = null;
    const timer = checks && setTimeout(() => report.current?.({ kind: 'timeout' }), LIMIT_MS);
    const onMessage = e => {
      if (e.source !== frame.current?.contentWindow || !e.data?.lodex) return;
      if (e.data.t === 'log') setLines(l => [...l, e.data.text]);
      if (e.data.t === 'error') { first ||= withHint(e.data.error); setError(first); }
      if (e.data.t === 'checked') { clearTimeout(timer); report.current?.({ kind: 'result', passed: !!e.data.passed && !first, message: e.data.message, error: first, out: '' }); }
    };
    window.addEventListener('message', onMessage);
    return () => { clearTimeout(timer); window.removeEventListener('message', onMessage); };
  }, [checks]);
  // Brauzer ekrandan tashqaridagi yoki mutlaqo shaffof iframe'ni «uxlatadi»: animatsiya va IntersectionObserver to'xtab,
  // to'g'ri yechim ham o'tmay qoladi. Shuning uchun tekshiruv ekran ichida, deyarli shaffof (0.01) oynada o'tadi.
  if (checks) return (
    <>
      <div className="animate-pulse rounded-xl bg-slate-100" style={{ height }} />
      <iframe ref={frame} title={t('jsdocs.page')} srcDoc={placed ? src : undefined} sandbox={SANDBOX} allow={ALLOW}
        className="pointer-events-none fixed left-0 top-0 w-full max-w-2xl border-0 bg-white" style={{ height, opacity: 0.01 }} />
    </>
  );
  const Box = sized ? Sized : Fragment;
  return (
    <div className="space-y-3">
      <Box {...(sized && { height })}><iframe ref={frame} title={t('jsdocs.page')} srcDoc={placed ? src : undefined} sandbox={SANDBOX} allow={ALLOW}
        className={height ? 'block w-full rounded-xl border border-slate-200 bg-white' : 'absolute h-0 w-0 border-0'} style={height ? { height } : undefined} /></Box>
      {(lines.length > 0 || error) && <RunResult res={{ kind: 'result', out: lines.join('\n'), error }} />}
    </div>
  );
}
