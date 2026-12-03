import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import LogoMark from './LogoMark';
import LanguageSwitch from './LanguageSwitch';
import ScrollProgress from './ScrollProgress';
import { Link } from '../router';
import { useLang } from '../i18n/LanguageContext';

const NAV_LINKS = [
  { key: 'home', href: '/#hero', sections: ['hero'] },
  { key: 'work', href: '/#work', sections: ['work'] },
  { key: 'services', href: '/#services', sections: ['services', 'process'] },
  { key: 'about', href: '/#about', sections: ['about', 'stack', 'journey'] },
  { key: 'contact', href: '/#contact', sections: ['contact'] },
];

const TRACKED = NAV_LINKS.flatMap((l) => l.sections.map((s) => [s, l.key]));

export default function Navbar({ isHome = true }) {
  const { t, isAr } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeLink, setActiveLink] = useState(isHome ? 'home' : 'work');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    if (!isHome) setActiveLink('work');
  }, [isHome]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setScrolled(currentScrollY > 80);

      // Hide on scroll down, show on scroll up
      setHidden(currentScrollY > lastScrollY.current && currentScrollY > 200);
      lastScrollY.current = currentScrollY;

      if (!isHome) return;

      // Active section detection
      for (const [section, key] of TRACKED) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 250 && rect.bottom >= 250) {
            setActiveLink(key);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  // Lock body scroll when mobile menu is open; close on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setMobileMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileMenuOpen]);

  const homeLinkProps = {
    to: '/#hero',
    'aria-label': t('nav.home_aria'),
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-accent focus:text-[#0F1B2E] focus:font-mono focus:text-xs focus:font-bold"
      >
        Skip to content
      </a>

      <header
        className={`fixed top-0 inset-x-0 z-40 transition-transform duration-300 ease-in-out ${
          hidden && !mobileMenuOpen ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled
            ? 'bg-bg/85 backdrop-blur-md border-b border-line py-3.5'
            : 'bg-transparent py-5 sm:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          {/* Start: Logo Mark */}
          <Link
            {...homeLinkProps}
            className="flex items-center group focus-ring rounded-lg min-h-[44px] min-w-[44px]"
          >
            <LogoMark size={36} className="w-9 h-9" />
          </Link>

          {/* Center: Desktop Navigation Links */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-6 lg:gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeLink === link.key;
              return (
                <Link
                  key={link.key}
                  to={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative font-mono text-xs uppercase tracking-[0.2em] transition-colors py-2 focus-ring ${
                    isActive ? 'text-accent font-bold' : 'text-muted hover:text-white'
                  } ${isAr ? 'text-sm' : ''}`}
                >
                  <span>{t(`nav.${link.key}`)}</span>
                  <span
                    className={`absolute bottom-0 start-0 h-[2px] bg-accent transition-all duration-300 ease-out ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* End: status + language + CTA */}
          <div className="hidden md:flex items-center gap-4 lg:gap-5">
            <div className="hidden xl:flex items-center gap-2 font-mono text-xs text-muted tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span>{t('status')}</span>
            </div>

            <LanguageSwitch />

            <Link
              to="/#contact"
              className="hidden lg:inline-flex px-4 py-2.5 min-h-[44px] items-center rounded-full border border-accent text-xs font-mono uppercase tracking-widest text-white hover:bg-accent hover:text-[#0F1B2E] transition-all duration-200 focus-ring whitespace-nowrap"
            >
              {t('nav.startProject')}
            </Link>
          </div>

          {/* Mobile: language + hamburger (≥44px touch targets) */}
          <div className="md:hidden flex items-center gap-2">
            <LanguageSwitch />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="text-white w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg focus-ring text-2xl"
              aria-label={t('nav.openMenu')}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <FiMenu />
            </button>
          </div>
        </div>
        <ScrollProgress />
      </header>

      {/* Mobile Fullscreen Menu Overlay (Navy Background) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.openMenu')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#0F1B2E] flex flex-col justify-between px-7 py-8 md:hidden overflow-y-auto"
          >
            {/* Top Bar inside Overlay: Logo & Close */}
            <div className="flex items-center justify-between pb-6 border-b border-line">
              <Link
                {...homeLinkProps}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center min-h-[44px] min-w-[44px]"
              >
                <LogoMark size={36} className="w-9 h-9" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center text-white text-2xl rounded-lg focus-ring"
                aria-label={t('nav.closeMenu')}
                autoFocus
              >
                <FiX />
              </button>
            </div>

            {/* Staggered Display Navigation Links */}
            <nav aria-label="Mobile" className="flex flex-col gap-4 my-auto py-6">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.key}
                  initial={{ opacity: 0, x: isAr ? 30 : -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.06, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`font-display text-4xl sm:text-5xl uppercase tracking-tight hover:text-accent transition-colors min-h-[44px] flex items-center ${
                      activeLink === link.key ? 'text-accent' : 'text-white'
                    }`}
                  >
                    {t(`nav.${link.key}`)}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.45 }}
              className="flex flex-col gap-4 border-t border-line pt-6 mt-auto"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 font-mono text-xs text-muted">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <span>{t('status')}</span>
                </div>
                <LanguageSwitch size="lg" />
              </div>

              {/* Primary Mobile CTA: Gold background with Navy text (>= 44px) */}
              <Link
                to="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3.5 min-h-[44px] flex items-center justify-center bg-accent text-[#0F1B2E] font-mono text-xs font-bold uppercase tracking-widest rounded-full hover:bg-white transition-colors shadow-lg shadow-accent/20"
              >
                {t('nav.startProject')}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
