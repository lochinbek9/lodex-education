import { useEffect, useState } from 'react';
import Icon from '../../components/Icon.jsx';

// Qo'l harakati sahnasi: tepada ekran, pastda qo'l. Barmoq surilsa, ekrandagi ko'rsatkich ham yuradi va matn foni ko'karadi
const KEYS = { type: ['A', 'B', 'C'], enter: ['Enter'], all: ['Ctrl', 'A'], del: ['Delete'], tab: ['Tab'] };
// Har harakatning lahzalari: [davomi, bosilganmi, yo'lning qayerida (0–1)]
const PLAY = {
  drag: [[800, 0, 0], [1300, 1, 0], [2000, 1, 1], [1500, 0, 1]],
  move: [[1500, 0, 0], [1500, 0, 1]],
  tap: [[1000, 0, 0.5], [500, 1, 0.5], [1100, 0, 0.5]], two: [[1000, 0, 0.5], [500, 1, 0.5], [1100, 0, 0.5]],
  double: [[1000, 0, 0.5], [220, 1, 0.5], [220, 0, 0.5], [220, 1, 0.5], [1300, 0, 0.5]],
  scroll: [[1300, 0, 0], [1300, 0, 1]],
  all: [[800, 0, 0], [1000, 1, 0], [1400, 2, 0]],
};
const DEVICE = 'lodex:word:qol';   // o'quvchi nima ishlatadi: noutbuk paneli yoki sichqoncha
const readDevice = () => { try { return localStorage.getItem(DEVICE) === 'mouse' ? 'mouse' : 'pad'; } catch { return 'pad'; } };
export function useDevice() {
  const [device, set] = useState(readDevice);
  return [device, d => { set(d); try { localStorage.setItem(DEVICE, d); } catch { /* saqlanmasa ham ishlaydi */ } }];
}
export function DevicePick({ device, onPick, t }) {
  return (
    <div className="flex gap-1 text-xs" role="group" aria-label={t('word.device')}>
      {['pad', 'mouse'].map(d => <button key={d} type="button" aria-pressed={device === d} className={`rounded-md px-2 py-1 font-semibold ${device === d ? 'bg-brand-600 text-white' : 'bg-slate-100 text-ink-soft hover:bg-slate-200'}`} onClick={() => onPick(d)}>{t(`word.${d}`)}</button>)}
    </div>
  );
}

// phase berilsa (ustoz ko'rsatayotganda) sahna uning o'z harakati bilan bir vaqtda yuradi: -1 boshida, 0 bosildi, 1 tortilyapti, 2 qo'yib yuborildi
export function Scene({ g, phase, device = 'pad', word, onPhase, className = '' }) {
  const list = PLAY[g] || [[700, 0, 0.5], [450, 1, 0.5]];
  const [tick, setTick] = useState(0);
  const still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const n = phase !== undefined ? phase + 1 : still ? Math.min(list.length - 1, g === 'drag' || g === 'all' ? 2 : 1) : tick % list.length;
  useEffect(() => { setTick(0); }, [g]);
  useEffect(() => {
    if (phase !== undefined || still) return undefined;
    const id = setTimeout(() => setTick(x => x + 1), list[n][0]);
    return () => clearTimeout(id);
  }, [tick, g, phase, still]);

  useEffect(() => { if (phase === undefined) onPhase?.(n - 1); }, [n, phase, onPhase]);

  const [ms, down, way] = list[n], keys = KEYS[g];
  const glide = { transition: `transform ${still ? 0 : g === 'drag' && n !== 2 ? 350 : Math.min(ms, 1900)}ms ease-in-out` };
  const flat = g !== 'scroll', X = flat ? way : 0.5;
  const right = g === 'two', two = right || g === 'scroll';
  const blue = g === 'drag' ? (n >= 2 ? 1 : 0) : g === 'double' && n === 4 ? 1 : 0;
  return (
    <svg viewBox="0 0 220 176" className={`w-scene ${className}`} aria-hidden="true">
      <rect x="25" y="2" width="170" height="86" rx="7" className="fill-slate-700" />
      <rect x="31" y="8" width="158" height="74" rx="2" fill="#fff" />
      <g style={{ ...glide, transform: `translateY(${g === 'scroll' ? -way * 14 : 0}px)` }}>
        {[20, 62].map(y => <g key={y}><rect x="45" y={y - 4} width="124" height="14" fill="#7fb0ff" opacity={g === 'all' && down === 2 ? 1 : 0} /><rect x="48" y={y} width={y === 20 ? 116 : 84} height="5" rx="2.5" fill="#cbd5e1" /></g>)}
        <rect x="45" y="33" width="124" height="20" fill="#7fb0ff" style={{ ...glide, transformOrigin: '45px 0', transform: `scaleX(${g === 'all' ? (down === 2 ? 1 : 0) : blue})` }} />
        <text x="49" y="47" fontSize="12" fontWeight="600" fill="#0f172a" textLength="116">{word}</text>
      </g>
      {right && n === 2 && <g><rect x="112" y="46" width="52" height="32" rx="3" fill="#fff" stroke="#94a3b8" />{[54, 62, 70].map(y => <rect key={y} x="118" y={y} width="38" height="3" rx="1.500" fill="#94a3b8" />)}</g>}
      {!keys && (
        <g style={{ ...glide, transform: `translate(${45 + X * 122}px, 45px)` }}>
          {down > 0 && <circle r="13" fill="#2563eb" opacity=".35" />}
          <path d="M0 0l15 11.500-6.500.900 3.800 7-2.900 1.500-3.700-7.100L0 18z" fill="#111827" stroke="#fff" strokeWidth="1.500" strokeLinejoin="round" />
        </g>
      )}
      {keys ? keys.map((k, i) => {
        const wide = k.length > 1 ? 62 : 38, all = keys.reduce((a, b) => a + (b.length > 1 ? 62 : 38) + 10, -10), x = 110 - all / 2 + keys.slice(0, i).reduce((a, b) => a + (b.length > 1 ? 62 : 38) + 10, 0);
        const on = g === 'all' ? down > i : g === 'type' ? down && tick % 6 === i * 2 + 1 : down > 0;
        return <g key={k} style={{ transform: `translateY(${on ? 4 : 0}px)` }}><rect x={x} y={on ? 112 : 110} width={wide} height="42" rx="7" fill={on ? '#2563eb' : '#fff'} stroke={on ? '#1d4ed8' : '#94a3b8'} strokeWidth="2" /><text x={x + wide / 2} y="136" fontSize="15" fontWeight="700" textAnchor="middle" fill={on ? '#fff' : '#0f172a'}>{k}</text></g>;
      }) : device === 'pad' ? (
        <>
          <path d="M25 92h170l19 84H6z" className="fill-slate-300" />
          <rect x="42" y="96" width="136" height="6" rx="2" className="fill-slate-400" />
          <rect x="50" y="108" width="120" height="64" rx="7" fill={down ? '#dbeafe' : '#fff'} stroke={down ? '#2563eb' : '#94a3b8'} strokeWidth={down ? 3 : 2} />
          <g style={{ ...glide, transform: `translate(${72 + X * 76}px, ${(g === 'scroll' ? 118 + way * 22 : 132) + (down ? 0 : -3)}px)` }}>
            {(two ? [-10, 10] : [0]).map(x => (
              <g key={x}>
                {down > 0 && <circle cx={x} cy="5" r="17" fill="#2563eb" opacity=".45" />}
                <rect x={x - 9} y="-5" width="18" height="90" rx="9" fill="#f1c7a5" stroke="#b97f57" strokeWidth="1.500" />
                <rect x={x - 5} y="-2" width="10" height="10" rx="4" fill="#fbe7d8" />
              </g>
            ))}
          </g>
        </>
      ) : (
        <>
          <rect x="30" y="98" width="160" height="76" rx="8" className="fill-slate-200" />
          <g style={{ ...glide, transform: `translate(${62 + X * 60}px, 102px)` }}>
            <rect width="44" height="68" rx="22" fill="#fff" stroke="#64748b" strokeWidth="2.500" />
            <path d={right ? 'M23.500 1.500A20.500 20.500 0 0 1 42.500 22v6h-19z' : 'M20.500 1.500A20.500 20.500 0 0 0 1.500 22v6h19z'} fill="#2563eb" opacity={down ? 1 : 0} />
            <path d="M1.500 28.500h41M22 1v27" stroke="#64748b" strokeWidth="2" />
            <rect x="18.500" y="8" width="7" height="14" rx="3.500" fill={g === 'scroll' ? '#2563eb' : '#cbd5e1'} stroke="#64748b" strokeWidth="1.500" />
          </g>
        </>
      )}
    </svg>
  );
}

// Harakat nomi va izohi tanlangan qurilmaga qarab
const words = (g, device, t) => (device === 'mouse' && !KEYS[g] ? t('word.mouseHand')[g] : t(`word.hand.${g}`));

// Butun mashq oynasini egallagan bitta katta rasm va bitta qator izoh. phase berilmasa, o'quvchi o'zi ochgan: to'xtovsiz takrorlanadi
export function BigHow({ g, phase, device, onDevice, onClose, t }) {
  const [own, setOwn] = useState(0), at = phase ?? own;
  const names = g === 'drag' ? t('word.dragSteps') : g === 'all' ? t('word.allSteps') : null;
  return (
    <div className="absolute inset-0 z-40 flex flex-col items-center justify-center rounded-xl bg-white p-6" role="group" aria-label={words(g, device, t)[0]}>
      {!KEYS[g] && <div className="absolute left-5 top-5"><DevicePick device={device} onPick={onDevice} t={t} /></div>}
      <button type="button" className="btn-secondary absolute right-5 top-5 px-3 py-1.5" onClick={onClose}>{t(phase === undefined ? 'word.closeHow' : 'word.skip')}</button>
      <Scene g={g} phase={phase} device={device} word={t('word.sampleText')} onPhase={setOwn} className="w-full max-w-[34rem]" />
      <p className="mt-5 flex min-h-[2.5rem] items-center gap-3 text-center text-2xl font-bold text-ink">
        {names && at >= 0 && names[at] ? <><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-600 text-lg text-white">{at + 1}</span>{names[at]}</> : words(g, device, t)[names ? 0 : 1]}
      </p>
    </div>
  );
}

const TRY = ['tap', 'double', 'drag', 'two', 'scroll'];
// Harakatlarni sinab ko'rish: har biri bajarilganda belgi qo'yiladi
export function TouchGuide({ t, open, device, onDevice }) {
  const [did, setDid] = useState({});
  const mark = k => setDid(d => (d[k] ? d : { ...d, [k]: true }));
  const n = TRY.filter(k => did[k]).length;
  const up = e => {
    const s = String(window.getSelection() ?? '').trim();
    if (e.button === 0 && e.detail < 2 && s.includes(' ')) mark('drag');
  };
  return (
    <details className="mt-4 rounded-xl border border-slate-200 bg-white p-4" open={open}>
      <summary className="cursor-pointer font-semibold">{t('word.touch.title')}</summary>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-ink-soft">{t('word.touch.intro')}</p>
      <div className="mt-3"><DevicePick device={device} onPick={onDevice} t={t} /></div>
      <ul className="mt-3 grid grid-cols-5 gap-3">
        {TRY.map(k => (
          <li key={k} className={`rounded-lg border p-3 text-xs leading-5 ${did[k] ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200'}`}>
            <Scene g={k} device={device} word={t('word.sampleText')} className="w-full" />
            <b className="mt-2 flex items-center gap-1 text-sm">{words(k, device, t)[0]}{did[k] && <><Icon name="check" className="h-4 w-4 text-emerald-600" strokeWidth={3} /><span className="sr-only">{t('word.yes')}</span></>}</b>
            <span className="text-ink-soft">{words(k, device, t)[1]}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 text-sm font-semibold">{t('word.touch.try')}</div>
      <div
        className="mt-1 h-28 max-w-3xl cursor-text select-text overflow-y-auto rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm leading-7" tabIndex={0} role="group" aria-label={t('word.touch.try')}
        onClick={e => { if (e.detail === 1 && window.getSelection()?.isCollapsed) mark('tap'); }}
        onDoubleClick={() => mark('double')}
        onMouseUp={up}
        onContextMenu={e => { e.preventDefault(); mark('two'); }}
        onScroll={e => { const b = e.currentTarget; if (b.scrollTop + b.clientHeight >= b.scrollHeight - 8) mark('scroll'); }}
      >{t('word.touch.lines').map(x => <p key={x} className="mb-3">{x}</p>)}</div>
      <p className="mt-2 text-xs text-ink-mute" aria-live="polite">{n === TRY.length ? t('word.touch.all') : t('word.touch.count', { i: n, n: TRY.length })}</p>
    </details>
  );
}
