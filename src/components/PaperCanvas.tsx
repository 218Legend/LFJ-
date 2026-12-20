import React from 'react';

interface PaperCanvasProps {
  /** Subtle top grain layer rendered above ink so typography sits inside the paper stock */
  variant?: 'base' | 'overprint';
}

/**
 * Background stock + film grain.
 *
 * The grain used to be generated live with full-screen SVG noise filters and
 * blend modes, which made scrolling heavy (especially in Safari). It is now one
 * small tiled image: same look, almost no cost.
 */
const GRAIN = "url('/images/grain.png')";

export const PaperCanvas: React.FC<PaperCanvasProps> = ({ variant = 'base' }) => {
  if (variant === 'overprint') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 opacity-[0.035]"
        style={{ backgroundImage: GRAIN, backgroundSize: '160px 160px' }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        background:
          'radial-gradient(ellipse 85% 78% at 84% 15%, #1d1915 0%, #19150f 38%, #15120f 74%, #13100d 100%)',
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: GRAIN, backgroundSize: '160px 160px' }}
      />
    </div>
  );
};
