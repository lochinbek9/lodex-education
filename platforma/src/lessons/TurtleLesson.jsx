import { useEffect, useMemo, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { GUEST } from '../api/guest.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useI18n } from '../i18n/index.jsx';
import { toInline } from './python/markdown.js';
import { stopPython } from './python/runner.js';
import { storyHtml } from './story.js';
import DrawPane from './turtle/DrawPane.jsx';

const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
const save = (key, v) => { try { v == null ? localStorage.removeItem(key) : localStorage.setItem(key, v); } catch { /* xotira yo'q */ } };

// Tayyor misol: kodini o'zgartirib ko'rsa bo'ladi
function Example({ code: original, ...rest }) {
  const [code, setCode] = useState(original);
  return <DrawPane code={code} original={original} onChange={setCode} {...rest} />;
}

// Bolalar Python kursi darsi: hikoya, ```python chiz misollari, keyin namunali vazifa.
// lesson.rasm — misollar va namunaning tayyor chizmasi (npm run test:bolalar -- --write yozadi)
export default function TurtleLesson({ lesson, done, onComplete }) {
  const { t } = useI18n();
  const { user } = useAuth();
  const key = `lodex:code:${user?.id || GUEST}:${lesson.id}`;
  const [code, setCode] = useState(() => read(key) ?? lesson.starter);
  const [busy, setBusy] = useState(false);
  const [hints, setHints] = useState(0);
  const [tries, setTries] = useState(0);
  const [open, setOpen] = useState(false);
  const parts = useMemo(() => lesson.body.split(/^```python chiz\n([\s\S]*?)^```$/m).map((x, i) => (i % 2 ? { code: x.trimEnd() } : { html: storyHtml(x) })), [lesson.body]);
  useEffect(() => stopPython, []);
  const change = v => { setCode(v); save(key, v === lesson.starter ? null : v); };
  const onResult = r => {
    if (r.passed) onComplete({ score: 100 });
    else if (r.kind === 'result' || r.kind === 'timeout') setTries(n => n + 1);
  };
  const canSolve = done || tries >= 3 || hints >= lesson.hints.length;
  return (
    <div>
      {parts.map((p, i) => (p.code
        ? <Example key={i} code={p.code} ready={lesson.rasm.misol[(i - 1) / 2] || undefined} busy={busy} setBusy={setBusy} />
        : <article key={i} className="prose-lx" dangerouslySetInnerHTML={{ __html: p.html }} />))}
      <section className="mt-10">
        <div className="rounded-xl border border-brand-200 bg-brand-50/60 p-4">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-brand-800"><Icon name="sparkle" className="h-4 w-4" />{t('turtle.task')}</h2>
          <p className="prose-lx mt-1.5 text-ink" dangerouslySetInnerHTML={{ __html: toInline(lesson.task) }} />
        </div>
        <DrawPane code={code} original={lesson.starter} onChange={change} goal={lesson.rasm.namuna} stdin={lesson.stdin ?? ''} chips={lesson.chips} busy={busy} setBusy={setBusy} onResult={onResult}
          checks={`_yechim = ${JSON.stringify(lesson.solution)}\n${lesson.checks}`} />
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn-secondary" onClick={() => setHints(h => h + 1)} disabled={hints >= lesson.hints.length}>
            <Icon name="bulb" className="h-4 w-4" />{hints === 0 ? t('sim.hintFirst') : hints < lesson.hints.length ? t('sim.hintMore') : t('sim.hintNone')}
          </button>
          {canSolve && <button type="button" className="btn-ghost" onClick={() => setOpen(s => !s)} aria-expanded={open}>{t(open ? 'code.solutionHide' : 'code.solutionShow')}</button>}
        </div>
        {hints > 0 && <ol className="mt-4 space-y-2">{lesson.hints.slice(0, hints).map((h, i) => <li key={i} className="flex gap-3 rounded-xl bg-amber-50 px-4 py-2.5 text-sm text-amber-900"><span className="font-bold">{i + 1}.</span><span dangerouslySetInnerHTML={{ __html: toInline(h) }} /></li>)}</ol>}
        {canSolve && open && <div className="prose-lx mt-4"><pre><code>{lesson.solution}</code></pre></div>}
      </section>
    </div>
  );
}
