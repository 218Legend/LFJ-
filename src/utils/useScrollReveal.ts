import { useEffect } from 'react';

/**
 * Scroll reveal: as a block scrolls into view it glides up ~48px while fading in, both together.
 *
 * - Tag a block with `data-reveal`, or a container with `data-reveal-children` so each
 *   of its children comes in one after another.
 * - Plays once per block. Blocks already on screen when the page loads are left alone,
 *   so nothing flashes or hides on first paint.
 * - Skipped entirely for visitors with "reduce motion" on. If this never runs (no JS,
 *   or an error), everything simply stays visible.
 * - Styles are inline and removed once the block has settled, so its own hover
 *   transitions keep working afterwards.
 */
const DURATION_MS = 1100;
const STAGGER_MS = 130;
const MAX_STAGGER_STEPS = 6;
const RISE_PX = 48;
const EASE = 'cubic-bezier(0.33, 1, 0.68, 1)';

function clear(el: HTMLElement) {
  el.style.removeProperty('opacity');
  el.style.removeProperty('transform');
  el.style.removeProperty('transition');
  el.style.removeProperty('will-change');
}

export function useScrollReveal(enabled: boolean) {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const items: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => items.push(el));
    document.querySelectorAll<HTMLElement>('[data-reveal-children]').forEach((parent) => {
      Array.from(parent.children).forEach((child) => items.push(child as HTMLElement));
    });

    // Only hide what's still below the fold.
    const fold = window.innerHeight * 0.92;
    const pending = items.filter((el) => el.getBoundingClientRect().top > fold);
    pending.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = `translate3d(0, ${RISE_PX}px, 0)`;
      el.style.willChange = 'opacity, transform';
    });

    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        // Sort top to bottom, left to right, so rows come in in reading order.
        const arriving = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement)
          .sort((a, b) => {
            const ra = a.getBoundingClientRect();
            const rb = b.getBoundingClientRect();
            return ra.top - rb.top || ra.left - rb.left;
          });

        // Only items in the same row wait for each other; separate blocks start right away.
        const perGroup = new Map<Element, number>();
        arriving.forEach((el) => {
          observer.unobserve(el);
          const group = el.parentElement?.hasAttribute('data-reveal-children') ? el.parentElement : el;
          const i = perGroup.get(group) ?? 0;
          perGroup.set(group, i + 1);
          const delay = Math.min(i, MAX_STAGGER_STEPS) * STAGGER_MS;
          el.style.transition = `opacity ${DURATION_MS}ms ${EASE} ${delay}ms, transform ${DURATION_MS}ms ${EASE} ${delay}ms`;
          requestAnimationFrame(() => {
            el.style.opacity = '1';
            el.style.transform = 'translate3d(0, 0, 0)';
          });
          timers.push(window.setTimeout(() => clear(el), DURATION_MS + delay + 60));
        });
      },
      { threshold: 0, rootMargin: '0px 0px -18% 0px' }
    );

    pending.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      pending.forEach(clear);
    };
  }, [enabled]);
}
