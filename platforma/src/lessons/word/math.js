// Formula Word'dagi chiziqli yozuvda teriladi: (a+b)/c, x^2, x_1, √(...), ∑_(i=1)^n. Shu yerda tahlil qilinadi, ekranda MathML, faylda Word formulasi bo'ladi
export const WORDS = { '\\sqrt': '√', '\\sum': '∑', '\\times': '×', '\\cdot': '⋅', '\\div': '÷', '\\pm': '±', '\\le': '≤', '\\ge': '≥', '\\ne': '≠', '\\approx': '≈', '\\infty': '∞', '\\pi': 'π', '\\alpha': 'α', '\\beta': 'β', '\\Delta': 'Δ', '\\sigma': 'σ', '\\mu': 'μ' };
export const swap = s => s.replace(/\\[A-Za-z]+/g, w => WORDS[w] ?? w).replace(/\*/g, '⋅').replace(/[·∙•]/g, '⋅').replace(/[−–]/g, '-').replace(/Σ/g, '∑');

const OPEN = { '(': ')', '[': ']' };
// Daraxt: { t: 'row' | 'num' | 'var' | 'text' | 'op' | 'frac' | 'sqrt' | 'script' | 'sum' | 'group' }
export function parse(source) {
  const s = swap(source); let i = 0;
  const space = () => { while (s[i] === ' ') i++; };
  const bare = n => (n.t === 'group' && n.open === '(' ? n.body : n);   // kasr va darajadagi tashqi qavs ko'rinmaydi
  const primary = () => {
    space();
    const c = s[i];
    if (c === undefined || c === ')' || c === ']') return null;
    if (OPEN[c]) { i++; const body = row(OPEN[c]); const closed = s[i] === OPEN[c]; if (closed) i++; return { t: 'group', open: c, close: closed ? OPEN[c] : '', body }; }
    if (c === '"') { const e = s.indexOf('"', i + 1), v = s.slice(i + 1, e < 0 ? undefined : e); i = e < 0 ? s.length : e + 1; return { t: 'text', v }; }
    const num = s.slice(i).match(/^\d+([.,]\d+)?/); if (num) { i += num[0].length; return { t: 'num', v: num[0].replace('.', ',') }; }
    const word = s.slice(i).match(/^\p{L}[\p{L}'’ʻ]*/u); if (word) { i += word[0].length; return { t: 'var', v: word[0] }; }
    i++;
    if (c === '√') { const x = scripts(); return { t: 'sqrt', body: x ? bare(x) : { t: 'row', of: [] } }; }
    return c === '∑' ? { t: 'sum' } : { t: 'op', v: c };
  };
  function scripts() {
    let n = primary(); if (!n) return null;
    const out = {};
    for (space(); s[i] === '^' || s[i] === '_'; space()) { const k = s[i++] === '^' ? 'sup' : 'sub'; const x = primary(); out[k] = x ? bare(x) : { t: 'row', of: [] }; }
    if (n.t === 'sum') n = { ...n, ...out }; else if (out.sup || out.sub) n = { t: 'script', base: n, ...out };
    return n;
  }
  function row(end) {
    const of = [];
    for (space(); i < s.length && s[i] !== end; space()) {
      if (s[i] === '/') { i++; const a = of.pop(), b = scripts(); of.push({ t: 'frac', a: a ? bare(a) : { t: 'row', of: [] }, b: b ? bare(b) : { t: 'row', of: [] } }); continue; }
      const n = scripts();
      if (n) of.push(n); else if (i < s.length) of.push({ t: 'op', v: s[i++] });   // juftsiz qavs
    }
    return { t: 'row', of };
  }
  return row();
}
// «E=m⋅c^2#(1)»: # dan keyingi matn — formula raqami, o'ng chetga chiqadi
export const splitNumber = s => { const m = swap(s).match(/^(.*?)#\s*(.+)$/); return m ? { body: m[1], num: m[2].trim() } : { body: swap(s), num: null }; };
export const sameMath = (a, b) => { const x = splitNumber(a), y = splitNumber(b); return JSON.stringify([parse(x.body), x.num]) === JSON.stringify([parse(y.body), y.num]); };

const M = 'http://www.w3.org/1998/Math/MathML ';
const el = (tag, ...kids) => [M + tag, {}, ...kids];
const say = (tag, v, attrs = {}) => [M + tag, attrs, v];
// ProseMirror tushunadigan tuzilma: [teg, atributlar, ...bolalar]
function ml(n) {
  switch (n?.t) {
    case 'row': return el('mrow', ...n.of.map(ml));
    case 'num': return say('mn', n.v);
    case 'var': return say('mi', n.v, { mathvariant: 'italic', style: 'font-style:italic' });
    case 'text': return say('mtext', n.v);
    case 'op': return say('mo', n.v === '-' ? '−' : n.v);
    case 'group': return el('mrow', say('mo', n.open), ml(n.body), ...(n.close ? [say('mo', n.close)] : []));
    case 'frac': return el('mfrac', ml(n.a), ml(n.b));
    case 'sqrt': return el('msqrt', ml(n.body));
    case 'script': return n.sub && n.sup ? el('msubsup', ml(n.base), ml(n.sub), ml(n.sup)) : n.sub ? el('msub', ml(n.base), ml(n.sub)) : el('msup', ml(n.base), ml(n.sup));
    case 'sum': return n.sub && n.sup ? el('munderover', say('mo', '∑'), ml(n.sub), ml(n.sup)) : n.sub ? el('munder', say('mo', '∑'), ml(n.sub)) : n.sup ? el('mover', say('mo', '∑'), ml(n.sup)) : say('mo', '∑');
    default: return el('mrow');
  }
}
export const mathml = (s, block) => [`${M}math`, block ? { display: 'block' } : {}, ml(parse(s))];
export function mathDom([tag, attrs, ...kids]) {
  const [ns, name] = tag.split(' '), e = document.createElementNS(ns, name);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  kids.forEach(k => e.append(typeof k === 'string' ? k : mathDom(k)));
  return e;
}
