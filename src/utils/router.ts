import { useEffect, useState, type MouseEvent } from 'react';

/**
 * Tiny client-side router for the pages: "/" (home), "/websites", "/pricing", "/terms" and "/privacy".
 * navigate('/pricing') or navigate('/#about') changes the page without a reload.
 */
const EVENT = 'lfj:navigate';

const PAGES = ['/websites', '/pricing', '/terms', '/privacy'] as const;
export type Route = '/' | (typeof PAGES)[number];

// Set only by the build-time prerender (scripts/prerender.mjs), where there is no window.
let serverRoute: Route = '/';
export function setServerRoute(route: Route) {
  serverRoute = route;
}

function currentRoute(): Route {
  const path = window.location.pathname.replace(/\/+$/, '');
  return PAGES.find((page) => page === path) ?? '/';
}

export function navigate(to: string) {
  const url = new URL(to, window.location.origin);
  const samePage = url.pathname === window.location.pathname;
  if (samePage && url.hash) {
    // Same page: just scroll to the section.
    history.replaceState(null, '', url.pathname + url.hash);
    scrollToHash(url.hash);
    return;
  }
  history.pushState(null, '', url.pathname + url.hash);
  window.dispatchEvent(new Event(EVENT));
}

export function scrollToHash(hash: string, smooth = true) {
  const id = hash.replace(/^#/, '');
  if (!id) return;
  // Wait a frame so a freshly rendered page has its sections in place.
  requestAnimationFrame(() => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
  });
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    typeof window === 'undefined' ? serverRoute : currentRoute()
  );
  useEffect(() => {
    const update = () => setRoute(currentRoute());
    window.addEventListener('popstate', update);
    window.addEventListener(EVENT, update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(EVENT, update);
    };
  }, []);
  return route;
}

/** Click handler for <a href="/..."> links so they navigate without a reload. */
export function linkClick(event: MouseEvent<HTMLAnchorElement>, to: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
  event.preventDefault();
  navigate(to);
}
