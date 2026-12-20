import React from 'react';

interface PaperCanvasProps {
  /** Subtle top grain layer rendered above ink so typography sits inside the paper stock */
  variant?: 'base' | 'overprint';
}

export const PaperCanvas: React.FC<PaperCanvasProps> = ({ variant = 'base' }) => {
  if (variant === 'overprint') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 opacity-[0.14] mix-blend-overlay"
      >
        <svg className="h-full w-full" preserveAspectRatio="none">
          <filter id="paper-overprint-grain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.88"
              numOctaves="4"
              seed="7"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="linear" slope="1.5" intercept="-0.25" />
              <feFuncG type="linear" slope="1.5" intercept="-0.25" />
              <feFuncB type="linear" slope="1.5" intercept="-0.25" />
            </feComponentTransfer>
          </filter>
          <rect width="100%" height="100%" filter="url(#paper-overprint-grain)" />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        // Calibrated directly to the reference luminance: #edede8 top-right -> #e8e8e3 left/bottom
        background:
          'radial-gradient(ellipse 85% 78% at 84% 15%, #efefe9 0%, #ebebe6 38%, #e8e8e4 74%, #e6e6e1 100%)',
      }}
    >
      {/* Crisp uncoated cotton paper grain via neutral-centered overlay (preserves exact paper brightness) */}
      <svg className="h-full w-full opacity-[0.34] mix-blend-overlay" preserveAspectRatio="none">
        <filter id="paper-base-grain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="5"
            seed="19"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="linear" slope="1.65" intercept="-0.32" />
            <feFuncG type="linear" slope="1.65" intercept="-0.32" />
            <feFuncB type="linear" slope="1.65" intercept="-0.32" />
          </feComponentTransfer>
        </filter>
        <rect width="100%" height="100%" filter="url(#paper-base-grain)" />
      </svg>

      {/* Secondary fine high-frequency paper speckles */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.16] mix-blend-soft-light"
        preserveAspectRatio="none"
      >
        <filter id="paper-micro-grain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="1.45"
            numOctaves="3"
            seed="41"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="linear" slope="1.8" intercept="-0.4" />
            <feFuncG type="linear" slope="1.8" intercept="-0.4" />
            <feFuncB type="linear" slope="1.8" intercept="-0.4" />
          </feComponentTransfer>
        </filter>
        <rect width="100%" height="100%" filter="url(#paper-micro-grain)" />
      </svg>

      {/* Subtle organic paper mottling */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.06] mix-blend-overlay"
        preserveAspectRatio="none"
      >
        <filter id="paper-mottle" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.018"
            numOctaves="3"
            seed="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#paper-mottle)" />
      </svg>
    </div>
  );
};
