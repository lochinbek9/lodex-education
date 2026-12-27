import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/index.jsx';
import { toHtml } from '../lessons/python/markdown.js';
import NotFound from '../pages/NotFound.jsx';
import Icon from './Icon.jsx';
import { Spinner, useTitle } from './ui.jsx';

// O'qituvchi qo'llanmasi: kirishsiz ochiq, chop etsa bo'ladi. slug — kurs nomi, bo'lmasa "topilmadi" sahifasi
export default function Guide({ slug, load, back, backTitle }) {
  const { t, courses } = useI18n();
  const course = slug && courses.find(c => c.slug === slug);
  const [html, setHtml] = useState(null);
  const [failed, setFailed] = useState(false);
  useTitle(course ? `${t('kids.guidesTitle')}: ${course.title}` : t('titles.notFound'));
  useEffect(() => {
    if (!course) return undefined;
    let on = true;
    setHtml(null); setFailed(false);
    load(slug).then(md => { let n = 0; if (on) setHtml(toHtml(md).replace(/<h2[^>]*>/g, () => `<h2 id="m${++n}">`)); }).catch(() => on && setFailed(true));
    return () => { on = false; };
  }, [slug, !course]);
  // Matn keyin keladi: #m3 kabi havola bo'lsa, bo'limga shundan so'ng o'tiladi
  useEffect(() => { if (html && window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }); }, [html]);
  if (!course) return <NotFound />;
  const toc = [...(html || '').matchAll(/<h2 id="(m\d+)">(.*?)<\/h2>/g)];
  return (
    <div className="container-lx py-10">
      <article className="mx-auto max-w-3xl">
        <nav className="no-print text-sm text-ink-mute"><Link to={back} className="hover:text-ink">{backTitle}</Link></nav>
        <p className="mt-4 text-sm font-semibold text-brand-700">{t('kids.guidesTitle')}</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">{course.title}</h1>
        <div className="no-print mt-5 flex flex-wrap gap-3">
          <Link to={`/kurslar/${slug}`} className="btn-primary">{t('kids.openCourse')}<Icon name="arrowRight" className="h-4 w-4" /></Link>
          <button className="btn-secondary" onClick={() => window.print()} disabled={!html}><Icon name="printer" className="h-4 w-4" />{t('kids.print')}</button>
        </div>
        {failed && <p role="alert" className="mt-6 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">{t('docs.loadError')}</p>}
        {!html && !failed && <div className="mt-8"><Spinner /></div>}
        {html && <>
          <ol className="no-print mt-8 grid gap-x-6 gap-y-1.5 rounded-xl bg-slate-50 p-5 text-sm sm:grid-cols-2">{toc.map(([, id, title]) => <li key={id}><a className="link" href={`#${id}`} dangerouslySetInnerHTML={{ __html: title }} /></li>)}</ol>
          <div className="prose-lx mt-8 [&_h2]:scroll-mt-20" dangerouslySetInnerHTML={{ __html: html }} />
        </>}
      </article>
    </div>
  );
}
