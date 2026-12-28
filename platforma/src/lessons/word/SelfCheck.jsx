import { useState } from 'react';
import { useI18n } from '../../i18n/index.jsx';

// Dars oxiridagi savollar: javob tanlangan zahoti to'g'ri yoki noto'g'riligi va sababi aytiladi. Baho qo'yilmaydi
export default function SelfCheck({ questions }) {
  const { t } = useI18n();
  const [picked, pick] = useState({});
  return (
    <section className="mt-8" aria-labelledby="word-savol">
      <h3 id="word-savol" className="text-lg font-bold">{t('word.quiz.title')}</h3>
      <p className="mt-1 text-sm text-ink-soft">{t('word.quiz.intro')}</p>
      <ol className="mt-4 grid gap-4 xl:grid-cols-2">
        {questions.map((q, i) => {
          const a = picked[i], right = a === q.answer;
          return (
            <li key={q.q} className="card p-5">
              <fieldset>
                <legend className="font-medium leading-7">{i + 1}. {q.q}</legend>
                <div className="mt-3 space-y-2">
                  {q.options.map((o, j) => (
                    <label key={o} className={`flex cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-2.5 text-sm leading-6 ${a !== j ? 'border-slate-200 hover:border-slate-300' : right ? 'border-emerald-500 bg-emerald-50' : 'border-amber-400 bg-amber-50'}`}>
                      <input type="radio" name={`savol-${i}`} className="mt-1.5 accent-brand-600" checked={a === j} onChange={() => pick(x => ({ ...x, [i]: j }))} />{o}
                    </label>
                  ))}
                </div>
              </fieldset>
              <p className="mt-3 text-sm leading-6 text-ink-soft" role="status">{a != null && (right ? <><b className="text-emerald-800">{t('word.quiz.yes')}</b> {q.why}</> : <b className="text-amber-800">{t('word.quiz.no')}</b>)}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
