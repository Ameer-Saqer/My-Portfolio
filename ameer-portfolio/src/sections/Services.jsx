import React from 'react';
import { motion } from 'framer-motion';
import SectionLabel from '../components/SectionLabel';
import Reveal from '../components/Reveal';
import { services } from '../data/content';
import { useLang } from '../i18n/LanguageContext';
import { HiArrowNarrowRight } from 'react-icons/hi';
import { FiCheck } from 'react-icons/fi';

const EASE = [0.16, 1, 0.3, 1];

function CheckItem({ children }) {
  return (
    <li className="flex items-start gap-3 font-sans text-sm text-white">
      <span className="mt-0.5 w-5 h-5 rounded-full bg-accent/15 border border-accent/40 flex items-center justify-center flex-shrink-0">
        <FiCheck aria-hidden="true" className="text-accent text-xs" />
      </span>
      <span>{children}</span>
    </li>
  );
}

export default function Services() {
  const { t, tr } = useLang();
  const { main, supporting } = services;

  return (
    <section id="services" className="relative py-24 sm:py-32 bg-bg-deep overflow-hidden">
      {/* Fine gold hairline grid accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 end-[-10%] w-[620px] h-[620px] rounded-full opacity-60"
        style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.10) 0%, transparent 65%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">
        <SectionLabel label={t('services.label')} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-10 mb-10 border-b border-line">
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="font-display heading-display text-[clamp(2.6rem,7vw,6.2rem)] uppercase text-white tracking-tight">
                {t('services.title')}
                <span className="text-accent ms-1">{t('services.title').endsWith('؟') ? '' : '.'}</span>
              </h2>
            </Reveal>
          </div>
          <p className="lg:col-span-4 font-sans text-sm sm:text-base text-muted leading-relaxed">{t('services.intro')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          {/* Main service — the primary offering */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.8, ease: EASE }}
            className="lg:col-span-7 relative rounded-3xl border border-accent/45 bg-surface p-7 sm:p-10 lg:p-12 flex flex-col overflow-hidden"
          >
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />

            <div className="flex items-center justify-between gap-4 mb-8">
              <span className="font-mono text-xs tracking-[0.25em] text-accent uppercase font-bold">{t('services.main')}</span>
              <span className="font-display text-6xl sm:text-7xl text-accent/90 leading-none" dir="ltr">
                {main.index}
              </span>
            </div>

            <h3 className="font-display heading-display text-[clamp(2rem,4vw,3.4rem)] uppercase text-white tracking-tight mb-5">
              {tr(main.title)}
            </h3>
            <p className="font-sans text-base sm:text-lg text-muted leading-relaxed max-w-xl mb-8">{tr(main.description)}</p>

            <div className="border-t border-line pt-6 mb-10">
              <h4 className="font-mono text-[11px] tracking-[0.22em] text-muted uppercase mb-4">{t('services.included')}</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                {main.includes.map((item) => (
                  <CheckItem key={item.en}>{tr(item)}</CheckItem>
                ))}
              </ul>
            </div>

            <a
              href="#contact"
              className="group mt-auto self-start inline-flex items-center gap-3 px-7 py-4 min-h-[48px] rounded-full bg-accent text-[#0F1B2E] font-mono text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors duration-300 focus-ring shadow-lg shadow-accent/20"
            >
              <span>{t('services.startWebsite')}</span>
              <HiArrowNarrowRight aria-hidden="true" className="text-base flip-rtl transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </a>
          </motion.article>

          {/* Supporting services — visually secondary */}
          <div className="lg:col-span-5 flex flex-col gap-5 lg:gap-6">
            <p className="font-mono text-[11px] tracking-[0.22em] text-muted uppercase lg:pt-2">{t('services.supporting')}</p>
            {supporting.map((svc, i) => (
              <motion.article
                key={svc.index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.8, delay: 0.1 + i * 0.1, ease: EASE }}
                className="group flex-1 rounded-2xl border border-line bg-white/[0.02] p-6 sm:p-8 hover:border-accent/50 transition-colors duration-500"
              >
                <div className="flex items-baseline gap-4 mb-3">
                  <span className="font-display text-3xl text-white/35 group-hover:text-accent transition-colors" dir="ltr">
                    {svc.index}
                  </span>
                  <h3 className="font-sans font-bold text-lg sm:text-xl text-white uppercase tracking-tight">{tr(svc.title)}</h3>
                </div>
                <p className="font-sans text-sm text-muted leading-relaxed">{tr(svc.description)}</p>
                <ul className="mt-5 pt-5 border-t border-line grid gap-3">
                  {svc.includes.map((item) => (
                    <CheckItem key={item.en}>{tr(item)}</CheckItem>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
