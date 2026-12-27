// Interaktiv mashqlarning hisob-kitobi. Sahifadan alohida: scripts/check-kids.mjs ham shu funksiyalarni ishlatadi.
export const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];   // yuqori, o'ng, past, chap

export function shuffled(list, seed = 7) {
  const a = [...list];
  let s = seed * 131 + a.length;
  for (let i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor((s / 233280) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* Robot: F — oldinga, L — chapga, R — o'ngga burilish */
export function findCell(map, ch) {
  for (let y = 0; y < map.length; y++) { const x = map[y].indexOf(ch); if (x >= 0) return [x, y]; }
  return null;
}
export function robotStep(map, { x, y, d }, cmd) {
  if (cmd === 'L') return { x, y, d: (d + 3) % 4 };
  if (cmd === 'R') return { x, y, d: (d + 1) % 4 };
  const nx = x + DIRS[d][0], ny = y + DIRS[d][1];
  const cell = map[ny]?.[nx];
  return !cell || cell === '#' ? { x, y, d, crash: true } : { x: nx, y: ny, d };
}
export function robotRun(level, program) {
  const [x, y] = findCell(level.map, 'S');
  const path = [{ x, y, d: level.dir }];
  for (const c of program) { const s = robotStep(level.map, path[path.length - 1], c); path.push(s); if (s.crash) return { path, end: 'crash' }; }
  const last = path[path.length - 1];
  return { path, end: level.map[last.y][last.x] === 'G' ? 'goal' : 'short' };
}

/* Chizma: nuqtalar (0..1 oralig'idagi chiziqlar) -> 12x12 katak */
export const N = 12;
export function drawingToGrid(strokes) {
  const pts = strokes.flat();
  const g = new Array(N * N).fill(0);
  if (!pts.length) return g;
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys);
  const size = Math.max(Math.max(...xs) - x0, Math.max(...ys) - y0, 0.02);
  const ox = (size - (Math.max(...xs) - x0)) / 2, oy = (size - (Math.max(...ys) - y0)) / 2;
  const put = (px, py) => {
    const cx = ((px - x0 + ox) / size) * (N - 3) + 1, cy = ((py - y0 + oy) / size) * (N - 3) + 1;
    for (let j = Math.floor(cy) - 1; j <= cy + 2; j++) for (let i = Math.floor(cx) - 1; i <= cx + 2; i++) {
      if (i < 0 || j < 0 || i >= N || j >= N) continue;
      const w = Math.max(0, 1 - Math.hypot(i - cx, j - cy) / 1.6);
      g[j * N + i] = Math.max(g[j * N + i], w);
    }
  };
  for (const s of strokes) for (let k = 0; k < s.length; k++) {
    const [ax, ay] = s[Math.max(0, k - 1)], [bx, by] = s[k];
    const n = Math.max(1, Math.ceil((Math.hypot(bx - ax, by - ay) / size) * N * 2));
    for (let t = 1; t <= n; t++) put(ax + ((bx - ax) * t) / n, ay + ((by - ay) * t) / n);
  }
  return g;
}
const cosine = (a, b) => {
  let s = 0, x = 0, y = 0;
  for (let i = 0; i < a.length; i++) { s += a[i] * b[i]; x += a[i] ** 2; y += b[i] ** 2; }
  return x && y ? s / Math.sqrt(x * y) : 0;
};
// Eng o'xshash 3 misol ovoz beradi; o'xshashlik kattaroq bo'lsa ovozi ham og'irroq
export function classifyDrawing(examples, grid, classes) {
  const near = examples.map(e => ({ y: e.y, s: cosine(e.grid, grid) })).sort((a, b) => b.s - a.s).slice(0, 3);
  const votes = new Array(classes).fill(0);
  near.forEach(n => { votes[n.y] += n.s ** 4 + 1e-6; });
  const sum = votes.reduce((a, b) => a + b, 0);
  return votes.map(v => v / sum);
}

/* Ma'lumot to'plami: eng yaqin misolning yorlig'i javob bo'ladi */
export function nearestLabel(train, x) {
  let best = null, bd = Infinity;
  for (const t of train) { const d = t.x.reduce((s, v, i) => s + (v - x[i]) ** 2, 0); if (d < bd - 1e-9) { bd = d; best = t; } }
  return best;
}

/* Keyingi so'z: matnlarda shu so'zdan keyin nima kelganini sanash */
export const words = s => s.toLowerCase().replace(/[.!?,]/g, '').split(/\s+/).filter(Boolean);
export function nextWords(corpus, word) {
  const count = {};
  for (const line of corpus) { const w = [...words(line), '.']; w.forEach((x, i) => { if (x === word && w[i + 1]) count[w[i + 1]] = (count[w[i + 1]] || 0) + 1; }); }
  const total = Object.values(count).reduce((a, b) => a + b, 0);
  return Object.entries(count).map(([w, n]) => ({ w, n, p: n / total })).sort((a, b) => b.n - a.n || a.w.localeCompare(b.w));
}

/* Mezon: har bir nomzodning balli = vazn × qiymat yig'indisi */
export function rankBy(items, weights) {
  return items.map((it, i) => ({ ...it, i, score: it.v.reduce((s, x, k) => s + x * weights[k], 0) })).sort((a, b) => b.score - a.score || a.i - b.i);
}

/* Profil: qaysi ma'lumotlar ochiq bo'lsa, qaysi xulosalar chiqadi */
export const inferences = (round, on) => round.infer.filter(x => x.need.every(k => on.includes(k)));

/* Tavsiya lentasi: ko'p bosilgan mavzu ko'proq ko'rsatiladi */
export function feedPick(weights, n, rnd) {
  const w = [...weights], out = [];
  while (out.length < n) {
    let r = rnd() * w.reduce((a, b) => a + b, 0), i = 0;
    while (i < w.length - 1 && r >= w[i]) { r -= w[i]; i++; }
    out.push(i);
  }
  return out;
}

/* Bitta neyron: ball = w1*x1 + w2*x2 + siljish; ball musbat bo'lsa, ikkinchi sinf */
export const neuronScore = (w, x) => w[0] * x[0] + w[1] * x[1] + w[2];
export const neuronGood = (w, points) => points.filter(p => (neuronScore(w, p.x) > 0 ? 1 : 0) === p.y).length;
// Perseptron qadami: birinchi xato misolga qarab vaznlar ozgina suriladi
export function neuronStep(w, points) {
  const bad = points.filter(p => (neuronScore(w, p.x) > 0 ? 1 : 0) !== p.y);
  if (!bad.length) return { w, p: null };
  const p = bad.reduce((a, b) => (Math.abs(neuronScore(w, b.x)) > Math.abs(neuronScore(w, a.x)) ? b : a));
  const s = p.y ? 1 : -1;
  return { w: [w[0] + s * p.x[0] * 0.1, w[1] + s * p.x[1] * 0.1, w[2] + s * 0.5].map(v => Math.round(v * 100) / 100), p };
}

/* Chegara: p >= chegara bo'lsa, tizim "ha" deydi */
export function confusion(items, th) {
  const r = { tp: 0, fp: 0, fn: 0, tn: 0 };
  items.forEach(i => { r[i.p >= th ? (i.y ? 'tp' : 'fp') : (i.y ? 'fn' : 'tn')]++; });
  return r;
}
export const thresholdCost = (items, th, c) => { const r = confusion(items, th); return r.fn * c.fn + r.fp * c.fp; };
export const bestCost = (items, c) => Math.min(...Array.from({ length: 21 }, (_, i) => thresholdCost(items, i * 5, c)));

/* k-means: 1) har nuqta eng yaqin markazga, 2) markaz guruh o'rtasiga */
export const assign = (pts, cs) => pts.map(p => { let b = 0, d = Infinity; cs.forEach((c, i) => { const v = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2; if (v < d) { d = v; b = i; } }); return b; });
export const moveCenters = (pts, g, cs) => cs.map((c, i) => { const m = pts.filter((_, k) => g[k] === i); return m.length ? [0, 1].map(a => m.reduce((s, p) => s + p[a], 0) / m.length) : c; });

/* Rag'bat asosida o'rganish (Q-jadval). Harakat: 0 yuqori, 1 o'ng, 2 past, 3 chap */
export const newQ = map => map.map(r => [...r].map(() => [0, 0, 0, 0]));
export function envStep(map, rw, x, y, a) {
  const nx = x + DIRS[a][0], ny = y + DIRS[a][1], c = map[ny]?.[nx];
  if (!c || c === '#') return { x, y, r: rw.step - 1, end: false };
  return { x: nx, y: ny, r: rw.step + (c === 'G' ? rw.goal : c === 'C' ? rw.coin || 0 : c === 'X' ? rw.trap || 0 : 0), end: c === 'G' || c === 'X' };
}
const bestA = q => q.indexOf(Math.max(...q));
export function trainQ(map, rw, q, episodes, rnd) {
  const Q = q.map(r => r.map(c => [...c]));
  const [sx, sy] = findCell(map, 'S');
  for (let e = 0; e < episodes; e++) {
    let x = sx, y = sy;
    for (let t = 0; t < 40; t++) {
      const a = rnd() < 0.4 ? Math.floor(rnd() * 4) : bestA(Q[y][x]);
      const n = envStep(map, rw, x, y, a);
      Q[y][x][a] += 0.5 * (n.r + (n.end ? 0 : 0.9 * Math.max(...Q[n.y][n.x])) - Q[y][x][a]);
      x = n.x; y = n.y;
      if (n.end) break;
    }
  }
  return Q;
}
export function greedyPath(map, rw, Q, max = 20) {
  let [x, y] = findCell(map, 'S');
  const path = [[x, y]];
  for (let t = 0; t < max; t++) {
    const n = envStep(map, rw, x, y, bestA(Q[y][x]));
    x = n.x; y = n.y; path.push([x, y]);
    if (n.end) return { path, end: map[y][x] === 'G' ? 'goal' : 'trap' };
  }
  return { path, end: 'loop' };
}
export function seeded(seed) { let s = seed % 233280; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }

/* Shovqinli rasm: k = 0 to'liq shovqin, k = 1 toza rasm */
export function noisy(rows, k, seed = 11) {
  const rnd = seeded(seed);
  return rows.map(r => [...r].map(c => { const n = rnd(); return k * (Number(c) / 9) + (1 - k) * n; }));
}

/* Gradient tushish: ikki chuqurli yo'qotish egri chizig'i, chuqurrog'i w ≈ 8 da */
export const loss = w => 0.02 * (w - 2) ** 2 * (w - 8) ** 2 + 0.15 * (10 - w);
export const lossSlope = w => 0.04 * (w - 2) * (w - 8) * (2 * w - 10) - 0.15;
export function descend(start, lr, steps) {
  const path = [start];
  for (let i = 0; i < steps; i++) {
    const w = path[path.length - 1], n = w - lr * lossSlope(w);
    path.push(n);
    if (n < -1 || n > 11) return { path, end: 'out' };
  }
  const w = path[path.length - 1];
  const flat = Math.abs(lossSlope(w)) < 0.05;
  return { path, end: !flat ? 'slow' : w > 5 ? 'global' : 'local' };
}
export const descentOk = (r, goal) => r.end === 'global' || (goal === 'min' && r.end === 'local');

/* Ko'phad bilan moslash (eng kichik kvadratlar), x 0..10 */
const basis = (x, d) => Array.from({ length: d + 1 }, (_, k) => ((x - 5) / 5) ** k);
export function polyFit(pts, d) {
  const n = d + 1, A = Array.from({ length: n }, () => Array(n + 1).fill(0));
  pts.forEach(([x, y]) => { const b = basis(x, d); for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) A[i][j] += b[i] * b[j]; A[i][n] += b[i] * y; } });
  for (let i = 0; i < n; i++) A[i][i] += 1e-9;
  for (let i = 0; i < n; i++) {
    let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
    [A[i], A[p]] = [A[p], A[i]];
    for (let r = 0; r < n; r++) if (r !== i) { const f = A[r][i] / A[i][i]; for (let c = i; c <= n; c++) A[r][c] -= f * A[i][c]; }
  }
  return A.map((r, i) => r[n] / r[i]);
}
export const polyAt = (c, x) => basis(x, c.length - 1).reduce((s, b, i) => s + b * c[i], 0);
export const polyErr = (c, pts) => Math.sqrt(pts.reduce((s, [x, y]) => s + (polyAt(c, x) - y) ** 2, 0) / pts.length);
export const bestDegree = (train, test, max) => Array.from({ length: max }, (_, i) => i + 1).reduce((b, d) => (polyErr(polyFit(train, d), test) < polyErr(polyFit(train, b), test) ? d : b), 1);

/* Tokenlarga bo'lish (BPE): eng ko'p uchragan qo'shni juftlik birlashtiriladi */
export const bpeStart = text => text.split(' ').map(w => [...w]);
export function bpePairs(words) {
  const m = new Map();
  words.forEach(w => { for (let i = 0; i < w.length - 1; i++) { const k = `${w[i]}|${w[i + 1]}`; m.set(k, (m.get(k) || 0) + 1); } });
  return [...m].map(([k, n]) => ({ a: k.split('|')[0], b: k.split('|')[1], n })).sort((p, q) => q.n - p.n);
}
export const bpeMerge = (words, { a, b }) => words.map(w => { const o = []; for (let i = 0; i < w.length; i++) { if (w[i] === a && w[i + 1] === b) { o.push(a + b); i++; } else o.push(w[i]); } return o; });

/* Harorat: ballar ehtimolga aylanadi */
export function softmax(scores, t) { const m = Math.max(...scores), e = scores.map(s => Math.exp((s - m) / t)), z = e.reduce((a, b) => a + b, 0); return e.map(v => v / z); }
export const tempOk = (scores, t, g) => { const p = softmax(scores, t); return Math.max(...p) >= (g.topMin || 0) && Math.max(...p) <= (g.topMax || 1) && Math.min(...p) >= (g.lowMin || 0); };

/* Ikki guruh va ikki chegara: adolatning turli o'lchovlari */
export function groupStats(items, th) {
  const c = confusion(items, th), pos = c.tp + c.fn;
  return { ...c, picked: c.tp + c.fp, pos, rate: (c.tp + c.fp) / items.length, tpr: pos ? c.tp / pos : 0 };
}
export function fairOk(groups, ths, goal) {
  const s = groups.map((g, i) => groupStats(g.items, ths[i]));
  if (goal === 'acc') { const f = (a, b) => [a, b].reduce((n, t, i) => { const c = confusion(groups[i].items, t); return n + c.fp + c.fn; }, 0); let best = Infinity; for (let a = 0; a <= 100; a += 5) for (let b = 0; b <= 100; b += 5) best = Math.min(best, f(a, b)); return f(...ths) === best; }
  if (goal === 'rate') return s[0].picked === s[1].picked && s[0].rate >= 0.3 && s[0].rate <= 0.7;
  return Math.abs(s[0].tpr - s[1].tpr) < 0.001 && s[0].tpr >= 0.6 && s.every(x => x.rate <= 0.7);
}

/* k-anonimlik: tanlangan umumlashtirishda eng kichik guruh necha kishi */
export function kAnon(cols, rows, lv) {
  const keys = rows.map(r => cols.map((c, i) => (c.levels[lv[i]].map ? c.levels[lv[i]].map[r[i]] ?? r[i] : c.levels[lv[i]].hide ? '✱' : r[i])));
  const n = {}; keys.forEach(k => { n[k.join('|')] = (n[k.join('|')] || 0) + 1; });
  const size = keys.map(k => n[k.join('|')]);
  return { keys, size, k: Math.min(...size), loss: cols.reduce((s, c, i) => s + c.levels[lv[i]].loss, 0) };
}
