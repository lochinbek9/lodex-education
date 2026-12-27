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
