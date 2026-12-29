import { useEffect, useId, useRef, useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { Spinner } from '../../components/ui.jsx';
import { useI18n } from '../../i18n/index.jsx';
import PyEditor from '../python/PyEditor.jsx';
import RunResult from '../python/RunResult.jsx';
import { runPython, stopPython } from '../python/runner.js';
import prelude from './toshbaqa.py?raw';
import { duration, outside, pacing, paint } from './stage.js';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Kod va chizish maydoni yonma-yon. ready — tayyor misol rasmi: kod o'zgarmagan bo'lsa, Python yuklanmasdan ham ko'rsatiladi.
// goal — namuna rasm, checks — tekshiruv kodi (bo'lsa, «Tekshirish» tugmasi chiqadi), chips — bosib qo'shiladigan buyruqlar.
export default function DrawPane({ code, original = code, onChange, ready, goal, checks, stdin = '', chips = [], busy, setBusy, onResult }) {
  const { t } = useI18n();
  const askId = useId();
  const [status, setStatus] = useState('idle');   // idle | loading | running
  const [res, setRes] = useState(null);
  const [list, setList] = useState([]);
  const [play, setPlay] = useState('stop');       // stop | go | step
  const [speed, setSpeed] = useState('orta');
  const [ask, setAsk] = useState(null);           // dastur javob kutyapti: { matn, tanlov, answers, seed }
  const [at, setAt] = useState(0);                // nechta voqea ko'rsatilgan
  const canvas = useRef(null), goalCanvas = useRef(null), editor = useRef(null), alive = useRef(true);
  const pos = useRef(0), pace = useRef(speed), took = useRef(0);
  pace.current = speed;

  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  useEffect(() => { if (goal && goalCanvas.current) paint(goalCanvas.current, goal, goal.length, 0, { grid: false, sprite: false, bold: true }); }, [goal]);
  // Har o'zgarishda: to'xtab turgan bo'lsa, hozirgi holat chiziladi; o'ynayotgan bo'lsa, voqealar ketma-ket jonlanadi
  useEffect(() => {
    if (play === 'stop') { paint(canvas.current, list, pos.current); return undefined; }
    let frame, last = 0, k = 0;
    const rate = { sekin: pacing(list, 'sekin'), orta: pacing(list, 'orta'), tez: pacing(list, 'tez') };
    const tick = now => {
      let left = last ? Math.min(now - last, 100) : 0;
      last = now;
      while (pos.current < list.length) {
        if (list[pos.current][0] === 'v') { pos.current += 1; continue; }
        const all = Math.max(duration(list[pos.current], pace.current) * rate[pace.current], play === 'step' ? 150 : 0.5), need = (1 - k) * all;
        if (left < need) { k += left / all; break; }
        left -= need; k = 0; pos.current += 1;
        if (play === 'step') { left = 0; break; }
      }
      paint(canvas.current, list, pos.current, k);
      setAt(pos.current);
      if (pos.current >= list.length || (play === 'step' && k === 0 && pos.current > took.current)) setPlay('stop');
      else frame = requestAnimationFrame(tick);
    };
    took.current = pos.current;
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [list, play]);

  // from — javobdan keyin davom etganda oldin ko'rsatilgan qismi takrorlanmaydi
  const show = (events, mode, from = 0) => {
    pos.current = calm() && mode === 'go' ? events.length : Math.min(from, events.length);
    setAt(pos.current);
    setList(events);
    setPlay(events.length && pos.current < events.length ? mode : 'stop');
  };
  const run = async (check, mode = 'go', more = null) => {
    if (busy) return;
    const seed = check ? 1 : more?.seed ?? 1 + Math.floor(Math.random() * 1e6), answers = more?.answers || [];
    setAsk(null);
    if (!check && ready && code.trim() === original.trim()) { setRes(null); show(ready, mode); return; }
    setBusy(true); setStatus('loading'); setRes(null); setPlay('stop');
    const r = await runPython({ src: code, checks: check ? checks : '', stdin: check ? stdin : answers.join('\n'), prelude: `_urug = ${seed}\n${prelude}`, onStart: () => alive.current && setStatus('running') });
    if (!alive.current) return;
    setBusy(false); setStatus('idle');
    setRes({ ...r, check });
    if (r.kind === 'result') show(JSON.parse(r.yol || '[]'), mode, more ? list.length : 0);
    if (r.sorov && !check) setAsk({ ...JSON.parse(r.sorov), answers, seed });
    if (check) onResult(r);
  };
  const reply = v => run(false, 'go', { seed: ask.seed, answers: [...ask.answers, String(v).replace(/\n/g, ' ')] });
  const edit = v => { onChange(v); setAsk(null); if (list.length || res) { setRes(null); pos.current = 0; setAt(0); setPlay('stop'); setList([]); } };
  // «Qadam»: birinchi bosishda dastur tayyorlanadi, keyin har bosish bitta buyruqni bajaradi
  const step = () => { if (list.length && at < list.length) { if (play !== 'step') setPlay('step'); } else if (!ask) run(false, 'step'); };
  const skip = () => { pos.current = list.length; setAt(list.length); setPlay('stop'); paint(canvas.current, list); };

  const mine = status !== 'idle', shown = at < list.length;
  // To'xtab turganda (Qadam) hozirgina bajarilgan buyruq, chizayotganda bajarilayotgani ko'rsatiladi
  const active = shown ? list[play === 'stop' ? Math.max(at - 1, 0) : at]?.[1] : res?.error?.line;
  const text = active ? code.split('\n')[active - 1]?.trim() : '';
  let boxes = null;
  for (let i = at - (shown ? 0 : 1); i >= 0; i--) if (list[i]?.[0] === 'v') { boxes = Object.entries(list[i][2]); break; }
  const verdict = res && (!shown || res.error || res.kind !== 'result');

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
      <div className="grid md:grid-cols-2">
        <div className="flex min-w-0 flex-col md:h-0 md:min-h-full">
          <PyEditor value={code} onChange={edit} onRun={() => run(false)} label={t('code.editor')} activeLine={active} api={editor} className="h-56 md:h-auto md:min-h-0 md:flex-1" />
          {chips.length > 0 && (
            <div className="flex flex-wrap gap-1.5 border-t border-slate-200 bg-slate-50 p-2" role="group" aria-label={t('turtle.chips')}>
              {chips.map(c => <button key={c} type="button" className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs text-ink hover:border-brand-500" onClick={() => editor.current.addLine(c)}>+ {c}</button>)}
            </div>
          )}
        </div>
        <div className="relative border-t border-slate-200 bg-white md:border-l md:border-t-0">
          <canvas ref={canvas} role="img" aria-label={t('turtle.stage')} className="yorug mx-auto block aspect-square w-full max-w-[420px]" />
          {goal && (
            <div className="absolute right-2 top-2 w-24 overflow-hidden rounded-lg border border-slate-300 bg-[#fff] text-center sm:w-28">
              <div className="bg-[#1e293b] py-0.5 text-[11px] font-semibold text-[#fff]">{t('turtle.goal')}</div>
              <canvas ref={goalCanvas} role="img" aria-label={t('turtle.goalLabel')} className="block aspect-square w-full" />
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 bg-slate-50 p-3">
        <button type="button" className={checks ? 'btn-secondary' : 'btn-primary'} onClick={() => run(false)} disabled={busy}><Icon name="play" className="h-4 w-4" />{t('turtle.run')}</button>
        {checks && <button type="button" className="btn-primary" onClick={() => run(true)} disabled={busy}><Icon name="check" className="h-4 w-4" />{t('code.check')}</button>}
        <button type="button" className="btn-secondary" onClick={step} disabled={busy} title={t('turtle.stepHint')}>{t('turtle.step')}</button>
        {play === 'go' && <button type="button" className="btn-ghost" onClick={skip}>{t('turtle.skip')}</button>}
        {mine && <button type="button" className="btn-ghost" onClick={stopPython}>{t('code.stop')}</button>}
        {code !== original && !mine && <button type="button" className="btn-ghost" onClick={() => edit(original)}><Icon name="refresh" className="h-4 w-4" />{t('code.reset')}</button>}
        <label className="ml-auto flex items-center gap-2 text-sm text-ink-mute">{t('turtle.speed')}
          <select className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm text-ink" value={speed} onChange={e => setSpeed(e.target.value)}>
            {['sekin', 'orta', 'tez'].map(s => <option key={s} value={s}>{t('turtle.speeds')[s]}</option>)}
          </select>
        </label>
      </div>
      {boxes?.length > 0 && (
        <ul className="flex flex-wrap gap-2 border-t border-slate-200 p-3" aria-label={t('turtle.boxes')}>
          {boxes.map(([k, v]) => <li key={k} className="max-w-full truncate rounded-lg border-2 border-amber-300 bg-amber-50 px-2.5 py-1 font-mono text-sm text-amber-900"><b>{k}</b> = {v}</li>)}
        </ul>
      )}
      <div aria-live="polite">
        {mine && <p className="flex items-center gap-2 border-t border-slate-200 p-3 text-sm text-ink-mute"><Spinner className="h-4 w-4" />{t(status === 'loading' ? 'code.loading' : 'code.running')}</p>}
        {verdict && (res.kind !== 'result' || res.error || res.check || res.out) && <div className="border-t border-slate-200 p-3"><RunResult res={{ ...res, page: !res.out }} /></div>}
        {!shown && list.length > 0 && outside(list) && <p className="border-t border-slate-200 bg-amber-50 p-3 text-sm text-amber-900">{t('turtle.outside')}</p>}
      </div>
      {ask && !shown && !mine && (
        <form className="border-t border-slate-200 bg-brand-50 p-4" onSubmit={e => { e.preventDefault(); reply(new FormData(e.currentTarget).get('javob')); }}>
          <label className="font-semibold" htmlFor={askId}>{ask.matn || t('turtle.ask')}</label>
          {ask.tanlov
            ? <div id={askId} role="group" className="mt-3 flex flex-wrap gap-2">{ask.tanlov.map((x, i) => <button key={i} type="button" className="btn-primary" onClick={() => reply(x)}>{x}</button>)}</div>
            : <div className="mt-3 flex gap-2"><input id={askId} key={ask.answers.length} name="javob" className="input max-w-xs" autoComplete="off" /><button className="btn-primary">{t('turtle.send')}</button></div>}
        </form>
      )}
      {shown && text && <p className="border-t border-slate-200 p-3 text-sm text-ink-soft">{t('turtle.now', { n: active })} <code className="font-mono font-semibold">{text}</code></p>}
    </div>
  );
}
