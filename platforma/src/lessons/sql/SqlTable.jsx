import { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { useI18n } from '../../i18n/index.jsx';
import { TABLES } from '../../data/sqldocs/baza.js';

// Ma'lumotlar jadvali: sonlar o'ngda, NULL xira. Keng va uzun jadval o'zi suriladi.
export function DataTable({ columns, rows, label }) {
  const num = columns.map((_, i) => rows.some(r => typeof r[i] === 'number') && rows.every(r => r[i] == null || typeof r[i] === 'number'));
  return (
    <div className="max-h-80 overflow-auto rounded-xl border border-slate-200 bg-white" role="region" aria-label={label} tabIndex={0}>
      <table className="w-full border-collapse text-left font-mono text-[13px] leading-5 text-ink">
        <thead className="sticky top-0 bg-slate-100"><tr>{columns.map((c, i) => <th key={i} scope="col" className={`whitespace-nowrap px-3 py-2 font-semibold ${num[i] ? 'text-right' : ''}`}>{c}</th>)}</tr></thead>
        <tbody>{rows.map((r, k) => <tr key={k} className="border-t border-slate-200">{r.map((v, i) => <td key={i} className={`whitespace-pre px-3 py-1.5 ${num[i] ? 'text-right tabular-nums' : ''}`}>{v == null ? <span className="italic text-ink-mute">NULL</span> : String(v)}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

// So'rov natijasi: har SELECT uchun jadval, o'zgartiruvchi buyruq uchun bir satr
export function SqlTables({ tables, notes = [] }) {
  const { t } = useI18n();
  // Bir necha qisqa hisob (SELECT 7 / 2; SELECT 7 / 2.0; …) bitta jadvalga yig'iladi
  const short = tables.length > 1 && tables.every(x => x.columns && x.total === 1);
  const text = v => (v == null ? 'NULL' : String(v));
  if (short) tables = [{ columns: [t('sqldocs.expr'), t('code.output')], rows: tables.map(x => [x.columns.join(', '), x.rows[0].length > 1 ? x.rows[0].map(text).join(', ') : x.rows[0][0]]), total: tables.length }];
  return (
    <div className="space-y-3">
      {notes.map(n => <p key={n} className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">{n}</p>)}
      {tables.map((x, i) => (x.columns ? (
        <div key={i}>
          {!short && <div className="label">{t('sqldocs.rows', { n: x.total })}</div>}
          <DataTable columns={x.columns} rows={x.rows} label={t('code.output')} />
          {x.total > x.rows.length && <p className="mt-1 text-xs text-ink-mute">{t('sqldocs.cut', { n: x.rows.length })}</p>}
        </div>
      ) : <p key={i} className="rounded-xl bg-slate-100 px-4 py-2.5 font-mono text-[13px] text-ink">{x.command}: {x.changed == null ? t('sqldocs.ok') : t('sqldocs.changed', { n: x.changed })}</p>))}
      {!tables.length && <p className="text-sm text-ink-mute">{t('sqldocs.none')}</p>}
    </div>
  );
}

// Namuna baza: jadval nomini bosganda uning ustunlari va qatorlari ochiladi
export function Baza() {
  const { t } = useI18n();
  const [open, setOpen] = useState(null);
  const x = TABLES.find(a => a.name === open);
  return (
    <section className="rounded-xl border border-slate-200 p-4" aria-label={t('sqldocs.db')}>
      <div className="text-sm font-semibold text-ink">{t('sqldocs.db')}</div>
      <div className="mt-2 flex flex-wrap gap-2">
        {TABLES.map(a => (
          <button key={a.name} aria-expanded={open === a.name} onClick={() => setOpen(o => (o === a.name ? null : a.name))}
            className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-[13px] ${open === a.name ? 'border-brand-300 bg-brand-50 text-brand-800' : 'border-slate-200 text-ink-soft hover:bg-slate-100'}`}>
            <Icon name="layers" className="h-4 w-4" />{a.name}
          </button>
        ))}
      </div>
      {x && <div className="mt-3"><p className="mb-2 text-sm text-ink-soft">{x.about}. {t('sqldocs.rows', { n: x.rows.length })}</p><DataTable columns={x.cols.map(c => c[0])} rows={x.rows} label={x.name} /></div>}
    </section>
  );
}
