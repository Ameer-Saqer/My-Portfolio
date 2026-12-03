import React from 'react';
import { motion } from 'framer-motion';
import SectionLabel from '../components/SectionLabel';
import Reveal from '../components/Reveal';
import { processSteps } from '../data/content';
import { useLang } from '../i18n/LanguageContext';

const EASE = [0.16, 1, 0.3, 1];

export default function Process() {
  const { t, tr } = useLang();

  return (
    <section id="process" className="relative py-24 sm:py-32 bg-silver text-ink overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">
        <SectionLabel label={t('process.label')} tone="light" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 mb-12 border-b border-line-ink">
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="font-display heading-display text-[clamp(2.6rem,7vw,6.2rem)] uppercase text-ink tracking-tight">
                {t('process.titleA')} <span className="text-gold-ink">{t('process.titleB')}</span>
                <span className="text-accent ms-1">.</span>
              </h2>
            </Reveal>
          </div>
          <p className="lg:col-span-4 font-sans text-sm sm:text-base text-ink-muted leading-relaxed">{t('process.intro')}</p>
        </div>

        {/* Timeline: vertical on mobile, horizontal on desktop */}
        <ol className="relative grid grid-cols-1 lg:grid-cols-4 gap-0 lg:gap-6">
          {/* Desktop connecting line */}
          <div aria-hidden="true" className="hidden lg:block absolute top-[27px] start-[28px] end-[calc(25%-28px)] h-px bg-accent/70" />

          {processSteps.map((step, idx) => (
            <motion.li
              key={step.index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.7, delay: 0.15 + idx * 0.12, ease: EASE }}
              className="relative flex lg:flex-col gap-5 lg:gap-6 pb-10 lg:pb-0"
            >
              {/* Mobile vertical connector */}
              {idx < processSteps.length - 1 && (
                <div aria-hidden="true" className="lg:hidden absolute top-14 bottom-0 start-[27px] w-px bg-accent/50" />
              )}

              {/* Gold number node */}
              <div className="relative z-10 w-14 h-14 flex-shrink-0 rounded-full bg-ink text-accent border-2 border-accent flex items-center justify-center font-display text-xl" dir="ltr">
                {step.index}
              </div>

              <div className="flex-1 rounded-2xl bg-ink text-white p-6 sm:p-7 border border-ink shadow-[0_24px_50px_-30px_rgba(15,27,46,0.6)]">
                <h3 className="font-display heading-display text-2xl sm:text-3xl uppercase tracking-tight text-white mb-3">
                  {tr(step.title)}
                </h3>
                <p className="font-sans text-sm text-muted leading-relaxed">{tr(step.desc)}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
