import { useEffect, useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { useI18n } from '../i18n/index.jsx';
import { LINKS } from '../config.js';
import { formatNumber } from '../utils.js';
import TaskShell from './TaskShell.jsx';

// Simulyator iframe ichida ochiladi (embed rejimi). Topshiriq bajarilganda simulyator
// postMessage orqali natija yuboradi: { type: 'lodex-sim:result', field, ok, time, text }.
export default function SimLesson({ lesson, explain, done, best, onComplete }) {
  const { t } = useI18n();
  const frame = useRef(null);
  const [last, setLast] = useState(null);
  // Rejim doim aniq beriladi: aks holda simulyator oxirgi tanlangan oynada (masalan, Python'da) ochilardi
  const modeParam = `&mode=${encodeURIComponent(lesson.mode || 'blocks')}`;
  const src = `${LINKS.simulator}?field=${encodeURIComponent(lesson.field)}${modeParam}&embed=1`;

  useEffect(() => {
    const onMsg = e => {
      if (e.origin !== window.location.origin) return;
      const d = e.data;
      if (!d || d.type !== 'lodex-sim:result' || d.field !== lesson.field) return;
      setLast(d);
      if (d.ok) onComplete({ time: Math.round(d.time * 10) / 10 });
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [lesson.field, onComplete]);

  const openFull = () => window.open(`${LINKS.simulator}?field=${encodeURIComponent(lesson.field)}${modeParam}&dars=1`, '_blank');

  return (
    <TaskShell lesson={lesson} explain={explain} icon="robot" note={t('sim.langNote')} doneText={done && best != null && t('sim.doneBest', { t: formatNumber(best) })}
      actions={<button className="btn-ghost" onClick={openFull}><Icon name="external" className="h-4 w-4" />{t('sim.openFull')}</button>}>
      {last && !last.ok && (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {last.text} — {t('sim.retry')}
        </div>
      )}

      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-card">
        <iframe ref={frame} src={src} title={t('sim.frameTitle', { title: lesson.title })} className="block h-[78vh] min-h-[560px] w-full" allow="clipboard-write" />
      </div>
      <p className="mt-3 text-xs text-ink-mute">{t('sim.footnote')}</p>
    </TaskShell>
  );
}
