import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import SectionLabel from '../components/SectionLabel';
import KindBadge from '../components/KindBadge';
import Reveal from '../components/Reveal';
import { Link, navigate } from '../router';
import { useLang } from '../i18n/LanguageContext';
import { featuredProjects, otherProjects, getLiveUrl, getRepoUrl } from '../data/content';
import { FiArrowUpRight, FiGithub, FiExternalLink } from 'react-icons/fi';
import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi';

const EASE = [0.16, 1, 0.3, 1];

/* ------------------------------------------------------------------ */
/* Featured case-study card (Premium Silver section)                  */
/* ------------------------------------------------------------------ */
function FeaturedCard({ project, index }) {
  const { t, tr } = useLang();
  const live = getLiveUrl(project);
  const caseUrl = `/work/${project.slug}`;
  const imageEnd = index % 2 === 1; // alternate image side for editorial rhythm

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.8, ease: EASE }}
      className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center rounded-3xl bg-silver-card border border-line-ink p-4 sm:p-6 lg:p-8 shadow-[0_1px_0_rgba(15,27,46,0.04),0_24px_60px_-30px_rgba(15,27,46,0.35)] hover:border-gold-ink/40 transition-colors duration-500"
    >
      {/* Image */}
      <Link
        to={caseUrl}
        tabIndex={-1}
        aria-hidden="true"
        className={`relative block lg:col-span-7 rounded-2xl overflow-hidden bg-navy-deep aspect-[16/11] ${imageEnd ? 'lg:order-2' : ''}`}
      >
        <img
          src={project.image}
          alt=""
          width="820"
          height="820"
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03] ${
            project.isMockup ? 'object-center scale-[1.12] group-hover:scale-[1.15]' : 'object-top'
          }`}
        />
        <div aria-hidden="true" className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-deep/80 to-transparent" />
        <span
          aria-hidden="true"
          className="absolute bottom-3 end-4 font-display text-5xl sm:text-6xl text-white/95 leading-none"
          dir="ltr"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </Link>

      {/* Details */}
      <div className="lg:col-span-5 flex flex-col items-start gap-4 px-1 sm:px-2 pb-2 lg:pb-0">
        <div className="flex flex-wrap items-center gap-2">
          <KindBadge kind={project.kind} tone="light" />
          <span className="font-mono text-xs tracking-[0.14em] text-ink-muted uppercase">
            {[tr(project.category), project.year].filter(Boolean).join(' · ')}
          </span>
        </div>

        <h3 className="font-display heading-display text-[clamp(1.9rem,3.4vw,2.9rem)] uppercase text-ink tracking-tight">
          <Link to={caseUrl} className="focus-ring-light rounded-sm hover:text-gold-ink transition-colors">
            {tr(project.title)}
          </Link>
        </h3>

        <p className="font-sans text-sm sm:text-base text-ink-muted leading-relaxed">{tr(project.description)}</p>

        <dl className="w-full border-t border-line-ink pt-4 grid gap-1">
          <dt className="font-mono text-[11px] tracking-[0.2em] text-gold-label uppercase font-bold">{t('work.role')}</dt>
          <dd className="font-sans text-sm font-semibold text-ink">{tr(project.role)}</dd>
        </dl>

        <ul className="flex flex-wrap gap-1.5" aria-label={t('caseStudy.tech')}>
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="px-2.5 py-1 rounded-full border border-line-ink bg-white font-mono text-[11px] tracking-wider text-ink"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            to={caseUrl}
            className="group/btn inline-flex items-center gap-2.5 px-6 py-3 min-h-[48px] rounded-full bg-ink text-white font-mono text-xs uppercase tracking-widest font-bold hover:bg-accent hover:text-ink transition-colors duration-300 focus-ring-light"
          >
            <span>{t('work.viewCase')}</span>
            <HiArrowNarrowRight aria-hidden="true" className="text-base flip-rtl transition-transform group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1" />
          </Link>
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 min-h-[48px] rounded-full font-mono text-xs uppercase tracking-widest font-bold text-ink hover:text-gold-label transition-colors focus-ring-light"
            >
              <span>{t('work.livePreview')}</span>
              <FiArrowUpRight aria-hidden="true" className="text-base" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/* Compact navy card for the "More projects" slider                   */
/* (keeps the original tall-screenshot auto-scroll + tilt behaviour)   */
/* ------------------------------------------------------------------ */
function ProjectCard({ project, isHoveredSibling, onHoverStart, onHoverEnd }) {
  const { t, tr } = useLang();
  const [isHovered, setIsHovered] = useState(false);
  const [isTapped, setIsTapped] = useState(false);
  const cardRef = useRef(null);
  const imgRef = useRef(null);
  const [scrollDistance, setScrollDistance] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const live = getLiveUrl(project);
  const repo = getRepoUrl(project);
  const primaryUrl = live || repo;
  const caseUrl = project.caseStudy ? `/work/${project.slug}` : '';
  const isScrolling = (isHovered || isTapped) && project.isTall;

  // Calculate vertical travel for tall screenshots
  useEffect(() => {
    if (project.isTall && imgRef.current) {
      const img = imgRef.current;
      const updateDistance = () => {
        const h = img.naturalHeight || img.offsetHeight;
        const containerH = 260;
        if (h > containerH * 1.2) {
          const ratio = img.offsetWidth / (img.naturalWidth || 1);
          setScrollDistance(Math.max(0, h * ratio - containerH));
        }
      };
      if (img.complete) updateDistance();
      img.onload = updateDistance;
    }
  }, [project.isTall]);

  const handleMouseMove = (e) => {
    if (!cardRef.current || window.innerWidth < 1024 || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width;
    const normY = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (normY - 0.5) * -6, y: (normX - 0.5) * 6 });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsTapped(false);
    setTilt({ x: 0, y: 0 });
    onHoverEnd?.();
  };

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: isHoveredSibling ? 0.6 : 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      onClick={(e) => {
        // Whole card opens the project (links inside handle themselves)
        if (e.target.closest('a')) return;
        if (caseUrl) navigate(caseUrl);
        else if (primaryUrl) window.open(primaryUrl, '_blank', 'noopener,noreferrer');
      }}
      onMouseEnter={() => {
        setIsHovered(true);
        onHoverStart?.();
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: isHovered ? 'transform 0.15s ease-out' : 'transform 0.5s ease-out',
      }}
      className={`group relative flex-shrink-0 w-[84vw] sm:w-[360px] lg:w-[400px] rounded-2xl bg-surface border border-line p-4 transition-colors duration-500 hover:border-accent select-none flex flex-col justify-between overflow-hidden ${primaryUrl || caseUrl ? 'cursor-pointer' : ''}`}
    >
      {/* Image */}
      <div className="relative w-full h-[230px] sm:h-[260px] rounded-xl overflow-hidden bg-navy-deep/70 mb-4">
        <div className="absolute top-3 start-3 z-10">
          <KindBadge kind={project.kind} tone="dark" />
        </div>

        <div
          className="w-full h-full overflow-hidden relative"
          onClick={(e) => {
            // On touch screens, tapping a tall screenshot scrolls it instead of opening the project
            if (project.isTall && (window.innerWidth < 1024 || window.matchMedia('(pointer: coarse)').matches)) {
              e.stopPropagation();
              setIsTapped((prev) => !prev);
            }
          }}
        >
          <img
            ref={imgRef}
            src={project.image}
            alt={tr(project.imageAlt) || tr(project.title)}
            width="820"
            height="820"
            loading="lazy"
            decoding="async"
            draggable="false"
            className={`w-full block transition-all duration-700 ease-out filter grayscale contrast-[1.05] group-hover:grayscale-0 ${
              isTapped ? 'grayscale-0' : ''
            } ${project.isMockup ? 'scale-[1.18] object-cover object-center' : 'object-cover object-top'} ${
              !project.isTall ? 'h-full group-hover:scale-105' : ''
            }`}
            style={{
              transform:
                project.isTall && isScrolling && scrollDistance > 0
                  ? `translateY(-${Math.min(scrollDistance, 750)}px)`
                  : 'translateY(0px)',
              transitionDuration: isScrolling && project.isTall ? '8s' : '0.8s',
              transitionTimingFunction: isScrolling ? 'linear' : 'ease-out',
            }}
          />
        </div>
        <div className="absolute inset-0 bg-navy-deep/20 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />
      </div>

      {/* Info */}
      <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-2xl sm:text-3xl text-white/40 group-hover:text-accent transition-colors duration-300" dir="ltr">
              {project.id}
            </span>
            <div className="flex flex-col">
              <h4 className="font-sans font-bold text-sm sm:text-base text-white uppercase tracking-tight leading-tight">
                {caseUrl ? (
                  <Link to={caseUrl} className="focus-ring rounded-sm hover:text-accent transition-colors">
                    {tr(project.title)}
                  </Link>
                ) : primaryUrl ? (
                  <a
                    href={primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring rounded-sm hover:text-accent transition-colors"
                  >
                    {tr(project.title)}
                  </a>
                ) : (
                  tr(project.title)
                )}
              </h4>
              <span className="font-mono text-xs tracking-wider text-accent/90 mt-1">
                {[tr(project.category), project.year].filter(Boolean).join(' / ')}
              </span>
            </div>
          </div>

          <div aria-hidden="true" className="w-9 h-9 rounded-full border border-line group-hover:border-accent group-hover:bg-accent flex items-center justify-center transition-all duration-300 flex-shrink-0">
            <FiArrowUpRight className="text-white group-hover:text-[#0F1B2E] transition-all duration-300 transform group-hover:rotate-45 flip-rtl" />
          </div>
        </div>

        <p className="font-sans text-xs text-muted leading-relaxed line-clamp-2 mt-1">{tr(project.description)}</p>

        <div className="flex items-center justify-between pt-3 mt-2 border-t border-line/50">
          <span className="font-mono text-xs uppercase tracking-widest text-dim group-hover:text-muted transition-colors">
            {live ? t('work.livePreview') : repo ? t('work.sourceCode') : ''}
          </span>

          <div className="flex items-center gap-1">
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-accent p-2 min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors focus-ring rounded-full"
                aria-label={`${t('work.livePreview')} — ${tr(project.title)}`}
              >
                <FiExternalLink className="text-base" />
              </a>
            )}
            {repo && (
              <a
                href={repo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-accent p-2 min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors focus-ring rounded-full"
                aria-label={`${t('work.sourceCode')} — ${tr(project.title)}`}
              >
                <FiGithub className="text-base" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* Outline-circle arrow. aria-disabled (not disabled) keeps keyboard focus at the ends. */
function SliderButton({ label, enabled, onClick, icon: Icon }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-disabled={!enabled}
      onClick={enabled ? onClick : undefined}
      className={`w-11 h-11 rounded-full border border-ink/25 flex items-center justify-center text-ink transition-all duration-300 focus-ring-light ${
        enabled ? 'hover:bg-accent hover:border-accent' : 'opacity-35'
      }`}
    >
      <Icon aria-hidden="true" className="text-lg flip-rtl" />
    </button>
  );
}

export default function Work() {
  const { t, isAr } = useLang();
  const [hoveredCardId, setHoveredCardId] = useState(null);

  const sliderRef = useRef(null);
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const [isDragging, setIsDragging] = useState(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  // scrollLeft runs negative in RTL, so compare absolute distances
  const updateEdges = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;
    const pos = Math.abs(el.scrollLeft);
    setCanPrev(pos > 4);
    setCanNext(pos + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateEdges();
    const observer = new ResizeObserver(updateEdges);
    observer.observe(sliderRef.current);
    return () => observer.disconnect();
  }, [updateEdges, isAr]);

  // Move by one card; dir is 1 for next, -1 for previous in reading order
  const slide = (dir) => {
    const el = sliderRef.current;
    if (!el?.firstElementChild) return;
    const step = el.firstElementChild.offsetWidth + parseFloat(getComputedStyle(el).columnGap);
    el.scrollBy({ left: step * dir * (isAr ? -1 : 1) });
  };

  // Mouse drag-to-scroll (touch devices use native horizontal scrolling)
  const handleMouseDown = (e) => {
    if (!sliderRef.current) return;
    drag.current = { active: true, startX: e.pageX, scrollLeft: sliderRef.current.scrollLeft, moved: false };
    setIsDragging(true);
  };

  const endDrag = () => {
    drag.current.active = false;
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!drag.current.active || !sliderRef.current) return;
    e.preventDefault();
    const walk = (e.pageX - drag.current.startX) * 1.5;
    if (Math.abs(walk) > 5) drag.current.moved = true;
    sliderRef.current.scrollLeft = drag.current.scrollLeft - walk;
  };

  // Prevent a drag from triggering the card link underneath
  const handleClickCapture = (e) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  return (
    <section id="work" className="relative py-24 sm:py-32 bg-silver text-ink overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">
        <SectionLabel label={t('work.label')} tone="light" />

        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-line-ink">
          <div className="max-w-3xl">
            <Reveal>
              <h2 className="font-display heading-display text-[clamp(2.6rem,7vw,6.5rem)] uppercase text-ink tracking-tight">
                {t('work.titleA')} <span className="text-gold-ink">{t('work.titleB')}</span>
                <span className="text-accent ms-1">.</span>
              </h2>
            </Reveal>
            <p className="mt-4 font-sans text-sm sm:text-base text-ink-muted leading-relaxed max-w-xl">{t('work.intro')}</p>
          </div>

          <a
            href="https://github.com/Ameer-Saqer"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-widest text-ink-muted hover:text-ink flex items-center gap-2 group focus-ring-light py-2 min-h-[44px] transition-colors"
          >
            <span>{t('work.moreGithub')}</span>
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>

        {/* Featured */}
        <h3 className="mt-10 mb-6 font-mono text-xs tracking-[0.25em] text-gold-label uppercase font-bold">{t('work.featured')}</h3>
        <div className="flex flex-col gap-6 sm:gap-8">
          {featuredProjects.map((project, i) => (
            <FeaturedCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* More projects heading */}
        <div className="mt-20 mb-6 flex items-center justify-between gap-6">
          <h3 id="more-projects" className="font-mono text-xs tracking-[0.25em] text-gold-label uppercase font-bold">{t('work.more')}</h3>
          {(canPrev || canNext) && (
            <div className="hidden lg:flex items-center gap-3">
              <span className="me-2 font-mono text-xs tracking-widest text-ink-muted uppercase">{t('work.dragHint')}</span>
              <SliderButton label={t('work.prev')} enabled={canPrev} onClick={() => slide(-1)} icon={HiArrowNarrowLeft} />
              <SliderButton label={t('work.next')} enabled={canNext} onClick={() => slide(1)} icon={HiArrowNarrowRight} />
            </div>
          )}
        </div>
      </div>

      {/* Horizontal Drag & Touch Slider */}
      <div className="w-full relative">
        <div
          ref={sliderRef}
          role="region"
          aria-labelledby="more-projects"
          tabIndex={canPrev || canNext ? 0 : undefined}
          onScroll={updateEdges}
          onMouseDown={handleMouseDown}
          onMouseLeave={endDrag}
          onMouseUp={endDrag}
          onMouseMove={handleMouseMove}
          onClickCapture={handleClickCapture}
          className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar px-5 sm:px-8 lg:px-14 cursor-grab active:cursor-grabbing pb-8 pt-2 touch-pan-x touch-pan-y overscroll-x-contain focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink"
          style={{ scrollBehavior: isDragging ? 'auto' : 'smooth' }}
        >
          {otherProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isHoveredSibling={hoveredCardId !== null && hoveredCardId !== project.id}
              onHoverStart={() => setHoveredCardId(project.id)}
              onHoverEnd={() => setHoveredCardId(null)}
            />
          ))}
        </div>

        {/* Touch layouts: fade hinting at more cards, gone once the end is reached */}
        <div
          aria-hidden="true"
          className={`lg:hidden pointer-events-none absolute inset-y-0 end-0 w-14 bg-gradient-to-l rtl:bg-gradient-to-r from-silver to-transparent transition-opacity duration-300 ${
            canNext ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    </section>
  );
}
