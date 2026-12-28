import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { Spinner } from '../../components/ui.jsx';
import { aiAgree, aiAgreed, aiProvider, askAi } from '../../api/ai.js';
import { headings } from '../../data/pydocs/parse.js';
import { useI18n } from '../../i18n/index.jsx';
import { safe } from './AiHelp.jsx';
import { highlightPython } from './highlight.js';
import { runPython, stopPython } from './runner.js';
import RunResult from './RunResult.jsx';

// Model natijani taxmin qilib yanglishishi mumkin: javobdagi kod shu yerda haqiqatan ishga tushiriladi
function Code({ code }) {
  const { t } = useI18n();
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState(null);
  const live = useRef(true);
  useEffect(() => { live.current = true; return () => { live.current = false; }; }, []);
  const run = async () => {
    setBusy(true); setRes(null);
    const r = await runPython({ src: code });
    if (live.current) { setBusy(false); setRes(r); }
  };
  return (
    <div className="mt-3">
      <div className="prose-lx ai-chat"><pre><code dangerouslySetInnerHTML={{ __html: highlightPython(code) }} /></pre></div>
      <button className="btn-secondary mt-2 !py-1.5" onClick={busy ? stopPython : run}>{busy ? <Spinner className="h-4 w-4" /> : <Icon name="play" className="h-4 w-4" />}{t(busy ? 'code.stop' : 'code.run')}</button>
      <div aria-live="polite">{res && <div className="mt-2"><RunResult res={res} /></div>}</div>
    </div>
  );
}
// Model ba'zan nomga tutuq belgisi qo'yadi (def ko'rsat): bunday kod ishlamaydi, belgi olib tashlanadi
export function fixNames(code) {
  const names = [...code.matchAll(/(?:\b(?:def|class)\s+|^[ \t]*)([A-Za-z_]\w*(?:['‘’ʻ]\w+)+)(?=\s*[(:=])/gm)].map(m => m[1]);
  return names.reduce((s, n) => s.replaceAll(n, n.replace(/['‘’ʻ]/g, '')), code);
}
// Javob: oddiy matn va ishga tushadigan kod oynalari. Oqim tugamaguncha hammasi matn bo'lib turadi
function Answer({ text, ready }) {
  const parts = ready ? text.split(/^[ \t]*```(?:python|py)[^\n]*\n([\s\S]*?)^[ \t]*```[ \t]*$/m) : [text];
  return parts.map((x, i) => (i % 2 ? <Code key={i} code={fixNames(x.trimEnd())} /> : x.trim() && <div key={i} className="prose-lx ai-chat mt-2" dangerouslySetInnerHTML={{ __html: safe.parse(x) }} />));
}

// Dars yonidagi AI ustoz: tushunarsiz bo'limni boshqacha tushuntiradi yoki savolga javob beradi
export default function PyTutor({ slug, text }) {
  const { t, lang } = useI18n();
  const [provider, setProvider] = useState(null);
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState([]);          // [{ q, a, end }], end yo'q — javob kelyapti
  const [ask, setAsk] = useState(null);        // rozilik kutayotgan savol
  const [draft, setDraft] = useState('');
  const [list, setList] = useState(true);      // bo'limlar ro'yxati ochiqmi
  const stop = useRef(null);
  const last = useRef(null);
  const opener = useRef(null);
  const sections = useMemo(() => headings(text), [text]);
  useEffect(() => {
    let live = true;
    aiProvider().then(v => live && setProvider(v));
    return () => { live = false; stop.current?.abort(); };
  }, []);
  // Yangi savol oyna tepasiga keladi: javob boshidan o'qiladi
  useEffect(() => { const e = last.current; if (e) e.parentElement.scrollTop = e.offsetTop - e.parentElement.offsetTop; }, [log.length]);
  if (!provider) return null;

  const wait = log.length > 0 && !log.at(-1).end;
  const send = async x => {
    const ctl = new AbortController();
    stop.current = ctl;
    const at = log.length;
    const set = fn => !ctl.signal.aborted && setLog(l => l.map((m, i) => (i === at ? fn(m) : m)));
    const history = log.filter(m => m.end === 'ok').slice(-3).map(m => ({ q: m.q.slice(0, 500), a: m.a.slice(0, 3000) }));
    setAsk(null); setDraft(''); setList(false);
    setLog(l => [...l, { q: x.label, a: '' }]);
    const end = await askAi({ kind: 'ask', slug, section: x.section ?? null, question: x.question ?? '', history, lang, signal: ctl.signal, onText: s => set(m => ({ ...m, a: m.a + s })) });
    set(m => ({ ...m, end }));
  };
  const go = x => { if (wait) return; if (aiAgreed(provider)) send(x); else setAsk(x); };
  const close = () => { setOpen(false); setTimeout(() => opener.current?.focus()); };

  if (!open) return (
    <button ref={opener} className="btn-primary fixed bottom-4 right-4 z-30 shadow-lg" aria-expanded="false" onClick={() => setOpen(true)}><Icon name="sparkle" className="h-4 w-4" />{t('ai.tutor.open')}</button>
  );
  return (
    <section className="fixed inset-x-0 bottom-0 z-40 flex max-h-[80vh] flex-col rounded-t-2xl border border-slate-200 bg-white shadow-2xl sm:inset-x-auto sm:bottom-4 sm:right-4 sm:w-[26rem] sm:rounded-2xl" aria-label={t('ai.tutor.title')} onKeyDown={e => e.key === 'Escape' && close()}>
      <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3 text-sm font-semibold">
        <Icon name="sparkle" className="h-4 w-4 text-brand-600" />{t('ai.tutor.title')}
        <button autoFocus className="-m-2 ml-auto rounded-lg p-2 text-ink-mute hover:text-ink" onClick={close} aria-label={t('ai.tutor.close')}><Icon name="close" className="h-4 w-4" /></button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3 text-sm leading-6">
        {log.map((m, i) => (
          <div key={i} ref={i === log.length - 1 ? last : null} className="mb-4">
            <p className="ml-8 rounded-lg bg-slate-100 px-3 py-1.5">{m.q}</p>
            {m.a && !['refused', 'loop'].includes(m.end) && <Answer text={m.a} ready={!!m.end} />}
            <div role="status">
              {!m.end && <p className="mt-2 flex items-center gap-2 text-ink-mute"><Spinner className="h-4 w-4" />{t('ai.wait')}</p>}
              {m.end && m.end !== 'ok' && <p className="mt-2 text-amber-900">{t(m.end === 'refused' ? 'ai.tutor.refused' : `ai.end.${m.end}`)}</p>}
            </div>
          </div>
        ))}
        {ask ? (
          <div className="rounded-lg bg-brand-50 p-3 text-ink-soft">
            <p>{t(`ai.consent.${provider}`)}</p>
            <div className="mt-2 flex gap-2"><button className="btn-primary !py-1.5" onClick={() => { aiAgree(provider); send(ask); }}>{t('ai.agree')}</button><button className="btn-ghost !py-1.5" onClick={() => setAsk(null)}>{t('ai.close')}</button></div>
          </div>
        ) : list ? (
          <>
            <p className="text-ink-soft">{t('ai.tutor.intro')}</p>
            <ul className="mt-2 space-y-1">
              {[null, ...sections].map(s => (
                <li key={s ?? ''}><button className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-left hover:bg-slate-50 disabled:opacity-60" disabled={wait} onClick={() => { const name = s ? s.replace(/[`*]/g, '') : t('ai.tutor.whole'); go({ section: s, label: t('ai.tutor.unclear', { s: name }) }); }}>{s ? s.replace(/[`*]/g, '') : t('ai.tutor.whole')}</button></li>
              ))}
            </ul>
          </>
        ) : !wait && <button className="link" onClick={() => setList(true)}>{t('ai.tutor.again')}</button>}
      </div>
      <form className="border-t border-slate-200 p-3" onSubmit={e => { e.preventDefault(); const q = draft.trim(); if (q) go({ question: q, label: q }); }}>
        <div className="flex gap-2">
          <input className="input min-w-0 flex-1 px-3 py-2 text-sm" value={draft} maxLength={500} placeholder={t('ai.tutor.placeholder')} aria-label={t('ai.tutor.placeholder')} onChange={e => setDraft(e.target.value)} />
          <button className="btn-primary px-3 py-2" disabled={!draft.trim() || wait || !!ask} aria-label={t('ai.tutor.send')}><Icon name="arrowRight" className="h-4 w-4" /></button>
        </div>
        <p className="mt-2 text-[11px] leading-4 text-ink-mute">{t(`ai.note.${provider}`)}</p>
      </form>
    </section>
  );
}
