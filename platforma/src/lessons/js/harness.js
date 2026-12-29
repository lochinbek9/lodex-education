// O'quvchi kodi bilan birga ishlaydigan oddiy skript: worker, sahifa oynasi (iframe) va test:jsdocs (Node) uchun bitta.
// console, taymerlar va dialoglarni ushlaydi, qiymatlarni o'qiladigan matnga aylantiradi.
(function (G) {
  'use strict';
  const setT = G.setTimeout, clearT = G.clearTimeout, setI = G.setInterval, clearI = G.clearInterval;
  const active = new Map();          // tugamagan taymerlar: dastur qachon tugaganini shundan bilamiz
  const LIMIT = 1000;                // satr: cheksiz chiqarish sahifani qotirmasin
  const H = { post: () => {}, lines: [], capture: null, inputs: [], count: 0 };

  const quote = s => (s.includes("'") ? (s.includes('"') ? '`' + s + '`' : JSON.stringify(s)) : "'" + s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\t/g, '\\t') + "'");
  const isId = k => /^[\p{L}_$][\p{L}\p{N}_$]*$/u.test(k);
  const tagOf = v => Object.prototype.toString.call(v).slice(8, -1);
  const ctorName = v => {
    const p = Object.getPrototypeOf(v);
    if (p === null) return null;
    let c; try { c = p.constructor; } catch { c = null; }
    return typeof c === 'function' && c.name ? c.name : 'Object';
  };
  const wrap = (open, items, close) => {
    if (!items.length) return open + close;
    const one = `${open} ${items.join(', ')} ${close}`;
    if (one.length <= 76 && !one.includes('\n')) return one;
    return `${open}\n${items.map(x => '  ' + x.replace(/\n/g, '\n  ')).join(',\n')}\n${close}`;
  };
  function show(v, depth = 0, seen = []) {
    if (typeof v === 'string') return quote(v);
    if (typeof v === 'bigint') return `${v}n`;
    if (Object.is(v, -0)) return '-0';
    if (typeof v === 'symbol') return v.toString();
    if (v === null || (typeof v !== 'object' && typeof v !== 'function')) return String(v);
    if (seen.includes(v)) return '[Circular]';
    const tag = tagOf(v), next = [...seen, v];
    const props = skip => Reflect.ownKeys(v).filter(k => !skip(k)).flatMap(k => {
      const d = Object.getOwnPropertyDescriptor(v, k);
      if (!d || !d.enumerable) return [];
      const val = d.get ? (d.set ? '[Getter/Setter]' : '[Getter]') : d.set ? '[Setter]' : show(d.value, depth + 1, next);
      return [`${typeof k === 'symbol' ? `[${k.toString()}]` : isId(k) ? k : quote(k)}: ${val}`];
    });
    if (typeof v === 'function') {
      const isClass = /^class\b/.test(Function.prototype.toString.call(v));
      const head = isClass ? `[class ${v.name || '(anonymous)'}]` : `[Function: ${v.name || '(anonymous)'}]`;
      const p = props(() => false);
      return p.length ? wrap(`${head} {`, p, '}') : head;
    }
    if (tag === 'Error' || v instanceof G.Error) {
      const p = props(() => false);
      const head = `${v.name}: ${v.message}`.replace(/: $/, '');
      return p.length && depth < 3 ? wrap(`${depth ? `[${head}]` : head} {`, p, '}') : depth ? `[${head}]` : head;
    }
    if (tag === 'Date') return isNaN(v) ? 'Invalid Date' : v.toISOString();
    if (tag === 'RegExp') return String(v);
    if (tag === 'Number' || tag === 'String' || tag === 'Boolean') return `[${tag}: ${show(v.valueOf())}]`;
    if (tag === 'Promise') return 'Promise { ... }';
    if (tag === 'WeakMap' || tag === 'WeakSet') return `${tag} { <items unknown> }`;
    if (G.Node && v instanceof G.Node) return v.outerHTML ? v.outerHTML.slice(0, 300) : `#${v.nodeName.replace('#', '')} ${quote(v.textContent.slice(0, 100))}`;
    if (tag === 'Window' || v === G) return '[globalThis]';
    const name = ctorName(v);
    if (depth > 3) return Array.isArray(v) ? '[Array]' : `[${name || 'Object'}]`;
    if (Array.isArray(v) || ArrayBuffer.isView(v) && tag !== 'DataView') {
      const items = []; let empty = 0;
      const flush = () => { if (empty) items.push(`<${empty} empty item${empty > 1 ? 's' : ''}>`); empty = 0; };
      for (let i = 0; i < Math.min(v.length, 100); i++) { if (i in v) { flush(); items.push(show(v[i], depth + 1, next)); } else empty++; }
      flush();
      if (v.length > 100) items.push(`... ${v.length - 100} more items`);
      const head = name === 'Array' ? '[' : `${name}(${v.length}) [`;
      return items.concat(props(k => /^\d+$/.test(String(k)))).length ? wrap(head, items.concat(props(k => /^\d+$/.test(typeof k === 'symbol' ? '' : k))), ']') : `${head}]`;
    }
    if (tag === 'Map') return wrap(`Map(${v.size}) {`, [...v].map(([k, x]) => `${show(k, depth + 1, next)} => ${show(x, depth + 1, next)}`), '}');
    if (tag === 'Set') return wrap(`Set(${v.size}) {`, [...v].map(x => show(x, depth + 1, next)), '}');
    const own = props(() => false);
    const label = name === null ? '[Object: null prototype] ' : name === 'Object' ? (tag !== 'Object' && tag !== 'Arguments' ? `Object [${tag}] ` : tag === 'Arguments' ? '[Arguments] ' : '') : tag !== 'Object' && tag !== name ? `${name} [${tag}] ` : `${name} `;
    return wrap(`${label}{`, own, '}');
  }
  const format = args => {
    const a = [...args];
    let head = '';
    if (typeof a[0] === 'string' && /%[sdifoOc%]/.test(a[0]) && a.length > 1) {
      head = a.shift().replace(/%([sdifoOc%])/g, (m, c) => {
        if (c === '%') return '%';
        if (!a.length) return m;
        const x = a.shift();
        if (c === 'c') return '';
        if (c === 's') return typeof x === 'object' ? show(x) : String(x);
        if (c === 'd' || c === 'i') return String(c === 'i' ? parseInt(x) : Number(x));
        if (c === 'f') return String(parseFloat(x));
        return show(x);
      });
      return [head, ...a.map(x => (typeof x === 'string' ? x : show(x)))].join(' ');
    }
    return a.map(x => (typeof x === 'string' ? x : show(x))).join(' ');
  };

  let indent = '';
  const write = (level, text) => {
    const s = indent ? text.split('\n').map(l => indent + l).join('\n') : text;
    if (H.capture) { H.capture.push(s); return; }
    H.count += s.split('\n').length;
    if (H.count > LIMIT) { if (!H.full) { H.full = true; H.post({ t: 'log', level: 'warn', text: "… natija juda uzun, qolgani ko'rsatilmaydi" }); } return; }
    H.lines.push(s);
    H.post({ t: 'log', level, text: s });
  };
  const counts = {}, timers = {};
  const now = () => (G.performance ? G.performance.now() : Date.now());
  const table = data => {
    if (typeof data !== 'object' || data === null) return format([data]);
    const rows = Object.entries(data), cols = [];
    let values = false;
    for (const [, r] of rows) if (typeof r === 'object' && r !== null) { for (const k of Object.keys(r)) if (!cols.includes(k)) cols.push(k); } else values = true;
    const head = ['(index)', ...cols, ...(values ? ['Values'] : [])];
    const body = rows.map(([k, r]) => { const o = typeof r === 'object' && r !== null; return [k, ...cols.map(c => (o && c in r ? show(r[c], 2) : '')), ...(values ? [o ? '' : show(r)] : [])]; });
    const w = head.map((h, i) => Math.max(h.length, ...body.map(r => r[i].length)));
    const line = r => r.map((x, i) => x.padEnd(w[i])).join(' | ').trimEnd();
    return [line(head), w.map(n => '-'.repeat(n)).join('-+-'), ...body.map(line)].join('\n');
  };
  G.console = {
    log: (...a) => write('log', format(a)), info: (...a) => write('log', format(a)), debug: (...a) => write('log', format(a)),
    warn: (...a) => write('warn', format(a)), error: (...a) => write('error', format(a)), dir: x => write('log', show(x)), dirxml: (...a) => write('log', format(a)),
    table: x => write('log', table(x)),
    group: (...a) => { if (a.length) write('log', format(a)); indent += '  '; }, groupCollapsed: (...a) => G.console.group(...a), groupEnd: () => { indent = indent.slice(2); },
    count: (k = 'default') => write('log', `${k}: ${counts[k] = (counts[k] || 0) + 1}`), countReset: (k = 'default') => { counts[k] = 0; },
    time: (k = 'default') => { timers[k] = now(); }, timeLog: (k = 'default') => write('log', `${k}: ${(now() - timers[k]).toFixed(2)} ms`), timeEnd: (k = 'default') => { write('log', `${k}: ${(now() - timers[k]).toFixed(2)} ms`); delete timers[k]; },
    assert: (ok, ...a) => { if (!ok) write('error', `Assertion failed${a.length ? `: ${format(a)}` : ''}`); }, trace: (...a) => write('log', `Trace: ${format(a)}`), clear: () => {},
  };

  let nextId = 1;
  const asFn = f => (typeof f === 'function' ? f : () => (0, G.eval)(String(f)));
  G.setTimeout = function setTimeout(f, ms, ...a) { const id = nextId++; active.set(id, { real: setT(() => { active.delete(id); asFn(f).apply(G, a); }, ms), clear: clearT }); return id; };
  G.setInterval = function setInterval(f, ms, ...a) { const id = nextId++; active.set(id, { real: setI(() => asFn(f).apply(G, a), ms), clear: clearI }); return id; };
  G.clearTimeout = function clearTimeout(id) { const x = active.get(id); if (x) { const { clear, real } = x; clear(real); active.delete(id); } };
  G.clearInterval = function clearInterval(id) { G.clearTimeout(id); };

  // Dialoglar: workerda haqiqiy oyna ochib bo'lmaydi, javoblar oldindan berilgan satrlardan olinadi
  H.fakeDialogs = inputs => {
    H.inputs = [...inputs];
    G.alert = x => { write('log', `[alert] ${x === undefined ? 'undefined' : String(x)}`); };
    G.prompt = (q = '', d) => { const a = H.inputs.length ? H.inputs.shift() : d ?? null; write('log', `[prompt] ${q} ${a === null ? '(Bekor qilish)' : a}`); return a; };
    G.confirm = (q = '') => { const a = /^(ha|ok|true)$/i.test(H.inputs.shift() ?? ''); write('log', `[confirm] ${q} ${a ? '(OK)' : '(Bekor qilish)'}`); return a; };
  };
  H.show = show;
  H.describe = e => (e instanceof G.Error || tagOf(e) === 'Error' ? { name: e.name, msg: e.message } : { name: 'Uncaught', msg: show(e) });
  // Taymeri yo'q kutishlar (IndexedDB): funksiya chaqirilguncha dastur tugamagan hisoblanadi
  H.hold = () => { const id = nextId++; active.set(id, { real: 0, clear: () => {} }); return () => active.delete(id); };
  // Barcha taymerlar tugaganda chaqiradi. Fayl va javob tanasini o'qish taymersiz ketadi, bunday kodda sal uzoqroq kutiladi
  H.idle = (done, code = '') => {
    const io = /\b(fetch|Blob|File|Response|Request|\w*Stream|FormData|indexedDB|XMLHttpRequest)\b/.test(code);
    let calm = 0;
    const look = () => { calm = active.size ? 0 : calm + 1; if (calm > (io ? 12 : 2)) done(); else setT(look, active.size ? 8 : io ? 4 : 0); };
    setT(look, 0);
  };

  const same = (a, b) => {
    if (Object.is(a, b)) return true;
    if (typeof a !== 'object' || typeof b !== 'object' || !a || !b) return false;
    if (tagOf(a) !== tagOf(b)) return false;
    if (tagOf(a) === 'Date') return a.getTime() === b.getTime();
    if (tagOf(a) === 'Map' || tagOf(a) === 'Set') return same([...a], [...b]);
    const x = Object.keys(a), y = Object.keys(b);
    return x.length === y.length && x.every(k => Object.hasOwn(b, k) && same(a[k], b[k]));
  };
  class Fail extends Error {}
  const tools = {
    tekshir: (ok, message) => { if (!ok) throw new Fail(message); },
    // Kutilgan va chiqqan qiymatni solishtiradi (obyekt va massiv ichigacha)
    teng: (got, want, what) => { if (!same(got, want)) throw new Fail(`${what}: ${show(want)} kutilgan edi, ${show(got)} chiqdi`); },
    // Funksiya ichidagi console.log satrlarini massiv qilib qaytaradi
    ushla: async f => { const old = H.capture; const got = H.capture = []; try { await f(); } finally { H.capture = old; } return got; },
  };
  H.check = async (fn, code) => {
    const text = H.lines.join('\n');
    H.capture = [];
    try { await fn(tools.tekshir, tools.teng, tools.ushla, text, code); return { passed: true }; } catch (e) {
      if (e instanceof Fail) return { passed: false, message: e.message };
      const d = H.describe(e);
      return { passed: false, message: `Tekshirish paytida xato chiqdi — ${d.name}: ${d.msg}` };
    } finally { H.capture = null; }
  };
  H.wrapChecks = src => `globalThis.__lodexChecks = async (tekshir, teng, ushla, chiqish, kod) => {\n${src}\n};`;
  Object.defineProperty(G, '__lodex', { value: H, configurable: true });
})(globalThis);
