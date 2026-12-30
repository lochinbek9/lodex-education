import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { CourseIcon, EmptyState, ProgressBar, Spinner, useTitle } from '../components/ui.jsx';
import { LINKS } from '../config.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useI18n } from '../i18n/index.jsx';
import { docsStore } from '../api/docs.js';
import { archivedDate, getCourseProgress } from '../api/progress.js';
import { ARCHIVE } from '../data/archive.js';
import { TRACKS } from '../data/tracks.js';
import { formatDate } from '../utils.js';

function Profile() {
  const { user, updateProfile } = useAuth();
  const { t, lang } = useI18n();
  const [name, setName] = useState(user.name);
  const [state, setState] = useState(null);
  const save = async e => {
    e.preventDefault();
    setState('busy');
    try { await updateProfile({ name }); setState('ok'); setTimeout(() => setState(null), 2000); }
    catch (ex) { const m = t(`err.${ex.code || ex.message}`); setState(m.startsWith('err.') ? t('err.unknown') : m); }
  };
  return (
    <form onSubmit={save} className="card p-6">
      <h2 className="font-semibold">{t('dash.profile')}</h2>
      <div className="mt-4 space-y-3">
        <div><label className="label" htmlFor="pname">{t('dash.name')}</label><input id="pname" className="input" value={name} onChange={e => setName(e.target.value)} /></div>
        <div><label className="label">{t('dash.email')}</label><div className="input bg-slate-50 text-ink-mute">{user.email}</div></div>
        <div className="text-xs text-ink-mute">{t('dash.role', { role: user.role === 'teacher' ? t('dash.roleTeacher') : t('dash.roleStudent'), date: formatDate(user.createdAt, lang) })}</div>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <button className="btn-secondary" disabled={state === 'busy' || name.trim() === user.name}>{state === 'busy' ? <Spinner className="h-4 w-4" /> : t('dash.save')}</button>
        {state === 'ok' && <span className="text-sm text-emerald-700">{t('dash.saved')}</span>}
        {state && !['ok', 'busy'].includes(state) && <span className="text-sm text-red-600">{state}</span>}
      </div>
    </form>
  );
}

export default function Dashboard() {
  const { t, lang, courses } = useI18n();
  useTitle(t('titles.cabinet'));
  const { user } = useAuth();
  const open = courses.filter(c => c.status === 'open').map(c => ({ course: c, p: getCourseProgress(user.id, c) }));
  const started = open.filter(x => x.p.done > 0);
  const certs = open.filter(x => x.p.completedAt);
  // Mavzulardan iborat kurslar va yopilgan kursda olingan sertifikatlar
  const books = TRACKS.flatMap(x => x.books || []).map(b => ({ ...b, done: Math.min(docsStore(b.ns).doneTopics().length, b.topics), tasks: docsStore(b.ns).exercisesDone(), cert: docsStore(b.ns).savedCert() })).filter(b => b.done + b.tasks > 0);
  const moreCerts = [
    ...[['docs', '/python'], ['htmldocs', '/html-css'], ['jsdocs', '/javascript'], ['sqldocs', '/sql'], ['gitdocs', '/git']].map(([ns, base]) => ({ to: `${base}/sertifikat`, title: t(`${ns}.title`), at: docsStore(ns).savedCert() })).filter(c => c.at),
    ...ARCHIVE.map(c => ({ to: `/sertifikat/${c.slug}`, title: c.title[lang], at: archivedDate(user.id, c.slug) })).filter(c => c.at),
  ];
  const certList = [...certs.map(({ course, p }) => ({ to: `/sertifikat/${course.slug}`, title: course.title, at: p.completedAt })), ...moreCerts];
  const hasStarted = started.length + books.length > 0;
  const totalDone = open.reduce((s, x) => s + x.p.done, 0) + books.reduce((s, b) => s + b.done, 0);
  const tasks = open.reduce((s, x) => s + x.course.modules.flatMap(m => m.lessons).filter(l => ['sim', 'code', 'lab', 'arduino'].includes(l.type) && x.p.isDone(l.id)).length, 0) + books.reduce((s, b) => s + b.tasks, 0);

  return (
    <div className="container-lx py-10">
      <h1 className="text-3xl font-bold tracking-tight">{t('dash.hello', { name: user.name.split(' ')[0] })}</h1>
      <p className="mt-1 text-ink-mute">{hasStarted ? t('dash.continue') : t('dash.startFirst')}</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[['book', t('dash.stats')[0], totalDone], ['checkCircle', t('dash.stats')[1], tasks], ['award', t('dash.stats')[2], certList.length]].map(([ic, label, v]) => (
          <div key={label} className="card flex items-center gap-4 p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Icon name={ic} /></div>
            <div><div className="text-2xl font-bold">{v}</div><div className="text-sm text-ink-mute">{label}</div></div>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-8">
          <section>
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-xl font-bold">{t('dash.myCourses')}</h2>
              {hasStarted && <Link to="/kurslar" className="link text-sm">{t('dash.otherCourses')}</Link>}
            </div>
            <div className="mt-4 space-y-4">
              {books.map(b => (
                <div key={b.to} className="card flex flex-col gap-5 p-5 sm:flex-row sm:items-center">
                  <CourseIcon course={b} />
                  <div className="min-w-0 flex-1">
                    <Link to={b.to} className="font-semibold hover:text-brand-700">{t(`${b.ns}.title`)}</Link>
                    <div className="mt-2 flex items-center gap-3"><ProgressBar percent={Math.round((b.done / b.topics) * 100)} className="max-w-xs" /><span className="text-xs font-medium text-ink-mute">{b.done}/{b.topics}</span></div>
                  </div>
                  {b.cert
                    ? <Link to={`${b.to}/sertifikat`} className="btn-secondary"><Icon name="award" className="h-4 w-4" />{t('dash.cert')}</Link>
                    : <Link to={`${b.to}#davom`} className="btn-primary">{t('dash.continueBtn')}<Icon name="arrowRight" className="h-4 w-4" /></Link>}
                </div>
              ))}
              {!hasStarted && <EmptyState icon="book" title={t('dash.noCourses')} action={<Link to="/kurslar" className="btn-primary">{t('dash.pickCourse')}<Icon name="arrowRight" className="h-4 w-4" /></Link>}>{t('dash.noCoursesText')}</EmptyState>}
              {started.map(({ course, p }) => (
                <div key={course.slug} className="card flex flex-col gap-5 p-5 sm:flex-row sm:items-center">
                  <CourseIcon course={course} />
                  <div className="min-w-0 flex-1">
                    <Link to={`/kurslar/${course.slug}`} className="font-semibold hover:text-brand-700">{course.title}</Link>
                    <div className="mt-2 flex items-center gap-3"><ProgressBar percent={p.percent} className="max-w-xs" /><span className="text-xs font-medium text-ink-mute">{p.done}/{p.total}</span></div>
                    {p.nextLesson && <div className="mt-1.5 truncate text-xs text-ink-mute">{t('dash.next', { t: p.nextLesson.title })}</div>}
                  </div>
                  {p.completedAt
                    ? <Link to={`/sertifikat/${course.slug}`} className="btn-secondary"><Icon name="award" className="h-4 w-4" />{t('dash.cert')}</Link>
                    : !p.nextLesson ? <span className="badge bg-slate-100 text-ink-mute">{t('dash.moduleSoon')}</span>
                    : <Link to={`/kurslar/${course.slug}/dars/${p.nextLesson.id}`} className="btn-primary">{t('dash.continueBtn')}<Icon name="arrowRight" className="h-4 w-4" /></Link>}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold">{t('dash.certs')}</h2>
            <div className="mt-4">
              {certList.length ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {certList.map(c => (
                    <Link key={c.to} to={c.to} className="card flex items-center gap-4 p-5 hover:border-brand-200">
                      <Icon name="award" className="h-8 w-8 text-amber-500" />
                      <div><div className="font-semibold">{c.title}</div><div className="text-xs text-ink-mute">{formatDate(c.at, lang)}</div></div>
                    </Link>
                  ))}
                </div>
              ) : (
                <EmptyState icon="award" title={t('dash.noCerts')}>{t('dash.noCertsText')}</EmptyState>
              )}
            </div>
          </section>
        </div>

        <div className="min-w-0 space-y-6">
          <Profile />
          <div className="card p-6">
            <h2 className="font-semibold">{t('dash.practiceTitle')}</h2>
            <p className="mt-1.5 text-sm text-ink-mute">{t('dash.practiceText')}</p>
            <a href={LINKS.simulator} className="btn-secondary mt-4 w-full"><Icon name="play" className="h-4 w-4" />{t('dash.openSim')}</a>
          </div>
          {user.role === 'teacher' && (
            <div className="card border-brand-200 bg-brand-50/50 p-6">
              <h2 className="font-semibold">{t('dash.mentorTitle')}</h2>
              <p className="mt-1.5 text-sm text-ink-mute">{t('dash.mentorText')}</p>
              <Link to="/mentorlar" className="btn-primary mt-4 w-full">{t('dash.openGuide')}</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
