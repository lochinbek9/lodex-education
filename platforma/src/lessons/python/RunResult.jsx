import { useI18n } from '../../i18n/index.jsx';
import Icon from '../../components/Icon.jsx';
import { SqlTables } from '../sql/SqlTable.jsx';

// Kod natijasi: tekshiruv xulosasi, xato tushuntirishi va dastur chiqargan matn
export default function RunResult({ res, lang }) {
  const { t } = useI18n();
  if (!res) return null;
  if (res.kind !== 'result') return <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">{t(lang && lang !== 'python' ? `${lang === 'sql' ? 'sqldocs' : 'jsdocs'}.${res.kind}` : `code.${res.kind}`)}</p>;
  return (
    <div className="space-y-3">
      {res.check && !res.error && (
        <div className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${res.passed ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-amber-200 bg-amber-50 text-amber-900'}`}>
          <Icon name={res.passed ? 'checkCircle' : 'refresh'} className="h-5 w-5 shrink-0" />
          <div><b>{t(res.passed ? 'code.passed' : 'code.failed')}</b>{!res.passed && <div className="mt-0.5">{res.message}</div>}</div>
        </div>
      )}
      {res.error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
          <b>{res.error.line ? t('code.errorAt', { n: res.error.line }) : t('code.error')}</b>
          {res.error.hint && <div className="mt-0.5">{res.error.hint}</div>}
          <code className="mt-1.5 block break-words font-mono text-xs text-red-700">{res.error.name}: {res.error.msg}</code>
        </div>
      )}
      {res.tables && (res.tables.length > 0 || !res.error) && <SqlTables tables={res.tables} notes={res.notes} />}
      {!res.page && !res.tables && (res.out || !res.error) && (
        <div>
          <div className="label">{t('code.output')}</div>
          <pre className="max-h-72 overflow-auto rounded-xl bg-slate-100 p-4 font-mono text-[13.5px] leading-6 text-ink">{res.out || <span className="whitespace-normal text-ink-mute">{t(lang === 'js' ? 'jsdocs.noOutput' : 'code.noOutput')}</span>}</pre>
        </div>
      )}
    </div>
  );
}
