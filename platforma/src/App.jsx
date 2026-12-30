import { lazy, Suspense, useState } from 'react';
import { matchPath, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { I18nProvider } from './i18n/index.jsx';
import Layout from './components/Layout.jsx';
import { CourseAuth, RequireAuth } from './components/ui.jsx';
import Home from './pages/Home.jsx';
import Catalog from './pages/Catalog.jsx';
import Course from './pages/Course.jsx';
import Lesson from './pages/Lesson.jsx';
import { Login, Register } from './pages/Auth.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Certificate from './pages/Certificate.jsx';
import About from './pages/About.jsx';
import NotFound from './pages/NotFound.jsx';
import { ARCHIVE } from './data/archive.js';

// Alohida yuklanadigan sahifa: boshqa sahifalar og'irlashmaydi. Oldindan yuklangan bo'lsa (preload), darhol chiziladi
function page(load, name = 'default') {
  let ready = null;
  const get = () => load().then(m => (ready = m[name]));
  const Lazy = lazy(() => get().then(C => ({ default: C })));
  function Page() {
    const [Ready] = useState(() => ready);
    return Ready ? <Ready /> : <Suspense fallback={null}><Lazy /></Suspense>;
  }
  Page.preload = async params => { await get(); await ready.preload?.(params); };
  return Page;
}

const PAGES = [
  ['qayerdan-boshlayman', page(() => import('./pages/Start.jsx'))],
  ['python', page(() => import('./pages/PyDocs.jsx'))],
  ['python/sertifikat', page(() => import('./pages/BookCertificate.jsx'))],
  ['python/test/:section', page(() => import('./pages/PyQuiz.jsx'))],
  ['python/:slug', page(() => import('./pages/PyDoc.jsx'))],
  ['javascript', page(() => import('./pages/PyDocs.jsx'), 'JsDocs')],
  ['javascript/test/:section', page(() => import('./pages/PyQuiz.jsx'), 'JsQuiz')],
  ['javascript/:slug', page(() => import('./pages/PyDoc.jsx'), 'JsDoc')],
  ['sql', page(() => import('./pages/PyDocs.jsx'), 'SqlDocs')],
  ['git', page(() => import('./pages/PyDocs.jsx'), 'GitDocs')],
  ['sql/test/:section', page(() => import('./pages/PyQuiz.jsx'), 'SqlQuiz')],
  ['git/test/:section', page(() => import('./pages/PyQuiz.jsx'), 'GitQuiz')],
  ['sql/:slug', page(() => import('./pages/PyDoc.jsx'), 'SqlDoc')],
  ['git/:slug', page(() => import('./pages/PyDoc.jsx'), 'GitDoc')],
  ['html-css', page(() => import('./pages/PyDocs.jsx'), 'HtmlDocs')],
  ['html-css/test/:section', page(() => import('./pages/PyQuiz.jsx'), 'HtmlQuiz')],
  ['html-css/sertifikat', page(() => import('./pages/BookCertificate.jsx'), 'HtmlCertificate')],
  ['sql/sertifikat', page(() => import('./pages/BookCertificate.jsx'), 'SqlCertificate')],
  ['javascript/sertifikat', page(() => import('./pages/BookCertificate.jsx'), 'JsCertificate')],
  ['git/sertifikat', page(() => import('./pages/BookCertificate.jsx'), 'GitCertificate')],
  ['html-css/:slug', page(() => import('./pages/PyDoc.jsx'), 'HtmlDoc')],
  ['bolalar', page(() => import('./pages/Kids.jsx'))],
  ['bolalar/qollanma/:slug', page(() => import('./pages/Kids.jsx'), 'KidsGuide')],
  ['bolalar/loyihalar', page(() => import('./pages/Projects.jsx'))],
  ['bolalar/loyihalar/:slug', page(() => import('./pages/Projects.jsx'), 'Project')],
  ['mentorlar', page(() => import('./pages/Mentors.jsx'))],
  ['mentorlar/qollanma/:slug', page(() => import('./pages/Mentors.jsx'), 'MentorGuide')],
];

// Shu manzildagi sahifaning kodi va matnini oldindan yuklaydi
export async function preload(pathname) {
  for (const [path, Page] of PAGES) {
    const m = matchPath(`/${path}`, pathname);
    if (m) { await Page.preload(m.params); return; }
  }
}

export default function App() {
  return (
    <I18nProvider>
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="kurslar" element={<Catalog />} />
            {ARCHIVE.flatMap(c => ['', '/dars/:lessonId'].map(x => <Route key={c.slug + x} path={`kurslar/${c.slug}${x}`} element={<Navigate to={c.to} replace />} />))}
            <Route path="mentorlar/qollanma/python-noldan" element={<Navigate to="/mentorlar/qollanma/python" replace />} />
            <Route path="kurslar/:slug" element={<Course />} />
            <Route path="kurslar/:slug/dars/:lessonId" element={<CourseAuth><Lesson /></CourseAuth>} />
            <Route path="kirish" element={<Login />} />
            <Route path="royxatdan-otish" element={<Register />} />
            <Route path="kabinet" element={<RequireAuth><Dashboard /></RequireAuth>} />
            <Route path="sertifikat/:slug" element={<CourseAuth><Certificate /></CourseAuth>} />
            {PAGES.map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)}
            <Route path="biz-haqimizda" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </AuthProvider>
    </I18nProvider>
  );
}
