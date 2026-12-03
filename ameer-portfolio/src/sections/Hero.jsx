import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile, stats } from "../data/content";
import { useCountUp } from "../hooks/useCountUp";
import { useMagnetic } from "../hooks/useMagnetic";
import { useLang } from "../i18n/LanguageContext";
import { HiArrowNarrowRight } from "react-icons/hi";

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.16, 1, 0.3, 1];

function StatItem({ value, suffix, label, startCount }) {
  const count = useCountUp(value, 1.4, startCount);

  return (
    <div className="py-4 border-b border-line last:border-b-0 flex flex-col items-end">
      <div className="flex items-baseline gap-1 font-display text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight" dir="ltr">
        <span>
          {count}
          {suffix}
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
      </div>
      <span className="font-mono text-xs tracking-[0.2em] text-muted uppercase text-end mt-1">
        {label}
      </span>
    </div>
  );
}

function PortraitImg({ className, alt }) {
  return (
    <img
      src="/images/ameer-cutout.webp"
      alt={alt}
      width="408"
      height="612"
      decoding="async"
      loading="eager"
      fetchpriority="high"
      className={className}
      style={{
        maskImage: "linear-gradient(to top, transparent 0%, black 25%, black 100%)",
        WebkitMaskImage: "linear-gradient(to top, transparent 0%, black 25%, black 100%)",
      }}
    />
  );
}

/** The AMEER wordmark — always Latin, always LTR. */
function Wordmark({ animate, readyToAnimate, className }) {
  const letters = profile.brand.split("");
  return (
    <p
      dir="ltr"
      aria-hidden="true"
      className={`font-display uppercase text-white tracking-tight flex items-baseline ${className}`}
    >
      {letters.map((l, i) =>
        animate ? (
          <motion.span
            key={i}
            initial={{ y: "110%" }}
            animate={readyToAnimate ? { y: "0%" } : {}}
            transition={{ duration: 0.9, delay: 0.55 + i * 0.05, ease: EASE }}
            className="inline-block"
          >
            {l}
          </motion.span>
        ) : (
          <span key={i}>{l}</span>
        ),
      )}
      <span className="inline-block text-accent ml-1">.</span>
    </p>
  );
}

export default function Hero({ readyToAnimate = true }) {
  const { t, tr, isAr } = useLang();
  const heroRef = useRef(null);
  const portraitRef = useRef(null);
  const textColRef = useRef(null);
  const statsColRef = useRef(null);

  const [statsTriggered, setStatsTriggered] = useState(false);
  const magneticPrimary = useMagnetic(0.35, 70);

  useEffect(() => {
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isReduced) {
      setStatsTriggered(true);
      return;
    }

    const timer = setTimeout(() => setStatsTriggered(true), 1200);

    const ctx = gsap.context(() => {
      // Desktop only scroll-scrubbed hero parallax
      if (window.innerWidth < 1024) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      if (portraitRef.current) {
        tl.to(portraitRef.current, { yPercent: -12, scale: 1.05, ease: "none" }, 0);
      }
      if (textColRef.current) {
        tl.to(textColRef.current, { y: -120, opacity: 0, ease: "none" }, 0);
      }
      if (statsColRef.current) {
        tl.to(statsColRef.current, { y: -60, opacity: 0, ease: "none" }, 0);
      }

      // Desktop mouse-move parallax on portrait only (max 8px)
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      if (!isTouch && portraitRef.current) {
        const xPortTo = gsap.quickTo(portraitRef.current, "x", { duration: 0.8, ease: "power2.out" });
        const yPortTo = gsap.quickTo(portraitRef.current, "y", { duration: 0.8, ease: "power2.out" });

        const handleMouseMove = (e) => {
          xPortTo(((e.clientX / window.innerWidth) - 0.5) * 16);
          yPortTo(((e.clientY / window.innerHeight) - 0.5) * 16);
        };

        window.addEventListener("mousemove", handleMouseMove, { passive: true });
        return () => window.removeEventListener("mousemove", handleMouseMove);
      }
    }, heroRef);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  const arrow = <HiArrowNarrowRight aria-hidden="true" className="text-base flip-rtl transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />;
  const headlineClass = isAr
    ? "font-display text-white leading-[1.35]"
    : "font-display uppercase text-white leading-[1.02] tracking-tight";

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label={t("hero.nameAria")}
      className="relative min-h-screen w-full bg-bg overflow-hidden flex flex-col justify-between pt-24 sm:pt-28 pb-10 sm:pb-12 px-5 sm:px-8 lg:px-14"
    >
      {/* 1. Soft Gold Radial Glow (mirrors in RTL) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-80"
        style={{
          background: `radial-gradient(60% 60% at ${isAr ? "32%" : "68%"} 52%, rgba(212, 175, 55, 0.16), transparent 70%)`,
        }}
      />

      {/* 2. Desktop Portrait Cut-Out (behind text, between columns) */}
      <div
        ref={portraitRef}
        className="hidden lg:flex pointer-events-none absolute bottom-0 end-[30%] z-10 w-[32vw] max-w-[440px] items-end justify-center will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={readyToAnimate ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
          className="relative w-full origin-bottom"
          style={{
            maskImage: "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
          }}
        >
          <PortraitImg
            alt={t("hero.portraitAlt")}
            className="w-full h-auto object-contain contrast-[1.08] brightness-[0.98] max-h-[580px] xl:max-h-[640px]"
          />
        </motion.div>
      </div>

      {/* 3. Mobile / Tablet Flow: vertical stack */}
      <div className="lg:hidden relative z-20 flex flex-col items-start w-full max-w-xl mx-auto pt-2 pb-6">
        <div className="flex items-center gap-2 font-mono text-xs text-muted uppercase tracking-widest mb-3">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
          <span>{t("status")}</span>
        </div>

        <span className="font-script text-3xl sm:text-4xl text-white block mb-1">{t("hero.hello")}</span>
        <Wordmark className="text-[clamp(3.8rem,16vw,6.5rem)] leading-[0.88]" />

        <p className="mt-4 mb-3 font-mono text-[11px] rtl:text-xs tracking-[0.1em] text-accent/80 uppercase font-medium">
          {t("hero.label")}
        </p>

        <h1 className={`${headlineClass} text-[clamp(1.7rem,7vw,2.6rem)] mb-4`}>{t("hero.headline")}</h1>

        <p className="font-sans text-sm sm:text-base text-muted leading-relaxed mb-6">{t("hero.description")}</p>

        <div className="flex flex-col min-[400px]:flex-row min-[400px]:items-center gap-3 w-full mb-6">
          <a
            href="#contact"
            className="group min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-accent text-[#0F1B2E] font-mono text-xs uppercase tracking-widest font-bold rounded-full hover:bg-white transition-colors shadow-lg shadow-accent/20 focus-ring"
          >
            <span>{t("hero.ctaPrimary")}</span>
            {arrow}
          </a>
          <a
            href="#work"
            className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 rounded-full border border-accent/70 text-white font-mono text-xs uppercase tracking-widest font-bold hover:bg-accent-soft transition-colors focus-ring"
          >
            {t("hero.ctaSecondary")}
          </a>
        </div>

        <div className="w-full max-w-[320px] mx-auto my-4 flex justify-center overflow-hidden">
          <PortraitImg
            alt={t("hero.portraitAlt")}
            className="w-full h-auto object-contain contrast-[1.08] brightness-[0.98] max-h-[380px]"
          />
        </div>

        <div className="grid grid-cols-3 gap-2 w-full pt-6 pb-2 border-t border-b border-line text-center">
          {stats.map((st) => (
            <div key={st.value + st.suffix} className="flex flex-col items-center">
              <div className="flex items-baseline gap-0.5 font-display text-2xl sm:text-3xl text-white tracking-tight" dir="ltr">
                <span>
                  {st.value}
                  {st.suffix}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              </div>
              <span className="font-mono text-xs tracking-wider text-muted uppercase mt-1">{tr(st.label)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Desktop Main Columns */}
      <div className="hidden lg:grid relative z-20 flex-1 grid-cols-12 gap-8 items-center max-w-7xl mx-auto w-full">
        <div ref={textColRef} className="col-span-7 flex flex-col items-start justify-center">
          {/* Script + Wordmark */}
          <div className="relative mb-2">
            <motion.span
              initial={{ opacity: 0, scale: 0.9, rotate: isAr ? 0 : -8 }}
              animate={readyToAnimate ? { opacity: 1, scale: 1, rotate: isAr ? 0 : -4 } : {}}
              transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
              className="absolute -top-9 start-2 font-script text-4xl xl:text-5xl text-white select-none pointer-events-none drop-shadow-md z-30"
            >
              {t("hero.hello")}
            </motion.span>

            <div className="overflow-hidden">
              <Wordmark
                animate
                readyToAnimate={readyToAnimate}
                className="text-[clamp(4.2rem,10vw,9.25rem)] leading-[0.88] mt-8"
              />
            </div>
          </div>

          <motion.p
            initial={{ y: 16, opacity: 0 }}
            animate={readyToAnimate ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.85, ease: EASE }}
            className="font-mono text-[11px] rtl:text-xs tracking-[0.14em] text-accent/80 uppercase font-medium mb-4"
          >
            {t("hero.label")}
          </motion.p>

          <motion.h1
            initial={{ y: 24, opacity: 0 }}
            animate={readyToAnimate ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.92, ease: EASE }}
            className={`${headlineClass} text-[clamp(1.9rem,2.7vw,2.7rem)] max-w-[500px] mb-4`}
          >
            {t("hero.headline")}
          </motion.h1>

          <motion.p
            initial={{ y: 16, opacity: 0 }}
            animate={readyToAnimate ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 1.0, ease: EASE }}
            className="font-sans text-sm xl:text-base text-muted leading-relaxed max-w-[440px] mb-8"
          >
            {t("hero.description")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={readyToAnimate ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.1, ease: EASE }}
            className="flex flex-wrap items-center gap-4"
          >
            <div ref={magneticPrimary}>
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-accent text-[#0F1B2E] font-mono text-xs uppercase tracking-widest font-bold rounded-full overflow-hidden transition-all duration-300 hover:bg-white border border-accent hover:border-white focus-ring shadow-lg shadow-accent/25 min-h-[48px]"
              >
                <span>{t("hero.ctaPrimary")}</span>
                {arrow}
              </a>
            </div>

            <a
              href="#work"
              className="inline-flex items-center px-7 py-4 min-h-[48px] rounded-full border border-accent/60 text-white font-mono text-xs uppercase tracking-widest font-bold hover:bg-accent-soft hover:border-accent transition-all duration-300 focus-ring"
            >
              {t("hero.ctaSecondary")}
            </a>
          </motion.div>
        </div>

        {/* Right Column: Stats */}
        <div ref={statsColRef} className="col-span-5 flex flex-col items-end justify-center">
          <motion.div
            initial={{ opacity: 0, x: isAr ? -50 : 50 }}
            animate={readyToAnimate ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 1.15, ease: EASE }}
            className="w-full max-w-[280px]"
          >
            {stats.map((st) => (
              <StatItem
                key={st.value + st.suffix}
                value={st.value}
                suffix={st.suffix}
                label={tr(st.label)}
                startCount={statsTriggered}
              />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Hero Bottom Row */}
      <div className="relative z-20 flex items-center justify-between pt-6 border-t border-line/60">
        <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-muted uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span>{t("hero.bottom")}</span>
        </div>
        <div className="font-mono text-xs tracking-widest text-dim uppercase" dir="ltr">
          [ {new Date().getFullYear()} ]
        </div>
      </div>
    </section>
  );
}
