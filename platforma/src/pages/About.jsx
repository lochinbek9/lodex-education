import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { useTitle } from '../components/ui.jsx';
import { BRAND, FOUNDER, LINKS } from '../config.js';
import { useI18n } from '../i18n/index.jsx';

export default function About() {
  const { t } = useI18n();
  useTitle(t('titles.about'));
  const { hash, key } = useLocation();
  // Sayt pastidagi «Maxfiylik» havolasi shu bo'limga olib keladi
  useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' }); }, [hash, key]);
  return (
    <div className="container-lx max-w-3xl py-12">
      <h1 className="text-3xl font-bold tracking-tight">{t('about.title')}</h1>
      <div className="prose-lx mt-6">
        <p>{t('about.intro', { brand: `${BRAND.name} ${BRAND.suffix}` })}</p>
      </div>
      {FOUNDER.name && (
        <section aria-labelledby="asoschi" className="card mt-8 p-5 sm:p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
            <img src={FOUNDER.photo} alt={FOUNDER.name} width="480" height="600" className="h-60 w-48 shrink-0 rounded-xl object-cover" />
            <div>
              <p className="text-sm font-semibold text-brand-700">{t('about.founderRole')}</p>
              <h2 id="asoschi" className="mt-1 text-2xl font-bold tracking-tight">{FOUNDER.name}</h2>
              <p className="mt-1 font-medium text-ink">{t('about.founderJob')}</p>
              <p className="mt-3 leading-7 text-ink-soft">{t('about.founderText')}</p>
            </div>
          </div>
          <h3 className="mt-6 border-t border-slate-200 pt-5 font-semibold text-ink">{t('about.founderExpTitle')}</h3>
          <ul className="mt-3 space-y-3">
            {t('about.founderExp').map(([place, job, years]) => (
              <li key={place} className="leading-6 sm:flex sm:justify-between sm:gap-6">
                <span><b className="font-semibold text-ink">{place}</b><span className="block text-sm text-ink-soft">{job}</span></span>
                {years && <span className="shrink-0 text-sm text-ink-mute">{years}</span>}
              </li>
            ))}
          </ul>
          <h3 className="mt-6 font-semibold text-ink">{t('about.founderEduTitle')}</h3>
          <p className="mt-2 leading-7 text-ink-soft">{t('about.founderEdu')}</p>
        </section>
      )}
      <div className="prose-lx mt-8">
        <h2>{t('about.whyTitle')}</h2>
        <p>{t('about.why')}</p>
        <h2>{t('about.whatTitle')}</h2>
        <ul>{t('about.what').map(x => <li key={x}>{x}</li>)}</ul>
        <h2>{t('about.statusTitle')}</h2>
        <p>{t('about.status')}</p>
        <h2 id="maxfiylik" className="scroll-mt-20">{t('about.privacyTitle')}</h2>
        {t('about.privacy').map(x => <p key={x}>{x}</p>)}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/kurslar" className="btn-primary">{t('about.ctaCourses')}<Icon name="arrowRight" className="h-4 w-4" /></Link>
        <a href={LINKS.simulator} className="btn-secondary">{t('about.ctaSim')}</a>
      </div>
    </div>
  );
}
