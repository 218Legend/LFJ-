import React, { useEffect, useRef, useState } from 'react';

/**
 * The lfjmarketing.com hero video, full-bleed behind the "portfolio" title.
 * - Smaller HEVC file for Safari, MP4 for everyone else.
 * - Pauses when the hero is off screen (saves battery and keeps scrolling smooth).
 * - Shows the still poster only if the visitor prefers reduced motion.
 * - The video file is attached only once the page has loaded, so the title and poster
 *   (what you see first) get the bandwidth first. Reduced motion never downloads it.
 */
export const HeroVideo: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [loadVideo, setLoadVideo] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    if (document.readyState === 'complete') {
      setLoadVideo(true);
      return;
    }
    const onLoad = () => setLoadVideo(true);
    window.addEventListener('load', onLoad, { once: true });
    return () => window.removeEventListener('load', onLoad);
  }, [reducedMotion]);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (reducedMotion) {
      video.pause();
      return;
    }
    if (!loadVideo) return;
    // Safari only autoplays if the muted *attribute* is set; React only sets the
    // property, so set both, then start it ourselves.
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    const tryPlay = () => {
      if (video.paused) video.play().catch(() => {});
    };
    tryPlay();
    video.addEventListener('canplay', tryPlay);
    // Low Power Mode / strict autoplay: start on the first tap or scroll instead.
    const kick = () => tryPlay();
    window.addEventListener('pointerdown', kick, { once: true });
    window.addEventListener('scroll', kick, { once: true, passive: true });
    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? tryPlay() : video.pause()),
      { threshold: 0.05 }
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener('canplay', tryPlay);
      window.removeEventListener('pointerdown', kick);
      window.removeEventListener('scroll', kick);
    };
  }, [reducedMotion, loadVideo]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-black">
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: '50% 40%', filter: 'saturate(0.9) contrast(1.06)' }}
        poster="/videos/hero-poster.jpg"
        muted
        loop
        playsInline
        autoPlay={loadVideo && !reducedMotion}
        preload={loadVideo ? 'auto' : 'none'}
        tabIndex={-1}
        disablePictureInPicture
      >
        {loadVideo && <source src="/videos/hero-hevc.mp4" type='video/mp4; codecs="hvc1"' />}
        {loadVideo && <source src="/videos/hero.mp4" type="video/mp4" />}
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
