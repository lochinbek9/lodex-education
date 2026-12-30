// Satrma-satr farq (Myers algoritmi) va uch tomonlama birlashtirish. Chiqish ko'rinishi haqiqiy Git'niki.
export const lines = s => (s === '' ? [] : s.match(/[^\n]*\n|[^\n]+$/g));

// Natija: [{ a0, a1, b0, b1 }] — a dagi [a0, a1) satrlar b dagi [b0, b1) ga almashgan
export function changes(a, b) {
  let s = 0, e = 0;
  while (s < a.length && s < b.length && a[s] === b[s]) s++;
  while (e < a.length - s && e < b.length - s && a[a.length - 1 - e] === b[b.length - 1 - e]) e++;
  const A = a.slice(s, a.length - e), B = b.slice(s, b.length - e), n = A.length, m = B.length, del = new Array(a.length).fill(false), ins = new Array(b.length).fill(false);
  const trace = [];
  let v = new Map([[1, 0]]);
  outer: for (let d = 0; d <= n + m; d++) {
    trace.push(new Map(v));
    for (let k = -d; k <= d; k += 2) {
      let x = k === -d || (k !== d && v.get(k - 1) < v.get(k + 1)) ? v.get(k + 1) : v.get(k - 1) + 1;
      while (x < n && x - k < m && A[x] === B[x - k]) x++;
      v.set(k, x);
      if (x >= n && x - k >= m) {
        let i = n, j = m;
        for (let D = d; D > 0; D--) {
          const p = trace[D], K = i - j, up = K === -D || (K !== D && p.get(K - 1) < p.get(K + 1)), pk = up ? K + 1 : K - 1, px = p.get(pk), py = px - pk;
          while (i > px && j > py && !(up ? i === px && j === py + 1 : i === px + 1 && j === py)) { i--; j--; }
          if (up) ins[s + --j] = true; else del[s + --i] = true;
        }
        break outer;
      }
    }
  }
  slide(a, del, b, ins); slide(b, ins, a, del);
  const out = [];
  for (let i = 0, j = 0; i < a.length || j < b.length;) {
    if (!del[i] && !ins[j]) { i++; j++; continue; }
    const h = { a0: i, b0: j };
    while (del[i]) i++;
    while (ins[j]) j++;
    out.push({ ...h, a1: i, b1: j });
  }
  return out;
}

// O'zgargan bo'lakni o'qishga qulay joyga surish: Git'ning xdl_change_compact va indent heuristic qoidalari
function slide(x, mark, y, other) {
  const n = x.length, first = m => { const g = { s: 0, e: 0 }; while (m[g.e]) g.e++; return g; };
  const next = (g, m, len) => { if (g.e === len) return false; g.s = g.e + 1; g.e = g.s; while (m[g.e]) g.e++; return true; };
  const prev = (g, m) => { if (g.s === 0) return false; g.e = g.s - 1; g.s = g.e; while (m[g.s - 1]) g.s--; return true; };
  const down = g => { if (!(g.e < n && x[g.s] === x[g.e])) return false; mark[g.s++] = false; mark[g.e++] = true; while (mark[g.e]) g.e++; return true; };
  const up = g => { if (!(g.s > 0 && x[g.s - 1] === x[g.e - 1])) return false; mark[--g.s] = true; mark[--g.e] = false; while (mark[g.s - 1]) g.s--; return true; };
  const g = first(mark), o = first(other);
  do {
    if (g.e === g.s) continue;
    let size, early, match;
    do {
      size = g.e - g.s; match = -1;
      while (up(g)) prev(o, other);
      early = g.e;
      if (o.e > o.s) match = g.e;
      while (down(g)) { next(o, other, y.length); if (o.e > o.s) match = g.e; }
    } while (size !== g.e - g.s);
    if (g.e === early) continue;
    if (match !== -1) { while (o.e === o.s) { up(g); prev(o, other); } continue; }
    let best = -1, score;
    for (let at = Math.max(early, g.e - size - 1); at <= g.e; at++) {
      const sc = { indent: 0, penalty: 0 };
      measure(x, at, sc); measure(x, at - size, sc);
      if (best === -1 || 60 * Math.sign(sc.indent - score.indent) + sc.penalty - score.penalty <= 0) { best = at; score = sc; }
    }
    while (g.e > best) { up(g); prev(o, other); }
  } while (next(g, mark, n) && next(o, other, y.length));
}
const indentOf = l => (/^\s*$/.test(l) ? -1 : [...l.match(/^\s*/)[0]].reduce((k, c) => (c === '\t' ? k + 8 - (k % 8) : k + 1), 0));
function measure(x, at, sc) {
  const eof = at >= x.length, own = eof ? -1 : indentOf(x[at]);
  let before = 0, pre = -1, after = 0, post = -1;
  for (let i = at - 1; i >= 0; i--) { pre = indentOf(x[i]); if (pre !== -1) break; before++; }
  for (let i = at + 1; i < x.length; i++) { post = indentOf(x[i]); if (post !== -1) break; after++; }
  if (pre === -1 && before === 0) sc.penalty += 1;
  if (eof) sc.penalty += 21;
  const postBlank = own === -1 ? 1 + after : 0, blanks = before + postBlank, ind = own !== -1 ? own : post;
  sc.penalty += -30 * blanks + 6 * postBlank;
  sc.indent += ind;
  if (ind === -1 || pre === -1 || ind === pre) return;
  if (ind > pre) sc.penalty += blanks ? 10 : -4;
  else if (post !== -1 && post > ind) sc.penalty += blanks ? 17 : 24;
  else sc.penalty += blanks ? 17 : 23;
}

const NONL = '\\ No newline at end of file\n';
const put = (mark, l) => mark + (l.endsWith('\n') ? l : `${l}\n${NONL}`);
export function hunks(oldText, newText, ctx = 3) {
  const a = lines(oldText), b = lines(newText), groups = [];
  for (const c of changes(a, b)) { const g = groups.at(-1); if (g && c.a0 - g.at(-1).a1 <= ctx * 2) g.push(c); else groups.push([c]); }
  return groups.map(g => {
    const a0 = Math.max(0, g[0].a0 - ctx), b0 = Math.max(0, g[0].b0 - ctx), a1 = Math.min(a.length, g.at(-1).a1 + ctx), b1 = Math.min(b.length, g.at(-1).b1 + ctx);
    let body = '', i = a0;
    for (const c of g) {
      for (; i < c.a0; i++) body += put(' ', a[i]);
      for (; i < c.a1; i++) body += put('-', a[i]);
      for (let j = c.b0; j < c.b1; j++) body += put('+', b[j]);
    }
    for (; i < a1; i++) body += put(' ', a[i]);
    const range = (s, n) => (n === 1 ? `${s + 1}` : `${n ? s + 1 : s},${n}`);
    let fn = '';
    for (let k = a0 - 1; k >= 0; k--) if (/^[A-Za-z_$]/.test(a[k])) { fn = ` ${a[k].trimEnd().slice(0, 80)}`; break; }
    return `@@ -${range(a0, a1 - a0)} +${range(b0, b1 - b0)} @@${fn}\n${body}`;
  }).join('');
}
export const count = (oldText, newText) => changes(lines(oldText), lines(newText)).reduce((s, c) => ({ add: s.add + c.b1 - c.b0, del: s.del + c.a1 - c.a0 }), { add: 0, del: 0 });

// Uch tomonlama birlashtirish: { text, conflict }
export function merge3(base, ours, theirs, names) {
  const o = lines(base), a = lines(ours), b = lines(theirs), ca = changes(o, a), cb = changes(o, b);
  let out = '', i = 0, x = 0, y = 0, da = 0, db = 0, conflict = false;
  const nl = s => (s && !s.endsWith('\n') ? `${s}\n` : s);
  while (x < ca.length || y < cb.length) {
    let start = Math.min(ca[x]?.a0 ?? Infinity, cb[y]?.a0 ?? Infinity), end = start;
    const X = x, Y = y;
    for (let grew = true; grew;) {
      grew = false;
      if (x < ca.length && ca[x].a0 <= end) { end = Math.max(end, ca[x++].a1); grew = true; }
      if (y < cb.length && cb[y].a0 <= end) { end = Math.max(end, cb[y++].a1); grew = true; }
    }
    out += o.slice(i, start).join('');
    const side = (all, list, from, to, shift) => { let d = shift; const s0 = start + d; for (let k = from; k < to; k++) d += (list[k].b1 - list[k].b0) - (list[k].a1 - list[k].a0); return [all.slice(s0, end + d), d]; };
    const [ta, na] = side(a, ca, X, x, da), [tb, nb] = side(b, cb, Y, y, db);
    da = na; db = nb;
    if (x === X) out += tb.join('');
    else if (y === Y || ta.join('') === tb.join('')) out += ta.join('');
    else {
      conflict = true;
      let p = 0, q = 0;                                  // ikkala tomonda bir xil bosh va oxir konfliktga kirmaydi
      while (p < ta.length && p < tb.length && ta[p] === tb[p]) p++;
      while (q < ta.length - p && q < tb.length - p && ta.at(-1 - q) === tb.at(-1 - q)) q++;
      out += `${ta.slice(0, p).join('')}<<<<<<< ${names[0]}\n${nl(ta.slice(p, ta.length - q).join(''))}=======\n${nl(tb.slice(p, tb.length - q).join(''))}>>>>>>> ${names[1]}\n${ta.slice(ta.length - q).join('')}`;
    }
    i = end;
  }
  return { text: out + o.slice(i).join(''), conflict };
}
