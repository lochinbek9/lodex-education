import { useEffect, useRef, useState } from 'react';
import { classifyDrawing, drawingToGrid } from './logic.js';

const SIZE = 260;
const best = p => p.indexOf(Math.max(...p));

function Pad({ strokes, setStrokes, label }) {
  const ref = useRef(null);
  const on = useRef(false);
  useEffect(() => {
    const c = ref.current, g = c.getContext('2d');
    g.clearRect(0, 0, SIZE, SIZE);
    g.lineWidth = 9; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#4c1d95';
    for (const s of strokes) { g.beginPath(); s.forEach(([x, y], i) => (i ? g.lineTo(x * SIZE, y * SIZE) : g.moveTo(x * SIZE, y * SIZE))); if (s.length === 1) g.lineTo(s[0][0] * SIZE + 0.1, s[0][1] * SIZE); g.stroke(); }
  }, [strokes]);
  const at = e => { const r = ref.current.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  return (
    <canvas ref={ref} width={SIZE} height={SIZE} role="img" aria-label={label}
      className="yorug w-full max-w-[260px] cursor-crosshair touch-none rounded-2xl border-2 border-dashed border-violet-300 bg-white"
      onPointerDown={e => { e.currentTarget.setPointerCapture?.(e.pointerId); on.current = true; const p = at(e); setStrokes(x => [...x, [p]]); }}
      onPointerMove={e => { if (!on.current) return; const p = at(e); setStrokes(x => [...x.slice(0, -1), [...x[x.length - 1], p]]); }}
      onPointerUp={() => { on.current = false; }} onPointerCancel={() => { on.current = false; }} />
  );
}

const Mini = ({ strokes }) => (
  <svg viewBox="0 0 100 100" className="yorug h-11 w-11 rounded-lg border border-slate-200 bg-white" aria-hidden="true">
    {strokes.map((s, i) => <polyline key={i} points={s.map(p => `${p[0] * 100},${p[1] * 100}`).join(' ')} fill="none" stroke="#4c1d95" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />)}
  </svg>
);

// Bola chizgan misollardan o'rganadigan kichik model: eng o'xshash 3 misol ovoz beradi
export default function DrawLab({ config, finish, s }) {
  const { classes, need, tests, swap } = config;
  const [strokes, setStrokes] = useState([]);
  const [examples, setExamples] = useState([]);
  const [stage, setStage] = useState('teach');
  const [guess, setGuess] = useState(null);
  const [log, setLog] = useState([]);
  const [broken, setBroken] = useState(null);
  const count = y => examples.filter(e => e.y === y).length;
  const add = y => { setExamples(x => [...x, { y, strokes, grid: drawingToGrid(strokes) }]); setStrokes([]); };
  const ready = classes.every((_, i) => count(i) >= need);
  const okCount = log.filter(t => t.y === t.p).length;

  const tell = y => {
    const next = [...log, { y, p: best(guess), grid: drawingToGrid(strokes) }];
    setLog(next); setGuess(null); setStrokes([]);
    if (next.length >= tests && !swap) finish({});
  };
  const doSwap = () => {
    const seen = classes.map(() => 0);
    const bad = examples.map(e => (seen[e.y]++ % 2 === 0 ? { ...e, y: (e.y + 1) % classes.length } : e));
    setBroken(log.filter(t => best(classifyDrawing(bad, t.grid, classes.length)) === t.y).length);
    finish({});
  };
  const empty = strokes.length === 0;

  return (
    <div>
      <h3 className="font-semibold">{stage === 'teach' ? s.drawTeach : s.drawTest}</h3>
      <div className="mt-4 flex flex-wrap gap-6">
        <div>
          <Pad strokes={strokes} setStrokes={x => { setGuess(null); setStrokes(x); }} label={s.drawHere} />
          <div className="mt-2 flex items-center justify-between text-xs text-ink-mute"><span>{s.drawHere}</span><button className="link" onClick={() => { setStrokes([]); setGuess(null); }}>{s.clear}</button></div>
        </div>
        <div className="min-w-[200px] flex-1">
          {stage === 'teach' ? (
            <div className="space-y-3">
              {classes.map((c, i) => (
                <div key={c}>
                  <button className="btn-secondary w-full" disabled={empty} onClick={() => add(i)}>{s.addTo(c)}</button>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">{examples.filter(e => e.y === i).map((e, k) => <Mini key={k} strokes={e.strokes} />)}<span className="text-xs text-ink-mute">{s.drawNeed(c, count(i), need)}</span></div>
                </div>
              ))}
              <button className="btn-primary w-full" disabled={!ready} onClick={() => { setStage('test'); setStrokes([]); }}>{s.drawTrain}</button>
            </div>
          ) : (
            <div className="space-y-3">
              {!guess && log.length < tests && <button className="btn-primary w-full" disabled={empty} onClick={() => setGuess(classifyDrawing(examples, drawingToGrid(strokes), classes.length))}>{s.ask}</button>}
              {guess && (
                <>
                  <p className="font-semibold" aria-live="polite">{s.says(classes[best(guess)], Math.round(Math.max(...guess) * 100))}</p>
                  {classes.map((c, i) => <div key={c} className="text-sm"><div className="flex justify-between"><span>{c}</span><span>{Math.round(guess[i] * 100)}%</span></div><div className="h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-violet-500" style={{ width: `${guess[i] * 100}%` }} /></div></div>)}
                  <p className="pt-2 text-sm text-ink-soft">{s.what}</p>
                  <div className="flex flex-wrap gap-2">{classes.map((c, i) => <button key={c} className="btn-secondary" onClick={() => tell(i)}>{c}</button>)}</div>
                </>
              )}
              <p className="text-sm text-ink-soft">{s.tests(log.length, tests, okCount)}</p>
              {!broken && broken !== 0 && <button className="link text-sm" onClick={() => { setStage('teach'); setLog([]); setGuess(null); setStrokes([]); }}>{s.moreEx}</button>}
              {swap && log.length >= tests && (
                <div className="rounded-xl bg-amber-50 p-4 text-sm">
                  <b>{s.swapTitle}</b><p className="mt-1 leading-6">{s.swapText}</p>
                  {broken == null ? <button className="btn-primary mt-3" onClick={doSwap}>{s.swapBtn}</button> : <p className="mt-3 font-semibold" aria-live="polite">{s.swapResult(okCount, broken, log.length)}</p>}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <p className="mt-4 text-xs text-ink-mute">🔒 {s.local}</p>
    </div>
  );
}
