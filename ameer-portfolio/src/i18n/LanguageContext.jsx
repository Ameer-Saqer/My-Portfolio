import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ui } from './ui';

const LanguageContext = createContext(null);

const SUPPORTED = ['en', 'ar'];

function readInitialLang() {
  try {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (SUPPORTED.includes(param)) return param;
    const saved = window.localStorage.getItem('lang');
    if (SUPPORTED.includes(saved)) return saved;
  } catch {
    /* storage unavailable — fall back to English */
  }
  return 'en';
}

function lookup(dict, path) {
  return path.split('.').reduce((acc, key) => (acc == null ? acc : acc[key]), dict);
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readInitialLang);
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  // Reflect language on <html> (direction, lang attr, title, meta description)
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;

    try {
      window.localStorage.setItem('lang', lang);
    } catch {
      /* ignore */
    }

    // Layout changes size when switching direction/fonts — recompute scroll triggers
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [lang, dir]);

  const setLang = useCallback((next) => {
    if (!SUPPORTED.includes(next)) return;
    setLangState(next);
    // Keep the ?lang param in sync if it was used, so shared links stay correct
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', next);
        window.history.replaceState(window.history.state, '', url);
      }
    } catch {
      /* ignore */
    }
  }, []);

  /** UI string by dot path, e.g. t('nav.work') */
  const t = useCallback(
    (path) => {
      const value = lookup(ui[lang], path);
      if (value != null) return value;
      const fallback = lookup(ui.en, path);
      return fallback != null ? fallback : path;
    },
    [lang],
  );

  /** Localized content value: { en, ar } objects resolve to the active language; plain values pass through */
  const tr = useCallback(
    (value) => {
      if (value && typeof value === 'object' && !Array.isArray(value) && ('en' in value || 'ar' in value)) {
        return value[lang] ?? value.en;
      }
      return value;
    },
    [lang],
  );

  const value = useMemo(
    () => ({ lang, dir, isAr: lang === 'ar', setLang, t, tr }),
    [lang, dir, setLang, t, tr],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>');
  return ctx;
}
