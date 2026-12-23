/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { PaperCanvas } from './components/PaperCanvas';
import { PortfolioWordmark } from './components/PortfolioWordmark';
import { SiteHeader } from './components/SiteHeader';
import { HeroVideo } from './components/HeroVideo';
import { PricingPage } from './components/PricingPage';
import { navigate, scrollToHash, useRoute } from './utils/router';
import { useScrollReveal } from './utils/useScrollReveal';
import { useWarmImages } from './utils/useWarmImages';
import { ContentShowcase } from './components/ContentShowcase';
import { VslPageSection } from './components/VslPageSection';
import { ARTIST_PROFILE } from './data/portfolioData';
import { OpticalShift, computeFocalPlaneShift } from './utils/optics';

// The Websites page is heavy, so it loads as a separate file: the home page stays light,
// and it's fetched in the background once the page is idle so it still opens instantly.
const loadWebsites = () => import('./components/WebsitesPageView');
const WebsitesPageView = lazy(() => loadWebsites().then((m) => ({ default: m.WebsitesPageView })));

const ZERO_SHIFT: OpticalShift = { shiftX: 0, shiftY: 0, tiltDeg: 0 };

// Hero bottom links: Content (section below), Websites (own page), Pricing (own page).
type HeroLinkKey = 'content' | 'websites' | 'pricing';
const HERO_LINKS: { key: HeroLinkKey; label: string; align: string }[] = [
  { key: 'content', label: 'Content', align: 'text-left md:left-[1.8%]' },
  { key: 'websites', label: 'Websites', align: 'text-center md:left-1/2 md:-translate-x-1/2' },
  { key: 'pricing', label: 'Pricing', align: 'text-right md:right-[1.9%]' },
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

  const openHeroLink = (key: HeroLinkKey) => {
    if (key === 'content') scrollToHash('#content', !reducedMotion);
    else navigate(key === 'websites' ? '/websites' : '/pricing');
  };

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

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#15120f] text-[#f6f1e8]">
      {/* Uncoated warm paper base texture across the entire scroll experience */}
      <PaperCanvas variant="base" />

      <SiteHeader />

      {/* Section 1: Exact full-viewport hero matching the original reference */}
      <main
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative z-10 h-screen w-full overflow-hidden"
      >
        <h1 className="sr-only">LFJ Marketing: short-form video content and websites</h1>

        {/* LFJ hero video (same as lfjmarketing.com) behind the portfolio title */}
        <HeroVideo reducedMotion={reducedMotion} />


        {/* Single responsive wordmark locked to the 60.1% baseline on desktop */}
        <div className="absolute left-[11%] top-[33%] w-[78vw] sm:left-[24%] sm:w-[62vw] md:left-[52%] md:top-[calc(60.1%-14.8vw)] md:w-[40vw]">
          <PortfolioWordmark opticalShift={opticalShift} />
        </div>

        {/* Right-middle artist credit aligned flush with the "portf" baseline */}
        <button
          type="button"
          onClick={() => scrollToHash('#about', !reducedMotion)}
          aria-label="About LFJ Marketing"
          className="font-typewriter absolute right-5 top-[63%] cursor-pointer px-1 py-2 text-[11px] font-bold tracking-[0.03em] text-[#f6f1e8] uppercase transition-opacity duration-150 hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f6f1e8] md:right-[2.2%] md:top-[60.1%] md:-translate-y-1/2 md:px-0 md:text-[clamp(10px,0.84vw,14px)]"
        >
          {ARTIST_PROFILE.name}
        </button>

        {/* Bottom 4-column discipline navigation baseline */}
        <nav
          aria-label="What we do"
          className="absolute inset-x-0 bottom-6 grid grid-cols-3 gap-x-4 px-5 md:bottom-[6.5%] md:block md:h-6 md:px-0"
        >
          {HERO_LINKS.map((link) => (
            <button
              key={link.key}
              type="button"
              onClick={() => openHeroLink(link.key)}
              className={`font-typewriter min-h-[44px] cursor-pointer text-xs font-bold tracking-[0.01em] text-[#f6f1e8] transition-opacity duration-150 hover:opacity-65 hover:underline hover:decoration-[#f6f1e8]/45 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f6f1e8] md:absolute md:top-1/2 md:min-h-0 md:-translate-y-1/2 md:whitespace-nowrap md:py-2 md:text-[clamp(10px,0.84vw,14px)] ${link.align}`}
            >
              {link.label}
            </button>
          ))}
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
