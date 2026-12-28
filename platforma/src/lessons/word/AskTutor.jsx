import { useEffect, useRef, useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { Spinner } from '../../components/ui.jsx';
import { aiAgree, aiAgreed, aiProvider } from '../../api/ai.js';

export function useProvider() {
  const [p, set] = useState(null);
  useEffect(() => { let live = true; aiProvider().then(v => live && set(v)); return () => { live = false; }; }, []);
  return p;
}
// Birinchi savoldan oldin nima qayerga yuborilishi aytiladi
export function Consent({ provider, t, onYes, onNo }) {
  return (
    <div className="mt-2 rounded-lg bg-brand-50 p-3 text-xs leading-5 text-ink-soft">
      <p>{t(`word.ai.consent.${provider}`)}</p>
      <div className="mt-2 flex gap-2"><button className="btn-primary px-3 py-1.5 text-xs" onClick={() => { aiAgree(provider, ':word'); onYes(); }}>{t('ai.agree')}</button><button className="btn-ghost px-3 py-1.5 text-xs" onClick={onNo}>{t('ai.close')}</button></div>
    </div>
  );
}
export const agreed = provider => aiAgreed(provider, ':word');

// Savol yozish oynasi. log — [{ q, a, end }], a yo'q va end yo'q — javob kutilyapti
export default function AskTutor({ provider, t, log, disabled, onAsk, onReplay }) {
  const [text, setText] = useState('');
  const [asking, setAsking] = useState(false);
  const end = useRef(null);
  const wait = log.length > 0 && !log.at(-1).a && !log.at(-1).end;
  // Faqat suhbat oynasi suriladi, sahifa emas
  useEffect(() => { const e = end.current; if (e) e.parentElement.scrollTop = e.offsetTop - e.parentElement.offsetTop; }, [log]);
  if (!provider) return null;
  const go = () => { setAsking(false); onAsk(text.trim()); setText(''); };
  const submit = e => { e.preventDefault(); if (!text.trim() || wait || disabled) return; if (agreed(provider)) go(); else setAsking(true); };
  return (
    <section className="mt-4 border-t border-slate-200 pt-4" aria-label={t('word.ai.title')}>
      <h3 className="flex items-center gap-1.5 text-sm font-semibold"><Icon name="sparkle" className="h-4 w-4 text-brand-600" />{t('word.ai.title')}</h3>
      {log.length === 0 && <p className="mt-1 text-xs leading-5 text-ink-mute">{t('word.ai.intro')}</p>}
      {log.length > 0 && (
        <div className="mt-2 max-h-64 space-y-2 overflow-y-auto text-sm leading-6" role="log">
          {log.map((m, i) => (
            <div key={i} ref={i === log.length - 1 ? end : null}>
              <p className="ml-6 rounded-lg bg-slate-100 px-3 py-1.5">{m.q}</p>
              {m.a && <p className="mt-1.5 whitespace-pre-line">{m.a.say}</p>}
              {m.list?.length > 0 && !disabled && i === log.length - 1 && <button className="link text-xs" onClick={() => onReplay(i)}>{t('word.again')}</button>}
              {m.end && m.end !== 'ok' && <p className="mt-1.5 text-amber-900" role="alert">{t(m.end === 'refused' ? 'word.ai.refused' : `ai.end.${m.end}`)}</p>}
              {!m.a && !m.end && <p className="mt-1.5 flex items-center gap-2 text-ink-mute"><Spinner className="h-4 w-4" />{t('ai.wait')}</p>}
            </div>
          ))}
        </div>
      )}
      {asking ? <Consent provider={provider} t={t} onYes={go} onNo={() => setAsking(false)} /> : (
        <form className="mt-2 flex gap-2" onSubmit={submit}>
          <input className="input min-w-0 flex-1 px-3 py-2 text-sm" value={text} maxLength={500} placeholder={t('word.ai.placeholder')} aria-label={t('word.ai.placeholder')} onChange={e => setText(e.target.value)} />
          <button className="btn-primary px-3 py-2" disabled={!text.trim() || wait || disabled} aria-label={t('word.ai.send')}><Icon name="arrowRight" className="h-4 w-4" /></button>
        </form>
      )}
      <p className="mt-2 text-[11px] leading-4 text-ink-mute">{t(`word.ai.note.${provider}`)}</p>
    </section>
  );
}
