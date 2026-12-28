// Virtual stol uchun Blockly: Arduino bloklari va ulardan C++ matni. Blockly birinchi ochilganda CDN dan yuklanadi.
import { LINKS } from '../../config.js';

const CDN = 'https://unpkg.com/blockly@10.4.3/';
let ready = null;
const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.async = false; s.onload = ok; s.onerror = () => { s.remove(); no(new Error(src)); }; document.head.append(s); });

export function loadBlockly() {
  ready ??= Promise.all([`${CDN}blockly_compressed.js`, `${CDN}blocks_compressed.js`, `${CDN}msg/en.js`, `${LINKS.simulator}blockly-uz.js`].map(script))
    .then(() => { setup(window.Blockly); return window.Blockly; })
    .catch(e => { ready = null; throw e; });
  return ready;
}

const C_PIN = 210, C_TIME = 30, C_SOUND = 290, C_ROOT = 50, C_ANALOG = 180, C_SERIAL = 5, C_SENSOR = 60, C_MOTOR = 260;
const PINS = [...Array(12)].map((_, i) => [String(i + 2), String(i + 2)]);
const pin = { type: 'field_dropdown', name: 'PIN', options: PINS };
const ways = list => ({ type: 'field_dropdown', name: 'PIN', options: list.map(x => [x, x]) });
const apin = ways(['A0', 'A1', 'A2', 'A3', 'A4', 'A5']), pwm = ways(['3', '5', '6', '9', '10', '11']);
const field = (name, value) => ({ type: 'field_number', name, value, precision: 1 });
const level = [['HIGH', 'HIGH'], ['LOW', 'LOW']];
const num = name => ({ type: 'input_value', name, check: 'Number' });
const line = { previousStatement: null, nextStatement: null, inputsInline: true };

// Bloklar ishlatgan yordamchi funksiyalar dastur tepasiga yoziladi
let extra = {};
const SONAR = `long masofaSm(int trig, int echo) {
  pinMode(trig, OUTPUT);
  pinMode(echo, INPUT);
  digitalWrite(trig, LOW);
  delayMicroseconds(2);
  digitalWrite(trig, HIGH);
  delayMicroseconds(10);
  digitalWrite(trig, LOW);
  long vaqt = pulseIn(echo, HIGH, 30000);
  if (vaqt == 0) return 400;
  return vaqt * 0.034 / 2;
}
`;
const TANK = `const int MOTOR[6] = {5, 7, 8, 6, 11, 12};  // ENA, IN1, IN2, ENB, IN3, IN4

void tank(int chap, int ong) {
  chap = constrain(chap, -255, 255);
  ong = constrain(ong, -255, 255);
  digitalWrite(7, chap >= 0 ? HIGH : LOW);
  digitalWrite(8, chap >= 0 ? LOW : HIGH);
  analogWrite(5, abs(chap));
  digitalWrite(11, ong >= 0 ? HIGH : LOW);
  digitalWrite(12, ong >= 0 ? LOW : HIGH);
  analogWrite(6, abs(ong));
}
`;
let gen = null;
function setup(B) {
  B.common.defineBlocksWithJsonArray([
    { type: 'ard_program', message0: 'setup — bir marta %1 %2 loop — takrorlanadi %3 %4', args0: [{ type: 'input_dummy' }, { type: 'input_statement', name: 'SETUP' }, { type: 'input_dummy' }, { type: 'input_statement', name: 'LOOP' }], colour: C_ROOT },
    { type: 'ard_mode', message0: '%1 -pin rejimi %2', args0: [pin, { type: 'field_dropdown', name: 'MODE', options: ['OUTPUT', 'INPUT_PULLUP', 'INPUT'].map(x => [x, x]) }], ...line, colour: C_PIN, tooltip: 'OUTPUT — pin chiqaradi (LED, buzzer). INPUT_PULLUP — pin o\'qiydi (tugma)' },
    { type: 'ard_write', message0: '%1 -pinga %2 berish', args0: [pin, { type: 'field_dropdown', name: 'VAL', options: level }], ...line, colour: C_PIN, tooltip: 'HIGH — 5V, LOW — 0V' },
    { type: 'ard_read', message0: '%1 -pin qiymati', args0: [pin], output: 'Number', colour: C_PIN, tooltip: 'HIGH yoki LOW qaytaradi' },
    { type: 'ard_level', message0: '%1', args0: [{ type: 'field_dropdown', name: 'VAL', options: [level[1], level[0]] }], output: 'Number', colour: C_PIN },
    { type: 'ard_delay', message0: '%1 ms kutish', args0: [num('MS')], ...line, colour: C_TIME, tooltip: '1000 ms = 1 soniya' },
    { type: 'ard_tone', message0: '%1 -pinda %2 Hz ni %3 ms chalish', args0: [pin, num('HZ'), num('MS')], ...line, colour: C_SOUND, tooltip: "Tovushni boshlaydi va kutmasdan keyingi blokka o'tadi" },
    { type: 'ard_notone', message0: '%1 -pinda tovushni to\'xtatish', args0: [pin], ...line, colour: C_SOUND },
    { type: 'ard_toneon', message0: '%1 -pinda %2 Hz ni uzluksiz chalish', args0: [pin, num('HZ')], ...line, colour: C_SOUND, tooltip: "Tovush noTone («to'xtatish») blokigacha davom etadi" },
    { type: 'ard_aread', message0: '%1 analog qiymati', args0: [apin], output: 'Number', colour: C_ANALOG, tooltip: '0V — 0, 5V — 1023' },
    { type: 'ard_awrite', message0: '~%1 -pinga PWM %2', args0: [pwm, num('VAL')], ...line, colour: C_ANALOG, tooltip: "0 — o'chiq, 255 — to'liq quvvat" },
    { type: 'ard_map', message0: "%1 ni %2 … %3 dan %4 … %5 ga o'tkazish", args0: [num('X'), field('A', 0), field('B', 1023), field('C', 0), field('D', 255)], inputsInline: true, output: 'Number', colour: C_ANALOG },
    { type: 'ard_begin', message0: 'Serial aloqani boshlash', ...line, colour: C_SERIAL, tooltip: 'setup ichiga bir marta' },
    { type: 'ard_print', message0: 'Serial: %1 %2', args0: [{ type: 'input_value', name: 'VAL' }, { type: 'field_dropdown', name: 'END', options: [['va yangi qator', 'println'], ['shu qatorda qolish', 'print']] }], ...line, colour: C_SERIAL },
    { type: 'ard_text', message0: '"%1"', args0: [{ type: 'field_input', name: 'TEXT', text: 'Masofa: ' }], output: 'String', colour: C_SERIAL },
    { type: 'ard_sonar', message0: 'masofa, sm  (TRIG %1 ECHO %2 )', args0: [{ ...pin, name: 'TRIG' }, { ...pin, name: 'ECHO' }], output: 'Number', colour: C_SENSOR, tooltip: "HC-SR04 o'lchagan masofa. Aks-sado qaytmasa, 400" },
    { type: 'ard_attach', message0: '%1 -pindagi servoni ulash', args0: [pin], ...line, colour: C_MOTOR, tooltip: 'setup ichiga bir marta' },
    { type: 'ard_servo', message0: '%1 -pindagi servo burchagi %2 °', args0: [pin, num('DEG')], ...line, colour: C_MOTOR, tooltip: '0 dan 180 gacha' },
    { type: 'ard_tank', message0: "motorlar: chap %1 o'ng %2", args0: [num('L'), num('R')], ...line, colour: C_MOTOR, tooltip: "−255 … 255: musbat — oldinga, manfiy — orqaga, 0 — to'xtash. ENA 5, IN1 7, IN2 8, ENB 6, IN3 11, IN4 12" },
  ]);
  gen = new B.Generator('ARDUINO');
  gen.INDENT = '  ';
  gen.addReservedWords('setup,loop,if,else,for,while,int,long,HIGH,LOW,INPUT,OUTPUT,INPUT_PULLUP,delay,tone,noTone,pinMode,digitalWrite,digitalRead,millis,true,false,void,return,break,continue,const,float,bool,byte,char');
  const [ATOM, UNARY, MUL, ADD, CMP, AND, OR, ANY] = [0, 2, 3, 4, 6, 11, 12, 99];
  const val = (b, name, order, empty) => gen.valueToCode(b, name, order) || empty;
  const f = b => b.getFieldValue('PIN'), v = b => gen.nameDB_.getName(b.getFieldValue('VAR'), 'VARIABLE');
  gen.init = ws => { gen.nameDB_ ??= new B.Names(gen.RESERVED_WORDS_); gen.nameDB_.reset(); gen.nameDB_.setVariableMap(ws.getVariableMap()); };
  const use = (key, code) => { extra[key] = code; };
  gen.finish = code => code;
  gen.scrubNakedValue = () => '';
  gen.scrub_ = (block, code, only) => { const next = block.nextConnection?.targetBlock(); return code + (next && !only ? gen.blockToCode(next) : ''); };
  Object.assign(gen.forBlock, {
    ard_program: b => {
      const start = gen.statementToCode(b, 'SETUP'), loop = gen.statementToCode(b, 'LOOP');
      return `void setup() {\n${extra.tank ? `  for (int i = 0; i < 6; i++) pinMode(MOTOR[i], OUTPUT);\n` : ''}${start}}\n\nvoid loop() {\n${loop}}\n`;
    },
    ard_toneon: b => `tone(${f(b)}, ${val(b, 'HZ', ANY, '440')});\n`,
    ard_aread: b => [`analogRead(${f(b)})`, ATOM],
    ard_awrite: b => `analogWrite(${f(b)}, ${val(b, 'VAL', ANY, '0')});\n`,
    ard_map: b => [`map(${val(b, 'X', ANY, '0')}, ${['A', 'B', 'C', 'D'].map(k => b.getFieldValue(k)).join(', ')})`, ATOM],
    ard_begin: () => 'Serial.begin(9600);\n',
    ard_print: b => `Serial.${b.getFieldValue('END')}(${val(b, 'VAL', ANY, '""')});\n`,
    ard_text: b => [JSON.stringify(b.getFieldValue('TEXT')), ATOM],
    ard_sonar: b => { use('sonar', SONAR); return [`masofaSm(${b.getFieldValue('TRIG')}, ${b.getFieldValue('ECHO')})`, ATOM]; },
    ard_attach: b => { use(`servo${f(b)}`, `Servo servo${f(b)};\n`); return `servo${f(b)}.attach(${f(b)});\n`; },
    ard_servo: b => { use(`servo${f(b)}`, `Servo servo${f(b)};\n`); return `servo${f(b)}.write(${val(b, 'DEG', ANY, '90')});\n`; },
    ard_tank: b => { use('tank', TANK); return `tank(${val(b, 'L', ANY, '0')}, ${val(b, 'R', ANY, '0')});\n`; },
    controls_whileUntil: b => { const until = b.getFieldValue('MODE') === 'UNTIL', c = val(b, 'BOOL', until ? UNARY : ANY, 'false'); return `while (${until ? '!' : ''}${c}) {\n${gen.statementToCode(b, 'DO')}}\n`; },
    ard_mode: b => `pinMode(${f(b)}, ${b.getFieldValue('MODE')});\n`,
    ard_write: b => `digitalWrite(${f(b)}, ${b.getFieldValue('VAL')});\n`,
    ard_read: b => [`digitalRead(${f(b)})`, ATOM],
    ard_level: b => [b.getFieldValue('VAL'), ATOM],
    ard_delay: b => `delay(${val(b, 'MS', ANY, '0')});\n`,
    ard_tone: b => `tone(${f(b)}, ${val(b, 'HZ', ANY, '440')}, ${val(b, 'MS', ANY, '100')});\n`,
    ard_notone: b => `noTone(${f(b)});\n`,
    math_number: b => { const n = Number(b.getFieldValue('NUM')); return [String(n), n < 0 ? UNARY : ATOM]; },
    math_arithmetic: b => { const [op, o] = { ADD: ['+', ADD], MINUS: ['-', ADD], MULTIPLY: ['*', MUL], DIVIDE: ['/', MUL] }[b.getFieldValue('OP')]; return [`${val(b, 'A', o, '0')} ${op} ${val(b, 'B', o - 0.5, '0')}`, o]; },
    logic_compare: b => [`${val(b, 'A', CMP, '0')} ${{ EQ: '==', NEQ: '!=', LT: '<', LTE: '<=', GT: '>', GTE: '>=' }[b.getFieldValue('OP')]} ${val(b, 'B', CMP, '0')}`, CMP],
    logic_operation: b => { const and = b.getFieldValue('OP') === 'AND', o = and ? AND : OR; return [`${val(b, 'A', o, 'false')} ${and ? '&&' : '||'} ${val(b, 'B', o, 'false')}`, o]; },
    logic_negate: b => [`!${val(b, 'BOOL', UNARY, 'false')}`, UNARY],
    controls_if: b => {
      let code = '', n = 0;
      do { code += `${n ? ' else ' : ''}if (${val(b, `IF${n}`, ANY, 'false')}) {\n${gen.statementToCode(b, `DO${n}`)}}`; n++; } while (b.getInput(`IF${n}`));
      return `${code}${b.getInput('ELSE') ? ` else {\n${gen.statementToCode(b, 'ELSE')}}` : ''}\n`;
    },
    controls_repeat_ext: b => { const i = gen.nameDB_.getDistinctName('i', 'VARIABLE'); return `for (int ${i} = 0; ${i} < ${val(b, 'TIMES', CMP, '0')}; ${i}++) {\n${gen.statementToCode(b, 'DO')}}\n`; },
    variables_get: b => [v(b), ATOM],
    variables_set: b => `${v(b)} = ${val(b, 'VALUE', ANY, '0')};\n`,
    math_change: b => `${v(b)} = ${v(b)} + ${val(b, 'DELTA', ADD, '0')};\n`,
  });
  gen.forBlock.controls_ifelse = gen.forBlock.controls_if;
}

const n = x => ({ shadow: { type: 'math_number', fields: { NUM: x } } });
const block = (type, inputs, fields, extraState) => ({ kind: 'block', type, ...(inputs && { inputs }), ...(fields && { fields }), ...(extraState && { extraState }) });
const cat = (name, colour, ...contents) => ({ kind: 'category', name, colour, contents });
const toolbox = kit => ({
  kind: 'categoryToolbox', contents: [
    cat('Pinlar', C_PIN, block('ard_mode', null, { PIN: '8' }), block('ard_write', null, { PIN: '8' }), block('ard_read'), block('ard_level')),
    cat('Vaqt', C_TIME, block('ard_delay', { MS: n(1000) })),
    ...(kit.includes('pot') || kit.includes('ldr') || kit.includes('pwm') ? [cat('Analog', C_ANALOG, block('ard_aread'), block('ard_awrite', { VAL: n(128) }, { PIN: '9' }), block('ard_map', { X: n(512) }))] : []),
    ...(kit.includes('serial') ? [cat('Serial', C_SERIAL, block('ard_begin'), block('ard_print', { VAL: { shadow: { type: 'math_number', fields: { NUM: 0 } } } }), block('ard_text'))] : []),
    ...(kit.includes('sonar') ? [cat('Sensor', C_SENSOR, block('ard_sonar', null, { TRIG: '9', ECHO: '10' }))] : []),
    ...(kit.includes('servo') ? [cat('Servo', C_MOTOR, block('ard_attach', null, { PIN: '3' }), block('ard_servo', { DEG: n(90) }, { PIN: '3' }))] : []),
    ...(kit.includes('l298') ? [cat('Motorlar', C_MOTOR, block('ard_tank', { L: n(180), R: n(180) }))] : []),
    ...(kit.includes('buzzer') ? [cat('Ovoz', C_SOUND, block('ard_tone', { HZ: n(440), MS: n(300) }, { PIN: '6' }), block('ard_toneon', { HZ: n(1000) }, { PIN: '6' }), block('ard_notone', null, { PIN: '6' }))] : []),
    cat('Shart', 210, block('controls_if'), block('controls_ifelse'), block('logic_compare'), block('logic_operation'), block('logic_negate')),
    cat('Takrorlash', 120, block('controls_repeat_ext', { TIMES: n(3) }), block('controls_whileUntil')),
    cat('Hisob', 230, block('math_number'), block('math_arithmetic', { A: n(1), B: n(1) })),
    { kind: 'category', name: "O'zgaruvchi", colour: 330, custom: 'VARIABLE' },
  ],
});
export const START = { blocks: { languageVersion: 0, blocks: [{ type: 'ard_program', x: 24, y: 24, deletable: false }] } };

const isDark = () => document.documentElement.classList.contains('dark');
export function makeWorkspace(B, el, { state, kit, onCode }) {
  const dark = B.registry.getObject('theme', 'stol-tungi', false) || B.Theme.defineTheme('stol-tungi', { base: B.Themes.Classic, componentStyles: { workspaceBackgroundColour: '#0f172a', toolboxBackgroundColour: '#131c2e', toolboxForegroundColour: '#e8edf5', flyoutBackgroundColour: '#1b2740', flyoutForegroundColour: '#e8edf5', flyoutOpacity: 1, scrollbarColour: '#4a5b7a', insertionMarkerColour: '#ffffff', insertionMarkerOpacity: 0.3 } });
  const theme = () => (isDark() ? dark : B.Themes.Classic);
  const ws = B.inject(el, { theme: theme(), media: `${CDN}media/`, toolbox: toolbox(kit), trashcan: true, zoom: { controls: true, wheel: false, startScale: 0.85 }, grid: { spacing: 24, length: 2, colour: '#94a3b880', snap: true }, move: { scrollbars: true, drag: true, wheel: true } });
  const code = () => {
    const root = ws.getBlocksByType('ard_program')[0];
    gen.init(ws);
    extra = {};
    const body = gen.blockToCode(root);   // faqat asosiy blokka ulangan bloklar dasturga kiradi
    // Bloklarda sonning turi tanlanmaydi, shuning uchun har o'zgaruvchi eng keng butun tur (long) bilan e'lon qilinadi
    const vars = ws.getVariableMap().getAllVariables().filter(x => B.Variables.allUsedVarModels(ws).includes(x)).map(x => `long ${gen.nameDB_.getName(x.getId(), 'VARIABLE')} = 0;\n`).join('');
    const servo = Object.keys(extra).filter(k => k.startsWith('servo')).map(k => extra[k]).join('');
    const top = [servo && `#include <Servo.h>\n${servo}`, vars, extra.sonar, extra.tank].filter(Boolean).join('\n');
    return `${top}${top && '\n'}${body}`;
  };
  try { B.serialization.workspaces.load(state || START, ws); if (!ws.getBlocksByType('ard_program').length) throw new Error('bosh blok'); } catch { ws.clear(); B.serialization.workspaces.load(START, ws); }
  const send = () => onCode(code(), B.serialization.workspaces.save(ws));
  ws.addChangeListener(e => { if (!e.isUiEvent && !ws.isDragging()) send(); });
  send();
  const seen = new MutationObserver(() => ws.setTheme(theme()));
  seen.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  const size = new ResizeObserver(() => B.svgResize(ws));
  size.observe(el);
  return () => { seen.disconnect(); size.disconnect(); ws.dispose(); };
}
