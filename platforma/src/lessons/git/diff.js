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

// Uch tomonlama birlashtirish: { text, conflict }. Konflikt chegaralari Git'niki (xdl_refine_conflicts, xdl_simplify_non_conflicts)
export function merge3(base, ours, theirs, names) {
  const o = lines(base), a = lines(ours), b = lines(theirs), ca = changes(o, a), cb = changes(o, b), segs = [];
  let i = 0, x = 0, y = 0, da = 0, db = 0;
  const nl = s => (s && !s.endsWith('\n') ? `${s}\n` : s);
  const same = l => { if (!l.length) return; if (segs.at(-1)?.k === 'same') segs.at(-1).l.push(...l); else segs.push({ k: 'same', l: [...l] }); };
  while (x < ca.length || y < cb.length) {
    const start = Math.min(ca[x]?.a0 ?? Infinity, cb[y]?.a0 ?? Infinity), X = x, Y = y;
    let end = start;
    for (let grew = true; grew;) {
      grew = false;
      if (x < ca.length && ca[x].a0 <= end) { end = Math.max(end, ca[x++].a1); grew = true; }
      if (y < cb.length && cb[y].a0 <= end) { end = Math.max(end, cb[y++].a1); grew = true; }
    }
    same(o.slice(i, start));
    const side = (all, list, from, to, shift) => { let d = shift; const s0 = start + d; for (let k = from; k < to; k++) d += (list[k].b1 - list[k].b0) - (list[k].a1 - list[k].a0); return [all.slice(s0, end + d), d]; };
    const [ta, na] = side(a, ca, X, x, da), [tb, nb] = side(b, cb, Y, y, db);
    da = na; db = nb; i = end;
    if (x === X) segs.push({ k: 'one', l: tb });
    else if (y === Y || ta.join('') === tb.join('')) segs.push({ k: 'one', l: ta });
    else if (!ta.length || !tb.length) segs.push({ k: 'both', a: ta, b: tb });
    else { let p = 0; for (const c of changes(ta, tb)) { same(ta.slice(p, c.a0)); segs.push({ k: 'both', a: ta.slice(c.a0, c.a1), b: tb.slice(c.b0, c.b1) }); p = c.a1; } same(ta.slice(p)); }
  }
  same(o.slice(i));
  for (let k = 0; k + 2 < segs.length;) {                 // orasida 3 satrdan kam bo'lgan konfliktlar qo'shiladi
    const [p, m, n] = segs.slice(k, k + 3);
    if (p.k === 'both' && m.k === 'same' && n.k === 'both' && m.l.length <= 3) segs.splice(k, 3, { k: 'both', a: [...p.a, ...m.l, ...n.a], b: [...p.b, ...m.l, ...n.b] }); else k++;
  }
  return { text: segs.map(s => (s.k === 'both' ? `<<<<<<< ${names[0]}\n${nl(s.a.join(''))}=======\n${nl(s.b.join(''))}>>>>>>> ${names[1]}\n` : s.l.join(''))).join(''), conflict: segs.some(s => s.k === 'both') };
}

// Ikki ota-ona bilan birdan solishtirish (diff --cc): faqat ikkala tomondan ham farq qiladigan bo'laklar
export function combined(parents, result) {
  const res = lines(result), P = parents.map(lines), n = res.length, flag = new Array(n + 1).fill(0), lost = Array.from({ length: n + 1 }, () => []), at = P.map(() => new Array(n + 2).fill(0));
  P.forEach((p, k) => {
    const bit = 1 << k, own = Array.from({ length: n + 1 }, () => []);
    for (const c of changes(p, res)) { for (let j = c.b0; j < c.b1; j++) flag[j] |= bit; own[c.b0].push(...p.slice(c.a0, c.a1)); }
    let pos = 0;
    for (let j = 0; j <= n; j++) {
      at[k][j] = pos; pos += own[j].length; if (j < n && !(flag[j] & bit)) pos++;
      const l = lost[j]; let q = 0, wait = [];                       // bir xil o'chgan satrlar bitta "--" bo'ladi
      for (const t of own[j]) { const hit = l.findIndex((z, w) => w >= q && z.t === t && !(z.m & bit)); if (hit < 0) wait.push({ t, m: bit }); else { l.splice(hit, 0, ...wait); l[hit + wait.length].m |= bit; q = hit + wait.length + 1; wait = []; } }
      l.push(...wait);
    }
    at[k][n + 1] = pos;
  });
  const all = (1 << P.length) - 1, ctx = 3, mark = Array.from({ length: n + 1 }, (_, j) => flag[j] > 0 || lost[j].length > 0), bare = new Set();
  const tail = (from, j) => (from + 1 <= j && !flag[j - 1] ? j - 1 : j), next = (j, v) => { while (j <= n && mark[j] !== v) j++; return j; };
  for (let j = next(0, true); j <= n; j = next(j, true)) {      // faqat bitta tomondan farq qilgan bo'lak ko'rsatilmaydi
    const begin = j;
    for (j++; j <= n; j++) if (!mark[j]) { let la = Math.min(tail(begin, j) + ctx, n + 1); while (la && j <= --la && !mark[la]); if (la < j || !mark[la]) break; j = la; }
    const kinds = new Set();
    for (let k = begin; k < j; k++) for (const m of [flag[k] ?? 0, ...lost[k].map(l => l.m)]) if (m) kinds.add(m);
    if (kinds.size === 1 && !kinds.has(all)) mark.fill(false, begin, j);
  }
  for (let i = next(0, true); i <= n;) {                        // atrofidagi satrlar
    for (let j = Math.max(0, i - ctx); j < i; j++) if (!mark[j]) { bare.add(j); mark[j] = true; }
    for (;;) {
      let j = next(i, false);
      if (j > n) { i = n + 1; break; }
      const k = next(j, true); j = tail(i, j);
      if (k < j + ctx) { mark.fill(true, j, k); i = k; continue; }
      mark.fill(true, j, Math.min(j + ctx, n + 1)); i = k; break;
    }
  }
  let out = '', title = null;
  for (let j = 0; j <= n;) {
    if (!mark[j]) { if (/^[A-Za-z_$]/.test(res[j] ?? '')) title = res[j]; j++; continue; }
    const end = next(j, false), bars = '@'.repeat(P.length + 1), name = title?.replace(/\n$/, '').slice(0, 40).trimEnd().slice(0, -1);
    out += `${bars} ${at.map(l => `-${l[j] + 1},${l[end] - l[j]}`).join(' ')} +${j + 1},${end - j - (end > n ? 1 : 0)} ${bars}${name ? ` ${name}` : ''}\n`; title = null;
    const line = (sign, t) => { out += `${sign}${t.endsWith('\n') ? t : `${t}\n`}`; };
    for (; j < end; j++) {
      if (!bare.has(j)) for (const l of lost[j]) line(P.map((_, z) => (l.m & (1 << z) ? '-' : ' ')).join(''), l.t);
      if (j < n) line(P.map((_, z) => (flag[j] & (1 << z) ? '+' : ' ')).join(''), res[j]);
    }
  }
  return out;
}
