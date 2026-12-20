/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { PaperCanvas } from './components/PaperCanvas';
import { PortfolioWordmark } from './components/PortfolioWordmark';
import { EditorialDrawer } from './components/EditorialDrawer';
import { ScrollMotionShowcase } from './components/ScrollMotionShowcase';
import {
  OriginRectSnapshot,
  SocialMediaPageView,
} from './components/SocialMediaPageView';
import { WebsitesPageView } from './components/WebsitesPageView';
import { AdsPageView } from './components/AdsPageView';
import { VslPageSection } from './components/VslPageSection';
import { ARTIST_PROFILE, DISCIPLINES, DisciplineId } from './data/portfolioData';
import { OpticalShift, computeFocalPlaneShift } from './utils/optics';

const ZERO_SHIFT: OpticalShift = { shiftX: 0, shiftY: 0, tiltDeg: 0 };

export default function App() {
  const [activeView, setActiveView] = useState<DisciplineId | 'artist' | null>(null);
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

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (reducedMotion || activeView) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      setOpticalShift(computeFocalPlaneShift(nx, ny, false));
    },
    [reducedMotion, activeView]
  );

  const handlePointerLeave = useCallback(() => {
    setOpticalShift(ZERO_SHIFT);
  }, []);

  const jumpToVsl = useCallback(() => {
    const el = document.getElementById('vsl-briefing');
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [reducedMotion]);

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

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#e8e8e4] text-[#121210]">
      {/* Uncoated warm paper base texture across the entire scroll experience */}
      <PaperCanvas variant="base" />

      {/* Section 1: Exact full-viewport hero matching the original reference */}
      <main
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative z-10 h-screen w-full overflow-hidden"
      >
        <h1 className="sr-only">Saachi Sadhwani Portfolio</h1>

        {/* Quiet 1-click jump to the Studio VSL Briefing */}
        <button
          type="button"
          onClick={jumpToVsl}
          className="font-typewriter absolute right-5 top-6 z-20 min-h-[40px] cursor-pointer px-1 py-2 text-[11px] font-bold tracking-[0.03em] text-[#121210]/75 uppercase transition-opacity duration-150 hover:text-[#121210] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#121210] md:right-[2.2%] md:top-[4.5%] md:min-h-0 md:px-0 md:text-[clamp(10px,0.82vw,13px)]"
        >
          Briefing (04:18) →
        </button>

        {/* Single responsive wordmark locked to the 60.1% baseline on desktop */}
        <div className="absolute left-[11%] top-[33%] w-[78vw] sm:left-[24%] sm:w-[62vw] md:left-[52%] md:top-[calc(60.1%-14.8vw)] md:w-[40vw]">
          <PortfolioWordmark opticalShift={opticalShift} />
        </div>

        {/* Right-middle artist credit aligned flush with the "portf" baseline */}
        <button
          type="button"
          onClick={() => setActiveView('artist')}
          className="font-typewriter absolute right-5 top-[63%] cursor-pointer px-1 py-2 text-[11px] font-bold tracking-[0.03em] text-[#121210] uppercase transition-opacity duration-150 hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#121210] md:right-[2.2%] md:top-[60.1%] md:-translate-y-1/2 md:px-0 md:text-[clamp(10px,0.84vw,14px)]"
        >
          {ARTIST_PROFILE.name}
        </button>

        {/* Bottom 4-column discipline navigation baseline */}
        <nav
          aria-label="Portfolio disciplines"
          className="absolute inset-x-0 bottom-6 grid grid-cols-2 gap-x-4 gap-y-2 px-5 md:bottom-[6.5%] md:block md:h-6 md:px-0"
        >
          {DISCIPLINES.map((discipline) => (
            <button
              key={discipline.id}
              type="button"
              onClick={() => setActiveView(discipline.id)}
              className={`font-typewriter min-h-[44px] cursor-pointer text-left text-xs font-bold tracking-[0.01em] text-[#121210] transition-opacity duration-150 hover:opacity-65 hover:underline hover:decoration-[#121210]/45 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#121210] even:text-right md:absolute md:top-1/2 md:min-h-0 md:-translate-y-1/2 md:whitespace-nowrap md:py-2 md:text-left md:text-[clamp(10px,0.84vw,14px)] md:even:text-left ${discipline.desktopAlignClass}`}
            >
              {discipline.label}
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

      {/* Section 3: Editorial VSL (Video Sales Letter) Briefing & Production Booking Page */}
      <VslPageSection reducedMotion={reducedMotion} />

      {/* Subtle overprint paper grain unifying ink and paper stock */}
      <PaperCanvas variant="overprint" />

      {/* Minimal monochrome editorial archive / artist profile drawer */}
      <EditorialDrawer
        activeView={activeView}
        onSelectDiscipline={(id) => setActiveView(id)}
        onClose={() => setActiveView(null)}
      />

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
    </div>
  );
}
