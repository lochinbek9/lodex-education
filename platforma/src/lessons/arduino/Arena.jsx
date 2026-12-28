import { useI18n } from '../../i18n/index.jsx';

// Robot yuradigan maydonchaning tepadan ko'rinishi. robot — { x, y, a, d, crash }, path — bosib o'tilgan yo'l
export default function Arena({ world, robot, path }) {
  const { t } = useI18n();
  const [x, y, deg] = robot ? [robot.x, robot.y, robot.a * 180 / Math.PI] : world.start;
  const a = deg * Math.PI / 180, nose = [x + 7 * Math.cos(a), y + 7 * Math.sin(a)], d = robot ? Math.min(robot.d, 400) : 0;
  return (
    <div className="card mt-4 overflow-hidden">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-slate-200 px-3 py-2 text-sm">
        <b className="text-ink">{t('stol.arena')}</b>
        {robot && <span className="text-ink-soft">{t('stol.ahead', { d: Math.round(d) })}</span>}
        {robot?.crash != null && <span className="font-medium text-rose-700">{t('stol.crash', { s: (robot.crash / 1e6).toFixed(1).replace('.', ',') })}</span>}
      </div>
      <svg viewBox={`-3 -3 ${world.w + 6} ${world.h + 6}`} className="block w-full bg-[#eef2f7]" role="img" aria-label={t('stol.arena')}>
        <rect x="-1.5" y="-1.5" width={world.w + 3} height={world.h + 3} fill="#fdfdfb" stroke="#475569" strokeWidth="3" />
        {(world.blocks || []).map((b, i) => <rect key={i} x={b[0]} y={b[1]} width={b[2]} height={b[3]} rx="1" fill="#f59e0b" stroke="#b45309" strokeWidth="0.8" />)}
        {path?.length > 1 && <polyline points={path.map(p => p.map(v => v.toFixed(1)).join()).join(' ')} fill="none" stroke="#93c5fd" strokeWidth="1.6" strokeLinejoin="round" />}
        {robot && d < 390 && <path d={`M${nose[0]} ${nose[1]}L${nose[0] + d * Math.cos(a)} ${nose[1] + d * Math.sin(a)}`} stroke="#16a34a" strokeWidth="0.7" strokeDasharray="2 2" />}
        <g transform={`translate(${x} ${y}) rotate(${deg}) scale(0.8)`}>
          <rect x="-6" y="-9" width="9" height="3.4" rx="1" fill="#1f2937" /><rect x="-6" y="5.6" width="9" height="3.4" rx="1" fill="#1f2937" />
          <rect x="-8.5" y="-5.8" width="16" height="11.6" rx="2.5" fill={robot?.crash != null ? '#ef4444' : '#0f766e'} />
          <circle cx="7" cy="-2.6" r="1.7" fill="#cbd5e1" stroke="#475569" strokeWidth="0.5" /><circle cx="7" cy="2.6" r="1.7" fill="#cbd5e1" stroke="#475569" strokeWidth="0.5" />
        </g>
      </svg>
    </div>
  );
}
