import { useEffect, useId, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { Spinner } from '../components/ui.jsx';
import { useI18n } from '../i18n/index.jsx';
import { IZOH } from '../data/izoh/index.js';
import { toHtml, toInline } from './python/markdown.js';

// «Tushunmadim»: mavzuning soddaroq bayoni va ko'p uchraydigan xatolar
export default function Explain({ slug, lesson }) {
  const { t } = useI18n();
  const id = useId();
  const [open, setOpen] = useState(false);
  const [data, setData] = useState(null);   // null | izoh | 'failed'
  useEffect(() => {
    if (!open || (data && data !== 'failed')) return undefined;
    let on = true;
    setData(null);
    IZOH[slug]().then(m => on && setData(m.default[lesson.id] || 'failed')).catch(() => on && setData('failed'));
    return () => { on = false; };
  }, [open, slug, lesson.id]);
  const code = '[&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1 [&_code]:font-mono [&_code]:text-[0.9em]';
  return (
    <div className="no-print my-6 max-w-3xl">
      <button type="button" className="btn-secondary" aria-expanded={open} aria-controls={id} onClick={() => setOpen(o => !o)}>
        <Icon name="bulb" className="h-4 w-4" />{t(open ? 'izoh.close' : 'izoh.open')}
      </button>
      <div id={id} role="region" aria-label={t('izoh.open')} hidden={!open} className="mt-3 rounded-xl border border-slate-200 p-4 sm:p-5">
        {!data && <p className="flex items-center gap-2 text-sm text-ink-mute" role="status"><Spinner className="h-4 w-4" />{t('common.loading')}…</p>}
        {data === 'failed' && <p className="text-sm text-amber-900" role="alert">{t('izoh.failed')}</p>}
        {data?.oddiy && (
          <>
            {t('izoh.langNote') && <p className="mb-3 text-sm text-ink-mute">ⓘ {t('izoh.langNote')}</p>}
            <h2 className="font-semibold text-ink">{t('izoh.simple')}</h2>
            <div className="prose-lx mt-2" dangerouslySetInnerHTML={{ __html: toHtml(data.oddiy) }} />
            <h2 className="mt-5 font-semibold text-ink">{t(lesson.type === 'text' ? 'izoh.mixups' : 'izoh.mistakes')}</h2>
            <dl className={`mt-2 space-y-3 text-[15px] leading-7 ${code}`}>
              {data.xato.map(([sign, fix]) => (
                <div key={sign} className="border-l-4 border-amber-200 pl-4">
                  <dt className="font-medium text-ink" dangerouslySetInnerHTML={{ __html: toInline(sign) }} />
                  <dd className="text-ink-soft" dangerouslySetInnerHTML={{ __html: toInline(fix) }} />
                </div>
              ))}
            </dl>
          </>
        )}
      </div>
    </div>
  );
}
