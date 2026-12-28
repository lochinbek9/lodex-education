// Arduino C++ ning darslarda o'tiladigan qismi: matn -> daraxt -> JavaScript generatori.
// Vaqt mikrosekundda R.t da yuradi; dastur R.stop ga yetganda `yield` qilib to'xtaydi va keyin davom etadi.
// Sonlar haqiqiy Arduino Uno'dagidek: int 16 bit, long 32 bit, butun bo'lish qoldiqsiz.
export class CppError extends Error {
  constructor(message, line) { super(line ? `${line}-qator: ${message}` : message); this.line = line; }
}
const fail = (line, message) => { throw new CppError(message, line); };

// ---------- So'zlarga ajratish ----------
const TOKEN = /\s+|\/\/[^\n]*|\/\*[\s\S]*?\*\/|(0[xX][\da-fA-F]+|0[bB][01]+|\d+\.\d*(?:[eE][-+]?\d+)?|\.\d+|\d+)([uUlLfF]*)|"((?:\\.|[^"\\\n])*)"|'((?:\\.|[^'\\\n]))'|([A-Za-z_]\w*)|(<<=|>>=|\+\+|--|&&|\|\||[-+*/%&|^]=|[=!<>]=|<<|>>|[-+*/%=<>!~&|^?:;,.(){}[\]])/y;
const ESC = { n: '\n', t: '\t', r: '\r', 0: '\0' };
const unescape = s => s.replace(/\\(.)/g, (_, c) => ESC[c] ?? c);

function tokenize(src) {
  const out = [], defines = new Map();
  let line = 1;
  const scan = (text, push) => {
    TOKEN.lastIndex = 0;
    while (TOKEN.lastIndex < text.length) {
      const at = TOKEN.lastIndex, m = TOKEN.exec(text);
      if (!m) {
        const c = text[at];
        if (c === '"') fail(line, "matn qo'shtirnog'i yopilmagan");
        if (/[‘’ʻʼ“”«»]/.test(c)) fail(line, `«${c}» belgisi kodda ishlamaydi, oddiy " yoki ' yozing`);
        if (text.startsWith('/*', at)) fail(line, 'izoh yopilmagan: */ yetishmayapti');
        fail(line, `«${c}» belgisi tushunarsiz`);
      }
      const [all, num, suf, str, chr, id, op] = m;
      if (num) push({ k: 'num', v: Number(num), float: /[.]/.test(num) || (/[fF]/.test(suf) && !/^0x/i.test(num)), suf: suf.toLowerCase(), line });
      else if (str !== undefined) push({ k: 'str', v: unescape(str), line });
      else if (chr !== undefined) push({ k: 'chr', v: unescape(chr).charCodeAt(0), line });
      else if (id) { if (defines.has(id)) defines.get(id).forEach(t => push({ ...t, line })); else push({ k: 'id', v: id, line }); }
      else if (op) push({ k: 'op', v: op, line });
      line += (all.match(/\n/g) || []).length;
    }
  };
  // # bilan boshlangan qatorlar alohida ko'riladi, qolgani birga (ko'p qatorli izohlar uchun)
  let rest = '', restLine = 1;
  const flush = () => { if (rest) { line = restLine; scan(rest, t => out.push(t)); rest = ''; } };
  src.split('\n').forEach((text, i) => {
    const m = text.match(/^\s*#\s*(\w+)\s*(.*)$/);
    if (!m) { if (!rest) restLine = i + 1; rest += text + '\n'; return; }
    flush();
    line = i + 1;
    if (m[1] === 'define') {
      const d = m[2].match(/^(\w+)(\(?)\s*(.*)$/);
      if (!d || d[2]) fail(line, "bu yerda faqat oddiy #define ishlaydi, masalan: #define LED 8");
      const body = [];
      if (/;\s*(\/\/.*)?$/.test(d[3])) fail(line, "#define oxiriga ; qo'yilmaydi");
      scan(d[3], t => body.push(t));
      defines.set(d[1], body);
    } else if (m[1] === 'include') {
      if (/Servo\.h/.test(m[2])) out.servo = true;
      else if (!/Arduino\.h/.test(m[2])) fail(line, `${m[2]} kutubxonasi bu stolda yo'q`);
    } else fail(line, `#${m[1]} bu stolda ishlamaydi`);
  });
  flush();
  out.push({ k: 'end', v: '', line: Math.max(1, src.trimEnd().split('\n').length) });
  return out;
}

// ---------- Daraxt ----------
const TYPE_WORDS = { void: 'void', bool: 'bool', boolean: 'bool', byte: 'byte', uint8_t: 'byte', char: 'char', int: 'int', int16_t: 'int', short: 'int', word: 'uint', uint16_t: 'uint', long: 'long', int32_t: 'long', uint32_t: 'ulong', float: 'float', double: 'float' };
const isTypeWord = t => t.k === 'id' && (t.v in TYPE_WORDS || ['const', 'static', 'unsigned', 'volatile', 'String', 'Servo'].includes(t.v));
const PREC = [['||'], ['&&'], ['|'], ['^'], ['&'], ['==', '!='], ['<', '>', '<=', '>='], ['<<', '>>'], ['+', '-'], ['*', '/', '%']];
const ASSIGN = ['=', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<=', '>>='];

function parse(tokens) {
  let i = 0;
  const cur = () => tokens[i], is = v => cur().k === 'op' && cur().v === v, isId = v => cur().k === 'id' && cur().v === v;
  const show = t => (t.k === 'end' ? 'dastur oxiri' : `«${t.k === 'str' ? `"${t.v}"` : t.v}»`);
  const take = v => { if (is(v)) { i++; return true; } return false; };
  const want = (v, why) => { if (!take(v)) fail(v === ')' && i ? tokens[i - 1].line : cur().line, why || `${v} kutilgan edi, ${show(cur())} turibdi`); };
  // Nuqtali vergul yetishmasa, xato oldingi qatorda bo'ladi
  const semi = () => { if (!take(';')) fail(tokens[i - 1].line, `qator oxirida ; yetishmayapti (${show(tokens[i - 1])} dan keyin)`); };

  function type() {
    const line = cur().line;
    let constant = false, unsigned = false, base = null;
    while (cur().k === 'id') {
      const w = cur().v;
      if (w === 'const') constant = true;
      else if (w === 'static' || w === 'volatile') { if (w === 'static') fail(line, "static bu stolda ishlamaydi: o'zgaruvchini setup dan tepada e'lon qiling"); }
      else if (w === 'unsigned') unsigned = true;
      else if (w === 'String') fail(line, "String turi bu stolda yo'q: matnni to'g'ridan-to'g'ri Serial.print ichiga yozing");
      else if (w === 'Servo' && !base) { if (!tokens.servo) fail(line, 'Servo ishlashi uchun dastur tepasida #include <Servo.h> kerak'); i++; return { t: 'servo', constant: false }; }
      else if (w in TYPE_WORDS && (!base || (base === 'long' && (w === 'long' || w === 'int')))) base = TYPE_WORDS[w];
      else break;
      i++;
    }
    if (!base && !unsigned) fail(line, "o'zgaruvchi turi yetishmayapti (masalan, int)");
    if (unsigned) base = base === 'long' ? 'ulong' : base === 'char' ? 'byte' : 'uint';
    return { t: base, constant };
  }
  const name = what => { if (cur().k !== 'id') fail(cur().line, `${what} nomi kutilgan edi, ${show(cur())} turibdi`); return tokens[i++].v; };

  function primary() {
    const t = cur();
    if (t.k === 'num' || t.k === 'str' || t.k === 'chr') { i++; return { ...t }; }
    if (take('(')) {
      if (isTypeWord(cur())) { const { t: to } = type(); want(')'); return { k: 'cast', to, e: unary(), line: t.line }; }
      const e = expr();
      want(')', 'yopuvchi ) yetishmayapti');
      return e;
    }
    if (t.k === 'id') {
      i++;
      if (t.v in TYPE_WORDS && is('(')) { i++; const e = expr(); want(')', 'yopuvchi ) yetishmayapti'); return { k: 'cast', to: TYPE_WORDS[t.v], e, line: t.line }; }
      let id = t.v;
      if (take('.')) id += '.' + name('buyruq');
      if (take('(')) {
        const args = [];
        if (!is(')')) do args.push(assign()); while (take(','));
        want(')', `${id}( … ) da yopuvchi ) yetishmayapti`);
        return { k: 'call', id, args, line: t.line };
      }
      if (take('[')) { const ix = expr(); want(']', 'yopuvchi ] yetishmayapti'); return { k: 'index', id, ix, line: t.line }; }
      return { k: 'var', id, line: t.line };
    }
    return fail(t.line, `ifoda kutilgan edi, ${show(t)} turibdi`);
  }
  function unary() {
    const t = cur();
    if (t.k === 'op' && ['-', '+', '!', '~'].includes(t.v)) { i++; return { k: 'un', op: t.v, e: unary(), line: t.line }; }
    if (is('++') || is('--')) { i++; return { k: 'inc', op: t.v, pre: true, e: unary(), line: t.line }; }
    if (is('*') || is('&')) fail(t.line, "ko'rsatkichlar (* va &) bu stolda ishlamaydi");
    let e = primary();
    if (is('++') || is('--')) { e = { k: 'inc', op: cur().v, pre: false, e, line: t.line }; i++; }
    return e;
  }
  function binary(level) {
    if (level === PREC.length) return unary();
    let a = binary(level + 1);
    while (cur().k === 'op' && PREC[level].includes(cur().v)) { const t = tokens[i++]; a = { k: 'bin', op: t.v, a, b: binary(level + 1), line: t.line }; }
    return a;
  }
  function assign() {
    const c = binary(0), t = cur();
    if (take('?')) { const a = assign(); want(':'); return { k: 'tern', c, a, b: assign(), line: t.line }; }
    if (t.k === 'op' && ASSIGN.includes(t.v)) { i++; return { k: 'set', op: t.v, to: c, e: assign(), line: t.line }; }
    return c;
  }
  const expr = assign;

  function declare(ty) {   // tur o'qilgan, nomdan boshlab
    const list = [];
    do {
      const line = cur().line, id = name("o'zgaruvchi");
      if (take('[')) {
        const size = is(']') ? null : expr();
        want(']', 'yopuvchi ] yetishmayapti');
        let init = null;
        if (take('=')) { want('{', "massiv qiymatlari { } ichida yoziladi"); init = []; while (!is('}')) { init.push(assign()); if (!take(',')) break; } want('}', 'yopuvchi } yetishmayapti'); }
        list.push({ id, arr: true, size, init, line });
      } else list.push({ id, init: take('=') ? assign() : null, line });
    } while (take(','));
    return { k: 'decl', ...ty, list };
  }
  function block(open) {
    const body = [];
    while (!is('}')) { if (cur().k === 'end') fail(open, "bu yerda ochilgan { yopilmagan: } yetishmayapti"); body.push(statement()); }
    i++;
    return { k: 'block', body, line: open };
  }
  // if va while shartidan keyin ; qo'yish — ko'p uchraydigan xato
  const body = what => { if (is(';')) fail(cur().line, `${what} ( … ) dan keyin ; qo'yilmaydi`); return statement(); };
  function statement() {
    const t = cur(), line = t.line;
    if (take('{')) return block(line);
    if (take(';')) return { k: 'empty', line };
    if (t.k === 'id') {
      if (t.v === 'if') { i++; want('(', 'if dan keyin ( kerak'); const c = expr(); want(')', 'if shartida yopuvchi ) yetishmayapti'); const a = body('if'); let b = null; if (isId('else')) { i++; b = statement(); } return { k: 'if', c, a, b, line }; }
      if (t.v === 'else') fail(line, 'else oldida if topilmadi: { } juftligini tekshiring');
      if (t.v === 'while') { i++; want('(', 'while dan keyin ( kerak'); const c = expr(); want(')', 'while shartida yopuvchi ) yetishmayapti'); return { k: 'while', c, a: is(';') ? (i++, { k: 'empty', line }) : statement(), line }; }
      if (t.v === 'do') { i++; const a = statement(); if (!isId('while')) fail(cur().line, 'do { } dan keyin while kerak'); i++; want('('); const c = expr(); want(')'); semi(); return { k: 'do', c, a, line }; }
      if (t.v === 'for') {
        i++; want('(', 'for dan keyin ( kerak');
        let init = null;
        if (!take(';')) { init = isTypeWord(cur()) ? declare(type()) : { k: 'expr', e: expr(), line }; want(';', 'for ichida qismlar ; bilan ajratiladi'); }
        const c = is(';') ? null : expr(); want(';', 'for ichida qismlar ; bilan ajratiladi');
        const step = is(')') ? null : expr(); want(')', 'for da yopuvchi ) yetishmayapti');
        return { k: 'for', init, c, step, a: body('for'), line };
      }
      if (t.v === 'return') { i++; const e = is(';') ? null : expr(); semi(); return { k: 'return', e, line }; }
      if (t.v === 'break' || t.v === 'continue') { i++; semi(); return { k: t.v, line }; }
      if (t.v === 'switch') fail(line, "switch bu stolda yo'q: if … else if … yozing");
      if (isTypeWord(t)) { const d = declare(type()); if (d.t === 'servo') fail(line, "Servo setup dan tepada e'lon qilinadi"); semi(); return { ...d, line }; }
    }
    const e = expr();
    if (is('{') && e.k === 'call') fail(line, `funksiya boshqa funksiya ichida yozilmaydi. ${e.id} dan oldin } yetishmayotgan bo'lishi mumkin`);
    semi();
    return { k: 'expr', e, line };
  }

  const globals = [], functions = new Map();
  while (cur().k !== 'end') {
    const line = cur().line;
    if (is('}')) fail(line, 'ortiqcha } bor');
    if (take(';')) continue;
    if (!isTypeWord(cur())) fail(line, cur().k === 'id' ? `${show(cur())} setup yoki loop ichida bo'lishi kerak (yoki oldida int, void kabi tur yetishmayapti)` : `${show(cur())} bu yerda ortiqcha`);
    const ty = type();
    if (cur().k === 'id' && tokens[i + 1].k === 'op' && tokens[i + 1].v === '(') {
      const id = name('funksiya'), params = [];
      i++;
      if (isId('void') && tokens[i + 1].v === ')') i++;
      if (!is(')')) do { const p = type(); params.push({ t: p.t, id: name('qiymat') }); } while (take(','));
      want(')', `${id}( … ) da yopuvchi ) yetishmayapti`);
      if (take(';')) continue;   // oldindan e'lon
      if (functions.has(id)) fail(line, `${id} funksiyasi ikki marta yozilgan`);
      const open = cur().line;
      want('{', `${id}() dan keyin { kerak`);
      functions.set(id, { id, t: ty.t, params, body: block(open), line });
    } else { const d = declare(ty); semi(); globals.push({ ...d, line }); }
  }
  for (const need of ['setup', 'loop']) if (!functions.has(need)) fail(0, `Dasturda void ${need}() { } yo'q`);
  return { globals, functions };
}

// ---------- JavaScript ----------
const CONST = { HIGH: [1, 'int'], LOW: [0, 'int'], INPUT: ['"INPUT"', 'mode'], OUTPUT: ['"OUTPUT"', 'mode'], INPUT_PULLUP: ['"INPUT_PULLUP"', 'mode'], LED_BUILTIN: [13, 'int'], true: [1, 'bool'], false: [0, 'bool'], PI: [Math.PI, 'float'], A0: [14, 'int'], A1: [15, 'int'], A2: [16, 'int'], A3: [17, 'int'], A4: [18, 'int'], A5: [19, 'int'] };
// nom: [qaytaradigan turi, qabul qiladigan turlari, eng kam soni, kutadimi]
const CALLS = {
  pinMode: ['void', ['int', 'mode']], digitalWrite: ['void', ['int', 'int']], digitalRead: ['int', ['int']],
  analogRead: ['int', ['int']], analogWrite: ['void', ['int', 'int']],
  delay: ['void', ['ulong'], 1, true], delayMicroseconds: ['void', ['uint'], 1, true], millis: ['ulong', []], micros: ['ulong', []],
  pulseIn: ['ulong', ['int', 'int', 'ulong'], 2, true], tone: ['void', ['int', 'uint', 'ulong'], 2], noTone: ['void', ['int']],
  random: ['long', ['long', 'long'], 1], randomSeed: ['void', ['ulong']], map: ['long', ['long', 'long', 'long', 'long', 'long']],
  sqrt: ['float', ['float']], pow: ['float', ['float', 'float']], sin: ['float', ['float']], cos: ['float', ['float']],
  'Serial.begin': ['void', ['long']], 'Serial.print': ['void', ['any', 'int'], 1], 'Serial.println': ['void', ['any', 'int'], 0],
};
const SAME = { abs: 1, min: 2, max: 2, constrain: 3 };   // natija turi qiymatlarnikidek
const SERVO = { attach: 1, write: 1, read: 0, detach: 0 };
const LATER = ['attachInterrupt', 'shiftOut', 'Wire', 'EEPROM', 'Serial.read', 'Serial.available', 'Serial.write', 'analogReference'];
const RANK = { bool: 0, char: 0, byte: 0, int: 1, uint: 2, long: 3, ulong: 4, float: 5 };
const KNOWN = [...Object.keys(CONST), ...Object.keys(CALLS), ...Object.keys(SAME)];

function closest(id, extra) {
  const all = [...KNOWN, ...extra], low = id.toLowerCase();
  const same = all.find(x => x.toLowerCase() === low);
  if (same) return same;
  const dist = (a, b) => { let p = Array.from({ length: b.length + 1 }, (_, j) => j); for (let x = 1; x <= a.length; x++) { const n = [x]; for (let y = 1; y <= b.length; y++) n[y] = Math.min(p[y] + 1, n[y - 1] + 1, p[y - 1] + (a[x - 1] === b[y - 1] ? 0 : 1)); p = n; } return p[b.length]; };
  return id.length > 3 ? all.map(x => [dist(low, x.toLowerCase()), x]).filter(x => x[0] <= 2).sort((a, b) => a[0] - b[0])[0]?.[1] : null;
}

function emit({ globals, functions }) {
  const used = new Set();
  let n = 0, servos = 0, fn = null, scopes = [new Map()], loops = 0;
  const cast = (js, from, to) => (from === to || to === 'any' ? js : `C.${to}(${js})`);
  const find = id => { for (let s = scopes.length - 1; s >= 0; s--) if (scopes[s].has(id)) return scopes[s].get(id); return null; };
  const unknown = (id, line, what) => {
    const c = closest(id, what === 'funksiya' ? functions.keys() : scopes.flatMap(s => [...s.keys()]));
    fail(line, c ? `«${id}» tanilmadi, «${c}» demoqchimisiz? Katta-kichik harf farq qiladi` : `«${id}» ${what === 'funksiya' ? "buyrug'i yoki funksiyasi" : "o'zgaruvchisi"} e'lon qilinmagan`);
  };
  const numeric = (e, line) => { if (e.t === 'void') fail(line, 'bu buyruq qiymat qaytarmaydi, uni hisobda ishlatib bo\'lmaydi'); if (e.t === 'str') fail(line, 'matnni hisobda ishlatib bo\'lmaydi'); if (e.t === 'mode') fail(line, 'OUTPUT va INPUT faqat pinMode ichida yoziladi'); if (e.arr) fail(line, `«${e.arr}» — massiv, qaysi elementi kerakligini [ ] ichida yozing`); return e; };
  const val = (node, to) => { const e = numeric(expr(node), node.line); return to ? cast(e.js, e.t, to) : e; };

  function lvalue(node) {
    if (node.k !== 'var' && node.k !== 'index') fail(node.line, "= belgisining chap tomonida o'zgaruvchi turishi kerak");
    const v = find(node.id);
    if (!v) { if (node.id in CONST) fail(node.line, `${node.id} — tayyor qiymat, uni o'zgartirib bo'lmaydi`); unknown(node.id, node.line, "o'zgaruvchi"); }
    if (v.constant) fail(node.line, `«${node.id}» const deb e'lon qilingan, uni o'zgartirib bo'lmaydi`);
    if (node.k === 'var') { if (v.arr) fail(node.line, `«${node.id}» — massiv, qaysi elementi kerakligini [ ] ichida yozing`); return { js: v.js, t: v.t }; }
    if (!v.arr) fail(node.line, `«${node.id}» massiv emas`);
    return { js: `${v.js}[C.at(${v.js},${val(node.ix, 'long')},${node.line})]`, t: v.t };
  }
  function arith(op, a, b, line) {
    const t = ['<<', '>>'].includes(op) ? (RANK[a.t] < 1 ? 'int' : a.t) : [a.t, b.t, 'int'].sort((x, y) => RANK[y] - RANK[x])[0];
    if (t === 'float' && ['%', '&', '|', '^', '<<', '>>'].includes(op)) fail(line, `${op} amali faqat butun sonlar bilan ishlaydi`);
    const x = cast(a.js, a.t, t), y = cast(b.js, b.t, t);
    if (op === '*' && t !== 'float') return { js: `C.${t}(Math.imul(${x},${y}))`, t };
    if (op === '/' && t !== 'float') return { js: `C.${t}(C.div(${x},${y},${line}))`, t };
    if (op === '%') return { js: `C.${t}(C.mod(${x},${y},${line}))`, t };
    return { js: `C.${t}(${x}${op}${y})`, t };
  }
  function call(node) {
    const { id, line } = node;
    used.add(id);
    const own = functions.get(id), [object, method] = id.split('.'), servo = method && find(object)?.servo;
    if (servo != null) {
      if (!(method in SERVO)) fail(line, `Servo buyruqlari: attach, write, read, detach. «${method}» yo'q`);
      if (node.args.length !== SERVO[method]) fail(line, `${id}() ${SERVO[method]} ta qiymat kutadi, ${node.args.length} ta berilgan`);
      used.add(`servo.${method}`);
      return { js: `(R.line=${line},R.servo_${method}(${[servo, ...node.args.map(a => val(a, 'int'))].join(',')}))`, t: method === 'read' ? 'int' : 'void' };
    }
    if (method && object !== 'Serial' && !LATER.includes(object)) fail(line, `«${object}» e'lon qilinmagan. Servo bo'lsa, tepada Servo ${object}; yozing`);
    if (own) {
      if (node.args.length !== own.params.length) fail(line, `${id}() ${own.params.length} ta qiymat kutadi, ${node.args.length} ta berilgan`);
      return { js: `(yield* f_${id}(${node.args.map((a, k) => val(a, own.params[k].t)).join(',')}))`, t: own.t };
    }
    if (id in SAME) {
      if (node.args.length !== SAME[id]) fail(line, `${id}() ${SAME[id]} ta qiymat kutadi, ${node.args.length} ta berilgan`);
      const a = node.args.map(x => val(x)), t = ['int', ...a.map(x => x.t)].sort((x, y) => RANK[y] - RANK[x])[0];
      return { js: `C.${t}(C.${id}_(${a.map(x => x.js).join(',')}))`, t };
    }
    const c = CALLS[id];
    if (!c) { if (LATER.some(x => id === x || id.startsWith(x + '.'))) fail(line, `${id} bu stolda yo'q`); if (find(id)) fail(line, `«${id}» — o'zgaruvchi, funksiya emas`); unknown(id, line, 'funksiya'); }
    const [t, types, min = types.length, waits] = c;
    if (node.args.length < min || node.args.length > types.length) fail(line, `${id}() ${min === types.length ? min : `${min}–${types.length}`} ta qiymat kutadi, ${node.args.length} ta berilgan`);
    const args = node.args.map((a, k) => {
      const e = expr(a);
      if (types[k] === 'any') { if (e.t === 'void' || e.t === 'mode' || e.arr) numeric(e, line); return `${e.js},"${e.t}"`; }
      if (types[k] === 'mode') { if (e.t !== 'mode') fail(line, 'pinMode ning ikkinchi qiymati OUTPUT, INPUT yoki INPUT_PULLUP bo\'ladi'); return e.js; }
      return cast(numeric(e, line).js, e.t, types[k]);
    });
    const js = `R.${id.replace('.', '_')}(${args.join(',')})`;
    return { js: waits ? `(R.line=${line},yield* ${js})` : `(R.line=${line},${js})`, t };
  }
  function expr(node) {
    const { line } = node;
    switch (node.k) {
      case 'num': {
        const t = node.float ? 'float' : node.suf.includes('u') ? (node.suf.includes('l') || node.v > 65535 ? 'ulong' : 'uint') : node.v > 2147483647 ? 'ulong' : node.suf.includes('l') || node.v > 32767 ? 'long' : 'int';
        return { js: t === 'float' ? `C.float(${node.v})` : String(node.v), t };
      }
      case 'chr': return { js: String(node.v), t: 'char' };
      case 'str': return { js: JSON.stringify(node.v), t: 'str' };
      case 'var': {
        const v = find(node.id);
        if (v?.servo != null) fail(line, `«${node.id}» — servo, undan keyin .write( ) yoki .attach( ) yoziladi`);
        if (v) return { js: v.js, t: v.t, arr: v.arr ? node.id : null };
        if (Object.hasOwn(CONST, node.id)) return { js: String(CONST[node.id][0]), t: CONST[node.id][1] };
        if (node.id in CALLS || node.id in SAME || functions.has(node.id)) fail(line, `${node.id} dan keyin ( ) yetishmayapti`);
        return unknown(node.id, line, "o'zgaruvchi");
      }
      case 'index': { const v = find(node.id); if (!v) unknown(node.id, line, "o'zgaruvchi"); if (!v.arr) fail(line, `«${node.id}» massiv emas`); return { js: `${v.js}[C.at(${v.js},${val(node.ix, 'long')},${line})]`, t: v.t }; }
      case 'call': return call(node);
      case 'cast': return { js: val(node.e, node.to), t: node.to };
      case 'un': {
        const e = val(node.e);
        if (node.op === '!') return { js: `(${e.js}?0:1)`, t: 'bool' };
        const t = RANK[e.t] < 1 ? 'int' : e.t;
        if (node.op === '~' && t === 'float') fail(line, '~ amali faqat butun sonlar bilan ishlaydi');
        return { js: `C.${t}(${node.op}(${e.js}))`, t };
      }
      case 'inc': { const v = lvalue(node.e), op = node.op[0], back = op === '+' ? '-' : '+'; return { js: node.pre ? `(${v.js}=C.${v.t}(${v.js}+${op === '+' ? 1 : -1}))` : `C.${v.t}((${v.js}=C.${v.t}(${v.js}${op}1))${back}1)`, t: v.t }; }
      case 'bin': {
        const a = val(node.a), b = val(node.b);
        if (node.op === '&&' || node.op === '||') return { js: `((${a.js})${node.op}(${b.js})?1:0)`, t: 'bool' };
        if (['==', '!=', '<', '>', '<=', '>='].includes(node.op)) return { js: `((${a.js})${node.op}(${b.js})?1:0)`, t: 'bool' };
        return arith(node.op, a, b, line);
      }
      case 'tern': { const a = val(node.a), b = val(node.b), t = [a.t, b.t].sort((x, y) => RANK[y] - RANK[x])[0]; return { js: `(${val(node.c).js}?${cast(a.js, a.t, t)}:${cast(b.js, b.t, t)})`, t }; }
      case 'set': { const v = lvalue(node.to), e = val(node.e), r = node.op === '=' ? e : arith(node.op.slice(0, -1), v, e, line); return { js: `(${v.js}=${cast(r.js, r.t, v.t)})`, t: v.t }; }
      default: return fail(line, 'tushunarsiz ifoda');
    }
  }
  function decl(node) {
    if (node.t === 'void') fail(node.line, "void faqat funksiyalar uchun, o'zgaruvchiga int, long yoki float yozing");
    return node.list.map(d => {
      const top = scopes.at(-1);
      if (top.has(d.id)) fail(d.line, `«${d.id}» ikki marta e'lon qilingan`);
      if (d.id in CONST || d.id in CALLS) fail(d.line, `«${d.id}» band nom, boshqa nom tanlang`);
      if (node.t === 'servo') { top.set(d.id, { servo: servos++, t: 'servo' }); return ''; }
      const js = `v${n++}`;
      let init;
      if (d.arr) {
        const size = d.size?.k === 'num' ? d.size.v : d.size ? find(d.size.id)?.known : d.init?.length;
        if (!size) fail(d.line, `«${d.id}» massivining o'lchami aniq son bo'lishi kerak`);
        if (d.init?.length > size) fail(d.line, `«${d.id}» massiviga ${size} tadan ko'p qiymat berilgan`);
        init = `[${Array.from({ length: size }, (_, k) => (d.init?.[k] ? val(d.init[k], node.t) : 0)).join(',')}]`;
      } else init = d.init ? val(d.init, node.t) : '0';
      top.set(d.id, { js, t: node.t, arr: d.arr, constant: node.constant, known: node.constant && d.init?.k === 'num' ? d.init.v : null });
      return `let ${js}=${init};`;
    }).join('');
  }
  const scoped = f => { scopes.push(new Map()); const r = f(); scopes.pop(); return r; };
  const TICK = 'if((R.t+=1)>=R.stop)yield;';
  const looped = a => { loops++; const r = scoped(() => stmt(a)); loops--; return r; };
  function stmt(node) {
    const cond = c => { if (c.k === 'set' && c.op === '=') fail(c.line, 'shartda = emas, == yoziladi'); return val(c).js; };
    switch (node.k) {
      case 'empty': return ';';
      case 'block': return `{${scoped(() => node.body.map(stmt).join(''))}}`;
      case 'decl': return `R.t+=1;${decl(node)}`;
      case 'expr': if (node.e.k === 'var' || (node.e.k === 'bin' && node.e.op === '==')) { const e = expr(node.e); fail(node.line, node.e.k === 'bin' ? "qiymat berish uchun == emas, = yoziladi" : `«${node.e.id}» yozildi, lekin u bilan hech narsa qilinmadi`, e); } return `R.t+=1;${expr(node.e).js};`;
      case 'if': return `R.t+=1;if(${cond(node.c)}){${scoped(() => stmt(node.a))}}${node.b ? `else{${scoped(() => stmt(node.b))}}` : ''}`;
      case 'while': return `while(${cond(node.c)}){${TICK}${looped(node.a)}}`;
      case 'do': return `do{${TICK}${looped(node.a)}}while(${cond(node.c)});`;
      case 'for': return scoped(() => { const init = node.init ? stmt(node.init) : '', c = node.c ? cond(node.c) : '1', step = node.step ? expr(node.step).js : ''; return `{${init}for(;${c};${step}){${TICK}${looped(node.a)}}}`; });
      case 'break': case 'continue': if (!loops) fail(node.line, `${node.k} faqat takrorlash ichida ishlaydi`); return `${node.k};`;
      case 'return': if (fn.t === 'void' && node.e) fail(node.line, `${fn.id} void deb e'lon qilingan, u qiymat qaytarmaydi`); if (fn.t !== 'void' && !node.e) fail(node.line, `${fn.id} qiymat qaytarishi kerak`); return `return ${node.e ? val(node.e, fn.t) : ''};`;
      default: return fail(node.line, 'tushunarsiz buyruq');
    }
  }
  let js = globals.map(decl).join('\n');
  for (const f of functions.values()) {
    fn = f;
    js += `\nfunction* f_${f.id}(${scoped(() => {
      const ps = f.params.map(p => { const v = `v${n++}`; scopes.at(-1).set(p.id, { js: v, t: p.t }); return v; });
      return `${ps.join(',')}){R.t+=1;${stmt(f.body)}${f.t === 'void' ? '' : 'return 0;'}`;
    })}}`;
  }
  js += '\nyield* f_setup();for(;;){yield* f_loop();if((R.t+=2)>=R.stop)yield;}';
  return { js, used };
}

const C = {
  bool: x => (x ? 1 : 0), byte: x => Math.trunc(x) & 255, char: x => (Math.trunc(x) << 24) >> 24, int: x => (Math.trunc(x) << 16) >> 16, uint: x => Math.trunc(x) & 65535,
  long: x => Math.trunc(x) | 0, ulong: x => Math.trunc(x) >>> 0, float: x => Math.fround(x),
  div: (a, b, line) => (b === 0 ? fail(line, "0 ga bo'lib bo'lmaydi") : Math.trunc(a / b)), mod: (a, b, line) => (b === 0 ? fail(line, "0 ga bo'lib bo'lmaydi") : a % b),
  at: (arr, i, line) => (i < 0 || i >= arr.length ? fail(line, `massivda ${arr.length} ta element bor (0 dan ${arr.length - 1} gacha), ${i} so'ralgan`) : i),
  abs_: Math.abs, min_: Math.min, max_: Math.max, constrain_: (x, a, b) => (x < a ? a : x > b ? b : x),
};
const Generator = Object.getPrototypeOf(function* () {}).constructor;

// Natija: { start(R) -> generator, used: ishlatilgan buyruqlar }. Xato bo'lsa CppError
export function compile(src) {
  const { js, used } = emit(parse(tokenize(src)));
  const make = new Generator('R', 'C', js);
  return { used, start: R => make(R, C) };
}

// ---------- Muharrir uchun ranglar ----------
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const WORDS = new Set([...Object.keys(TYPE_WORDS), 'Servo', 'const', 'unsigned', 'if', 'else', 'for', 'while', 'do', 'return', 'break', 'continue']);
const HL = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$)|^[ \t]*#[^\n]*)|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(\b\d[\w.]*)|([A-Za-z_]\w*)/gm;
export function highlightCpp(code) {
  let html = '', last = 0;
  for (const m of code.matchAll(HL)) {
    html += esc(code.slice(last, m.index));
    last = m.index + m[0].length;
    const [all, comment, string, number, word] = m;
    const cls = comment ? 'text-slate-400 italic' : string ? 'text-emerald-300' : number ? 'text-orange-300' : WORDS.has(word) ? 'text-fuchsia-300' : ['setup', 'loop'].includes(word) ? 'text-amber-200' : word in CONST ? 'text-orange-300' : word in CALLS || word in SAME || word === 'Serial' ? 'text-sky-300' : '';
    html += cls ? `<span class="${cls}">${esc(all)}</span>` : esc(all);
  }
  return html + esc(code.slice(last));
}
