import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { learnerId } from '../api/guest.js';
import { getCourseProgress } from '../api/progress.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useI18n } from '../i18n/index.jsx';
import { prepare, search } from '../search/engine.js';
import Icon from './Icon.jsx';
import { Spinner } from './ui.jsx';

// Turlar: ikonka va qaysi tugma (guruh) ostida chiqishi
const KIND = {
  course: ['layers', 'courses'], lesson: ['play', 'lessons'], topic: ['code', 'lessons'], quiz: ['checkCircle', 'lessons'], project: ['puzzle', 'lessons'],
  guide: ['book', 'teachers'], plan: ['user', 'teachers'], book: ['doc', 'other'], page: ['arrowRight', 'other'],
};
const GROUPS = ['all', 'courses', 'lessons', 'teachers', 'other'];
const STEP = 20;

let index = null;
const loadIndex = async () => {
  const r = await fetch('/search.json');
  if (!r.ok) throw new Error(`search.json: ${r.status}`);
  return (index = prepare(await r.json()));
};

export default function Search({ onClose }) {
  const { t, lang, findCourse } = useI18n();
  const { user } = useAuth();
  const go = useNavigate();
  const box = useRef(null), list = useRef(null), input = useRef(null);
  const [items, setItems] = useState(index);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('all');
  const [shown, setShown] = useState(STEP);
  const [at, setAt] = useState(0);

  const load = () => { setFailed(false); loadIndex().then(setItems, () => setFailed(true)); };
  useEffect(() => {
    const el = box.current;
    el.showModal();
    input.current.focus();
    if (!index) load();
    document.documentElement.style.overflow = 'hidden';
    return () => { document.documentElement.style.overflow = ''; el.close(); };
  }, []);

  const found = useMemo(() => (items ? search(items, query) : []), [items, query]);
  const count = useMemo(() => Object.fromEntries(GROUPS.map(g => [g, g === 'all' ? found.length : found.filter(x => KIND[x.item.k][1] === g).length])), [found]);
  const active = count[group] ? group : 'all';
  const rows = (active === 'all' ? found : found.filter(x => KIND[x.item.k][1] === active)).slice(0, shown);
  const total = count[active];
  useEffect(() => { setAt(0); setShown(STEP); list.current?.scrollTo?.(0, 0); }, [query, active]);

  const progress = useMemo(() => new Map(), [user, found]);
  // Dars hozir ochiladimi: null — ha, 'account' — hisob kerak, 'locked' — navbati kelmagan
  const closed = ({ m, l }) => {
    if (!m) return null;
    const course = findCourse(m);
    if (!course.guest && !user) return 'account';
    if (!progress.has(m)) progress.set(m, getCourseProgress(learnerId(user, course), course, user?.role === 'teacher'));
    return progress.get(m).isUnlocked(l) ? null : 'locked';
  };
  const href = ({ item, head }) => (head >= 0 && item.ha ? `${item.u}#${item.ha}${head + 1}` : item.u);
  const outside = u => /^\/(simulyator|qollanma|kitoblar)\//.test(u);
  const open = (e, row) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) return;   // yangi oynada ochish
    const u = href(row);
    if (outside(u)) { onClose(); return; }
    e.preventDefault();
    onClose();
    go(u);
  };

  const move = n => {
    const next = Math.max(0, Math.min(rows.length - 1, at + n));
    setAt(next);
    document.getElementById(`q-${next}`)?.scrollIntoView({ block: 'nearest' });
  };
  const onKey = e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); document.getElementById(`q-${at}`)?.click(); }
  };

  const typed = query.trim().length > 0;
  return (
    <dialog ref={box} aria-label={t('search.title')} onCancel={e => { e.preventDefault(); onClose(); }} onMouseDown={e => { if (e.target === box.current) onClose(); }}
      className="search-box m-0 mx-auto h-[100dvh] max-h-none w-full max-w-none bg-transparent p-0 text-ink sm:mt-[9vh] sm:h-auto sm:max-w-2xl sm:px-4">
      <div className="flex h-full max-h-full flex-col overflow-hidden bg-white sm:h-auto sm:max-h-[78vh] sm:rounded-2xl sm:border sm:border-slate-200 sm:shadow-xl">
        <div className="flex shrink-0 items-center gap-2 border-b border-slate-200 px-4">
          <Icon name="search" className="h-5 w-5 shrink-0 text-ink-mute" />
          <input ref={input} type="text" inputMode="search" enterKeyHint="go" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={onKey} placeholder={t('search.placeholder')} maxLength={80}
            role="combobox" aria-expanded={rows.length > 0} aria-controls="q-list" aria-activedescendant={rows.length ? `q-${at}` : undefined} aria-label={t('search.placeholder')} autoComplete="off" autoCorrect="off" spellCheck="false"
            className="min-w-0 flex-1 bg-transparent py-4 text-base text-ink placeholder:text-slate-400 focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0" />
          <button type="button" onClick={onClose} aria-label={t('search.close')} className="-mr-2 rounded-lg p-2 text-ink-mute hover:bg-slate-100 hover:text-ink"><Icon name="close" /></button>
        </div>

        {found.length > 0 && (
          <div className="flex shrink-0 gap-2 overflow-x-auto border-b border-slate-200 px-4 py-2.5" role="group" aria-label={t('search.filter')}>
            {GROUPS.filter(g => count[g]).map(g => (
              <button key={g} type="button" aria-pressed={active === g} onClick={() => { setGroup(g); input.current.focus(); }}
                className={`shrink-0 rounded-full px-3 py-1 text-sm font-medium transition ${active === g ? 'bg-brand-600 text-white' : 'bg-slate-100 text-ink-soft hover:text-ink'}`}>{t(`search.groups.${g}`)} <span className="opacity-75">{count[g]}</span></button>
            ))}
          </div>
        )}

        <div ref={list} className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2">
          {failed && <div role="alert" className="p-6 text-center text-sm text-ink-soft"><p>{t('search.failed')}</p><button type="button" className="btn-secondary mt-4" onClick={load}>{t('search.retry')}</button></div>}
          {!items && !failed && typed && <div className="p-6"><Spinner /></div>}
          {!typed && !failed && (
            <div className="p-4">
              <p className="text-sm text-ink-mute">{t('search.examples')}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {t('search.samples').map(s => <button key={s} type="button" className="rounded-full border border-slate-200 px-3 py-1.5 text-sm text-ink-soft hover:border-brand-300 hover:text-ink" onClick={() => { setQuery(s); input.current.focus(); }}>{s}</button>)}
              </div>
            </div>
          )}
          {items && query.trim().length > 1 && !found.length && <p className="p-6 text-center text-sm text-ink-soft">{t('search.none', { q: query.trim() })}</p>}
          <ul id="q-list" role="listbox" aria-label={t('search.results')}>
            {rows.map((row, i) => {
              const { item, head } = row, lock = closed(item), ru = lang === 'ru';
              const [icon] = KIND[item.k];
              return (
                <li key={item.u + item.k} role="presentation">
                  <a id={`q-${i}`} role="option" aria-selected={i === at} tabIndex={-1} href={href(row)} onClick={e => open(e, row)} onMouseMove={() => at !== i && setAt(i)}
                    className={`flex items-start gap-3 rounded-xl px-3 py-2.5 ${i === at ? 'bg-brand-50' : ''}`}>
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-ink-mute"><Icon name={icon} className="h-4 w-4" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-ink">{(ru && item.tr) || item.t}</span>
                      {head >= 0
                        ? <span className="block text-sm text-ink-soft">{t('search.section')}: {item.h[head]}</span>
                        : item.a && <span className="line-clamp-1 text-sm text-ink-soft">{item.a}</span>}
                      <span className="mt-0.5 block text-xs text-ink-mute">{t(`search.kinds.${item.k}`)}{item.c && ` · ${(ru && item.cr) || item.c}`}</span>
                      {lock && <span className="mt-1 flex items-center gap-1 text-xs text-ink-mute"><Icon name="lock" className="h-3 w-3" />{t(`search.${lock}`)}</span>}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          {total > rows.length && <button type="button" className="btn-ghost mt-1 w-full" onClick={() => setShown(n => n + STEP)}>{t('search.more', { n: total - rows.length })}</button>}
        </div>
        <p className="sr-only" role="status">{typed && items ? t('search.count', { n: total }) : ''}</p>
        <p className="hidden shrink-0 border-t border-slate-200 px-4 py-2 text-xs text-ink-mute sm:block">{t('search.keys')}</p>
      </div>
    </dialog>
  );
}
