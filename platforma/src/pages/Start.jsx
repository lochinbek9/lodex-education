import { useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { ProgressBar, useTitle } from '../components/ui.jsx';
import { learnerId } from '../api/guest.js';
import { getCourseProgress } from '../api/progress.js';
import { useAuth } from '../context/AuthContext.jsx';
import { courseMinutes } from '../data/courses.js';
import { PATHS } from '../data/paths.js';
import { useI18n } from '../i18n/index.jsx';

const PACE = 3; // haftasiga necha soat
const hoursOf = course => Math.max(1, Math.round(courseMinutes(course) / 60));

function Step({ n, last, step, text, main }) {
  const { t } = useI18n();
  const { course, p } = step;
  const done = !!p?.completedAt;
  const title = course ? course.title : t(`path.pages.${step.key}`);
  const cls = `${main ? 'btn-primary' : 'btn-secondary'} shrink-0`;
  const label = <>{t(done ? 'path.review' : p?.done ? 'course.ctaContinue' : 'path.open')}<span className="sr-only">: {title}</span><Icon name="arrowRight" className="h-4 w-4" /></>;
  return (
    <li className="relative flex gap-4 pb-8 last:pb-0 sm:gap-6">
      {!last && <span className="absolute bottom-0 left-5 top-10 w-px bg-slate-200" aria-hidden="true" />}
      <span className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold ${done ? 'bg-emerald-500 text-white' : main ? 'bg-brand-600 text-white' : 'bg-slate-100 text-ink-soft'}`}>
        {done ? <Icon name="check" className="h-5 w-5" /> : n}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-4 pt-1.5 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h3 className="text-lg font-bold leading-snug">{title}</h3>
          <p className="mt-1.5 max-w-xl leading-7 text-ink-soft">{text}</p>
          {course && (
            <p className="mt-2 text-sm text-ink-mute">
              {t('units.lessons', { n: p.total })} · {t('units.hours', { n: hoursOf(course) })} · {t(course.guest ? 'course.perkGuest' : 'path.needAccount')}
            </p>
          )}
          {p?.done > 0 && !done && <ProgressBar percent={p.percent} className="mt-3 max-w-xs" />}
        </div>
        {step.href ? <a href={step.href} className={cls}>{label}</a> : <Link to={course ? `/kurslar/${course.slug}` : step.to} className={cls}>{label}</Link>}
      </div>
    </li>
  );
}

function Path({ path }) {
  const { t, findCourse } = useI18n();
  const { user } = useAuth();
  const text = t(`path.items.${path.id}`);
  const steps = path.steps.map(s => {
    if (typeof s !== 'string') return s;
    const course = findCourse(s);
    return { course, p: getCourseProgress(learnerId(user, course), course) };
  });
  const hours = steps.reduce((sum, s) => sum + (s.course ? hoursOf(s.course) : 0), 0);
  const main = steps.findIndex(s => !s.p?.completedAt);
  return (
    <>
      <h2 className="text-2xl font-bold tracking-tight">{text.heading}</h2>
      <p className="mt-2 max-w-2xl leading-7 text-ink-soft">{text.goal}</p>
      {hours > 0 && <p className="mt-2 text-sm text-ink-mute">{t('path.time', { h: hours, p: PACE, w: Math.ceil(hours / PACE) })}</p>}
      <ol className="mt-8">
        {steps.map((s, i) => <Step key={i} n={i + 1} last={i === steps.length - 1} step={s} text={text.steps[i]} main={i === main} />)}
      </ol>
      {text.next && <p className="mt-8 border-t border-slate-200 pt-6 leading-7 text-ink-soft"><b className="text-ink">{t('path.nextTitle')}</b> {text.next}</p>}
    </>
  );
}

// «Qayerdan boshlayman?»: yosh yoki maqsad tanlanadi, kurslar tartib bilan ko'rsatiladi. Tanlov manzilda turadi (?yol=ai): havolani yuborsa bo'ladi
export default function Start() {
  const { t } = useI18n();
  useTitle(t('path.title'));
  const [params, setParams] = useSearchParams();
  const path = PATHS.find(p => p.id === params.get('yol'));
  const ref = useRef(null);
  const clicked = useRef(false);
  useEffect(() => {
    if (!path || !clicked.current) return;
    clicked.current = false;
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ behavior: 'instant', block: 'start' });
  }, [path]);
  const pick = id => { clicked.current = true; setParams({ yol: id }, { replace: true, preventScrollReset: true }); };

  return (
    <div className="container-lx py-12">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t('path.title')}</h1>
      <p className="mt-3 max-w-2xl leading-7 text-ink-soft">{t('path.intro')}</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PATHS.map(p => {
          const on = p === path, x = t(`path.items.${p.id}`);
          return (
            <button key={p.id} type="button" onClick={() => pick(p.id)} aria-pressed={on}
              className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${on ? 'border-brand-500 bg-brand-50' : 'border-slate-200 bg-white hover:border-brand-200'}`}>
              <Icon name={p.icon} className={`mt-0.5 h-5 w-5 shrink-0 ${on ? 'text-brand-700' : 'text-brand-600'}`} />
              <span><span className="block font-semibold leading-snug text-ink">{x.who}</span><span className="mt-1 block text-sm leading-5 text-ink-mute">{x.want}</span></span>
            </button>
          );
        })}
      </div>
      <section ref={ref} tabIndex={-1} aria-live="polite" className="mt-10 scroll-mt-24 outline-none focus-visible:!ring-0">
        {path ? <div className="card p-6 sm:p-8"><Path key={path.id} path={path} /></div> : <p className="text-ink-mute">{t('path.choose')} <Link to="/kurslar" className="link">{t('path.all')}</Link></p>}
      </section>
    </div>
  );
}
