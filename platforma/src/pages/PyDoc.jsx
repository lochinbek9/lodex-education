import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import LessonVideo from '../components/LessonVideo.jsx';
import { Spinner, useTitle } from '../components/ui.jsx';
import { GIT_BOOK, HTML_BOOK, JS_BOOK, PY_BOOK, SQL_BOOK } from '../data/books.js';
import { parseTopic } from '../data/pydocs/parse.js';
import { QUIZ_PASS } from '../api/docs.js';
import { read, remove, write } from '../api/client.js';
import { useI18n } from '../i18n/index.jsx';
import { useText } from '../text.js';
import PyTutor from '../lessons/python/PyTutor.jsx';
import AiHelp from '../lessons/python/AiHelp.jsx';
import PyEditor from '../lessons/python/PyEditor.jsx';
import RunResult from '../lessons/python/RunResult.jsx';
import { toHtml, toInline } from '../lessons/python/markdown.js';
import { Baza } from '../lessons/sql/SqlTable.jsx';
import { GitExample, Screen, State, useTerminal } from '../lessons/git/GitTerminal.jsx';
import { check, parseSteps } from '../lessons/git/book.js';
import PageFrame from '../lessons/js/PageFrame.jsx';
import NotFound from './NotFound.jsx';

// Qaysi darslik ochiq: Python, HTML yoki JavaScript
const Book = createContext(PY_BOOK);
const useBook = () => useContext(Book);

function Sidebar({ current, done }) {
  const { SECTIONS, base, ns, store: { quizBest } } = useBook();
  const { t } = useI18n();
  const [q, setQ] = useState('');
  const active = useRef(null);
  // Sahifa almashganda ro'yxat joriy mavzu ko'rinadigan joyga suriladi (sahifaning o'zi emas)
  useEffect(() => {
    const box = active.current?.closest('aside');
    if (box) box.scrollTop = active.current.offsetTop - box.clientHeight / 2;
  }, []);
  const hit = x => `${x.title} ${x.about} ${x.slug}`.toLowerCase().includes(q.trim().toLowerCase());
  const groups = SECTIONS.map(s => ({ ...s, topics: s.topics.filter(hit) })).filter(s => s.topics.length);
  return (
    <nav aria-label={t(`${ns}.title`)}>
      <input type="search" className="input" value={q} onChange={e => setQ(e.target.value)} placeholder={t('docs.search')} aria-label={t('docs.search')} />
      {!groups.length && <p className="mt-4 text-sm text-ink-mute">{t('docs.nothing')}</p>}
      {groups.map(s => (
        <div key={s.id} className="mt-5">
          <div className="px-3 text-sm font-semibold text-ink">{s.title}</div>
          <ul className="mt-1.5">
            {s.topics.map(x => (
              <li key={x.slug}>
                <Link ref={x.slug === current ? active : undefined} to={`${base}/${x.slug}`} aria-current={x.slug === current ? 'page' : undefined}
                  className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm ${x.slug === current ? 'bg-brand-50 font-semibold text-brand-800' : 'text-ink-soft hover:bg-slate-100'}`}>
                  <span className="min-w-0 flex-1">{x.title}</span>
                  {done.includes(x.slug) && <Icon name="check" className="h-4 w-4 shrink-0 text-emerald-600" />}
                </Link>
              </li>
            ))}
            {!q.trim() && (
              <li>
                <Link to={`${base}/test/${s.id}`} className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm text-brand-700 hover:bg-slate-100">
                  <span className="min-w-0 flex-1">{t(s.exam ? 'docs.quiz.exam' : 'docs.quiz.title')}</span>
                  {quizBest(s.id) >= QUIZ_PASS && <Icon name="check" className="h-4 w-4 shrink-0 text-emerald-600" />}
                </Link>
              </li>
            )}
          </ul>
        </div>
      ))}
    </nav>
  );
}

// Kod bitta oqimda ishlaydi, shuning uchun bir vaqtda sahifada faqat bitta oyna ishga tushadi
function useRunner(id, active, setActive) {
  const book = useBook();
  const [status, setStatus] = useState('idle');   // idle | loading | running
  const [res, setRes] = useState(null);
  const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  const run = async ({ src, checks = '', stdin = '', solution }) => {
    if (active) return null;
    setActive(id); setStatus('loading'); setRes(null);
    const r = await book.run({ src, checks, stdin, solution, onStart: () => alive.current && setStatus('running') });
    if (!alive.current) return null;
    setActive(null); setStatus('idle'); setRes({ ...r, check: !!checks || solution != null, src });
    return r;
  };
  return { status, res, setRes, run, mine: status !== 'idle', blocked: !!active };
}

function Busy({ status }) {
  const { t } = useI18n();
  const { lang } = useBook();
  return <p className="flex items-center gap-2 text-sm text-ink-mute"><Spinner className="h-4 w-4" />{t(status === 'loading' && lang === 'python' ? 'code.loading' : 'code.running')}</p>;
}

function Example({ part, slug, id, active, setActive }) {
  const { t } = useI18n();
  const book = useBook();
  const [page, setPage] = useState(null);         // sahifa oynasida ishlayotgan kod: { code, n }
  const [code, setCode] = useState(part.code);
  const r = useRunner(id, active, setActive);
  const go = () => (part.page ? setPage(p => ({ code, n: (p?.n || 0) + 1 })) : r.run({ src: code, stdin: part.stdin ?? '' }));
  return (
    <div className="my-5">
      <div className="overflow-hidden rounded-xl border border-slate-200">
        <PyEditor value={code} onChange={setCode} onRun={go} label={t(`${book.ns === 'docs' ? 'code' : book.ns}.editor`)} {...book.editor(part.lang)} />
        <div className="flex flex-wrap items-center gap-1 border-t border-slate-200 bg-slate-50 p-2">
          <button className="btn-secondary !py-1.5" onClick={go} disabled={r.blocked}><Icon name="play" className="h-4 w-4" />{t('code.run')}</button>
          {r.mine && <button className="btn-ghost !py-1.5" onClick={book.stop}>{t('code.stop')}</button>}
          {code !== part.code && !r.mine && <button className="btn-ghost !py-1.5" onClick={() => { setCode(part.code); r.setRes(null); setPage(null); }}><Icon name="refresh" className="h-4 w-4" />{t('code.reset')}</button>}
          {part.stdin != null && <span className="ml-auto px-2 text-xs text-ink-mute">{t('docs.stdin')}: <code className="font-mono">{part.stdin.split('\n').join(' ⏎ ')}</code></span>}
        </div>
      </div>
      <div aria-live="polite">{(r.mine || r.res) && <div className="mt-3">{r.mine ? <Busy status={r.status} /> : <RunResult res={r.res} lang={book.lang} />}</div>}</div>
      {page && <div className="relative mt-3"><PageFrame key={page.n} code={page.code} lang={part.lang} height={part.height} sized={part.sized} guard={book.guard} /></div>}
      {book.ai && <AiHelp className="mt-2" slug={slug} code={code} res={r.res} />}
    </div>
  );
}

function ExerciseTitle({ id, index, total, passed }) {
  const { t } = useI18n();
  return (
    <h2 id={id} className="flex items-center gap-2 text-xl font-bold text-ink">
      {t('docs.exercise')}{total > 1 && ` ${index + 1}`}
      {passed && <span className="text-emerald-600" title={t('docs.done')}><Icon name="checkCircle" /><span className="sr-only">{t('docs.done')}</span></span>}
    </h2>
  );
}

// Maslahatlar birma-bir ochiladi, yechim alohida tugmada
function Help({ topic, paint, rich }) {
  const { t } = useI18n();
  const [hints, setHints] = useState(0);
  const [solution, setSolution] = useState(false);
  return (
    <>
      <div className="mt-4 flex flex-wrap gap-2">
        <button className="btn-secondary" onClick={() => setHints(h => h + 1)} disabled={hints >= topic.hints.length}>
          <Icon name="bulb" className="h-4 w-4" />{hints === 0 ? t('sim.hintFirst') : hints < topic.hints.length ? t('sim.hintMore') : t('sim.hintNone')}
        </button>
        <button className="btn-ghost" onClick={() => setSolution(s => !s)} aria-expanded={solution}>{t(solution ? 'code.solutionHide' : 'code.solutionShow')}</button>
      </div>
      {hints > 0 && (
        <ol className="mt-4 space-y-2">
          {topic.hints.slice(0, hints).map((h, i) => <li key={i} className="flex gap-3 rounded-xl bg-amber-50 px-4 py-2.5 text-sm text-amber-900"><span className="font-bold">{i + 1}.</span>{rich ? <span className="hint-text" dangerouslySetInnerHTML={{ __html: toInline(h) }} /> : <span>{h}</span>}</li>)}
        </ol>
      )}
      {solution && <div className="prose-lx mt-4"><pre><code dangerouslySetInnerHTML={{ __html: paint(topic.solution) }} /></pre></div>}
    </>
  );
}

function Exercise({ topic, slug, index, total, passed, active, setActive, onDone }) {
  const { t } = useI18n();
  const book = useBook();
  const key = book.store.at(`code:${slug}${index ? `:${index}` : ''}`);
  const id = index ? `mashq-${index + 1}` : 'mashq';
  const [code, setCode] = useState(() => read(key, null) ?? topic.starter);
  const [frame, setFrame] = useState(null);       // HTML mashq sahifasi: { code, n, check }
  const r = useRunner(id, active, setActive);
  const lang = topic.page ? 'html' : undefined;
  const change = v => { setCode(v); write(key, v); };
  const reset = () => { setCode(topic.starter); remove(key); r.setRes(null); setFrame(null); };
  const show = check => setFrame(f => ({ code, n: (f?.n || 0) + 1, check }));
  // Tekshiruv sahifani o'zgartirib qo'yadi, shuning uchun undan keyin sahifa toza holatda qayta ochiladi
  const checked = res => { r.setRes({ ...res, check: true, page: true }); show(false); if (res.passed) onDone(); };
  const go = async check => {
    if (topic.page) { r.setRes(null); show(check); return; }
    const out = await r.run({ src: code, checks: check ? topic.checks : '', stdin: topic.stdin ?? '', solution: check && book.lang === 'sql' ? topic.solution : undefined });
    if (check && out?.passed) onDone();
  };
  return (
    <section className="mt-12" aria-labelledby={id}>
      <ExerciseTitle id={id} index={index} total={total} passed={passed} />
      <div className="prose-lx mt-3" dangerouslySetInnerHTML={{ __html: toHtml(topic.task) }} />
      {book.lang === 'sql' && <div className="mt-4"><Baza /></div>}
      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 shadow-card">
        <PyEditor className="h-72 sm:h-80" value={code} onChange={change} onRun={() => go(false)} label={t(`${book.ns === 'docs' ? 'code' : book.ns}.editor`)} {...book.editor(lang)} />
        <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 bg-slate-50 p-3">
          <button className="btn-secondary" onClick={() => go(false)} disabled={r.blocked}><Icon name="play" className="h-4 w-4" />{t('code.run')}</button>
          <button className="btn-primary" onClick={() => go(true)} disabled={r.blocked}><Icon name="check" className="h-4 w-4" />{t('code.check')}</button>
          {r.mine && <button className="btn-ghost" onClick={book.stop}>{t('code.stop')}</button>}
          <button className="btn-ghost sm:ml-auto" onClick={reset} disabled={r.mine}><Icon name="refresh" className="h-4 w-4" />{t('code.reset')}</button>
        </div>
      </div>
      <div aria-live="polite">{(r.mine || r.res) && <div className="mt-4">{r.mine ? <Busy status={r.status} /> : <RunResult res={r.res} lang={book.lang} />}</div>}</div>
      {frame && <div className="relative mt-4"><PageFrame key={frame.n} code={frame.code} lang="html" height={topic.page.height} sized={topic.page.sized} checks={frame.check ? topic.checks : ''} onResult={checked} guard={book.guard} /></div>}
      {book.ai && <AiHelp className="mt-2" slug={slug} exercise={index} code={code} res={r.res} />}

      {topic.stdin != null && <div className="mt-4"><div className="label">{t('docs.stdin')}</div><pre className="overflow-auto rounded-xl bg-slate-100 p-4 font-mono text-[13.5px] leading-6 text-ink">{topic.stdin}</pre></div>}
      {(topic.expected || !topic.page) && <div className="mt-4">
        <div className="label">{t('docs.expected')}</div>
        {book.lang === 'sql' ? <div className="prose-lx" dangerouslySetInnerHTML={{ __html: toHtml(topic.expected) }} /> : <pre className="max-h-72 overflow-auto rounded-xl border border-dashed border-slate-300 p-4 font-mono text-[13.5px] leading-6 text-ink">{topic.expected}</pre>}
      </div>}
      <Help topic={topic} paint={code => book.paint(code, lang)} />
    </section>
  );
}

// Git mashqi: tayyor repozitoriy, terminal va holat. Buyruqlar emas, repozitoriyning oxirgi holati tekshiriladi
function GitExercise({ topic, slug, index, total, passed, onDone }) {
  const { t } = useI18n();
  const book = useBook();
  const key = book.store.at(`code:${slug}${index ? `:${index}` : ''}`);
  const id = index ? `mashq-${index + 1}` : 'mashq';
  const setup = useMemo(() => { const p = parseSteps(topic.setup); return [...p.setup, ...p.steps]; }, [topic]);
  const term = useTerminal({ setup, clean: topic.clean != null, log: read(key, null), onLog: log => (log.length ? write(key, log) : remove(key)) });
  const [res, setRes] = useState(null);
  const go = () => { const r = check(term.vm, topic.checks); setRes({ ...r, n: term.lines.length }); if (r.passed) onDone(); };
  return (
    <section className="mt-12" aria-labelledby={id}>
      <ExerciseTitle id={id} index={index} total={total} passed={passed} />
      <div className="prose-lx mt-3" dangerouslySetInnerHTML={{ __html: toHtml(topic.task) }} />
      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 shadow-card">
        <Screen term={term} tall />
        <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 bg-slate-50 p-3">
          <button className="btn-primary" onClick={go}><Icon name="check" className="h-4 w-4" />{t('code.check')}</button>
          <button className="btn-ghost sm:ml-auto" onClick={() => { term.reset(); setRes(null); }}><Icon name="refresh" className="h-4 w-4" />{t('code.reset')}</button>
        </div>
        <State vm={term.vm} />
      </div>
      <div aria-live="polite">{res && res.n === term.lines.length && <div className="mt-4"><RunResult res={{ ...res, kind: 'result', check: true, page: true }} lang="git" /></div>}</div>
      <Help topic={topic} paint={book.paint} rich />
    </section>
  );
}

// Oldin o'tiladigan mavzular va shu darsda uchrab, keyinroq batafsil ochiladiganlari
function Requires({ meta, done }) {
  const { t } = useI18n();
  const { TOPICS, base } = useBook();
  const link = slug => (
    <li key={slug}>
      <Link className="link" to={`${base}/${slug}`}>{TOPICS.find(x => x.slug === slug).title}</Link>
      {done.includes(slug) && <span className="ml-1 inline-block align-[-3px] text-emerald-600" title={t('docs.done')}><Icon name="check" className="h-4 w-4" /><span className="sr-only">{t('docs.done')}</span></span>}
    </li>
  );
  if (!meta.need.length && !meta.later.length) return <p className="mt-4 text-sm text-ink-mute">{t('docs.needNone')}</p>;
  return (
    <dl className="mt-5 space-y-2 border-l-2 border-slate-200 pl-4 text-sm leading-6">
      {[['docs.need', meta.need], ['docs.later', meta.later]].map(([label, list]) => list.length > 0 && (
        <div key={label} className="sm:flex sm:gap-3">
          <dt className="shrink-0 font-semibold text-ink sm:w-48">{t(label)}</dt>
          <dd><ul className="flex flex-wrap gap-x-4">{list.map(link)}</ul></dd>
        </div>
      ))}
    </dl>
  );
}

function Body({ topic, slug, onDone }) {
  const book = useBook();
  const { store: { passedExercises, markExercise } } = book;
  const [active, setActive] = useState(null);
  const [passed, setPassed] = useState(() => passedExercises(slug));
  const total = topic.exercises.length;
  const pass = i => { const r = markExercise(slug, i, total); setPassed(r.passed); onDone(r.done); };
  // Bo'lim sarlavhalari raqamlanadi (#b1, #b2…): qidiruv to'g'ri bo'limga olib keladi
  const parts = useMemo(() => { let n = 0; return topic.parts.map(p => (p.type === 'md' ? { ...p, html: toHtml(p.text).replace(/<h2>/g, () => `<h2 id="b${++n}">`) } : p)); }, [topic]);
  const { hash, key } = useLocation();
  useEffect(() => { if (/^#b\d+$/.test(hash)) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' }); }, [parts, hash, key]);
  return (
    <>
      {parts.map((p, i) => (p.type === 'md'
        ? <div key={i} className="prose-lx [&_h2]:scroll-mt-20" dangerouslySetInnerHTML={{ __html: p.html }} />
        : p.lang === 'git' ? <GitExample key={i} {...parseSteps(p.code)} clean={p.clean} />
          : <Example key={i} id={i} part={p} slug={slug} active={active} setActive={setActive} />))}
      {topic.exercises.map((x, i) => (book.lang === 'git'
        ? <GitExercise key={i} topic={x} slug={slug} index={i} total={total} passed={passed.includes(i)} onDone={() => pass(i)} />
        : <Exercise key={i} topic={x} slug={slug} index={i} total={total} passed={passed.includes(i)} active={active} setActive={setActive} onDone={() => pass(i)} />
      ))}
    </>
  );
}

export default function PyDoc({ book = PY_BOOK }) {
  const { TOPICS, base, ns, loadTopic } = book;
  const { slug } = useParams();
  const { t } = useI18n();
  const idx = TOPICS.findIndex(x => x.slug === slug);
  const meta = TOPICS[idx];
  const { text, failed } = useText(loadTopic, meta?.slug);
  const topic = useMemo(() => text && parseTopic(text), [text]);
  const [done, setDone] = useState(book.store.doneTopics);
  const [menu, setMenu] = useState(false);
  useTitle(meta ? `${meta.title} — ${t(`${ns}.title`)}` : t('titles.notFound'));

  useEffect(() => () => book.stop(), [slug, book]);

  if (!meta) return <NotFound />;
  const prev = TOPICS[idx - 1], next = TOPICS[idx + 1];

  return (
    <Book.Provider value={book}>
    <div className="container-lx grid gap-6 py-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10 lg:py-8">
      <div>
        <button className="btn-secondary w-full lg:hidden" onClick={() => setMenu(m => !m)} aria-expanded={menu}><Icon name="menu" className="h-4 w-4" />{menu ? t('docs.listClose') : t('docs.listOpen')}</button>
        <aside className={`${menu ? 'mt-4 block' : 'hidden'} p-1 lg:sticky lg:top-20 lg:block lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto`}>
          <Sidebar current={slug} done={done} />
        </aside>
      </div>

      <article className="min-w-0 max-w-3xl">
        <nav className="text-sm text-ink-mute"><Link to={base} className="hover:text-ink">{t(`${ns}.title`)}</Link> <span className="mx-1">/</span> {meta.section}</nav>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight">{meta.title}</h1>
          {done.includes(slug) && <span className="badge bg-emerald-50 text-emerald-700"><Icon name="check" className="h-3.5 w-3.5" />{t('docs.done')}</span>}
        </div>
        {t('docs.langNote') && <p className="mt-2 text-sm text-ink-mute">ⓘ {t('docs.langNote')}</p>}
        {meta.need && <Requires meta={meta} done={done} />}
        <div className="mt-6">
          {failed && <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="alert">{t('docs.loadError')} <button className="link" onClick={() => window.location.reload()}>{t('crash.reload')}</button></div>}
          {!topic && !failed && <Spinner />}
          {topic && <LessonVideo key={`video-${slug}`} slug={slug} seconds={book.videos?.[slug]} />}
          {topic && book.ai && <PyTutor key={`ai-${slug}`} slug={slug} text={text} />}
          {topic && book.lang === 'sql' && <div className="mb-6"><Baza /></div>}
          {topic && <Body key={slug} topic={topic} slug={slug} onDone={setDone} />}
        </div>
        {meta.source && <p className="mt-12 text-sm text-ink-mute">{t(`${ns}.original`)} <a className="link" href={meta.source} target="_blank" rel="noreferrer">{book.source.name}</a></p>}
        {(!next || next.sectionId !== meta.sectionId) && (
          <div className="mt-12 rounded-xl border border-brand-200 bg-brand-50 p-5">
            <div className="font-bold text-ink">{t('docs.quiz.endTitle', { s: meta.section })}</div>
            <p className="mt-1 text-ink-soft">{t(meta.exam ? 'docs.quiz.examText' : 'docs.quiz.endText')}</p>
            <Link to={`${base}/test/${meta.sectionId}`} className="btn-primary mt-4">{t(meta.exam ? 'docs.quiz.exam' : 'docs.quiz.start')}<Icon name="arrowRight" className="h-4 w-4" /></Link>
          </div>
        )}
        <div className="mt-12 flex items-center justify-between gap-4 border-t border-slate-200 pt-6">
          {prev ? <Link to={`${base}/${prev.slug}`} className="btn-ghost"><Icon name="arrowLeft" className="h-4 w-4" />{prev.title}</Link> : <span />}
          {next ? <Link to={`${base}/${next.slug}`} className="btn-primary">{next.title}<Icon name="arrowRight" className="h-4 w-4" /></Link>
            : <span />}
        </div>
      </article>
    </div>
    </Book.Provider>
  );
}

PyDoc.preload = ({ slug }) => PY_BOOK.loadTopic(slug);

export const JsDoc = () => <PyDoc book={JS_BOOK} />;
JsDoc.preload = ({ slug }) => JS_BOOK.loadTopic(slug);

export const HtmlDoc = () => <PyDoc book={HTML_BOOK} />;
HtmlDoc.preload = ({ slug }) => HTML_BOOK.loadTopic(slug);

export const SqlDoc = () => <PyDoc book={SQL_BOOK} />;
SqlDoc.preload = ({ slug }) => SQL_BOOK.loadTopic(slug);

export const GitDoc = () => <PyDoc book={GIT_BOOK} />;
GitDoc.preload = ({ slug }) => GIT_BOOK.loadTopic(slug);
