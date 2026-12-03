import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { caseStudyProjects, getLiveUrl, getRepoUrl } from '../data/content';
import { Link } from '../router';
import { useLang } from '../i18n/LanguageContext';
import KindBadge from '../components/KindBadge';
import SectionLabel from '../components/SectionLabel';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi';

const EASE = [0.16, 1, 0.3, 1];

function hostOf(url) {
  try {
    return new URL(url).host;
  } catch {
    return '';
  }
}

/** Screenshot inside a minimal browser frame; tall pages scroll inside the frame. */
function BrowserFrame({ screen, url, label, tall = true, priority = false }) {
  const { tr } = useLang();
  const caption = tr(screen.caption);
  const scrolls = tall && !screen.contain && screen.h / screen.w > 0.9;

  return (
    <figure className="flex flex-col gap-3">
      <div className="rounded-2xl overflow-hidden border border-white/10 bg-navy-deep shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
        <div className="flex items-center gap-3 px-4 h-10 bg-surface border-b border-white/10" dir="ltr">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-accent/70" />
          </span>
          <span className="flex-1 truncate text-center font-mono text-[11px] text-muted">{url || label}</span>
        </div>
        <div
          className={scrolls ? 'max-h-[70vh] overflow-y-auto overscroll-contain focus-ring' : ''}
          {...(scrolls ? { tabIndex: 0, 'data-lenis-prevent': true, role: 'region', 'aria-label': caption } : {})}
        >
          <img
            src={screen.src}
            alt={`${label} — ${caption}`}
            width={screen.w}
            height={screen.h}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className={`w-full h-auto block ${screen.contain ? 'max-h-[70vh] object-contain mx-auto' : ''}`}
          />
        </div>
      </div>
      <figcaption className="font-mono text-xs tracking-[0.18em] text-muted uppercase">{caption}</figcaption>
    </figure>
  );
}

/** Mobile screenshot inside a slim phone frame. */
function PhoneFrame({ screen, label }) {
  const { tr } = useLang();
  const caption = tr(screen.caption);
  return (
    <figure className="flex-shrink-0 w-[68vw] max-w-[300px] md:w-auto md:max-w-[320px] mx-auto snap-center flex flex-col gap-3">
      <div className="rounded-[2rem] p-2 bg-surface border border-white/10 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
        <div className="rounded-[1.5rem] overflow-hidden bg-navy-deep">
          <img
            src={screen.src}
            alt={`${label} — ${caption}`}
            width={screen.w}
            height={screen.h}
            loading="lazy"
            decoding="async"
            className="w-full h-auto block"
          />
        </div>
      </div>
      <figcaption className="font-mono text-xs tracking-[0.18em] text-muted uppercase text-center">{caption}</figcaption>
    </figure>
  );
}

function NarrativeRow({ label, children, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.7, ease: EASE }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-10 py-8 sm:py-10 border-t border-line-ink first:border-t-0"
    >
      <h2 className="lg:col-span-4 flex items-baseline gap-3 font-mono text-xs tracking-[0.22em] text-gold-label uppercase font-bold">
        <span dir="ltr">{String(index).padStart(2, '0')}</span>
        <span>{label}</span>
      </h2>
      <div className="lg:col-span-8 font-sans text-base sm:text-lg text-ink leading-relaxed">{children}</div>
    </motion.div>
  );
}

export default function CaseStudy({ slug }) {
  const { t, tr } = useLang();
  const index = caseStudyProjects.findIndex((p) => p.slug === slug);
  const project = caseStudyProjects[index];

  // Title + description per project and language
  useEffect(() => {
    const meta = document.querySelector('meta[name="description"]');
    if (!project) {
      document.title = `${t('caseStudy.notFoundTitle')} | Ameer Saqer`;
      return;
    }
    document.title = `${tr(project.shortTitle)} — ${t('meta.caseTitle')}`;
    if (meta) meta.setAttribute('content', tr(project.caseStudy.overview));
    const id = setTimeout(() => ScrollTrigger.refresh(), 200);
    return () => clearTimeout(id);
  }, [project, t, tr]);

  if (!project) {
    return (
      <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-5 pt-32 pb-20 bg-bg">
        <h1 className="font-display heading-display text-5xl sm:text-6xl uppercase text-white mb-4">{t('caseStudy.notFoundTitle')}</h1>
        <p className="font-sans text-muted mb-8">{t('caseStudy.notFoundText')}</p>
        <Link
          to="/#work"
          className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-full bg-accent text-[#0F1B2E] font-mono text-xs uppercase tracking-widest font-bold focus-ring"
        >
          {t('caseStudy.back')}
        </Link>
      </section>
    );
  }

  const cs = project.caseStudy;
  const live = getLiveUrl(project);
  const repo = getRepoUrl(project);
  const next = caseStudyProjects[(index + 1) % caseStudyProjects.length];
  const title = tr(project.title);
  const frameUrl = live ? hostOf(live) : tr(project.shortTitle);

  const narrative = [
    ['goal', cs.goal],
    ['whatIDid', cs.whatIDid],
    ['design', cs.design],
    ['uiux', cs.uiux],
    ['development', cs.development],
  ].filter(([, value]) => value);

  const desktopAll = cs.screens.filter((s) => s.device !== 'mobile');
  const mobileScreens = cs.screens.filter((s) => s.device === 'mobile');
  const [heroScreen, ...desktopScreens] = desktopAll;

  return (
    <article>
      {/* 1–2. Header: overview, type, role */}
      <header className="relative bg-bg pt-28 sm:pt-36 pb-14 sm:pb-20 px-5 sm:px-8 lg:px-14 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 end-[-10%] w-[640px] h-[640px] rounded-full opacity-70"
          style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 65%)' }}
        />
        <div className="relative max-w-7xl mx-auto">
          <Link
            to="/#work"
            className="group inline-flex items-center gap-2 min-h-[44px] font-mono text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors focus-ring rounded-sm mb-8"
          >
            <HiArrowNarrowLeft aria-hidden="true" className="text-base flip-rtl transition-transform group-hover:-translate-x-1 rtl:group-hover:translate-x-1" />
            <span>{t('caseStudy.back')}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="font-mono text-xs tracking-[0.25em] text-accent uppercase font-bold">
              {t('caseStudy.caseStudy')} <span dir="ltr">{String(index + 1).padStart(2, '0')}</span>
            </span>
            <KindBadge kind={project.kind} tone="dark" />
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="font-display heading-display text-[clamp(2.8rem,8vw,7rem)] uppercase text-white tracking-tight max-w-5xl"
          >
            {title}
            <span className="text-accent ms-1">.</span>
          </motion.h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10">
            <div className="lg:col-span-7">
              <h2 className="font-mono text-[11px] tracking-[0.22em] text-muted uppercase mb-3">{t('caseStudy.overview')}</h2>
              <p className="font-sans text-base sm:text-lg text-white/90 leading-relaxed">{tr(cs.overview)}</p>

              {(live || repo) && (
                <div className="flex flex-wrap gap-3 mt-8">
                  {live && (
                    <a
                      href={live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2.5 px-6 py-3 min-h-[48px] rounded-full bg-accent text-[#0F1B2E] font-mono text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors focus-ring"
                    >
                      <span>{t('caseStudy.visitLive')}</span>
                      <FiArrowUpRight aria-hidden="true" className="text-base" />
                    </a>
                  )}
                  {repo && (
                    <a
                      href={repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[48px] rounded-full border border-accent/60 text-white font-mono text-xs uppercase tracking-widest font-bold hover:bg-accent-soft transition-colors focus-ring"
                    >
                      <FiGithub aria-hidden="true" className="text-base" />
                      <span>{t('caseStudy.viewSource')}</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            <dl className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-8 border-t border-line">
              {[
                ['type', tr(project.category)],
                ['role', tr(project.role)],
                ['year', project.year],
              ].filter(([, value]) => value).map(([key, value]) => (
                <div key={key} className="py-4 border-b border-line">
                  <dt className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase mb-1">{t(`caseStudy.${key}`)}</dt>
                  <dd className="font-sans text-sm sm:text-base font-semibold text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {heroScreen && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: EASE }}
              className="mt-14 sm:mt-20"
            >
              <BrowserFrame screen={heroScreen} url={frameUrl} label={title} priority />
            </motion.div>
          )}
        </div>
      </header>

      {/* 3–7. Goal, what I did, design, UI/UX, development */}
      {narrative.length > 0 && (
        <section className="bg-silver text-ink py-16 sm:py-24 px-5 sm:px-8 lg:px-14">
          <div className="max-w-7xl mx-auto">
            {narrative.map(([key, value], i) => (
              <NarrativeRow key={key} label={t(`caseStudy.${key}`)} index={i + 1}>
                <p>{tr(value)}</p>
              </NarrativeRow>
            ))}
          </div>
        </section>
      )}

      {/* 8. Screens */}
      {(desktopScreens.length > 0 || mobileScreens.length > 0) && (
        <section className="bg-bg-deep py-16 sm:py-24 px-5 sm:px-8 lg:px-14">
          <div className="max-w-7xl mx-auto">
            <SectionLabel label={t('caseStudy.screens')} />

            {desktopScreens.length > 0 && (
              <div className="mb-16 last:mb-0">
                <h3 className="font-mono text-xs tracking-[0.22em] text-accent uppercase font-bold mb-2">{t('caseStudy.screensDesktop')}</h3>
                <p className="font-sans text-sm text-muted mb-8">{t('caseStudy.screensNote')}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                  {desktopScreens.map((screen) => (
                    <BrowserFrame key={screen.src} screen={screen} url={frameUrl} label={title} />
                  ))}
                </div>
              </div>
            )}

            {mobileScreens.length > 0 && (
              <div>
                <h3 className="font-mono text-xs tracking-[0.22em] text-accent uppercase font-bold mb-8">{t('caseStudy.screensMobile')}</h3>
                <div className="flex gap-6 sm:gap-8 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 -mx-5 px-5 sm:mx-0 sm:px-0 md:grid md:grid-cols-3 md:overflow-visible">
                  {mobileScreens.map((screen) => (
                    <PhoneFrame key={screen.src} screen={screen} label={title} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 9–10. Technologies + outcome */}
      <section className="bg-silver text-ink py-16 sm:py-24 px-5 sm:px-8 lg:px-14">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className={cs.outcome ? 'lg:col-span-5' : 'lg:col-span-12'}>
            <h2 className="font-mono text-xs tracking-[0.22em] text-gold-label uppercase font-bold mb-5">{t('caseStudy.tech')}</h2>
            <ul className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <li key={tech} className="px-4 py-2 rounded-full border border-line-ink bg-white font-mono text-xs tracking-wider text-ink">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
          {cs.outcome && (
            <div className="lg:col-span-7">
              <h2 className="font-mono text-xs tracking-[0.22em] text-gold-label uppercase font-bold mb-5">{t('caseStudy.outcome')}</h2>
              <p className="font-display heading-display text-[clamp(1.6rem,3vw,2.5rem)] uppercase text-ink tracking-tight">{tr(cs.outcome)}</p>
            </div>
          )}
        </div>
      </section>

      {/* 11. Next project */}
      {next && next.slug !== project.slug && (
        <section className="bg-bg px-5 sm:px-8 lg:px-14 py-16 sm:py-20">
          <div className="max-w-7xl mx-auto">
            <Link
              to={`/work/${next.slug}`}
              className="group grid grid-cols-1 md:grid-cols-12 gap-6 items-center rounded-3xl border border-line hover:border-accent bg-surface p-5 sm:p-8 transition-colors duration-500 focus-ring"
            >
              <div className="md:col-span-7 flex flex-col gap-3">
                <span className="font-mono text-xs tracking-[0.25em] text-accent uppercase font-bold">{t('caseStudy.next')}</span>
                <span className="font-display heading-display text-[clamp(2.2rem,5vw,4.5rem)] uppercase text-white tracking-tight group-hover:text-accent transition-colors">
                  {tr(next.title)}
                </span>
                <span className="font-mono text-xs text-muted tracking-wider uppercase">
                  {[tr(next.category), next.year].filter(Boolean).join(' · ')}
                </span>
              </div>
              <div className="md:col-span-5 relative rounded-2xl overflow-hidden aspect-[16/10] bg-navy-deep">
                <img
                  src={next.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width="820"
                  height="820"
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${next.isMockup ? 'object-center' : 'object-top'}`}
                />
                <span className="absolute bottom-4 end-4 w-12 h-12 rounded-full bg-accent text-[#0F1B2E] flex items-center justify-center">
                  <HiArrowNarrowRight aria-hidden="true" className="text-xl flip-rtl" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* 12. Contact CTA */}
      <section className="bg-bg-deep px-5 sm:px-8 lg:px-14 py-20 sm:py-28 text-center">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="font-display heading-display text-[clamp(2.4rem,6vw,5rem)] uppercase text-white tracking-tight">
            {t('caseStudy.ctaTitle')}
          </h2>
          <p className="font-sans text-base text-muted mt-4 mb-8 max-w-xl">{t('caseStudy.ctaText')}</p>
          <Link
            to="/#contact"
            className="group inline-flex items-center gap-3 px-8 py-4 min-h-[48px] rounded-full bg-accent text-[#0F1B2E] font-mono text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors focus-ring shadow-lg shadow-accent/25"
          >
            <span>{t('caseStudy.ctaButton')}</span>
            <HiArrowNarrowRight aria-hidden="true" className="text-base flip-rtl transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </Link>
        </div>
      </section>
    </article>
  );
}
