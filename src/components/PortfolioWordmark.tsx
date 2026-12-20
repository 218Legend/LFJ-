import React from 'react';
import { OpticalShift } from '../utils/optics';

interface PortfolioWordmarkProps {
  opticalShift: OpticalShift;
}

/**
 * The stacked "port / folio" tilt-shift wordmark.
 *
 * It used to be drawn live with 4 SVG blur filters + masks. Safari clips SVG
 * filters to a hard box (the title looked cut off and squashed there), and the
 * live filters were heavy to repaint on every mouse move. It is now one
 * pre-rendered image of the exact same artwork, so it looks identical in every
 * browser and costs nothing to move.
 *
 * The outer box keeps the old 400x290 shape so the hero layout is unchanged;
 * the image sits a little outside it because the blur spills past the letters.
 */
export const PortfolioWordmark: React.FC<PortfolioWordmarkProps> = ({
  opticalShift,
}) => {
  // Gentle lens drift on mouse move (cheap: GPU transform only).
  const dx = opticalShift.shiftX * 0.35;
  const dy = opticalShift.shiftY * 0.35;

  return (
    <div
      data-testid="portfolio-wordmark"
      className="pointer-events-none relative w-full select-none"
      style={{ aspectRatio: '400 / 290' }}
    >
      <img
        src="/images/portfolio-wordmark.webp"
        alt="portfolio"
        draggable={false}
        decoding="async"
        fetchPriority="high"
        className="absolute max-w-none"
        style={{
          left: '3.877%',
          top: '1.661%',
          width: '80.671%',
          height: '98.9%',
          transform: `translate3d(${dx}px, ${dy}px, 0)`,
          transition: 'transform 600ms cubic-bezier(0.22, 0.61, 0.36, 1)',
          willChange: 'transform',
        }}
      />
    </div>
  );
};
