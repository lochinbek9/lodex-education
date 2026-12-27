import { useEffect, useMemo, useRef, useState } from 'react';
import { assign, bestCost, confusion, greedyPath, moveCenters, neuronGood, neuronScore, neuronStep, newQ, noisy, seeded, thresholdCost, trainQ } from './logic.js';
import { Note } from './labs.jsx';

const COLORS = ['#7c3aed', '#f59e0b', '#0ea5e9', '#e11d48', '#16a34a'];
const px = v => 30 + v * 25, py = v => 280 - v * 25;   // 0..10 o'qlar
const Axes = ({ axes }) => <><path d="M30 25V280H285" fill="none" stroke="#94a3b8" strokeWidth="1.5" /><text x="285" y="297" fontSize="12" textAnchor="end" fill="#475569">{axes[0]} →</text><text x="34" y="18" fontSize="12" fill="#475569">↑ {axes[1]}</text></>;

/* Bitta neyron: vaznlarni qo'lda yoki "xatodan o'rganish" bilan sozlash */
export function NeuronLab({ config, finish, s }) {
  const [w, setW] = useState([0, 0, 0]);
  const [steps, setSteps] = useState(0);
  const [last, setLast] = useState(null);
  const good = neuronGood(w, config.points), all = good === config.points.length;
  const testGood = neuronGood(w, config.test);
  useEffect(() => { if (all) finish({}); }, [all, finish]);
  // Chegara chizig'i: ball = 0
  const line = useMemo(() => {
    const [a, b, c] = w, out = [];
    if (b) [0, 10].forEach(x => { const y = -(a * x + c) / b; if (y >= 0 && y <= 10) out.push([x, y]); });
    if (a) [0, 10].forEach(y => { const x = -(b * y + c) / a; if (x > 0 && x < 10) out.push([x, y]); });
    return out.slice(0, 2);
  }, [w]);
  const learn = () => { const r = neuronStep(w, config.points); setW(r.w); setLast(r.p); setSteps(n => n + 1); };
  const names = [...config.features, s.nrBias];
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <svg viewBox="0 0 300 305" className="yorug w-full max-w-sm rounded-xl bg-white" role="img" aria-label={s.nrGood(good, config.points.length)}>
        <Axes axes={config.features} />
        {line.length === 2 && <line x1={px(line[0][0])} y1={py(line[0][1])} x2={px(line[1][0])} y2={py(line[1][1])} stroke="#7c3aed" strokeWidth="3" />}
        {config.points.map(p => { const ok = (neuronScore(w, p.x) > 0 ? 1 : 0) === p.y; return <g key={p.t}><circle cx={px(p.x[0])} cy={py(p.x[1])} r="13" fill={ok ? '#dcfce7' : '#fee2e2'} stroke={ok ? '#16a34a' : '#dc2626'} strokeWidth="2" /><text x={px(p.x[0])} y={py(p.x[1]) + 5} fontSize="14" textAnchor="middle">{p.e}</text></g>; })}
      </svg>
      <div>
        {names.map((n, i) => <label key={n} className="mb-3 block text-sm"><span className="flex justify-between"><span>{i < 2 ? s.nrWeight(n) : n}</span><b>{w[i]}</b></span><input type="range" min={i < 2 ? -3 : -15} max={i < 2 ? 3 : 15} step={i < 2 ? 0.1 : 0.5} value={w[i]} onChange={e => { setW(v => v.map((x, k) => (k === i ? Number(e.target.value) : x))); setLast(null); }} className="mt-1 w-full accent-violet-600" /></label>)}
        <p className="rounded-xl bg-slate-50 px-3 py-2 font-mono text-xs">{s.nrScore} = {w[0]} × {config.features[0]} + {w[1]} × {config.features[1]} + ({w[2]})</p>
        <p className="mt-2 text-xs text-ink-mute">{s.nrRule(config.classes[1], config.classes[0])}</p>
        <p className={`mt-3 font-semibold ${all ? 'text-emerald-700' : ''}`} aria-live="polite">{s.nrGood(good, config.points.length)}</p>
        <div className="mt-3 flex flex-wrap gap-2"><button className="btn-primary" disabled={all} onClick={learn}>{s.nrLearn}</button><button className="btn-ghost" onClick={() => { setW([0, 0, 0]); setSteps(0); setLast(null); }}>{s.again}</button></div>
        {steps > 0 && <p className="mt-2 text-sm text-ink-mute">{s.nrSteps(steps)}{last && ` ${s.nrLast(last.t)}`}</p>}
        {all && <Note ok>{s.nrTest(testGood, config.test.length)}<ul className="mt-2">{config.test.map(p => <li key={p.t}>{p.e} {p.t}: {s.thinks(config.classes[neuronScore(w, p.x) > 0 ? 1 : 0])} {(neuronScore(w, p.x) > 0 ? 1 : 0) === p.y ? '✓' : '✗'}</li>)}</ul></Note>}
      </div>
    </div>
  );
}

/* Qaror chegarasi: yolg'on signal va o'tkazib yuborish */
export function ThresholdLab({ config, finish, s }) {
  const [ri, setRi] = useState(0);
  const [th, setTh] = useState(50);
  const [msg, setMsg] = useState(null);
  const r = config.rounds[ri], c = confusion(config.items[r.set || 0], th), items = config.items[r.set || 0];
  const cost = thresholdCost(items, th, r.cost), best = bestCost(items, r.cost);
  const check = () => { const ok = cost === best; setMsg(ok); if (ok && ri === config.rounds.length - 1) finish({}); };
  const cell = (n, t, cl) => <div className={`rounded-xl p-3 ${cl}`}><b className="text-xl">{n}</b><span className="block text-xs">{t}</span></div>;
  return (
    <div>
      <div className="flex justify-between gap-3"><h3 className="font-semibold">{r.title}</h3><span className="shrink-0 text-xs text-ink-mute">{s.level(ri + 1, config.rounds.length)}</span></div>
      <p className="mt-1 text-sm leading-6 text-ink-soft">{r.text}</p>
      <label className="mt-4 block text-sm"><span className="flex justify-between"><span>{s.thSlider}</span><b>{th}%</b></span><input type="range" min="0" max="100" step="5" value={th} onChange={e => { setTh(Number(e.target.value)); setMsg(null); }} className="mt-1 w-full accent-violet-600" /></label>
      <div className="relative mt-3 h-24 rounded-xl bg-slate-50" role="img" aria-label={s.thAxis}>
        <span className="absolute inset-y-0 w-0.5 bg-violet-600" style={{ left: `${3 + th * 0.94}%` }} />
        {items.map((i, k) => <span key={k} title={`${i.p}%`} className={`absolute h-5 w-5 -translate-x-1/2 rounded-full border-2 text-center text-[10px] font-bold leading-4 ${i.y ? 'border-rose-600 bg-rose-100' : 'border-sky-600 bg-sky-100'} ${i.p >= th ? '' : 'opacity-50'}`} style={{ left: `${3 + i.p * 0.94}%`, top: `${8 + (k % 3) * 28}px` }}>{i.y ? '!' : ''}</span>)}
      </div>
      <p className="mt-1 text-xs text-ink-mute">{s.thLegend(r.yes, r.no)}</p>
      <div className="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
        {cell(c.tp, s.thTp, 'bg-emerald-50 text-emerald-900')}{cell(c.fn, s.thFn, 'bg-red-50 text-red-900')}{cell(c.fp, s.thFp, 'bg-amber-50 text-amber-900')}{cell(c.tn, s.thTn, 'bg-slate-50')}
      </div>
      <p className="mt-3 text-sm" aria-live="polite">{s.thCost(c.fn, r.cost.fn, c.fp, r.cost.fp)} <b>{cost}</b></p>
      <button className="btn-primary mt-3" onClick={check}>{s.thPick}</button>
      {msg != null && <Note ok={msg}>{msg ? <><b>{s.right}</b> {r.why}{ri < config.rounds.length - 1 && <div className="mt-3"><button className="btn-primary" onClick={() => { setRi(ri + 1); setTh(50); setMsg(null); }}>{s.next}</button></div>}</> : s.thMore}</Note>}
    </div>
  );
}

/* Yorliqsiz guruhlash: markazlarni qo'yish va siljitish */
export function ClusterLab({ config, finish, s }) {
  const [ri, setRi] = useState(0);
  const r = config.rounds[ri];
  const [cs, setCs] = useState([]);
  const [g, setG] = useState(null);
  const [done, setDone] = useState(false);
  const [n, setN] = useState(0);
  const box = useRef(null);
  const placed = cs.length === r.k;
  const put = (x, y) => { if (!placed) setCs(c => [...c, [Math.min(10, Math.max(0, x)), Math.min(10, Math.max(0, y))]]); };
  const click = e => { const b = box.current.getBoundingClientRect(), k = 300 / b.width; put(((e.clientX - b.left) * k - 30) / 25, (280 - (e.clientY - b.top) * k) / 25); };
  const step = () => {
    const ng = assign(config.points, cs), nc = moveCenters(config.points, ng, cs);
    const same = g && ng.every((v, i) => v === g[i]);
    setG(ng); setCs(nc); setN(n + 1);
    if (same) { setDone(true); if (ri === config.rounds.length - 1 && new Set(ng).size === r.k) finish({}); }
  };
  const reset = () => { setCs([]); setG(null); setDone(false); setN(0); };
  // Tasodifiy markaz nuqtalardan birining ustiga tushadi, shunda bo'sh guruh kam chiqadi
  const random = () => { const free = config.points.filter(p => !cs.some(c => c[0] === p[0] && c[1] === p[1])); put(...free[Math.floor(Math.random() * free.length)]); };
  const full = g && new Set(g).size === r.k;
  return (
    <div>
      <div className="flex justify-between gap-3"><h3 className="font-semibold">{r.text}</h3><span className="shrink-0 text-xs text-ink-mute">{s.level(ri + 1, config.rounds.length)}</span></div>
      <div className="mt-3 grid gap-6 md:grid-cols-2">
        <svg ref={box} viewBox="0 0 300 305" onClick={click} className={`yorug w-full max-w-sm rounded-xl ${placed ? 'bg-white' : 'cursor-crosshair bg-violet-50'}`} role="img" aria-label={config.axes.join(', ')}>
          <Axes axes={config.axes} />
          {config.points.map((p, i) => <circle key={i} cx={px(p[0])} cy={py(p[1])} r="6" fill={g ? COLORS[g[i]] : '#94a3b8'} style={{ transition: 'fill .4s' }} />)}
          {cs.map((c, i) => <g key={i} style={{ transition: 'transform .5s', transform: `translate(${px(c[0])}px,${py(c[1])}px)` }}><path d="M-9-9L9 9M9-9L-9 9" stroke="#fff" strokeWidth="8" /><path d="M-9-9L9 9M9-9L-9 9" stroke={COLORS[i]} strokeWidth="4" /></g>)}
        </svg>
        <div className="text-sm">
          <p className="leading-6">{placed ? s.clStepText : s.clPut(cs.length, r.k)}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {!placed && <button className="btn-secondary" onClick={random}>{s.clRandom}</button>}
            {placed && !done && <button className="btn-primary" onClick={step}>{s.clStep}</button>}
            <button className="btn-ghost" onClick={reset}>{s.again}</button>
          </div>
          {g && <ul className="mt-4 space-y-1" aria-live="polite">{cs.map((_, i) => <li key={i} className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: COLORS[i] }} />{s.clSize(i + 1, g.filter(v => v === i).length)}</li>)}</ul>}
          {done && !full && <Note>{s.clEmpty}</Note>}
          {done && full && <Note ok><b>{s.clDone(n)}</b> {r.why}{ri < config.rounds.length - 1 && <div className="mt-3"><button className="btn-primary" onClick={() => { setRi(ri + 1); reset(); }}>{s.next}</button></div>}</Note>}
        </div>
      </div>
    </div>
  );
}

/* Rag'bat asosida o'rganish: mukofotni o'quvchi belgilaydi */
const ARROWS = ['↑', '→', '↓', '←'];
export function RewardLab({ config, finish, s }) {
  const [li, setLi] = useState(0);
  const level = config.levels[li];
  const [rw, setRw] = useState(level.rewards);
  const [q, setQ] = useState(() => newQ(level.map));
  const [n, setN] = useState(0);
  const [run, setRun] = useState(null);
  const [at, setAt] = useState(0);
  const over = run && at >= run.path.length - 1;
  const pos = run ? run.path[at] : null;
  useEffect(() => { if (!run || over) return undefined; const t = setTimeout(() => setAt(a => a + 1), 220); return () => clearTimeout(t); }, [run, at, over]);
  useEffect(() => { if (over && run.end === 'goal' && li === config.levels.length - 1) finish({}); }, [over, run, li, config, finish]);
  const clear = l => { setQ(newQ(l.map)); setN(0); setRun(null); setAt(0); };
  const train = k => { setQ(trainQ(level.map, rw, q, k, seeded(n * 17 + 5))); setN(n + k); setRun(null); setAt(0); };
  const busy = run && !over;
  return (
    <div>
      <div className="flex justify-between gap-3"><h3 className="font-semibold">{level.text}</h3><span className="shrink-0 text-xs text-ink-mute">{s.level(li + 1, config.levels.length)}</span></div>
      <div className="mt-4 flex flex-wrap gap-6">
        <div className="grid w-full max-w-[300px] gap-1 self-start" style={{ gridTemplateColumns: `repeat(${level.map[0].length}, 1fr)` }}>
          {level.map.flatMap((row, y) => [...row].map((c, x) => { const v = q[y][x], m = Math.max(...v), known = n > 0 && v.some(z => z !== 0) && !'#GX'.includes(c); return (
            <div key={`${x}-${y}`} className={`relative flex aspect-square items-center justify-center rounded-lg text-2xl ${c === '#' ? 'bg-slate-300' : c === 'G' ? 'bg-amber-100' : c === 'X' ? 'bg-red-100' : 'bg-violet-50'}`}>
              {pos && pos[0] === x && pos[1] === y ? '🤖' : { '#': '🧱', G: '⭐', C: '🔋', X: '🕳️', S: pos ? '' : '🤖' }[c] || ''}
              {known && <span className="absolute bottom-0.5 right-1 text-sm font-bold text-violet-700">{ARROWS[v.indexOf(m)]}</span>}
            </div>); }))}
        </div>
        <div className="min-w-[220px] flex-1 text-sm">
          {Object.keys(rw).map(k => <label key={k} className="mb-3 block"><span className="flex justify-between"><span>{s.rwNames[k]}</span><b>{rw[k] > 0 ? `+${rw[k]}` : rw[k]}</b></span><input type="range" min={k === 'goal' ? 0 : -10} max={k === 'step' ? 0 : 10} value={rw[k]} disabled={!level.edit || busy} onChange={e => { setRw({ ...rw, [k]: Number(e.target.value) }); clear(level); }} className="mt-1 w-full accent-violet-600 disabled:opacity-40" /></label>)}
          <p>{s.rwTries(n)}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button className="btn-secondary" disabled={busy} onClick={() => train(5)}>{s.rwTrain(5)}</button>
            <button className="btn-secondary" disabled={busy} onClick={() => train(300)}>{s.rwTrain(300)}</button>
            <button className="btn-primary" disabled={!n || busy} onClick={() => { setRun(greedyPath(level.map, rw, q)); setAt(0); }}>{s.rwShow}</button>
            <button className="btn-ghost" disabled={busy} onClick={() => { setRw(level.rewards); clear(level); }}>{s.again}</button>
          </div>
        </div>
      </div>
      {over && <Note ok={run.end === 'goal'}>{run.end === 'goal' ? <><b>{s.goal}</b> {level.why}{li < config.levels.length - 1 && <div className="mt-3"><button className="btn-primary" onClick={() => { const l = config.levels[li + 1]; setLi(li + 1); setRw(l.rewards); clear(l); }}>{s.nextLevel}</button></div>}</> : run.end === 'trap' ? s.rwTrap : n < 300 ? s.rwFew : level.hint || s.rwLoop}</Note>}
    </div>
  );
}

/* Diffuziya: shovqin kamaygan sari rasm ko'rinadi */
export function NoiseLab({ config, finish, s }) {
  const [i, setI] = useState(0);
  const [k, setK] = useState(0);
  const [pick, setPick] = useState(null);
  const [log, setLog] = useState([]);
  const r = config.rounds[i], ok = pick === r.a, last = i === config.rounds.length - 1;
  const grid = noisy(r.rows, ok ? 1 : k / 10, 11 + i * 7);
  const choose = v => { setPick(v); if (v === r.a) { setLog([...log, k]); if (last) finish({}); } };
  return (
    <div>
      <div className="flex justify-between"><h3 className="font-semibold">{s.nsQ}</h3><span className="text-xs text-ink-mute">{s.level(i + 1, config.rounds.length)}</span></div>
      <div className="mt-4 flex flex-wrap gap-6">
        <div className="grid w-full max-w-[260px] self-start overflow-hidden rounded-xl" role="img" aria-label={ok ? r.options[r.a] : s.nsStep(k)} style={{ gridTemplateColumns: `repeat(${r.rows[0].length}, 1fr)` }}>{grid.flatMap((row, y) => row.map((v, x) => <span key={`${x}-${y}`} className="aspect-square" style={{ background: `rgb(${255 - v * 164}, ${255 - v * 222}, ${255 - v * 73})` }} />))}</div>
        <div className="min-w-[200px] flex-1">
          <p className="text-sm font-semibold" aria-live="polite">{s.nsStep(k)}</p>
          <button className="btn-secondary mt-2" disabled={k >= 10 || ok} onClick={() => { setK(k + 1); setPick(null); }}>{s.nsClean}</button>
          <div className="mt-4 space-y-2">{r.options.map((o, v) => <button key={o} disabled={ok} onClick={() => choose(v)} className={`block w-full rounded-xl border-2 px-4 py-2 text-left text-sm font-medium ${pick === v ? (ok ? 'border-emerald-500 bg-emerald-50' : 'border-red-400 bg-red-50') : 'border-slate-200 hover:border-violet-400'}`}>{o}</button>)}</div>
        </div>
      </div>
      {pick != null && <Note ok={ok}>{ok ? <><b>{s.nsFound(k)}</b> {r.why}{!last && <div className="mt-3"><button className="btn-primary" onClick={() => { setI(i + 1); setK(0); setPick(null); }}>{s.next}</button></div>}</> : s.nsNo}</Note>}
    </div>
  );
}
