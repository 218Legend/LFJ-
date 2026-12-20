import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUp, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  computeBezelSlotIntensity,
  computeNearestSnapTarget,
  stepDampedCarousel,
  wrapTrackPosition,
  type CurvedCarouselConfig,
} from '../utils/phonePassThrough';
import {
  CurvedPhoneCarouselCanvas,
  type CarouselCardSpec,
  type CurvedCanvasRenderState,
} from './CurvedPhoneCarouselCanvas';

export interface OriginRectSnapshot {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface SocialMediaPageViewProps {
  originRect: OriginRectSnapshot | null;
  reducedMotion: boolean;
  onClose: () => void;
}

const STREAM_CARDS: CarouselCardSpec[] = [
  {
    id: 'stream-01',
    index: '01',
    format: '9:16 REEL',
    label: 'Placeholder Frame A',
    bg: '#1d1915',
    accentBg: '#2c2620',
    ink: '#efe8dc',
    mutedInk: '#9e9585',
    border: 'rgba(246,241,232,0.14)',
  },
  {
    id: 'stream-02',
    index: '02',
    format: '4:5 FEED',
    label: 'Placeholder Frame B',
    bg: '#3a322a',
    accentBg: '#bfb8aa',
    ink: '#171614',
    mutedInk: '#555249',
    border: 'rgba(246,241,232,0.15)',
  },
  {
    id: 'stream-03',
    index: '03',
    format: 'STORY CUT',
    label: 'Placeholder Frame C',
    bg: '#ebe3d6',
    accentBg: '#d6ccbe',
    ink: '#1d1915',
    mutedInk: '#564e45',
    border: 'rgba(255,255,255,0.14)',
  },
  {
    id: 'stream-04',
    index: '04',
    format: '9:16 REEL',
    label: 'Placeholder Frame D',
    bg: '#3a3029',
    accentBg: '#b7a89d',
    ink: '#181614',
    mutedInk: '#574e47',
    border: 'rgba(246,241,232,0.15)',
  },
  {
    id: 'stream-05',
    index: '05',
    format: 'CAROUSEL',
    label: 'Placeholder Frame E',
    bg: '#2c2620',
    accentBg: '#cfd3c6',
    ink: '#171914',
    mutedInk: '#54584b',
    border: 'rgba(246,241,232,0.14)',
  },
  {
    id: 'stream-06',
    index: '06',
    format: '9:16 REEL',
    label: 'Placeholder Frame F',
    bg: '#3f4247',
    accentBg: '#4f535a',
    ink: '#1d1915',
    mutedInk: '#b7bbc2',
    border: 'rgba(255,255,255,0.15)',
  },
  {
    id: 'stream-07',
    index: '07',
    format: '4:5 FEED',
    label: 'Placeholder Frame G',
    bg: '#dfd3d1',
    accentBg: '#d0c0be',
    ink: '#1b1616',
    mutedInk: '#5e504f',
    border: 'rgba(246,241,232,0.14)',
  },
  {
    id: 'stream-08',
    index: '08',
    format: 'STORY CUT',
    label: 'Placeholder Frame H',
    bg: '#d3dbd9',
    accentBg: '#c1ccc9',
    ink: '#151a19',
    mutedInk: '#4d5957',
    border: 'rgba(246,241,232,0.14)',
  },
];

const ABOUT_PILLARS = [
  {
    number: '01.',
    ratio: '4:5 MEDIA BOX',
    heading: 'Placeholder Pillar One',
    body: 'Placeholder editorial copy block outlining short-form narrative rhythm, visual continuity, and intentional pacing across social formats.',
  },
  {
    number: '02.',
    ratio: '4:5 MEDIA BOX',
    heading: 'Placeholder Pillar Two',
    body: 'Placeholder editorial copy block detailing vertical motion framing, restrained typography, and tactile tonal palettes designed for mobile screens.',
  },
  {
    number: '03.',
    ratio: '4:5 MEDIA BOX',
    heading: 'Placeholder Pillar Three',
    body: 'Placeholder editorial copy block describing recurring campaign calendars, modular template systems, and cohesive studio publishing.',
  },
];

interface RevealBlockProps {
  children: React.ReactNode;
  scrollRootRef: React.RefObject<HTMLDivElement | null>;
  reducedMotion: boolean;
  delayMs?: number;
  className?: string;
}

const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  scrollRootRef,
  reducedMotion,
  delayMs = 0,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(node);
          }
        }
      },
      {
        root: scrollRootRef.current,
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion, scrollRootRef]);

  return (
    <div
      ref={ref}
      data-revealed={visible ? 'true' : 'false'}
      style={{
        transitionDelay: visible ? `${delayMs}ms` : '0ms',
      }}
      className={`transition-[opacity,transform] duration-700 ease-out will-change-transform ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
};

export const SocialMediaPageView: React.FC<SocialMediaPageViewProps> = ({
  originRect,
  reducedMotion,
  onClose,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const carouselStageRef = useRef<HTMLDivElement | null>(null);
  const canvasRenderRef = useRef<((state: CurvedCanvasRenderState) => void) | null>(null);
  const leftSlotGlowRef = useRef<HTMLDivElement | null>(null);
  const rightSlotGlowRef = useRef<HTMLDivElement | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const reducedMotionRef = useRef(reducedMotion);

  // Horizontal-only carousel physics state (zero vertical scroll hijacking)
  const currentOffsetRef = useRef(0);
  const targetOffsetRef = useRef(0);
  const smoothedVelocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const needsRenderRef = useRef(true);
  const snapTimeoutRef = useRef<number | null>(null);

  // Pointer drag tracking refs
  const activePointerIdRef = useRef<number | null>(null);
  const lastPointerXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);
  const dragVelocityRef = useRef(0);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
    needsRenderRef.current = true;
  }, [reducedMotion]);

  const getCarouselLayout = useCallback(() => {
    const isCompact = typeof window !== 'undefined' && window.innerWidth < 640;
    const config: CurvedCarouselConfig = {
      phoneWidth: isCompact ? 222 : 258,
      bezelZone: isCompact ? 28 : 38,
      arcRadius: isCompact ? 580 : 820,
      centerPeakZ: 24,
      perspective: 1200,
      ribbonHalfSpan: isCompact ? 210 : 460,
    };
    const cardSpacing = isCompact ? 204 : 244;
    const cardWidth = isCompact ? 180 : 208;
    const cardHeight = isCompact ? 296 : 344;
    return { isCompact, config, cardSpacing, cardWidth, cardHeight };
  }, []);

  const scheduleGentleSnap = useCallback(
    (delayMs = 190) => {
      if (snapTimeoutRef.current !== null) {
        window.clearTimeout(snapTimeoutRef.current);
      }
      snapTimeoutRef.current = window.setTimeout(() => {
        snapTimeoutRef.current = null;
        if (isDraggingRef.current) return;
        const { cardSpacing } = getCarouselLayout();
        targetOffsetRef.current = computeNearestSnapTarget(
          targetOffsetRef.current,
          cardSpacing
        );
        needsRenderRef.current = true;
      }, delayMs);
    },
    [getCarouselLayout]
  );

  const stepCarouselByCard = useCallback(
    (direction: -1 | 1) => {
      const { cardSpacing } = getCarouselLayout();
      if (snapTimeoutRef.current !== null) {
        window.clearTimeout(snapTimeoutRef.current);
        snapTimeoutRef.current = null;
      }
      const nearestBase = computeNearestSnapTarget(targetOffsetRef.current, cardSpacing);
      targetOffsetRef.current = nearestBase + direction * cardSpacing;
      needsRenderRef.current = true;
    },
    [getCarouselLayout]
  );

  // Lock background page scroll & wire Escape + ArrowLeft/ArrowRight horizontal step keys
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepCarouselByCard(-1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepCarouselByCard(1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (snapTimeoutRef.current !== null) {
        window.clearTimeout(snapTimeoutRef.current);
      }
    };
  }, [onClose, stepCarouselByCard]);

  // Horizontal-only wheel / trackpad swipe listener (never hijacks vertical page scroll)
  useEffect(() => {
    const stage = carouselStageRef.current;
    if (!stage) return;

    const handleWheel = (event: WheelEvent) => {
      const absX = Math.abs(event.deltaX);
      const absY = Math.abs(event.deltaY);
      const isShiftHorizontal = event.shiftKey && absY > 0.5;
      const isHorizontalSwipe = absX > absY && absX > 0.5;

      if (!isHorizontalSwipe && !isShiftHorizontal) {
        // Strictly ignore vertical scroll so scrolling down to About Us stays untouched
        return;
      }

      event.preventDefault();
      const rawDelta = isHorizontalSwipe ? event.deltaX : event.deltaY;
      targetOffsetRef.current -= rawDelta * 1.15;
      needsRenderRef.current = true;
      scheduleGentleSnap(220);
    };

    stage.addEventListener('wheel', handleWheel, { passive: false });
    return () => stage.removeEventListener('wheel', handleWheel);
  }, [scheduleGentleSnap]);

  // Pointer click-and-drag + horizontal touch gesture handlers
  const handlePointerDown = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (snapTimeoutRef.current !== null) {
      window.clearTimeout(snapTimeoutRef.current);
      snapTimeoutRef.current = null;
    }
    activePointerIdRef.current = event.pointerId;
    lastPointerXRef.current = event.clientX;
    lastPointerTimeRef.current = performance.now();
    dragVelocityRef.current = 0;
    isDraggingRef.current = true;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }, []);

  const handlePointerMove = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || activePointerIdRef.current !== event.pointerId) return;
    const now = performance.now();
    const dx = event.clientX - lastPointerXRef.current;
    const dt = Math.max(0.004, (now - lastPointerTimeRef.current) / 1000);

    lastPointerXRef.current = event.clientX;
    lastPointerTimeRef.current = now;

    const instantVel = (dx * 1.18) / dt;
    dragVelocityRef.current = dragVelocityRef.current * 0.45 + instantVel * 0.55;
    targetOffsetRef.current += dx * 1.18;
    needsRenderRef.current = true;
  }, []);

  const finishPointerDrag = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!isDraggingRef.current || activePointerIdRef.current !== event.pointerId) return;
      isDraggingRef.current = false;
      activePointerIdRef.current = null;
      setIsDragging(false);

      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }

      // Apply natural weighted flick momentum and settle cleanly to nearest card detent
      const clampedThrow = Math.max(-720, Math.min(720, dragVelocityRef.current * 0.22));
      const { cardSpacing } = getCarouselLayout();
      targetOffsetRef.current = computeNearestSnapTarget(
        targetOffsetRef.current + clampedThrow,
        cardSpacing
      );
      dragVelocityRef.current = 0;
      needsRenderRef.current = true;
    },
    [getCarouselLayout]
  );

  // High-framerate 60fps damped lerp inertia + per-slice 3D convex arc + video-matched hourglass/almond warp loop
  useEffect(() => {
    let rafId = 0;
    let lastTimestamp = performance.now();

    const handleResize = () => {
      const { cardSpacing } = getCarouselLayout();
      targetOffsetRef.current = computeNearestSnapTarget(
        targetOffsetRef.current,
        cardSpacing
      );
      currentOffsetRef.current = targetOffsetRef.current;
      smoothedVelocityRef.current = 0;
      needsRenderRef.current = true;
    };
    window.addEventListener('resize', handleResize);

    // Trigger one crisp repaint once webfonts finish loading so canvas text uses exact typography
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        needsRenderRef.current = true;
      });
    }

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTimestamp) / 1000));
      lastTimestamp = now;

      const deltaToTarget = targetOffsetRef.current - currentOffsetRef.current;
      const isMoving =
        Math.abs(deltaToTarget) > 0.03 ||
        Math.abs(smoothedVelocityRef.current) > 1.2 ||
        isDraggingRef.current;

      if (isMoving || needsRenderRef.current) {
        // Tuned directly to the video reference: responsive drag follow + silky ~0.55s coast
        const damping = isDraggingRef.current ? 16.5 : 6.8;
        const inertia = reducedMotionRef.current
          ? { current: targetOffsetRef.current, velocity: 0 }
          : stepDampedCarousel(currentOffsetRef.current, targetOffsetRef.current, dt, damping);

        currentOffsetRef.current = inertia.current;

        // Fast attack / smooth liquid decay velocity envelope matching the video's elastic warp
        const isAccelerating = Math.abs(inertia.velocity) > Math.abs(smoothedVelocityRef.current);
        const velLambda = isAccelerating ? 18.0 : 9.0;
        const velAlpha = 1 - Math.exp(-velLambda * dt);
        smoothedVelocityRef.current += (inertia.velocity - smoothedVelocityRef.current) * velAlpha;
        if (Math.abs(inertia.velocity) < 0.5 && Math.abs(smoothedVelocityRef.current) < 1.5) {
          smoothedVelocityRef.current = 0;
        }

        const { config, cardSpacing, cardWidth, cardHeight } = getCarouselLayout();
        const trackWidth = STREAM_CARDS.length * cardSpacing;
        const activeVelocity = reducedMotionRef.current ? 0 : smoothedVelocityRef.current;

        const positions: number[] = [];
        let activeCardIndex = 0;
        let closestDist = Number.POSITIVE_INFINITY;
        for (let i = 0; i < STREAM_CARDS.length; i++) {
          const trackX = wrapTrackPosition(i * cardSpacing + currentOffsetRef.current, trackWidth);
          positions.push(trackX);
          if (Math.abs(trackX) < closestDist) {
            closestDist = Math.abs(trackX);
            activeCardIndex = i;
          }
        }

        // Draw continuous 28-slice curved 3D mesh on high-DPI canvas
        if (canvasRenderRef.current) {
          canvasRenderRef.current({
            offset: currentOffsetRef.current,
            velocity: activeVelocity,
            cardSpacing,
            cardWidth,
            cardHeight,
            config,
          });
        }

        const slotGlow = computeBezelSlotIntensity(positions, config.phoneWidth, config.bezelZone);
        if (leftSlotGlowRef.current) {
          leftSlotGlowRef.current.style.opacity = String((0.12 + slotGlow.left * 0.88).toFixed(3));
        }
        if (rightSlotGlowRef.current) {
          rightSlotGlowRef.current.style.opacity = String((0.12 + slotGlow.right * 0.88).toFixed(3));
        }

        if (carouselStageRef.current) {
          carouselStageRef.current.dataset.offset = currentOffsetRef.current.toFixed(1);
          carouselStageRef.current.dataset.velocity = activeVelocity.toFixed(1);
          carouselStageRef.current.dataset.warpMode =
            Math.abs(activeVelocity) < 40
              ? 'rest'
              : activeVelocity > 0
                ? 'hourglass'
                : 'almond';
          carouselStageRef.current.dataset.activeCard = STREAM_CARDS[activeCardIndex]?.id ?? 'stream-01';
        }

        needsRenderRef.current = false;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [getCarouselLayout]);

  const scrollBackToTop = () => {
    scrollContainerRef.current?.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  // GPU-composited FLIP morph from clicked Folder 01 DOMRect to full viewport
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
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

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Social Media Expanded View"
      data-testid="social-media-expanded-view"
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
      className="fixed inset-0 z-50 overflow-hidden bg-[#15120f] text-[#f6f1e8] shadow-[0_32px_90px_rgba(18,18,16,0.28)]"
    >
      {/* Internal Scroll Container for Top Phone Pass-Through & Bottom About Us */}
      <div
        ref={scrollContainerRef}
        data-testid="social-media-scroll-container"
        className="h-full w-full overflow-x-clip overflow-y-auto"
      >
        {/* Minimal Sticky Top Navigation Bar */}
        <header className="sticky top-0 z-40 border-b border-[#f6f1e8]/10 bg-[#15120f]/88 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-3.5 md:px-8">
            <button
              type="button"
              onClick={onClose}
              className="font-typewriter inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-xs font-bold tracking-[0.03em] text-[#f6f1e8] transition-opacity hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f6f1e8]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Folders</span>
            </button>

            <span className="font-typewriter hidden text-[11px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase sm:inline">
              01 · Social Media · Expanded View
            </span>

            <div className="flex items-center gap-1.5" role="group" aria-label="Horizontal carousel controls">
              <button
                type="button"
                onClick={() => stepCarouselByCard(1)}
                aria-label="Previous card"
                className="font-typewriter inline-flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-lg border border-[#f6f1e8]/16 bg-[#1d1915] text-[#f6f1e8] transition-colors hover:bg-[#2c2620] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6f1e8]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepCarouselByCard(-1)}
                aria-label="Next card"
                className="font-typewriter inline-flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-lg border border-[#f6f1e8]/16 bg-[#1d1915] text-[#f6f1e8] transition-colors hover:bg-[#2c2620] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6f1e8]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </header>

        {/* TOP SECTION — 3D CONVEX CURVED HORIZONTAL PHONE CAROUSEL */}
        <section
          aria-label="Curved horizontal phone carousel showcase"
          className="relative overflow-hidden pb-12 pt-7 md:pb-14 md:pt-8"
        >
          <div className="mx-auto max-w-[780px] px-5 text-center md:px-8">
            <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
              File 01 · Social Media · Curved Horizontal Pass-Through
            </p>
            <h1 className="font-portfolio-display mt-2 text-[clamp(1.85rem,3.4vw,2.85rem)] leading-[1.06] font-medium tracking-[-0.035em] text-[#f6f1e8] [text-wrap:balance]">
              Curved horizontal carousel through a minimalist frame.
            </h1>
            <p className="font-portfolio-display mx-auto mt-2 max-w-[56ch] text-xs leading-relaxed text-[#b3aa9c] sm:text-sm md:text-[15px]">
              Swipe horizontally or drag across the 3D convex arc to glide cards
              through the smartphone apex with damped inertia and velocity-driven
              bezel compression.
            </p>
          </div>

          {/* Centered 3D Convex Cylindrical Smartphone Stage (Horizontal Drag / Trackpad deltaX / Touch) */}
          <div
            ref={carouselStageRef}
            data-testid="phone-passthrough-stage"
            data-offset="0.0"
            data-velocity="0.0"
            role="region"
            aria-roledescription="carousel"
            aria-label="Horizontal curved smartphone media carousel"
            tabIndex={0}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishPointerDrag}
            onPointerCancel={finishPointerDrag}
            style={{
              perspective: '1200px',
              perspectiveOrigin: '50% 50%',
              touchAction: 'pan-y',
            }}
            className={`relative mt-5 flex h-[456px] w-full select-none items-center justify-center overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-[#f6f1e8]/30 sm:h-[526px] md:mt-6 ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {/* Soft Edge Vignettes Framing the Curved Horizon */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-40 w-12 bg-gradient-to-r from-[#15120f] via-[#15120f]/70 to-transparent sm:w-28"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-40 w-12 bg-gradient-to-l from-[#15120f] via-[#15120f]/70 to-transparent sm:w-28"
            />

            {/* Soft Ground Reflection Shadow Anchoring the Convex Smartphone Apex */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-1/2 z-0 h-6 w-[206px] -translate-x-1/2 rounded-full bg-[#f6f1e8]/16 blur-xl sm:bottom-3.5 sm:w-[244px]"
            />

            {/* 3-Layer Centered Smartphone + Continuous Curved Mesh Stage */}
            <div className="relative flex h-full w-full items-center justify-center">
              {/* LAYER 1 (Backplane, z-10): Minimalist Smartphone Inner Display Surface */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute z-10 h-[424px] w-[222px] rounded-[40px] bg-[#0e0b09] shadow-[0_30px_66px_-16px_rgba(18,18,16,0.34),0_8px_20px_rgba(18,18,16,0.14)] sm:h-[488px] sm:w-[258px] sm:rounded-[46px]"
              >
                {/* Soft matte warm display backplane */}
                <div className="absolute inset-[9px] rounded-[31px] bg-gradient-to-b from-[#232320] via-[#141210] to-[#0e0b09] sm:inset-[10px] sm:rounded-[36px]" />
              </div>

              {/* LAYER 2 (Middle, z-20): High-DPI Continuous 28-Slice 3D Convex + Hourglass/Almond Warp Canvas */}
              <CurvedPhoneCarouselCanvas
                cards={STREAM_CARDS}
                renderTriggerRef={canvasRenderRef}
              />

              {/* LAYER 3 (Front Bezel, z-30): Hollow Machined Smartphone Bezel + Live Squeeze Slot Highlights */}
              <div
                data-testid="phone-bezel-frame"
                aria-hidden="true"
                className="pointer-events-none absolute z-30 h-[424px] w-[222px] rounded-[40px] border-[9px] border-[#0e0b09] ring-1 ring-white/15 sm:h-[488px] sm:w-[258px] sm:rounded-[46px] sm:border-[10px]"
                style={{
                  boxShadow:
                    'inset 0 0 0 1px rgba(255,255,255,0.12), 0 0 0 1px rgba(18,18,16,0.28)',
                }}
              >
                {/* Side Hardware Buttons */}
                <div className="absolute -left-[12px] top-[88px] h-7 w-[3px] rounded-l bg-[#d6ccbe] sm:-left-[13px]" />
                <div className="absolute -left-[12px] top-[128px] h-10 w-[3px] rounded-l bg-[#d6ccbe] sm:-left-[13px]" />
                <div className="absolute -right-[12px] top-[112px] h-12 w-[3px] rounded-r bg-[#d6ccbe] sm:-right-[13px]" />

                {/* Left Bezel Dynamic Squeeze Slot Highlight */}
                <div
                  ref={leftSlotGlowRef}
                  className="absolute -left-[2px] top-[18%] bottom-[18%] w-[3px] rounded-full bg-gradient-to-b from-transparent via-[#1d1915] to-transparent transition-opacity duration-75"
                  style={{ opacity: 0.12 }}
                />

                {/* Right Bezel Dynamic Squeeze Slot Highlight */}
                <div
                  ref={rightSlotGlowRef}
                  className="absolute -right-[2px] top-[18%] bottom-[18%] w-[3px] rounded-full bg-gradient-to-b from-transparent via-[#1d1915] to-transparent transition-opacity duration-75"
                  style={{ opacity: 0.12 }}
                />

                {/* Minimalist Dynamic Island Pill */}
                <div className="mx-auto mt-2.5 flex h-[20px] w-[72px] items-center justify-end rounded-full bg-[#f6f1e8] px-2 shadow-inner sm:mt-3 sm:h-[22px] sm:w-[82px]">
                  <span className="h-2 w-2 rounded-full bg-[#2b2d30] ring-1 ring-white/10" />
                </div>

                {/* Subtle Top-Right Glass Sheen */}
                <div className="absolute inset-0 rounded-[31px] bg-gradient-to-tr from-transparent via-transparent to-white/[0.06] sm:rounded-[36px]" />

                {/* Bottom Minimalist Home Indicator */}
                <div className="absolute inset-x-0 bottom-2.5 flex justify-center sm:bottom-3">
                  <div className="h-[4px] w-24 rounded-full bg-[#1d1915]/65" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 px-5 text-center">
            <span className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
              ← Drag or Horizontal Swipe to Glide Carousel →
            </span>
            <span className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#9e9585] uppercase">
              Scroll Down for About Us ↓
            </span>
          </div>
        </section>

        {/* BOTTOM SECTION — EDITORIAL "ABOUT US" WITH SMOOTH SCROLL REVEALS */}
        <section
          id="social-about-us"
          aria-label="About Us"
          data-testid="social-about-us-section"
          className="mx-auto max-w-[1200px] border-t border-[#f6f1e8]/12 px-5 py-20 md:px-8 md:py-28"
        >
          {/* Editorial Lead Heading */}
          <RevealBlock
            scrollRootRef={scrollContainerRef}
            reducedMotion={reducedMotion}
            className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end"
          >
            <div className="md:col-span-7">
              <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
                About Us · Editorial Placeholder
              </p>
              <h2 className="font-portfolio-display mt-3 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.07] font-medium tracking-[-0.035em] text-[#f6f1e8] [text-wrap:balance]">
                Placeholder heading for our studio perspective and social craft.
              </h2>
            </div>
            <p className="font-portfolio-display text-sm leading-relaxed text-[#b3aa9c] md:col-span-5 md:text-base">
              Placeholder introductory paragraph summarizing how our team shapes
              tactile digital stories, calm motion sequences, and recognizable
              editorial worlds built for modern feeds.
            </p>
          </RevealBlock>

          {/* Asymmetric Blank Media Plate + Placeholder Copy Blocks */}
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <RevealBlock
              scrollRootRef={scrollContainerRef}
              reducedMotion={reducedMotion}
              delayMs={60}
              className="lg:col-span-7"
            >
              <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-2xl border border-[#f6f1e8]/14 bg-[#2c2620] p-6 md:p-8">
                <div className="font-typewriter flex items-center justify-between text-[11px] font-bold text-[#b3aa9c]">
                  <span>MEDIA PLACEHOLDER 01</span>
                  <span>16:10 EDITORIAL PLATE</span>
                </div>
                <div className="my-auto flex flex-col items-center justify-center py-8 text-center">
                  <div className="h-14 w-14 rounded-full border border-dashed border-[#f6f1e8]/30" />
                  <span className="font-typewriter mt-3 text-[11px] tracking-[0.06em] text-[#b3aa9c] uppercase">
                    Blank Studio Visual Frame
                  </span>
                </div>
                <div className="font-typewriter flex items-center justify-between border-t border-[#f6f1e8]/10 pt-3 text-[10px] text-[#b3aa9c]">
                  <span>CAPTION PLACEHOLDER · ARCHIVE 01</span>
                  <span>UNCOATED PAPER TONE</span>
                </div>
              </div>
            </RevealBlock>

            <RevealBlock
              scrollRootRef={scrollContainerRef}
              reducedMotion={reducedMotion}
              delayMs={140}
              className="flex flex-col justify-between gap-6 lg:col-span-5"
            >
              <div className="space-y-5 rounded-2xl border border-[#f6f1e8]/14 bg-[#1d1915] p-6 md:p-7">
                <div>
                  <span className="font-typewriter text-[11px] font-bold text-[#b3aa9c]">
                    01. Placeholder Philosophy
                  </span>
                  <h3 className="font-portfolio-display mt-2 text-xl font-medium tracking-[-0.02em] text-[#f6f1e8]">
                    Placeholder Subheading One
                  </h3>
                  <p className="font-portfolio-display mt-2 text-sm leading-relaxed text-[#b3aa9c]">
                    Placeholder copy block describing editorial restraint,
                    deliberate framing, and how quiet visual systems outlast
                    fleeting feed trends.
                  </p>
                </div>

                <div className="border-t border-[#f6f1e8]/10 pt-5">
                  <span className="font-typewriter text-[11px] font-bold text-[#b3aa9c]">
                    02. Placeholder Process
                  </span>
                  <h3 className="font-portfolio-display mt-2 text-xl font-medium tracking-[-0.02em] text-[#f6f1e8]">
                    Placeholder Subheading Two
                  </h3>
                  <p className="font-portfolio-display mt-2 text-sm leading-relaxed text-[#b3aa9c]">
                    Placeholder copy block detailing concept sprints, mobile-first
                    storyboarding, and iterative sound-and-motion finishing.
                  </p>
                </div>
              </div>

              <div className="flex aspect-[16/9] w-full flex-col justify-between rounded-2xl border border-[#f6f1e8]/14 bg-[#3a322a] p-5">
                <div className="font-typewriter flex items-center justify-between text-[10px] font-bold text-[#b3aa9c]">
                  <span>MEDIA PLACEHOLDER 02</span>
                  <span>16:9 STILL</span>
                </div>
                <span className="font-typewriter text-center text-[10px] tracking-[0.06em] text-[#b3aa9c] uppercase">
                  Blank Secondary Media Box
                </span>
                <div className="h-px w-full bg-[#f6f1e8]/12" />
              </div>
            </RevealBlock>
          </div>

          {/* 3-Column Blank Media Boxes & Placeholder Copy Row */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ABOUT_PILLARS.map((pillar, idx) => (
              <RevealBlock
                key={pillar.number}
                scrollRootRef={scrollContainerRef}
                reducedMotion={reducedMotion}
                delayMs={idx * 90}
              >
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#f6f1e8]/14 bg-[#1d1915]">
                  <div className="flex aspect-[4/3] w-full flex-col justify-between border-b border-[#f6f1e8]/10 bg-[#302922] p-4">
                    <div className="font-typewriter flex items-center justify-between text-[10px] font-bold text-[#b3aa9c]">
                      <span>{pillar.number}</span>
                      <span>{pillar.ratio}</span>
                    </div>
                    <span className="font-typewriter text-center text-[10px] tracking-[0.06em] text-[#b3aa9c] uppercase">
                      Blank Media Box
                    </span>
                    <div className="h-px w-10 bg-[#f6f1e8]/20" />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
                    <div>
                      <h3 className="font-portfolio-display text-lg font-semibold tracking-[-0.02em] text-[#f6f1e8]">
                        {pillar.heading}
                      </h3>
                      <p className="font-portfolio-display mt-2.5 text-sm leading-relaxed text-[#b3aa9c]">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </section>

        {/* Quiet Editorial Return Bar */}
        <footer className="border-t border-[#211e1b]/12 bg-[#0e0b09] text-[#dfdbd2]">
          <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-5 py-8 sm:flex-row sm:items-center md:px-8">
            <button
              type="button"
              onClick={onClose}
              className="font-typewriter inline-flex min-h-[42px] cursor-pointer items-center gap-2 text-xs font-bold tracking-[0.03em] text-[#dfdbd2] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfdbd2]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return to 06 Folders</span>
            </button>

            <button
              type="button"
              onClick={scrollBackToTop}
              className="font-typewriter inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 text-xs font-bold text-[#cac6be] transition-colors hover:text-[#dfdbd2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfdbd2]"
            >
              <span>Back to Phone Showcase</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </footer>
      </div>
    </motion.div>
  );
};
