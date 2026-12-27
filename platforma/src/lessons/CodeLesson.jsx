import { useEffect, useMemo, useRef, useState } from 'react';
import { marked } from 'marked';
import Icon from '../components/Icon.jsx';
import { Spinner } from '../components/ui.jsx';
import { GUEST } from '../api/guest.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useI18n } from '../i18n/index.jsx';
import { wrapTables } from './python/markdown.js';
import PyEditor from './python/PyEditor.jsx';
import RunResult from './python/RunResult.jsx';
import { runPython, stopPython } from './python/runner.js';

const inline = s => ({ __html: marked.parseInline(s) });

function loadDraft(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function saveDraft(key, value) {
  try { value == null ? localStorage.removeItem(key) : localStorage.setItem(key, value); } catch { /* xotira yo'q */ }
}

export default function CodeLesson({ lesson, done, onComplete }) {
  const { t } = useI18n();
  const { user } = useAuth();
  const key = `lodex:code:${user?.id || GUEST}:${lesson.id}`;
  const [code, setCode] = useState(() => loadDraft(key) ?? lesson.starter);
  const [stdin, setStdin] = useState(lesson.stdin ?? '');
  const [status, setStatus] = useState('idle');   // idle | loading | running
  const [res, setRes] = useState(null);
  const [hints, setHints] = useState(0);
  const [tries, setTries] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const alive = useRef(true);
  const html = useMemo(() => wrapTables(marked.parse(lesson.body)), [lesson.body]);

  useEffect(() => { alive.current = true; return () => { alive.current = false; stopPython(); }; }, []);

  const change = v => { setCode(v); saveDraft(key, v); };
  const reset = () => { setCode(lesson.starter); saveDraft(key, null); setStdin(lesson.stdin ?? ''); setRes(null); };

  const run = async check => {
    if (status !== 'idle') return;
    setStatus('loading');
    setRes(null);
    // Tekshirishda dastlabki kirish ma'lumotlari ishlatiladi: shart shularga yozilgan
    const r = await runPython({
      src: code, checks: check ? lesson.checks : '', stdin: check ? lesson.stdin ?? '' : stdin,
      onStart: () => alive.current && setStatus('running'),
    });
    if (!alive.current) return;
    setStatus('idle');
    setRes({ ...r, check });
    if (check) {
      if (r.passed) onComplete({ score: 100 });
      // To'xtatilgan yoki Python yuklanmagan holat urinish hisoblanmaydi
      else if (r.kind === 'result' || r.kind === 'timeout') setTries(n => n + 1);
    }
  };

  const busy = status !== 'idle';
  const canSolve = done || tries >= 3 || hints >= lesson.hints.length;

  return (
    <div>
      <article className="prose-lx" dangerouslySetInnerHTML={{ __html: html }} />

      <section className="mt-10">
        <div className="rounded-xl border border-brand-200 bg-brand-50/60 p-4">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-brand-800"><Icon name="code" className="h-4 w-4" />{t('code.task')}</h2>
          <p className="prose-lx mt-1.5 text-ink" dangerouslySetInnerHTML={inline(lesson.task)} />
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 shadow-card">
          <PyEditor className="h-80 sm:h-96" value={code} onChange={change} onRun={() => run(false)} label={t('code.editor')} />
          <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 bg-white p-3">
            <button className="btn-secondary" onClick={() => run(false)} disabled={busy}><Icon name="play" className="h-4 w-4" />{t('code.run')}</button>
            <button className="btn-primary" onClick={() => run(true)} disabled={busy}><Icon name="check" className="h-4 w-4" />{t('code.check')}</button>
            {busy && <button className="btn-ghost" onClick={stopPython}><Icon name="close" className="h-4 w-4" />{t('code.stop')}</button>}
            <button className="btn-ghost ml-auto" onClick={reset} disabled={busy}><Icon name="refresh" className="h-4 w-4" />{t('code.reset')}</button>
          </div>
        </div>

        {lesson.stdin != null && (
          <label className="mt-4 block">
            <span className="label">{t('code.stdin')}</span>
            <textarea className="input font-mono" rows={3} value={stdin} onChange={e => setStdin(e.target.value)} spellCheck={false} />
          </label>
        )}

        <div aria-live="polite">
          {busy && <p className="mt-4 flex items-center gap-2 text-sm text-ink-mute"><Spinner className="h-4 w-4" />{t(status === 'loading' ? 'code.loading' : 'code.running')}</p>}

          {res && <div className="mt-4"><RunResult res={res} /></div>}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <button className="btn-secondary" onClick={() => setHints(h => h + 1)} disabled={hints >= lesson.hints.length}>
            <Icon name="bulb" className="h-4 w-4" />{hints === 0 ? t('sim.hintFirst') : hints < lesson.hints.length ? t('sim.hintMore') : t('sim.hintNone')}
          </button>
          {canSolve && <button className="btn-ghost" onClick={() => setShowSolution(s => !s)} aria-expanded={showSolution}>{t(showSolution ? 'code.solutionHide' : 'code.solutionShow')}</button>}
        </div>
        {hints > 0 && (
          <ol className="mt-4 space-y-2">
            {lesson.hints.slice(0, hints).map((h, i) => (
              <li key={i} className="flex gap-3 rounded-xl bg-amber-50 px-4 py-2.5 text-sm text-amber-900"><span className="font-bold">{i + 1}.</span>{h}</li>
            ))}
          </ol>
        )}
        {canSolve && showSolution && <div className="prose-lx mt-4"><pre><code>{lesson.solution}</code></pre></div>}
      </section>

      {lesson.so.length > 0 && (
        <section className="mt-10 rounded-2xl border border-slate-200 p-5">
          <h2 className="font-semibold">{t('code.soTitle')}</h2>
          <p className="mt-1 text-sm text-ink-mute">{t('code.soNote')}</p>
          <ul className="mt-3 space-y-3">
            {lesson.so.map(q => (
              <li key={q.id} className="text-sm">
                <div className="text-ink">{q.note}</div>
                <a className="link inline-flex items-start gap-1.5" href={`https://stackoverflow.com/questions/${q.id}`} target="_blank" rel="noreferrer" lang="en">
                  <Icon name="external" className="mt-0.5 h-4 w-4 shrink-0" />{q.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
