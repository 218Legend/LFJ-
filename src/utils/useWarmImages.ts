import { useEffect } from 'react';
import { HOW_IDEAS } from '../data/howWeWork';

/**
 * Loads the home page's pictures in the background, top to bottom, before the visitor
 * scrolls to them. Waits until the hero video can play through (4 seconds at most), so it never
 * slows down the first screen. Skipped when the visitor has data saving on.
 */
export function useWarmImages(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;

    let stopped = false;
    let started = false;

    const start = async () => {
      if (started || stopped) return;
      started = true;
      const urls = new Set<string>();
      document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => urls.add(img.src));
      HOW_IDEAS.forEach((idea) => {
        urls.add(new URL(idea.frames, location.href).href);
        urls.add(new URL(idea.poster, location.href).href);
      });
      const queue = [...urls];
      const worker = async () => {
        for (let url = queue.shift(); url && !stopped; url = queue.shift()) {
          const img = new Image();
          img.src = url;
          await img.decode().catch(() => {});
        }
      };
      await Promise.all([worker(), worker(), worker()]);
      if (!stopped) window.dispatchEvent(new Event('lfj:pictures-ready'));
    };

    const video = document.querySelector<HTMLVideoElement>('main video');
    if (video && video.readyState >= 4) void start();
    video?.addEventListener('canplaythrough', start);
    const timer = window.setTimeout(start, 4000);
    return () => {
      stopped = true;
      video?.removeEventListener('canplaythrough', start);
      window.clearTimeout(timer);
    };
  }, [enabled]);
}
