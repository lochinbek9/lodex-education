import { Link } from 'react-router-dom';
import { docsStore } from '../api/docs.js';
import { useI18n } from '../i18n/index.jsx';
import Icon from './Icon.jsx';
import { CourseIcon, ProgressBar } from './ui.jsx';

// Mavzulardan iborat kurs (Python, JavaScript) kartochkasi: ko'rinishi CourseCard bilan bir xil
export default function BookCard({ book }) {
  const { t } = useI18n();
  const percent = Math.round((Math.min(docsStore(book.ns).doneTopics().length, book.topics) / book.topics) * 100);
  return (
    <Link to={book.to} className="block h-full rounded-2xl">
      <div className="card flex h-full flex-col p-6 transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg">
        <div className="flex items-start justify-between gap-3">
          <CourseIcon course={book} />
          <span className="badge bg-emerald-50 text-emerald-700">{t('common.free')} · {t('common.noAccount')}</span>
        </div>
        <h3 className="mt-5 text-lg font-bold leading-snug">{t(`${book.ns}.title`)}</h3>
        <p className="mt-1.5 flex-1 text-sm leading-6 text-ink-mute">{t(`${book.ns}.cardText`)}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-ink-mute">
          <span className="flex items-center gap-1"><Icon name="layers" className="h-4 w-4" />{t(`${book.ns}.level`)}</span>
          <span className="flex items-center gap-1"><Icon name="book" className="h-4 w-4" />{t('units.topics', { n: book.topics })}</span>
        </div>
        {percent > 0 && (
          <div className="mt-4">
            <div className="mb-1.5 flex justify-between text-xs font-medium"><span className="text-ink-soft">{t('common.progress')}</span><span>{percent}%</span></div>
            <ProgressBar percent={percent} />
          </div>
        )}
      </div>
    </Link>
  );
}
