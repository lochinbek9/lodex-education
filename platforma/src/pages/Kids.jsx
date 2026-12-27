import { Link, useParams } from 'react-router-dom';
import CourseCard from '../components/CourseCard.jsx';
import Guide from '../components/Guide.jsx';
import Icon from '../components/Icon.jsx';
import { useTitle } from '../components/ui.jsx';
import { learnerId } from '../api/guest.js';
import { getCourseProgress } from '../api/progress.js';
import { useAuth } from '../context/AuthContext.jsx';
import { BOOKS, GUIDES, loadGuide } from '../data/kids/books.js';
import { BOOK } from '../data/kids/loyihalar/index.js';
import { useI18n } from '../i18n/index.jsx';

function Book({ b }) {
  const { t } = useI18n();
  const title = t(`kids.${b.kind}`, { age: b.age });
  const href = `/kitoblar/${b.file}.pdf`;
  return (
    <li className="card flex gap-4 p-4">
      <img src={`/kitoblar/${b.file}.jpg`} alt="" width="339" height="480" loading="lazy" className="h-36 w-auto shrink-0 rounded-lg border border-slate-200" />
      <div className="flex min-w-0 flex-col">
        <h3 className="font-semibold leading-snug">{title}</h3>
        <p className="mt-1 text-sm text-ink-mute">{t('kids.pages', { n: b.pages, mb: String(b.mb).replace('.', ',') })}</p>
        <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-3 text-sm">
          <a className="link" href={href} target="_blank" rel="noreferrer" aria-label={`${t('kids.read')}: ${title}`}>{t('kids.read')}</a>
          <a className="link" href={href} download aria-label={`${t('kids.download')}: ${title}`}>{t('kids.download')}</a>
        </div>
      </div>
    </li>
  );
}

// Bolalar bo'limi: kurslar, o'qituvchi qo'llanmalari va kitoblar
export default function Kids() {
  const { t, courses } = useI18n();
  const { user } = useAuth();
  useTitle(t('tracks.bolalar.title'));
  const list = courses.filter(c => c.track === 'bolalar');
  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-b from-amber-50 to-white">
        <div className="container-lx py-12">
          <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">{t('tracks.bolalar.title')}</h1>
          <p className="mt-3 max-w-2xl leading-7 text-ink-soft">{t('kids.intro')}</p>
          {t('kids.langNote') && <p className="mt-2 text-sm text-ink-mute">ⓘ {t('kids.langNote')}</p>}
        </div>
      </section>
      <div className="container-lx space-y-14 py-12">
        <section aria-labelledby="k-courses">
          <h2 id="k-courses" className="text-2xl font-bold tracking-tight">{t('kids.coursesTitle')}</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {list.map(c => <CourseCard key={c.slug} course={c} progress={getCourseProgress(learnerId(user, c), c)} />)}
          </div>
        </section>
        <section aria-labelledby="k-projects" className="rounded-2xl border border-brand-200 bg-brand-50 p-6 sm:p-8">
          <h2 id="k-projects" className="text-2xl font-bold tracking-tight">{BOOK.title}</h2>
          <p className="mt-2 max-w-2xl leading-7 text-ink-soft">{t('projects.intro')}</p>
          <Link to="/bolalar/loyihalar" className="btn-primary mt-5">{t('projects.open')}<Icon name="arrowRight" className="h-4 w-4" /></Link>
        </section>
        <section aria-labelledby="k-guides">
          <h2 id="k-guides" className="text-2xl font-bold tracking-tight">{t('kids.guidesTitle')}</h2>
          <p className="mt-2 max-w-2xl text-ink-mute">{t('kids.guidesText')}</p>
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {GUIDES.map(g => (
              <li key={g}><Link to={`/bolalar/qollanma/${g}`} className="card flex items-center gap-3 p-5 font-semibold hover:text-brand-700">
                <Icon name="book" className="h-5 w-5 shrink-0 text-brand-600" /><span className="flex-1">{courses.find(c => c.slug === g).title}</span><Icon name="arrowRight" className="h-4 w-4" />
              </Link></li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="k-books">
          <h2 id="k-books" className="text-2xl font-bold tracking-tight">{t('kids.booksTitle')}</h2>
          <p className="mt-2 max-w-2xl text-ink-mute">{t('kids.booksText')}</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{BOOKS.map(b => <Book key={b.file} b={b} />)}</ul>
          <p className="mt-6 border-t border-slate-200 pt-6 text-sm leading-6 text-ink-mute">{t('kids.credit')}</p>
        </section>
      </div>
    </>
  );
}

export function KidsGuide() {
  const { slug } = useParams();
  const { t } = useI18n();
  return <Guide slug={GUIDES.includes(slug) && slug} load={loadGuide} back="/bolalar" backTitle={t('tracks.bolalar.title')} />;
}

KidsGuide.preload = ({ slug }) => loadGuide(slug);
