import { useEffect, useMemo, useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { read, write } from '../../api/client.js';
import { GUEST } from '../../api/guest.js';
import { feedPick, inferences, nearestLabel, nextWords, rankBy, robotRun, shuffled } from './logic.js';

const Bar = ({ v, color = 'bg-violet-500' }) => <span className="block h-2 w-full rounded-full bg-slate-100"><span className={`block h-2 rounded-full ${color}`} style={{ width: `${Math.round(v * 100)}%` }} /></span>;
export const Note = ({ ok, children }) => <div aria-live="polite" className={`mt-4 rounded-xl border p-4 text-sm leading-6 ${ok ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-amber-200 bg-amber-50 text-amber-900'}`}>{children}</div>;

/* Saralash: har bir narsani to'g'ri guruhga qo'yish, sababi darhol aytiladi */
export function SortLab({ config, finish, s }) {
  const total = config.items.length;
  const [queue, setQueue] = useState(() => shuffled(config.items.map((_, i) => i)));
  const [missed, setMissed] = useState([]);
  const [picked, setPicked] = useState(null);
  const item = config.items[queue[0]];
  const next = () => {
    const ok = picked === item.b;
    const rest = ok ? queue.slice(1) : [...queue.slice(1), queue[0]];
    if (!ok) setMissed(m => [...new Set([...m, queue[0]])]);
    setQueue(rest); setPicked(null);
    if (!rest.length) finish({ score: Math.round(((total - missed.length) / total) * 100) });
  };
  if (!item) return <p className="font-medium">{s.sortScore(total - missed.length, total)}</p>;
  return (
    <div>
      <p className="text-xs font-medium text-ink-mute">{s.left(queue.length)}</p>
      <div className="mt-3 flex min-h-[110px] items-center justify-center gap-4 rounded-2xl bg-violet-50 px-5 py-6 text-center">
        {item.e && <span className="text-4xl" aria-hidden="true">{item.e}</span>}<span className="text-lg font-semibold">{item.t}</span>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {config.buckets.map((b, i) => (
          <button key={b} disabled={picked != null} onClick={() => setPicked(i)}
            className={`btn border-2 py-3 disabled:opacity-100 ${picked == null ? 'border-slate-200 bg-white hover:border-violet-400' : i === item.b ? 'border-emerald-500 bg-emerald-50' : i === picked ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-white'}`}>{b}</button>
        ))}
      </div>
      {picked != null && <Note ok={picked === item.b}><b>{picked === item.b ? s.right : s.notQuite}.</b> {item.why}<div className="mt-3"><button className="btn-primary" onClick={next} autoFocus>{s.next}</button></div></Note>}
    </div>
  );
}

/* Qadamlarni tartiblash */
export function OrderLab({ config, finish, s }) {
  const [ri, setRi] = useState(0);
  const round = config.rounds[ri];
  const pool = useMemo(() => shuffled(round.steps.map((_, i) => i), 3 + ri), [round, ri]);
  const [mine, setMine] = useState([]);
  const [state, setState] = useState(null);
  const check = () => {
    const bad = mine.findIndex((v, i) => v !== i);
    setState(bad);
    if (bad === -1 && ri === config.rounds.length - 1) finish({});
  };
  return (
    <div>
      <div className="flex justify-between gap-3"><h3 className="font-semibold">{round.title}</h3><span className="shrink-0 text-xs text-ink-mute">{s.level(ri + 1, config.rounds.length)}</span></div>
      <div className="mt-4 grid gap-6 md:grid-cols-2">
        <div><p className="text-xs font-semibold text-ink-mute">{s.orderPick}</p>
          <div className="mt-2 space-y-2">{pool.map(i => <button key={i} disabled={mine.includes(i)} onClick={() => { setMine(m => [...m, i]); setState(null); }} className="block w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-left text-sm hover:border-violet-400 disabled:opacity-30">{round.steps[i]}</button>)}</div>
        </div>
        <div><p className="text-xs font-semibold text-ink-mute">{s.orderMine}</p>
          <ol className="mt-2 space-y-2">{mine.map((i, k) => <li key={i} className={`flex gap-3 rounded-xl px-4 py-2.5 text-sm ${state === k ? 'bg-amber-100' : 'bg-violet-50'}`}><b>{k + 1}</b>{round.steps[i]}</li>)}</ol>
          {!mine.length && <p className="mt-2 text-sm text-ink-mute">{s.orderEmpty}</p>}
          {state !== -1 && <div className="mt-3 flex flex-wrap gap-2">
            <button className="btn-ghost" disabled={!mine.length} onClick={() => { setMine(m => m.slice(0, -1)); setState(null); }}>{s.undo}</button>
            <button className="btn-primary" disabled={mine.length !== round.steps.length} onClick={check}>{s.check}</button>
          </div>}
        </div>
      </div>
      {state != null && (state === -1
        ? <Note ok><b>{s.right}</b> {round.why}{ri < config.rounds.length - 1 && <div className="mt-3"><button className="btn-primary" onClick={() => { setRi(ri + 1); setMine([]); setState(null); }}>{s.next}</button></div>}</Note>
        : <Note>{s.orderBad(state + 1)}</Note>)}
    </div>
  );
}

/* Robot: buyruqlar ketma-ketligi */
const CMD = { F: '⬆', L: '↺', R: '↻' };
export function RobotLab({ config, finish, s }) {
  const [li, setLi] = useState(0);
  const level = config.levels[li];
  const [prog, setProg] = useState(level.start || []);
  const [run, setRun] = useState(null);   // { path, end }
  const [at, setAt] = useState(0);
  const [sel, setSel] = useState(null);   // almashtirish uchun tanlangan buyruq
  const first = useMemo(() => robotRun(level, []).path[0], [level]);
  const pos = run ? run.path[at] : first;
  const over = run && at === run.path.length - 1;
  useEffect(() => {
    if (!run || over) return undefined;
    const t = setTimeout(() => setAt(a => a + 1), 380);
    return () => clearTimeout(t);
  }, [run, at, over]);
  useEffect(() => { if (over && run.end === 'goal' && li === config.levels.length - 1) finish({}); }, [over, run, li, config, finish]);
  const edit = fn => { setProg(fn); setRun(null); setAt(0); setSel(null); };
  const go = i => { setLi(i); setProg(config.levels[i].start || []); setRun(null); setAt(0); setSel(null); };
  const cmds = [['F', s.forward], ['L', s.turnL], ['R', s.turnR]];
  return (
    <div>
      <div className="flex justify-between gap-3"><h3 className="font-semibold">{level.text}</h3><span className="shrink-0 text-xs text-ink-mute">{s.level(li + 1, config.levels.length)}</span></div>
      <div className="mt-4 flex flex-wrap gap-6">
        <div className="grid w-full max-w-[290px] gap-1 self-start" style={{ gridTemplateColumns: `repeat(${level.map[0].length}, 1fr)` }}>
          {level.map.flatMap((row, y) => [...row].map((c, x) => (
            <div key={`${x}-${y}`} className={`flex aspect-square items-center justify-center rounded-lg text-2xl ${c === '#' ? 'bg-slate-300' : c === 'G' ? 'bg-amber-100' : 'bg-violet-50'}`}>
              {pos.x === x && pos.y === y ? <span className="transition-transform" style={{ transform: `rotate(${pos.d * 90}deg)` }}><svg viewBox="0 0 24 24" className="h-8 w-8" aria-label="robot"><rect x="4" y="6" width="16" height="15" rx="4" fill="#7c3aed" /><path d="M12 1l5 6H7z" fill="#f59e0b" /><circle cx="9" cy="12" r="1.8" fill="#fff" /><circle cx="15" cy="12" r="1.8" fill="#fff" /></svg></span> : c === 'G' ? '⭐' : c === '#' ? '🧱' : ''}
            </div>
          )))}
        </div>
        <div className="min-w-[220px] flex-1">
          <div className="flex flex-wrap gap-2">{cmds.map(([c, name]) => <button key={c} className="btn-secondary" disabled={(sel == null && prog.length >= level.max) || (run && !over)} onClick={() => edit(p => (sel == null ? [...p, c] : p.map((v, k) => (k === sel ? c : v))))}><span aria-hidden="true">{CMD[c]}</span>{name}</button>)}</div>
          <p className="mt-4 text-xs font-semibold text-ink-mute">{s.program} · {s.maxSteps(level.max)}</p>
          <ol className="mt-2 flex min-h-[44px] flex-wrap gap-1.5">
            {prog.map((c, i) => <li key={i}><button aria-pressed={sel === i} aria-label={`${i + 1}. ${cmds.find(x => x[0] === c)[1]}`} disabled={run && !over} onClick={() => setSel(sel === i ? null : i)} className={`h-10 min-w-10 rounded-lg px-2 text-sm font-semibold ${sel === i ? 'ring-2 ring-amber-500' : ''} ${run && at - 1 === i ? 'bg-violet-600 text-white' : 'bg-violet-100 text-violet-900'}`}><small className="mr-1 opacity-60">{i + 1}</small>{CMD[c]}</button></li>)}
            {!prog.length && <li className="text-sm text-ink-mute">{s.emptyProgram}</li>}
          </ol>
          <p className="mt-2 text-xs text-ink-mute">{s.editHint}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="btn-secondary" disabled={!prog.length || (run && !over)} onClick={() => edit(p => p.filter((_, k) => k !== (sel ?? p.length - 1)))}>{sel == null ? s.undo : s.del}</button>
            <button className="btn-primary" disabled={!prog.length || (run && !over)} onClick={() => { setRun(robotRun(level, prog)); setAt(0); }}><Icon name="play" className="h-4 w-4" />{s.run}</button>
            <button className="btn-ghost" onClick={() => edit(() => level.start || [])}>{s.again}</button>
          </div>
        </div>
      </div>
      {over && <Note ok={run.end === 'goal'}>{run.end === 'goal' ? <><b>{s.goal}</b> {level.why}{li < config.levels.length - 1 && <div className="mt-3"><button className="btn-primary" onClick={() => go(li + 1)}>{s.nextLevel}</button></div>}</> : run.end === 'crash' ? s.crash(run.path.length - 1) : s.short}</Note>}
    </div>
  );
}

/* Ma'lumot to'plami: misol tanlash va yorliqni tuzatish */
export function DatasetLab({ config, finish, s }) {
  const [on, setOn] = useState(config.train.map(t => !!t.on));
  const [lab, setLab] = useState(config.train.map(t => t.y));
  const train = config.train.map((t, i) => ({ ...t, y: lab[i], i })).filter((_, i) => on[i]);
  const res = config.test.map(t => ({ ...t, near: nearestLabel(train, t.x) }));
  const good = res.filter(r => r.near && r.near.y === r.y).length;
  const all = good === config.test.length;
  useEffect(() => { if (all) finish({}); }, [all, finish]);
  return (
    <div>
      <h3 className="font-semibold">{s.trainSet}</h3><p className="mt-1 text-sm text-ink-mute">{s.trainHint}</p>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {config.train.map((t, i) => (
          <div key={i} className={`rounded-xl border-2 p-2 text-center text-sm ${on[i] ? 'border-violet-400 bg-violet-50' : 'border-slate-200 bg-white opacity-70'}`}>
            <button className="block w-full" aria-pressed={on[i]} onClick={() => setOn(o => o.map((v, k) => (k === i ? !v : v)))}><span className="block text-3xl">{t.e}</span><span className="block font-medium">{t.t}</span><span className="block text-xs text-ink-mute">{on[i] ? s.used : s.unused}</span></button>
            <button className="mt-1.5 rounded-lg bg-white px-2 py-1 text-xs font-semibold text-violet-800 ring-1 ring-violet-200" onClick={() => setLab(l => l.map((v, k) => (k === i ? (v + 1) % config.labels.length : v)))}>{s.label}: {config.labels[lab[i]]}</button>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-baseline justify-between"><h3 className="font-semibold">{s.testSet}</h3><b aria-live="polite" className={all ? 'text-emerald-700' : 'text-amber-700'}>{s.accuracy(good, config.test.length)}</b></div>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {res.map(r => { const ok = r.near && r.near.y === r.y; return (
          <li key={r.t} className={`flex items-center gap-3 rounded-xl border p-3 text-sm ${ok ? 'border-emerald-300 bg-emerald-50' : 'border-red-300 bg-red-50'}`}><span className="text-3xl">{r.e}</span><span><b>{r.t}</b><br />{r.near ? <>{s.thinks(config.labels[r.near.y])}<span className="block text-xs text-ink-mute">{s.because(r.near.t)}</span></> : s.none}</span><span className="ml-auto">{ok ? '✓' : '✗'}</span></li>
        ); })}
      </ul>
    </div>
  );
}

/* Keyingi so'zni sanoq bo'yicha tanlash */
export function NextWordLab({ config, finish, s }) {
  const [line, setLine] = useState([]);
  const [made, setMade] = useState([]);
  const last = line[line.length - 1];
  const opts = last ? nextWords(config.corpus, last).slice(0, 5) : [];
  const pick = w => {
    if (w !== '.' && line.length < 11) return setLine(l => [...l, w]);
    const m = [...made, line.join(' ')];
    setMade(m); setLine([]);
    if (m.length >= config.need) finish({});
    return undefined;
  };
  return (
    <div>
      <details className="rounded-xl bg-slate-50 p-4 text-sm" open><summary className="cursor-pointer font-semibold">{s.nwCorpus}</summary><ul className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-2">{config.corpus.map(c => <li key={c}>{c}</li>)}</ul></details>
      <p className="mt-5 text-xs font-semibold text-ink-mute">{s.nwText}</p>
      <p className="mt-1 min-h-[52px] rounded-xl border-2 border-violet-200 px-4 py-3 text-lg font-semibold">{line.join(' ')}<span className="ml-1 animate-pulse text-violet-500">▍</span></p>
      {!last ? <div className="mt-4"><p className="text-sm text-ink-soft">{s.nwStart}:</p><div className="mt-2 flex flex-wrap gap-2">{config.starts.map(w => <button key={w} className="btn-secondary" onClick={() => setLine([w])}>{w}</button>)}</div></div> : (
        <div className="mt-4"><p className="text-sm text-ink-soft">{s.nwNext(last)}</p>
          <div className="mt-2 space-y-2">{opts.map(o => <button key={o.w} onClick={() => pick(o.w)} className="grid w-full grid-cols-[minmax(90px,1fr)_2fr_70px] items-center gap-3 rounded-xl border border-slate-200 px-4 py-2.5 text-left text-sm hover:border-violet-400"><b>{o.w === '.' ? `⏹ ${s.nwEnd}` : o.w}</b><Bar v={o.p} /><span className="text-right text-xs text-ink-mute">{Math.round(o.p * 100)}% · {s.nwTimes(o.n)}</span></button>)}</div>
        </div>
      )}
      <p className="mt-5 text-sm font-semibold">{s.nwMade(Math.min(made.length, config.need), config.need)}</p>
      <ul className="mt-1 list-disc pl-5 text-sm text-ink-soft">{made.map((m, i) => <li key={i}>{m}.</li>)}</ul>
    </div>
  );
}

/* Rasm = sonlar */
export function PixelsLab({ config, finish, s }) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const r = config.rounds[i];
  const ok = pick === r.a;
  const last = i === config.rounds.length - 1;
  return (
    <div>
      <div className="flex justify-between"><h3 className="font-semibold">{s.pxQ}</h3><span className="text-xs text-ink-mute">{s.level(i + 1, config.rounds.length)}</span></div>
      <div className="mt-4 flex flex-wrap gap-6">
        <div className="yorug grid w-full max-w-[280px] self-start overflow-hidden rounded-xl border border-slate-200 bg-white" style={{ gridTemplateColumns: `repeat(${r.rows[0].length}, 1fr)` }}>
          {r.rows.flatMap((row, y) => [...row].map((c, x) => { const v = Number(c); return <span key={`${x}-${y}`} className="flex aspect-square items-center justify-center font-mono text-xs transition-colors duration-700" style={ok ? { background: `rgba(91,33,182,${v / 9})`, color: 'transparent' } : undefined}>{v}</span>; }))}
        </div>
        <div className="min-w-[200px] flex-1 space-y-2">
          {r.options.map((o, k) => <button key={o} disabled={ok} onClick={() => { setPick(k); if (k === r.a && last) finish({}); }} className={`block w-full rounded-xl border-2 px-4 py-2.5 text-left text-sm font-medium ${pick === k ? (ok ? 'border-emerald-500 bg-emerald-50' : 'border-red-400 bg-red-50') : 'border-slate-200 hover:border-violet-400'}`}>{o}</button>)}
        </div>
      </div>
      {pick != null && <Note ok={ok}><b>{ok ? s.right : `${s.notQuite}.`}</b> {ok ? r.why : config.hint}{ok && !last && <div className="mt-3"><button className="btn-primary" onClick={() => { setI(i + 1); setPick(null); }}>{s.next}</button></div>}</Note>}
    </div>
  );
}

/* Mezon vaznlari natijani qanday o'zgartiradi */
export function CriteriaLab({ config, finish, s }) {
  const [w, setW] = useState(config.criteria.map(() => 1));
  const [got, setGot] = useState([]);
  const rank = rankBy(config.items, w);
  const max = Math.max(1, rank[0].score);
  const sole = rank[0].score > rank[1].score ? rank[0].i : -1;
  useEffect(() => { if (sole >= 0 && config.goals.includes(sole)) setGot(g => (g.includes(sole) ? g : [...g, sole])); }, [sole, config]);
  useEffect(() => { if (got.length === config.goals.length) finish({}); }, [got, config, finish]);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div><h3 className="font-semibold">{s.crWeight}</h3>
        {config.criteria.map((c, i) => <label key={c} className="mt-3 block text-sm"><span className="flex justify-between"><span>{c}</span><b>{w[i]}</b></span><input type="range" min="0" max="5" value={w[i]} onChange={e => setW(x => x.map((v, k) => (k === i ? Number(e.target.value) : v)))} className="mt-1 w-full accent-violet-600" /></label>)}
        <h3 className="mt-6 font-semibold">{s.crTasks}</h3>
        <ul className="mt-2 space-y-1 text-sm">{config.goals.map(g => <li key={g} className={got.includes(g) ? 'text-emerald-700' : ''}>{got.includes(g) ? '✓' : '○'} {s.crFirst(config.items[g].t)}</li>)}</ul>
      </div>
      <div><h3 className="font-semibold">{s.crRank}</h3>
        <ol className="mt-3 space-y-2">{rank.map((r, k) => <li key={r.t} className="rounded-xl border border-slate-200 p-3 text-sm"><div className="flex justify-between"><span><b>{k + 1}. {r.e} {r.t}</b></span><b>{r.score}</b></div><p className="mb-2 text-xs text-ink-mute">{r.d}</p><Bar v={r.score / max} /></li>)}</ol>
      </div>
    </div>
  );
}

/* Prompt: aytilmagan joyni model o'zi to'ldiradi */
function Scene({ slots, pick }) {
  const o = slots.map((x, i) => x.options[pick[i]]);
  const bg = o.map(x => x.bg).find(Boolean) || '#e0f2fe';
  return <div className="relative flex h-44 items-end justify-center gap-1 overflow-hidden rounded-2xl p-4" style={{ background: bg }} role="img" aria-label={o.map(x => x.t).join(', ')}>{o.map((x, i) => x.e && <span key={i} className={x.sky ? 'absolute right-4 top-3 text-4xl' : 'text-6xl'}>{x.e}</span>)}</div>;
}
export function PromptLab({ config, finish, s }) {
  const [ri, setRi] = useState(0);
  const target = config.targets[ri];
  const [pick, setPick] = useState(config.slots.map(() => -1));
  const [made, setMade] = useState(null);
  const text = pick.map((p, i) => (p < 0 ? null : config.slots[i].options[p].t)).filter(Boolean).join(', ');
  const make = () => {
    const out = pick.map((p, i) => (p >= 0 ? p : (target[i] + 1 + Math.floor(Math.random() * (config.slots[i].options.length - 1))) % config.slots[i].options.length));
    const missing = config.slots.filter((_, i) => pick[i] < 0).map(x => x.name);
    const ok = !missing.length && out.every((v, i) => v === target[i]);
    setMade({ out, missing, ok });
    if (ok && ri === config.targets.length - 1) finish({});
  };
  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div><p className="mb-2 flex justify-between text-sm font-semibold"><span>{s.prTarget}</span><span className="text-xs text-ink-mute">{s.level(ri + 1, config.targets.length)}</span></p><Scene slots={config.slots} pick={target} /></div>
        <div><p className="mb-2 text-sm font-semibold">{s.prMine}</p>{made ? <Scene slots={config.slots} pick={made.out} /> : <div className="flex h-44 items-center justify-center rounded-2xl bg-slate-100 text-4xl text-slate-300">?</div>}</div>
      </div>
      <h3 className="mt-5 font-semibold">{s.prSlots}</h3>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">{config.slots.map((x, i) => <label key={x.name} className="text-sm"><span className="label">{x.name}</span><select className="input" value={pick[i]} onChange={e => { setPick(p => p.map((v, k) => (k === i ? Number(e.target.value) : v))); setMade(null); }}><option value={-1}>— {s.prSkip} —</option>{x.options.map((o, k) => <option key={o.t} value={k}>{o.t}</option>)}</select></label>)}</div>
      <p className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-sm"><span className="text-ink-mute">{s.prYour}:</span> <b>{s.prNone}{text && `: ${text}`}</b></p>
      <button className="btn-primary mt-4" onClick={make}><Icon name="sparkle" className="h-4 w-4" />{s.prMake}</button>
      {made && <Note ok={made.ok}>{made.ok ? <><b>{s.prOk}</b>{ri < config.targets.length - 1 && <div className="mt-3"><button className="btn-primary" onClick={() => { setRi(ri + 1); setPick(config.slots.map(() => -1)); setMade(null); }}>{s.next}</button></div>}</> : made.missing.length ? s.prMissing(made.missing.join(', ')) : s.prWrong}</Note>}
    </div>
  );
}

/* Ilova ruxsatlari va ulardan chiqadigan xulosalar */
export function ProfileLab({ config, finish, s }) {
  const [ri, setRi] = useState(0);
  const r = config.rounds[ri];
  const [on, setOn] = useState(r.data.map((_, i) => i));
  const [msg, setMsg] = useState(null);
  const known = inferences(r, on);
  const check = () => {
    const miss = r.data.findIndex((d, i) => d.need && !on.includes(i));
    const extra = r.data.some((d, i) => !d.need && on.includes(i));
    const ok = miss < 0 && !extra;
    setMsg({ ok, text: miss >= 0 ? s.pfBroken(r.data[miss].t) : extra ? s.pfExtra : s.pfOk });
    if (ok && ri === config.rounds.length - 1) finish({});
  };
  return (
    <div>
      <div className="flex justify-between gap-3"><h3 className="font-semibold">{r.e} {s.pfAsk(r.app)}</h3><span className="text-xs text-ink-mute">{s.level(ri + 1, config.rounds.length)}</span></div>
      <p className="mt-1 text-sm text-ink-mute">{r.about}</p>
      <div className="mt-4 grid gap-6 md:grid-cols-2">
        <ul className="space-y-2">{r.data.map((d, i) => <li key={d.t}><label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 px-4 py-2.5 text-sm"><input type="checkbox" className="h-5 w-5 accent-violet-600" checked={on.includes(i)} onChange={() => { setOn(o => (o.includes(i) ? o.filter(x => x !== i) : [...o, i])); setMsg(null); }} />{d.t}<span className="ml-auto text-xs text-ink-mute">{on.includes(i) ? s.on : s.off}</span></label></li>)}</ul>
        <div className="rounded-2xl bg-slate-900 p-4 text-sm text-slate-100"><b>{s.pfKnows}</b><ul className="mt-2 space-y-2" aria-live="polite">{known.map(k => <li key={k.t}>👁 {k.t}</li>)}{!known.length && <li className="text-emerald-300">{s.pfNothing}</li>}</ul></div>
      </div>
      <button className="btn-primary mt-4" onClick={check}>{s.check}</button>
      {msg && <Note ok={msg.ok}>{msg.text}{msg.ok && ri < config.rounds.length - 1 && <div className="mt-3"><button className="btn-primary" onClick={() => { setOn(config.rounds[ri + 1].data.map((_, i) => i)); setRi(ri + 1); setMsg(null); }}>{s.next}</button></div>}</Note>}
    </div>
  );
}

/* Tavsiya lentasi: avval torayadi, keyin o'quvchi uni ataylab kengaytiradi */
export function FeedLab({ config, finish, s }) {
  const [w, setW] = useState(() => config.topics.map(() => 1));
  const [cards, setCards] = useState(() => shuffled(config.topics.map((_, i) => i)).slice(0, 4));
  const [clicks, setClicks] = useState([]);
  const stage2 = clicks.length >= config.clicks;
  const total = w.reduce((a, b) => a + b, 0);
  const wide = w.filter(x => x / total >= 0.1).length;
  const done = stage2 && wide >= config.wide;
  useEffect(() => { if (done) finish({}); }, [done, finish]);
  const click = i => {
    const nw = w.map((v, k) => (k === i ? v + 3 : v * 0.75));
    setW(nw); setClicks(c => [...c, i]);
    const picks = feedPick(nw, 4, Math.random);
    // Kengaytirish bosqichida qidiruv: eng kam ko'rilgan mavzulardan ham chiqadi
    if (clicks.length + 1 >= config.clicks) { const rare = nw.map((v, k) => [v, k]).sort((a, b) => a[0] - b[0]); picks[2] = rare[0][1]; picks[3] = rare[1][1]; }
    setCards(picks);
  };
  return (
    <div>
      <div className="flex justify-between text-sm"><h3 className="font-semibold">{s.fdPick}</h3><span className="text-ink-mute">{stage2 ? s.fdNow(wide) : s.fdSeen(clicks.length, config.clicks)}</span></div>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">{cards.map((i, k) => { const x = config.topics[i]; return <button key={k} onClick={() => click(i)} className="rounded-2xl border border-slate-200 p-3 text-left hover:border-violet-400"><span className="flex h-20 items-center justify-center rounded-xl text-4xl" style={{ background: x.c }}>{x.e}</span><span className="mt-2 block text-sm font-medium">{x.v[(clicks.length + k) % x.v.length]}</span><span className="text-xs text-ink-mute">{x.t}</span></button>; })}</div>
      {stage2 && !done && <Note>{s.fdStage2}</Note>}
      <h3 className="mt-6 text-sm font-semibold">{s.fdShare}</h3>
      <ul className="mt-2 space-y-1.5">{config.topics.map((x, i) => <li key={x.t} className="grid grid-cols-[110px_1fr_40px] items-center gap-3 text-xs"><span>{x.e} {x.t}</span><Bar v={w[i] / total} /><span className="text-right">{Math.round((w[i] / total) * 100)}%</span></li>)}</ul>
    </div>
  );
}

/* Loyiha: qadamlar, natija va chop etish. Qoralama shu brauzerda, har o'quvchining o'z hisobida turadi. */
const NO_DRAFT = { done: [], a: [] };
function loadDraft(userId, id) {
  const own = read(`loyiha:${userId}:${id}`, null);
  if (own) return own;
  if (userId === GUEST) return NO_DRAFT;
  // Eski qoralama hisobga bog'lanmagan edi: egasi aniq, ya'ni brauzerda bitta hisob bo'lsagina olinadi
  return (Object.keys(read('users', {})).length === 1 && read(`loyiha:${id}`, null)) || NO_DRAFT;
}
export function ProjectLab({ config, finish, s, id }) {
  const { user } = useAuth();
  const owner = user?.id || GUEST;
  const [d, setD] = useState(() => loadDraft(owner, id));
  useEffect(() => { if (d !== NO_DRAFT) write(`loyiha:${owner}:${id}`, d); }, [d, owner, id]);
  const [warn, setWarn] = useState(false);
  const len = i => (d.a[i] || '').trim().length;
  const ready = config.steps.every((_, i) => d.done.includes(i)) && config.fields.every((f, i) => len(i) >= f.min);
  return (
    <div>
      <h3 className="font-semibold">{s.pjSteps}</h3>
      <ol className="mt-3 space-y-2">{config.steps.map((x, i) => <li key={i}><label className={`flex cursor-pointer gap-3 rounded-xl border px-4 py-3 text-sm leading-6 ${d.done.includes(i) ? 'border-emerald-300 bg-emerald-50' : 'border-slate-200'}`}><input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-emerald-600" checked={d.done.includes(i)} onChange={() => setD(v => ({ ...v, done: v.done.includes(i) ? v.done.filter(k => k !== i) : [...v.done, i] }))} /><span><b>{i + 1}.</b> {x}</span></label></li>)}</ol>
      <h3 className="mt-6 font-semibold">{s.pjAnswers}</h3>
      {config.fields.map((f, i) => <label key={f.q} className="mt-3 block text-sm"><span className="label">{f.q}</span><textarea rows={3} className="input print:hidden" value={d.a[i] || ''} onChange={e => { const t = e.target.value; setD(v => { const a = [...v.a]; a[i] = t; return { ...v, a }; }); }} /><span className="hidden whitespace-pre-wrap break-words leading-6 print:block">{d.a[i] || '—'}</span><span className={`text-xs print:hidden ${len(i) >= f.min ? 'text-emerald-700' : 'text-ink-mute'}`}>{len(i) >= f.min ? '✓' : s.pjShort(f.min)}</span></label>)}
      <p className="mt-3 text-xs text-ink-mute">🔒 {s.pjNote}</p>
      <div className="no-print mt-4 flex flex-wrap gap-2"><button className="btn-primary" onClick={() => { setWarn(!ready); if (ready) finish({}); }}>{s.pjSave}</button><button className="btn-secondary" onClick={() => window.print()}><Icon name="printer" className="h-4 w-4" />{s.pjPrint}</button></div>
      {warn && !ready && <Note>{s.pjNeed}</Note>}
    </div>
  );
}
