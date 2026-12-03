import React, { useState, useEffect, useCallback, useRef, lazy, Suspense } from 'react';
import { useLenis } from './hooks/useLenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRoute, consumeHomeScroll, scrollToId } from './router';
import { useLang } from './i18n/LanguageContext';
import Loader from './components/Loader';
import CursorSpotlight from './components/CursorSpotlight';
import ScrollProgress from './components/ScrollProgress';
import Grain from './components/Grain';
import SectionDivider from './components/SectionDivider';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Work from './sections/Work';
import Services from './sections/Services';
import Footer from './sections/Footer';

// Lazy-loaded below-the-fold sections and pages
const Process = lazy(() => import('./sections/Process'));
const About = lazy(() => import('./sections/About'));
const TechStrip = lazy(() => import('./sections/TechStrip'));
const Achievements = lazy(() => import('./sections/Achievements'));
const Journey = lazy(() => import('./sections/Journey'));
const Contact = lazy(() => import('./sections/Contact'));
const CaseStudy = lazy(() => import('./pages/CaseStudy'));

gsap.registerPlugin(ScrollTrigger);

function setMetaDescription(text) {
  const tag = document.querySelector('meta[name="description"]');
  if (tag) tag.setAttribute('content', text);
}

function Home({ loaderComplete }) {
  return (
    <>
      <Hero readyToAnimate={loaderComplete} />
      <Work />
      <Services />
      <Suspense fallback={<div className="min-h-[600px] w-full bg-silver" aria-hidden="true" />}>
        <Process />
      </Suspense>
      <Suspense fallback={<div className="min-h-[900px] w-full" aria-hidden="true" />}>
        <About />
        <TechStrip />
        <Achievements />
      </Suspense>
      <SectionDivider />
      <Suspense fallback={<div className="min-h-[700px] w-full" aria-hidden="true" />}>
        <Journey />
      </Suspense>
      <SectionDivider />
      <Suspense fallback={<div className="min-h-[800px] w-full" aria-hidden="true" />}>
        <Contact />
      </Suspense>
    </>
  );
}

export default function App() {
  const route = useRoute();
  const { t } = useLang();
  const isHome = route.name === 'home';

  // The intro loader only plays when the site is opened on the home page
  const [showLoader] = useState(isHome);
  const [loaderComplete, setLoaderComplete] = useState(!isHome);
  const firstRender = useRef(true);

  const handleLoaderComplete = useCallback(() => {
    setLoaderComplete(true);
  }, []);

  // Initialize Lenis smooth scroll bridge
  useLenis();

  // Refresh ScrollTrigger after web fonts have fully loaded
  useEffect(() => {
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }
  }, []);

  // Refresh ScrollTrigger after the initial intro loader finishes and restores scroll
  useEffect(() => {
    if (loaderComplete) {
      ScrollTrigger.refresh();
      const timer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [loaderComplete]);

  // Home page title/description (case studies set their own)
  useEffect(() => {
    if (!isHome) return;
    document.title = t('meta.title');
    setMetaDescription(t('meta.description'));
  }, [isHome, t]);

  // Scroll handling on route changes (skip the very first render: browser handles it)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      if (isHome && window.location.hash) scrollToId(window.location.hash.slice(1));
      return;
    }

    if (!isHome) {
      window.scrollTo(0, 0);
      return;
    }

    const hash = window.location.hash.slice(1);
    if (hash) {
      scrollToId(hash);
    } else {
      const y = consumeHomeScroll();
      // Wait one frame so the home sections exist before restoring position
      requestAnimationFrame(() => window.scrollTo(0, y ?? 0));
    }
    const id = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => clearTimeout(id);
  }, [route.name, route.slug, isHome]);

  return (
    <div className="relative min-h-screen bg-bg text-white font-sans overflow-x-clip selection:bg-accent selection:text-[#0F1B2E]">
      {/* 1. Cinematic Film Grain Overlay */}
      <Grain />

      {/* 2. Soft Gold Cursor Spotlight Glow (desktop only) */}
      <CursorSpotlight />

      {/* 3. Initial Assemble Loader (plays once, home only) */}
      {showLoader && <Loader onComplete={handleLoaderComplete} />}

      {/* 4. Edge Vertical Scroll Progress Indicator */}
      <ScrollProgress />

      {/* 5. Fixed Navigation Header */}
      <Navbar isHome={isHome} />

      {/* 6. Main Flow */}
      <main id="main" className="relative z-10 w-full overflow-x-clip">
        {isHome ? (
          <Home loaderComplete={loaderComplete} />
        ) : (
          <Suspense fallback={<div className="min-h-screen w-full" aria-hidden="true" />}>
            <CaseStudy key={route.slug} slug={route.slug} />
          </Suspense>
        )}
      </main>

      {/* 7. Footer */}
      <SectionDivider />
      <Footer />
    </div>
  );
}
