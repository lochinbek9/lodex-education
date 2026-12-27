import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './index.css';
import { AuthProvider } from './context/AuthContext.jsx';
import { I18nProvider } from './i18n/index.jsx';
import Layout from './components/Layout.jsx';
import { RequireAuth } from './components/ui.jsx';
import Home from './pages/Home.jsx';
import Catalog from './pages/Catalog.jsx';
import Course from './pages/Course.jsx';
import Lesson from './pages/Lesson.jsx';
import { Login, Register } from './pages/Auth.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Certificate from './pages/Certificate.jsx';
import About from './pages/About.jsx';
import NotFound from './pages/NotFound.jsx';

// Darslik alohida yuklanadi: boshqa sahifalar og'irlashmaydi
const PyDocs = lazy(() => import('./pages/PyDocs.jsx'));
const PyDoc = lazy(() => import('./pages/PyDoc.jsx'));
const PyQuiz = lazy(() => import('./pages/PyQuiz.jsx'));
const Kids = lazy(() => import('./pages/Kids.jsx'));
const KidsGuide = lazy(() => import('./pages/Kids.jsx').then(m => ({ default: m.KidsGuide })));
const Projects = lazy(() => import('./pages/Projects.jsx'));
const Project = lazy(() => import('./pages/Projects.jsx').then(m => ({ default: m.Project })));
const Mentors = lazy(() => import('./pages/Mentors.jsx'));
const MentorGuide = lazy(() => import('./pages/Mentors.jsx').then(m => ({ default: m.MentorGuide })));

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <I18nProvider>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="kurslar" element={<Catalog />} />
            <Route path="kurslar/:slug" element={<Course />} />
            <Route path="kurslar/:slug/dars/:lessonId" element={<RequireAuth><Lesson /></RequireAuth>} />
            <Route path="kirish" element={<Login />} />
            <Route path="royxatdan-otish" element={<Register />} />
            <Route path="kabinet" element={<RequireAuth><Dashboard /></RequireAuth>} />
            <Route path="sertifikat/:slug" element={<RequireAuth><Certificate /></RequireAuth>} />
            <Route path="python" element={<Suspense fallback={null}><PyDocs /></Suspense>} />
            <Route path="python/test/:section" element={<Suspense fallback={null}><PyQuiz /></Suspense>} />
            <Route path="python/:slug" element={<Suspense fallback={null}><PyDoc /></Suspense>} />
            <Route path="bolalar" element={<Suspense fallback={null}><Kids /></Suspense>} />
            <Route path="bolalar/qollanma/:slug" element={<Suspense fallback={null}><KidsGuide /></Suspense>} />
            <Route path="bolalar/loyihalar" element={<Suspense fallback={null}><Projects /></Suspense>} />
            <Route path="bolalar/loyihalar/:slug" element={<Suspense fallback={null}><Project /></Suspense>} />
            <Route path="mentorlar" element={<Suspense fallback={null}><Mentors /></Suspense>} />
            <Route path="mentorlar/qollanma/:slug" element={<Suspense fallback={null}><MentorGuide /></Suspense>} />
            <Route path="biz-haqimizda" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
    </I18nProvider>
  </React.StrictMode>,
);
