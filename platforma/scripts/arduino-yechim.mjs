// Virtual stol darslarining yechimlari va noto'g'ri variantlari. Faqat tekshiruv uchun: saytga kirmaydi.
import { STOL } from '../src/data/arduino/stol.js';

const w = (...x) => x.map(([a, b]) => ({ a, b }));
const led = (color, col, id = color, more = {}) => ({ id, type: 'led', color, at: `c${col}`, ...more });
const res = (col, id = 'r' + col, ohm = 220) => ({ id, type: 'resistor', ohm, at: `d${col}` });
const one = { parts: [led('qizil', 8), res(5)], wires: w(['a5', 'D8'], ['a9', 'b-9'], ['b-1', 'GND1']) };
const three = { parts: [...one.parts, led('sariq', 16), res(13), led('yashil', 24), res(21)], wires: [...one.wires, ...w(['a13', 'D9'], ['a17', 'b-17'], ['a21', 'D10'], ['a25', 'b-25'])] };
const btn = { id: 'b', type: 'button', at: 'e20' };
const withBtn = { parts: [...one.parts, btn], wires: [...one.wires, ...w(['a20', 'D2'], ['a22', 'b-22'])] };
const rgb = { parts: [{ id: 'q', type: 'rgb', at: 'c10' }, res(7, 'r1'), { id: 'r2', type: 'resistor', ohm: 220, at: 'b12' }, { id: 'r3', type: 'resistor', ohm: 220, at: 'e13' }], wires: w(['a7', 'D9'], ['a11', 'GND1'], ['a15', 'D10'], ['a16', 'D11']) };
const bell = { parts: [{ id: 'z', type: 'buzzer', at: 'c5' }, btn], wires: w(['a5', 'D6'], ['a7', 'b-7'], ['b-1', 'GND1'], ['a20', 'D2'], ['a22', 'b-22']) };
const prog = (setup, loop, top = '') => `${top}void setup() {\n${setup}\n}\n\nvoid loop() {\n${loop}\n}\n`;
const out = (...p) => p.map(x => `pinMode(${x}, OUTPUT);`).join('\n');
const blink = (a, b) => prog(out(8), `digitalWrite(8, HIGH);\ndelay(${a});\ndigitalWrite(8, LOW);\ndelay(${b});`);
const lamp = (p, t) => `digitalWrite(${p}, HIGH);\ndelay(${t});\ndigitalWrite(${p}, LOW);`;
const READ = (mode, level) => prog(`${out(8)}\npinMode(2, ${mode});`, `if (digitalRead(2) == ${level}) {\n  digitalWrite(8, HIGH);\n} else {\n  digitalWrite(8, LOW);\n}`);
const DING = (gap, end = 500) => prog('pinMode(2, INPUT_PULLUP);', `if (digitalRead(2) == LOW) {\n  tone(6, 660, 300);\n  delay(${gap});\n  tone(6, 520, 500);\n  delay(${end});\n}`);
const drop = (c, f) => ({ ...c, wires: c.wires.filter(x => !f(x)) });
const swap = (c, id, more) => ({ ...c, parts: c.parts.map(p => (p.id === id ? { ...p, ...more } : p)) });

// ok — o'tishi kerak; bad — [sxema va dastur, xabarda bo'lishi kerak so'z]
const five = { parts: one.parts, wires: w(['a5', '5V'], ['a9', 'GND3']) };
const L3 = [lamp(8, 3000), lamp(10, 3000), lamp(9, 1000)], RGB = [`digitalWrite(9, HIGH);\ndigitalWrite(10, LOW);\ndigitalWrite(11, LOW);\ndelay(1000);`, `digitalWrite(10, HIGH);\ndelay(1000);`, `digitalWrite(10, LOW);\ndigitalWrite(11, HIGH);\ndelay(1000);`];
const pot = { id: 'p', type: 'pot', at: 'c20' }, potW = w(['a20', '5V'], ['a21', 'A0'], ['a22', 'b-22']);
const withPot = { parts: [...one.parts, pot], wires: [...one.wires, ...potW] }, justPot = { parts: [pot], wires: w(['a20', '5V'], ['a21', 'A0'], ['a22', 'GND1']) };
const pwm9 = { ...withPot, wires: withPot.wires.map(x => (x.b === 'D8' ? { a: x.a, b: 'D9' } : x)) };
const night = { parts: [...one.parts, { id: 'f', type: 'ldr', at: 'c18' }, res(20, 'rt', 10000)], wires: [...one.wires, ...w(['a18', '5V'], ['a20', 'A0'], ['a23', 'b-23'])] };
const sonarW = w(['f15', '5V'], ['f16', 'D9'], ['f17', 'D10'], ['f18', 'b-19']), sonar = { id: 's', type: 'sonar', at: 'j15' };
const radar = { parts: [...one.parts, sonar], wires: [...one.wires, ...sonarW] };
const park = { parts: [sonar, { id: 'z', type: 'buzzer', at: 'c22' }], wires: [...sonarW, ...w(['b-1', 'GND1'], ['a22', 'D6'], ['a24', 'b-23'])] };
const gate = { parts: [{ id: 'v', type: 'servo', at: 'j8' }, btn], wires: w(['f8', 'b-8'], ['f9', '5V'], ['f10', 'D3'], ['b-1', 'GND1'], ['a20', 'D2'], ['a22', 'b-22']) };
const { d14, d15 } = STOL, motors = { parts: d14.desk.starter.parts, wires: [...d14.desk.starter.wires, ...w(['f5', 'D5'], ['f6', 'D7'], ['f7', 'D8'], ['f11', 'b-11'])] };
const guard = { parts: [...d15.desk.starter.parts, btn, { id: 'z', type: 'buzzer', at: 'c25' }], wires: [...d15.desk.starter.wires, ...w(['a20', 'D2'], ['a22', 'b-22'], ['a25', 'D4'], ['a27', 'b-27'])] };
const SM = `long masofaSm(int trig, int echo) {
  pinMode(trig, OUTPUT); pinMode(echo, INPUT);
  digitalWrite(trig, LOW); delayMicroseconds(2); digitalWrite(trig, HIGH); delayMicroseconds(10); digitalWrite(trig, LOW);
  long vaqt = pulseIn(echo, HIGH, 30000);
  if (vaqt == 0) return 400;
  return vaqt * 0.034 / 2;
}
`;
const TANK = `const int ENA = 5, IN1 = 7, IN2 = 8, ENB = 6, IN3 = 11, IN4 = 12;
void tank(int chap, int ong) {
  digitalWrite(IN1, chap >= 0 ? HIGH : LOW); digitalWrite(IN2, chap >= 0 ? LOW : HIGH); analogWrite(ENA, abs(chap));
  digitalWrite(IN3, ong >= 0 ? HIGH : LOW); digitalWrite(IN4, ong >= 0 ? LOW : HIGH); analogWrite(ENB, abs(ong));
}
`;
const MOT = out('ENA', 'IN1', 'IN2', 'ENB', 'IN3', 'IN4');
const KNOB = prog(out(8), 'digitalWrite(8, HIGH);\ndelay(analogRead(A0));\ndigitalWrite(8, LOW);\ndelay(analogRead(A0));');
const SAY = (what, wait = 500) => prog('Serial.begin(9600);', `${what}\ndelay(${wait});`);
const NIGHT = (cond) => prog(`${out(8)}\nSerial.begin(9600);`, `int x = analogRead(A0);\nSerial.println(x);\nif (${cond}) {\n  digitalWrite(8, HIGH);\n} else {\n  digitalWrite(8, LOW);\n}\ndelay(50);`);
const RADAR = (limit, body = 'Serial.println(sm);') => prog(`${out(8)}\nSerial.begin(9600);`, `long sm = masofaSm(9, 10);\n${body}\ndigitalWrite(8, sm < ${limit} ? HIGH : LOW);\ndelay(200);`, SM);
const PARK = (quiet = 'noTone(6);', slow = 500) => prog('', `long sm = masofaSm(9, 10);\nif (sm < 10) { tone(6, 1000); delay(50); }\nelse if (sm < 20) { tone(6, 1000, 80); delay(200); }\nelse if (sm < 50) { tone(6, 1000, 80); delay(${slow}); }\nelse { ${quiet} delay(50); }`, SM);
const GATE = (hold, first = 'darvoza.write(0);', up = 90) => prog(`darvoza.attach(3);\n${first}\npinMode(2, INPUT_PULLUP);`, `if (digitalRead(2) == LOW) {\n  darvoza.write(${up});\n  delay(${hold});\n  darvoza.write(0);\n}`, '#include <Servo.h>\nServo darvoza;\n');
const GO = (speed, a = 2000, b = 1000) => prog(MOT, `tank(${speed}, ${speed}); delay(${a}); tank(0, 0); delay(${b}); tank(-${speed}, -${speed}); delay(${a}); tank(0, 0); delay(${b});`, TANK);
const AVOID = (limit, wait, beep = '', turn = 'tank(170, -170); delay(300);') => `if (masofaSm(9, 10) < ${limit}) { ${beep} ${turn} }\nelse { tank(170, 170); }\ndelay(${wait});`;
const ROAM = (...a) => prog(MOT, AVOID(...a), SM + TANK);
const GUARD = (wait = 'while (digitalRead(2) == HIGH) { delay(10); }', beep = 'tone(4, 1000, 150);', loop = AVOID(25, 30, beep)) => prog(`${MOT}\npinMode(2, INPUT_PULLUP);\n${wait}`, loop, SM + TANK);

export const YECHIM = {
  d1: {
    ok: [five, { parts: five.parts, wires: w(['a5', 't+5'], ['t+1', '5V'], ['a9', 't-9'], ['t-1', 'GND1']) }, { parts: [led('yashil', 5), { id: 'r', type: 'resistor', ohm: 220, at: 'b6' }], wires: w(['a5', '5V'], ['a9', 'GND2']) }],
    bad: [[{ parts: [led('qizil', 8), res(20)], wires: w(['a8', '5V'], ['a9', 'GND1']) }, 'kuydi'], [swap(five, 'qizil', { flip: true }), 'teskari'], [swap(five, 'r5', { ohm: 1000 }), 'xira'], [drop(five, x => x.b === 'GND3'), 'GND gacha'], [drop(five, x => x.b === '5V'), '5V gacha'], [{ parts: five.parts, wires: [...five.wires, ...w(['b8', 'b9'])] }, "bir-biriga"], [{ parts: five.parts, wires: w(['5V', 't+1'], ['t+5', 'GND1']) }, 'Qisqa'], [{ parts: [], wires: [] }, "yo'q"], [{ parts: [five.parts[0]], wires: [] }, "rezistor yo'q"]],
  },
  d2: {
    ok: [{ ...one, code: blink(1000, 500) }, { ...one, code: prog(out('LED'), 'digitalWrite(LED, HIGH); delay(2 * YARIM); digitalWrite(LED, LOW); delay(YARIM);', '#define LED 8\nconst int YARIM = 500;\n') }],
    bad: [[{ ...one, code: blink(1000, 1000) }, '1 soniya turdi, 0,5 soniya'], [{ ...one, code: blink(500, 500) }, 'turdi'], [{ ...one, code: prog(out(8), 'digitalWrite(8, HIGH);\ndelay(1000);\ndigitalWrite(8, LOW);') }, "o'chmayapti"], [{ ...one, code: prog(`${out(8)}\ndigitalWrite(8, HIGH);\ndelay(1000);\ndigitalWrite(8, LOW);`, '') }, 'takrorlanmadi'], [{ ...one, code: prog('', '') }, 'yoqilmaydi'], [{ ...one, code: blink(1000, 500).replace('pinMode(8, OUTPUT);', '') }, 'pinMode'], [{ ...one, code: blink(1000, 500).replaceAll('(8', '(7') }, '8-pinga ulangan'], [{ ...one, code: blink(1000, 500).replace(';', '') }, '; yetishmayapti']],
  },
  d3: {
    ok: [{ ...three, code: prog(out(8, 9, 10), L3.join('\n')) }],
    bad: [[{ ...one, code: blink(1, 1) }, "sariq LED yo'q"], [{ ...three, code: prog(out(8, 9, 10), [L3[0], L3[2], L3[1]].join('\n')) }, 'Qizildan keyin yashil kerak'], [{ ...three, code: prog(out(8, 9, 10), L3.join('\n').replace('digitalWrite(8, LOW);', '')) }, 'bir paytda'], [{ ...three, code: prog(out(8, 9), L3.join('\n')) }, '10-pin uchun pinMode'], [{ ...three, code: prog(out(8, 9, 10), L3.join('\ndelay(500);\n')) }, 'hech bir chiroq'], [{ ...three, code: prog(out(8, 9, 10), L3.join('\n').replace('1000', '2000')) }, 'Sariq 2 soniya'], [{ ...drop(three, x => x.b === 'b-17'), code: prog(out(8, 9, 10), L3.join('\n')) }, 'GND gacha']],
  },
  d4: {
    ok: [{ ...withBtn, code: READ('INPUT_PULLUP', 'LOW') }, { ...withBtn, code: prog(`${out(8)}\npinMode(2, INPUT_PULLUP);`, 'digitalWrite(8, !digitalRead(2));') }, { parts: [...withBtn.parts, res(22, 'rp', 10000)], wires: [...one.wires, ...w(['a20', '5V'], ['a22', 'D2'], ['a25', 'b-25'])], code: READ('INPUT', 'HIGH') }],
    bad: [[{ ...withBtn, code: READ('INPUT_PULLUP', 'HIGH') }, 'Teskari'], [{ ...withBtn, code: READ('INPUT', 'LOW') }, 'havoda'], [{ ...withBtn, code: prog(out(8), 'digitalWrite(8, HIGH);') }, 'yonib turibdi'], [{ parts: withBtn.parts, wires: [...one.wires, ...w(['a20', 'D2'], ['j20', 'b-20'])], code: READ('INPUT_PULLUP', 'LOW') }, 'yonib turibdi'], [{ parts: withBtn.parts, wires: w(['a5', '5V'], ['a9', 'a20'], ['a22', 'GND1']), code: prog('', '') }, 'digitalRead']],
  },
  d5: {
    ok: [{ ...rgb, code: prog(out(9, 10, 11), RGB.join('\n')) }],
    bad: [[{ ...rgb, code: prog(out(9, 10, 11), RGB.join('\n').replaceAll('digitalWrite(10, LOW);', '')) }, 'kerak'], [{ ...drop(rgb, x => x.b === 'D11'), code: prog(out(9, 10, 11), RGB.join('\n')) }, "ko'k rangi"], [{ ...rgb, parts: [rgb.parts[0]], wires: w(['a10', 'D9'], ['a11', 'GND1'], ['a12', 'D10'], ['a13', 'D11']), code: prog(out(9, 10, 11), RGB.join('\n')) }, 'kuydi']],
  },
  d6: {
    ok: [{ ...bell, code: DING(300) }, { ...bell, code: prog('pinMode(2, INPUT_PULLUP);', 'if (digitalRead(2) == LOW) {\n  tone(6, 660);\n  delay(300);\n  tone(6, 520);\n  delay(500);\n  noTone(6);\n}') }],
    bad: [[{ ...bell, code: DING(0) }, '660'], [{ ...bell, code: DING(600) }, 'jimlik'], [{ ...bell, code: prog('', 'tone(6, 660, 300);\ndelay(1000);') }, 'bosilmaganda'], [{ ...drop(bell, x => x.b === 'D6'), code: DING(300) }, 'jim'], [{ ...bell, code: DING(300).replace('INPUT_PULLUP', 'INPUT') }, 'havoda']],
  },
  d7: {
    ok: [{ ...withPot, code: KNOB }, { parts: withPot.parts, wires: [...one.wires, ...w(['a22', '5V'], ['a21', 'A0'], ['a20', 'b-22'])], code: KNOB }],
    bad: [[{ ...withPot, code: blink(300, 300) }, "o'qimayapti"], [{ ...withPot, code: KNOB.replace('delay(analogRead(A0));', 'delay(analogRead(A0) / 2);') }, 'mos emas'], [{ ...drop(withPot, x => x.b === 'A0'), code: KNOB }, "o'rta oyog'i"], [{ ...drop(withPot, x => x.b === '5V'), code: KNOB }, 'chetki'], [{ ...withPot, code: KNOB.replaceAll('delay(analogRead(A0));', 'analogRead(A0); delay(300);') }, "o'zgarmadi"], [{ ...withPot, code: KNOB.replaceAll('analogRead(A0)', 'digitalRead(A0) * 300') }, '']],
  },
  d8: {
    ok: [{ ...justPot, code: SAY('Serial.println(analogRead(A0));') }, { ...justPot, code: SAY('int x = analogRead(A0);\nSerial.print("A0: ");\nSerial.println(x);') }],
    bad: [[{ ...justPot, code: SAY('Serial.println("analogRead(A0)");') }, "o'qimayapti"], [{ ...justPot, code: SAY('analogRead(A0);\nSerial.println("salom");') }, "son yo'q"], [{ ...justPot, code: SAY('Serial.print(analogRead(A0));') }, 'bitta qatorga'], [{ ...justPot, code: SAY('Serial.println(analogRead(A0));').replace('Serial.begin(9600);', '') }, 'Serial.begin'], [{ ...justPot, code: SAY('Serial.println(analogRead(A0));', 50) }, 'orasi'], [{ ...justPot, code: SAY('Serial.println(analogRead(A0) / 4);') }, 'mos emas']],
  },
  d9: {
    ok: [{ ...pwm9, code: prog('', 'analogWrite(9, map(analogRead(A0), 0, 1023, 0, 255));') }, { ...pwm9, code: prog(out(9), 'int x = analogRead(A0) / 4;\nanalogWrite(9, x);\ndelay(10);') }],
    bad: [[{ ...pwm9, code: prog('', 'analogWrite(9, analogRead(A0));') }, "to'liq yoniq"], [{ ...withPot, code: prog('', 'analogWrite(8, map(analogRead(A0), 0, 1023, 0, 255));') }, "PWM yo'q"], [{ ...pwm9, code: prog('', 'analogRead(A0); analogWrite(9, 128);') }, "o'zgarmayapti"], [{ ...pwm9, code: prog('', 'analogWrite(9, map(analogRead(A0), 0, 1023, 0, 180));') }, 'Eng yorqin'], [{ ...pwm9, wires: pwm9.wires.map(x => (x.b === 'D9' ? { a: x.a, b: 'D6' } : x)), code: prog('', 'analogWrite(6, analogRead(A0));') }, 'oraliqni']],
  },
  d10: {
    ok: [{ ...night, code: NIGHT('x < 500') }, { parts: night.parts, wires: [...one.wires, ...w(['a23', '5V'], ['a20', 'A0'], ['a18', 'b-20'])], code: NIGHT('x > 500') }],
    bad: [[{ ...night, code: NIGHT('x > 500') }, 'Teskari'], [{ ...night, code: NIGHT('x < 100') }, "Qorong'ida"], [{ ...night, code: NIGHT('x < 1000') }, "Yorug'da ham"], [{ parts: night.parts.slice(0, 3), wires: [...one.wires, ...w(['a18', '5V'], ['a20', 'A0'])], code: NIGHT('x < 500') }, "o'zgarmayapti"], [{ ...drop(night, x => x.b === 'A0'), code: NIGHT('x < 500') }, 'analog pinga']],
  },
  d11: {
    ok: [{ ...radar, code: RADAR(20) }, { ...radar, code: RADAR(20, 'Serial.print("Masofa: "); Serial.println(sm);') }],
    bad: [[{ ...radar, code: RADAR(30) }, "o'chmadi"], [{ ...radar, code: RADAR(20, 'Serial.println(sm * 2);') }, 'sm da, dastur esa'], [{ ...drop(radar, x => x.b === '5V'), code: RADAR(20) }, 'VCC'], [{ ...drop(radar, x => x.b === 'D10'), code: RADAR(20) }, 'ECHO'], [{ ...radar, code: RADAR(20).replace('masofaSm(9, 10);\nSerial', 'masofaSm(10, 9);\nSerial') }, ''], [{ ...radar, code: RADAR(20).replace('delay(200);', '') }, 'juda tez'], [{ ...radar, code: RADAR(20).replace('/ 2', '') }, 'sm da, dastur esa']],
  },
  d12: {
    ok: [{ ...park, code: PARK() }, { ...park, code: PARK().replace('tone(6, 1000); delay(50);', 'tone(6, 1000);').replace('noTone(6); delay(50);', 'noTone(6);') }],
    bad: [[{ ...park, code: PARK('') }, "to'xtamadi"], [{ ...park, code: PARK('noTone(6);', 200) }, '35 sm'], [{ ...park, code: prog('', 'long sm = masofaSm(9, 10);\nif (sm < 50) { tone(6, 1000, 80); delay(500); }', SM) }, '14 sm'], [{ ...park, code: prog('', 'masofaSm(9, 10);\ntone(6, 1000, 80);\ndelay(500);', SM) }, '90 sm'], [{ ...drop(park, x => x.b === 'D6'), code: PARK() }, 'jim']],
  },
  d13: {
    ok: [{ ...gate, code: GATE(3000) }],
    bad: [[{ ...gate, code: GATE(1000) }, 'erta'], [{ ...gate, code: GATE(3000, '') }, 'boshida 0'], [{ ...gate, code: GATE(3000, 'darvoza.write(0);', 180) }, '180'], [{ ...drop(gate, x => x.b === '5V'), code: GATE(3000) }, '5V'], [{ ...gate, code: GATE(3000).replace('darvoza.attach(3);', '') }, 'attach'], [{ ...gate, code: GATE(3000).replace('#include <Servo.h>', '') }, '#include'], [{ ...gate, code: GATE(3000).replaceAll('darvoza.write(90)', 'darvoza.turn(90)') }, 'attach, write'], [{ ...gate, code: GATE(3000).replace('Servo darvoza;', '') }, "e'lon qilinmagan"]],
  },
  d14: {
    ok: [{ ...motors, code: GO(180) }],
    bad: [[{ ...drop(motors, x => x.b === 'b-11'), code: GO(180) }, 'GND'], [{ ...d14.desk.starter, code: GO(180) }, 'GND'], [{ ...drop(motors, x => x.b === 'D5'), code: GO(180) }, 'ENA'], [{ ...motors, code: GO(40) }, '60 dan'], [{ ...motors, code: GO(180, 1000) }, 'turdi'], [{ ...motors, code: GO(180).replaceAll('tank(-180, -180)', 'tank(180, -180)') }, 'burilish'], [{ ...motors, code: GO(180).replace('pinMode(ENA, OUTPUT);', '').replace('pinMode(IN1, OUTPUT);', '') }, 'pinMode']],
  },
  d15: {
    ok: [{ ...d15.desk.starter, code: ROAM(25, 30) }, { ...d15.desk.starter, code: ROAM(25, 40, '', 'tank(-170, -170); delay(200); tank(170, -170); delay(350);') }, { ...d15.desk.starter, code: ROAM(30, 30, '', 'tank(-170, 170); delay(300);') }],
    bad: [[{ ...d15.desk.starter, code: ROAM(15, 1000) }, 'urildi'], [{ ...d15.desk.starter, code: prog(MOT, 'masofaSm(9, 10); tank(170, 170);', SM + TANK) }, 'urildi'], [{ ...d15.desk.starter, code: prog(MOT, 'masofaSm(9, 10); tank(170, -170);', SM + TANK) }, 'aylanyapti'], [{ ...d15.desk.starter, code: prog(MOT, 'masofaSm(9, 10); tank(0, 0);', SM + TANK) }, "qo'zg'almadi"], [{ ...d15.desk.starter, code: prog(MOT, 'tank(170, 60);', TANK) }, '']],
  },
  d16: {
    ok: [{ ...guard, code: GUARD() }, { ...guard, code: GUARD(undefined, undefined, AVOID(25, 30, 'tone(4, 1000, 150);', 'tank(-170, -170); delay(200); tank(170, -170); delay(350);')) }],
    bad: [[{ ...guard, code: GUARD('') }, 'bosilmasdan'], [{ ...guard, code: GUARD(undefined, '') }, 'signal bermadi'], [{ ...guard, code: GUARD(undefined, undefined, 'tone(4, 1000, 20);\n' + AVOID(25, 30)) }, "Yo'l ochiq"], [{ ...guard, code: GUARD('while (true) { delay(10); }') }, ''], [{ ...guard, code: GUARD(undefined, undefined, 'if (masofaSm(9, 10) < 5) tone(4, 1000, 100);\ntank(170, 170);') }, 'urildi']],
  },
};
