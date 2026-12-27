import { useEffect, useMemo, useRef, useState } from 'react';
import { marked } from 'marked';
import Icon from '../components/Icon.jsx';
import { Spinner } from '../components/ui.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useI18n } from '../i18n/index.jsx';
import { runPython, stopPython } from './python/runner.js';

const inline = s => ({ __html: marked.parseInline(s) });

function loadDraft(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function saveDraft(key, value) {
  try { value == null ? localStorage.removeItem(key) : localStorage.setItem(key, value); } catch { /* xotira yo'q */ }
}

// Tab — 4 bo'sh joy, Enter — oldingi satr surilishini davom ettiradi, Ctrl/Cmd+Enter — ishga tushirish
function Editor({ value, onChange, onRun, label }) {
  const area = useRef(null);
  const gutter = useRef(null);
  const lines = value.split('\n').length;

  const insert = text => {
    const el = area.current;
    el.focus();
    // execCommand brauzerning "bekor qilish" (Ctrl+Z) tarixini saqlaydi
    if (!document.execCommand('insertText', false, text)) {
      el.setRangeText(text, el.selectionStart, el.selectionEnd, 'end');
      onChange(el.value);
    }
  };
  const onKeyDown = e => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); onRun(); return; }
    if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); insert('    '); return; }
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
      const before = value.slice(0, e.currentTarget.selectionStart);
      const line = before.slice(before.lastIndexOf('\n') + 1);
      const indent = line.match(/^ */)[0] + (/:\s*$/.test(line) ? '    ' : '');
      if (indent) { e.preventDefault(); insert(`\n${indent}`); }
    }
  };

  return (
    <div className="flex h-80 bg-slate-900 font-mono text-[13.5px] leading-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-brand-500 sm:h-96">
      <div ref={gutter} aria-hidden="true" className="w-11 shrink-0 select-none overflow-hidden py-3 pr-2 text-right text-slate-500">
        {Array.from({ length: lines }, (_, i) => <div key={i}>{i + 1}</div>)}
        <div className="h-8" />
      </div>
      <textarea ref={area} value={value} aria-label={label} spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off" wrap="off"
        onChange={e => onChange(e.target.value)} onKeyDown={onKeyDown}
        onScroll={e => { gutter.current.scrollTop = e.currentTarget.scrollTop; }}
        className="h-full min-w-0 flex-1 resize-none overflow-auto whitespace-pre bg-transparent py-3 pl-2 pr-4 text-slate-100 caret-white outline-none focus-visible:ring-0 focus-visible:ring-offset-0" />
    </div>
  );
}

export default function CodeLesson({ lesson, done, onComplete }) {
  const { t } = useI18n();
  const { user } = useAuth();
  const key = `lodex:code:${user?.id}:${lesson.id}`;
  const [code, setCode] = useState(() => loadDraft(key) ?? lesson.starter);
  const [stdin, setStdin] = useState(lesson.stdin ?? '');
  const [status, setStatus] = useState('idle');   // idle | loading | running
  const [res, setRes] = useState(null);
  const [hints, setHints] = useState(0);
  const [tries, setTries] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const alive = useRef(true);
  const html = useMemo(() => marked.parse(lesson.body), [lesson.body]);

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
      else setTries(n => n + 1);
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
          <Editor value={code} onChange={change} onRun={() => run(false)} label={t('code.editor')} />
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

          {res && res.kind !== 'result' && (
            <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">{t(`code.${res.kind}`)}</p>
          )}

          {res?.kind === 'result' && (
            <div className="mt-4 space-y-3">
              {res.check && !res.error && (
                <div className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${res.passed ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-amber-200 bg-amber-50 text-amber-900'}`}>
                  <Icon name={res.passed ? 'checkCircle' : 'refresh'} className="h-5 w-5 shrink-0" />
                  <div><b>{t(res.passed ? 'code.passed' : 'code.failed')}</b>{!res.passed && <div className="mt-0.5">{res.message}</div>}</div>
                </div>
              )}
              {res.error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
                  <b>{res.error.line ? t('code.errorAt', { n: res.error.line }) : t('code.error')}</b>
                  {res.error.hint && <div className="mt-0.5">{res.error.hint}</div>}
                  <code className="mt-1.5 block break-words font-mono text-xs text-red-700">{res.error.name}: {res.error.msg}</code>
                </div>
              )}
              <div>
                <div className="label">{t('code.output')}</div>
                <pre className="max-h-72 overflow-auto rounded-xl bg-slate-100 p-4 font-mono text-[13.5px] leading-6 text-ink">{res.out || <span className="text-ink-mute">{t('code.noOutput')}</span>}</pre>
              </div>
            </div>
          )}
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
