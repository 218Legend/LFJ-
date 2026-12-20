import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import {
  WEBSITE_ACTS,
  WEBSITE_CATEGORIES,
  WEBSITE_PLATES,
  computeActVisibility,
  computeHeaderThemeMix,
  computeTrackScrollProgress,
  computeWebsiteCardTransform,
  stepDampedProgress,
  type WebsiteCategory,
  type WebsitePlateSpec,
} from '../utils/websitesChoreography';
import type { OriginRectSnapshot } from './SocialMediaPageView';
import {
  WEBSITE_HERO_IMAGES,
  WebsiteLightboxModal,
  WebsitesProductShowcase,
} from './WebsitesProductShowcase';

interface WebsitesPageViewProps {
  originRect: OriginRectSnapshot | null;
  reducedMotion: boolean;
  onClose: () => void;
}

const BRIEF_PLACEHOLDERS = [
  'A flagship architecture studio site in 4 weeks...',
  'An editorial commerce experience for seasonal drops...',
  'A tactile hospitality booking site people remember...',
];

interface HeadlineToken {
  text: string;
  highlight?: boolean;
  lineBreakAfter?: boolean;
}

const DECK_HEADLINE_TOKENS: HeadlineToken[] = [
  { text: 'Every' },
  { text: 'project', lineBreakAfter: true },
  { text: 'starts' },
  { text: 'as' },
  { text: 'a pile of', highlight: true, lineBreakAfter: true },
  { text: 'ideas.', highlight: true },
  { text: 'I' },
  { text: 'pull' },
  { text: 'out', lineBreakAfter: true },
  { text: 'the one that', highlight: true, lineBreakAfter: true },
  { text: 'sells.', highlight: true },
];

const ORBIT_HEADLINE_TOKENS: { text: string; accent?: boolean }[] = [
  { text: 'Speed', accent: true },
  { text: 'is' },
  { text: 'a' },
  { text: 'feature.' },
  { text: 'Most' },
  { text: 'websites' },
  { text: 'take' },
  { text: 'months.' },
  { text: 'Mine' },
  { text: 'go' },
  { text: 'live' },
  { text: 'in' },
  { text: 'weeks', accent: true },
  { text: '—' },
  { text: 'strategy,' },
  { text: 'design' },
  { text: 'and' },
  { text: 'code' },
  { text: 'moving' },
  { text: 'in' },
  { text: 'one' },
  { text: 'direction:' },
  { text: 'toward' },
  { text: 'your' },
  { text: 'customer.' },
];

function lerpChannel(a: number, b: number, t: number): number {
  return Math.round(a + (b - a) * Math.min(1, Math.max(0, t)));
}

function getElementScrollTop(scroller: HTMLElement, target: HTMLElement): number {
  return (
    target.getBoundingClientRect().top -
    scroller.getBoundingClientRect().top +
    scroller.scrollTop
  );
}

/**
 * Borderless, full-bleed editorial website hero card rendered on each of the 14 3D plates.
 * Matches the reference video's art-directed full-bleed website screenshots (no macOS chrome
 * bars or empty grey wireframe blocks), pairing each bespoke photograph with crisp hero typography.
 */
const WebsitePlateCard: React.FC<{
  plate: WebsitePlateSpec;
  isPulledOut: boolean;
  isCompact: boolean;
}> = ({ plate, isPulledOut, isCompact }) => {
  const heroSrc = WEBSITE_HERO_IMAGES[plate.heroImageKey];
  const isLightPoster = plate.posterTone === 'light';

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-[6px] transition-shadow duration-300"
      style={{
        backgroundColor: plate.bg,
        boxShadow: isPulledOut
          ? '0 28px 56px -14px rgba(12,12,10,0.42), 0 0 0 1px rgba(18,18,16,0.16)'
          : '0 14px 30px -10px rgba(12,12,10,0.28), 0 0 0 0.5px rgba(18,18,16,0.12)',
      }}
    >
      {/* Full-Bleed Editorial Website Hero Photograph */}
      <img
        src={heroSrc}
        alt={`${plate.title} website preview`}
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover"
      />

      {/* Subtle directional scrim for effortless legibility without darkening bright editorial shots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isLightPoster
            ? 'linear-gradient(180deg, rgba(242,241,236,0.22) 0%, rgba(18,18,16,0) 36%, rgba(18,18,16,0.48) 100%)'
            : 'linear-gradient(180deg, rgba(12,12,10,0.34) 0%, rgba(12,12,10,0.06) 44%, rgba(12,12,10,0.68) 100%)',
        }}
      />

      {/* Authentic Website Micro-Header & Bold Art-Directed Brand Wordmark */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-2 sm:p-2.5">
        {/* Micro site nav row */}
        <div
          className={`flex items-center justify-between text-[5.5px] font-bold tracking-[0.08em] uppercase sm:text-[6.5px] ${
            isLightPoster ? 'text-[#141412]/80' : 'text-[#efefe9]/80'
          }`}
        >
          <span className="font-typewriter truncate">{plate.domain}</span>
          {!isCompact && (
            <span className="font-typewriter shrink-0 tabular-nums opacity-75">
              {plate.year}
            </span>
          )}
        </div>

        {/* Distinct Website Hero Poster Typography */}
        <div className="flex items-end justify-between gap-1.5">
          <div className="min-w-0">
            <p
              className={`truncate leading-[0.94] text-[#f5f5f0] drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)] ${
                plate.layoutVariant === 'editorial' || plate.layoutVariant === 'minimal'
                  ? 'font-editorial-serif text-[16px] tracking-[-0.01em] sm:text-[23px]'
                  : 'font-portfolio-display text-[12px] font-semibold tracking-[-0.04em] uppercase sm:text-[17px]'
              }`}
            >
              {plate.posterMark}
            </p>
            {!isCompact && (
              <p className="font-typewriter mt-0.5 truncate text-[5.5px] tracking-[0.09em] text-[#efefe9]/85 uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)] sm:text-[6px]">
                {plate.posterSubtitle}
              </p>
            )}
          </div>
          {!isCompact && (
            <span className="font-typewriter shrink-0 text-[5.5px] tracking-[0.06em] text-[#efefe9]/80 uppercase">
              {plate.categoryLabel}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export const WebsitesPageView: React.FC<WebsitesPageViewProps> = ({
  originRect,
  reducedMotion,
  onClose,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const featuredSectionRef = useRef<HTMLElement | null>(null);
  const lightArchiveSectionRef = useRef<HTMLElement | null>(null);
  const briefSectionRef = useRef<HTMLElement | null>(null);
  const transitionTimerRef = useRef<number | null>(null);

  // Damped inertia refs so wheel scrolling feels heavy, fluid, and cinema-grade
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const dampingRafRef = useRef(0);

  const [progress, setProgress] = useState(0);
  const [isPastTrack, setIsPastTrack] = useState(false);
  const [isInLightArchive, setIsInLightArchive] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<WebsiteCategory>('all');
  const [isCategoryAnimating, setIsCategoryAnimating] = useState(false);
  const [ambientTimeSec, setAmbientTimeSec] = useState(0);
  const [briefInput, setBriefInput] = useState('');
  const [briefSubmitted, setBriefSubmitted] = useState<string | null>(null);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [inspectedPlate, setInspectedPlate] = useState<WebsitePlateSpec | null>(null);
  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));

  // Lock background page scroll & wire smart Escape handling (closes lightbox before page)
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (inspectedPlate) {
          setInspectedPlate(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, [onClose, inspectedPlate]);

  // Cycle Act 3 brief placeholder gently
  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setPlaceholderIdx((prev) => (prev + 1) % BRIEF_PLACEHOLDERS.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  // Scrub progress [0..1] strictly over the animation track with damped inertia smoothing
  useEffect(() => {
    const scroller = scrollContainerRef.current;
    if (!scroller) return;

    const updateViewport = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };

    let lastTickMs = performance.now();

    const pumpDamping = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTickMs) / 1000));
      lastTickMs = now;

      const step = stepDampedProgress(
        smoothProgressRef.current,
        targetProgressRef.current,
        dt,
        7.5
      );
      smoothProgressRef.current = step.value;
      setProgress(step.value);

      if (!step.settled) {
        dampingRafRef.current = window.requestAnimationFrame(pumpDamping);
      } else {
        dampingRafRef.current = 0;
      }
    };

    const readProgress = () => {
      const trackEl = trackRef.current;
      if (!trackEl) return;
      const stageH = Math.max(520, scroller.clientHeight - 56);
      const trackTop = getElementScrollTop(scroller, trackEl);
      const trackH = trackEl.offsetHeight;

      const nextTarget = computeTrackScrollProgress(
        scroller.scrollTop,
        trackTop,
        trackH,
        stageH
      );
      targetProgressRef.current = nextTarget;

      if (reducedMotion) {
        smoothProgressRef.current = nextTarget;
        setProgress(nextTarget);
      } else if (!dampingRafRef.current) {
        lastTickMs = performance.now();
        dampingRafRef.current = window.requestAnimationFrame(pumpDamping);
      }

      const featuredEl = featuredSectionRef.current;
      if (featuredEl) {
        const featuredTop = getElementScrollTop(scroller, featuredEl);
        setIsPastTrack(scroller.scrollTop >= featuredTop - 96);
      }

      const archiveEl = lightArchiveSectionRef.current;
      if (archiveEl) {
        const archiveTop = getElementScrollTop(scroller, archiveEl);
        setIsInLightArchive(scroller.scrollTop >= archiveTop - 64);
      }
    };

    updateViewport();
    readProgress();
    scroller.addEventListener('scroll', readProgress, { passive: true });
    window.addEventListener('resize', updateViewport);

    return () => {
      scroller.removeEventListener('scroll', readProgress);
      window.removeEventListener('resize', updateViewport);
      if (dampingRafRef.current) {
        window.cancelAnimationFrame(dampingRafRef.current);
        dampingRafRef.current = 0;
      }
    };
  }, [reducedMotion]);

  // Gentle ambient life when resting on Act 1A arch, Act 3 concave ribbon, or Act 4 vortex
  // Automatically pauses when scrolling past into the Product Showcase or opening Lightbox
  const isAmbientActive =
    !reducedMotion && !isPastTrack && !inspectedPlate && (progress < 0.085 || progress > 0.7);
  useEffect(() => {
    if (!isAmbientActive) return;
    let rafId = 0;
    let lastTime = performance.now();
    let accum = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      accum += dt;
      if (accum >= 1 / 30) {
        const step = accum;
        accum = 0;
        setAmbientTimeSec((prev) => prev + step);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isAmbientActive]);

  const jumpToTrackProgress = useCallback(
    (targetProgress: number) => {
      const scroller = scrollContainerRef.current;
      const trackEl = trackRef.current;
      if (!scroller || !trackEl) return;
      const stageH = Math.max(520, scroller.clientHeight - 56);
      const trackTop = getElementScrollTop(scroller, trackEl);
      const span = Math.max(1, trackEl.offsetHeight - stageH);
      scroller.scrollTo({
        top: trackTop + Math.min(1, Math.max(0, targetProgress)) * span,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    },
    [reducedMotion]
  );

  const scrollToSection = useCallback(
    (sectionRef: React.RefObject<HTMLElement | null>) => {
      const scroller = scrollContainerRef.current;
      const target = sectionRef.current;
      if (!scroller || !target) return;
      const targetTop = getElementScrollTop(scroller, target);
      scroller.scrollTo({
        top: Math.max(0, targetTop - 56),
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    },
    [reducedMotion]
  );

  const handleSelectCategory = useCallback(
    (category: WebsiteCategory) => {
      setSelectedCategory((prev) => (prev === category && category !== 'all' ? 'all' : category));
      if (!reducedMotion) {
        setIsCategoryAnimating(true);
        if (transitionTimerRef.current !== null) {
          window.clearTimeout(transitionTimerRef.current);
        }
        transitionTimerRef.current = window.setTimeout(() => {
          setIsCategoryAnimating(false);
          transitionTimerRef.current = null;
        }, 720);
      }
    },
    [reducedMotion]
  );

  const handleBriefSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = briefInput.trim();
    if (!trimmed) return;
    setBriefSubmitted(trimmed);
    setBriefInput('');
  };

  const handleStartSimilarBrief = useCallback(
    (plate: WebsitePlateSpec) => {
      setInspectedPlate(null);
      setBriefSubmitted(
        `Similar to ${plate.title} (${plate.categoryLabel}) — looking for a 4-week website build.`
      );
      window.setTimeout(() => {
        scrollToSection(briefSectionRef);
      }, 60);
    },
    [scrollToSection]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<WebsiteCategory, number> = {
      all: WEBSITE_PLATES.length,
      editorial: 0,
      architecture: 0,
      ecommerce: 0,
      fashion: 0,
      hospitality: 0,
    };
    for (const plate of WEBSITE_PLATES) {
      counts[plate.category] += 1;
    }
    return counts;
  }, []);

  const pulledCardSlotMap = useMemo(() => {
    const map = new Map<number, { slotIndex: number; totalCount: number }>();
    if (selectedCategory === 'all') return map;
    const matchingIndices: number[] = [];
    WEBSITE_PLATES.forEach((plate, idx) => {
      if (plate.category === selectedCategory) matchingIndices.push(idx);
    });
    matchingIndices.forEach((cardIdx, slotIndex) => {
      map.set(cardIdx, { slotIndex, totalCount: matchingIndices.length });
    });
    return map;
  }, [selectedCategory]);

  const stageHeight = Math.max(520, viewport.height - 56);
  const isCompact = viewport.width < 768;
  const cardWidth = isCompact ? 156 : 232;
  const cardHeight = isCompact ? 100 : 148;

  const vis = useMemo(
    () => computeActVisibility(progress, viewport.width),
    [progress, viewport.width]
  );

  const cardTransforms = useMemo(
    () =>
      WEBSITE_PLATES.map((_, idx) => {
        const pulled = pulledCardSlotMap.get(idx);
        return computeWebsiteCardTransform(
          idx,
          WEBSITE_PLATES.length,
          progress,
          viewport.width,
          stageHeight,
          {
            isPulledOut: Boolean(pulled),
            pulledSlotIndex: pulled?.slotIndex,
            pulledTotalCount: pulled?.totalCount,
            ambientTimeSec: progress < 0.085 || progress > 0.7 ? ambientTimeSec : 0,
          }
        );
      }),
    [progress, viewport.width, stageHeight, pulledCardSlotMap, ambientTimeSec]
  );

  // Smoothly interpolate paper (#e8e8e4) -> deep obsidian (#0e0e0d) entering Act 4, and restore paper in Archive
  const stageDarkMix = vis.darkModeMix;
  const headerDarkMix = computeHeaderThemeMix(stageDarkMix, isInLightArchive);

  const stageBgRgb = `rgb(${lerpChannel(232, 14, stageDarkMix)}, ${lerpChannel(232, 14, stageDarkMix)}, ${lerpChannel(228, 13, stageDarkMix)})`;
  const headerInkRgb = `rgb(${lerpChannel(18, 239, headerDarkMix)}, ${lerpChannel(18, 239, headerDarkMix)}, ${lerpChannel(16, 233, headerDarkMix)})`;
  const headerBorderColor =
    headerDarkMix > 0.5 ? 'rgba(239,239,233,0.12)' : 'rgba(18,18,16,0.10)';
  const headerBgRgba = `rgba(${lerpChannel(232, 14, headerDarkMix)}, ${lerpChannel(232, 14, headerDarkMix)}, ${lerpChannel(228, 13, headerDarkMix)}, 0.90)`;

  const vw = viewport.width;
  const vh = viewport.height;
  const initialMorph =
    originRect && !reducedMotion
      ? {
          x: originRect.left + originRect.width / 2 - vw / 2,
          y: originRect.top + originRect.height / 2 - vh / 2,
          scaleX: Math.max(0.15, originRect.width / Math.max(1, vw)),
          scaleY: Math.max(0.15, originRect.height / Math.max(1, vh)),
          borderRadius: 24,
          opacity: 0.9,
        }
      : {
          x: 0,
          y: 0,
          scaleX: 1,
          scaleY: 1,
          borderRadius: 0,
          opacity: 0,
        };

  // True horizontal-only motion-blur streak filter for Act 1C -> Act 2 shoot-out (matches video 00:05.0-00:05.5)
  const useHorizontalStreakFilter = !reducedMotion && vis.hero.motionBlurPx > 0.4;
  const heroHorizontalBlurFilter = useHorizontalStreakFilter
    ? 'url(#websites-hero-hblur)'
    : 'none';

  const activeCategoryLabel =
    WEBSITE_CATEGORIES.find((c) => c.id === selectedCategory)?.label ?? 'All';

  const displayedShippedCount =
    selectedCategory === 'all' ? vis.decksShippedCount : categoryCounts[selectedCategory];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Websites Expanded View"
      data-testid="websites-expanded-view"
      initial={initialMorph}
      animate={{
        x: 0,
        y: 0,
        scaleX: 1,
        scaleY: 1,
        borderRadius: 0,
        opacity: 1,
      }}
      exit={initialMorph}
      transition={
        reducedMotion
          ? { duration: 0.15 }
          : { duration: 0.48, ease: [0.22, 1, 0.36, 1] }
      }
      className="fixed inset-0 z-50 overflow-hidden bg-[#e8e8e4] text-[#121210] shadow-[0_32px_90px_rgba(18,18,16,0.28)]"
    >
      {/* Hidden SVG Filter providing authentic horizontal-only directional motion blur (stdDeviation="X 0") */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed h-0 w-0 overflow-hidden"
        focusable="false"
      >
        <defs>
          <filter
            id="websites-hero-hblur"
            x="-60%"
            y="-40%"
            width="220%"
            height="180%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation={`${vis.hero.motionBlurPx.toFixed(1)} 0`}
            />
          </filter>
        </defs>
      </svg>

      {/* Internal Scroll Container Driving 4-Act Motion Intro -> Live Product Showcase */}
      <div
        ref={scrollContainerRef}
        data-testid="websites-scroll-container"
        className="h-full w-full overflow-x-clip overflow-y-auto"
        style={{ backgroundColor: stageBgRgb }}
      >
        {/* Clean 3-Zone Adaptive Sticky Top Bar */}
        <header
          className="sticky top-0 z-40 h-[56px] border-b backdrop-blur-md transition-colors duration-200"
          style={{
            backgroundColor: headerBgRgba,
            borderColor: headerBorderColor,
            color: headerInkRgb,
          }}
        >
          <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between gap-4 px-4 md:gap-8 md:px-8">
            {/* Zone 1: Back Action */}
            <button
              type="button"
              data-testid="websites-back-btn"
              onClick={onClose}
              className="font-typewriter inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap text-xs font-bold tracking-[0.03em] transition-opacity hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4"
              style={{ color: headerInkRgb }}
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Folders</span>
            </button>

            {/* Zone 2: Concise Single-Line Scrubber Navigation */}
            <nav
              aria-label="Websites page navigation"
              className="hidden items-center gap-5 md:flex"
            >
              {WEBSITE_ACTS.map((act) => {
                const isActive = !isPastTrack && vis.activeActId === act.id;
                return (
                  <button
                    key={act.id}
                    type="button"
                    data-testid={`websites-act-btn-${act.number}`}
                    onClick={() => jumpToTrackProgress(act.targetProgress)}
                    className={`font-typewriter shrink-0 cursor-pointer whitespace-nowrap py-1 text-[11px] tracking-[0.03em] transition-opacity ${
                      isActive
                        ? 'font-bold underline underline-offset-4 opacity-100'
                        : 'opacity-60 hover:opacity-100'
                    }`}
                    style={{ color: headerInkRgb }}
                  >
                    {act.number} · {act.label}
                  </button>
                );
              })}
              <button
                type="button"
                data-testid="websites-nav-product"
                onClick={() => scrollToSection(featuredSectionRef)}
                className={`font-typewriter shrink-0 cursor-pointer whitespace-nowrap py-1 text-[11px] tracking-[0.03em] transition-opacity ${
                  isPastTrack
                    ? 'font-bold underline underline-offset-4 opacity-100'
                    : 'opacity-70 hover:opacity-100'
                }`}
                style={{ color: headerInkRgb }}
              >
                05 · Websites
              </button>
            </nav>

            {/* Zone 3: Single Primary Escape Hatch / Action */}
            <div className="shrink-0">
              {isPastTrack ? (
                <button
                  type="button"
                  data-testid="websites-header-cta"
                  onClick={() => scrollToSection(briefSectionRef)}
                  className="font-typewriter inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-[11px] font-bold tracking-[0.03em] transition-opacity hover:opacity-85"
                  style={{
                    backgroundColor: headerDarkMix > 0.5 ? '#efefe9' : '#121210',
                    color: headerDarkMix > 0.5 ? '#121210' : '#efefe9',
                  }}
                >
                  <span>Start Brief</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  data-testid="websites-skip-to-work"
                  onClick={() => scrollToSection(featuredSectionRef)}
                  className="font-typewriter inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-[11px] font-bold tracking-[0.03em] transition-opacity hover:opacity-75"
                  style={{
                    borderColor: headerBorderColor,
                    color: headerInkRgb,
                  }}
                >
                  <span>Skip to Sites</span>
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Quiet Scroll Progress Hairline Along Header Bottom Edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left transition-opacity duration-300"
            style={{
              opacity: isPastTrack ? 0 : 0.45,
              backgroundColor: headerInkRgb,
              transform: `scaleX(${progress.toFixed(4)})`,
            }}
          />
        </header>

        {/* ===================================================================== */}
        {/* PART 1: SLOWER, CINEMA-PACED 4-ACT MOTION SHOWREEL (680vh TRACK)      */}
        {/* ===================================================================== */}
        <div
          ref={trackRef}
          data-testid="websites-scroll-track"
          data-progress={progress.toFixed(3)}
          data-act={vis.activeActId}
          data-category={selectedCategory}
          className="relative h-[680vh] w-full"
        >
          {/* Sticky Full-Height 3D Presentation Stage */}
          <div
            data-testid="websites-stage"
            className="sticky top-[56px] h-[calc(100vh-56px)] w-full overflow-hidden"
            style={{ backgroundColor: stageBgRgb }}
          >
            {/* Luminous Central Aperture Iris Glow in Act 4 Dark Vortex (matches video 00:16-00:17.5) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0"
              style={{
                opacity: vis.orbitOpacity,
                background:
                  'radial-gradient(circle at 54.5% 48%, rgba(126,146,196,0.34) 0%, rgba(74,90,136,0.18) 16%, rgba(28,32,48,0.08) 32%, rgba(14,14,13,0) 58%)',
              }}
            />

            {/* ACT 1 (00:00–00:05.8): EDITORIAL SERIF HERO + HORIZONTAL STREAK EXIT */}
            {vis.hero.opacity > 0.01 && (
              <div
                data-testid="websites-act-1-hero"
                aria-hidden={vis.hero.opacity < 0.2}
                className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center"
                style={{ opacity: vis.hero.opacity }}
              >
                <h1
                  data-testid="websites-hero-top"
                  className="font-editorial-serif whitespace-nowrap text-[clamp(3.1rem,9.2vw,8.6rem)] leading-[0.88] font-normal tracking-[-0.025em] text-[#121210] will-change-transform"
                  style={{
                    transform: `translate3d(${vis.hero.topLineX.toFixed(1)}px, -28%, 0) scaleX(${vis.hero.scaleXStretch})`,
                    filter: heroHorizontalBlurFilter,
                  }}
                >
                  I build <span className="italic">websites</span>
                </h1>

                <p
                  className="font-portfolio-display -mt-3 mb-7 max-w-[34ch] text-[11px] leading-[1.45] text-[#4b4b47] sm:-mt-4 sm:mb-9 sm:text-[13px]"
                  style={{ opacity: vis.hero.subtitleOpacity }}
                >
                  Independent visual director &amp; developer.
                  <br />
                  Strategy, design and code, live in weeks.
                </p>

                <div
                  data-testid="websites-hero-bottom"
                  className="font-editorial-serif whitespace-nowrap text-[clamp(3.1rem,9.2vw,8.6rem)] leading-[0.88] font-normal tracking-[-0.025em] text-[#121210] will-change-transform"
                  style={{
                    transform: `translate3d(${vis.hero.bottomLineX.toFixed(1)}px, 14%, 0) scaleX(${vis.hero.scaleXStretch})`,
                    filter: heroHorizontalBlurFilter,
                  }}
                >
                  people remember.
                </div>

                {/* Gentle Bottom Scroll Cue + Instant Skip to Product */}
                <div
                  className="pointer-events-auto absolute bottom-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 px-4"
                  style={{ opacity: Math.max(0, 1 - progress * 9) }}
                >
                  <span className="font-typewriter text-[10px] font-bold tracking-[0.07em] text-[#4b4b47] uppercase">
                    Scroll to explore ↓
                  </span>
                  <button
                    type="button"
                    onClick={() => scrollToSection(featuredSectionRef)}
                    className="font-typewriter cursor-pointer text-[10px] font-bold tracking-[0.06em] text-[#121210] uppercase underline decoration-[#121210]/45 underline-offset-4 transition-opacity hover:opacity-65"
                  >
                    Inspect live sites ↓
                  </button>
                </div>
              </div>
            )}

            {/* CONTINUOUS 3D PERSPECTIVE CARD STAGE (ALL 14 FULL-BLEED WEBSITE PLATES) */}
            <div
              className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
              style={{
                perspective: '1250px',
                perspectiveOrigin: '50% 50%',
              }}
            >
              <div
                className="relative h-0 w-0"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {WEBSITE_PLATES.map((plate, idx) => {
                  const t = cardTransforms[idx];
                  if (t.opacity <= 0.01) return null;

                  const isClickableInAct2 = vis.decksOpacity > 0.45;
                  const dimmedInFilter =
                    isClickableInAct2 &&
                    selectedCategory !== 'all' &&
                    !t.isPulledOut;

                  return (
                    <div
                      key={plate.id}
                      data-testid={`website-card-${plate.index}`}
                      data-category={plate.category}
                      data-pulled-out={t.isPulledOut ? 'true' : 'false'}
                      style={{
                        position: 'absolute',
                        width: `${cardWidth}px`,
                        height: `${cardHeight}px`,
                        marginLeft: `${-cardWidth / 2}px`,
                        marginTop: `${-cardHeight / 2}px`,
                        zIndex: t.zIndex,
                        opacity: dimmedInFilter ? t.opacity * 0.44 : t.opacity,
                        pointerEvents: isClickableInAct2 ? 'auto' : 'none',
                        transform: `translate3d(${t.x}px, ${t.y}px, ${t.z}px) rotateX(${t.rotateX}deg) rotateY(${t.rotateY}deg) rotateZ(${t.rotateZ}deg) scale(${t.scale})`,
                        transition: isCategoryAnimating
                          ? 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease'
                          : 'none',
                        backfaceVisibility: 'hidden',
                        willChange: 'transform',
                      }}
                    >
                      {isClickableInAct2 ? (
                        <button
                          type="button"
                          onClick={() => {
                            if (t.isPulledOut) {
                              setInspectedPlate(plate);
                            } else {
                              handleSelectCategory(plate.category);
                            }
                          }}
                          aria-label={
                            t.isPulledOut
                              ? `Inspect live preview of ${plate.title}`
                              : `Pull out ${plate.categoryLabel} websites`
                          }
                          className="block h-full w-full cursor-pointer rounded-[6px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#121210]"
                        >
                          <WebsitePlateCard
                            plate={plate}
                            isPulledOut={t.isPulledOut}
                            isCompact={isCompact}
                          />
                        </button>
                      ) : (
                        <WebsitePlateCard
                          plate={plate}
                          isPulledOut={false}
                          isCompact={isCompact}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ACT 2 (00:06–00:13.5): DUAL ISOMETRIC DECKS + EDITORIAL SERIF COPY + PULL-OUT UI */}
            {vis.decksOpacity > 0.01 && (
              <div
                data-testid="websites-act-2-decks"
                className="pointer-events-none absolute inset-0 z-30"
                style={{ opacity: vis.decksOpacity }}
              >
                <div className="absolute left-5 top-5 max-w-[300px] sm:left-8 sm:top-8 sm:max-w-[360px] md:left-12 md:top-10 md:max-w-[400px]">
                  <div className="font-typewriter flex items-center gap-3 text-[10px] font-bold tracking-[0.06em] text-[#4b4b47] uppercase sm:text-[11px]">
                    <span>INDEX · 02</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums text-[#121210]">
                      Projects shipped{' '}
                      {String(displayedShippedCount).padStart(3, '0')}
                    </span>
                  </div>

                  <h2 className="font-editorial-serif mt-4 text-[clamp(1.9rem,3.4vw,3.3rem)] leading-[1.04] font-normal tracking-[-0.02em] text-[#121210]">
                    {DECK_HEADLINE_TOKENS.map((token, i) => {
                      const threshold = i / DECK_HEADLINE_TOKENS.length;
                      const lit = reducedMotion
                        ? 1
                        : Math.min(
                            1,
                            Math.max(0, (vis.decksWordReveal - threshold * 0.78) / 0.24)
                          );
                      return (
                        <React.Fragment key={`${token.text}-${i}`}>
                          <span
                            className={`inline-block transition-colors duration-200 ${
                              token.highlight
                                ? 'rounded-[4px] px-1.5 py-0'
                                : ''
                            }`}
                            style={{
                              color: `rgba(18, 18, 16, ${(0.22 + lit * 0.78).toFixed(2)})`,
                              backgroundColor: token.highlight
                                ? `rgba(196, 202, 218, ${(lit * 0.68).toFixed(2)})`
                                : 'transparent',
                            }}
                          >
                            {token.text}
                          </span>{' '}
                          {token.lineBreakAfter && <br />}
                        </React.Fragment>
                      );
                    })}
                  </h2>
                </div>

                {/* Right-Aligned Minimal Sector Filter Column (matching video right margin) */}
                <aside
                  aria-label="Filter website plates by category"
                  className="pointer-events-auto absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-xl border border-[#121210]/12 bg-[#e8e8e4]/88 px-3 py-2.5 backdrop-blur-sm md:inset-x-auto md:bottom-12 md:right-12 md:flex-col md:items-end md:gap-1.5 md:border-none md:bg-transparent md:p-0 md:backdrop-blur-none"
                >
                  <span className="font-typewriter hidden text-[9.5px] font-bold tracking-[0.07em] text-[#68675f] uppercase md:mb-1 md:inline">
                    Pull out by sector
                  </span>
                  {WEBSITE_CATEGORIES.map((cat) => {
                    const isSelected = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        data-testid={`websites-filter-${cat.id}`}
                        aria-pressed={isSelected}
                        onClick={() => handleSelectCategory(cat.id)}
                        className={`font-portfolio-display inline-flex min-h-[34px] cursor-pointer items-baseline gap-1 text-xs transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#121210] md:min-h-0 md:text-[13px] ${
                          isSelected
                            ? 'font-semibold text-[#121210] underline decoration-[#121210] decoration-[1.5px] underline-offset-4'
                            : 'font-normal text-[#68675f] hover:text-[#121210]'
                        }`}
                      >
                        <span>{cat.label}</span>
                        <sup className="font-typewriter text-[8.5px] tabular-nums opacity-65">
                          {categoryCounts[cat.id]}
                        </sup>
                      </button>
                    );
                  })}
                </aside>

                {selectedCategory !== 'all' && (
                  <div
                    data-testid="websites-pulled-banner"
                    className="pointer-events-auto absolute bottom-[106px] left-1/2 flex max-w-[calc(100%-24px)] -translate-x-1/2 items-center gap-2.5 rounded-lg border border-[#121210]/14 bg-[#efefe9]/96 px-3 py-1.5 backdrop-blur-sm md:bottom-8 md:gap-3 md:px-3.5"
                  >
                    <span className="font-typewriter truncate text-[9.5px] font-bold tracking-[0.03em] text-[#121210] uppercase md:text-[10px]">
                      {categoryCounts[selectedCategory]} {activeCategoryLabel} · Tap card to preview
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectCategory('all')}
                      className="font-typewriter shrink-0 cursor-pointer whitespace-nowrap text-[9.5px] font-bold text-[#4b4b47] underline underline-offset-2 hover:text-[#121210] md:text-[10px]"
                    >
                      Reset
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* ACT 3 (00:14.0–00:15.5): CONCAVE AMPHITHEATER RIBBON + EDITORIAL SERIF BRIEF BAR */}
            {vis.briefOpacity > 0.01 && (
              <div
                data-testid="websites-act-3-brief"
                className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-between px-5 py-6 sm:py-9 md:py-11"
                style={{ opacity: vis.briefOpacity }}
              >
                <div className="max-w-[700px] text-center">
                  <h2 className="font-editorial-serif text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[0.96] font-normal tracking-[-0.025em] text-[#121210]">
                    Built for the brief.
                    <br />
                    <span className="italic">Tuned</span> for the click.
                  </h2>
                </div>

                <div className="pointer-events-auto flex w-full max-w-[500px] flex-col items-center gap-3.5 text-center">
                  <p className="font-portfolio-display max-w-[44ch] text-xs leading-relaxed text-[#4b4b47] sm:text-[13px]">
                    You bring the brief. We bring the structure, the copy and the
                    code — steering every page until it lands where your customer clicks.
                  </p>

                  {briefSubmitted ? (
                    <div
                      data-testid="websites-brief-confirmation"
                      className="flex w-full items-center justify-between gap-3 rounded-full border border-[#121210]/15 bg-[#161614] px-5 py-2.5 text-left text-[#efefe9] shadow-[0_20px_50px_rgba(18,18,16,0.22)]"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#efefe9] text-[#121210]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-typewriter text-[9.5px] font-bold tracking-[0.05em] text-[#c7bab0] uppercase">
                            Brief synced to scope form
                          </p>
                          <p className="font-portfolio-display truncate text-xs text-[#efefe9] sm:text-sm">
                            “{briefSubmitted}”
                          </p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-3">
                        <button
                          type="button"
                          onClick={() => scrollToSection(briefSectionRef)}
                          className="font-typewriter cursor-pointer text-[10px] font-bold tracking-[0.04em] text-[#efefe9] uppercase underline underline-offset-4 hover:opacity-75"
                        >
                          Finish ↓
                        </button>
                        <button
                          type="button"
                          onClick={() => setBriefSubmitted(null)}
                          className="font-typewriter cursor-pointer text-[10px] font-bold tracking-[0.04em] text-[#a5a49b] uppercase hover:text-[#efefe9]"
                        >
                          Edit
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleBriefSubmit}
                      className="flex w-full items-center gap-2 rounded-full border border-white/10 bg-[#161614] py-1.5 pr-2 pl-5 text-[#efefe9] shadow-[0_22px_54px_rgba(18,18,16,0.24)]"
                    >
                      <label htmlFor="websites-brief-field" className="sr-only">
                        Describe your website brief
                      </label>
                      <input
                        id="websites-brief-field"
                        data-testid="websites-brief-input"
                        type="text"
                        value={briefInput}
                        onChange={(e) => setBriefInput(e.target.value)}
                        placeholder={BRIEF_PLACEHOLDERS[placeholderIdx]}
                        className="font-portfolio-display min-w-0 flex-1 bg-transparent py-2 text-xs text-[#efefe9] placeholder-[#9c9b92] outline-none sm:text-sm"
                      />
                      <button
                        type="submit"
                        data-testid="websites-brief-submit"
                        aria-label="Submit website brief"
                        className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#efefe9] text-[#121210] transition-colors hover:bg-[#d7c8b8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efefe9]"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}

            {/* ACT 4 (00:15.8–00:17.5): DEEP OBSIDIAN 3-RING VORTEX + PROGRESSIVE SPEED COPY */}
            {vis.orbitOpacity > 0.01 && (
              <div
                data-testid="websites-act-4-orbit"
                className="pointer-events-none absolute inset-0 z-30 flex flex-col justify-between p-5 sm:p-8 md:p-12"
                style={{ opacity: vis.orbitOpacity }}
              >
                <div className="flex flex-1 flex-col justify-between gap-4 py-1 md:flex-row md:items-center md:py-0">
                  <div className="max-w-[300px] md:max-w-[345px]">
                    <h2 className="font-portfolio-display text-[clamp(1.2rem,2.1vw,1.9rem)] leading-[1.24] font-medium tracking-[-0.028em] drop-shadow-[0_2px_18px_rgba(14,14,13,0.85)]">
                      {ORBIT_HEADLINE_TOKENS.map((token, idx) => {
                        const threshold = idx / ORBIT_HEADLINE_TOKENS.length;
                        const lit = reducedMotion
                          ? 1
                          : Math.min(
                              1,
                              Math.max(0, (vis.orbitWordReveal - threshold * 0.72) / 0.28)
                            );
                        const color = token.accent
                          ? `rgba(148, 174, 240, ${(0.45 + lit * 0.55).toFixed(2)})`
                          : `rgba(239, 239, 233, ${(0.28 + lit * 0.72).toFixed(2)})`;
                        return (
                          <React.Fragment key={`${token.text}-${idx}`}>
                            <span style={{ color }}>{token.text}</span>{' '}
                          </React.Fragment>
                        );
                      })}
                    </h2>
                  </div>

                  <dl className="mb-3 grid grid-cols-3 gap-4 border-t border-white/10 pt-3 md:mb-0 md:flex md:flex-col md:gap-5 md:border-t-0 md:pt-0 md:text-right">
                    <div>
                      <dd className="font-portfolio-display text-xl font-medium tabular-nums tracking-[-0.03em] text-[#efefe9] sm:text-3xl">
                        4<span className="ml-0.5 text-sm font-normal text-[#a5a49b]">wks</span>
                      </dd>
                      <dt className="font-typewriter mt-0.5 text-[9px] font-bold tracking-[0.06em] text-[#a5a49b] uppercase">
                        Avg. Launch
                      </dt>
                    </div>
                    <div>
                      <dd className="font-portfolio-display text-xl font-medium tabular-nums tracking-[-0.03em] text-[#efefe9] sm:text-3xl">
                        14<span className="text-sm font-normal text-[#a5a49b]">+</span>
                      </dd>
                      <dt className="font-typewriter mt-0.5 text-[9px] font-bold tracking-[0.06em] text-[#a5a49b] uppercase">
                        Sites Shipped
                      </dt>
                    </div>
                    <div>
                      <dd className="font-portfolio-display text-xl font-medium tabular-nums tracking-[-0.03em] text-[#efefe9] sm:text-3xl">
                        4.9<span className="text-sm font-normal text-[#a5a49b]">/5</span>
                      </dd>
                      <dt className="font-typewriter mt-0.5 text-[9px] font-bold tracking-[0.06em] text-[#a5a49b] uppercase">
                        Client Rating
                      </dt>
                    </div>
                  </dl>
                </div>

                {/* Natural Bridge Prompt Inviting Visitors Into the Actual Product Below */}
                <div className="pointer-events-auto flex items-center justify-between gap-4 border-t border-white/12 pt-4 text-[#efefe9]">
                  <span className="font-typewriter hidden text-[10px] tracking-[0.05em] text-[#a5a49b] uppercase sm:inline">
                    End of motion intro · Real builds below
                  </span>
                  <button
                    type="button"
                    data-testid="orbit-scroll-to-product"
                    onClick={() => scrollToSection(featuredSectionRef)}
                    className="font-typewriter mx-auto inline-flex min-h-[38px] cursor-pointer items-center gap-2 text-xs font-bold tracking-[0.04em] text-[#efefe9] transition-opacity hover:opacity-75 sm:mx-0"
                  >
                    <span>Inspect Shipped Websites</span>
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ===================================================================== */}
        {/* PART 2: THE ACTUAL PRODUCT SHOWCASE (FEATURED SPECIMENS + ARCHIVE)    */}
        {/* ===================================================================== */}
        <WebsitesProductShowcase
          featuredSectionRef={featuredSectionRef}
          lightArchiveSectionRef={lightArchiveSectionRef}
          briefSectionRef={briefSectionRef}
          initialBriefDraft={briefSubmitted ?? ''}
          onInspectPlate={(plate) => setInspectedPlate(plate)}
          onReplayIntro={() => jumpToTrackProgress(0)}
          onClose={onClose}
        />
      </div>

      {/* Fullscreen Interactive Website Specimen Lightbox */}
      {inspectedPlate && (
        <WebsiteLightboxModal
          plate={inspectedPlate}
          onClose={() => setInspectedPlate(null)}
          onStartSimilarBrief={handleStartSimilarBrief}
        />
      )}
    </motion.div>
  );
};
