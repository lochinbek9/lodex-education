import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import BookCard from '../components/BookCard.jsx';
import CourseCard from '../components/CourseCard.jsx';
import Icon from '../components/Icon.jsx';
import { SearchField } from '../components/SearchButton.jsx';
import TrackExtra from '../components/TrackExtra.jsx';
import { useTitle } from '../components/ui.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { TRACKS } from '../data/tracks.js';
import { useI18n } from '../i18n/index.jsx';
import { learnerId } from '../api/guest.js';
import { getCourseProgress } from '../api/progress.js';

export default function Catalog() {
  const { t, courses } = useI18n();
  useTitle(t('titles.courses'));
  const { user } = useAuth();
  const { hash, key } = useLocation();
  // /kurslar#ai kabi havola tegishli yo'nalishga olib boradi
  useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' }); }, [hash, key]);

  return (
    <div className="container-lx py-12">
      <h1 className="text-3xl font-bold tracking-tight">{t('catalog.title')}</h1>
      <p className="mt-2 max-w-2xl text-ink-mute">{t('catalog.sub')} <Link to="/qayerdan-boshlayman" className="link">{t('path.title')}</Link></p>
      <SearchField className="mt-6 max-w-2xl" />
      {TRACKS.map(tr => (
        <section key={tr.id} id={tr.id} className="scroll-mt-20 pt-12" aria-labelledby={`h-${tr.id}`}>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
            <div className="max-w-2xl">
              <h2 id={`h-${tr.id}`} className="flex items-center gap-3 text-2xl font-bold tracking-tight">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${tr.color} text-white`}><Icon name={tr.icon} /></span>
                {t(`tracks.${tr.id}.title`)}
              </h2>
              <p className="mt-2 text-ink-mute">{t(`tracks.${tr.id}.text`)}</p>
            </div>
            {tr.extras && <div className="flex flex-wrap gap-3">{tr.extras.map(x => <TrackExtra key={x.label} item={x} className="btn-secondary" />)}</div>}
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tr.books?.map(b => <BookCard key={b.to} book={b} />)}
            {courses.filter(c => c.track === tr.id).map(c => <CourseCard key={c.slug} course={c} progress={c.status === 'open' ? getCourseProgress(learnerId(user, c), c) : null} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
