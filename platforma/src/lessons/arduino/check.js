// Topshiriqni tekshirish: sxema va dastur bir necha soniya (tez) yurgiziladi, tugmalar reja bo'yicha bosiladi,
// keyin LED va buzzer nima qilgani vaqt bo'yicha ko'riladi. Topshiriqlar: data/arduino/stol.js
import { LED_COLORS, PARTS, pinLabel, pinName } from './circuit.js';
import { CppError } from './cpp.js';
import { ISSUE, Runner } from './runner.js';
import { STALL } from './world.js';

const LIT = 0.001;   // shundan kam tokda LED yongani ko'rinmaydi
export const partName = (type, color) => (type === 'led' ? `${color ? color + ' ' : ''}LED` : PARTS[type].name.replace(/^(Rezistor|Tugma|Buzzer|Potensiometr|Fotorezistor|Masofa|Servo)/, x => x.toLowerCase()));
export const sec = x => `${(x / 1000).toFixed(x < 995 ? 2 : 1).replace(/\.?0+$/, '').replace('.', ',')} soniya`;
export const ms = x => (x >= 1000 ? `${(x / 1000).toFixed(x % 1000 >= 50 && x % 1000 < 950 ? 1 : 0).replace('.', ',')} soniya` : `${Math.round(x)} ms`);

export function checkDesk(desk, { parts, wires, code }) {
  const bad = text => ({ ok: false, text });
  for (const n of desk.needs) if (!parts.some(p => p.type === n.type && (!n.color || p.color === n.color))) return bad(`Sxemada ${partName(n.type, n.color)} yo'q`);
  let text;
  for (const start of desk.starts || [undefined]) {
    const one = trial(desk, { parts, wires, code, start });
    if (!one.ok) return one;
    ({ text } = one);
  }
  return { ok: true, text };
}

function trial(desk, { parts, wires, code, start }) {
  const bad = text => ({ ok: false, text });
  let r;
  try {
    r = new Runner({ parts, wires, code: desk.code === false ? undefined : code, world: desk.world, start, env: desk.env?.[0][1] });
    const button = parts.find(p => p.type === 'button');
    const plan = [...(desk.env || []).slice(1).map(([t, e]) => [t, () => r.setEnv(e)]), ...((button && desk.presses) || []).flatMap(([a, b]) => [[a, () => r.press(button.id, true)], [b, () => r.press(button.id, false)]])].sort((a, b) => a[0] - b[0]);
    for (const [t, act] of plan) { r.run(t); act(); }
    r.run(desk.secs * 1000);
  } catch (e) {
    if (e instanceof CppError) return { ...bad(e.message), line: e.line };
    throw e;
  }
  const fatal = ['short', 'burn', 'pin'].map(k => r.issues.find(x => x.kind === k)).find(Boolean);
  if (fatal) return bad(ISSUE[fatal.kind](fatal));
  const h = helper(r, desk);
  const why = desk.verify(h);
  if (why) {
    const side = r.issues.find(x => ['floating', 'nopwm', 'servopwm', 'serial', 'noattach', 'servopower', 'sonarpower', 'drvgnd'].includes(x.kind));
    return bad(why + (side && !why.includes(ISSUE[side.kind](side)) ? `. ${ISSUE[side.kind](side)}` : ''));
  }
  for (const u of desk.uses || []) if (!r.used.has(u)) return bad(`Natija to'g'ri, lekin dasturda ${u} ishlatilmagan`);
  return { ok: true, text: `Topshiriq bajarildi! ${desk.code === false ? "Zanjir to'g'ri yig'ildi" : "Sxema ham, dastur ham to'g'ri ishladi"}` };
}

function helper(r, desk) {
  const end = r.t / 1000;
  const led = color => r.parts.find(p => p.type === 'led' && (!color || p.color === color));
  const amps = (sol, key) => sol.leds[key]?.avg ?? 0;
  // Vaqt bo'laklari: f(yechim) qiymati o'zgarmagan oraliqlar (ms). Qisqa «uchqun»lar tashlab yuboriladi
  const segs = (f, min = 20) => {
    const join = (list, x) => { const last = list.at(-1); if (last && last.v === x.v) last.to = x.to; else list.push({ ...x, from: last ? last.to : x.from }); return list; };
    const all = r.log.map((x, i) => ({ v: f(x.sol), from: x.t / 1000, to: i + 1 < r.log.length ? r.log[i + 1].t / 1000 : end })).reduce(join, []);
    return all.filter(x => x.to - x.from >= min).reduce(join, []);
  };
  const h = {
    r, desk, end, led, segs,
    lit: key => sol => amps(sol, key) > LIT,
    amps: key => amps(r.sol, key),
    ever: key => r.log.some(x => amps(x.sol, key) > LIT),
    at: (f, t) => { let v; for (const x of r.log) { if (x.t / 1000 > t) break; v = f(x.sol); } return v; },
    // LED nega yonmayapti: sxemadan dasturgacha birinchi uchragan sabab
    dark(part, keys = { a: 'a', k: 'k' }, name = partName(part.type, part.color), key = part.id) {
      const c = r.circuit, a = c.net(part, keys.a), k = c.net(part, keys.k);
      const who = name[0].toUpperCase() + name.slice(1), whose = who.endsWith('LED') ? `${who} ning` : `${who}ning`;
      if (a === k) return `${whose} oyoqlari bir-biriga ulanib qolgan`;
      const up = c.reach(a, part.id), down = c.reach(k, part.id);
      const src = up.v5 || up.pins.length, gnd = down.gnd || down.pins.length;
      if (part.type === 'led' && up.gnd && !src && (down.v5 || down.pins.length)) return `${who} teskari qo'yilgan: uzun oyog'i (+) manba tomonda bo'lishi kerak`;
      if (!gnd) return `${whose} minus oyog'i GND gacha yetib bormagan`;
      if (!src) return `${whose} plus oyog'i ${desk.code === false ? '5V gacha' : 'hech bir pingacha'} yetib bormagan`;
      if (part.type === 'led' && r.log.some(x => (x.sol.back[key] ?? 0) > 1.5)) return `${who} teskari qo'yilgan: uzun oyog'i (+) manba tomonda bo'lishi kerak`;
      if (up.pins.length) {
        const p = up.pins[0], n = pinLabel(p);
        if (!r.wrote.has(p)) return `${who} ${n}-pinga ulangan, dasturda esa bu pin yoqilmaydi`;
        if (!r.highs.has(p)) return `${who} yonmadi: dastur ${n}-pinga HIGH bermayapti`;
        if (r.pins[p].mode !== 'OUTPUT') return `${who} yonmadi: ${n}-pin uchun pinMode( … , OUTPUT) yozilmagan`;
      }
      return `${who} yonmadi`;
    },
  };
  const c = r.circuit, one = type => r.parts.find(p => p.type === type), linked = net => Array.from({ length: 20 }, (_, i) => i).filter(i => c.same(net, pinName(i)));
  const nets = p => c.pins.get(p.id);
  Object.assign(h, {
    one,
    beeps: () => { const z = one('buzzer'); return segs(sol => sol.buzz[z.id] || 0, 10).filter(x => x.v); },
    // Sensor yoki modul nega ishlamayapti: birinchi topilgan sabab yoki null
    potWhy() {
      const n = nets(one('pot')), side = [n.a, n.b], a = linked(n.w);
      if (!side.some(x => c.same(x, '5V')) || !side.some(x => c.same(x, 'GND'))) return "Potensiometrning ikki chetki oyog'i 5V va GND ga ulanishi kerak";
      if (!a.some(i => i > 13)) return "Potensiometrning o'rta oyog'i analog pinga (A0–A5) ulanmagan";
      return a.some(i => r.read.has(i)) ? null : `Potensiometr ${pinLabel(a.find(i => i > 13))} ga ulangan, dastur esa bu pinni o'qimayapti`;
    },
    ldrWhy() {
      const n = nets(one('ldr')), a = [...linked(n.a), ...linked(n.b)].filter(i => i > 13);
      if (!a.length) return "Fotorezistor analog pinga (A0–A5) ulanmagan";
      if (!a.some(i => r.read.has(i))) return `Fotorezistor ${pinLabel(a[0])} ga ulangan, dastur esa bu pinni o'qimayapti`;
      const at = light => { const s = c.instant({ ...r, env: { ...r.env, light }, pressed: r.pressed, burnt: r.burnt, echo: r.echo }, r.pins.map(() => 'Z')); return s.v(pinName(a[0])); };
      return Math.abs(at(0.1) - at(0.85)) < 0.15 ? "Yorug'lik o'zgarsa ham pin kuchlanishi o'zgarmayapti: fotorezistor va 10 kΩ rezistor 5V bilan GND orasida ketma-ket turishi, pin esa ularning o'rtasiga ulanishi kerak" : null;
    },
    sonarWhy() {
      const s = one('sonar'), n = nets(s);
      if (!c.powered(s)) return ISSUE.sonarpower();
      const trig = linked(n.trig), echo = linked(n.echo);
      if (!trig.length || !echo.length) return `Masofa sensorining ${trig.length ? 'ECHO' : 'TRIG'} oyog'i Arduino piniga ulanmagan`;
      if (!trig.some(i => r.highs.has(i))) return `TRIG ${pinLabel(trig[0])}-pinga ulangan, dastur esa bu pinga signal bermayapti`;
      return echo.some(i => r.read.has(i)) ? null : `ECHO ${pinLabel(echo[0])}-pinga ulangan, dastur esa bu pinni o'qimayapti`;
    },
    servoWhy() {
      const s = one('servo'), pins = linked(nets(s).sig);
      if (!c.powered(s)) return ISSUE.servopower();
      if (!pins.length) return "Servoning signal simi (to'q sariq) Arduino piniga ulanmagan";
      return r.arms[0].pin == null ? `Servo ${pinLabel(pins[0])}-pinga ulangan, dasturda esa attach(${pinLabel(pins[0])}) yo'q` : null;
    },
    driverWhy() {
      const n = nets(one('l298'));
      if (!c.same(n.gnd, 'GND')) return ISSUE.drvgnd();
      for (const [k, label] of Object.entries({ ena: 'ENA', in1: 'IN1', in2: 'IN2', in3: 'IN3', in4: 'IN4', enb: 'ENB' })) {
        const p = linked(n[k]);
        if (!p.length && !c.same(n[k], '5V')) return `L298N ning ${label} oyog'i ulanmagan`;
        if (p.length && !p.some(i => r.wrote.has(i))) return `${label} ${pinLabel(p[0])}-pinga ulangan, dastur esa bu pinni boshqarmayapti`;
        const x = p.find(i => r.wrote.has(i) && r.pins[i].mode !== 'OUTPUT');
        if (x !== undefined) return `${label} uchun pinMode(${pinLabel(x)}, OUTPUT) yozilmagan`;
      }
      return null;
    },
    move: sol => { const d = Object.values(sol.drive)[0] || { l: 0, r: 0 }, s = x => (Math.abs(x) < STALL ? 0 : Math.sign(x)); return `${s(d.l)},${s(d.r)}`; },
    angleAt: t => r.angle(r.arms[0], t * 1000),
    numbers: (a, b) => r.lines.filter(x => x.t / 1000 >= a && x.t / 1000 < b).map(x => { const m = x.text.match(/-?\d+(?:\.\d+)?/g); return { t: x.t / 1000, v: m ? Number(m.at(-1)) : NaN, text: x.text }; }),
  });
  return h;
}

export const near = (x, want, tol = 60) => Math.abs(x - want) <= tol;
export { LED_COLORS };
