/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { PaperCanvas } from './components/PaperCanvas';
import { PortfolioWordmark } from './components/PortfolioWordmark';
import { SiteHeader } from './components/SiteHeader';
import { HeroVideo } from './components/HeroVideo';
import { PricingPage } from './components/PricingPage';
import { navigate, scrollToHash, useRoute } from './utils/router';
import { ScrollMotionShowcase } from './components/ScrollMotionShowcase';
import type { OriginRectSnapshot } from './components/SocialMediaPageView';
import { VslPageSection } from './components/VslPageSection';
import { ARTIST_PROFILE } from './data/portfolioData';
import { OpticalShift, computeFocalPlaneShift } from './utils/optics';

// The three folder pages are heavy, so they load as separate files: the first visit stays light,
// and they're fetched in the background once the page is idle so they still open instantly.
const loadSocial = () => import('./components/SocialMediaPageView');
const loadWebsites = () => import('./components/WebsitesPageView');
const loadAds = () => import('./components/AdsPageView');
const SocialMediaPageView = lazy(() => loadSocial().then((m) => ({ default: m.SocialMediaPageView })));
const WebsitesPageView = lazy(() => loadWebsites().then((m) => ({ default: m.WebsitesPageView })));
const AdsPageView = lazy(() => loadAds().then((m) => ({ default: m.AdsPageView })));

const ZERO_SHIFT: OpticalShift = { shiftX: 0, shiftY: 0, tiltDeg: 0 };

// Hero bottom links: LFJ's three folders + Pricing (same positions as before).
type HeroLinkKey = 'social' | 'websites' | 'ads' | 'pricing';
const HERO_LINKS: { key: HeroLinkKey; label: string; align: string }[] = [
  { key: 'social', label: 'Social Media', align: 'md:left-[1.8%]' },
  { key: 'websites', label: 'Websites', align: 'md:left-[31.2%]' },
  { key: 'ads', label: 'Ads', align: 'md:left-[60.6%]' },
  { key: 'pricing', label: 'Pricing', align: 'md:right-[1.9%]' },
];

export default function App() {
  const route = useRoute();
  const [socialOriginRect, setSocialOriginRect] = useState<OriginRectSnapshot | null>(null);
  const [isSocialOpen, setIsSocialOpen] = useState(false);
  const [websitesOriginRect, setWebsitesOriginRect] = useState<OriginRectSnapshot | null>(null);
  const [isWebsitesOpen, setIsWebsitesOpen] = useState(false);
  const [adsOriginRect, setAdsOriginRect] = useState<OriginRectSnapshot | null>(null);
  const [isAdsOpen, setIsAdsOpen] = useState(false);
  const [opticalShift, setOpticalShift] = useState<OpticalShift>(ZERO_SHIFT);
  const [reducedMotion, setReducedMotion] = useState(false);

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

  // Warm up the folder pages when the browser is idle.
  useEffect(() => {
    const warm = () => {
      void loadSocial();
      void loadWebsites();
      void loadAds();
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

  const handleOpenSocialMedia = useCallback((rect: OriginRectSnapshot) => {
    setSocialOriginRect(rect);
    setIsSocialOpen(true);
  }, []);

  const handleCloseSocialMedia = useCallback(() => {
    setIsSocialOpen(false);
  }, []);

  const handleOpenWebsites = useCallback((rect: OriginRectSnapshot) => {
    setWebsitesOriginRect(rect);
    setIsWebsitesOpen(true);
  }, []);

  const handleCloseWebsites = useCallback(() => {
    setIsWebsitesOpen(false);
  }, []);

  const handleOpenAds = useCallback((rect: OriginRectSnapshot) => {
    setAdsOriginRect(rect);
    setIsAdsOpen(true);
  }, []);

  const handleCloseAds = useCallback(() => {
    setIsAdsOpen(false);
  }, []);

  // Coming from another page with "/#section": jump to that section once it's rendered.
  useEffect(() => {
    if (route === '/' && window.location.hash) scrollToHash(window.location.hash, false);
  }, [route]);

  const openHeroLink = (key: HeroLinkKey, el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    const rect: OriginRectSnapshot = { top: r.top, left: r.left, width: r.width, height: r.height };
    if (key === 'social') handleOpenSocialMedia(rect);
    else if (key === 'websites') handleOpenWebsites(rect);
    else if (key === 'ads') handleOpenAds(rect);
    else navigate('/pricing');
  };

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
        <h1 className="sr-only">LFJ Marketing: short-form video, websites and ads</h1>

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
          className="absolute inset-x-0 bottom-6 grid grid-cols-2 gap-x-4 gap-y-2 px-5 md:bottom-[6.5%] md:block md:h-6 md:px-0"
        >
          {HERO_LINKS.map((link) => (
            <button
              key={link.key}
              type="button"
              onClick={(e) => openHeroLink(link.key, e.currentTarget)}
              className={`font-typewriter min-h-[44px] cursor-pointer text-left text-xs font-bold tracking-[0.01em] text-[#f6f1e8] transition-opacity duration-150 hover:opacity-65 hover:underline hover:decoration-[#f6f1e8]/45 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f6f1e8] even:text-right md:absolute md:top-1/2 md:min-h-0 md:-translate-y-1/2 md:whitespace-nowrap md:py-2 md:text-left md:text-[clamp(10px,0.84vw,14px)] md:even:text-left ${link.align}`}
            >
              {link.label}
            </button>
          ))}
        </nav>
      </main>

      {/* Section 2: Scroll-scrubbed 3D curved ribbon to 3x2 folder plates with end peek */}
      <ScrollMotionShowcase
        reducedMotion={reducedMotion}
        onOpenSocialMedia={handleOpenSocialMedia}
        onOpenWebsites={handleOpenWebsites}
        onOpenAds={handleOpenAds}
      />

      {/* Section 3: About us, how it works, results, questions, booking */}
      <VslPageSection reducedMotion={reducedMotion} />

      {/* Subtle overprint paper grain unifying ink and paper stock */}
      <PaperCanvas variant="overprint" />

      <Suspense fallback={null}>
      {/* Expanded Social Media Page morphed smoothly from Folder 01 */}
      <AnimatePresence>
        {isSocialOpen && (
          <SocialMediaPageView
            originRect={socialOriginRect}
            reducedMotion={reducedMotion}
            onClose={handleCloseSocialMedia}
          />
        )}
      </AnimatePresence>

      {/* Expanded Websites Page morphed smoothly from Folder 02 */}
      <AnimatePresence>
        {isWebsitesOpen && (
          <WebsitesPageView
            originRect={websitesOriginRect}
            reducedMotion={reducedMotion}
            onClose={handleCloseWebsites}
          />
        )}
      </AnimatePresence>

      {/* Expanded Ads Page morphed smoothly from Folder 03 */}
      <AnimatePresence>
        {isAdsOpen && (
          <AdsPageView
            originRect={adsOriginRect}
            reducedMotion={reducedMotion}
            onClose={handleCloseAds}
          />
        )}
      </AnimatePresence>
      </Suspense>
    </div>
  );
}
