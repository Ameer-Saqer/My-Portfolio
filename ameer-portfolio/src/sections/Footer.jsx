import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { profile } from '../data/content';
import LogoMark from '../components/LogoMark';
import { Link } from '../router';
import { useLang } from '../i18n/LanguageContext';
import { FiGithub, FiLinkedin, FiFacebook, FiInstagram, FiArrowUp } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const NAV = ['work', 'services', 'about', 'contact'];

export default function Footer() {
  const { t, tr } = useLang();
  const footerRef = useRef(null);
  const bigWordRef = useRef(null);

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) return undefined;

    const ctx = gsap.context(() => {
      if (bigWordRef.current) {
        gsap.to(bigWordRef.current, {
          y: -40,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true,
          },
        });
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const socials = [
    { name: 'LinkedIn', href: profile.socials.linkedin, icon: FiLinkedin },
    { name: 'WhatsApp', href: profile.socials.whatsapp, icon: FaWhatsapp },
    { name: 'GitHub', href: profile.socials.github, icon: FiGithub },
    { name: 'Instagram', href: profile.socials.instagram, icon: FiInstagram },
    { name: 'Facebook', href: profile.socials.facebook, icon: FiFacebook },
  ];

  return (
    <footer ref={footerRef} className="relative bg-bg-deep text-white pt-20 pb-10 px-5 sm:px-8 lg:px-14 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-line">
          {/* Brand + description */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <Link to="/#hero" className="flex items-center gap-3 group focus-ring rounded-lg" aria-label={t('nav.home_aria')}>
              <LogoMark size={36} className="w-9 h-9" />
              <span className="font-display text-2xl tracking-tight text-white" dir="ltr">
                {profile.brand}
                <span className="text-accent">.</span>
              </span>
            </Link>
            <p className="font-sans text-sm text-muted leading-relaxed max-w-sm">{t('footer.description')}</p>
            <p className="font-mono text-xs text-accent tracking-[0.2em] uppercase">{tr(profile.title)}</p>
          </div>

          {/* Navigation */}
          <nav aria-label={t('footer.navigate')} className="md:col-span-3">
            <h2 className="font-mono text-[11px] tracking-[0.22em] text-muted uppercase mb-4">{t('footer.navigate')}</h2>
            <ul className="flex flex-col gap-1">
              {NAV.map((key) => (
                <li key={key}>
                  <Link
                    to={`/#${key}`}
                    className="inline-flex min-h-[40px] items-center font-sans text-sm text-white hover:text-accent transition-colors focus-ring rounded-sm"
                  >
                    {t(`nav.${key}`)}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={profile.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center font-sans text-sm text-white hover:text-accent transition-colors focus-ring rounded-sm"
                >
                  {t('footer.cv')}
                </a>
              </li>
            </ul>
          </nav>

          {/* Connect */}
          <div className="md:col-span-4">
            <h2 className="font-mono text-[11px] tracking-[0.22em] text-muted uppercase mb-4">{t('footer.connect')}</h2>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-[40px] items-center font-sans text-sm text-white hover:text-accent transition-colors focus-ring rounded-sm mb-4"
              dir="ltr"
            >
              {profile.email}
            </a>
            <ul className="flex flex-wrap items-center gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      className="w-11 h-11 rounded-full border border-line flex items-center justify-center text-white/80 hover:text-[#0F1B2E] hover:bg-accent hover:border-accent transition-all duration-300 focus-ring"
                    >
                      <Icon className="text-base" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-6">
          <p className="font-mono text-xs text-muted tracking-wider">
            © {new Date().getFullYear()} {tr(profile.name)} — {t('footer.rights')}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="min-h-[44px] flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors group focus-ring px-3 py-2 rounded-full"
          >
            <span>{t('footer.backToTop')}</span>
            <span className="w-7 h-7 rounded-full border border-line group-hover:border-accent group-hover:bg-accent-soft flex items-center justify-center transition-colors">
              <FiArrowUp aria-hidden="true" className="text-xs transform group-hover:-translate-y-0.5 transition-transform text-white group-hover:text-accent" />
            </span>
          </button>
        </div>
      </div>

      {/* Huge faded AMEER wordmark cropped at the bottom edge */}
      <div
        ref={bigWordRef}
        aria-hidden="true"
        dir="ltr"
        className="pointer-events-none relative w-full overflow-hidden text-center mt-10 -mb-8 sm:-mb-14 opacity-[0.06] will-change-transform select-none"
      >
        <span className="font-display text-[26vw] leading-[0.7] uppercase tracking-tighter text-white inline-block">{profile.brand}</span>
      </div>
    </footer>
  );
}
