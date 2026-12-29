import { Navigate, useParams } from 'react-router-dom';
import CertificateSheet from '../components/CertificateSheet.jsx';
import { useTitle } from '../components/ui.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useI18n } from '../i18n/index.jsx';
import { findArchived } from '../data/archive.js';
import { courseLessons } from '../data/courses.js';
import { learnerId } from '../api/guest.js';
import { archivedDate, getCourseProgress } from '../api/progress.js';
import NotFound from './NotFound.jsx';

export default function Certificate() {
  const { slug } = useParams();
  const { t, lang, findCourse } = useI18n();
  const old = findArchived(slug);
  const course = old ? { slug, title: old.title[lang] } : findCourse(slug);
  const { user } = useAuth();
  useTitle(course ? t('titles.cert', { course: course.title }) : t('cert.title'));
  if (!course) return <NotFound />;
  const back = old ? old.to : `/kurslar/${slug}`;
  const completedAt = old ? archivedDate(user.id, slug) : getCourseProgress(learnerId(user, course), course).completedAt;
  if (!completedAt) return <Navigate to={back} state={{ certLocked: true }} replace />;
  const sims = old ? 0 : courseLessons(course).filter(l => l.type === 'sim').length;
  return <CertificateSheet user={user} course={course} completedAt={completedAt} text={t('cert.body', { course: course.title, n: sims })} back={back} />;
}
