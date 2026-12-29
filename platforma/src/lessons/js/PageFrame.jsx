import { useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '../../i18n/index.jsx';
import RunResult from '../python/RunResult.jsx';
import { pageSource, withHint } from './runner.js';

// Kodni alohida ajratilgan sahifada ishlatadi: natija jonli qoladi, tugmalarini bosib ko'rish mumkin.
export default function PageFrame({ code, lang, height }) {
  const { t } = useI18n();
  const frame = useRef(null);
  const [lines, setLines] = useState([]);
  const [error, setError] = useState(null);
  const src = useMemo(() => pageSource(code, lang), [code, lang]);
  useEffect(() => {
    const onMessage = e => {
      if (e.source !== frame.current?.contentWindow || !e.data?.lodex) return;
      if (e.data.t === 'log') setLines(l => [...l, e.data.text]);
      if (e.data.t === 'error') setError(x => x || withHint(e.data.error));
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);
  return (
    <div className="space-y-3">
      <iframe ref={frame} title={t('jsdocs.page')} srcDoc={src} sandbox="allow-scripts allow-modals allow-forms"
        className={height ? 'block w-full rounded-xl border border-slate-200 bg-white' : 'absolute h-0 w-0 border-0'} style={height ? { height } : undefined} />
      {(lines.length > 0 || error) && <RunResult res={{ kind: 'result', out: lines.join('\n'), error }} />}
    </div>
  );
}
