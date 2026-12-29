import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { marked } from 'marked';
import Icon from '../components/Icon.jsx';
import { ProgressBar, Spinner, useTitle } from '../components/ui.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { courseLessons, LESSON_TYPE } from '../data/courses.js';
import { useI18n } from '../i18n/index.jsx';
import { learnerId } from '../api/guest.js';
import { completeLesson, getCourseProgress } from '../api/progress.js';
import TextLesson from '../lessons/TextLesson.jsx';
import QuizLesson from '../lessons/QuizLesson.jsx';
import MatchLesson from '../lessons/MatchLesson.jsx';
import SimLesson from '../lessons/SimLesson.jsx';
import Explain from '../lessons/Explain.jsx';
import { hasExplain } from '../data/izoh/index.js';
import CodeLesson from '../lessons/CodeLesson.jsx';
import NotFound from './NotFound.jsx';

// Bolalar darslari mashqlari faqat kerak bo'lganda yuklanadi
const StoryLesson = lazy(() => import('../lessons/StoryLesson.jsx'));
const LabLesson = lazy(() => import('../lessons/LabLesson.jsx'));
const ArduinoLesson = lazy(() => import('../lessons/ArduinoLesson.jsx'));
const WordLesson = lazy(() => import('../lessons/WordLesson.jsx'));
const TurtleLesson = lazy(() => import('../lessons/TurtleLesson.jsx'));
const VIEWS = { turtle: TurtleLesson, text: TextLesson, quiz: QuizLesson, match: MatchLesson, sim: SimLesson, code: CodeLesson, story: StoryLesson, lab: LabLesson, arduino: ArduinoLesson, word: WordLesson };

function Sidebar({ course, lessons, progress, current, onNavigate }) {
  const { t } = useI18n();
  return (
    <nav className="space-y-5">
      {course.modules.map((m, mi) => (
        <div key={m.id}>
          <div className="px-3 text-xs font-semibold uppercase tracking-wide text-ink-mute">{mi + 1}. {m.title}</div>
          <ul className="mt-2 space-y-0.5">
            {lessons.filter(l => l.moduleId === m.id).map(l => {
              const done = progress.isDone(l.id), open = progress.isUnlocked(l.id), active = l.id === current;
              const inner = (
                <span className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm ${active ? 'bg-brand-50 font-semibold text-brand-800' : open ? 'text-ink-soft hover:bg-slate-100' : 'text-slate-400'}`}>
                  <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${done ? 'bg-emerald-500 text-white' : active ? 'border-2 border-brand-500' : 'border border-slate-300'}`}>
                    {done ? <Icon name="check" className="h-3 w-3" strokeWidth={3} /> : !open && <Icon name="lock" className="h-2.5 w-2.5" />}
                  </span>
                  <span className="truncate">{l.title}</span>
                </span>
              );
              return <li key={l.id} title={open ? l.title : t('lesson.lockedHint')}>{open ? <Link to={`/kurslar/${course.slug}/dars/${l.id}`} onClick={onNavigate}>{inner}</Link> : inner}</li>;
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export default function Lesson() {
  const { slug, lessonId } = useParams();
  const { t, findCourse } = useI18n();
  const course = findCourse(slug);
  const { user } = useAuth();
  const openAll = user?.role === 'teacher';
  const locked = useLocation().state?.locked;   // yopiq dars havolasidan shu yerga qaytarilgan
  const lessons = course ? courseLessons(course) : [];
  const idx = lessons.findIndex(l => l.id === lessonId);
  const lesson = lessons[idx];
  const [progress, setProgress] = useState(() => course && getCourseProgress(learnerId(user, course), course, openAll));
  const [busy, setBusy] = useState(false);
  const [justDone, setJustDone] = useState(false);
  const [menu, setMenu] = useState(false);
  const [content, setContent] = useState(null);   // dars matni alohida yuklanadi: { id, lesson } yoki { id, failed }
  useTitle(lesson?.title);

  useEffect(() => { setJustDone(false); setMenu(false); }, [lessonId]);
  useEffect(() => { if (course) setProgress(getCourseProgress(learnerId(user, course), course, openAll)); }, [course, user, lessonId]);

  // AI va Python darslari matni dars ochilganda keladi, qolgan kurslarniki kurs ichida
  useEffect(() => {
    if (!lesson?.load) return undefined;
    let on = true;
    lesson.load().then(l => on && setContent({ id: lesson.id, lesson: l })).catch(() => on && setContent({ id: lesson.id, failed: true }));
    return () => { on = false; };
  }, [lesson?.load]);

  const onComplete = useCallback(async result => {
    if (!course || !lesson) return;
    setBusy(true);
    const p = await completeLesson(learnerId(user, course), course, lesson.id, result, openAll);
    setProgress(p);
    setBusy(false);
    setJustDone(true);
  }, [course, lesson, user, openAll]);

  if (!course || course.status !== 'open' || !lesson) return <NotFound />;
  if (!progress.isUnlocked(lesson.id)) {
    const target = progress.nextLesson || lessons[0];
    return <Navigate to={`/kurslar/${course.slug}/dars/${target.id}`} state={{ locked: lesson.title }} replace />;
  }

  const View = VIEWS[lesson.type];
  const loaded = content?.id === lesson.id ? content : null;
  const full = lesson.load ? loaded?.lesson : lesson;
  const done = progress.isDone(lesson.id);
  const rec = progress.lessons[lesson.id];
  const best = lesson.type === 'sim' ? rec?.time : rec?.score;
  const prev = lessons[idx - 1], next = lessons[idx + 1];
  const nextOpen = next && progress.isUnlocked(next.id);
  const finished = !!progress.completedAt;
  // Kurs shu darsda tugaydi: keyingisi yo'q yoki qo'shimcha moduldan
  const isLast = !next || (!!course.optional?.includes(next.moduleId) && !course.optional.includes(lesson.moduleId));
  // Simulyator, Arduino stoli va Word darsida maydon kengroq bo'lishi uchun darslar ro'yxati yig'iladi
  const wide = ['sim', 'arduino', 'word'].includes(lesson.type);

  return (
    <div className={`${wide ? 'mx-auto w-full max-w-7xl px-4 sm:px-6' : 'container-lx lg:grid-cols-[280px_1fr]'} grid gap-6 py-6 lg:py-8`}>
      <aside className={wide ? 'no-print' : 'no-print lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto'}>
        <div className="card p-4">
          <div className={wide ? 'flex flex-wrap items-center gap-x-6 gap-y-3' : ''}>
            <Link to={`/kurslar/${course.slug}`} className="flex items-center gap-1.5 px-1 text-sm font-semibold hover:text-brand-700">
              <Icon name="arrowLeft" className="h-4 w-4" />{course.title}
            </Link>
            <div className={`px-1 ${wide ? 'w-48' : 'mt-3'}`}>
              <div className="mb-1.5 flex justify-between text-xs text-ink-mute"><span>{t('course.lessonsDone', { d: progress.done, t: progress.total })}</span><span>{progress.percent}%</span></div>
              <ProgressBar percent={progress.percent} />
            </div>
            <button className={`btn-secondary ${wide ? 'ml-auto' : 'mt-4 w-full lg:hidden'}`} onClick={() => setMenu(m => !m)}>
              <Icon name="menu" className="h-4 w-4" />{menu ? t('lesson.listClose') : t('lesson.listOpen')}
            </button>
          </div>
          <div className={`mt-5 ${menu ? 'block' : 'hidden'} ${wide ? '' : 'lg:block'}`}>
            <Sidebar course={course} lessons={lessons} progress={progress} current={lesson.id} onNavigate={() => setMenu(false)} />
          </div>
        </div>
      </aside>

      <section className="min-w-0">
        <div className="text-sm text-ink-mute">{lesson.moduleTitle} · {t('lesson.position', { i: idx + 1, n: lessons.length })}</div>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{lesson.title}</h1>
          <span className="badge bg-slate-100 text-ink-soft"><Icon name={LESSON_TYPE[lesson.type].icon} className="h-3.5 w-3.5" />{t(`lesson.types.${lesson.type}`)}</span>
          {done && <span className="badge bg-emerald-50 text-emerald-700"><Icon name="check" className="h-3.5 w-3.5" />{t('lesson.done')}</span>}
        </div>

        {locked && !justDone && <p className="mt-6 flex gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="status"><Icon name="lock" className="h-5 w-5 shrink-0" />{t('lesson.lockedNote', { title: locked })}</p>}

        {justDone && (
          <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
            <Icon name="checkCircle" className="h-7 w-7 text-emerald-600" />
            <div className="flex-1">
              <div className="font-semibold text-emerald-900">{finished && isLast ? t('lesson.courseDone') : t('lesson.lessonDone')}</div>
              <div className="text-sm text-emerald-800">
                {finished && isLast ? t('lesson.certReady') : next ? t('lesson.nextOpened', { title: next.title }) : t(course.upcoming?.length ? 'lesson.moduleSoon' : 'lesson.saved')}
              </div>
            </div>
            {finished && isLast
              ? <Link to={`/sertifikat/${course.slug}`} className="btn-primary"><Icon name="award" className="h-4 w-4" />{t('lesson.cert')}</Link>
              : next && <Link to={`/kurslar/${course.slug}/dars/${next.id}`} className="btn-primary">{t('lesson.nextLesson')}<Icon name="arrowRight" className="h-4 w-4" /></Link>}
          </div>
        )}

        {full?.goal && (
          <p className="mt-4 max-w-3xl border-l-4 border-brand-200 pl-4 leading-7 text-ink-soft">
            <b className="text-ink">{t('lesson.goal')}:</b> <span className="[&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1 [&_code]:font-mono [&_code]:text-[0.9em]" dangerouslySetInnerHTML={{ __html: marked.parseInline(full.goal) }} />
          </p>
        )}

        <div className="mt-6">
          {full && <Suspense fallback={<Spinner className="h-5 w-5" />}><View key={lesson.id} explain={hasExplain(course, lesson) ? <Explain slug={course.slug} lesson={lesson} /> : null} lesson={full} done={done} best={best} onComplete={onComplete} busy={busy} /></Suspense>}
          {!full && !loaded?.failed && <p className="flex items-center gap-2 text-sm text-ink-mute"><Spinner className="h-4 w-4" />{t('common.loading')}…</p>}
          {loaded?.failed && <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="alert">{t('docs.loadError')} <button className="link" onClick={() => window.location.reload()}>{t('crash.reload')}</button></div>}
        </div>

        <div className="no-print mt-10 flex items-center justify-between gap-4 border-t border-slate-200 pt-6">
          {prev ? <Link to={`/kurslar/${course.slug}/dars/${prev.id}`} className="btn-ghost"><Icon name="arrowLeft" className="h-4 w-4" /><span className="hidden sm:inline">{prev.title}</span><span className="sm:hidden">{t('lesson.prev')}</span></Link> : <span />}
          {next && (nextOpen
            ? <Link to={`/kurslar/${course.slug}/dars/${next.id}`} className="btn-secondary"><span className="hidden sm:inline">{next.title}</span><span className="sm:hidden">{t('lesson.next')}</span><Icon name="arrowRight" className="h-4 w-4" /></Link>
            : <span className="flex items-center gap-1.5 text-sm text-ink-mute"><Icon name="lock" className="h-4 w-4" />{t('lesson.lockedNext')}</span>)}
          {!next && finished && <Link to={`/sertifikat/${course.slug}`} className="btn-primary"><Icon name="award" className="h-4 w-4" />{t('lesson.cert')}</Link>}
        </div>
      </section>
    </div>
  );
}
