import React, { Suspense, lazy, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Industries from './components/Industries';
import Methodology from './components/Methodology';
import Insights from './components/Insights';
import Leadership from './components/Leadership';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ScrollTrigger } from './utils/gsap';
import { RouterProvider, useRouter } from './utils/router';
import { applyRouteMeta } from './utils/seo';

// Route-level code splitting for all inner pages
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ExpertisePage = lazy(() => import('./pages/ExpertisePage'));
const WorkPage = lazy(() => import('./pages/WorkPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const EnquirePage = lazy(() => import('./pages/EnquirePage'));
const LeadershipPage = lazy(() => import('./pages/LeadershipPage'));
const ProcessPage = lazy(() => import('./pages/ProcessPage'));
const JoinPanelPage = lazy(() => import('./pages/JoinPanelPage'));

function RouteSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page content"
      className="w-full min-h-[70vh] bg-[#FFFFFF]"
    >
      <div className="w-full zivaro-grad-feature py-20 lg:py-24">
        <div className="wrap space-y-4">
          <div className="h-6 w-36 rounded-full bg-white/10 animate-pulse" />
          <div className="h-12 w-3/4 max-w-xl rounded-xl bg-white/15 animate-pulse" />
          <div className="h-5 w-2/3 max-w-lg rounded-lg bg-white/10 animate-pulse" />
        </div>
      </div>
      <div className="wrap py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-48 rounded-2xl bg-[#F6F8FB] border border-[#DCE3EC] animate-pulse" />
          <div className="h-48 rounded-2xl bg-[#F6F8FB] border border-[#DCE3EC] animate-pulse" />
        </div>
      </div>
    </div>
  );
}

function AppContent() {
  const { currentPath, navigate } = useRouter();

  useEffect(() => {
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', handleLoad, { passive: true });
    return () => window.removeEventListener('load', handleLoad);
  }, []);

  useEffect(() => {
    const handleDocumentClick = (e) => {
      const link = e.target.closest('a');
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href) return;

      const pageAnchorMap = {
        '#services': '/services',
        '#expertise': '/industries',
        '#industries': '/industries',
        '#work': '/work',
        '#contact': '/contact',
        '#top': '/',
      };

      if (pageAnchorMap[href]) {
        e.preventDefault();
        navigate(pageAnchorMap[href]);
      } else if (href === '#process' || href === '#leadership' || href === '#geographic-reach') {
        e.preventDefault();
        navigate('/' + href);
      } else if (href.startsWith('/') && !href.startsWith('//')) {
        e.preventDefault();
        navigate(href);
      }
    };

    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, [currentPath, navigate]);

  useEffect(() => {
    applyRouteMeta(currentPath);
  }, [currentPath]);

  const renderCurrentPage = () => {
    switch (currentPath) {
      case '/about':
        return <AboutPage />;
      case '/services':
        return <ServicesPage />;
      case '/industries':
      case '/expertise':
        return <ExpertisePage />;
      case '/work':
        return <WorkPage />;
      case '/contact':
        return <ContactPage />;
      case '/enquire':
        return <EnquirePage />;
      case '/leadership':
        return <LeadershipPage />;
      case '/process':
        return <ProcessPage />;
      case '/join-our-panel':
        return <JoinPanelPage />;
      default:
        return (
          <>
            <Hero />
            <Services />
            <Industries />
            <Methodology />
            <Insights />
            <Leadership />
            <Testimonials />
            <Contact />
          </>
        );
    }
  };

  return (
    <div id="smooth-wrapper" style={{ background: 'var(--bg)', color: 'var(--text)', position: 'relative' }}>
      <Navbar />

      <div id="smooth-content">
        <main id="main">
          <Suspense fallback={<RouteSkeleton />}>
            {renderCurrentPage()}
          </Suspense>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
}
