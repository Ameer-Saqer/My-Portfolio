import React from 'react';

/**
 * "01 / SELECTED WORK" style eyebrow.
 * tone="dark"  → for navy sections (default)
 * tone="light" → for Premium Silver sections
 */
export default function SectionLabel({ label, className = '', tone = 'dark' }) {
  const match = label.match(/^(\d{2})(\s*\/\s*)(.*)$/);
  const light = tone === 'light';
  const indexColor = light ? 'text-gold-label' : 'text-accent';
  const textColor = light ? 'text-ink-muted' : 'text-muted';

  return (
    <div className={`flex items-center gap-3 font-mono text-xs tracking-[0.22em] uppercase mb-4 select-none ${className}`}>
      <span aria-hidden="true" className={`w-6 h-px ${light ? 'bg-gold-ink/60' : 'bg-accent/70'}`} />
      {match ? (
        <span>
          <span className={`${indexColor} font-bold`}>{match[1]}</span>
          <span className={textColor}>{match[2]}</span>
          <span className={textColor}>{match[3]}</span>
        </span>
      ) : (
        <span className={textColor}>{label}</span>
      )}
    </div>
  );
}
