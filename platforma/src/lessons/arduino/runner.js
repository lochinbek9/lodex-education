// Sxema va dasturni birga yurgizadi. Jonli ishda ham, avtomatik tekshiruvda ham shu sinf ishlaydi:
// jonli ishda vaqt haqiqiy soat bilan, tekshiruvda esa imkon boricha tez suriladi.
import { Circuit, BURN, pinLabel, pinName } from './circuit.js';
import { compile, CppError } from './cpp.js';
import { World } from './world.js';

const BLANK = 'void setup() {}\nvoid loop() {}';
const PWM_PINS = [3, 5, 6, 9, 10, 11];

export class Runner {
  constructor({ parts, wires, code, env, world, start }) {
    this.circuit = new Circuit({ parts, wires });
    this.parts = parts;
    this.t = 0; this.stop = 0; this.line = 0;
    this.pins = Array.from({ length: 20 }, () => ({ mode: 'INPUT', out: 0, duty: null, tone: 0, end: 0 }));
    this.pressed = new Set(); this.burnt = new Set();
    this.env = { pot: 0.5, light: 0.8, dist: 60, ...env };   // o'quvchi o'zgartiradigan muhit
    this.echo = new Set();
    this.sonars = parts.filter(p => p.type === 'sonar').map(p => ({ p, trig: 0, up: 0, down: 0 }));
    this.arms = parts.filter(p => p.type === 'servo').map(p => ({ p, pin: null, moves: [{ t: 0, from: 0, to: 0 }] }));
    this.servos = [];         // dasturdagi Servo obyektlari ulangan pinlar
    this.world = world ? new World(world, start || world.start) : null;
    this.lines = [];          // Serial'ga yozilgan qatorlar: { t, text }
    this.row = '';
    this.log = [];            // [{ t, sol }] — holat o'zgargan paytlar (mikrosekund)
    this.issues = [];         // { kind, ... } — kuygan LED, qisqa tutashuv va hokazo (har biri bir marta)
    this.serial = ''; this.serialOn = false;
    this.wrote = new Set(); this.highs = new Set(); this.read = new Set();
    this.rnd = 12345;
    const p = compile(code ?? BLANK);
    this.used = p.used;
    this.prog = p.start(this);
    this.update();
  }
  issue(kind, data = {}) { if (!this.issues.some(x => x.kind === kind && x.id === data.id && x.pin === data.pin)) this.issues.push({ kind, t: this.t, ...data }); }

  // Pin, tugma yoki kuygan LED o'zgarganda sxema qayta hisoblanadi
  update() {
    let sol = this.circuit.solve(this);
    if (sol.short) this.issue('short');
    const hot = Object.entries(sol.leds).filter(([, l]) => l.peak > BURN);
    if (hot.length) { hot.forEach(([id]) => { this.burnt.add(id); this.issue('burn', { id }); }); sol = this.circuit.solve(this); }
    for (const p of this.parts) if (p.type === 'l298' && this.highs.size && !this.circuit.same(this.circuit.pins.get(p.id).gnd, 'GND')) this.issue('drvgnd');
    if (sol.pinOver != null) this.issue('pin', { pin: sol.pinOver });
    this.sol = sol;
    if (this.log.at(-1)?.sol !== sol) this.log.push({ t: this.t, sol });
  }
  setEnv(more) { Object.assign(this.env, more); this.update(); }
  drive() { return Object.values(this.sol.drive || {})[0] || { l: 0, r: 0 }; }
  angle(arm, t = this.t) { const m = arm.moves.findLast(x => x.t <= t) || arm.moves[0], d = m.to - m.from; return m.from + Math.sign(d) * Math.min(Math.abs(d), (t - m.t) * 0.0006); }   // SG90: 60° — 0,1 s
  press(id, down) { if (down === this.pressed.has(id)) return; if (down) this.pressed.add(id); else this.pressed.delete(id); this.update(); }

  // Dasturni `ms` gacha yurgizadi
  run(ms) {
    const target = ms * 1000;
    try {
      while (this.t < target) {
        const next = this.pins.filter(p => p.end).map(p => p.end);
        for (const s of this.sonars) for (const x of [s.up, s.down]) if (x > this.t) next.push(x);
        const from = this.t;
        if (this.world) next.push(from + 5000);
        this.stop = Math.min(target, ...next);
        if (this.t < this.stop) this.prog.next();
        if (this.world) this.world.step((this.t - from) / 1e6, this.drive(), this.t);
        for (const s of this.sonars) { const high = this.t >= s.up && this.t < s.down; if (high !== this.echo.has(s.p.id)) { if (high) this.echo.add(s.p.id); else this.echo.delete(s.p.id); this.update(); } }
        for (const p of this.pins) if (p.end && p.end <= this.t) { p.end = 0; p.tone = 0; p.out = 0; this.update(); }
      }
    } catch (e) {
      if (e instanceof RangeError) throw new CppError("funksiya o'zini to'xtovsiz chaqiryapti", this.line);
      throw e;
    }
  }

  // ---------- Arduino buyruqlari ----------
  pin(n) { if (n < 0 || n > 19) throw new CppError(`Arduino Uno'da ${n}-pin yo'q`, this.line); return this.pins[n]; }
  pinMode(n, mode) { this.t += 4; const p = this.pin(n); p.mode = mode; p.duty = null; p.out = 0; p.tone = 0; p.end = 0; this.update(); }
  digitalWrite(n, v) { this.t += 4; const p = this.pin(n); this.wrote.add(n); if (v) this.highs.add(n); const out = v ? 1 : 0; if (this.sonars.length) this.ping(n, out); if (p.out === out && p.duty == null && !p.tone) return; p.out = out; p.duty = null; p.tone = 0; p.end = 0; this.update(); }
  // TRIG da kamida 10 mks li HIGH tugagach, sensor tovush yuboradi va ECHO ni qaytish vaqtiga teng muddat HIGH qiladi
  ping(n, out) {
    for (const s of this.sonars) {
      if (this.pins[n].mode !== 'OUTPUT' || !this.circuit.same(pinName(n), this.circuit.pins.get(s.p.id).trig)) continue;
      if (out) { s.trig ||= this.t; continue; }
      if (s.trig && this.t - s.trig >= 10 && this.t >= s.down) {
        if (!this.circuit.powered(s.p)) this.issue('sonarpower');
        else { const cm = this.world ? this.world.sonar() : this.env.dist; s.up = this.t + 460; s.down = s.up + (cm > 400 ? 38000 : Math.ceil(cm * 2 / 0.034)); this.stop = Math.min(this.stop, s.up); }
      }
      s.trig = 0;
    }
  }
  * pulseIn(n, level, timeout = 1000000) {
    this.pin(n);
    const from = this.t, s = level && this.sonars.find(x => this.circuit.same(pinName(n), this.circuit.pins.get(x.p.id).echo));
    this.read.add(n);
    if (s && s.up >= from && s.down <= from + timeout) { yield* this.until(s.down); return s.down - s.up; }
    yield* this.until(from + timeout);
    return 0;
  }
  * until(end) { while (end > this.stop) { this.t = Math.max(this.t, this.stop); yield; } this.t = Math.max(this.t, end); }
  servo_attach(i, n) {
    this.t += 10; const p = this.pin(n); p.mode = 'OUTPUT'; p.out = 0; p.duty = null; this.servos[i] = n; this.wrote.add(n); this.highs.add(n);
    for (const a of this.arms) if (this.circuit.same(pinName(n), this.circuit.pins.get(a.p.id).sig)) a.pin = n;
    this.turn(n, 90);   // kutubxona attach dan keyin o'rta holatni yuboradi
    this.update();
  }
  servo_write(i, deg) { this.t += 10; if (this.servos[i] == null) { this.issue('noattach'); return; } this.turn(this.servos[i], Math.min(180, Math.max(0, deg))); this.deg = { ...this.deg, [i]: Math.min(180, Math.max(0, deg)) }; }
  servo_read(i) { return this.deg?.[i] ?? 90; }
  servo_detach(i) { this.servos[i] = null; }
  turn(n, to) {
    for (const a of this.arms) if (a.pin === n) {
      if (!this.circuit.powered(a.p)) { this.issue('servopower'); continue; }
      if (a.moves.at(-1).to !== to) a.moves.push({ t: this.t, from: this.angle(a), to });
    }
  }
  noise(n) { this.issue('floating', { pin: n }); let x = (Math.floor(this.t / 7000) + 1) * 2654435761 + n * 40503; x ^= x >>> 13; x = Math.imul(x, 1274126177); return ((x ^ (x >>> 16)) >>> 0) / 2 ** 32; }
  digitalRead(n) { this.t += 4; this.pin(n); this.read.add(n); if (this.sol.short) return 0; return (this.sol.floating.has(n) ? this.noise(n) * 5 : this.sol.volts[n]) > 2.5 ? 1 : 0; }
  analogRead(n) { this.t += 112; if (n < 6) n += 14; if (n < 14) throw new CppError(`analogRead faqat A0–A5 pinlarida ishlaydi, ${n}-pin raqamli`, this.line); this.pin(n); this.read.add(n); if (this.sol.short) return 0; return Math.round(Math.min(5, Math.max(0, this.sol.floating.has(n) ? this.noise(n) * 5 : this.sol.volts[n])) / 5 * 1023); }
  analogWrite(n, v) {
    this.t += 6; const p = this.pin(n);
    // Haqiqiy platadagidek: analogWrite pinni o'zi chiqishga o'tkazadi, ~ belgisiz pinda esa faqat yoqadi yoki o'chiradi
    this.wrote.add(n); if (v > 0) this.highs.add(n);
    // Servo kutubxonasi 1-taymerni band qiladi: 9 va 10-pinlarda PWM ishlamay qoladi
    const busy = (n === 9 || n === 10) && this.servos.some(x => x != null);
    if (busy) this.issue('servopwm', { pin: n });
    if (busy) { p.mode = 'OUTPUT'; p.duty = null; p.out = v < 128 ? 0 : 1; } else if (!PWM_PINS.includes(n)) { this.issue('nopwm', { pin: n }); p.mode = 'OUTPUT'; p.duty = null; p.out = v < 128 ? 0 : 1; } else { p.mode = 'OUTPUT'; p.duty = v > 255 && (n === 9 || n === 10) ? 255 : v & 255; p.out = 0; }
    p.tone = 0; p.end = 0; this.update();
  }
  * delay(ms) { yield* this.until(this.t + ms * 1000); }
  * delayMicroseconds(us) { yield* this.delay(us / 1000); }
  millis() { return Math.floor(this.t / 1000) >>> 0; }
  micros() { return Math.floor(this.t / 4) * 4 >>> 0; }
  tone(n, hz, ms = 0) { this.t += 8; const p = this.pin(n); if (hz < 31) throw new CppError('tone eng kamida 31 Hz qabul qiladi', this.line); this.pins.forEach((q, i) => { if (q.tone && i !== n) { q.tone = 0; q.end = 0; } }); p.mode = 'OUTPUT'; p.tone = hz; p.duty = null; p.end = ms ? this.t + ms * 1000 : 0; if (ms) this.stop = Math.min(this.stop, p.end); this.wrote.add(n); this.highs.add(n); this.update(); }
  noTone(n) { this.t += 4; const p = this.pin(n); if (!p.tone) return; p.tone = 0; p.end = 0; p.out = 0; this.update(); }
  randomSeed(s) { this.rnd = s || 1; }
  random(a, b) { if (b === undefined) { b = a; a = 0; } this.rnd = (Math.imul(this.rnd, 1103515245) + 12345) & 0x7fffffff; return b <= a ? a : a + (this.rnd >> 8) % (b - a); }
  map(x, a, b, c, d) { return a === b ? c : Math.trunc((x - a) * (d - c) / (b - a)) + c; }
  sqrt(x) { return Math.sqrt(x); } pow(a, b) { return a ** b; } sin(x) { return Math.sin(x); } cos(x) { return Math.cos(x); }
  Serial_begin() { this.serialOn = true; }
  Serial_print(v, t, digits) {
    this.t += 100;
    if (!this.serialOn) { this.issue('serial'); return; }
    const text = String(t === 'char' ? String.fromCharCode(v) : t === 'float' ? v.toFixed(digits ?? 2) : v);
    this.serial = (this.serial + text).slice(-6000);
    const rows = (this.row + text).split('\n');
    this.row = rows.pop();
    rows.forEach(x => this.lines.push({ t: this.t, text: x }));
  }
  Serial_println(v = '', t = 'str', digits) { this.Serial_print(v, t, digits); this.Serial_print('\n', 'str'); }
}

export const ISSUE = {
  short: () => "Qisqa tutashuv: 5V va GND orasida qarshilik yo'q. Plata himoyalanib o'chdi, ortiqcha simni toping",
  burn: x => `${x.id.includes('.') ? 'RGB LED' : 'LED'} kuydi: tok juda katta. Zanjirda rezistor bormi?`,
  pin: x => `${pinLabel(x.pin)}-pindan juda katta tok o'tyapti. Rezistor yoki simlarni tekshiring`,
  floating: x => `${pinLabel(x.pin)}-pin havoda qolgan: u hech narsaga ulanmagan paytda qiymati tasodifiy. ${x.pin > 13 ? 'Simni tekshiring' : 'INPUT_PULLUP yozing yoki simni tekshiring'}`,
  nopwm: x => `${pinLabel(x.pin)}-pinda PWM yo'q: analogWrite faqat ~ belgili 3, 5, 6, 9, 10, 11-pinlarda ishlaydi`,
  servopwm: x => `Servo ishlayotganda ${x.pin}-pinda PWM yo'q (taymer band). 3, 5, 6 yoki 11-pinni oling`,
  noattach: () => 'servo.write dan oldin setup ichida attach( ) kerak',
  servopower: () => "Servo quvvat olmayapti: qizil simi 5V ga, jigarrangi GND ga ulanadi",
  sonarpower: () => "Masofa sensori quvvat olmayapti: VCC 5V ga, GND esa GND ga ulanadi",
  drvgnd: () => "L298N ning GND oyog'i Arduino GND siga ulanmagan: umumiy minussiz drayver signallarni sezmaydi",
  serial: () => 'Serial.print ishlashi uchun setup ichida Serial.begin(9600); kerak',
};
