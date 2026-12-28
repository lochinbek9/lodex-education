// Stol chizmasining o'lchamlari: har teshik va pinning o'rni. Qator a pastda, plata breadboard ostida turadi.
import { COLS, PARTS, ROWS, pinHoles } from './circuit.js';

export const P = 20, W = 680, H = 560;
const X0 = 50;
export const colX = c => X0 + (c - 1) * P;
export const rowY = r => 298 - r * P - (r > 4 ? P : 0);   // e va f orasida ariqcha
const RAIL = { 't+': 40, 't-': 58, 'b+': 330, 'b-': 348 };

export const UNO = { x: 60, y: 384, w: 600, h: 166 };
const header = (names, x, y) => names.map((id, i) => ({ id, x: x + i * P, y }));
export const PIN_SPOTS = [
  ...header(['GND1', 'D13', 'D12', 'D11', 'D10', 'D9', 'D8'], 300, 398),
  ...header(['D7', 'D6', 'D5', 'D4', 'D3', 'D2', 'D1', 'D0'], 450, 398),
  ...header(['3V3', '5V', 'GND2', 'GND3'], 340, 536),
  ...header(['A0', 'A1', 'A2', 'A3', 'A4', 'A5'], 450, 536),
];
const range = n => Array.from({ length: n }, (_, i) => i + 1);
export const HOLES = [
  ...range(COLS).flatMap(c => [...ROWS].map((r, i) => ({ id: r + c, x: colX(c), y: rowY(i) }))),
  ...Object.entries(RAIL).flatMap(([id, y]) => range(COLS).filter(c => c % 6).map(c => ({ id: id + c, x: colX(c), y }))),
];
const SPOT = new Map([...HOLES, ...PIN_SPOTS].map(h => [h.id, h]));
export const spot = id => SPOT.get(id);
export const RAILS = RAIL;

export const spotName = id => (id.startsWith('GND') ? 'GND' : id.startsWith('D') ? `${id.slice(1)}-pin` : id === '3V3' ? '3.3V' : /^[tb][+-]/.test(id) ? `${id[1] === '+' ? '+' : '−'} yo'lak` : id);

export const occupied = ({ parts, wires }, skip) => new Set([...parts.filter(p => p.id !== skip).flatMap(p => Object.values(pinHoles(p))), ...wires.flatMap(w => [w.a, w.b])]);
// Modul korpusi ostidagi teshiklar yopiladi
const body = p => { const b = PARTS[p.type].body, s = b && SPOT.get(p.at); return b && { x0: s.x + b[0], x1: s.x + b[1] }; };
const under = (b, hole) => { const s = SPOT.get(hole); return s.y < 110 && s.x > b.x0 && s.x < b.x1; };
export function fits(state, part) {
  const holes = pinHoles(part);
  if (!holes) return false;
  if (Object.values(holes).some(h => !SPOT.has(h))) return false;
  const busy = occupied(state, part.id);
  if (!Object.values(holes).every(h => !busy.has(h))) return false;
  const others = state.parts.filter(p => p.id !== part.id && PARTS[p.type].body).map(body), mine = body(part);
  if (!mine) return true;
  return mine.x0 >= 22 && mine.x1 <= 658 && others.every(o => mine.x1 <= o.x0 || mine.x0 >= o.x1) && ![...busy].some(h => under(mine, h));
}
const COLUMNS = [...range(COLS).slice(3), 3, 2, 1];   // chetga yopishmasligi uchun 4-ustundan boshlanadi
// Yangi qism uchun bo'sh joy: avval hech qaysi ustunga tegmaydigan, bo'lmasa sig'adigan birinchi joy
export function place(state, type, id) {
  const def = PARTS[type], base = { id, type, ...def.make }, taken = new Set([...occupied(state)].filter(h => /^[a-j]/.test(h)).map(h => (h[0] < 'f' ? 'U' : 'P') + h.slice(1)));
  const rows = def.row ? [def.row] : ['c', 'h', 'b', 'd', 'g', 'i', 'a', 'e', 'f', 'j'];
  const all = rows.flatMap(r => COLUMNS.map(c => ({ ...base, at: r + c }))).filter(p => fits(state, p));
  const free = (p, gap) => Object.values(pinHoles(p)).every(h => [-gap, 0, gap].every(d => !taken.has((h[0] < 'f' ? 'U' : 'P') + (+h.slice(1) + d))));
  return all.find(p => free(p, 1)) || all.find(p => free(p, 0)) || all[0] || null;
}
export function moved(part, dx, dy) {
  const m = part.at.match(/^([a-j])(\d+)$/), from = SPOT.get(part.at);
  const row = PARTS[part.type].row ? m[1] : ROWS.split('').reduce((best, r, i) => (Math.abs(rowY(i) - from.y - dy) < Math.abs(rowY(ROWS.indexOf(best)) - from.y - dy) ? r : best), m[1]);
  const span = Math.max(...Object.values(PARTS[part.type].pins).map(p => p[0]));
  const col = Math.min(COLS - span, Math.max(1, +m[2] + Math.round(dx / P)));
  return { ...part, at: row + col };
}
