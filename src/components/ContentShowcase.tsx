import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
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
import { SOCIAL_REELS, type SocialReel } from '../data/socialReels';

/**
 * Home page "Content" section (replaces the old folder scroll animation).
 * Top: the curved phone carousel of real client reels (swipe / drag sideways).
 * Below: the same reels as a plain grid, so people can just watch them.
 */

// Card colours the carousel draws behind each reel.
const CARD_TONES: Omit<CarouselCardSpec, 'id' | 'index' | 'label'>[] = [
  { format: '9:16 REEL', bg: '#1d1915', accentBg: '#2c2620', ink: '#efe8dc', mutedInk: '#9e9585', border: 'rgba(246,241,232,0.14)' },
  { format: '9:16 REEL', bg: '#3a322a', accentBg: '#bfb8aa', ink: '#171614', mutedInk: '#555249', border: 'rgba(246,241,232,0.15)' },
  { format: '9:16 REEL', bg: '#ebe3d6', accentBg: '#d6ccbe', ink: '#1d1915', mutedInk: '#564e45', border: 'rgba(255,255,255,0.14)' },
  { format: '9:16 REEL', bg: '#3a3029', accentBg: '#b7a89d', ink: '#181614', mutedInk: '#574e47', border: 'rgba(246,241,232,0.15)' },
  { format: '9:16 REEL', bg: '#2c2620', accentBg: '#cfd3c6', ink: '#171914', mutedInk: '#54584b', border: 'rgba(246,241,232,0.14)' },
  { format: '9:16 REEL', bg: '#3f4247', accentBg: '#4f535a', ink: '#1d1915', mutedInk: '#b7bbc2', border: 'rgba(255,255,255,0.15)' },
];

const STREAM_CARDS: CarouselCardSpec[] = SOCIAL_REELS.map((reel, i) => ({
  ...CARD_TONES[i % CARD_TONES.length],
  id: `stream-${String(i + 1).padStart(2, '0')}`,
  index: String(i + 1).padStart(2, '0'),
  video: reel.video,
  poster: reel.poster,
  views: reel.views,
  label: reel.views ? `${reel.client} · ${reel.views} views` : reel.client,
}));

interface ContentShowcaseProps {
  reducedMotion: boolean;
}

export const ContentShowcase: React.FC<ContentShowcaseProps> = ({ reducedMotion }) => {
  const carouselStageRef = useRef<HTMLDivElement | null>(null);
  const canvasRenderRef = useRef<((state: CurvedCanvasRenderState) => void) | null>(null);
  const leftSlotGlowRef = useRef<HTMLDivElement | null>(null);
  const rightSlotGlowRef = useRef<HTMLDivElement | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const reducedMotionRef = useRef(reducedMotion);

  const currentOffsetRef = useRef(0);
  const targetOffsetRef = useRef(0);
  const smoothedVelocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const needsRenderRef = useRef(true);
  const snapTimeoutRef = useRef<number | null>(null);
  const isVisibleRef = useRef(true);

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
    const cardSpacing = isCompact ? 224 : 266;
    const cardWidth = isCompact ? 198 : 230;
    const cardHeight = isCompact ? 394 : 454;
    return { isCompact, config, cardSpacing, cardWidth, cardHeight };
  }, []);

  const scheduleGentleSnap = useCallback(
    (delayMs = 190) => {
      if (snapTimeoutRef.current !== null) window.clearTimeout(snapTimeoutRef.current);
      snapTimeoutRef.current = window.setTimeout(() => {
        snapTimeoutRef.current = null;
        if (isDraggingRef.current) return;
        const { cardSpacing } = getCarouselLayout();
        targetOffsetRef.current = computeNearestSnapTarget(targetOffsetRef.current, cardSpacing);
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

  useEffect(
    () => () => {
      if (snapTimeoutRef.current !== null) window.clearTimeout(snapTimeoutRef.current);
    },
    []
  );

  // Arrow keys only while the carousel itself has focus (never hijacks page keys).
  const handleStageKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepCarouselByCard(-1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepCarouselByCard(1);
    }
  };

  // Sideways trackpad swipes move the carousel; vertical scroll always scrolls the page.
  useEffect(() => {
    const stage = carouselStageRef.current;
    if (!stage) return;
    const handleWheel = (event: WheelEvent) => {
      const absX = Math.abs(event.deltaX);
      const absY = Math.abs(event.deltaY);
      const isShiftHorizontal = event.shiftKey && absY > 0.5;
      const isHorizontalSwipe = absX > absY && absX > 0.5;
      if (!isHorizontalSwipe && !isShiftHorizontal) return;
      event.preventDefault();
      const rawDelta = isHorizontalSwipe ? event.deltaX : event.deltaY;
      targetOffsetRef.current -= rawDelta * 1.15;
      needsRenderRef.current = true;
      scheduleGentleSnap(220);
    };
    stage.addEventListener('wheel', handleWheel, { passive: false });
    return () => stage.removeEventListener('wheel', handleWheel);
  }, [scheduleGentleSnap]);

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
      const clampedThrow = Math.max(-720, Math.min(720, dragVelocityRef.current * 0.22));
      const { cardSpacing } = getCarouselLayout();
      targetOffsetRef.current = computeNearestSnapTarget(targetOffsetRef.current + clampedThrow, cardSpacing);
      dragVelocityRef.current = 0;
      needsRenderRef.current = true;
    },
    [getCarouselLayout]
  );

  // Only animate while the carousel is on screen, so the rest of the page stays smooth.
  useEffect(() => {
    const stage = carouselStageRef.current;
    if (!stage || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) needsRenderRef.current = true;
      },
      { rootMargin: '200px 0px' }
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTimestamp = performance.now();

    const handleResize = () => {
      const { cardSpacing } = getCarouselLayout();
      targetOffsetRef.current = computeNearestSnapTarget(targetOffsetRef.current, cardSpacing);
      currentOffsetRef.current = targetOffsetRef.current;
      smoothedVelocityRef.current = 0;
      needsRenderRef.current = true;
    };
    window.addEventListener('resize', handleResize);

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        needsRenderRef.current = true;
      });
    }

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTimestamp) / 1000));
      lastTimestamp = now;

      if (!isVisibleRef.current) {
        rafId = window.requestAnimationFrame(step);
        return;
      }

      const deltaToTarget = targetOffsetRef.current - currentOffsetRef.current;
      const isMoving =
        Math.abs(deltaToTarget) > 0.03 ||
        Math.abs(smoothedVelocityRef.current) > 1.2 ||
        isDraggingRef.current;

      if (isMoving || needsRenderRef.current) {
        const damping = isDraggingRef.current ? 16.5 : 6.8;
        const inertia = reducedMotionRef.current
          ? { current: targetOffsetRef.current, velocity: 0 }
          : stepDampedCarousel(currentOffsetRef.current, targetOffsetRef.current, dt, damping);

        currentOffsetRef.current = inertia.current;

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
        for (let i = 0; i < STREAM_CARDS.length; i++) {
          positions.push(wrapTrackPosition(i * cardSpacing + currentOffsetRef.current, trackWidth));
        }

        canvasRenderRef.current?.({
          offset: currentOffsetRef.current,
          velocity: activeVelocity,
          cardSpacing,
          cardWidth,
          cardHeight,
          config,
        });

        const slotGlow = computeBezelSlotIntensity(positions, config.phoneWidth, config.bezelZone);
        if (leftSlotGlowRef.current) {
          leftSlotGlowRef.current.style.opacity = String((0.12 + slotGlow.left * 0.88).toFixed(3));
        }
        if (rightSlotGlowRef.current) {
          rightSlotGlowRef.current.style.opacity = String((0.12 + slotGlow.right * 0.88).toFixed(3));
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

  return (
    <section
      id="content"
      aria-label="Content creation"
      className="relative z-10 scroll-mt-[72px] bg-[#15120f] pt-20 pb-24 text-[#f6f1e8] md:pt-28 md:pb-32"
    >
      {/* Old links to "/#motion-sequence" still land here */}
      <span id="motion-sequence" className="absolute top-0" aria-hidden="true" />

      <div data-reveal className="mx-auto max-w-[780px] px-5 text-center md:px-8">
        <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
          Content creation
        </p>
        <h2 className="font-portfolio-display mt-2 text-[clamp(1.85rem,3.4vw,2.85rem)] leading-[1.06] font-medium tracking-[-0.035em] text-[#f6f1e8] [text-wrap:balance]">
          Content that stops the scroll.
        </h2>
        <p className="font-portfolio-display mx-auto mt-3 max-w-[56ch] text-sm leading-relaxed text-[#b3aa9c] md:text-[15px]">
          Real reels we made for Wilson&apos;s Barbershop in Haarlem. Drag or swipe sideways to look through them.
        </p>
      </div>

      {/* Curved phone carousel */}
      <div
        ref={carouselStageRef}
        data-reveal
        role="region"
        aria-roledescription="carousel"
        aria-label="Client reels, use left and right arrow keys to browse"
        tabIndex={0}
        onKeyDown={handleStageKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointerDrag}
        onPointerCancel={finishPointerDrag}
        style={{ perspective: '1200px', perspectiveOrigin: '50% 50%', touchAction: 'pan-y' }}
        className={`relative mt-8 flex h-[456px] w-full select-none items-center justify-center overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-[#f6f1e8]/30 sm:h-[526px] ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-40 w-12 bg-gradient-to-r from-[#15120f] via-[#15120f]/70 to-transparent sm:w-28" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-40 w-12 bg-gradient-to-l from-[#15120f] via-[#15120f]/70 to-transparent sm:w-28" />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-3 left-1/2 z-0 h-6 w-[206px] -translate-x-1/2 rounded-full bg-[#f6f1e8]/16 blur-xl sm:bottom-3.5 sm:w-[244px]" />

        <div className="relative flex h-full w-full items-center justify-center">
          <div aria-hidden="true" className="pointer-events-none absolute z-10 h-[424px] w-[222px] rounded-[40px] bg-[#0e0b09] shadow-[0_30px_66px_-16px_rgba(18,18,16,0.34),0_8px_20px_rgba(18,18,16,0.14)] sm:h-[488px] sm:w-[258px] sm:rounded-[46px]">
            <div className="absolute inset-[9px] rounded-[31px] bg-gradient-to-b from-[#232320] via-[#141210] to-[#0e0b09] sm:inset-[10px] sm:rounded-[36px]" />
          </div>

          <CurvedPhoneCarouselCanvas cards={STREAM_CARDS} renderTriggerRef={canvasRenderRef} />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-30 h-[424px] w-[222px] rounded-[40px] border-[9px] border-[#0e0b09] ring-1 ring-white/15 sm:h-[488px] sm:w-[258px] sm:rounded-[46px] sm:border-[10px]"
            style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.12), 0 0 0 1px rgba(18,18,16,0.28)' }}
          >
            <div className="absolute -left-[12px] top-[88px] h-7 w-[3px] rounded-l bg-[#3a332c] sm:-left-[13px]" />
            <div className="absolute -left-[12px] top-[128px] h-10 w-[3px] rounded-l bg-[#3a332c] sm:-left-[13px]" />
            <div className="absolute -right-[12px] top-[112px] h-12 w-[3px] rounded-r bg-[#3a332c] sm:-right-[13px]" />
            <div ref={leftSlotGlowRef} className="absolute -left-[2px] top-[18%] bottom-[18%] w-[3px] rounded-full bg-gradient-to-b from-transparent via-[#1d1915] to-transparent transition-opacity duration-75" style={{ opacity: 0.12 }} />
            <div ref={rightSlotGlowRef} className="absolute -right-[2px] top-[18%] bottom-[18%] w-[3px] rounded-full bg-gradient-to-b from-transparent via-[#1d1915] to-transparent transition-opacity duration-75" style={{ opacity: 0.12 }} />
            <div className="mx-auto mt-2.5 flex h-[20px] w-[72px] items-center justify-end rounded-full bg-[#050403] px-2 shadow-inner sm:mt-3 sm:h-[22px] sm:w-[82px]">
              <span className="h-2 w-2 rounded-full bg-[#2b2d30] ring-1 ring-white/10" />
            </div>
            <div className="absolute inset-0 rounded-[31px] bg-gradient-to-tr from-transparent via-transparent to-white/[0.06] sm:rounded-[36px]" />
            <div className="absolute inset-x-0 bottom-2.5 flex justify-center sm:bottom-3">
              <div className="h-[4px] w-24 rounded-full bg-[#1d1915]/65" />
            </div>
          </div>
        </div>
      </div>

      <div data-reveal className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => stepCarouselByCard(1)}
          aria-label="Previous reel"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-[#f6f1e8] transition-colors hover:border-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6f1e8]"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#9e9585] uppercase">
          Drag or swipe
        </span>
        <button
          type="button"
          onClick={() => stepCarouselByCard(-1)}
          aria-label="Next reel"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-[#f6f1e8] transition-colors hover:border-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6f1e8]"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Plain grid of the same reels */}
      <div className="mx-auto mt-24 max-w-[1200px] px-5 md:mt-32 md:px-8">
        <div data-reveal className="flex flex-col gap-3 border-t border-[#f6f1e8]/12 pt-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
              Examples
            </p>
            <h3 className="font-portfolio-display mt-2 text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.1] font-medium tracking-[-0.03em] text-[#f6f1e8]">
              Watch the reels.
            </h3>
          </div>
          <p className="font-portfolio-display max-w-[42ch] text-sm leading-relaxed text-[#b3aa9c]">
            All made for Wilson&apos;s Barbershop: written, filmed and edited by us. Tap or hover a video to play it.
          </p>
        </div>

        <ul data-reveal-children className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
          {SOCIAL_REELS.map((reel, i) => (
            <li
              key={reel.video}
              className={i === SOCIAL_REELS.length - 1 && SOCIAL_REELS.length % 6 !== 0 ? 'hidden lg:block' : undefined}
            >
              <ReelTile reel={reel} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

/** One reel in the grid: poster until hovered or tapped, then plays muted. */
const ReelTile: React.FC<{ reel: SocialReel; index: number }> = ({ reel, index }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    void v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };
  const pause = () => {
    videoRef.current?.pause();
    setPlaying(false);
  };

  return (
    <button
      type="button"
      onMouseEnter={play}
      onMouseLeave={pause}
      onFocus={play}
      onBlur={pause}
      onClick={() => (playing ? pause() : play())}
      aria-label={`${reel.client} reel ${index + 1}${reel.views ? `, ${reel.views} views` : ''}. ${playing ? 'Pause' : 'Play'}`}
      className="group relative block aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-xl border border-[#f6f1e8]/12 bg-[#1d1915] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6f1e8]"
    >
      <video
        ref={videoRef}
        src={reel.video}
        poster={reel.poster}
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/75 to-transparent" />
      {!playing && (
        <span className="pointer-events-none absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#f6f1e8]/90 text-[#15120f] transition-transform duration-200 group-hover:scale-105">
          <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
        </span>
      )}
      {reel.views && (
        <span className="font-typewriter pointer-events-none absolute bottom-3 left-3 text-[11px] font-bold text-[#f6f1e8]">
          {reel.views} views
        </span>
      )}
    </button>
  );
};
