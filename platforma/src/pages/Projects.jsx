import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { Spinner, useTitle } from '../components/ui.jsx';
import { BOOK, PROJECTS, loadProject } from '../data/kids/loyihalar/index.js';
import { parseProject } from '../data/kids/loyihalar/render.js';
import { useI18n } from '../i18n/index.jsx';
import RunBlock from '../lessons/python/RunBlock.jsx';
import { stopPython } from '../lessons/python/runner.js';
import NotFound from './NotFound.jsx';

const pdf = `/kitoblar/${BOOK.file}.pdf`;

function useText(slug) {
  const [state, setState] = useState({});
  useEffect(() => {
    if (!slug) return undefined;
    let on = true;
    setState({});
    loadProject(slug).then(md => on && setState({ doc: parseProject(md) })).catch(() => on && setState({ failed: true }));
    return () => { on = false; };
  }, [slug]);
  return state;
}

function Status({ doc, failed }) {
  const { t } = useI18n();
  if (failed) return <p role="alert" className="mt-6 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">{t('docs.loadError')}</p>;
  return doc ? null : <div className="mt-8"><Spinner /></div>;
}

const Html = ({ html }) => <div className="prose-lx" dangerouslySetInnerHTML={{ __html: html }} />;

// Kitob muqovasi va loyihalar ro'yxati
export default function Projects() {
  const { t } = useI18n();
  const { doc, failed } = useText('kirish');
  useTitle(BOOK.title);
  return (
    <div className="container-lx py-10">
      <div className="mx-auto max-w-4xl">
        <nav className="text-sm text-ink-mute"><Link to="/bolalar" className="hover:text-ink">{t('tracks.bolalar.title')}</Link></nav>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{BOOK.title}</h1>
        <p className="mt-3 max-w-2xl leading-7 text-ink-soft">{t('projects.intro')}</p>
        {t('kids.langNote') && <p className="mt-2 text-sm text-ink-mute">ⓘ {t('kids.langNote')}</p>}
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to={`/bolalar/loyihalar/${PROJECTS[0].slug}`} className="btn-primary">{t('projects.start')}<Icon name="arrowRight" className="h-4 w-4" /></Link>
          <a href={pdf} target="_blank" rel="noreferrer" className="btn-secondary"><Icon name="book" className="h-4 w-4" />{t('projects.pdf')}</a>
        </div>
        {[1, 2, 3].map(part => (
          <section key={part} className="mt-10" aria-labelledby={`qism-${part}`}>
            <h2 id={`qism-${part}`} className="text-xl font-bold tracking-tight">{t(`projects.part${part}`)}</h2>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2">
              {PROJECTS.map((p, i) => p.part === part && (
                <li key={p.slug}>
                  <Link to={`/bolalar/loyihalar/${p.slug}`} className="card flex h-full gap-4 p-5 hover:border-brand-500">
                    <span className="text-2xl font-bold text-brand-600">{i + 1}</span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-ink">{p.title}</span>
                      <span className="mt-1 block text-sm leading-6 text-ink-soft">{p.about}</span>
                      <span className="mt-2 block text-sm text-ink-mute">{p.minutes ? `${t('projects.minutes', { n: p.minutes })}, ` : ''}{p.tool}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
        <section className="mt-12 max-w-3xl border-t border-slate-200 pt-8" aria-labelledby="foydalanish">
          <h2 id="foydalanish" className="text-xl font-bold tracking-tight">{t('projects.how')}</h2>
          <Status doc={doc} failed={failed} />
          {doc && <div className="mt-4"><Html html={doc.parts[0].html} /></div>}
        </section>
      </div>
    </div>
  );
}

function Body({ doc }) {
  const { t } = useI18n();
  const [busy, setBusy] = useState(false);
  return (
    <>
      {doc.parts.map((p, i) => (p.code
        ? <RunBlock key={i} code={p.code} out={p.out} busy={busy} setBusy={setBusy} />
        : <Html key={i} html={p.html} />))}
      <details className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-5">
        <summary className="cursor-pointer font-semibold text-ink">{t('projects.teacher')}</summary>
        <div className="mt-4"><Html html={doc.teacher} /></div>
      </details>
    </>
  );
}

export function Project() {
  const { slug } = useParams();
  const { t } = useI18n();
  const i = PROJECTS.findIndex(p => p.slug === slug), p = PROJECTS[i];
  const { doc, failed } = useText(p?.slug);
  useTitle(p ? `${p.title} — ${BOOK.title}` : t('titles.notFound'));
  useEffect(() => () => stopPython(), [slug]);
  if (!p) return <NotFound />;
  const prev = PROJECTS[i - 1], next = PROJECTS[i + 1];
  return (
    <div className="container-lx py-10">
      <article className="mx-auto max-w-3xl">
        <nav className="no-print text-sm text-ink-mute"><Link to="/bolalar/loyihalar" className="hover:text-ink">{BOOK.title}</Link></nav>
        <p className="mt-4 text-sm font-semibold text-brand-700">{t('projects.nth', { n: i + 1 })}</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">{p.title}</h1>
        <p className="mt-2 text-sm text-ink-mute">{t(`projects.part${p.part}`)}, {p.minutes ? `${t('projects.minutes', { n: p.minutes })}, ` : ''}{p.tool}</p>
        <button className="no-print btn-secondary mt-5" onClick={() => window.print()} disabled={!doc}><Icon name="printer" className="h-4 w-4" />{t('kids.print')}</button>
        <div className="mt-8"><Status doc={doc} failed={failed} />{doc && <Body key={slug} doc={doc} />}</div>
        <div className="no-print mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
          {prev ? <Link to={`/bolalar/loyihalar/${prev.slug}`} className="btn-ghost"><Icon name="arrowLeft" className="h-4 w-4" />{prev.title}</Link> : <span />}
          {next ? <Link to={`/bolalar/loyihalar/${next.slug}`} className="btn-primary">{next.title}<Icon name="arrowRight" className="h-4 w-4" /></Link>
            : <Link to="/bolalar/loyihalar" className="btn-primary">{t('projects.all')}</Link>}
        </div>
      </article>
    </div>
  );
}
