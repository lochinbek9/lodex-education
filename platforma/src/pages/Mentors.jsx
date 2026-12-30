import { Link, useParams } from 'react-router-dom';
import Guide from '../components/Guide.jsx';
import Icon from '../components/Icon.jsx';
import { useTitle } from '../components/ui.jsx';
import { LINKS } from '../config.js';
import { GUIDES } from '../data/kids/books.js';
import { MENTOR_GUIDES, loadMentorGuide } from '../data/mentor/index.js';
import { TRACKS } from '../data/tracks.js';
import { useI18n } from '../i18n/index.jsx';

// Yo'nalish bo'yicha: qo'llanmalar (guides — kurs slug'i va manzili) va dars o'tishda kerak bo'ladigan sahifalar
const guide = slug => ({ slug, to: `/mentorlar/qollanma/${slug}` });
const MATERIALS = {
  ai: { guides: [guide('ai-noldan')], more: [{ key: 'aiCourse', to: '/kurslar/ai-noldan' }] },
  bolalar: { guides: GUIDES.map(slug => ({ slug, to: `/bolalar/qollanma/${slug}` })), more: [{ key: 'projects', to: '/bolalar/loyihalar' }, { key: 'books', to: '/bolalar' }] },
  dasturlash: { guides: [{ ...guide('python'), title: 'docs.title' }], more: [{ key: 'pyDocs', to: '/python' }, { key: 'htmlDocs', to: '/html-css' }, { key: 'jsDocs', to: '/javascript' }, { key: 'sqlDocs', to: '/sql' }, { key: 'gitDocs', to: '/git' }] },
  robototexnika: { guides: [{ key: 'robotGuide', href: LINKS.mentorGuide }], more: [{ key: 'robotCourses', to: '/kurslar#robototexnika' }, { key: 'simulator', href: LINKS.simulator }] },
};

const Go = ({ item, className, children }) => (item.to ? <Link to={item.to} className={className}>{children}</Link> : <a href={item.href} className={className}>{children}</a>);

export default function Mentors() {
  const { t, courses } = useI18n();
  useTitle(t('nav.mentors'));
  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-b from-brand-50 to-white">
        <div className="container-lx py-12">
          <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">{t('nav.mentors')}</h1>
          <p className="mt-3 max-w-2xl leading-7 text-ink-soft">{t('mentors.intro')}</p>
          {t('mentors.langNote') && <p className="mt-2 text-sm text-ink-mute">ⓘ {t('mentors.langNote')}</p>}
        </div>
      </section>
      <div className="container-lx divide-y divide-slate-200">
        {TRACKS.filter(track => MATERIALS[track.id]).map(track => {
          const { guides, more } = MATERIALS[track.id];
          return (
            <section key={track.id} id={track.id} aria-labelledby={`mentor-${track.id}`} className="grid scroll-mt-20 gap-6 py-10 lg:grid-cols-[18rem_1fr] lg:gap-10">
              <div>
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white ${track.color}`}><Icon name={track.icon} className="h-6 w-6" /></span>
                <h2 id={`mentor-${track.id}`} className="mt-4 text-xl font-bold leading-snug tracking-tight">{t(`tracks.${track.id}.title`)}</h2>
                <p className="mt-2 text-sm leading-6 text-ink-mute">{t(`mentors.about.${track.id}`)}</p>
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-ink-mute">{t('mentors.guides')}</h3>
                <ul className={`mt-3 grid gap-3 ${guides.length > 1 ? 'sm:grid-cols-2' : ''}`}>
                  {guides.map(g => (
                    <li key={g.slug || g.key}><Go item={g} className="card flex h-full items-center gap-3 p-5 font-semibold hover:text-brand-700">
                      <Icon name="book" className="h-5 w-5 shrink-0 text-brand-600" /><span className="min-w-0 flex-1">{g.title ? t(g.title) : g.slug ? courses.find(c => c.slug === g.slug).title : t(`mentors.${g.key}`)}</span><Icon name="arrowRight" className="h-4 w-4 shrink-0" />
                    </Go></li>
                  ))}
                </ul>
                <h3 className="mt-6 text-sm font-semibold text-ink-mute">{t('mentors.more')}</h3>
                <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2">{more.map(m => <li key={m.key}><Go item={m} className="link">{t(`mentors.${m.key}`)}</Go></li>)}</ul>
              </div>
            </section>
          );
        })}
        <section aria-labelledby="mentor-know" className="py-10">
          <h2 id="mentor-know" className="text-xl font-bold tracking-tight">{t('mentors.knowTitle')}</h2>
          <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 leading-7 text-ink-soft">{t('mentors.know').map(x => <li key={x}>{x}</li>)}</ul>
        </section>
      </div>
    </>
  );
}

export function MentorGuide() {
  const { slug } = useParams();
  const { t } = useI18n();
  return <Guide slug={MENTOR_GUIDES.includes(slug) && slug} load={loadMentorGuide} back="/mentorlar" backTitle={t('nav.mentors')} />;
}

MentorGuide.preload = ({ slug }) => loadMentorGuide(slug);
