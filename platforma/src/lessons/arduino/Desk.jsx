import { useRef, useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { useI18n } from '../../i18n/index.jsx';
import { LED_COLORS, OHMS, PARTS, netOf, pinHoles } from './circuit.js';
import { H, HOLES, P, PIN_SPOTS, RAILS, UNO, W, fits, moved, occupied, place, spot, spotName } from './layout.js';

const WIRES = ['#f97316', '#0ea5e9', '#a855f7', '#16a34a', '#eab308', '#ec4899'];
const wireColor = (w, i) => { const n = [netOf(w.a), netOf(w.b)]; return n.some(x => x === '5V' || /^[tb]\+$/.test(x)) ? '#dc2626' : n.some(x => x === 'GND' || /^[tb]-$/.test(x)) ? '#334155' : WIRES[i % WIRES.length]; };
const bend = (a, b) => { const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1, k = Math.min(34, len * 0.16); return `M${a.x} ${a.y}Q${(a.x + b.x) / 2 + (dy / len) * k} ${(a.y + b.y) / 2 - (dx / len) * k} ${b.x} ${b.y}`; };
const BANDS = { 220: ['#dc2626', '#dc2626', '#92400e'], 1000: ['#92400e', '#111827', '#dc2626'], 10000: ['#92400e', '#111827', '#f97316'] };
export const ohmText = o => (o >= 1000 ? `${o / 1000} kΩ` : `${o} Ω`);
const glow = amps => Math.min(1, Math.sqrt((amps || 0) / 0.013));
const nextId = list => `x${Math.max(0, ...list.map(x => +x.id?.slice(1) || 0)) + 1}`;

// Qismning ustidan ko'rinishi. live — ishlab turgan sxema yechimi
function PartArt({ part, live, down, env }) {
  const { t } = useI18n();
  const at = spot(part.at), legs = Object.entries(pinHoles(part)).map(([k, h]) => ({ k, ...spot(h) }));
  const { x, y } = at, dots = legs.map(l => <circle key={l.k} cx={l.x} cy={l.y} r="3.4" fill="#64748b" />);
  if (part.type === 'resistor') return (
    <g><path d={`M${x} ${y}h60`} stroke="#94a3b8" strokeWidth="3" />{dots}
      <rect x={x + 11} y={y - 7} width="38" height="14" rx="6" fill="#e7cfa3" stroke="#b08d57" />
      {BANDS[part.ohm].map((c, i) => <rect key={i} x={x + 17 + i * 8} y={y - 7} width="4" height="14" fill={c} />)}
      <rect x={x + 43} y={y - 7} width="3" height="14" fill="#ca8a04" /></g>
  );
  if (part.type === 'led') {
    const c = LED_COLORS[part.color].css, burnt = live?.burnt.has(part.id), g = burnt ? 0 : glow(live?.amps[part.id]), plus = legs.find(l => l.k === 'a');
    return (
      <g>{g > 0 && <circle cx={x + 10} cy={y} r={16 + 16 * g} fill={c} opacity={0.45 * g} style={{ filter: 'blur(5px)' }} />}{dots}
        <circle cx={x + 10} cy={y} r="11" fill={burnt ? '#1f2937' : c} fillOpacity={burnt ? 1 : 0.42 + 0.58 * g} stroke={burnt ? '#000' : c} strokeWidth="1.5" />
        {burnt ? <path d={`M${x + 5} ${y - 5}l10 10m0-10l-10 10`} stroke="#ef4444" strokeWidth="2.5" /> : <circle cx={x + 7} cy={y - 4} r="2.6" fill="#fff" opacity={0.5 + 0.5 * g} />}
        <text x={plus.x + (plus.x > x ? 9 : -9)} y={y - 7} textAnchor="middle" fontSize="13" fontWeight="700" fill="#b91c1c">+</text></g>
    );
  }
  if (part.type === 'rgb') {
    const v = ['r', 'g', 'b'].map(k => (live?.burnt.has(`${part.id}.${k}`) ? 0 : glow(live?.amps[`${part.id}.${k}`]))), top = Math.max(...v), dead = live && ['r', 'g', 'b'].some(k => live.burnt.has(`${part.id}.${k}`));
    const css = top > 0 ? `rgb(${v.map(a => Math.round(255 * a / top)).join(',')})` : '#f1f5f9';
    return (
      <g>{top > 0 && <circle cx={x + 30} cy={y} r={20 + 18 * top} fill={css} opacity={0.5 * top} style={{ filter: 'blur(6px)' }} />}
        <path d={`M${x} ${y}h60`} stroke="#94a3b8" strokeWidth="2" />{dots}
        <circle cx={x + 30} cy={y} r="14" fill={dead ? '#1f2937' : css} stroke="#94a3b8" strokeWidth="1.5" />
        {[['R', 0, '#dc2626'], ['−', 20, '#334155'], ['G', 40, '#15803d'], ['B', 60, '#1d4ed8']].map(([s, dx, c]) => <text key={s} x={x + dx} y={y - (dx === 20 || dx === 40 ? 17 : 8)} textAnchor="middle" fontSize="11" fontWeight="700" fill={c}>{s}</text>)}</g>
    );
  }
  if (part.type === 'button') {
    const cy = (legs[0].y + legs[1].y) / 2;
    return (
      <g>{dots}<rect x={x + 2} y={cy - 17} width="36" height="34" rx="4" fill="#475569" stroke="#1e293b" />
        <circle cx={x + 20} cy={cy} r={down ? 9 : 11} fill={down ? '#b91c1c' : '#ef4444'} stroke="#7f1d1d" strokeWidth="1.5" /></g>
    );
  }
  if (part.type === 'pot') { const deg = -135 + 270 * env.pot; return (
    <g>{dots}<rect x={x + 2} y={y - 18} width="36" height="36" rx="6" fill="#2563eb" stroke="#1e3a8a" />
      <g transform={`rotate(${deg} ${x + 20} ${y})`}><circle cx={x + 20} cy={y} r="13" fill="#e2e8f0" stroke="#64748b" /><path d={`M${x + 20} ${y - 3}v-9`} stroke="#0f172a" strokeWidth="3" strokeLinecap="round" /></g></g>
  ); }
  if (part.type === 'ldr') return (
    <g>{dots}<circle cx={x + 20} cy={y} r="13" fill="#fde68a" stroke="#b45309" strokeWidth="1.5" /><path d={`M${x + 11} ${y - 5}h18v5h-18v5h18`} fill="none" stroke="#b45309" strokeWidth="2" /><circle cx={x + 20} cy={y} r="13" fill="#0f172a" opacity={0.45 * (1 - env.light)} /></g>
  );
  if (PARTS[part.type].body) {
    const [l, r] = PARTS[part.type].body, names = { sonar: ['VCC', 'TRIG', 'ECHO', 'GND'], servo: ['−', '+', 'S'], l298: ['ENA', 'IN1', 'IN2', 'IN3', 'IN4', 'ENB', 'GND'] }[part.type];
    const fill = { sonar: '#1d4ed8', servo: '#334155', l298: '#b91c1c' }[part.type], ang = live ? live.angle ?? 0 : 0, d = live?.drive;
    return (
      <g>{dots}<rect x={x + l} y={y - 98} width={r - l} height="86" rx="6" fill={fill} stroke="#0f172a" strokeOpacity="0.5" />
        {names.map((n, i) => <text key={n + i} x={x + i * P} y={y - 17} textAnchor="middle" fontSize="6.6" fontWeight="700" fill="#fff">{n}</text>)}
        {part.type === 'sonar' && [8, 52].map(dx => <g key={dx}><circle cx={x + dx} cy={y - 58} r="19" fill="#cbd5e1" stroke="#475569" strokeWidth="2" /><circle cx={x + dx} cy={y - 58} r="11" fill="#475569" /></g>)}
        {part.type === 'servo' && <><circle cx={x + 20} cy={y - 48} r="11" fill="#94a3b8" /><g transform={`rotate(${-ang} ${x + 20} ${y - 48})`}><rect x={x + 16} y={y - 52} width="38" height="8" rx="4" fill="#f8fafc" stroke="#64748b" /></g><circle cx={x + 20} cy={y - 48} r="3" fill="#475569" /><text x={x + 20} y={y - 80} textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">{Math.round(ang)}°</text></>}
        {part.type === 'l298' && <><rect x={x + 36} y={y - 90} width="48" height="58" rx="3" fill="#111827" /><text x={x + 60} y={y - 57} textAnchor="middle" fontSize="11" fontWeight="700" fill="#e2e8f0">L298N</text>
          {[['l', 0], ['r', 120]].map(([k, dx]) => { const v = d?.[k] || 0; return <g key={k}><rect x={x + dx - 16} y={y - 90} width="32" height="58" rx="4" fill="#facc15" stroke="#a16207" /><text x={x + dx} y={y - 74} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#713f12">{k === 'l' ? t('stol.left') : t('stol.right')}</text><text x={x + dx} y={y - 53} textAnchor="middle" fontSize="19" fontWeight="700" fill="#0f172a">{Math.abs(v) < 0.24 ? '■' : v > 0 ? '▲' : '▼'}</text><text x={x + dx} y={y - 37} textAnchor="middle" fontSize="9" fill="#713f12">{Math.round(v * 100)}%</text></g>; })}</>}
      </g>
    );
  }
  const on = live?.buzz[part.id] > 0;
  return (
    <g>{dots}{on && [24, 31].map(r => <circle key={r} cx={x + 20} cy={y} r={r} fill="none" stroke="#6366f1" strokeWidth="2" opacity="0.7" className="animate-pulse" />)}
      <circle cx={x + 20} cy={y} r="17" fill="#1f2937" stroke="#000" /><circle cx={x + 20} cy={y} r="4" fill="#64748b" />
      <text x={x + 9} y={y + 4} textAnchor="middle" fontSize="13" fontWeight="700" fill="#fca5a5">+</text></g>
  );
}

const PaletteIcon = ({ type }) => {
  const c = { led: '#ef4444', resistor: '#d6b27a', button: '#475569', rgb: '#8b5cf6', buzzer: '#1f2937', pot: '#2563eb', ldr: '#f59e0b', sonar: '#1d4ed8', servo: '#334155', l298: '#b91c1c' }[type];
  return <span aria-hidden="true" className={`inline-block shrink-0 ${type === 'resistor' ? 'h-2 w-4 rounded' : ['button', 'pot', 'sonar', 'servo', 'l298'].includes(type) ? 'h-3 w-3 rounded-sm' : 'h-3 w-3 rounded-full'}`} style={{ background: c }} />;
};

// Stol: qismlar qutisi, breadboard va plata. value — { parts, wires }, live — ishlab turgan sxema (o'chiq bo'lsa null)
export default function Desk({ value, onChange, onUndo, onReset, allowed, live, onPress, env, onEnv, world }) {
  const { t } = useI18n();
  const { parts, wires } = value;
  const svg = useRef(null);
  const [sel, setSel] = useState(null);       // { part } yoki { wire: raqami }
  const [from, setFrom] = useState(null);     // sim boshlangan teshik
  const [cursor, setCursor] = useState(null);
  const [hover, setHover] = useState(null);
  const [drag, setDrag] = useState(null);     // { id, x, y, ghost, ok }
  const [note, setNote] = useState('');
  const [held, setHeld] = useState(null);     // bosib turilgan tugma
  const part = parts.find(p => p.id === sel?.part), wire = sel?.wire != null ? wires[sel.wire] : null;

  const point = e => { const m = svg.current.getScreenCTM(); return { x: (e.clientX - m.e) / m.a, y: (e.clientY - m.f) / m.d }; };
  const change = next => { setNote(''); onChange({ parts, wires, ...next }); };
  const setPart = more => change({ parts: parts.map(p => (p.id === part.id ? { ...p, ...more } : p)) });
  const add = type => {
    const p = place(value, type, nextId(parts));
    if (!p) { setNote(t('stol.full')); return; }
    change({ parts: [...parts, p] });
    setSel({ part: p.id }); setFrom(null);
  };
  const remove = () => {
    if (part) change({ parts: parts.filter(p => p !== part) });
    else if (wire) change({ wires: wires.filter(w => w !== wire) });
    setSel(null);
  };

  // Sim: bir teshikni bosib, ikkinchisini bosish yoki sichqoncha bilan tortish
  const connect = (a, b) => {
    setFrom(null); setCursor(null);
    if (a === b) return;
    if (occupied(value).has(b)) { setNote(t('stol.busy', { h: spotName(b) })); return; }
    change({ wires: [...wires, { a, b }] });
    setSel({ wire: wires.length });
  };
  const holeDown = (e, id) => {
    e.stopPropagation();
    if (e.pointerType === 'mouse' && e.button) return;
    setSel(null);
    if (from) { connect(from.id, id); return; }
    if (occupied(value).has(id)) { setNote(t('stol.busy', { h: spotName(id) })); return; }
    setNote(''); setFrom({ id, fresh: true });
  };
  const holeUp = (e, id) => { if (from?.fresh && from.id !== id && e.pointerType === 'mouse') connect(from.id, id); else if (from?.fresh) setFrom({ id: from.id }); };

  const partDown = (e, p) => {
    e.stopPropagation();
    if (e.pointerType === 'mouse' && e.button) return;
    setFrom(null);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    if (live && p.type === 'button') { setHeld(p.id); onPress(p.id, true); return; }
    setSel({ part: p.id });
    setDrag({ id: p.id, ...point(e), ghost: p, ok: true });
  };
  const partMove = (e, p) => {
    if (drag?.id !== p.id) return;
    const q = point(e), ghost = moved(p, q.x - drag.x, q.y - drag.y);
    if (ghost.at !== drag.ghost.at) setDrag({ ...drag, ghost, ok: fits(value, ghost) });
  };
  const partUp = p => {
    if (held === p.id) { setHeld(null); onPress(p.id, false); return; }
    if (drag?.id !== p.id) return;
    if (drag.ghost.at !== p.at) { if (drag.ok) change({ parts: parts.map(x => (x.id === p.id ? drag.ghost : x)) }); else setNote(t('stol.noFit')); }
    setDrag(null);
  };
  const partKey = (e, p) => {
    if (live && p.type === 'button' && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); if (e.type === 'keydown' && !e.repeat) { setHeld(p.id); onPress(p.id, true); } if (e.type === 'keyup') { setHeld(null); onPress(p.id, false); } return; }
    if (e.type !== 'keydown') return;
    const step = { ArrowLeft: [-P, 0], ArrowRight: [P, 0], ArrowUp: [0, -P * 1.2], ArrowDown: [0, P * 1.2] }[e.key];
    if (step) { e.preventDefault(); const m = moved(p, ...step); if (m.at !== p.at && fits(value, m)) change({ parts: parts.map(x => (x.id === p.id ? m : x)) }); }
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); change({ parts: parts.filter(x => x.id !== p.id) }); setSel(null); }
  };

  const net = hover && netOf(hover);
  const amps = part?.type === 'led' && live && !live.burnt.has(part.id) ? live.amps[part.id] || 0 : null;
  const hint = note || (from ? t('stol.wireNext', { h: spotName(from.id) }) : hover ? spotName(hover) : t('stol.wireHow'));
  const label = p => (p.type === 'led' ? `LED, ${t(`stol.colors.${p.color}`)}` : p.type === 'resistor' ? `${t('stol.parts.resistor')} ${ohmText(p.ohm)}` : t(`stol.parts.${p.type}`));

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 p-3">
        <span className="text-sm font-semibold text-ink">{t('stol.box')}</span>
        {allowed.map(type => <button key={type} type="button" onClick={() => add(type)} className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm font-medium text-ink hover:border-brand-300 hover:bg-brand-50"><PaletteIcon type={type} />{t(`stol.parts.${type}`)}</button>)}
        <span className="ml-auto flex gap-1">
          <button type="button" onClick={() => { setSel(null); setFrom(null); onUndo(); }} disabled={!onUndo} className="rounded-lg px-2 py-1.5 text-sm font-medium text-ink-soft hover:bg-slate-100 disabled:opacity-40">{t('stol.undo')}</button>
          <button type="button" onClick={() => { setSel(null); setFrom(null); onReset(); }} className="rounded-lg px-2 py-1.5 text-sm font-medium text-ink-soft hover:bg-slate-100">{t('stol.reset')}</button>
        </span>
      </div>

      <div className="flex min-h-[3.25rem] flex-wrap items-center gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2 text-sm">
        {part ? (
          <>
            <b className="text-ink">{label(part)}</b>
            {amps != null && <span className="badge bg-white text-ink-soft">{(amps * 1000).toFixed(1).replace('.', ',')} mA</span>}
            {part.type === 'led' && Object.entries(LED_COLORS).map(([name, c]) => <button key={name} type="button" title={t(`stol.colors.${name}`)} aria-label={t(`stol.colors.${name}`)} aria-pressed={part.color === name} onClick={() => setPart({ color: name })} className={`h-6 w-6 rounded-full border ${part.color === name ? 'border-ink ring-2 ring-brand-500' : 'border-slate-300'}`} style={{ background: c.css }} />)}
            {part.type === 'resistor' && OHMS.map(o => <button key={o} type="button" aria-pressed={part.ohm === o} onClick={() => setPart({ ohm: o })} className={`rounded-lg border px-2 py-1 font-medium ${part.ohm === o ? 'border-brand-500 bg-brand-50 text-brand-800' : 'border-slate-200 bg-white text-ink-soft'}`}>{ohmText(o)}</button>)}
            {part.type === 'servo' && <span className="text-ink-mute">{t('stol.servoWires')}</span>}
            {part.type === 'led' && <button type="button" onClick={() => setPart({ flip: !part.flip })} className="rounded-lg border border-slate-200 bg-white px-2 py-1 font-medium text-ink-soft hover:border-slate-300">{t('stol.flip')}</button>}
          </>
        ) : wire ? <b className="text-ink">{t('stol.wire')}: {spotName(wire.a)} – {spotName(wire.b)}</b>
          : <span className={note ? 'font-medium text-amber-800' : 'text-ink-mute'} role="status">{hint}</span>}
        {(part || wire) && <button type="button" onClick={remove} className="ml-auto rounded-lg border border-rose-200 bg-white px-2 py-1 font-medium text-rose-700 hover:bg-rose-50">{t('stol.remove')}</button>}
      </div>

      <div className="overflow-x-auto bg-[#eef2f7]">
        <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="block w-full min-w-[600px] select-none" role="group" aria-label={t('stol.board')}
          onPointerDown={() => { setSel(null); setFrom(null); }} onPointerMove={e => from && setCursor(point(e))} onPointerLeave={() => setHover(null)}
          onKeyDown={e => { if (e.key === 'Escape') { setFrom(null); setSel(null); } }}>
          {/* Breadboard */}
          <rect x="22" y="14" width="636" height="360" rx="12" fill="#fdfdfb" stroke="#cbd5e1" />
          <rect x="22" y="191" width="636" height="14" fill="#e2e8f0" />
          {Object.entries(RAILS).map(([id, y]) => (
            <g key={id}><path d={`M44 ${id[1] === '+' ? y - 10 : y + 10}H636`} stroke={id[1] === '+' ? '#ef4444' : '#3b82f6'} strokeWidth="1.5" />
              {[34, 646].map(x => <text key={x} x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={id[1] === '+' ? '#dc2626' : '#2563eb'}>{id[1] === '+' ? '+' : '−'}</text>)}</g>
          ))}
          {[...'abcdefghij'].map(r => [34, 646].map(x => <text key={r + x} x={x} y={spot(`${r}1`).y + 4} textAnchor="middle" fontSize="11" fill="#64748b">{r}</text>))}
          {[1, 5, 10, 15, 20, 25, 30].map(c => [82, 316].map(y => <text key={c + '-' + y} x={spot(`a${c}`).x} y={y} textAnchor="middle" fontSize="10" fill="#64748b">{c}</text>))}
          {/* Plata */}
          <rect x={UNO.x} y={UNO.y} width={UNO.w} height={UNO.h} rx="10" fill="#0f766e" stroke="#115e59" />
          <rect x="38" y="412" width="66" height="44" rx="3" fill="#cbd5e1" stroke="#94a3b8" /><text x="70" y="438" textAnchor="middle" fontSize="11" fill="#475569">USB</text>
          <rect x="380" y="458" width="190" height="30" rx="3" fill="#1f2937" /><circle cx="390" cy="473" r="3" fill="#475569" />
          <text x="150" y="478" fontSize="24" fontWeight="700" fill="#ccfbf1">UNO</text>
          <circle cx="250" cy="462" r="5" fill={live ? '#4ade80' : '#134e4a'} /><text x="262" y="466" fontSize="11" fill="#ccfbf1">ON</text>
          <circle cx="250" cy="484" r="5" fill={live?.l13 ? '#fbbf24' : '#134e4a'} /><text x="262" y="488" fontSize="11" fill="#ccfbf1">L</text>
          <rect x="290" y="388" width="140" height="20" fill="#111827" /><rect x="440" y="388" width="160" height="20" fill="#111827" /><rect x="330" y="526" width="80" height="20" fill="#111827" /><rect x="440" y="526" width="120" height="20" fill="#111827" />
          {PIN_SPOTS.map(p => { const top = p.y < 450, s = p.id.startsWith('GND') ? 'GND' : p.id === '3V3' ? '3.3V' : p.id[0] === 'D' ? (['D3', 'D5', 'D6', 'D9', 'D10', 'D11'].includes(p.id) ? '~' : '') + p.id.slice(1) : p.id; return <text key={p.id} x={p.x} y={top ? 421 : 520} textAnchor="middle" fontSize={s.length > 2 && !s.startsWith('~') ? 8.5 : 10.5} fontWeight="600" fill="#ecfdf5">{s}</text>; })}

          {HOLES.map(h => <rect key={h.id} x={h.x - 3} y={h.y - 3} width="6" height="6" rx="1.5" fill={net && netOf(h.id) === net ? '#2563eb' : '#94a3b8'} />)}
          {PIN_SPOTS.map(h => <rect key={h.id} x={h.x - 3.5} y={h.y - 3.5} width="7" height="7" rx="1" fill={net && netOf(h.id) === net ? '#60a5fa' : '#475569'} />)}
          {[...HOLES, ...PIN_SPOTS].map(h => <circle key={h.id} cx={h.x} cy={h.y} r="9.5" fill={from?.id === h.id ? 'rgba(37,99,235,.35)' : 'transparent'} className="cursor-crosshair" data-hole={h.id}
            onPointerDown={e => holeDown(e, h.id)} onPointerUp={e => holeUp(e, h.id)} onPointerEnter={() => setHover(h.id)} onPointerLeave={() => setHover(null)} />)}

          {parts.map(p => {
            const shown = drag?.id === p.id ? drag.ghost : p, bad = drag?.id === p.id && !drag.ok, press = live && p.type === 'button';
            return (
              <g key={p.id} tabIndex={0} role="button" aria-label={press ? t('stol.press') : label(p)} data-part={p.type} opacity={bad ? 0.45 : 1} style={{ touchAction: 'none' }} className={press ? 'cursor-pointer outline-none' : 'cursor-grab outline-none'}
                onPointerDown={e => partDown(e, p)} onPointerMove={e => partMove(e, p)} onPointerUp={() => partUp(p)} onPointerCancel={() => { setDrag(null); if (held) { onPress(held, false); setHeld(null); } }}
                onFocus={() => !press && setSel({ part: p.id })} onKeyDown={e => partKey(e, p)} onKeyUp={e => partKey(e, p)} onBlur={() => { if (held === p.id) { setHeld(null); onPress(p.id, false); } }}>
                {sel?.part === p.id && <Outline part={shown} />}
                <PartArt part={shown} live={live} down={held === p.id} env={env} />
              </g>
            );
          })}

          {wires.map((w, i) => {
            const a = spot(w.a), b = spot(w.b), d = bend(a, b), on = sel?.wire === i;
            return (
              <g key={`${w.a}-${w.b}`} data-wire={`${w.a}-${w.b}`} style={{ pointerEvents: from || drag ? 'none' : undefined }} className="cursor-pointer" onPointerDown={e => { e.stopPropagation(); setSel({ wire: i }); }}>
                <path d={d} fill="none" stroke="transparent" strokeWidth="11" />
                {on && <path d={d} fill="none" stroke="#93c5fd" strokeWidth="9" strokeLinecap="round" />}
                <path d={d} fill="none" stroke={wireColor(w, i)} strokeWidth="4" strokeLinecap="round" />
                {[a, b].map((s, k) => <circle key={k} cx={s.x} cy={s.y} r="4" fill={wireColor(w, i)} stroke="#fff" strokeWidth="1" />)}
              </g>
            );
          })}
          {from && cursor && <path d={bend(spot(from.id), cursor)} fill="none" stroke="#2563eb" strokeWidth="3" strokeDasharray="6 5" pointerEvents="none" />}
        </svg>
      </div>
      <Surroundings parts={parts} env={env} onEnv={onEnv} world={world} />
    </div>
  );
}

// Muhit: o'quvchi suradigan qiymatlar. Masofa faqat robot maydonchasi bo'lmaganda qo'lda beriladi
function Surroundings({ parts, env, onEnv, world }) {
  const { t } = useI18n();
  const has = type => parts.some(p => p.type === type);
  const rows = [has('pot') && ['pot', 0, 1, 0.01, `${Math.round(env.pot * 100)}%`], has('ldr') && ['light', 0, 1, 0.01, `${Math.round(env.light * 100)}%`], has('sonar') && !world && ['dist', 2, 200, 1, t('stol.cm', { d: Math.round(env.dist) })]].filter(Boolean);
  if (!rows.length) return null;
  return (
    <div className="space-y-2 border-t border-slate-200 px-3 py-3">
      {rows.map(([k, min, max, step, text]) => (
        <label key={k} className="flex items-center gap-3 text-sm">
          <span className="w-28 shrink-0 font-medium text-ink">{t(`stol.env.${k}`)}</span>
          <input type="range" min={min} max={max} step={step} value={env[k]} onChange={e => onEnv({ [k]: Number(e.target.value) })} className="min-w-0 flex-1 accent-brand-600" />
          <span className="w-16 shrink-0 text-right tabular-nums text-ink-soft">{text}</span>
        </label>
      ))}
    </div>
  );
}

function Outline({ part }) {
  const s = Object.values(pinHoles(part)).map(spot), b = PARTS[part.type].body, at = spot(part.at), x = [...s.map(p => p.x), ...(b ? [at.x + b[0] + 11, at.x + b[1] - 11] : [])], y = [...s.map(p => p.y), ...(b ? [at.y - 87] : [])], m = 15;
  return <rect x={Math.min(...x) - m} y={Math.min(...y) - m} width={Math.max(...x) - Math.min(...x) + 2 * m} height={Math.max(...y) - Math.min(...y) + 2 * m} rx="8" fill="rgba(59,130,246,.12)" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 3" />;
}
