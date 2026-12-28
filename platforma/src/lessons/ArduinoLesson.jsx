import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { Spinner } from '../components/ui.jsx';
import { GUEST } from '../api/guest.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useI18n } from '../i18n/index.jsx';
import TaskShell from './TaskShell.jsx';
import PyEditor from './python/PyEditor.jsx';
import Arena from './arduino/Arena.jsx';
import Desk from './arduino/Desk.jsx';
import { loadBlockly, makeWorkspace } from './arduino/blocks.js';
import { checkDesk } from './arduino/check.js';
import { CppError, highlightCpp } from './arduino/cpp.js';
import { ISSUE, Runner } from './arduino/runner.js';

const EMPTY = 'void setup() {\n\n}\n\nvoid loop() {\n\n}\n';
const load = key => { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; } };
const save = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* xotira yo'q */ } };

// Bitta ovoz manbasi: ishlab turgan sxemadagi buzzer chastotasini chaladi
function makeSound() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)(), osc = ctx.createOscillator(), vol = ctx.createGain();
  osc.type = 'square'; vol.gain.value = 0; osc.connect(vol).connect(ctx.destination); osc.start();
  return { set(hz) { if (hz) osc.frequency.setValueAtTime(hz, ctx.currentTime); vol.gain.setTargetAtTime(hz ? 0.06 : 0, ctx.currentTime, 0.004); }, close() { ctx.close().catch(() => {}); } };
}

export default function ArduinoLesson({ lesson, explain, done, onComplete }) {
  const { t } = useI18n();
  const { user } = useAuth();
  const { desk } = lesson;
  const key = `lodex:stol:${user?.id || GUEST}:${lesson.id}`;
  const starter = desk.starter || { parts: [], wires: [] };
  const [draft] = useState(() => load(key));
  const [circuit, setCircuit] = useState(draft.circuit || starter);
  const [past, setPast] = useState([]);
  const [mode, setMode] = useState(draft.mode || 'blocks');
  const [made, setMade] = useState('');              // bloklardan chiqqan C++
  const [own, setOwn] = useState(draft.own ?? null); // qo'lda yozilgan C++ (null — bloklar bilan bir xil)
  const blocks = useRef(draft.blocks);
  const [live, setLive] = useState(null);
  const [message, setMessage] = useState(null);      // { ok, text }
  const [env, setEnv] = useState({ pot: 0.5, light: 0.8, dist: 60 });
  const [robot, setRobot] = useState(null);          // maydonchadagi robot: to'xtatilgach ham oxirgi joyida ko'rinadi
  const field = useRef(null);
  const [mute, setMute] = useState(false);
  const [serial, setSerial] = useState('');
  const run = useRef(null);                          // { runner, frame, sound }
  const quiet = useRef(false);
  quiet.current = mute;
  const code = desk.code === false ? undefined : mode === 'cpp' ? own ?? (made || EMPTY) : made;

  const stop = useCallback(() => {
    const r = run.current;
    if (!r) return;
    run.current = null;
    cancelAnimationFrame(r.frame);
    r.sound?.close();
    setLive(null);
  }, []);
  useEffect(() => stop, [stop]);
  // Sxema yoki dastur o'zgarsa, tok uziladi: ishlab turgani eskisi bo'lib qolmasin
  useEffect(() => { stop(); setMessage(null); setRobot(null); }, [circuit, code, stop]);

  const persist = more => { const next = { circuit, mode, own, blocks: blocks.current, ...more }; save(key, next); };
  useEffect(() => { persist({}); }, [circuit, mode, own, made]);

  const change = next => { setPast(p => [...p.slice(-49), circuit]); setCircuit(next); };
  const undo = () => { setCircuit(past.at(-1)); setPast(past.slice(0, -1)); };

  const start = () => {
    stop();
    setMessage(null); setSerial('');
    let runner;
    try { runner = new Runner({ ...circuit, code, env, world: desk.world }); } catch (e) { if (e instanceof CppError) { setMessage({ ok: false, text: e.message }); return; } throw e; }
    let sound = null;
    if (circuit.parts.some(p => p.type === 'buzzer')) try { sound = makeSound(); } catch { /* ovoz yo'q */ }
    const me = { runner, sound, frame: 0 };
    run.current = me;
    let last = performance.now(), clock = 0, seen = 0;
    const show = from => {
      // LED yorqinligi — kadr davomidagi o'rtacha tok: tez miltillash ko'zga xira yonib turgandek ko'rinadi
      const { log } = runner, amps = {}, span = Math.max(1, runner.t - from);
      log.forEach((x, i) => { const w = ((log[i + 1]?.t ?? runner.t) - Math.max(x.t, from)) / span; if (w > 0) for (const [k, l] of Object.entries(x.sol.leds)) amps[k] = (amps[k] || 0) + l.avg * w; });
      if (runner.t === from) for (const [k, l] of Object.entries(runner.sol.leds)) amps[k] = l.avg;
      runner.log.splice(0, runner.log.length - 1);
      const buzz = runner.sol.buzz || {};
      sound?.set(quiet.current ? 0 : Object.values(buzz)[0] || 0);
      const arm = runner.arms[0], w = runner.world;
      if (w) setRobot({ x: w.x, y: w.y, a: w.a, d: w.sonar(), crash: w.crash, path: w.track.map(p => [p.x, p.y]) });
      setLive({ amps, buzz, drive: Object.values(runner.sol.drive || {})[0], angle: arm && runner.angle(arm), burnt: new Set(runner.burnt), l13: runner.pins[13].mode === 'OUTPUT' && runner.pins[13].out });
      setSerial(runner.serial);
      if (runner.issues.length > seen) { seen = runner.issues.length; const x = runner.issues.at(-1); setMessage({ ok: false, text: ISSUE[x.kind](x) }); }
    };
    const tick = now => {
      if (run.current !== me) return;
      const from = runner.t;
      clock += Math.min(100, now - last); last = now;
      try { runner.run(clock); } catch (e) { stop(); if (e instanceof CppError) { setMessage({ ok: false, text: e.message }); return; } throw e; }
      show(from);
      if (runner.sol.short) { stop(); return; }
      me.frame = requestAnimationFrame(tick);
    };
    show(0);
    // Robot yurishini ko'rish uchun maydoncha ekranga chiqariladi (stoldagi tugma kerak bo'lmasa)
    if (!circuit.parts.some(p => p.type === 'button')) field.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    me.frame = requestAnimationFrame(tick);
  };
  const surround = more => { setEnv(e => ({ ...e, ...more })); run.current?.runner.setEnv(more); };
  // Juda tez bosib qo'yilganda ham dastur sezib ulgursin: tugma kamida 80 ms bosilgan turadi
  const pressed = useRef(0);
  const press = (id, down) => {
    const me = run.current;
    if (down) { pressed.current = performance.now(); me?.runner.press(id, true); } else setTimeout(() => me?.runner.press(id, false), Math.max(0, pressed.current + 80 - performance.now()));
  };
  const check = () => {
    stop();
    const r = checkDesk(desk, { ...circuit, code });
    setMessage(r);
    if (r.ok) onComplete({ score: 100 });
  };

  return (
    <TaskShell lesson={lesson} explain={explain} icon="chip" note={t('stol.langNote')} realLabel={t('stol.real')} doneText={done && t('stol.done')}>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {live
          ? <button className="btn-secondary" onClick={stop}><Icon name="close" className="h-4 w-4" />{t('stol.off')}</button>
          : <button className="btn-secondary" onClick={start}><Icon name="play" className="h-4 w-4" />{t(desk.code === false ? 'stol.power' : 'stol.run')}</button>}
        <button className="btn-primary" onClick={check}><Icon name="check" className="h-4 w-4" />{t('stol.check')}</button>
        {desk.parts.includes('buzzer') && <button className="btn-ghost" aria-pressed={mute} onClick={() => setMute(m => !m)}><Icon name={mute ? 'mute' : 'sound'} className="h-4 w-4" />{t(mute ? 'stol.unmute' : 'stol.mute')}</button>}
        {live && circuit.parts.some(p => p.type === 'button') && <span className="text-sm text-ink-mute">{t('stol.pressHow')}</span>}
      </div>
      <div role="status">
        {message && <p className={`mt-3 flex gap-2 rounded-xl border px-4 py-3 text-sm ${message.ok ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-amber-200 bg-amber-50 text-amber-900'}`}><Icon name={message.ok ? 'checkCircle' : 'bulb'} className="h-5 w-5 shrink-0" />{message.text}</p>}
      </div>

      <div className={`mt-4 grid items-start gap-4 ${desk.code === false ? 'max-w-3xl' : 'xl:grid-cols-2'}`}>
        <div className="min-w-0"><Desk value={circuit} onChange={change} onUndo={past.length ? undo : null} onReset={() => change(starter)} allowed={desk.parts} live={live} onPress={press} env={env} onEnv={surround} world={desk.world} /></div>
        {desk.code !== false && (
          <div className="min-w-0">
          <div className="card overflow-hidden">
            <div className="flex items-center gap-1 border-b border-slate-200 p-2" role="group" aria-label={t('stol.program')}>
              {['blocks', 'cpp'].map(m => <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${mode === m ? 'bg-brand-600 text-white' : 'text-ink-soft hover:bg-slate-100'}`}>{m === 'cpp' ? 'C++' : t('stol.blocks')}</button>)}
              {mode === 'cpp' && own != null && own !== made && <button type="button" onClick={() => setOwn(null)} className="ml-auto rounded-lg px-2 py-1.5 text-sm font-medium text-ink-soft hover:bg-slate-100">{t('stol.fromBlocks')}</button>}
            </div>
            <BlocksPane hidden={mode !== 'blocks'} initial={blocks.current} kit={desk.kit || desk.parts} onCode={(c, s) => { blocks.current = s; setMade(c); persist({ blocks: s }); }} />
            {mode === 'cpp' && <PyEditor className="h-[520px]" value={code} onChange={setOwn} onRun={start} label={t('stol.editor')} paintCode={highlightCpp} opens={/\{\s*$/} tab="  " />}
            {serial && <SerialPane text={serial} />}
          </div>
          {desk.world && <div ref={field} className="scroll-mb-4"><Arena world={desk.world} robot={robot} path={robot?.path} /></div>}
          </div>
        )}
      </div>
      <p className="mt-3 text-xs text-ink-mute">{t('stol.footnote')}</p>
    </TaskShell>
  );
}

function SerialPane({ text }) {
  const box = useRef(null);
  useEffect(() => { box.current.scrollTop = box.current.scrollHeight; }, [text]);
  return (
    <div className="border-t border-slate-200">
      <div className="px-3 py-1.5 text-xs font-semibold text-ink-mute">Serial Monitor</div>
      <pre ref={box} className="h-40 overflow-auto bg-slate-900 p-3 text-xs leading-5 text-slate-100">{text}</pre>
    </div>
  );
}

// Bloklar oynasi yashirilganda ham tirik qoladi: C++ oynasidan qaytganda dastur joyida turadi
function BlocksPane({ hidden, initial, kit, onCode }) {
  const { t } = useI18n();
  const box = useRef(null);
  const send = useRef(onCode);
  send.current = onCode;
  const [state, setState] = useState('loading');   // loading | ready | failed
  const [tries, setTries] = useState(0);
  useEffect(() => {
    let on = true, close = null;
    setState('loading');
    loadBlockly().then(B => { if (!on) return; close = makeWorkspace(B, box.current, { state: initial, kit, onCode: (c, s) => send.current(c, s) }); setState('ready'); }).catch(e => { console.error(e); if (on) setState('failed'); });
    return () => { on = false; close?.(); };
  }, [tries]);
  return (
    <div className={hidden ? 'hidden' : 'relative isolate'}>
      <div ref={box} className="h-[520px] w-full" />
      {state === 'loading' && <p className="absolute inset-0 flex items-center justify-center gap-2 text-sm text-ink-mute"><Spinner className="h-4 w-4" />{t('common.loading')}…</p>}
      {state === 'failed' && <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-sm text-ink-soft" role="alert">{t('stol.blocksFailed')}<button className="btn-secondary" onClick={() => setTries(n => n + 1)}>{t('stol.retry')}</button></div>}
    </div>
  );
}
