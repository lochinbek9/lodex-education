import { Link, useLocation, useParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { CourseIcon, ProgressBar, useTitle } from '../components/ui.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { courseLessons, courseMinutes, LESSON_TYPE } from '../data/courses.js';
import { useI18n } from '../i18n/index.jsx';
import { learnerId } from '../api/guest.js';
import { extraLessons, getCourseProgress } from '../api/progress.js';
import NotFound from './NotFound.jsx';

export default function Course() {
  const { slug } = useParams();
  const { t, findCourse } = useI18n();
  const course = findCourse(slug);
  const { user } = useAuth();
  const { state } = useLocation();
  useTitle(course?.title);
  if (!course || course.status !== 'open') return <NotFound />;

  const lessons = courseLessons(course);
  const p = getCourseProgress(learnerId(user, course), course, user?.role === 'teacher');
  const hours = Math.max(1, Math.round(courseMinutes(course) / 60));
  const sims = lessons.filter(l => l.type === 'sim').length;
  const codes = lessons.filter(l => l.type === 'code' || l.type === 'turtle').length;
  const canStudy = !!user || !!course.guest;
  const upcoming = course.upcoming || [];
  const extra = extraLessons(course);
  const note = t('course.notes')[course.slug];
  const perks = t(upcoming.length ? 'course.perksSoon' : 'course.perks').map((x, i) => (i === 1 && course.kit ? t('course.perkKit') : x));
  if (course.guest && !user) perks.unshift(t('course.perkGuest'));
  const lessonUrl = l => `/kurslar/${course.slug}/dars/${l.id}`;

  let cta;
  if (!canStudy) cta = <Link to={`/royxatdan-otish?next=${encodeURIComponent(lessonUrl(lessons[0]))}`} className="btn-primary btn-lg w-full">{t('course.ctaFree')}<Icon name="arrowRight" className="h-4 w-4" /></Link>;
  else if (p.completedAt) cta = <Link to={`/sertifikat/${course.slug}`} className="btn-primary btn-lg w-full"><Icon name="award" className="h-4 w-4" />{t('course.ctaCert')}</Link>;
  else if (!p.nextLesson) cta = <p className="flex gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-900"><Icon name="checkCircle" className="h-5 w-5 shrink-0" />{t('lesson.moduleSoon')}</p>;
  else cta = <Link to={lessonUrl(p.nextLesson)} className="btn-primary btn-lg w-full">{p.done ? t('course.ctaContinue') : t('course.ctaBegin')}<Icon name="arrowRight" className="h-4 w-4" /></Link>;

  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-b from-brand-50/60 to-white">
        <div className="container-lx py-10">
          <nav className="text-sm text-ink-mute"><Link to="/kurslar" className="hover:text-ink">{t('course.breadcrumb')}</Link> <span className="mx-1">/</span> <span className="text-ink-soft">{course.title}</span></nav>
          {state?.certLocked && !p.completedAt && <p className="mt-4 flex gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="status"><Icon name="lock" className="h-5 w-5 shrink-0" />{t('course.certLocked')}</p>}
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_340px]">
            <div>
              <div className="flex items-center gap-4">
                <CourseIcon course={course} size="h-14 w-14" />
                <div>
                  <h1 className="text-3xl font-bold tracking-tight">{course.title}</h1>
                  <p className="mt-1 text-ink-mute">{course.subtitle}</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
                <span className="flex items-center gap-1.5"><Icon name="layers" className="h-4 w-4 text-ink-mute" />{course.level}</span>
                <span className="flex items-center gap-1.5"><Icon name="book" className="h-4 w-4 text-ink-mute" />{t('units.modules', { n: course.modules.length })}, {extra ? t('units.lessonsExtra', { n: lessons.length - extra, x: extra }) : t('units.lessons', { n: lessons.length })}</span>
                {sims > 0 && <span className="flex items-center gap-1.5"><Icon name="robot" className="h-4 w-4 text-ink-mute" />{t('units.simTasks', { n: sims })}</span>}
                {codes > 0 && <span className="flex items-center gap-1.5"><Icon name="code" className="h-4 w-4 text-ink-mute" />{t('units.codeTasks', { n: codes })}</span>}
                <span className="flex items-center gap-1.5"><Icon name="clock" className="h-4 w-4 text-ink-mute" />{t('units.hours', { n: hours })}</span>
              </div>
              {note && <p className="mt-5 max-w-2xl rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-sm leading-6 text-ink-soft">{note.text} <Link to={note.to} className="link">{note.link}</Link>.</p>}
            </div>
            <div className="card p-5 lg:row-span-2">
              {canStudy && p.done > 0 && (
                <div className="mb-4">
                  <div className="mb-1.5 flex justify-between text-sm"><span className="font-medium">{t('common.progress')}</span><span className="text-ink-mute">{t('course.lessonsDone', { d: p.done, t: p.total })}</span></div>
                  <ProgressBar percent={p.percent} />
                </div>
              )}
              {cta}
              <ul className="mt-5 space-y-2 text-sm text-ink-soft">
                {perks.map(x => <li key={x} className="flex gap-2"><Icon name="check" className="h-5 w-5 shrink-0 text-emerald-600" />{x}</li>)}
              </ul>
              {course.guest && !user && p.done > 0 && <p className="mt-4 border-t border-slate-200 pt-4 text-xs leading-5 text-ink-mute">{t('course.guestNote')} <Link to={`/royxatdan-otish?next=${encodeURIComponent(`/kurslar/${course.slug}`)}`} className="link">{t('course.guestLink')}</Link>.</p>}
            </div>
          </div>
        </div>
      </section>

      <div className="container-lx grid gap-10 py-10 lg:grid-cols-[1fr_340px]">
        <div>
          {/* Tavsif va natijalar ixtiyoriy: kursda bo'lmasa, bo'lim ko'rsatilmaydi */}
          {course.description && (
            <div className="mb-10">
              <h2 className="text-xl font-bold">{t('course.about')}</h2>
              <div className="mt-3 space-y-3 leading-7 text-ink-soft">{String(course.description).split('\n\n').map((p, i) => <p key={i}>{p}</p>)}</div>
            </div>
          )}

          {course.outcomes?.length > 0 && (
            <div className="mb-10">
              <h2 className="text-xl font-bold">{t('course.outcomes')}</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {course.outcomes.map(o => (
                  <li key={o} className="flex gap-2.5 rounded-xl border border-slate-200 p-3.5 text-sm text-ink-soft"><Icon name="checkCircle" className="h-5 w-5 shrink-0 text-brand-600" />{o}</li>
                ))}
              </ul>
            </div>
          )}

          <h2 className="text-xl font-bold">{t('course.program')}</h2>
          <div className="mt-4 space-y-4">
            {course.modules.map((m, mi) => {
              const ml = lessons.filter(l => l.moduleId === m.id);
              const mdone = ml.filter(l => p.isDone(l.id)).length;
              return (
                <div key={m.id} className="card overflow-hidden">
                  <div className="flex items-center justify-between gap-4 border-b border-slate-100 bg-slate-50 px-5 py-3.5">
                    <div>
                      <h3 className="font-semibold">{t('course.module', { n: mi + 1, title: m.title })}</h3>
                      {course.optional?.includes(m.id) && <p className="mt-0.5 text-xs text-ink-mute">{t('course.extra')}. {t('course.extraNote')}</p>}
                    </div>
                    <span className="text-xs font-medium text-ink-mute">{canStudy ? `${mdone}/${ml.length}` : t('units.lessons', { n: ml.length })}</span>
                  </div>
                  <ul className="divide-y divide-slate-100">
                    {ml.map(l => {
                      const done = p.isDone(l.id), open = canStudy && p.isUnlocked(l.id);
                      const row = (
                        <div className={`flex items-center gap-3 px-5 py-3 text-sm ${open ? 'hover:bg-slate-50' : ''}`}>
                          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${done ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-ink-mute'}`}>
                            <Icon name={done ? 'check' : LESSON_TYPE[l.type].icon} className="h-4 w-4" />
                          </span>
                          <span className={`flex-1 ${open ? 'text-ink' : 'text-ink-mute'}`}>{l.title}</span>
                          <span className="hidden text-xs text-ink-mute sm:block">{t(`lesson.types.${l.type}`)} · {t('units.minutes', { n: l.minutes })}</span>
                          {canStudy && !open && <Icon name="lock" className="h-4 w-4 text-slate-400" />}
                        </div>
                      );
                      return <li key={l.id} title={canStudy && !open ? t('lesson.lockedHint') : undefined}>{open ? <Link to={lessonUrl(l)}>{row}</Link> : row}</li>;
                    })}
                  </ul>
                </div>
              );
            })}
            {upcoming.map((title, i) => (
              <div key={title} className="flex items-center justify-between gap-4 rounded-2xl border border-dashed border-slate-300 px-5 py-3.5">
                <h3 className="font-semibold text-ink-mute">{t('course.module', { n: course.modules.length + i + 1, title })}</h3>
                <span className="badge shrink-0 bg-slate-100 text-ink-mute">{t('common.soon')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
