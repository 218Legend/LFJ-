import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import {
  SCROLL_PHASES,
  clamp01,
  computeActivePhase,
  computeCardTransform,
  computeClosingFooterProgress,
  computeFilePeekProgress,
  computeGridMetrics,
  computeSplitTextState,
} from '../utils/scrollChoreography';
import { FOLDER_PLATES, FolderPlateAsset } from './FolderPlateAsset';
import type { OriginRectSnapshot } from './SocialMediaPageView';

interface ScrollMotionShowcaseProps {
  reducedMotion: boolean;
  onOpenSocialMedia?: (originRect: OriginRectSnapshot) => void;
  onOpenWebsites?: (originRect: OriginRectSnapshot) => void;
  onOpenAds?: (originRect: OriginRectSnapshot) => void;
}

export const ScrollMotionShowcase: React.FC<ScrollMotionShowcaseProps> = ({
  reducedMotion,
  onOpenSocialMedia,
  onOpenWebsites,
  onOpenAds,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  // Fixed first value so the pre-rendered HTML and the first client render match;
  // the effect below swaps in the real window size right after mount.
  const [viewport, setViewport] = useState({ width: 1440, height: 900 });

  useEffect(() => {
    const updateViewport = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };

    const updateScroll = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollableDistance = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollableDistance;
      setProgress(clamp01(raw));
    };

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateScroll();
      });
    };

    updateViewport();
    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateViewport);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateViewport);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const jumpToProgress = useCallback((target: number) => {
    const el = trackRef.current;
    if (!el) return;
    const trackTop = el.getBoundingClientRect().top + window.scrollY;
    const scrollableDistance = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: trackTop + clamp01(target) * scrollableDistance,
      behavior: 'smooth',
    });
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const effectiveProgress = reducedMotion ? Math.max(0.98, progress) : progress;

  const gridMetrics = useMemo(
    () => computeGridMetrics(viewport.width, viewport.height),
    [viewport.width, viewport.height]
  );

  const splitText = useMemo(
    () => computeSplitTextState(effectiveProgress, viewport.width, viewport.height),
    [effectiveProgress, viewport.width, viewport.height]
  );

  const cardTransforms = useMemo(
    () =>
      FOLDER_PLATES.map((_, index) =>
        computeCardTransform(index, effectiveProgress, viewport.width, viewport.height)
      ),
    [effectiveProgress, viewport.width, viewport.height]
  );

  const peekProgresses = useMemo(
    () =>
      FOLDER_PLATES.map((_, index) =>
        computeFilePeekProgress(index, effectiveProgress)
      ),
    [effectiveProgress]
  );

  const footerProgress = useMemo(
    () => computeClosingFooterProgress(effectiveProgress),
    [effectiveProgress]
  );

  const activePhase = useMemo(
    () => computeActivePhase(effectiveProgress),
    [effectiveProgress]
  );

  const percentLabel = `${Math.round(progress * 100)
    .toString()
    .padStart(2, '0')}%`;

  return (
    <section
      id="motion-sequence"
      aria-label="Scroll-scrubbed motion sequence"
      ref={trackRef}
      data-testid="scroll-motion-track"
      data-progress={progress.toFixed(3)}
      data-phase={activePhase.id}
      className="relative z-10 h-[360vh] w-full border-t border-[#f6f1e8]/10"
    >
      {/* Sticky full-viewport 3D stage scrubbed directly by scroll */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Quiet top editorial header inside the motion stage */}
        <div className="pointer-events-none absolute inset-x-0 top-[84px] z-40 flex items-center justify-between px-5 md:top-[88px] md:px-[2.2%]">
          <span className="font-typewriter text-[10px] font-bold tracking-[0.04em] text-[#f6f1e8]/70 uppercase md:text-[clamp(10px,0.78vw,12px)]">
            LFJ · Selected Work
          </span>
          <span className="font-typewriter text-[10px] font-bold tabular-nums tracking-[0.04em] text-[#f6f1e8]/70 md:text-[clamp(10px,0.78vw,12px)]">
            {activePhase.number} / {percentLabel}
          </span>
        </div>

        {/* Phase 0 -> Phase 1 split background display typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden"
          style={{ opacity: splitText.opacity }}
        >
          <div
            className="font-portfolio-display absolute whitespace-nowrap text-[clamp(2.4rem,6.8vw,6.4rem)] font-normal tracking-[-0.035em] text-[#f6f1e8] uppercase will-change-transform"
            style={{
              transform: `translate3d(${splitText.leftX.toFixed(1)}px, ${splitText.leftY.toFixed(1)}px, 0)`,
            }}
          >
            Our
          </div>

          <div
            className="font-typewriter absolute max-w-[22ch] text-center text-[10px] leading-relaxed tracking-[0.04em] text-[#b3aa9c] uppercase md:text-[11px]"
            style={{ opacity: splitText.captionOpacity }}
          >
            Selected projects
            <br />
            Social media, websites and ads. More coming soon.
          </div>

          <div
            className="font-portfolio-display absolute whitespace-nowrap text-[clamp(2.4rem,6.8vw,6.4rem)] font-normal tracking-[-0.035em] text-[#f6f1e8] uppercase will-change-transform"
            style={{
              transform: `translate3d(${splitText.rightX.toFixed(1)}px, ${splitText.rightY.toFixed(1)}px, 0)`,
            }}
          >
            Work
          </div>
        </div>

        {/* 3D Perspective Stage hosting the 6 scroll-scrubbed folder plate assets */}
        <div
          className="absolute inset-0 z-20 flex items-center justify-center"
          style={{
            perspective: '1400px',
            perspectiveOrigin: '50% 48%',
          }}
        >
          <div
            className="relative h-0 w-0"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {FOLDER_PLATES.map((plate, index) => {
              const t = cardTransforms[index];
              const peek = peekProgresses[index];
              return (
                <article
                  key={plate.id}
                  data-testid={plate.id}
                  className="absolute will-change-transform"
                  style={{
                    width: `${gridMetrics.cardWidth.toFixed(1)}px`,
                    height: `${gridMetrics.cardHeight.toFixed(1)}px`,
                    marginLeft: `${(-gridMetrics.cardWidth / 2).toFixed(1)}px`,
                    marginTop: `${(-gridMetrics.cardHeight / 2).toFixed(1)}px`,
                    opacity: t.opacity,
                    zIndex: t.zIndex,
                    backfaceVisibility: 'hidden',
                    transform: `translate3d(${t.x.toFixed(1)}px, ${t.y.toFixed(1)}px, ${t.z.toFixed(1)}px) rotateX(${t.rotateX.toFixed(2)}deg) rotateY(${t.rotateY.toFixed(2)}deg) rotateZ(${t.rotateZ.toFixed(2)}deg) scale(${t.scale.toFixed(3)})`,
                  }}
                >
                  {plate.interactive &&
                  ((plate.id === 'card-01' && onOpenSocialMedia) ||
                    (plate.id === 'card-02' && onOpenWebsites) ||
                    (plate.id === 'card-03' && onOpenAds)) ? (
                    <button
                      type="button"
                      data-testid={
                        plate.id === 'card-01'
                          ? 'open-social-media-folder'
                          : plate.id === 'card-02'
                            ? 'open-websites-folder'
                            : 'open-ads-folder'
                      }
                      aria-label={`Open ${plate.label} expanded view`}
                      onClick={(event) => {
                        const rect = event.currentTarget.getBoundingClientRect();
                        const snapshot: OriginRectSnapshot = {
                          top: rect.top,
                          left: rect.left,
                          width: rect.width,
                          height: rect.height,
                        };
                        if (plate.id === 'card-01') {
                          onOpenSocialMedia?.(snapshot);
                        } else if (plate.id === 'card-02') {
                          onOpenWebsites?.(snapshot);
                        } else if (plate.id === 'card-03') {
                          onOpenAds?.(snapshot);
                        }
                      }}
                      className="block h-full w-full cursor-pointer rounded-[10px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f6f1e8]"
                    >
                      <FolderPlateAsset plate={plate} peekProgress={peek} />
                    </button>
                  ) : (
                    <FolderPlateAsset plate={plate} peekProgress={peek} />
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Interactive phase scrubber bar mirroring the hero's 4-column typewriter baseline */}
        <nav
          aria-label="Animation phases"
          className="absolute inset-x-0 bottom-5 z-30 grid grid-cols-2 gap-x-4 gap-y-1 px-5 transition-opacity duration-200 md:bottom-[5.2%] md:flex md:items-center md:justify-between md:px-[2.2%]"
          style={{ opacity: Math.max(0, 1 - footerProgress * 1.4) }}
        >
          {SCROLL_PHASES.map((phase) => {
            const isCurrent = activePhase.id === phase.id;
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => jumpToProgress(phase.targetProgress)}
                className={`font-typewriter min-h-[40px] cursor-pointer whitespace-nowrap text-left text-[11px] tracking-[0.01em] transition-colors even:text-right focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f6f1e8] md:min-h-0 md:py-1.5 md:text-left md:text-[clamp(10px,0.8vw,13px)] md:even:text-left ${
                  isCurrent
                    ? 'font-bold text-[#f6f1e8] underline decoration-[#f6f1e8]/60 underline-offset-4'
                    : 'font-normal text-[#b3aa9c] hover:text-[#f6f1e8]'
                }`}
              >
                {phase.number} · {phase.label}
              </button>
            );
          })}
        </nav>

        {/* Closing dark editorial footer strip rising at the end of the scroll track (00:12 -> 00:13) */}
        <div
          className="absolute inset-x-0 bottom-0 z-40 flex h-16 items-center justify-between bg-[#0e0b09] px-5 text-[#e6e1d8] will-change-transform md:h-20 md:px-[2.2%]"
          style={{
            transform: `translate3d(0, ${((1 - footerProgress) * 100).toFixed(1)}%, 0)`,
            pointerEvents: footerProgress > 0.35 ? 'auto' : 'none',
          }}
        >
          <span className="font-typewriter text-[10px] font-bold tracking-[0.04em] uppercase md:text-xs">
            End of folders · 3 live · 3 coming soon
          </span>
          <div className="flex items-center gap-4">
            <a
              href="#about"
              className="font-typewriter inline-flex min-h-[40px] items-center gap-1.5 px-2 py-1.5 text-[11px] font-bold tracking-[0.02em] text-[#cac6be] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6e1d8]"
            >
              <span>About us</span>
              <span aria-hidden="true">↓</span>
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="font-typewriter inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 px-2 py-1.5 text-[11px] font-bold tracking-[0.02em] text-[#e6e1d8] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6e1d8]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
