import { useEffect, useRef, useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { Spinner } from '../../components/ui.jsx';
import { useI18n } from '../../i18n/index.jsx';
import PyEditor from './PyEditor.jsx';
import RunResult from './RunResult.jsx';
import { highlightPython } from './highlight.js';
import { runPython, stopPython } from './runner.js';

// Matn ichidagi ishlaydigan kod. busy/setBusy sahifada umumiy: Python bitta oqimda ishlaydi.
// Chop etilganda muharrir o'rniga asl kod va uning natijasi chiqadi.
export default function RunBlock({ code: original, out, busy, setBusy }) {
  const { t } = useI18n();
  const [code, setCode] = useState(original);
  const [status, setStatus] = useState('idle');   // idle | loading | running
  const [res, setRes] = useState(null);
  const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  const run = async () => {
    if (busy) return;
    setBusy(true); setStatus('loading'); setRes(null);
    const r = await runPython({ src: code, checks: '', stdin: '', onStart: () => alive.current && setStatus('running') });
    if (!alive.current) return;
    setBusy(false); setStatus('idle'); setRes(r);
  };
  const mine = status !== 'idle';
  return (
    <div className="my-5">
      <div className="no-print overflow-hidden rounded-xl border border-slate-200">
        <PyEditor value={code} onChange={setCode} onRun={run} label={t('code.editor')} />
        <div className="flex flex-wrap items-center gap-1 border-t border-slate-200 bg-slate-50 p-2">
          <button className="btn-secondary !py-1.5" onClick={run} disabled={busy}><Icon name="play" className="h-4 w-4" />{t('code.run')}</button>
          {mine && <button className="btn-ghost !py-1.5" onClick={stopPython}>{t('code.stop')}</button>}
          {code !== original && !mine && <button className="btn-ghost !py-1.5" onClick={() => { setCode(original); setRes(null); }}><Icon name="refresh" className="h-4 w-4" />{t('code.reset')}</button>}
        </div>
      </div>
      <div className="no-print" aria-live="polite">
        {mine && <p className="mt-3 flex items-center gap-2 text-sm text-ink-mute"><Spinner className="h-4 w-4" />{t(status === 'loading' ? 'code.loading' : 'code.running')}</p>}
        {res && <div className="mt-3"><RunResult res={res} /></div>}
      </div>
      <div className="print-only prose-lx">
        <pre><code dangerouslySetInnerHTML={{ __html: highlightPython(original) }} /></pre>
        <pre className="natija">{out}</pre>
      </div>
    </div>
  );
}
