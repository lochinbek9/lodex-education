// SQL ishga tushiruvchi: brauzerdagi oqimda (worker.js) ham, npm run test:sql da ham aynan shu kod ishlaydi.
import { SEED, VARIANT } from '../../data/sqldocs/baza.js';
import { explain } from './errors.js';

const MAX_ROWS = 500;
// Matn va izohlarni olib tashlaydi: qidiruv faqat kodning o'zida bo'ladi
export const bare = s => s.replace(/--[^\n]*|\/\*[\s\S]*?\*\/|'(?:[^']|'')*'/g, x => (x[0] === "'" ? "''" : ' '));

function schema(db) {
  const out = {};
  for (const [name] of db.exec("SELECT name FROM sqlite_master WHERE type IN ('table', 'view') AND name NOT LIKE 'sqlite_%'")[0]?.values || []) out[name] = db.exec(`SELECT name FROM pragma_table_info('${name}')`)[0].values.map(r => r[0]);
  return out;
}

// EXPLAIN QUERY PLAN: ichki raqamlar o'rniga bitta ustun, ichma-ich qadamlar surilib turadi
function plan(rows) {
  const depth = new Map([[0, -1]]);
  return { columns: ['reja'], rows: rows.map(([id, parent, , detail]) => { const d = (depth.get(parent) ?? -1) + 1; depth.set(id, d); return [`${'· '.repeat(d)}${detail}`]; }), total: rows.length };
}

// Hamma buyruqni ketma-ket bajaradi. Natija: { tables: [{ columns, rows, total }], error }
function execute(db, src) {
  const tables = [];
  const it = db.iterateStatements(src);
  let start = 0;
  try {
    for (;;) {
      const { value: st, done } = it.next();
      if (done) break;
      const word = st.getSQL().replace(/^(\s|--[^\n]*\n|\/\*[\s\S]*?\*\/)+/, '').match(/^\w+/)?.[0].toUpperCase();
      const columns = word === 'ALTER' ? [] : st.getColumnNames(); // ALTER … ADD CHECK ichki tekshiruv ustunini qaytaradi, u natija emas
      if (columns.length) {
        const rows = [];
        let total = 0;
        while (st.step()) { total++; if (rows.length < MAX_ROWS) rows.push(st.get()); }
        tables.push(columns.join() === 'id,parent,notused,detail' ? plan(rows) : { columns, rows, total });
      } else {
        while (st.step());
        tables.push({ command: word, changed: /^(INSERT|UPDATE|DELETE|REPLACE)$/.test(word) ? db.getRowsModified() : null });
      }
      start = src.length - it.getRemainingSQL().length;
    }
    return { tables };
  } catch (e) {
    const msg = String(e.message || e), rest = src.slice(start), word = msg.match(/^near "([\s\S]*?)"/)?.[1] ?? msg.match(/^no such (?:column|table|function): (\S+)/)?.[1];
    const skip = rest.match(/^(\s|--[^\n]*\n)*/)[0].length;
    const at = word ? rest.search(new RegExp(`(?<![\\w])${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i')) : -1;
    const statement = rest.slice(skip).split(';')[0];
    return { tables, error: { name: 'SQL', msg, line: src.slice(0, start + (at >= 0 ? at : skip)).split('\n').length, hint: explain(msg, { tables: schema(db), src: bare(statement) }) } };
  }
}

// SQLite indamay o'tkazib yuboradigan, lekin deyarli har doim xato bo'lgan yozuvlar
function notes(src, names) {
  const code = bare(src), out = [];
  const known = new Set([...names, ...[...code.matchAll(/\bas\s+"([^"]+)"/gi)].map(m => m[1].toLowerCase())]);
  const dq = [...code.matchAll(/"([^"]*)"/g)].map(m => m[1]).find(x => !known.has(x.toLowerCase()));
  if (dq != null) out.push(`"${dq}" ikkitalik qo'shtirnoqda. SQL'da matn bittalikda yoziladi: '${dq}'. Ikkitalik qo'shtirnoq ustun nomi uchun, PostgreSQL bu yerda xato beradi.`);
  // UPDATE … SET ustun = NULL to'g'ri yozuv: u solishtirish emas
  if (/(=|<>|!=)\s*null\b/i.test(code.replace(/\bset\b[^;]*?(?=\bwhere\b|;|$)/gi, ''))) out.push("NULL bilan = yoki <> solishtiruvi hech qachon rost bo'lmaydi. IS NULL yoki IS NOT NULL yozing.");
  for (const s of code.split(';')) {
    const m = s.match(/^\s*(update|delete)\b/i);
    if (m && !/\bwhere\b/i.test(s)) out.push(`${m[1].toUpperCase()} da WHERE yo'q: jadvaldagi hamma qator ${/update/i.test(m[1]) ? "o'zgaradi" : "o'chadi"}. Haqiqiy bazada bu ko'pincha falokat.`);
  }
  return out;
}

const show = v => (v == null ? 'NULL' : typeof v === 'number' ? String(v) : `'${v}'`);
const same = (a, b) => (typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(a), Math.abs(b)) : a === b);
const sameRow = (a, b) => a.length === b.length && a.every((v, i) => same(v, b[i]));
const line = r => `(${r.map(show).join(', ')})`;

// Tekshiruv sozlamalari ("--- checks"): har satrda bittadan.
//   tartib             — qatorlar tartibi ham mos bo'lsin
//   nomlar             — ustun nomlari ham mos bo'lsin
//   keyin <SELECT …>   — natija o'rniga kod bajarilgandan keyingi baza holati solishtiriladi (INSERT, UPDATE, DELETE mashqlari)
//   rad <SQL> :: xabar       — kod bajarilgandan keyin bu buyruqni baza cheklov xatosi bilan rad etsin (jadval yaratish mashqlari);   qabul <SQL> :: xabar — xatosiz bajarsin
//   kerak <regex> :: xabar    — kodda shu yozuv bo'lsin;   mumkinemas <regex> :: xabar — bo'lmasin
export function parseChecks(text) {
  const o = { must: [], trials: [] };
  for (const l of text.split('\n').map(x => x.trim()).filter(Boolean)) {
    const m = l.match(/^(kerak|mumkinemas) (.+?) :: (.+)$/);
    const tr = l.match(/^(rad|qabul) (.+) :: (.+)$/);
    if (tr) o.trials.push({ sql: tr[2], ok: tr[1] === 'qabul', msg: tr[3] });
    else if (m) o.must.push({ re: new RegExp(m[2], 'i'), want: m[1] === 'kerak', msg: m[3] });
    else if (l.startsWith('keyin ')) o.keyin = l.slice(6);
    else if (l === 'tartib' || l === 'nomlar') o[l] = true;
    else throw new Error(`tushunarsiz tekshiruv: ${l}`);
  }
  return o;
}

function compare(got, want, o) {
  if (got.columns.length !== want.columns.length) return `Natijada ${want.columns.length} ta ustun bo'lishi kerak (${want.columns.join(', ')}), hozir ${got.columns.length} ta.`;
  if (o.nomlar) { const i = got.columns.findIndex((c, k) => c.toLowerCase() !== want.columns[k].toLowerCase()); if (i >= 0) return `${i + 1}-ustunning nomi «${want.columns[i]}» bo'lsin, hozir «${got.columns[i]}».`; }
  const left = [...got.rows], missing = [];
  for (const r of want.rows) { const i = left.findIndex(x => sameRow(x, r)); if (i < 0) missing.push(r); else left.splice(i, 1); }
  if (missing.length || left.length) {
    const count = got.total === want.total ? '' : `Natijada ${want.total} ta qator bo'lishi kerak, hozir ${got.total} ta. `;
    return `${count}${left.length ? `Ortiqcha yoki noto'g'ri qator: ${line(left[0])}.` : ''}${left.length && missing.length ? ' ' : ''}${missing.length ? `Yetishmayotgan qator: ${line(missing[0])}.` : ''}`;
  }
  if (o.tartib && !got.rows.every((r, i) => sameRow(r, want.rows[i]))) { const i = got.rows.findIndex((r, k) => !sameRow(r, want.rows[k])); return `Qatorlar to'g'ri, lekin tartibi boshqacha: ${i + 1}-o'rinda ${line(want.rows[i])} turishi kerak.`; }
  return null;
}

export function runSql(SQL, { src, solution, checks = '' }) {
  const open = more => { const db = new SQL.Database(); db.run('PRAGMA foreign_keys = ON'); db.run(SEED); if (more) db.run(more); return db; };
  // after — kod bajarilgandan keyin shu bazaning o'zida ishlaydigan SELECT: natijasi oxirgi jadval bo'lib qo'shiladi
  const on = (code, more, after) => {
    const db = open(more);
    try { const r = execute(db, code); if (after && !r.error) { const a = execute(db, after), t = a.tables.filter(x => x.columns).at(-1); if (t) r.tables.push(t); else if (a.error) r.error = { ...a.error, line: null }; } return r; } finally { db.close(); }
  };
  const db = open();
  const names = new Set(Object.entries(schema(db)).flat(2).map(x => x.toLowerCase()));
  db.close();
  const o = solution == null ? {} : parseChecks(checks);
  const first = on(src, null, o.keyin);
  const res = { ...first, notes: notes(src, names) };
  if (solution == null || first.error) return res;
  const fail = message => ({ ...res, passed: false, message });
  const got = first.tables.filter(t => t.columns).at(-1);
  if (o.keyin && first.tables.length < 2) return fail("Hech qanday buyruq bajarilmadi.");
  if (!got) return fail("So'rov yozilmagan: natija qaytaradigan SELECT kerak.");
  for (const more of [null, VARIANT]) {
    const mine = more ? on(src, more, o.keyin) : first, want = on(solution, more, o.keyin).tables.filter(t => t.columns).at(-1);
    const bad = mine.error ? mine.error.msg : compare(mine.tables.filter(t => t.columns).at(-1), want, o);
    if (bad) return fail(more ? `Hozirgi ma'lumotda to'g'ri, lekin bazaga yangi qatorlar qo'shilganda natija xato chiqadi. Javobni qo'lda yozib qo'ymang, shartni to'liq yozing. ${bad}` : bad);
    if (!more) { const code = bare(src).replace(/\s+/g, ' '); for (const m of o.must) if (m.re.test(code) !== m.want) return fail(m.msg); }
  }
  for (const x of o.trials) {
    const { error } = on(`${src}\n;${x.sql}`);
    if (x.ok ? error : !/constraint failed|cannot store/.test(error?.msg)) return fail(x.ok ? `${x.msg} (${error.hint || error.msg})` : x.msg);
  }
  return { ...res, passed: true, message: '' };
}
