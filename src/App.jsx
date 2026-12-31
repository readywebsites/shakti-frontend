import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import EnquiryModal from './components/EnquiryModal';
import { useShaktiData } from './hooks/useShaktiData';

// Lazy-load every route cleanly for fast initial boot & independent page chunks
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
    }
  }, [pathname]);
  return null;
}

function PageFallback() {
  return (
    <div
      className="min-h-screen bg-[#0b0908] flex items-center justify-center text-[#e2ba70] text-[10px] tracking-[0.38em] uppercase"
      aria-busy="true"
    >
      Loading...
    </div>
  );
}

function AppShell() {
  const [enquiryState, setEnquiryState] = useState({ open: false, project: 'Axiaa Avenue' });
  const { projects, companyInfo, milestones, leadership, testimonials } = useShaktiData();

  const openEnquiry = useCallback((project = 'Axiaa Avenue') => {
    setEnquiryState({ open: true, project });
  }, []);

  const closeEnquiry = useCallback(() => {
    setEnquiryState((prev) => ({ ...prev, open: false }));
  }, []);

  return (
    <div className="bg-[#0b0908] min-h-screen text-[#faf7f2] w-full">
      <ScrollToTopOnRoute />
      <Navbar onOpenEnquiry={openEnquiry} />

      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                companyInfo={companyInfo}
                milestones={milestones}
                onOpenEnquiry={openEnquiry}
              />
            }
          />
          <Route
            path="/about"
            element={
              <AboutPage
                companyInfo={companyInfo}
                milestones={milestones}
                leadership={leadership}
                testimonials={testimonials}
                onOpenEnquiry={openEnquiry}
              />
            }
          />
          <Route
            path="/projects"
            element={
              <ProjectsPage
                projects={projects}
                companyInfo={companyInfo}
                onOpenEnquiry={openEnquiry}
              />
            }
          />
          <Route
            path="/projects/:slug"
            element={
              <ProjectDetailPage
                projects={projects}
                companyInfo={companyInfo}
                onOpenEnquiry={openEnquiry}
              />
            }
          />
          <Route
            path="/contact"
            element={
              <ContactPage
                companyInfo={companyInfo}
                onOpenEnquiry={openEnquiry}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>

      <EnquiryModal
        open={enquiryState.open}
        project={enquiryState.project}
        onClose={closeEnquiry}
      />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
