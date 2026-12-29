import { useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '../../i18n/index.jsx';
import RunResult from '../python/RunResult.jsx';
import { ALLOW, SANDBOX } from './page.js';
import { pageSource, withHint } from './runner.js';

const LIMIT_MS = 10000;

// Kodni alohida ajratilgan sahifada ishlatadi: natija jonli qoladi, tugmalarini bosib ko'rish mumkin.
// checks berilsa, sahifa ichida tekshiruv o'tadi va natijasi onResult ga keladi.
export default function PageFrame({ code, lang, height, checks = '', onResult, guard = false }) {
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
  return (
    <div className="space-y-3">
      <iframe ref={frame} title={t('jsdocs.page')} srcDoc={placed ? src : undefined} sandbox={SANDBOX} allow={ALLOW}
        className={height ? 'block w-full rounded-xl border border-slate-200 bg-white' : 'absolute h-0 w-0 border-0'} style={height ? { height } : undefined} />
      {(lines.length > 0 || error) && <RunResult res={{ kind: 'result', out: lines.join('\n'), error }} />}
    </div>
  );
}
