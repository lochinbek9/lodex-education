// Robot yuradigan maydoncha (sm): devorlar, to'siqlar va ikki g'ildirakli robot. Tepadan qaralganda
// burchak soat strelkasi bo'ylab o'sadi: tank(180, -180) robotni o'ngga buradi.
const R = 7, CONE = 0.5, BASE = 14, TOP = 40, LAG = 0.08;   // radius, sensor konusining yarmi (rad), g'ildiraklar orasi, eng katta tezlik (sm/s), motor inersiyasi (s)
export const STALL = 0.24;                       // shundan kam quvvatda motor joyidan qo'zg'almaydi

export class World {
  constructor({ w, h, blocks = [] }, start) {
    this.w = w; this.h = h; this.blocks = blocks;
    [this.x, this.y] = start; this.a = start[2] * Math.PI / 180;
    this.l = 0; this.r = 0; this.dist = 0; this.crash = null; this.track = [];
  }
  hits(x, y) {
    if (x < R || y < R || x > this.w - R || y > this.h - R) return true;
    return this.blocks.some(([bx, by, bw, bh]) => Math.hypot(x - Math.max(bx, Math.min(x, bx + bw)), y - Math.max(by, Math.min(y, by + bh))) < R);
  }
  step(dt, drive, t) {
    const go = p => (Math.abs(p) < STALL ? 0 : p * TOP), k = Math.min(1, dt / LAG);
    this.l += (go(drive.l) - this.l) * k; this.r += (go(drive.r) - this.r) * k;
    const v = (this.l + this.r) / 2;
    this.a += (this.l - this.r) / BASE * dt;
    const x = this.x + v * Math.cos(this.a) * dt, y = this.y + v * Math.sin(this.a) * dt;
    if (this.hits(x, y)) this.crash ??= t; else { this.x = x; this.y = y; this.dist += Math.abs(v) * dt; }
    if (!this.track.length || t - this.track.at(-1).t >= 100000) this.track.push({ t, x: this.x, y: this.y, d: this.sonar() });
  }
  ray(a) {
    const ox = this.x + R * Math.cos(this.a), oy = this.y + R * Math.sin(this.a), dx = Math.cos(a), dy = Math.sin(a);
    let best = Infinity;
    const hit = d => { if (d >= 0 && d < best) best = d; };
    if (dx) hit(((dx > 0 ? this.w : 0) - ox) / dx);
    if (dy) hit(((dy > 0 ? this.h : 0) - oy) / dy);
    for (const [bx, by, bw, bh] of this.blocks) {
      const tx = [(bx - ox) / dx, (bx + bw - ox) / dx].sort((p, q) => p - q), ty = [(by - oy) / dy, (by + bh - oy) / dy].sort((p, q) => p - q);
      const near = Math.max(tx[0], ty[0]), far = Math.min(tx[1], ty[1]);
      if (near <= far && far >= 0) hit(Math.max(0, near));
    }
    return best;
  }
  // HC-SR04 konus ichidagi eng yaqin narsani ko'radi
  sonar() { return Math.max(2, Math.min(...[-1, -0.5, 0, 0.5, 1].map(k => this.ray(this.a + k * CONE)))); }
}
