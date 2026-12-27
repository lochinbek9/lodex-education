import { useEffect, useMemo, useState } from 'react';
import { bestDegree, bpeMerge, bpePairs, bpeStart, descend, descentOk, fairOk, groupStats, kAnon, loss, polyAt, polyErr, polyFit, softmax, tempOk } from './logic.js';
import { Note } from './labs.jsx';

const Range = ({ label, value, show, ...p }) => <label className="mb-3 block text-sm"><span className="flex justify-between gap-3"><span>{label}</span><b className="shrink-0">{show ?? value}</b></span><input type="range" value={value} {...p} className="mt-1 w-full accent-violet-600 disabled:opacity-40" /></label>;
const Head = ({ title, i, n, s }) => <div className="flex justify-between gap-3"><h3 className="font-semibold">{title}</h3>{n > 1 && <span className="shrink-0 text-xs text-ink-mute">{s.level(i + 1, n)}</span>}</div>;
const Next = ({ show, onClick, s }) => (show ? <div className="mt-3"><button className="btn-primary" onClick={onClick}>{s.next}</button></div> : null);

/* Gradient tushish: qadam kattaligi va boshlanish joyi */
export function DescentLab({ config, finish, s }) {
  const [ri, setRi] = useState(0);
  const r = config.rounds[ri], last = ri === config.rounds.length - 1;
  const [lr, setLr] = useState(r.lr);
  const [start, setStart] = useState(r.start);
  const [run, setRun] = useState(null);
  const [at, setAt] = useState(0);
  const over = run && at >= run.path.length - 1, ok = over && descentOk(run, r.goal);
  useEffect(() => { if (!run || over) return undefined; const t = setTimeout(() => setAt(a => a + 1), 90); return () => clearTimeout(t); }, [run, at, over]);
  useEffect(() => { if (ok && last) finish({}); }, [ok, last, finish]);
  const X = w => 20 + (w + 1) * 30, Y = v => 200 - Math.min(9, v) * 20;
  const curve = useMemo(() => Array.from({ length: 241 }, (_, i) => -1 + i / 20).filter(w => loss(w) <= 9).map(w => `${X(w)},${Y(loss(w))}`).join(' '), []);
  const w = run ? run.path[at] : start, reset = () => { setRun(null); setAt(0); };
  return (
    <div>
      <Head title={r.text} i={ri} n={config.rounds.length} s={s} />
      <svg viewBox="0 0 400 225" className="yorug mt-3 w-full max-w-xl rounded-xl bg-white" role="img" aria-label={s.gdAxis}>
        <polyline points={curve} fill="none" stroke="#94a3b8" strokeWidth="2.5" />
        {run && run.path.slice(0, at + 1).map((v, i) => <circle key={i} cx={X(Math.max(-1, Math.min(11, v)))} cy={Y(loss(v))} r="3" fill="#c4b5fd" />)}
        <circle cx={X(Math.max(-1, Math.min(11, w)))} cy={Y(loss(w))} r="8" fill={ok ? '#16a34a' : '#7c3aed'} />
        <text x="395" y="218" textAnchor="end" fontSize="12" fill="#475569">{s.gdW} →</text><text x="5" y="14" fontSize="12" fill="#475569">↑ {s.gdLoss}</text>
      </svg>
      <div className="mt-2 grid gap-x-6 md:grid-cols-2">
        <Range label={s.gdLr} value={lr} min="0.01" max="2" step="0.01" onChange={e => { setLr(Number(e.target.value)); reset(); }} />
        <Range label={s.gdStart} value={start} min="0" max="10" step="0.5" disabled={!r.move} onChange={e => { setStart(Number(e.target.value)); reset(); }} />
      </div>
      <div className="flex flex-wrap items-center gap-3"><button className="btn-primary" disabled={run && !over} onClick={() => { setRun(descend(start, lr, r.steps)); setAt(0); }}>{s.gdRun(r.steps)}</button><span className="text-sm" aria-live="polite">{s.gdNow(at, w.toFixed(2), loss(w) > 99 ? '99+' : loss(w).toFixed(2))}</span></div>
      {over && <Note ok={ok}>{ok ? <><b>{s.right}</b> {r.why}<Next show={!last} s={s} onClick={() => { const n = config.rounds[ri + 1]; setRi(ri + 1); setLr(n.lr); setStart(n.start); reset(); }} /></> : s.gdEnd[run.end]}</Note>}
    </div>
  );
}

/* Ortiqcha moslashish: ko'phad darajasi */
export function FitLab({ config, finish, s }) {
  const [ri, setRi] = useState(0);
  const [d, setD] = useState(1);
  const [seen, setSeen] = useState([1]);
  const [msg, setMsg] = useState(null);
  const r = config.rounds[ri], last = ri === config.rounds.length - 1;
  const c = useMemo(() => polyFit(r.train, d), [r, d]);
  const X = x => 25 + x * 26, Y = y => 215 - y * 19;
  const path = Array.from({ length: 101 }, (_, i) => `${X(i / 10)},${Y(Math.max(-2, Math.min(13, polyAt(c, i / 10))))}`).join(' ');
  const errs = [polyErr(c, r.train), polyErr(c, r.test)];
  const check = () => { if (seen.length < 4) { setMsg('few'); return; } const best = polyErr(polyFit(r.train, bestDegree(r.train, r.test, 8)), r.test), ok = errs[1] <= best + 0.015; setMsg(ok); if (ok && last) finish({}); };
  return (
    <div>
      <Head title={r.text} i={ri} n={config.rounds.length} s={s} />
      <div className="mt-3 grid gap-6 md:grid-cols-2">
        <svg viewBox="0 0 300 240" className="yorug w-full max-w-md overflow-hidden rounded-xl bg-slate-50" role="img" aria-label={s.ftLegend}>
          <polyline points={path} fill="none" stroke="#7c3aed" strokeWidth="2.5" />
          {r.train.map((p, i) => <circle key={i} cx={X(p[0])} cy={Y(p[1])} r="5" fill="#0ea5e9" />)}
          {r.test.map((p, i) => <circle key={i} cx={X(p[0])} cy={Y(p[1])} r="5" fill="#fff" stroke="#e11d48" strokeWidth="2.5" />)}
        </svg>
        <div className="text-sm">
          <p className="mb-3 text-ink-mute">{s.ftLegend}</p>
          <Range label={s.ftDeg} value={d} min="1" max="8" step="1" onChange={e => { const v = Number(e.target.value); setD(v); setSeen(x => (x.includes(v) ? x : [...x, v])); setMsg(null); }} />
          <div aria-live="polite">{[[s.ftTrain, errs[0], 'bg-sky-500'], [s.ftTest, errs[1], 'bg-rose-500']].map(([t, v, cl]) => <div key={t} className="mb-3"><div className="flex justify-between"><span>{t}</span><b>{v > 99 ? '99+' : v.toFixed(2)}</b></div><div className="mt-1 h-2 rounded-full bg-slate-100"><div className={`h-full rounded-full ${cl}`} style={{ width: `${Math.min(100, v * 25)}%` }} /></div></div>)}</div>
          <button className="btn-primary" onClick={check}>{s.ftPick}</button>
        </div>
      </div>
      {msg != null && <Note ok={msg === true}>{msg === 'few' ? s.ftFew : msg ? <><b>{s.right}</b> {r.why}<Next show={!last} s={s} onClick={() => { setRi(ri + 1); setD(1); setSeen([1]); setMsg(null); }} /></> : s.ftNo}</Note>}
    </div>
  );
}

/* Tokenlar: eng ko'p uchragan juftlikni topib birlashtirish */
export function BpeLab({ config, finish, s }) {
  const [words, setWords] = useState(() => bpeStart(config.text));
  const [tests, setTests] = useState(() => config.test.map(w => [...w]));
  const [log, setLog] = useState([]);
  const [msg, setMsg] = useState(null);
  const pairs = useMemo(() => bpePairs(words), [words]);
  const done = log.length >= config.merges, count = w => w.reduce((n, x) => n + x.length, 0);
  // Tanlov: birinchi o'rindagilar va kamroq uchraganlar, alifbo tartibida
  const options = useMemo(() => [...pairs.slice(0, 3), ...pairs.filter(p => p.n < pairs[0].n).slice(-2)].filter((p, i, a) => a.indexOf(p) === i).sort((p, q) => (p.a + p.b).localeCompare(q.a + q.b)), [pairs]);
  const pick = p => {
    if (p.n < pairs[0].n) { setMsg(s.bpNo(p.a + p.b, p.n)); return; }
    setWords(bpeMerge(words, p)); setTests(bpeMerge(tests, p)); setMsg(null);
    const l = [...log, p.a + p.b]; setLog(l); if (l.length >= config.merges) finish({});
  };
  const Row = ({ list }) => <div className="mt-2 flex flex-wrap gap-x-3 gap-y-2">{list.map((w, i) => <span key={i} className="flex gap-0.5">{w.map((t, k) => <span key={k} className={`rounded px-1.5 py-0.5 font-mono text-sm ${t.length > 1 ? 'bg-violet-200 font-semibold text-violet-900' : 'bg-slate-100'}`}>{t}</span>)}</span>)}</div>;
  return (
    <div>
      <div className="flex justify-between gap-3"><h3 className="font-semibold">{s.bpText}</h3><span className="shrink-0 text-xs text-ink-mute">{log.length}/{config.merges}</span></div>
      <Row list={words} />
      <p className="mt-2 text-sm text-ink-mute" aria-live="polite">{s.bpCount(count(words))}</p>
      {!done && <><p className="mt-4 text-sm font-semibold">{s.bpAsk}</p><div className="mt-2 flex flex-wrap gap-2">{options.map(p => <button key={`${p.a}|${p.b}`} className="btn-secondary font-mono" onClick={() => pick(p)}>{p.a} + {p.b}</button>)}</div></>}
      {msg && <Note>{msg}</Note>}
      <p className="mt-5 text-sm font-semibold">{s.bpTest}</p><Row list={tests} />
      {log.length > 0 && <p className="mt-3 text-sm">{s.bpDict} <span className="font-mono">{log.join(', ')}</span></p>}
      {done && <Note ok><b>{s.right}</b> {config.why}</Note>}
    </div>
  );
}

/* Harorat: tasodif darajasi */
export function TempLab({ config, finish, s }) {
  const [gi, setGi] = useState(0);
  const [t, setT] = useState(1);
  const [picks, setPicks] = useState([]);
  const g = config.goals[gi], last = gi === config.goals.length - 1;
  const p = softmax(config.words.map(w => w.v), t);
  const [ok, setOk] = useState(null);
  const draw = () => setPicks(Array.from({ length: 10 }, () => { let r = Math.random(); const i = p.findIndex(v => (r -= v) < 0); return config.words[i < 0 ? 0 : i].t; }));
  const check = () => { const v = picks.length > 0 && tempOk(config.words.map(w => w.v), t, g); setOk(v); if (v && last) finish({}); };
  return (
    <div>
      <Head title={g.text} i={gi} n={config.goals.length} s={s} />
      <p className="mt-3 rounded-xl bg-slate-50 px-4 py-3 text-sm">«{config.prompt} <b>…</b>»</p>
      <div className="mt-4"><Range label={s.tmT} value={t} min="0.1" max="3" step="0.1" onChange={e => { setT(Number(e.target.value)); setPicks([]); setOk(null); }} /></div>
      <div className="space-y-2" aria-live="polite">{config.words.map((w, i) => <div key={w.t} className="flex items-center gap-3 text-sm"><span className="w-28 shrink-0">{w.t}</span><div className="h-3 flex-1 rounded-full bg-slate-100"><div className="h-full rounded-full bg-violet-500 transition-all" style={{ width: `${p[i] * 100}%` }} /></div><b className="w-12 text-right">{Math.round(p[i] * 100)}%</b></div>)}</div>
      <div className="mt-4 flex flex-wrap gap-2"><button className="btn-secondary" onClick={() => { draw(); setOk(null); }}>{s.tmDraw}</button><button className="btn-primary" onClick={check}>{s.check}</button></div>
      {picks.length > 0 && <p className="mt-3 text-sm">{picks.join(', ')}</p>}
      {ok != null && <Note ok={ok}>{ok ? <><b>{s.right}</b> {g.why}<Next show={!last} s={s} onClick={() => { setGi(gi + 1); setPicks([]); setOk(null); }} /></> : picks.length ? s.tmNo : s.tmFirst}</Note>}
    </div>
  );
}

/* Adolat o'lchovlari: ikki guruhga ikki chegara */
export function FairLab({ config, finish, s }) {
  const [ri, setRi] = useState(0);
  const [th, setTh] = useState([50, 50]);
  const [ok, setOk] = useState(null);
  const r = config.rounds[ri], last = ri === config.rounds.length - 1, st = config.groups.map((g, i) => groupStats(g.items, th[i]));
  const check = () => { const v = fairOk(config.groups, th, r.goal); setOk(v); if (v && last) finish({}); };
  return (
    <div>
      <Head title={r.title} i={ri} n={config.rounds.length} s={s} />
      <p className="mt-1 text-sm leading-6 text-ink-soft">{r.text}</p>
      <div className="mt-4 grid gap-5 md:grid-cols-2">{config.groups.map((g, gi) => (
        <div key={g.t} className="rounded-2xl border border-slate-200 p-4">
          <h4 className="mb-2 font-semibold">{g.t}</h4>
          <Range label={s.frTh} value={th[gi]} show={`${th[gi]}`} min="0" max="100" step="5" onChange={e => { const v = Number(e.target.value); setTh(x => x.map((o, i) => (i === gi ? v : o))); setOk(null); }} />
          <div className="relative h-20 rounded-xl bg-slate-50" role="img" aria-label={s.frLegend}>
            <span className="absolute inset-y-0 w-0.5 bg-violet-600" style={{ left: `${4 + th[gi] * 0.92}%` }} />
            {g.items.map((i, k) => <span key={k} className={`absolute h-5 w-5 -translate-x-1/2 rounded-full border-2 text-center text-[10px] font-bold leading-4 ${i.y ? 'border-emerald-600 bg-emerald-100' : 'border-slate-500 bg-white'} ${i.p >= th[gi] ? '' : 'opacity-40'}`} style={{ left: `${4 + i.p * 0.92}%`, top: `${6 + (k % 3) * 24}px` }}>{i.y ? '✓' : ''}</span>)}
          </div>
          <dl className="mt-3 space-y-1 text-sm" aria-live="polite">{[[s.frPicked, `${st[gi].picked}/${g.items.length}`], [s.frTpr, `${st[gi].tp}/${st[gi].pos} = ${Math.round(st[gi].tpr * 100)}%`], [s.frBad, st[gi].fp + st[gi].fn]].map(([a, b]) => <div key={a} className="flex justify-between gap-3"><dt>{a}</dt><dd className="font-semibold">{b}</dd></div>)}</dl>
        </div>))}</div>
      <p className="mt-2 text-xs text-ink-mute">{s.frLegend}</p>
      <button className="btn-primary mt-3" onClick={check}>{s.check}</button>
      {ok != null && <Note ok={ok}>{ok ? <><b>{s.right}</b> {r.why}<Next show={!last} s={s} onClick={() => { setRi(ri + 1); setTh([50, 50]); setOk(null); }} /></> : r.hint}</Note>}
    </div>
  );
}

/* k-anonimlik: jadvalni foydasini saqlab yashirish */
export function AnonLab({ config, finish, s }) {
  const [lv, setLv] = useState(config.cols.map(() => 0));
  const [ok, setOk] = useState(null);
  const a = kAnon(config.cols, config.rows, lv), good = a.k >= config.k, fits = a.loss <= config.budget;
  const check = () => { setOk(good && fits); if (good && fits) finish({}); };
  return (
    <div>
      <h3 className="font-semibold">{s.anGoal(config.k, config.budget)}</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{config.cols.map((c, i) => <label key={c.t} className="text-sm"><span className="font-medium">{c.t}</span><select className="input mt-1 w-full" value={lv[i]} onChange={e => { const v = Number(e.target.value); setLv(x => x.map((o, k) => (k === i ? v : o))); setOk(null); }}>{c.levels.map((l, k) => <option key={l.t} value={k}>{l.t} (−{l.loss})</option>)}</select></label>)}</div>
      <p className="mt-4 text-sm" aria-live="polite">{s.anK} <b className={good ? 'text-emerald-700' : 'text-red-700'}>{a.k}</b> · {s.anLoss} <b className={fits ? 'text-emerald-700' : 'text-red-700'}>{a.loss}/{config.budget}</b></p>
      <div className="mt-3 overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="bg-slate-50">{config.cols.map(c => <th key={c.t} className="px-3 py-2">{c.t}</th>)}<th className="px-3 py-2">{config.secret}</th><th className="px-3 py-2">{s.anSame}</th></tr></thead><tbody>{a.keys.map((k, i) => <tr key={i} className={a.size[i] < config.k ? 'bg-red-50' : 'bg-emerald-50'}>{k.map((v, j) => <td key={j} className="border-t border-white px-3 py-1.5">{v}</td>)}<td className="border-t border-white px-3 py-1.5">{config.rows[i][config.cols.length]}</td><td className="border-t border-white px-3 py-1.5 font-semibold">{a.size[i]}</td></tr>)}</tbody></table></div>
      <button className="btn-primary mt-4" onClick={check}>{s.check}</button>
      {ok != null && <Note ok={ok}>{ok ? <><b>{s.right}</b> {config.why}</> : !good ? s.anBad : s.anMuch}</Note>}
    </div>
  );
}
