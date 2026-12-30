import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import TrackExtra from '../components/TrackExtra.jsx';
import { useTitle } from '../components/ui.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { TRACKS } from '../data/tracks.js';
import { extraLessons } from '../api/progress.js';
import { LINKS } from '../config.js';
import { courseLessons } from '../data/courses.js';
import { useI18n } from '../i18n/index.jsx';

const FEATURE_ICONS = ['robot', 'code', 'checkCircle', 'bulb', 'layers', 'award'];

const CODE = `import numpy as np

X1 = np.column_stack(
    [X, np.ones(len(X))])
w, *_ = np.linalg.lstsq(
    X1, narx, rcond=None)
print(X1 @ w)`;
// AI kursidagi kvartiralar: maydon (m²) va narx (ming $), chiziq esa shu ma'lumotga o'qitilgan model
const POINTS = [[45, 44], [60, 68], [75, 92], [52, 52], [90, 108], [38, 33], [110, 139], [67, 74]];
const px = m => 14 + (m - 30) * 2;
const py = n => 100 - n * 0.62;

function HeroVisual() {
  const { t } = useI18n();
  const v = t('home.visual');
  return (
    <div className="relative min-w-0">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-brand-200/60 via-indigo-100/50 to-transparent blur-2xl" />
      <div className="card relative overflow-hidden">
        <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-300" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
          <span className="ml-3 font-mono text-xs font-medium text-ink-mute">{v.title}</span>
        </div>
        <pre className="overflow-hidden bg-slate-900 p-4 font-mono text-[12px] leading-5 text-slate-200 sm:text-[13px]">{CODE}</pre>
        <div className="grid grid-cols-2 divide-x divide-slate-100">
          <figure className="p-4">
            <svg viewBox="0 0 200 110" className="w-full" aria-hidden="true">
              <path d="M10 4v98h186" fill="none" stroke="#cbd5e1" strokeWidth="1.5" />
              <path d={`M${px(35)} ${py(1.47 * 35 - 22.4)}L${px(115)} ${py(1.47 * 115 - 22.4)}`} stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" />
              {POINTS.map(([m, n]) => <circle key={m} cx={px(m)} cy={py(n)} r="4" fill="#fff" stroke="#c026d3" strokeWidth="2" />)}
            </svg>
            <figcaption className="mt-2 text-xs text-ink-mute">{v.model}</figcaption>
          </figure>
          <figure className="p-4">
            <svg viewBox="0 0 200 110" className="w-full" aria-hidden="true">
              <rect x="22" y="14" width="156" height="82" rx="32" fill="none" stroke="currentColor" strokeWidth="4" />
              <circle cx="178" cy="55" r="7" fill="#fff" stroke="#8250df" strokeWidth="2" />
              <g transform="translate(74 96)"><rect x="-12" y="-9" width="24" height="18" rx="4" fill="#f1f5f9" stroke="#1e293b" strokeWidth="1.5" /><rect x="-5" y="-5" width="10" height="8" fill="#1e293b" /><circle cx="12" cy="0" r="2.5" fill="#cf222e" /></g>
            </svg>
            <figcaption className="mt-2 text-xs text-ink-mute">{v.robot}</figcaption>
          </figure>
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 px-4 py-2.5 text-xs">
          <span className="font-semibold text-emerald-700">{v.done}</span>
          <span className="text-ink-mute">{v.points}</span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  useTitle('');
  const { user } = useAuth();
  const { t, courses } = useI18n();
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgb(var(--bg-brand-50)),transparent_60%)]" />
        <div className="container-lx grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="min-w-0">
            <span className="badge bg-brand-50 text-brand-700"><Icon name="sparkle" className="h-3.5 w-3.5" />{t('home.badge')}</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              {t('home.titleA')}<span className="text-brand-600">{t('home.titleB')}</span>{t('home.titleC')}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-ink-soft">{t('home.subtitle')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {user
                ? <Link to="/kabinet" className="btn-primary btn-lg">{t('home.ctaContinue')}<Icon name="arrowRight" className="h-4 w-4" /></Link>
                : <Link to="/qayerdan-boshlayman" className="btn-primary btn-lg">{t('home.ctaPath')}<Icon name="arrowRight" className="h-4 w-4" /></Link>}
              {user
                ? <Link to="/qayerdan-boshlayman" className="btn-secondary btn-lg">{t('home.ctaPath')}</Link>
                : <a href={LINKS.simulator} className="btn-secondary btn-lg"><Icon name="play" className="h-4 w-4" />{t('home.ctaRobot')}</a>}
            </div>
            <p className="mt-4 text-sm"><Link to="/kurslar" className="link">{t('home.ctaCourses')}</Link></p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-mute">
              {t('home.perks').map(p => (
                <li key={p} className="flex items-center gap-1.5"><Icon name="check" className="h-4 w-4 text-emerald-600" />{p}</li>
              ))}
            </ul>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section className="pb-16" aria-labelledby="tracks">
        <div className="container-lx">
          <h2 id="tracks" className="text-3xl font-bold tracking-tight">{t('tracks.heading')}</h2>
          <p className="mt-3 max-w-2xl text-ink-mute">{t('tracks.sub')} <Link to="/qayerdan-boshlayman" className="link">{t('path.title')}</Link></p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {TRACKS.map(tr => (
              <div key={tr.id} className="card flex flex-col p-6">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${tr.color} text-white`}><Icon name={tr.icon} className="h-6 w-6" /></span>
                <h3 className="mt-5 text-xl font-bold">{t(`tracks.${tr.id}.title`)}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-mute">{t(`tracks.${tr.id}.text`)}</p>
                <ul className="mt-4 flex-1 divide-y divide-slate-100 border-t border-slate-100 text-sm">
                  {tr.books?.map(b => (
                    <li key={b.to}>
                      <Link to={b.to} className="flex items-baseline justify-between gap-3 py-2.5 font-medium hover:text-brand-700">
                        {t(`${b.ns}.title`)}<span className="shrink-0 text-xs font-normal text-ink-mute">{t('units.topics', { n: b.topics })}</span>
                      </Link>
                    </li>
                  ))}
                  {courses.filter(c => c.track === tr.id).map(c => (
                    <li key={c.slug}>
                      <Link to={`/kurslar/${c.slug}`} className="flex items-baseline justify-between gap-3 py-2.5 font-medium hover:text-brand-700">
                        {c.title}<span className="shrink-0 text-xs font-normal text-ink-mute">{extraLessons(c) ? t('units.lessonsExtra', { n: courseLessons(c).length - extraLessons(c), x: extraLessons(c) }) : t('units.lessons', { n: courseLessons(c).length })}</span>
                      </Link>
                    </li>
                  ))}
                  {tr.extras?.map(x => <li key={x.label}><TrackExtra item={x} className="flex items-center gap-2 py-2.5 font-medium hover:text-brand-700" /></li>)}
                </ul>
                <Link to={`/kurslar#${tr.id}`} className="link mt-4 inline-flex items-center gap-1 text-sm">{t('tracks.open')}<Icon name="arrowRight" className="h-4 w-4" /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-16">
        <div className="container-lx">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight">{t('home.howTitle')}</h2>
            <p className="mt-3 text-ink-mute">{t('home.howSub')}</p>
          </div>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {t('home.steps').map((st, i) => [String(i + 1), st.t, st.d]).map(([n, title, d]) => (
              <li key={n} className="card p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-sm font-bold text-white">{n}</span>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-ink-mute">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pt-16">
        <div className="container-lx">
          <div className="grid gap-6 md:grid-cols-2">
            {[['docs', '/python'], ['htmldocs', '/html-css'], ['jsdocs', '/javascript'], ['sqldocs', '/sql'], ['gitdocs', '/git']].map(([ns, to]) => (
              <div key={ns} className="flex flex-col items-start rounded-2xl bg-slate-900 p-8 text-white">
                <h2 className="text-2xl font-bold tracking-tight">{t(`${ns}.title`)}</h2>
                <p className="mb-6 mt-2 leading-7 text-slate-300">{t(`${ns}.homeText`)}</p>
                <Link to={to} aria-label={`${t(`${ns}.title`)}: ${t('docs.start')}`} className="btn btn-lg mt-auto bg-white text-ink hover:bg-slate-100">{t('docs.start')}<Icon name="arrowRight" className="h-4 w-4" /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-lx">
          <h2 className="text-3xl font-bold tracking-tight">{t('home.featuresTitle')}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t('home.features').map((f, i) => (
              <div key={f.title} className="rounded-2xl border border-slate-200 p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Icon name={FEATURE_ICONS[i]} /></div>
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-ink-mute">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-lx">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 to-indigo-700 px-8 py-12 text-white sm:px-12">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
            <div className="relative grid items-center gap-6 md:grid-cols-[1fr_auto]">
              <div>
                <h2 className="text-2xl font-bold sm:text-3xl">{t('home.mentorTitle')}</h2>
                <p className="mt-2 max-w-xl text-brand-100">{t('home.mentorText')}</p>
              </div>
              <Link to="/mentorlar" className="btn btn-lg bg-white text-brand-700 hover:bg-brand-50">{t('home.mentorCta')}<Icon name="arrowRight" className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
