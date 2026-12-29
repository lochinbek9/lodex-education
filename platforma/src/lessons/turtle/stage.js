// Toshbaqa rasmini canvas'ga chizadi. Voqealar toshbaqa.py dan keladi: [tur, satr, ...].
// Maydon -200..200, y yuqoriga oshadi, burchak 0 — yuqoriga, soat strelkasi bo'yicha oshadi.
export const COLORS = {
  qora: '#1e293b', qizil: '#dc2626', yashil: '#16a34a', "ko'k": '#2563eb', sariq: '#facc15', "to'q sariq": '#f97316',
  pushti: '#ec4899', binafsha: '#7c3aed', jigarrang: '#92400e', kulrang: '#94a3b8', havorang: '#38bdf8', oq: '#ffffff',
};
const SIZE = 800;           // canvas nuqtalari, ekranda 400 px
const SPEED = { sekin: 90, orta: 260, tez: 1500 };   // birlik/soniya
const rad = d => (d * Math.PI) / 180;

// Bitta voqea necha millisoniya ko'rsatiladi
export function duration(e, speed) {
  const v = SPEED[speed];
  if (e[0] === 'l' || e[0] === 'm') return (Math.hypot(e[4] - e[2], e[5] - e[3]) / v) * 1000;
  if (e[0] === 't') return (Math.abs(e[3] - e[2]) / v) * 500;
  return speed === 'tez' ? 15 : 260;
}
const CAP = { sekin: 45000, orta: 14000, tez: 4000 };
// Uzun naqsh ham shu vaqtdan oshmasin: hamma voqea bir xil nisbatda tezlashadi
export const pacing = (list, speed) => Math.min(1, CAP[speed] / Math.max(1, list.reduce((s, e) => s + (e[0] === 'v' ? 0 : duration(e, speed)), 0)));

function line(ctx, e, k = 1) {
  ctx.beginPath();
  ctx.strokeStyle = COLORS[e[6]];
  ctx.lineWidth = e[7];
  ctx.moveTo(e[2], -e[3]);
  ctx.lineTo(e[2] + (e[4] - e[2]) * k, -(e[3] + (e[5] - e[3]) * k));
  ctx.stroke();
}
function circle(ctx, e, k = 1) {
  ctx.beginPath();
  ctx.strokeStyle = COLORS[e[5]];
  ctx.lineWidth = e[6];
  ctx.arc(e[2], -e[3], e[4], -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k);
  ctx.stroke();
}
function fill(ctx, list, i) {
  const e = list[i], s = e[3];
  ctx.beginPath();
  if (Array.isArray(s[0])) s.forEach(([x, y], n) => (n ? ctx.lineTo(x, -y) : ctx.moveTo(x, -y)));
  else ctx.arc(s[0], -s[1], s[2], 0, Math.PI * 2);
  ctx.fillStyle = COLORS[e[2]];
  ctx.fill();
  // Bo'yoq chiziqning yarmini yopib qo'yadi: shu shaklning chiziqlari ustidan qayta chiziladi
  for (let n = i - 1; n >= 0 && 'ltpcv'.includes(list[n][0]); n--) {
    if (list[n][0] === 'l') line(ctx, list[n]);
    if (list[n][0] === 'c') { circle(ctx, list[n]); break; }
  }
}

function turtle(ctx, x, y, dir, color, down) {
  ctx.save();
  ctx.translate(x, -y);
  ctx.rotate(rad(dir));
  if (!down) { ctx.globalAlpha = 0.55; ctx.scale(1.15, 1.15); }
  const oval = (cx, cy, rx, ry, c, a = 0) => { ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, a, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill(); };
  for (const s of [-1, 1]) { oval(s * 10, -7, 5, 3, '#65a30d', s * -0.6); oval(s * 10, 8, 5, 3, '#65a30d', s * 0.6); }
  oval(0, 14, 1.8, 3.5, '#65a30d');
  oval(0, -15, 5, 6, '#84cc16');
  oval(-2, -17, 1, 1, '#14532d'); oval(2, -17, 1, 1, '#14532d');
  oval(0, 0, 10.5, 12, '#15803d'); oval(0, 0, 8, 9.5, '#22c55e');
  oval(0, 0, 3.5, 3.5, COLORS[color] || '#15803d');   // qalam rangi
  ctx.restore();
}

// Birinchi n ta voqea to'liq, keyingisi k (0..1) ulushda chiziladi. bold — kichik namunada ingichka chiziq ko'rinishi uchun
export function paint(canvas, list, n = list.length, k = 0, { grid = true, sprite = true, bold = false } = {}) {
  if (canvas.width !== SIZE) { canvas.width = SIZE; canvas.height = SIZE; }
  if (bold) list = list.map(e => (e[0] === 'l' && e[7] < 8 ? [...e.slice(0, 7), 8] : e[0] === 'c' && e[6] < 8 ? [...e.slice(0, 6), 8] : e));
  const ctx = canvas.getContext('2d');
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, SIZE, SIZE);
  ctx.setTransform(SIZE / 400, 0, 0, SIZE / 400, SIZE / 2, SIZE / 2);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const upto = Math.min(list.length, n + (k > 0 ? 1 : 0));
  let from = 0;   // tozala() dan oldingi rasm chizilmaydi
  for (let i = upto - 1; i >= 0; i--) if (list[i][0] === 'x') { from = i; break; }
  for (let i = upto - 1; i >= from; i--) if (list[i][0] === 'b') { ctx.fillStyle = COLORS[list[i][2]]; ctx.fillRect(-200, -200, 400, 400); break; }
  if (grid) {
    ctx.fillStyle = '#cbd5e1';
    for (let x = -150; x <= 150; x += 50) for (let y = -150; y <= 150; y += 50) ctx.fillRect(x - 0.8, y - 0.8, 1.6, 1.6);
  }
  let x = 0, y = 0, dir = 0, color = 'qora', down = true;
  for (let i = 0; i < upto; i++) {
    const e = list[i], part = i < n ? 1 : k;
    if (i >= from) draw(ctx, list, i, part, bold);
    if (e[0] === 'l' || e[0] === 'm') { x = e[2] + (e[4] - e[2]) * part; y = e[3] + (e[5] - e[3]) * part; }
    if (e[0] === 't') dir = e[2] + (e[3] - e[2]) * part;
    if (e[0] === 'p') { color = e[2]; down = e[3]; }
  }
  if (sprite) turtle(ctx, x, y, dir, color, down);
}

function draw(ctx, list, i, k, big) {
  const e = list[i];
  if (e[0] === 'l') line(ctx, e, k);
  else if (e[0] === 'c') circle(ctx, e, k);
  else if (e[0] === 'f') fill(ctx, list, i);
  else if (e[0] === 'd') { ctx.beginPath(); ctx.arc(e[2], -e[3], e[4] / 2, 0, Math.PI * 2); ctx.fillStyle = COLORS[e[5]]; ctx.fill(); }
  else if (e[0] === 'w') { 
    // Yozuv toshbaqaning ustida, maydondan chiqmaydi
    ctx.fillStyle = COLORS[e[5]];
    ctx.font = `600 ${big ? 40 : 22}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    const half = Math.min(ctx.measureText(e[4]).width, 380) / 2;
    ctx.fillText(e[4], Math.max(half - 190, Math.min(190 - half, e[2])), Math.max(-170, -e[3] - 26), 380);
  }
}

// Toshbaqa maydondan chiqib ketdimi
export const outside = list => list.some(e => (e[0] === 'l' || e[0] === 'm') && (Math.abs(e[4]) > 200 || Math.abs(e[5]) > 200));
