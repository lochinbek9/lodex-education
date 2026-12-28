import { useState } from 'react';
import { marked } from 'marked';
import Icon from '../components/Icon.jsx';
import { useI18n } from '../i18n/index.jsx';
import { wrapTables } from './python/markdown.js';

// Topshiriqdan oldingi taxmin: natijaga ta'sir qilmaydi, javobdan keyin sababi ko'rinadi
function Guess({ guess }) {
  const { t } = useI18n();
  const [pick, setPick] = useState(null);
  return (
    <div className="mt-6 rounded-xl border border-slate-200 p-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-ink"><Icon name="bulb" className="h-4 w-4" />{t('sim.guess')}</div>
      <p className="mt-1.5 text-[15px] leading-7 text-ink">{guess.q}</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {guess.options.map((o, i) => {
          const right = pick != null && i === guess.answer, wrong = pick === i && i !== guess.answer;
          return (
            <button key={i} type="button" onClick={() => setPick(i)} disabled={pick != null}
              className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm ${right ? 'border-emerald-300 bg-emerald-50 text-emerald-900' : wrong ? 'border-amber-300 bg-amber-50 text-amber-900' : `border-slate-200 text-ink-soft ${pick == null ? 'hover:border-brand-300 hover:bg-brand-50/60' : ''}`}`}>
              {right && <Icon name="check" className="h-4 w-4 shrink-0" />}{o}
            </button>
          );
        })}
      </div>
      {pick != null && <p className="mt-3 text-sm leading-6 text-ink-soft" role="status"><b className="text-ink">{t(pick === guess.answer ? 'sim.guessRight' : 'sim.guessWrong')}</b> {guess.why}</p>}
    </div>
  );
}

// Simulyator va virtual stol darslarining umumiy qobig'i:
// tushuntirish, taxmin, topshiriq, maslahatlar, ish maydoni (children) va «endi o'zgartirib ko'ring»
export default function TaskShell({ lesson, explain, icon, doneText, actions, note, realLabel, children }) {
  const { t } = useI18n();
  const [hints, setHints] = useState(0);
  return (
    <div>
      {lesson.body && <article className="prose-lx max-w-3xl" dangerouslySetInnerHTML={{ __html: wrapTables(marked.parse(lesson.body)) }} />}
      {explain}
      {lesson.guess && <div className="max-w-3xl"><Guess guess={lesson.guess} /></div>}
      <div className={`grid gap-4 lg:grid-cols-[1fr_auto] ${lesson.body ? 'mt-8' : ''}`}>
        <div className="rounded-xl border border-brand-200 bg-brand-50/60 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-brand-800"><Icon name={icon} className="h-4 w-4" />{t('sim.task')}</div>
          <p className="mt-1.5 text-[15px] leading-7 text-ink">{lesson.task}</p>
          {doneText && <p className="mt-2 text-sm font-medium text-emerald-700">{doneText}</p>}
        </div>
        <div className="flex flex-col gap-2 lg:w-56">
          <button className="btn-secondary" onClick={() => setHints(h => Math.min(h + 1, lesson.hints.length))} disabled={hints >= lesson.hints.length}>
            <Icon name="bulb" className="h-4 w-4" />{hints === 0 ? t('sim.hintFirst') : hints < lesson.hints.length ? t('sim.hintMore') : t('sim.hintNone')}
          </button>
          {actions}
        </div>
      </div>

      {note && <p className="mt-3 text-sm text-ink-mute">ⓘ {note}</p>}

      {hints > 0 && (
        <ol className="mt-4 space-y-2">
          {lesson.hints.slice(0, hints).map((h, i) => (
            <li key={i} className="flex gap-3 rounded-xl bg-amber-50 px-4 py-2.5 text-sm text-amber-900"><span className="font-bold">{i + 1}.</span>{h}</li>
          ))}
        </ol>
      )}

      {children}

      {(lesson.extra || lesson.real) && (
        <div className="mt-6 max-w-3xl space-y-3 text-[15px] leading-7 text-ink-soft">
          {lesson.extra && <p><b className="text-ink">{t('sim.extra')}</b> {lesson.extra}</p>}
          {lesson.real && <p><b className="text-ink">{realLabel || t('sim.real')}</b> {lesson.real}</p>}
        </div>
      )}
    </div>
  );
}
