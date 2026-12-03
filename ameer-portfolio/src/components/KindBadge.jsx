import React from 'react';
import { projectKinds } from '../data/content';
import { useLang } from '../i18n/LanguageContext';

/** Honesty badge: Own product / Company website / Concept project / Personal project */
export default function KindBadge({ kind, tone = 'light', className = '' }) {
  const { tr } = useLang();
  if (!kind || !projectKinds[kind]) return null;

  const isConcept = kind === 'concept' || kind === 'personal';
  const styles =
    tone === 'light'
      ? isConcept
        ? 'border-ink/25 text-ink-muted bg-white/60'
        : 'border-gold-ink/40 text-gold-label bg-white/60'
      : isConcept
        ? 'border-white/25 text-muted bg-bg/70'
        : 'border-accent/50 text-accent bg-bg/70';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[11px] tracking-[0.14em] uppercase font-semibold whitespace-nowrap ${styles} ${className}`}
    >
      <span aria-hidden="true" className={`w-1 h-1 rounded-full ${isConcept ? 'bg-current opacity-70' : 'bg-current'}`} />
      {tr(projectKinds[kind])}
    </span>
  );
}
