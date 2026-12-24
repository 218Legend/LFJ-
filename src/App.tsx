/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { PaperCanvas } from './components/PaperCanvas';
import { PortfolioWordmark } from './components/PortfolioWordmark';
import { SiteHeader } from './components/SiteHeader';
import { HeroVideo } from './components/HeroVideo';
import { PricingPage } from './components/PricingPage';
import { LegalPage } from './components/LegalPage';
import { linkClick, navigate, scrollToHash, useRoute } from './utils/router';
import { useScrollReveal } from './utils/useScrollReveal';
import { useWarmImages } from './utils/useWarmImages';
import { ContentShowcase } from './components/ContentShowcase';
import { VslPageSection } from './components/VslPageSection';
import { OpticalShift, computeFocalPlaneShift } from './utils/optics';

// The Websites page is heavy, so it loads as a separate file: the home page stays light,
// and it's fetched in the background once the page is idle so it still opens instantly.
const loadWebsites = () => import('./components/WebsitesPageView');
const WebsitesPageView = lazy(() => loadWebsites().then((m) => ({ default: m.WebsitesPageView })));

const ZERO_SHIFT: OpticalShift = { shiftX: 0, shiftY: 0, tiltDeg: 0 };

// The three buttons at the bottom of the first screen: Content (further down this page),
// Websites and Pricing (their own pages).
const HERO_LINKS = [
  { to: '/#content', label: 'Content', note: 'Short videos we film and post' },
  { to: '/websites', label: 'Websites', note: 'Sites we design and build' },
  { to: '/pricing', label: 'Pricing', note: 'From €1,200 a month' },
];

export default function App() {
  const route = useRoute();
  const [opticalShift, setOpticalShift] = useState<OpticalShift>(ZERO_SHIFT);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Soft fade-and-rise as home page sections scroll into view.
  useScrollReveal(route === '/');

  // Fetch the pictures further down once the top video has loaded, so scrolling never catches them loading.
  useWarmImages(route === '/');

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const handleChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
      if (event.matches) {
        setOpticalShift(ZERO_SHIFT);
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Warm up the Websites page when the browser is idle.
  useEffect(() => {
    const warm = () => {
      void loadWebsites();
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback && w.cancelIdleCallback) {
      const id = w.requestIdleCallback(warm, { timeout: 5000 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(warm, 3000);
    return () => window.clearTimeout(t);
  }, []);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (reducedMotion) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      setOpticalShift(computeFocalPlaneShift(nx, ny, false));
    },
    [reducedMotion]
  );

  const handlePointerLeave = useCallback(() => {
    setOpticalShift(ZERO_SHIFT);
  }, []);

  // Coming from another page with "/#section": jump to that section once it's rendered.
  useEffect(() => {
    if (route === '/' && window.location.hash) scrollToHash(window.location.hash, false);
  }, [route]);

  // Websites is its own page. The page itself is unchanged; its back arrow returns home.
  if (route === '/websites') {
    return (
      <div className="relative min-h-screen w-full overflow-x-clip bg-[#15120f] text-[#f6f1e8]">
        <Suspense fallback={null}>
          <WebsitesPageView originRect={null} reducedMotion={reducedMotion} onClose={() => navigate('/')} />
        </Suspense>
      </div>
    );
  }

  if (route === '/pricing') {
    return (
      <div className="relative min-h-screen w-full overflow-x-clip bg-[#15120f] text-[#f6f1e8]">
        <PaperCanvas variant="base" />
        <SiteHeader />
        <PricingPage />
      </div>
    );
  }

  if (route === '/terms' || route === '/privacy') {
    return (
      <div className="relative min-h-screen w-full overflow-x-clip bg-[#15120f] text-[#f6f1e8]">
        <PaperCanvas variant="base" />
        <SiteHeader />
        <LegalPage kind={route === '/terms' ? 'terms' : 'privacy'} />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#15120f] text-[#f6f1e8]">
      {/* Uncoated warm paper base texture across the entire scroll experience */}
      <PaperCanvas variant="base" />

      <SiteHeader />

      {/* Section 1: Exact full-viewport hero matching the original reference */}
      <main
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative z-10 h-[100svh] min-h-[560px] w-full overflow-hidden"
      >
        <h1 className="sr-only">LFJ Marketing: short-form video content and websites</h1>

        {/* LFJ hero video behind the name */}
        <HeroVideo reducedMotion={reducedMotion} />

        <div className="absolute left-[5%] top-[84px] w-[84vw] sm:left-[20%] sm:top-[96px] sm:w-[60vw] lg:left-[55.5%] lg:top-[32%] lg:w-[40vw]">
          <PortfolioWordmark opticalShift={opticalShift} />
        </div>

        <nav
          aria-label="What we do"
          className="font-lfj absolute inset-x-0 bottom-5 mx-auto grid w-[min(1180px,calc(100%-32px))] gap-2 sm:bottom-8 sm:grid-cols-3 sm:gap-3"
        >
          {HERO_LINKS.map(({ to, label, note }) => {
            const Arrow = to.includes('#') ? ArrowDown : ArrowRight;
            return (
              <a
                key={to}
                href={to}
                onClick={(e) => linkClick(e, to)}
                className="group flex min-h-[60px] items-center justify-between gap-4 rounded-2xl border border-[#f6f1e8]/30 bg-[rgba(21,18,15,0.72)] px-5 py-2.5 text-[#f6f1e8] no-underline backdrop-blur-[10px] transition-colors duration-150 hover:border-[#ff7a1a] hover:bg-[rgba(21,18,15,0.9)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6f1e8] sm:min-h-[76px]"
              >
                <span className="min-w-0">
                  <span className="block text-[18px] leading-tight font-semibold">{label}</span>
                  <span className="mt-0.5 block text-[14px] leading-snug text-[#cfc7ba]">{note}</span>
                </span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ff7a1a] text-[#1f1b16]">
                  <Arrow className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
              </a>
            );
          })}
        </nav>
      </main>

      {/* Section 2: Content creation (phone carousel + reel examples) */}
      <ContentShowcase reducedMotion={reducedMotion} />

      {/* Section 3: About us, how it works, results, questions, booking */}
      <VslPageSection reducedMotion={reducedMotion} />

      {/* Subtle overprint paper grain unifying ink and paper stock */}
      <PaperCanvas variant="overprint" />

    </div>
  );
}
