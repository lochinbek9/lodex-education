import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { Spinner, useTitle } from '../components/ui.jsx';
import { GIT_BOOK, HTML_BOOK, JS_BOOK, PY_BOOK, SQL_BOOK } from '../data/books.js';
import { parseQuiz } from '../data/pydocs/quiz.js';
import { QUIZ_PASS } from '../api/docs.js';
import { useI18n } from '../i18n/index.jsx';
import { toHtml, toInline } from '../lessons/python/markdown.js';
import NotFound from './NotFound.jsx';

const shuffle = list => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
// Har urinishda variantlar tartibi boshqa: javob o'rnini yodlab bo'lmaydi
const prepare = raw => parseQuiz(raw).map(q => ({
  ...q,
  html: toHtml(q.question),
  whyHtml: toInline(q.why),
  options: shuffle([...q.correct.map(text => ({ text, ok: true })), ...q.wrong.map(text => ({ text, ok: false }))]).map(o => ({ ...o, html: toInline(o.text) })),
}));
const titleOf = (book, slug) => book.TOPICS.find(x => x.slug === slug).title;

function Question({ book, q, i, chosen, onChoose, checked }) {
  const { t } = useI18n();
  const right = q.options[chosen]?.ok;
  return (
    <li>
      <fieldset className="min-w-0 rounded-xl border border-slate-200 p-4 sm:p-5">
        <legend className="px-1 text-sm font-semibold text-ink-mute">{t('docs.quiz.question', { n: i + 1 })}</legend>
        <div className="prose-lx" dangerouslySetInnerHTML={{ __html: q.html }} />
        <div className="mt-4 grid gap-2">
          {q.options.map((o, j) => {
            let cls = chosen === j ? 'border-brand-500 bg-brand-50 ring-1 ring-brand-500' : 'border-slate-200 hover:border-slate-300';
            if (checked) cls = o.ok ? 'border-emerald-500 bg-emerald-50' : chosen === j ? 'border-red-400 bg-red-50' : 'border-slate-200';
            return (
              <label key={j} className={`flex items-start gap-3 rounded-xl border px-3.5 py-2.5 transition ${checked ? '' : 'cursor-pointer'} ${cls}`}>
                <input type="radio" className="mt-1.5 shrink-0 accent-brand-600" name={`q${i}`} checked={chosen === j} disabled={checked} onChange={() => onChoose(j)} />
                <span className="quiz-option min-w-0 flex-1" dangerouslySetInnerHTML={{ __html: o.html }} />
                {checked && o.ok && <span className="shrink-0 text-emerald-600"><Icon name="check" /><span className="sr-only">{t('docs.quiz.correct')}</span></span>}
              </label>
            );
          })}
        </div>
        {checked && (
          <div className="mt-4 border-t border-slate-200 pt-4 text-[15px] leading-7 text-ink-soft">
            <b className={right ? 'text-emerald-700' : 'text-red-700'}>{t(right ? 'docs.quiz.right' : 'docs.quiz.wrong')}</b>{' '}
            <span className="quiz-option" dangerouslySetInnerHTML={{ __html: q.whyHtml }} />{' '}
            {!right && <Link className="link" to={`${book.base}/${q.slug}`}>{t('docs.quiz.reread', { t: titleOf(book, q.slug) })}</Link>}
          </div>
        )}
      </fieldset>
    </li>
  );
}

// Bo'lim testi: javoblar tekshirilgach har savolga izoh va qayta o'qiladigan mavzu ko'rsatiladi
export default function PyQuiz({ book = PY_BOOK }) {
  const { SECTIONS, loadQuiz, ns } = book, { quizBest, saveQuiz } = book.store;
  const { section: id } = useParams();
  const { t } = useI18n();
  const section = SECTIONS.find(s => s.id === id);
  const [raw, setRaw] = useState(null);
  const [qs, setQs] = useState(null);
  const [failed, setFailed] = useState(false);
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const [best, setBest] = useState(null);
  const summary = useRef(null);
  const heading = section && (section.exam ? t('docs.quiz.exam') : t('docs.quiz.heading', { s: section.title }));
  useTitle(section ? `${heading} — ${t(`${ns}.title`)}` : t('titles.notFound'));

  useEffect(() => {
    if (!section) return undefined;
    let on = true;
    setQs(null); setFailed(false); setAnswers({}); setChecked(false); setBest(quizBest(id));
    loadQuiz(id).then(r => { if (on) { setRaw(r); setQs(prepare(r)); } }).catch(() => on && setFailed(true));
    return () => { on = false; };
  }, [id, section]);
  // Natija test tepasida: klaviatura va ekran o'quvchi ham o'sha yerga o'tadi
  useEffect(() => { if (checked) { summary.current?.focus({ preventScroll: true }); summary.current?.scrollIntoView({ block: 'center' }); } }, [checked]);

  if (!section) return <NotFound />;
  const count = Object.keys(answers).length;
  const correct = qs ? qs.filter((q, i) => q.options[answers[i]]?.ok).length : 0;
  const percent = qs ? Math.round((correct / qs.length) * 100) : 0;
  const passed = percent >= QUIZ_PASS;
  const weak = qs ? [...new Set(qs.filter((q, i) => !q.options[answers[i]]?.ok).map(q => q.slug))] : [];
  const nextSection = SECTIONS[SECTIONS.indexOf(section) + 1];

  const submit = () => { setChecked(true); setBest(saveQuiz(id, percent)); };
  const retry = () => { setQs(prepare(raw)); setAnswers({}); setChecked(false); window.scrollTo({ top: 0 }); };

  return (
    <div className="container-lx py-6 lg:py-8">
      <div className="mx-auto max-w-3xl">
        <nav className="text-sm text-ink-mute"><Link to={book.base} className="hover:text-ink">{t(`${ns}.title`)}</Link> <span className="mx-1">/</span> {section.title}</nav>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">{heading}</h1>
        {qs && <p className="mt-3 leading-7 text-ink-soft">{t('docs.quiz.intro', { n: qs.length, p: QUIZ_PASS })}{best != null && <> {t('docs.quiz.best', { p: best })}</>}</p>}

        {failed && <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="alert">{t('docs.loadError')} <button className="link" onClick={() => window.location.reload()}>{t('crash.reload')}</button></div>}
        {!qs && !failed && <div className="mt-6"><Spinner /></div>}

        {checked && (
          <div ref={summary} tabIndex={-1} className={`mt-6 rounded-xl border p-5 outline-none ${passed ? 'border-emerald-200 bg-emerald-50' : 'border-amber-200 bg-amber-50'}`}>
            <div className="text-lg font-bold">{t(passed ? 'docs.quiz.passed' : 'docs.quiz.failed')}</div>
            <p className="mt-1 text-ink-soft">{t('docs.quiz.result', { c: correct, n: qs.length, p: percent })}</p>
            {weak.length > 0 && (
              <div className="mt-3">
                <div className="text-sm font-semibold">{t('docs.quiz.weak')}</div>
                <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1">{weak.map(s => <li key={s}><Link className="link" to={`${book.base}/${s}`}>{titleOf(book, s)}</Link></li>)}</ul>
              </div>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              <button className={passed ? 'btn-secondary' : 'btn-primary'} onClick={retry}><Icon name="refresh" className="h-4 w-4" />{t('docs.quiz.retry')}</button>
              {passed && !nextSection && book.cert && <Link className="btn-primary" to={`${book.base}#sertifikat`}>{t('cert.title')}<Icon name="arrowRight" className="h-4 w-4" /></Link>}
              {passed && nextSection && <Link className="btn-primary" to={`${book.base}/${nextSection.topics[0].slug}`}>{nextSection.title}<Icon name="arrowRight" className="h-4 w-4" /></Link>}
            </div>
          </div>
        )}

        {qs && (
          <ol className="mt-6 space-y-6">
            {qs.map((q, i) => <Question key={i} book={book} q={q} i={i} chosen={answers[i]} checked={checked} onChoose={j => setAnswers(a => ({ ...a, [i]: j }))} />)}
          </ol>
        )}
        {qs && !checked && (
          <div className="mt-8 flex flex-wrap items-center justify-end gap-4 border-t border-slate-200 pt-6">
            <span className="text-sm text-ink-mute">{t('quiz.answered', { a: count, n: qs.length })}</span>
            <button className="btn-primary" disabled={count < qs.length} onClick={submit}>{t('quiz.check')}</button>
          </div>
        )}
      </div>
    </div>
  );
}

export const JsQuiz = () => <PyQuiz book={JS_BOOK} />;
export const HtmlQuiz = () => <PyQuiz book={HTML_BOOK} />;
export const SqlQuiz = () => <PyQuiz book={SQL_BOOK} />;
export const GitQuiz = () => <PyQuiz book={GIT_BOOK} />;
