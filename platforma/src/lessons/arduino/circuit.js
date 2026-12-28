// Virtual stol sxemasi: qismlar, breadboard teshiklari va o'zgarmas tok hisobi (tugunlar usuli).
// Har LED — to'g'ri yo'nalishda Vf dan keyin ochiladigan diod, har pin — ichki qarshiligi 25 Om bo'lgan manba.
export const COLS = 30;
export const ROWS = 'abcdefghij';
export const LED_COLORS = { qizil: { vf: 1.9, css: '#ef4444' }, sariq: { vf: 2.0, css: '#facc15' }, yashil: { vf: 2.2, css: '#22c55e' }, "ko'k": { vf: 3.0, css: '#3b82f6' }, oq: { vf: 3.0, css: '#f8fafc' } };
export const OHMS = [220, 1000, 10000];
const LED_R = 10, PIN_R = 25, PULLUP_R = 35000, BUZZER_R = 1000, LEAK = 1e-9;
export const BURN = 0.035;       // LED shundan ko'p tokda kuyadi
const POT_R = 10000;
// Fotorezistor: yorug'da ~1 kOm, qorong'ida ~100 kOm (yorug'lik 0…1)
export const ldrOhm = light => 100000 * 0.01 ** light;
const PIN_MAX = 0.04;            // pin bera oladigan eng ko'p tok
const SHORT = 0.5;               // USB himoyasi ishga tushadigan tok

// Oyoqlar: bosh teshikdan [ustun, qator] siljishi. Tugma doim o'rtadagi ariqcha ustida turadi
export const PARTS = {
  led: { name: 'LED', pins: { a: [0, 0], k: [1, 0] }, make: { color: 'qizil' } },
  resistor: { name: 'Rezistor', pins: { a: [0, 0], b: [3, 0] }, make: { ohm: 220 } },
  button: { name: 'Tugma', pins: { a: [0, 0], b: [0, 1], c: [2, 0], d: [2, 1] }, row: 'e' },
  rgb: { name: 'RGB LED', pins: { r: [0, 0], k: [1, 0], g: [2, 0], b: [3, 0] } },
  buzzer: { name: 'Buzzer', pins: { a: [0, 0], k: [2, 0] } },
  pot: { name: 'Potensiometr', pins: { a: [0, 0], w: [1, 0], b: [2, 0] } },
  ldr: { name: 'Fotorezistor', pins: { a: [0, 0], b: [2, 0] } },
  // Modullar tepada turadi: oyoqlari j qatorida, korpusi (body: chap va o'ng chet, px) chetki yo'laklar ustida
  sonar: { name: 'Masofa sensori', pins: { vcc: [0, 0], trig: [1, 0], echo: [2, 0], gnd: [3, 0] }, row: 'j', body: [-18, 78] },
  servo: { name: 'Servo', pins: { gnd: [0, 0], vcc: [1, 0], sig: [2, 0] }, row: 'j', body: [-22, 62] },
  l298: { name: 'L298N va motorlar', pins: { ena: [0, 0], in1: [1, 0], in2: [2, 0], in3: [3, 0], in4: [4, 0], enb: [5, 0], gnd: [6, 0] }, row: 'j', body: [-22, 142] },
};

const split = hole => { const m = hole.match(/^([a-j])(\d+)$/); return m && { row: ROWS.indexOf(m[1]), col: +m[2] }; };
export function pinHoles(part) {
  const at = split(part.at), out = {};
  const def = PARTS[part.type];
  for (const [name, [dc, dr]] of Object.entries(def.pins)) {
    const row = ROWS[at.row + dr], col = at.col + dc;
    if (!row || col > COLS) return null;
    out[name] = row + col;
  }
  return part.type === 'led' && part.flip ? { a: out.k, k: out.a } : out;
}
// Teshik qaysi tugunga tegishli: a–e va f–j ustunlari, chetdagi to'rt yo'lak, plata pinlari
export function netOf(hole) {
  const s = split(hole);
  if (s) return (s.row < 5 ? 'U' : 'P') + s.col;
  const rail = hole.match(/^(t|b)([+-])\d+$/);
  if (rail) return rail[1] + rail[2];
  return hole.startsWith('GND') ? 'GND' : hole;
}
export const pinName = n => (n > 13 ? `A${n - 14}` : `D${n}`);
export const pinLabel = n => (n > 13 ? `A${n - 14}` : `${n}`);

export class Circuit {
  constructor({ parts, wires }) {
    this.parts = parts;
    this.up = new Map();
    for (const w of wires) this.join(netOf(w.a), netOf(w.b));
    this.pins = new Map(parts.map(p => { const h = pinHoles(p); return [p.id, Object.fromEntries(Object.entries(h).map(([k, x]) => [k, netOf(x)]))]; }));
    for (const p of parts) if (p.type === 'button') { const n = this.pins.get(p.id); this.join(n.a, n.b); this.join(n.c, n.d); }
    this.cache = new Map();
  }
  root(n) { let r = n; while (this.up.has(r)) r = this.up.get(r); return r; }
  join(a, b) { const x = this.root(a), y = this.root(b); if (x !== y) this.up.set(x, y); }
  net(part, pin) { return this.root(this.pins.get(part.id)[pin]); }
  same(a, b) { return this.root(a) === this.root(b); }

  powered(p) { return this.same(this.pins.get(p.id).vcc, '5V') && this.same(this.pins.get(p.id).gnd, 'GND'); }

  // Elementlar: ikki tugunli o'tkazgichlar va diodlar
  elements(state) {
    const R = [], D = [];
    for (const p of this.parts) {
      const n = k => this.net(p, k);
      if (p.type === 'resistor') R.push([n('a'), n('b'), 1 / p.ohm]);
      if (p.type === 'button' && state.pressed.has(p.id)) R.push([n('a'), n('c'), 20]);
      if (p.type === 'pot') { const x = state.env.pot; R.push([n('a'), n('w'), 1 / Math.max(1, POT_R * x)], [n('w'), n('b'), 1 / Math.max(1, POT_R * (1 - x))]); }
      if (p.type === 'ldr') R.push([n('a'), n('b'), 1 / ldrOhm(state.env.light)]);
      if (p.type === 'buzzer') R.push([n('a'), n('k'), 1 / BUZZER_R]);
      if (p.type === 'led' && !state.burnt.has(p.id)) D.push({ key: p.id, a: n('a'), k: n('k'), vf: LED_COLORS[p.color].vf });
      if (p.type === 'rgb') for (const [c, vf] of [['r', 1.9], ['g', 3.0], ['b', 3.0]]) { const key = `${p.id}.${c}`; if (!state.burnt.has(key)) D.push({ key, a: n(c), k: n('k'), vf }); }
    }
    return { R, D };
  }

  // Bitta lahza: levels — pin -> 'H' | 'L' | 'P' (ichki tortuvchi) | 'Z'. leak — hech qayerga ulanmagan tugun nimaga og'adi
  instant(state, levels, leak = 0) {
    const { R, D } = this.elements(state), GND = this.root('GND'), src = [];
    if (this.same('5V', 'GND') || this.same('3V3', 'GND')) return { short: true };
    src.push(['5V', 5, 5], ['3V3', 3.3, 1]);
    levels.forEach((l, pin) => { if (l === 'H') src.push([pinName(pin), 5, 1 / PIN_R, pin]); if (l === 'L') src.push([pinName(pin), 0, 1 / PIN_R, pin]); if (l === 'P') src.push([pinName(pin), 5, 1 / PULLUP_R]); });
    for (const p of this.parts) if (p.type === 'sonar' && this.powered(p)) src.push([this.pins.get(p.id).echo, state.echo.has(p.id) ? 5 : 0, 1 / 1000]);
    const ids = new Map(), id = n => { const r = this.root(n); if (r === GND) return -1; if (!ids.has(r)) ids.set(r, ids.size); return ids.get(r); };
    R.forEach(([a, b]) => { id(a); id(b); }); D.forEach(d => { id(d.a); id(d.k); }); src.forEach(s => id(s[0])); this.parts.forEach(p => { if (p.type === 'l298') Object.values(this.pins.get(p.id)).forEach(id); }); levels.forEach((l, pin) => id(pinName(pin)));
    const on = new Set(), N = ids.size;
    let V;
    for (let round = 0; round < 60; round++) {
      const A = Array.from({ length: N }, () => new Float64Array(N + 1));
      const g = (a, b, c) => { if (a >= 0) A[a][a] += c; if (b >= 0) A[b][b] += c; if (a >= 0 && b >= 0) { A[a][b] -= c; A[b][a] -= c; } };
      for (let k = 0; k < N; k++) { A[k][k] += LEAK; A[k][N] += LEAK * leak; }
      for (const [a, b, c] of R) if (this.root(a) !== this.root(b)) g(id(a), id(b), c);
      for (const [n, v, c] of src) { const k = id(n); if (k >= 0) { A[k][k] += c; A[k][N] += c * v; } }
      for (const d of D) if (on.has(d.key)) { const a = id(d.a), k = id(d.k), c = 1 / LED_R; g(a, k, c); if (a >= 0) A[a][N] += c * d.vf; if (k >= 0) A[k][N] -= c * d.vf; }
      V = solve(A, N);
      const v = n => { const k = id(n); return k < 0 ? 0 : V[k]; };
      // Har aylanishda bitta diodning holati o'zgaradi: shunda hisob tebranib qolmaydi
      let worst = null, by = 1e-6;
      for (const d of D) { const x = v(d.a) - v(d.k) - d.vf, wrong = on.has(d.key) ? -x : x; if (wrong > by) { by = wrong; worst = d.key; } }
      if (!worst) break;
      if (on.has(worst)) on.delete(worst); else on.add(worst);
    }
    const v = n => { const k = id(n); return k < 0 ? 0 : V[k]; };
    const amps = {}, back = {}, pinAmps = {};
    for (const d of D) { amps[d.key] = on.has(d.key) ? Math.max(0, (v(d.a) - v(d.k) - d.vf) / LED_R) : 0; back[d.key] = v(d.k) - v(d.a); }
    let supply = 0;
    for (const [n, e, c, pin] of src) { const i = (e - v(n)) * c; if (pin === undefined) supply = Math.max(supply, i); else pinAmps[pin] = i; }
    // Chiqish pini to'g'ridan-to'g'ri GND ga ulansa, tugun GND bilan bir bo'lib qoladi
    const buzz = {};
    for (const p of this.parts) if (p.type === 'buzzer') buzz[p.id] = v(this.pins.get(p.id).a) - v(this.pins.get(p.id).k);
    return { short: supply > SHORT, amps, back, pinAmps, buzz, v };
  }

  // Pinlarning to'liq holati bo'yicha yechim (PWM va tovush hisobga olingan). Bir xil holat qayta hisoblanmaydi
  solve(state) {
    const key = state.pins.map(p => `${p.mode[0]}${p.mode.length}${p.out}${p.duty ?? ''}${p.tone ? 't' + p.tone : ''}`).join() + '|' + [...state.pressed].join() + '|' + [...state.burnt].join() + `|${state.env.pot}|${state.env.light}|` + [...state.echo].join();
    if (this.cache.has(key)) return this.cache.get(key);
    const duty = state.pins.map(p => (p.mode !== 'OUTPUT' ? null : p.tone ? 0.5 : p.duty != null ? p.duty / 255 : p.out));
    const level = (p, i, phase) => (p.mode === 'OUTPUT' ? (duty[i] > phase ? 'H' : 'L') : p.mode === 'INPUT_PULLUP' || p.out ? 'P' : 'Z');
    const cuts = [...new Set([0, ...duty.filter(d => d > 0 && d < 1), 1])].sort((a, b) => a - b);
    const out = { short: false, leds: {}, back: {}, volts: [], floating: new Set(), pinOver: null, buzz: {}, drive: {} };
    for (let c = 0; c + 1 < cuts.length; c++) {
      const s = this.instant(state, state.pins.map((p, i) => level(p, i, cuts[c]))), w = cuts[c + 1] - cuts[c];
      if (s.short) { out.short = true; break; }
      for (const [k, i] of Object.entries(s.amps)) { const l = out.leds[k] ??= { avg: 0, peak: 0 }; l.avg += i * w; l.peak = Math.max(l.peak, i); out.back[k] = Math.max(out.back[k] ?? -9, s.back[k]); }
      for (const [pin, i] of Object.entries(s.pinAmps)) if (Math.abs(i) > PIN_MAX) out.pinOver = +pin;
      for (const p of this.parts) if (p.type === 'l298') {
        // H-ko'prik: IN pinlari yo'nalishni, EN pinining PWM ulushi tezlikni beradi. Umumiy GND bo'lmasa, signalni ko'rmaydi
        const d = out.drive[p.id] ??= { l: 0, r: 0 }, pins = this.pins.get(p.id), hi = k => (s.v(pins[k]) > 2.5 ? 1 : 0);
        if (this.same(pins.gnd, 'GND')) { d.l += w * hi('ena') * (hi('in1') - hi('in2')); d.r += w * hi('enb') * (hi('in3') - hi('in4')); }
      }
      if (c === 0) state.pins.forEach((_, i) => { out.volts[i] = s.v(pinName(i)); });
    }
    if (!out.short) {
      // Kirish pini hech narsaga ulanmagan bo'lsa, kuchlanishi tasodifiy: ikki xil og'ishda ikki xil chiqadi
      if (state.pins.some(p => p.mode === 'INPUT' && !p.out)) {
        const s = this.instant(state, state.pins.map((p, i) => level(p, i, 0)), 5);
        state.pins.forEach((p, i) => { if (p.mode === 'INPUT' && !p.out && Math.abs(s.v(pinName(i)) - out.volts[i]) > 1) out.floating.add(i); });
      }
      const t = state.pins.findIndex(p => p.mode === 'OUTPUT' && p.tone);
      if (t >= 0) {
        const at = x => this.instant(state, state.pins.map((p, i) => (i === t ? x : level(p, i, 0)))).buzz || {};
        const hi = at('H'), lo = at('L');
        for (const id of Object.keys(hi)) if (Math.abs(hi[id] - lo[id]) > 1) out.buzz[id] = state.pins[t].tone;
      }
    }
    if (this.cache.size > 4000) this.cache.clear();
    this.cache.set(key, out);
    return out;
  }

  // Tugundan qismlar orqali qayerlarga yetib borish mumkin (tashxis uchun): pinlar, 5V, GND
  reach(from, skip) {
    const seen = new Set([this.root(from)]), todo = [...seen];
    while (todo.length) {
      const n = todo.pop();
      for (const p of this.parts) {
        if (p.id === skip || ['buzzer', 'sonar', 'servo', 'l298'].includes(p.type)) continue;
        const pins = [...new Set(Object.values(this.pins.get(p.id)).map(x => this.root(x)))];
        if (pins.includes(n)) for (const x of pins) if (!seen.has(x)) { seen.add(x); todo.push(x); }
      }
      if (n === this.root('GND') || n === this.root('5V')) continue;
    }
    const has = x => seen.has(this.root(x));
    return { gnd: has('GND'), v5: has('5V') || has('3V3'), pins: Array.from({ length: 20 }, (_, i) => i).filter(i => has(pinName(i))) };
  }
}

// Gauss usuli (bosh elementni tanlab)
function solve(A, n) {
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    for (let r = c + 1; r < n; r++) { const f = A[r][c] / A[c][c]; if (f) for (let k = c; k <= n; k++) A[r][k] -= f * A[c][k]; }
  }
  const x = new Float64Array(n);
  for (let r = n - 1; r >= 0; r--) { let s = A[r][n]; for (let k = r + 1; k < n; k++) s -= A[r][k] * x[k]; x[r] = s / A[r][r]; }
  return x;
}
