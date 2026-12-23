import React, { useEffect, useRef } from 'react';

const MOTION_OK = '(prefers-reduced-motion: no-preference)';

/**
 * The lfjmarketing.com hero video, full-bleed behind the "portfolio" title.
 * - One light MP4 that every browser plays.
 * - Pauses when the hero is off screen (saves battery and keeps scrolling smooth).
 * - Shows the still poster only if the visitor prefers reduced motion.
 * - The video is part of the page's HTML and starts by itself, before the JavaScript has
 *   loaded. (It used to wait for the whole page, which left a frozen picture for seconds.)
 * - The "media" on each source keeps it from downloading when reduced motion is on.
 */
export const HeroVideo: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (reducedMotion) {
      video.pause();
      return;
    }
    // Safari only autoplays if the muted *attribute* is set; React only sets the
    // property, so set both, then make sure it is running.
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');

    let onScreen = true;
    const tryPlay = () => {
      if (onScreen && video.paused) video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen) tryPlay();
        else video.pause();
      },
      { threshold: 0.05 }
    );
    observer.observe(video);
    tryPlay();
    video.addEventListener('canplay', tryPlay);

    // If the browser blocks autoplay (Low Power Mode), keep trying on whatever the visitor
    // does next, and when they come back to the tab.
    const nudges = ['pointerdown', 'pointermove', 'touchend', 'keydown', 'scroll'] as const;
    nudges.forEach((n) => window.addEventListener(n, tryPlay, { passive: true }));
    document.addEventListener('visibilitychange', tryPlay);

    return () => {
      observer.disconnect();
      video.removeEventListener('canplay', tryPlay);
      nudges.forEach((n) => window.removeEventListener(n, tryPlay));
      document.removeEventListener('visibilitychange', tryPlay);
    };
  }, [reducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-black">
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: '50% 40%', filter: 'saturate(0.9) contrast(1.06)' }}
        poster="/videos/hero-poster.webp"
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
        tabIndex={-1}
        disablePictureInPicture
      >
        {/* Phones and small windows get a lighter copy; the browser uses the first match. */}
        <source src="/videos/hero-small.mp4" type="video/mp4" media={`${MOTION_OK} and (max-width: 900px)`} />
        <source src="/videos/hero.mp4" type="video/mp4" media={MOTION_OK} />
      </video>
      {/* Same dim as lfjmarketing.com: dark at the top for the header, dark at the
          bottom so the page blends into the dark background below. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(21,18,15,0.65) 0%, rgba(21,18,15,0) 26%), linear-gradient(to top, #15120f 0%, rgba(14,11,9,0.85) 18%, rgba(14,11,9,0.35) 52%, rgba(14,11,9,0.1) 100%), linear-gradient(to right, rgba(14,11,9,0.2), rgba(14,11,9,0.45))',
        }}
      />
    </div>
  );
};
