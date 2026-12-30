import { Navigate } from 'react-router-dom';
import { useTitle } from '../components/ui.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { HTML_BOOK, JS_BOOK, PY_BOOK, SQL_BOOK, GIT_BOOK } from '../data/books.js';
import { useI18n } from '../i18n/index.jsx';
import CertificateSheet from '../components/CertificateSheet.jsx';

// Python, HTML/CSS, SQL va Git kurslari sertifikati: hamma bo'lim testi, loyihalar va yakuniy imtihon topshirilgach ochiladi
export default function BookCertificate({ book = PY_BOOK }) {
  const { t } = useI18n();
  const { user } = useAuth();
  const title = t(`${book.ns}.title`);
  useTitle(t('titles.cert', { course: title }));
  const { completedAt, steps } = book.store.certificate(book.SECTIONS);
  if (!completedAt) return <Navigate to={`${book.base}#sertifikat`} replace />;
  const text = t('cert.bookBody', { course: title, n: steps.filter(s => s.kind === 'quiz').length, k: book.SECTIONS.find(s => s.exam).topics.length });
  return <CertificateSheet user={user} course={{ slug: book.lang, title }} completedAt={completedAt} text={text} back={book.base} />;
}

export const HtmlCertificate = () => <BookCertificate book={HTML_BOOK} />;
export const SqlCertificate = () => <BookCertificate book={SQL_BOOK} />;
export const JsCertificate = () => <BookCertificate book={JS_BOOK} />;
export const GitCertificate = () => <BookCertificate book={GIT_BOOK} />;
