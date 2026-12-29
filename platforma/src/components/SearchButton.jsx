import { lazy, Suspense, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useI18n } from '../i18n/index.jsx';
import Icon from './Icon.jsx';

const load = () => import('./Search.jsx');
const Search = lazy(load);
const OPEN = 'lodex:qidiruv';
const typing = el => el?.closest?.('input, textarea, select, [contenteditable="true"], dialog');

// Menyudagi tugma va oynaning o'zi. Oyna Ctrl+K (Mac'da ⌘K) yoki / bilan ham ochiladi. Matn yozilayotgan joyda bu tugmalarga tegmaymiz
export default function SearchButton({ className = '' }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const show = () => setOpen(true);
    const key = e => {
      if (e.defaultPrevented || e.altKey || typing(e.target)) return;
      const mod = e.ctrlKey || e.metaKey;
      if ((mod && e.code === 'KeyK') || (!mod && e.key === '/')) { e.preventDefault(); show(); }
    };
    window.addEventListener(OPEN, show);
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener(OPEN, show); window.removeEventListener('keydown', key); };
  }, []);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} onPointerEnter={load} aria-label={t('search.title')} title={`${t('search.title')} (Ctrl+K)`} className={`rounded-lg p-2 text-ink-mute transition hover:bg-slate-100 hover:text-ink ${className}`}><Icon name="search" /></button>
      {/* Menyu xira fonli (backdrop-blur): oyna uning ichida emas, sahifa oxirida turadi */}
      {open && createPortal(<Suspense fallback={null}><Search onClose={() => setOpen(false)} /></Suspense>, document.body)}
    </>
  );
}

// Sahifa ichidagi katta qidiruv maydoni: bosilsa, o'sha oyna ochiladi
export function SearchField({ className = '' }) {
  const { t } = useI18n();
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN))} onPointerEnter={load} className={`flex w-full items-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 text-left text-ink-mute transition hover:border-brand-400 ${className}`}>
      <Icon name="search" className="h-5 w-5 shrink-0" /><span className="flex-1 truncate">{t('search.placeholder')}</span><kbd className="hidden rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-sans text-xs sm:block">Ctrl K</kbd>
    </button>
  );
}
