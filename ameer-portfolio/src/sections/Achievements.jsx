import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { achievements, profile } from '../data/content';
import { useCountUp } from '../hooks/useCountUp';
import { useLang } from '../i18n/LanguageContext';
import { FiArrowUpRight } from 'react-icons/fi';

export default function Achievements() {
  const { t, isAr } = useLang();
  const panelRef = useRef(null);
  const isInView = useInView(panelRef, { once: true, amount: 0.25 });
  const [hoveredRow, setHoveredRow] = useState(null);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  const certsCount = useCountUp(achievements.length, 1.4, isInView);

  return (
    <section aria-labelledby="achievements-title" className="relative py-20 sm:py-28 bg-bg px-5 sm:px-8 lg:px-14">
      <div
        ref={panelRef}
        className="max-w-7xl mx-auto rounded-3xl bg-surface border border-[rgba(212,175,55,0.25)] p-6 sm:p-10 lg:p-16 relative overflow-hidden shadow-[0_0_50px_rgba(212,175,55,0.06)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -start-24 w-96 h-96 rounded-full opacity-60"
          style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.14) 0%, transparent 70%)' }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Start Column */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <span className="font-mono text-xs tracking-[0.22em] text-accent uppercase mb-4">{t('achievements.eyebrow')}</span>

            <h2 id="achievements-title" className="font-display heading-display text-4xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight mb-8">
              {t('achievements.titleA')}
              <br />
              <span className="text-accent">{t('achievements.titleB')}</span>
              <span className="text-accent ms-1">.</span>
            </h2>

            {/* Laurel Wreath with animated branches */}
            <div className="relative my-4 flex items-center justify-center w-full max-w-[340px] sm:max-w-[360px] h-[200px]">
              <svg viewBox="0 0 340 200" className="absolute inset-0 w-full h-full text-white/80 pointer-events-none" fill="none" aria-hidden="true">
                <motion.path
                  d="M85,180 C30,165 20,75 60,25"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={isInView ? { pathLength: 1 } : {}}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                />
                <motion.path
                  d="M255,180 C310,165 320,75 280,25"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={isInView ? { pathLength: 1 } : {}}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                />
              </svg>

              <div className="flex flex-col items-center justify-center z-10 px-4 text-center">
                <span className="font-display text-6xl sm:text-7xl text-white tracking-tight leading-none">{certsCount}</span>
                <span className="font-mono text-xs tracking-[0.2em] text-accent font-semibold uppercase mt-2.5">{t('achievements.earned')}</span>
              </div>
            </div>

            <p className="font-sans text-sm text-muted leading-relaxed mt-4 max-w-sm">
              <span className="inline-block w-2 h-2 rounded-full bg-teal me-2 align-middle" aria-hidden="true" />
              {t('achievements.note')}
            </p>

            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white hover:text-accent transition-colors mt-6 group min-h-[44px] focus-ring rounded-sm"
            >
              <span>{t('achievements.linkedin')}</span>
              <FiArrowUpRight aria-hidden="true" className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* End Column: Numbered List */}
          <div className="lg:col-span-7 flex flex-col">
            <span className="font-mono text-xs tracking-[0.22em] text-accent uppercase mb-6">{t('achievements.selected')}</span>

            <ul className="flex flex-col divide-y divide-line">
              {achievements.map((item, index) => {
                const isHovered = hoveredRow === index;
                const isClickable = !!item.url;
                const RowTag = isClickable ? motion.a : motion.div;
                const accentText = item.ai ? 'text-teal' : 'text-accent';
                const shift = isHovered && isClickable ? (isAr ? -12 : 12) : 0;

                return (
                  <li key={item.id}>
                    <RowTag
                      href={item.url || undefined}
                      target={isClickable ? '_blank' : undefined}
                      rel={isClickable ? 'noopener noreferrer' : undefined}
                      aria-label={isClickable ? `${t('achievements.verify')}: ${item.title} — ${item.sub}` : undefined}
                      initial={{ opacity: 0, x: isAr ? -40 : 40 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.7, delay: 0.15 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      onMouseEnter={() => setHoveredRow(index)}
                      onMouseLeave={() => setHoveredRow(null)}
                      className={`py-5 flex items-center justify-between group ${isClickable ? 'cursor-pointer focus-ring rounded-md' : 'cursor-default'} transition-transform duration-300`}
                      style={{ transform: `translateX(${shift}px)` }}
                    >
                      <div className="flex items-baseline gap-4 sm:gap-6 min-w-0 pe-4">
                        <span className={`font-mono text-xs ${accentText} opacity-80 group-hover:opacity-100 font-bold transition-opacity flex-shrink-0`}>
                          {item.id}
                        </span>
                        <div className="min-w-0" lang="en">
                          <h3 className="font-sans text-sm sm:text-base font-semibold text-white/90 group-hover:text-white transition-colors truncate">
                            {item.title}
                          </h3>
                          <span className="font-mono text-xs text-muted tracking-wide block truncate">{item.sub}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 w-20 justify-end flex-shrink-0">
                        <span className={`font-mono text-xs ${accentText} tracking-wider font-semibold text-end`}>{item.year}</span>
                        <FiArrowUpRight
                          aria-hidden="true"
                          className={`w-4 h-4 ${accentText} transition-all duration-300 flex-shrink-0 ${
                            item.url ? (isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-1') : 'opacity-0'
                          }`}
                        />
                      </div>
                    </RowTag>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
