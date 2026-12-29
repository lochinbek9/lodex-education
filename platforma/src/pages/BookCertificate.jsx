import { Navigate } from 'react-router-dom';
import { useTitle } from '../components/ui.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { PY_BOOK } from '../data/books.js';
import { useI18n } from '../i18n/index.jsx';
import CertificateSheet from '../components/CertificateSheet.jsx';

// Python kursi sertifikati: hamma bo'lim testi, uch loyiha va yakuniy imtihon topshirilgach ochiladi
export default function BookCertificate({ book = PY_BOOK }) {
  const { t } = useI18n();
  const { user } = useAuth();
  const title = t(`${book.ns}.title`);
  useTitle(t('titles.cert', { course: title }));
  const { completedAt, steps } = book.store.certificate(book.SECTIONS);
  if (!completedAt) return <Navigate to={`${book.base}#sertifikat`} replace />;
  const text = t('cert.bookBody', { course: title, n: steps.filter(s => s.kind === 'quiz').length });
  return <CertificateSheet user={user} course={{ slug: book.lang, title }} completedAt={completedAt} text={text} back={book.base} />;
}
