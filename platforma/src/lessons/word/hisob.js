// Jadvalda hisoblash va saralash. Jadval TipTap JSON ko'rinishida olinadi, muharrir ham, tekshiruv ham shu yerdan foydalanadi
export const textIn = n => (n.marks?.some(m => m.type === 'del') ? '' : n.type === 'text' ? n.text : n.attrs?.text != null && ['xref', 'calc', 'mfield'].includes(n.type) ? n.attrs.text : (n.content || []).map(textIn).join(n.type === 'tableCell' ? ' ' : ''));
export const gridOf = table => table.content.map(r => r.content.map(c => textIn(c).trim()));
// Yozuvdagi birinchi son: «12 500 000 so'm» → 12500000. Son yo'q bo'lsa null
export const numOf = s => { const m = s.match(/-?\d{1,3}(?:[ \u00a0]\d{3})+(?:,\d+)?(?!\d)|-?\d+(?:[.,]\d+)?/); return m ? Number(m[0].replace(/[ \u00a0]/g, '').replace(',', '.')) : null; };
const dateOf = s => { const m = s.match(/(\d{1,2})[./](\d{1,2})[./](\d{4})/); return m ? Date.UTC(+m[3], m[2] - 1, +m[1]) : null; };

const FN = { SUM: a => a.reduce((x, y) => x + y, 0), AVERAGE: a => FN.SUM(a) / a.length, COUNT: a => a.length, MAX: a => Math.max(...a), MIN: a => Math.min(...a), PRODUCT: a => a.reduce((x, y) => x * y, 1) };
export const SYNTAX = '!Синтаксическая ошибка', ZERO = '!Деление на 0';
// Yo'nalish bo'yicha sonlar: bo'sh yoki sonsiz katakkacha. Takrorlanadigan sarlavha qatori hisobga kirmaydi
function along(grid, row, col, dir, heads) {
  const out = [], [dr, dc] = { ABOVE: [-1, 0], BELOW: [1, 0], LEFT: [0, -1], RIGHT: [0, 1] }[dir];
  for (let r = row + dr, c = col + dc; grid[r]?.[c] != null && r >= heads; r += dr, c += dc) { const v = numOf(grid[r][c]); if (v == null) break; out.push(v); }
  return out;
}
// =SUM(ABOVE), =B2*C2, =SUM(B2:B5)/2. Xato bo'lsa matn qaytadi
export function evaluate(grid, row, col, expr, heads = 0) {
  const src = expr.trim().replace(/^=/, '').toUpperCase(), toks = src.match(/\d+(?:[.,]\d+)?|[A-Z]\d+(?::[A-Z]\d+)?|[A-Z]+|[-+*/();,]/g) || [];
  if (!toks.length || toks.join('') !== src.replace(/\s/g, '')) return SYNTAX;
  let i = 0;
  const bad = () => { throw new Error(SYNTAX); }, take = x => (toks[i] === x ? (i++, true) : false);
  const cell = ref => { const c = ref.charCodeAt(0) - 65, r = Number(ref.slice(1)) - 1; if (grid[r]?.[c] == null) bad(); return numOf(grid[r][c]) ?? 0; };
  const range = x => { const [a, b] = x.split(':'), out = [], [c1, c2] = [a, b].map(y => y.charCodeAt(0)), [r1, r2] = [a, b].map(y => Number(y.slice(1))); if (c1 > c2 || r1 > r2 || !grid[r2 - 1]) bad(); for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) { const v = numOf(grid[r - 1]?.[c - 65] ?? ''); if (v != null) out.push(v); } return out; };
  const atom = () => {
    const x = toks[i++];
    if (x === '-') return -atom();
    if (x === '(') { const v = sum(); if (!take(')')) bad(); return v; }
    if (/^\d/.test(x || '')) return Number(x.replace(',', '.'));
    if (/^[A-Z]\d+$/.test(x || '')) return cell(x);
    if (!Object.hasOwn(FN, x || '') || !take('(')) bad();
    const list = [];
    do { if (['ABOVE', 'BELOW', 'LEFT', 'RIGHT'].includes(toks[i])) list.push(...along(grid, row, col, toks[i++], heads)); else if (/:/.test(toks[i] || '')) list.push(...range(toks[i++])); else list.push(sum()); } while (take(';') || take(','));
    if (!take(')') || (!list.length && x !== 'COUNT')) bad();
    return FN[x](list);
  };
  const mul = () => { let v = atom(); for (;;) { if (take('*')) v *= atom(); else if (take('/')) { const d = atom(); if (!d) throw new Error(ZERO); v /= d; } else return v; } };
  const sum = () => { let v = mul(); for (;;) { if (take('+')) v += mul(); else if (take('-')) v -= mul(); else return v; } };
  try { const v = sum(); return i === toks.length ? v : SYNTAX; } catch (e) { return e.message === ZERO ? ZERO : SYNTAX; }
}
// Word'dagi sonlar ko'rinishi: '' — boricha, int — # ##0, dec — # ##0,00
export function format(v, fmt) {
  if (typeof v !== 'number') return v;
  const x = Math.round(v * 100) / 100;
  if (!fmt) return String(x).replace('.', ',');
  const [a, b] = Math.abs(x).toFixed(fmt === 'dec' ? 2 : 0).split('.');
  return `${x < 0 ? '-' : ''}${a.replace(/\B(?=(\d{3})+$)/g, '\u00a0')}${b ? `,${b}` : ''}`;
}
export const FORMAT = { int: '# ##0', dec: '# ##0,00' };
// Hujjatdagi hisoblangan maydonlar: matni, hozir nima chiqishi kerakligi va turgan qatori
export function calcsOf(doc) {
  const out = [];
  (function walk(n) {
    if (n.type === 'table') {
      const grid = gridOf(n), heads = n.attrs?.repeatHead ? 1 : 0;
      n.content.forEach((r, i) => r.content.forEach((c, j) => (function find(x) { if (x.type === 'calc') { const v = evaluate(grid, i, j, x.attrs.expr, heads); out.push({ ...x.attrs, value: v, now: format(v, x.attrs.fmt), row: grid[i], col: j }); } (x.content || []).forEach(find); })(c)));
      return;
    }
    (n.content || []).forEach(walk);
  })(doc);
  return out;
}
export const staleCalcs = doc => calcsOf(doc).filter(c => c.now !== c.text).length;

const KEY = { text: s => s.toLowerCase(), number: s => numOf(s) ?? -Infinity, date: s => dateOf(s) ?? -Infinity };
export const guess = cells => { const all = cells.filter(Boolean); return !all.length ? 'text' : all.every(s => dateOf(s) != null) ? 'date' : all.every(s => /^[-\d]/.test(s) && numOf(s) != null) ? 'number' : 'text'; };
// Qatorlarning yangi tartibi: eski o'rinlar ro'yxati
export function sorted(keys, type, dir) {
  const k = keys.map(KEY[type]), cmp = type === 'text' ? (a, b) => a.localeCompare(b, 'uz') : (a, b) => (a === b ? 0 : a < b ? -1 : 1);
  return keys.map((_, i) => i).sort((a, b) => (dir === 'desc' ? -1 : 1) * cmp(k[a], k[b]) || a - b);
}
