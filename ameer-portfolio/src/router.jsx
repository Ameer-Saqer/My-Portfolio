import React, { useEffect, useState } from 'react';

/**
 * Minimal client-side router (no dependency).
 * Routes:  "/"               → home
 *          "/work/:slug"     → case study
 * Vercel rewrites /work/* to index.html (see vercel.json).
 */

const NAV_EVENT = 'app:navigate';
const HOME_SCROLL_KEY = 'homeScrollY';

export function parseRoute(pathname = window.location.pathname) {
  const match = pathname.match(/^\/work\/([a-z0-9-]+)\/?$/i);
  if (match) return { name: 'case', slug: match[1].toLowerCase() };
  return { name: 'home' };
}

export function useRoute() {
  const [route, setRoute] = useState(() => parseRoute());

  useEffect(() => {
    const update = () => setRoute(parseRoute());
    window.addEventListener('popstate', update);
    window.addEventListener(NAV_EVENT, update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(NAV_EVENT, update);
    };
  }, []);

  return route;
}

export function navigate(to) {
  const url = new URL(to, window.location.origin);
  if (url.origin !== window.location.origin) {
    window.location.href = to;
    return;
  }

  // Remember where the visitor was on the home page so "back" returns them there
  if (parseRoute().name === 'home') {
    try {
      window.sessionStorage.setItem(HOME_SCROLL_KEY, String(window.scrollY));
    } catch {
      /* ignore */
    }
  }

  window.history.pushState({}, '', url.pathname + url.search + url.hash);
  window.dispatchEvent(new Event(NAV_EVENT));
}

export function consumeHomeScroll() {
  try {
    const y = window.sessionStorage.getItem(HOME_SCROLL_KEY);
    window.sessionStorage.removeItem(HOME_SCROLL_KEY);
    return y == null ? null : Number(y);
  } catch {
    return null;
  }
}

/** Scroll to an element id once it exists (sections may be lazy-loaded) */
export function scrollToId(id, attempts = 20) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'auto', block: 'start' });
    return;
  }
  if (attempts > 0) window.setTimeout(() => scrollToId(id, attempts - 1), 100);
}

/**
 * Internal link. Same-page hash links ("/#work" while on "/") use native
 * anchor behaviour; everything else goes through the SPA router.
 */
export function Link({ to, onClick, children, ...rest }) {
  const handleClick = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    const url = new URL(to, window.location.origin);
    const samePath = url.pathname === window.location.pathname;
    if (samePath && url.hash) return; // native in-page anchor jump

    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
