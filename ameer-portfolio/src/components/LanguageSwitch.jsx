import React from 'react';
import { useLang } from '../i18n/LanguageContext';

const OPTIONS = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'ar', label: 'AR', name: 'العربية' },
];

/** EN | AR segmented switch. `size="lg"` is used inside the mobile menu. */
export default function LanguageSwitch({ size = 'sm', className = '' }) {
  const { lang, setLang, t } = useLang();
  const pad = size === 'lg' ? 'px-4 min-h-[44px] text-sm' : 'px-2.5 min-h-[36px] text-xs';

  return (
    <div
      role="group"
      aria-label={t('nav.language')}
      dir="ltr"
      className={`inline-flex items-center rounded-full border border-line p-0.5 ${className}`}
    >
      {OPTIONS.map((opt, i) => {
        const active = lang === opt.code;
        return (
          <React.Fragment key={opt.code}>
            {i > 0 && <span aria-hidden="true" className="w-px h-3.5 bg-line" />}
            <button
              type="button"
              lang={opt.code}
              onClick={() => setLang(opt.code)}
              aria-pressed={active}
              aria-label={opt.name}
              className={`${pad} min-w-[40px] rounded-full font-mono font-bold tracking-widest transition-colors focus-ring ${
                active ? 'bg-accent text-[#0F1B2E]' : 'text-muted hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          </React.Fragment>
        );
      })}
    </div>
  );
}
