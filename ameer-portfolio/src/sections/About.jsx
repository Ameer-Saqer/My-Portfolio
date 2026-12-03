import React, { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '../components/SectionLabel';
import Reveal from '../components/Reveal';
import { profile, educationItems, creativeToolkitPills } from '../data/content';
import { useLang } from '../i18n/LanguageContext';
import { HiArrowDown } from 'react-icons/hi';
import {
  Html5Icon,
  Css3Icon,
  JsIcon,
  ReactIcon,
  TailwindIcon,
  GithubIcon,
} from '../components/TechIcons';

gsap.registerPlugin(ScrollTrigger);

const TILES = [
  { name: 'HTML5', icon: Html5Icon },
  { name: 'CSS3', icon: Css3Icon },
  { name: 'JavaScript', icon: JsIcon },
  { name: 'React', icon: ReactIcon },
  { name: 'Tailwind CSS', icon: TailwindIcon },
  { name: 'GitHub', icon: GithubIcon },
];

export default function About() {
  const { t, tr, lang } = useLang();
  const sectionRef = useRef(null);
  const quoteCardRef = useRef(null);
  const paragraphRef = useRef(null);
  const wordsRef = useRef([]);

  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const aboutWords = tr(profile.about).split(' ');

  useEffect(() => {
    wordsRef.current = wordsRef.current.slice(0, aboutWords.length);
    const words = wordsRef.current.filter(Boolean);

    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) {
      words.forEach((w) => {
        w.style.color = '#ffffff';
        w.style.opacity = '1';
      });
      return undefined;
    }

    const ctx = gsap.context(() => {
      // Scroll-scrubbed word-by-word color reveal (ends fully opaque white)
      if (paragraphRef.current && words.length > 0) {
        gsap.fromTo(
          words,
          { color: '#AEB8C9', opacity: 0.85 },
          {
            color: '#ffffff',
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: paragraphRef.current,
              start: 'top 85%',
              end: 'bottom 55%',
              scrub: 0.5,
            },
          },
        );
      }

      // Parallax float on the Quote Card (desktop only)
      if (quoteCardRef.current && window.innerWidth >= 1024) {
        gsap.to(quoteCardRef.current, {
          y: -40,
          ease: 'none',
          scrollTrigger: {
            trigger: quoteCardRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
    // Re-run when the language (and therefore the word list) changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  return (
    <section id="about" ref={sectionRef} className="relative py-24 sm:py-32 bg-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">
        <SectionLabel label={t('about.label')} />

        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 pb-8 border-b border-line items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-display heading-display text-[clamp(2.6rem,7vw,6.2rem)] uppercase text-white tracking-tight">
                {t('about.titleA')}
                <br />
                <span className="text-accent">{t('about.titleB')}</span>
                <span className="text-accent ms-1">.</span>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5" ref={paragraphRef}>
            <p className="font-sans text-sm sm:text-base leading-relaxed">
              {aboutWords.map((word, i) => (
                <span
                  key={`${lang}-${i}`}
                  ref={(el) => (wordsRef.current[i] = el)}
                  className="inline-block me-1 transition-colors"
                  style={{ color: '#AEB8C9', opacity: 0.85 }}
                >
                  {word}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* 3-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Column 1: Approach */}
          <div className="lg:col-span-4 flex flex-col">
            <h3 className="font-mono text-xs tracking-[0.25em] text-accent uppercase mb-5">{t('about.approach')}</h3>
            <div className="flex flex-col gap-4 border-s-2 border-accent/60 ps-5">
              {profile.approach.map((line, i) => (
                <p
                  key={i}
                  className={`font-sans leading-relaxed ${i === 0 ? 'text-lg sm:text-xl text-white font-semibold' : 'text-sm sm:text-base text-muted'}`}
                >
                  {tr(line)}
                </p>
              ))}
            </div>

            <a
              href={profile.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 self-start inline-flex items-center gap-3 min-h-[44px] font-mono text-xs uppercase tracking-widest text-white hover:text-accent transition-colors focus-ring rounded-full"
            >
              <span className="w-10 h-10 rounded-full border border-accent flex items-center justify-center group-hover:bg-accent-soft transition-colors">
                <HiArrowDown aria-hidden="true" className="text-accent group-hover:translate-y-0.5 transition-transform" />
              </span>
              <span>{t('about.downloadCv')}</span>
            </a>
          </div>

          {/* Column 2: Education, toolkit, tech */}
          <div className="lg:col-span-4 flex flex-col gap-10">
            <div>
              <h3 className="font-mono text-xs tracking-[0.25em] text-accent uppercase mb-4">{t('about.education')}</h3>
              <ul className="flex flex-col divide-y divide-line">
                {educationItems.map((item) => (
                  <li key={tr(item.title)} className="py-3 flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-sans text-sm font-semibold text-white">{tr(item.title)}</h4>
                      <p className="font-mono text-xs text-muted mt-0.5">{tr(item.sub)}</p>
                    </div>
                    <span className="font-mono text-xs text-accent font-semibold whitespace-nowrap pt-1" dir="ltr">
                      {item.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs tracking-[0.25em] text-accent uppercase mb-4">{t('about.toolkit')}</h3>
              <ul className="flex flex-wrap gap-2">
                {creativeToolkitPills.map((pill, idx) => (
                  <motion.li
                    key={typeof pill === 'string' ? pill : pill.en}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.1 + idx * 0.04, duration: 0.4 }}
                    className="px-3.5 py-1.5 rounded-full border border-line bg-surface/50 font-mono text-xs tracking-wider text-white uppercase transition-colors duration-200 hover:bg-accent hover:text-[#0F1B2E] hover:border-accent cursor-default select-none"
                  >
                    {tr(pill)}
                  </motion.li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs tracking-[0.25em] text-accent uppercase mb-4">{t('about.tiles')}</h3>
              <ul className="grid grid-cols-6 gap-3 max-w-[360px]">
                {TILES.map((tile) => {
                  const Icon = tile.icon;
                  return (
                    <li
                      key={tile.name}
                      title={tile.name}
                      className="aspect-square max-w-[48px] rounded-xl bg-surface border border-line flex items-center justify-center text-white/80 hover:text-accent hover:border-accent transition-all duration-300 transform hover:-translate-y-1 group"
                    >
                      <Icon className="w-5 h-5 transition-transform group-hover:scale-110" aria-hidden="true" />
                      <span className="sr-only">{tile.name}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Column 3: Quote Card — Solid Gold with Navy Text */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <motion.figure
              ref={quoteCardRef}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[340px] rounded-2xl bg-accent text-[#0F1B2E] p-8 sm:p-10 shadow-2xl shadow-accent/20 flex flex-col justify-between min-h-[400px] select-none border border-[#0F1B2E]/15"
            >
              <blockquote>
                <span aria-hidden="true" className="font-serif text-7xl leading-none text-[#0F1B2E]/60 block select-none">
                  “
                </span>
                <p className="font-serif italic text-2xl sm:text-[1.65rem] font-medium text-[#0F1B2E] tracking-normal leading-snug mt-3">
                  {t('about.quote')}
                </p>
              </blockquote>

              <figcaption className="pt-8 border-t border-[#0F1B2E]/25 mt-8 flex flex-col">
                <span className="font-script text-4xl sm:text-5xl text-[#0F1B2E] ltr:-rotate-3 select-none mb-2">
                  {t('about.signature')}
                </span>
                <span className="font-mono text-xs tracking-[0.25em] text-[#0F1B2E]/85 uppercase font-semibold" dir="ltr">
                  UI/UX · FRONT-END · REACT
                </span>
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
}
