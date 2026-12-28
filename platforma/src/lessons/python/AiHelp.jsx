import { useEffect, useMemo, useRef, useState } from 'react';
import { Marked } from 'marked';
import Icon from '../../components/Icon.jsx';
import { Spinner } from '../../components/ui.jsx';
import { AI_MAX_CODE, aiAgree, aiAgreed, aiProvider, askAi } from '../../api/ai.js';
import { useI18n } from '../../i18n/index.jsx';
import { highlightPython } from './highlight.js';

// Javob ishonchsiz matn hisoblanadi: HTML matn bo'lib ko'rinadi, havola va rasm yaratilmaydi
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const safe = new Marked({
  gfm: true,
  renderer: {
    html: ({ text }) => esc(text),
    link({ tokens }) { return this.parser.parseInline(tokens); },
    image: ({ text }) => esc(text),
    code: ({ text }) => `<pre><code>${highlightPython(text)}</code></pre>`,
  },
});

// Python natijasini AI uchun qisqa matnga aylantiradi
export function describeResult(res) {
  if (!res) return '';
  if (res.kind === 'timeout') return 'The program did not finish in 10 seconds and was stopped.';
  if (res.kind !== 'result') return '';
  const out = [];
  if (res.error) out.push(`${res.error.name}: ${res.error.msg}${res.error.line ? ` (line ${res.error.line})` : ''}`);
  else if (res.check) out.push(res.passed ? 'All automatic checks passed.' : `Automatic check failed: ${res.message}`);
  if (res.out) out.push(`Program output:\n${res.out.length > 1200 ? `${res.out.slice(0, 1200)}\n[cut]` : res.out}`);
  return out.join('\n');
}

const failed = res => !!res && (!!res.error || res.kind === 'timeout');

// slug, exercise — server dars va mashq matnini shu orqali topadi; code — oynadagi kod; res — oxirgi natija (res.src — o'shanda ishlagan kod)
export default function AiHelp({ slug, exercise = null, code, res, className = '' }) {
  const { t, lang } = useI18n();
  const [provider, setProvider] = useState(null);
  const [open, setOpen] = useState(null);    // null | 'error' | 'explain' | 'hint'
  const [text, setText] = useState('');
  const [end, setEnd] = useState(null);      // null — javob kelyapti
  const [asking, setAsking] = useState(false); // birinchi marta: ogohlantirish
  const stop = useRef(null);
  useEffect(() => {
    let live = true;
    aiProvider().then(v => live && setProvider(v));
    return () => { live = false; stop.current?.abort(); };
  }, []);
  const html = useMemo(() => (text ? safe.parse(text) : ''), [text]);
  if (!provider) return null;

  const send = async kind => {
    stop.current?.abort();
    const ctl = new AbortController();
    stop.current = ctl;
    setAsking(false); setOpen(kind); setText(''); setEnd(null);
    const src = kind === 'error' ? res.src : code;
    if (src.length > AI_MAX_CODE) { setEnd('long'); return; }
    // Kod natijadan keyin o'zgargan bo'lsa, eski natija chalg'itadi
    const result = res && res.src === src ? describeResult(res) : '';
    const r = await askAi({ kind, slug, exercise, code: src, result, lang, signal: ctl.signal, onText: s => !ctl.signal.aborted && setText(x => x + s) });
    if (!ctl.signal.aborted) setEnd(r);
  };
  const ask = kind => { if (aiAgreed(provider)) send(kind); else { stop.current?.abort(); setOpen(kind); setAsking(true); } };
  const close = () => { stop.current?.abort(); setOpen(null); setAsking(false); };

  const kinds = [failed(res) && 'error', exercise != null && 'hint', 'explain'].filter(Boolean);
  const busy = open && !asking && end === null;
  return (
    <div className={className}>
      <div className="flex flex-wrap items-center gap-x-1 gap-y-1">
        {kinds.map(k => (
          <button key={k} className="btn-ghost !px-3 !py-1.5 text-sm" onClick={() => ask(k)} disabled={busy || (k !== 'hint' && !code.trim())}>
            <Icon name="sparkle" className="h-4 w-4" />{t(`ai.${k}`)}
          </button>
        ))}
      </div>
      {open && (
        <section className="mt-2 rounded-xl border border-brand-100 bg-brand-50/50 p-4" aria-label={t('ai.title')}>
          <div className="flex items-center gap-2 text-sm font-semibold text-brand-800">
            <Icon name="sparkle" className="h-4 w-4" />{t('ai.title')}: {t(`ai.${open}`)}
            <button className="-m-2 ml-auto rounded-lg p-2 text-ink-mute hover:text-ink" onClick={close} aria-label={t('ai.close')}><Icon name="close" className="h-4 w-4" /></button>
          </div>
          {asking ? (
            <div className="mt-2 text-sm leading-6 text-ink-soft">
              <p>{t(`ai.consent.${provider}`)}</p>
              <button className="btn-primary mt-3 !py-1.5" onClick={() => { aiAgree(provider); send(open); }}>{t('ai.agree')}</button>
            </div>
          ) : (
            <>
              {html && end !== 'refused' && end !== 'loop' && <div className="prose-lx mt-3" dangerouslySetInnerHTML={{ __html: html }} />}
              <div role="status">
                {busy && <p className="mt-3 flex items-center gap-2 text-sm text-ink-mute"><Spinner className="h-4 w-4" />{t('ai.wait')}</p>}
                {end && end !== 'ok' && <p className="mt-3 text-sm text-amber-900">{t(`ai.end.${end}`)}</p>}
              </div>
              {(html || busy) && <p className="mt-3 text-xs text-ink-mute">{t(`ai.note.${provider}`)}</p>}
            </>
          )}
        </section>
      )}
    </div>
  );
}
