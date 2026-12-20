/**
 * ============================================================================
 * VERSION 1 (BACKUP) — Original Portfolio Hero & Scroll-Scrubbed Placeholder Sequence
 * ============================================================================
 * Saved verbatim prior to Version 2 (Updated) so the user can inspect or roll
 * back to Version 1 at any time without rebuilding from scratch.
 */
import React, { useCallback, useEffect, useState } from 'react';
import { PaperCanvas } from '../../components/PaperCanvas';
import { PortfolioWordmark } from '../../components/PortfolioWordmark';
import { EditorialDrawer } from '../../components/EditorialDrawer';
import { ScrollMotionShowcase } from '../../components/ScrollMotionShowcase';
import { ARTIST_PROFILE, DISCIPLINES, DisciplineId } from '../../data/portfolioData';
import { OpticalShift, computeFocalPlaneShift } from '../../utils/optics';

const ZERO_SHIFT: OpticalShift = { shiftX: 0, shiftY: 0, tiltDeg: 0 };

interface Version1BackupAppProps {
  onSwitchToV2?: () => void;
}

export const Version1BackupApp: React.FC<Version1BackupAppProps> = ({
  onSwitchToV2,
}) => {
  const [activeView, setActiveView] = useState<DisciplineId | 'artist' | null>(null);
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

  return (
    <div
      data-version="v1-backup"
      className="relative min-h-screen w-full overflow-x-clip bg-[#e8e8e4] text-[#121210]"
    >
      {/* Uncoated warm paper base texture across the entire scroll experience */}
      <PaperCanvas variant="base" />

      {/* Rollback bar to return to Version 2 (Updated) */}
      {onSwitchToV2 && (
        <div className="fixed left-4 top-4 z-50 flex items-center gap-3 border border-[#121210]/15 bg-[#efefe9]/95 px-3.5 py-2 backdrop-blur-sm">
          <span className="font-typewriter text-[11px] font-bold tracking-[0.03em] text-[#4b4b47] uppercase">
            Version 1 (Backup)
          </span>
          <span aria-hidden="true" className="text-[#121210]/25">
            ·
          </span>
          <button
            type="button"
            onClick={onSwitchToV2}
            className="font-typewriter cursor-pointer text-[11px] font-bold tracking-[0.02em] text-[#121210] underline underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210]"
          >
            Switch to Version 2 (Updated)
          </button>
        </div>
      )}

      {/* Section 1: Exact full-viewport hero matching the original reference */}
      <main
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative z-10 h-screen w-full overflow-hidden"
      >
        <h1 className="sr-only">Saachi Sadhwani Portfolio</h1>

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

      {/* Section 2: Scroll-scrubbed 3D curved ribbon to 3x2 grid placeholder animation */}
      <ScrollMotionShowcase reducedMotion={reducedMotion} />

      {/* Subtle overprint paper grain unifying ink and paper stock */}
      <PaperCanvas variant="overprint" />

      {/* Minimal monochrome editorial archive / artist profile drawer */}
      <EditorialDrawer
        activeView={activeView}
        onSelectDiscipline={(id) => setActiveView(id)}
        onClose={() => setActiveView(null)}
      />
    </div>
  );
};
