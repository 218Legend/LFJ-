import React from 'react';
import { OpticalShift } from '../utils/optics';

interface PortfolioWordmarkProps {
  opticalShift: OpticalShift;
}

/**
 * "LFJ marketing" on the first screen, with a soft lens blur in two corners.
 * It is one ready-made picture (public/images/lfj-wordmark.webp), so it looks the same in
 * every browser and is cheap to move. The page's real <h1> carries the name as text.
 */
export const PortfolioWordmark: React.FC<PortfolioWordmarkProps> = ({ opticalShift }) => (
  <img
    src="/images/lfj-wordmark.webp"
    alt=""
    width={1381}
    height={741}
    draggable={false}
    decoding="async"
    fetchPriority="high"
    className="pointer-events-none block h-auto w-full select-none"
    style={{
      // Gentle lens drift on mouse move.
      transform: `translate3d(${opticalShift.shiftX * 0.35}px, ${opticalShift.shiftY * 0.35}px, 0)`,
      transition: 'transform 600ms cubic-bezier(0.22, 0.61, 0.36, 1)',
      willChange: 'transform',
    }}
  />
);
