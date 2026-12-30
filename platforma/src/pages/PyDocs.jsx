import { useEffect, useRef } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { ProgressBar, useTitle } from '../components/ui.jsx';
import { GIT_BOOK, HTML_BOOK, JS_BOOK, PY_BOOK, SQL_BOOK } from '../data/books.js';
import { QUIZ_PASS } from '../api/docs.js';
import { useI18n } from '../i18n/index.jsx';
import { importOldProjects } from '../api/old-python.js';
import { useAuth } from '../context/AuthContext.jsx';

// Sertifikat shartlari: nima topshirilgani va nima qolgani
function Certificate({ book }) {
  const { t } = useI18n();
  const { hash } = useLocation();
  const ref = useRef(null);
  useEffect(() => { if (hash === '#sertifikat') ref.current?.scrollIntoView({ behavior: 'instant' }); }, [hash]);
  const { completedAt, steps } = book.store.certificate(book.SECTIONS);
  const to = s => `${book.base}/${s.kind === 'project' ? '' : 'test/'}${s.id}`;
  return (
    <section ref={ref} id="sertifikat" className="scroll-mt-20 rounded-2xl border border-brand-200 bg-brand-50 p-6" aria-labelledby="cert-h">
      <h2 id="cert-h" className="flex items-center gap-2 text-xl font-bold"><Icon name="award" className="h-6 w-6 text-brand-700" />{t('cert.title')}</h2>
      <p className="mt-2 max-w-2xl leading-7 text-ink-soft">{t(completedAt ? 'docs.certReady' : 'docs.certText', { p: QUIZ_PASS, k: book.SECTIONS.find(s => s.exam).topics.length })}</p>
      {completedAt
        ? <Link to={`${book.base}/sertifikat`} className="btn-primary mt-4">{t('course.ctaCert')}<Icon name="arrowRight" className="h-4 w-4" /></Link>
        : (
          <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {steps.map(s => (
              <li key={s.kind + s.id} className="flex items-start gap-2">
                <Icon name={s.done ? 'checkCircle' : 'lock'} className={`mt-0.5 h-5 w-5 shrink-0 ${s.done ? 'text-emerald-600' : 'text-slate-400'}`} />
                <Link className="link" to={to(s)}>{s.kind === 'exam' ? t('docs.quiz.exam') : s.kind === 'quiz' ? t('docs.quiz.heading', { s: s.title }) : s.title}</Link>
                {s.done && <span className="sr-only">{t('docs.done')}</span>}
              </li>
            ))}
          </ul>
        )}
    </section>
  );
}

// Darslik (Python, HTML yoki JavaScript): bosh sahifa va barcha mavzular ro'yxati
export default function PyDocs({ book = PY_BOOK }) {
  const { base, ns, SECTIONS, TOPICS } = book, { doneTopics, quizBest } = book.store;
  const { t } = useI18n();
  useTitle(t(`${ns}.title`));
  const { user } = useAuth();
  const { hash } = useLocation();
  if (book.ns === 'docs' && user) importOldProjects(user.id, book.store);
  const done = doneTopics();
  const count = TOPICS.filter(x => done.includes(x.slug)).length;
  const next = TOPICS.find(x => !done.includes(x.slug)) || TOPICS[0];
  // Kabinetdagi «Davom ettirish»: keyingi mavzuga, hammasi o'qilgan bo'lsa sertifikat shartlariga olib boradi
  if (hash === '#davom') return <Navigate to={count < TOPICS.length ? `${base}/${next.slug}` : `${base}${book.cert ? '#sertifikat' : ''}`} replace />;

  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-b from-brand-50/60 to-white">
        <div className="container-lx py-12">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t(`${ns}.title`)}</h1>
          <p className="mt-3 max-w-2xl leading-7 text-ink-soft">{t(`${ns}.intro`)}</p>
          {t('docs.langNote') && <p className="mt-2 text-sm text-ink-mute">ⓘ {t('docs.langNote')}</p>}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to={`${base}/${next.slug}`} className="btn-primary btn-lg">{count ? t('docs.continue') : t('docs.start')}<Icon name="arrowRight" className="h-4 w-4" /></Link>
            <div className="w-56">
              <div className="mb-1.5 text-sm text-ink-mute">{t('docs.progress', { d: count, n: TOPICS.length })}</div>
              <ProgressBar percent={Math.round((count / TOPICS.length) * 100)} />
            </div>
          </div>
        </div>
      </section>

      <div className="container-lx space-y-12 py-12">
        {SECTIONS.map(s => (
          <section key={s.id} aria-labelledby={`s-${s.id}`}>
            <h2 id={`s-${s.id}`} className="text-xl font-bold">{s.title}</h2>
            <p className="mt-1 text-ink-mute">{s.about}</p>
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {s.topics.map(x => (
                <li key={x.slug} className="border-t border-slate-200">
                  <Link to={`${base}/${x.slug}`} className="group flex items-center gap-3 py-3.5">
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-ink group-hover:text-brand-700">{x.title}</span>
                      <span className="block text-sm text-ink-mute">{x.about}</span>
                    </span>
                    {done.includes(x.slug) && <span className="text-emerald-600" title={t('docs.done')}><Icon name="checkCircle" /><span className="sr-only">{t('docs.done')}</span></span>}
                  </Link>
                </li>
              ))}
            </ul>
            <Link to={`${base}/test/${s.id}`} className="mt-4 inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-brand-800">
              {t(s.exam ? 'docs.quiz.exam' : 'docs.quiz.title')}<Icon name="arrowRight" className="h-4 w-4" />
              {quizBest(s.id) != null && <span className={`badge ${quizBest(s.id) >= QUIZ_PASS ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-ink-mute'}`}>{quizBest(s.id)}%</span>}
            </Link>
          </section>
        ))}

        {book.cert && <Certificate book={book} />}
        <p className="border-t border-slate-200 pt-6 text-sm text-ink-mute">
          {t(`${ns}.credit`)} <a className="link" href={book.source.href} target="_blank" rel="noreferrer">{book.source.name}</a>
        </p>
      </div>
    </>
  );
}

export const JsDocs = () => <PyDocs book={JS_BOOK} />;
export const HtmlDocs = () => <PyDocs book={HTML_BOOK} />;
export const SqlDocs = () => <PyDocs book={SQL_BOOK} />;
export const GitDocs = () => <PyDocs book={GIT_BOOK} />;
