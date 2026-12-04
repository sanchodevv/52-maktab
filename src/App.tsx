import { useLayoutEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Layout from './components/Layout';
import { PageTransition } from './components/MotionPrimitives';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import LeaderDetailPage from './pages/LeaderDetailPage';
import FacilityDetailPage from './pages/FacilityDetailPage';
import EducationPage from './pages/EducationPage';
import SubjectDetailPage from './pages/SubjectDetailPage';
import TeachersPage from './pages/TeachersPage';
import TeacherDetailPage from './pages/TeacherDetailPage';
import AdmissionsPage from './pages/AdmissionsPage';
import NewsPage from './pages/NewsPage';
import NewsDetailPage from './pages/NewsDetailPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import './App.css';

function jumpToTop() {
  const html = document.documentElement;
  const prev = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';
  html.scrollTop = 0;
  document.body.scrollTop = 0;
  window.scrollTo(0, 0);
  html.style.scrollBehavior = prev;
}

function AnimatedRoutes() {
  const location = useLocation();

  useLayoutEffect(() => {
    jumpToTop();
  }, [location.pathname]);

  return (
    <Layout>
      <AnimatePresence mode="wait" onExitComplete={jumpToTop}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
          <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
          <Route path="/about/leadership/:slug" element={<PageTransition><LeaderDetailPage /></PageTransition>} />
          <Route path="/about/rooms/:slug" element={<PageTransition><FacilityDetailPage /></PageTransition>} />
          <Route path="/education" element={<PageTransition><EducationPage /></PageTransition>} />
          <Route path="/education/:slug" element={<PageTransition><SubjectDetailPage /></PageTransition>} />
          <Route path="/teachers" element={<PageTransition><TeachersPage /></PageTransition>} />
          <Route path="/teachers/:id" element={<PageTransition><TeacherDetailPage /></PageTransition>} />
          <Route path="/admissions" element={<PageTransition><AdmissionsPage /></PageTransition>} />
          <Route path="/news" element={<PageTransition><NewsPage /></PageTransition>} />
          <Route path="/news/:id" element={<PageTransition><NewsDetailPage /></PageTransition>} />
          <Route path="/gallery" element={<PageTransition><GalleryPage /></PageTransition>} />
          <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
          <Route path="/admin/login" element={<PageTransition><AdminLoginPage /></PageTransition>} />
          <Route path="/admin" element={<PageTransition><AdminDashboardPage /></PageTransition>} />
          <Route path="*" element={<PageTransition><NotFoundPage /></PageTransition>} />
        </Routes>
      </AnimatePresence>
    </Layout>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
