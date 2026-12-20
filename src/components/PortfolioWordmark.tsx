import React, { useMemo } from 'react';
import {
  DEFAULT_FOCAL_PLANE,
  OpticalShift,
  computeMaskGradientAxis,
} from '../utils/optics';

interface PortfolioWordmarkProps {
  opticalShift: OpticalShift;
}

/**
 * Pixel-calibrated geometric vector recreation of the stacked "portf / olio"
 * avant-garde typographic mark with energy-conserving Scheimpflug tilt-shift blur:
 * - Precision circular geometric letterforms matching the exact 1000x562 proportions
 *   (tangent vertical pillars on p->o and top-o->l, curved t tail, tall arching f)
 * - Full-density charcoal ink across all 4 blur bands so Gaussian energy conservation
 *   recreates the velvety darkroom core and smoky lower-right bokeh shadow authentically.
 */
export const PortfolioWordmark: React.FC<PortfolioWordmarkProps> = ({
  opticalShift,
}) => {
  const axis = useMemo(
    () => computeMaskGradientAxis(opticalShift, DEFAULT_FOCAL_PLANE, 146),
    [opticalShift]
  );

  // Calibrated local optical zones shifted subtly by interactive lens pull
  const topPCx = 92 + opticalShift.shiftX * 0.55;
  const topPCy = 66 + opticalShift.shiftY * 0.55;
  const botRightOCx = 262 + opticalShift.shiftX * 0.65;
  const botRightOCy = 242 + opticalShift.shiftY * 0.65;

  return (
    <div
      data-testid="portfolio-wordmark"
      className="pointer-events-none select-none overflow-visible"
      aria-label="portfolio"
    >
      <svg
        viewBox="0 0 400 290"
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="portfolio"
      >
        <title>portfolio</title>
        <defs>
          {/*
            Precision geometric glyphs split cleanly as "port / folio" with uniform
            14.8-unit stroke weight preserving the velvety darkroom ink aesthetic.
          */}
          <g
            id="portfolio-glyphs"
            fill="none"
            stroke="#0b0b0a"
            strokeWidth="14.8"
            strokeLinecap="butt"
            strokeLinejoin="round"
          >
            {/* === TOP ROW: p o r t (baseline y=124) === */}

            {/* p: left stem descending cleanly above f + circular bowl */}
            <path d="M 64.5 58 L 64.5 144" />
            <ellipse cx="95.5" cy="92" rx="30.5" ry="29" />

            {/* o (top): circular bowl */}
            <ellipse cx="174.5" cy="92" rx="31" ry="29" />

            {/* r: vertical stem + graceful geometric shoulder */}
            <path d="M 227 60 L 227 127" />
            <path d="M 227 86 C 227 69 237 64 256 64" />

            {/* t: stem rising above crossbar, curved bottom hook sweeping right + horizontal crossbar */}
            <path d="M 277 37 L 277 103 C 277 118 284 122 301 122" />
            <path d="M 260 64.5 L 298 64.5" />

            {/* === BOTTOM ROW: f o l i o (baseline y=244) === */}

            {/* f: tall stem with arching upper hook + horizontal crossbar aligned flush beneath p */}
            <path d="M 64.5 246 L 64.5 184 C 64.5 170 72.5 166 90 166.5" />
            <path d="M 49 188 L 87 188" />

            {/* o (bottom-left): circular bowl right of f */}
            <ellipse cx="128" cy="212" rx="29.5" ry="29" />

            {/* l: vertical pillar rising cleanly beneath top o */}
            <path d="M 178 148 L 178 246" />

            {/* i: vertical stem nestled cleanly between l and final o */}
            <path d="M 205 181 L 205 246" />
            <circle cx="205" cy="160" r="7.4" fill="#0b0b0a" stroke="none" />

            {/* o (bottom-right): circular bowl aligned below t with deep lower-right bokeh */}
            <ellipse cx="258" cy="212" rx="29.5" ry="29" />
          </g>

          {/* 4 progressive optical Gaussian blur kernels (energy-conserving full ink) */}
          <filter
            id="dof-band-0"
            x="-35%"
            y="-35%"
            width="170%"
            height="170%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="2.5" />
          </filter>

          <filter
            id="dof-band-1"
            x="-35%"
            y="-35%"
            width="170%"
            height="170%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="5.4" />
          </filter>

          <filter
            id="dof-band-2"
            x="-45%"
            y="-45%"
            width="190%"
            height="190%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="9.5" />
          </filter>

          <filter
            id="dof-band-3"
            x="-55%"
            y="-55%"
            width="210%"
            height="210%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="15.8" />
          </filter>

          {/* Diagonal tilt-shift focal axis gradients */}
          <linearGradient
            id="grad-band-0"
            gradientUnits="userSpaceOnUse"
            x1={axis.x1}
            y1={axis.y1}
            x2={axis.x2}
            y2={axis.y2}
          >
            <stop offset="0%" stopColor="black" />
            <stop offset="24%" stopColor="rgb(40,40,40)" />
            <stop offset="40%" stopColor="white" />
            <stop offset="62%" stopColor="white" />
            <stop offset="76%" stopColor="rgb(60,60,60)" />
            <stop offset="88%" stopColor="black" />
            <stop offset="100%" stopColor="black" />
          </linearGradient>

          <linearGradient
            id="grad-band-1"
            gradientUnits="userSpaceOnUse"
            x1={axis.x1}
            y1={axis.y1}
            x2={axis.x2}
            y2={axis.y2}
          >
            <stop offset="0%" stopColor="rgb(40,40,40)" />
            <stop offset="20%" stopColor="rgb(205,205,205)" />
            <stop offset="35%" stopColor="rgb(135,135,135)" />
            <stop offset="48%" stopColor="rgb(25,25,25)" />
            <stop offset="62%" stopColor="rgb(25,25,25)" />
            <stop offset="75%" stopColor="rgb(195,195,195)" />
            <stop offset="88%" stopColor="rgb(70,70,70)" />
            <stop offset="100%" stopColor="black" />
          </linearGradient>

          <linearGradient
            id="grad-band-2"
            gradientUnits="userSpaceOnUse"
            x1={axis.x1}
            y1={axis.y1}
            x2={axis.x2}
            y2={axis.y2}
          >
            <stop offset="0%" stopColor="rgb(235,235,235)" />
            <stop offset="18%" stopColor="rgb(185,185,185)" />
            <stop offset="33%" stopColor="rgb(25,25,25)" />
            <stop offset="50%" stopColor="black" />
            <stop offset="68%" stopColor="rgb(45,45,45)" />
            <stop offset="82%" stopColor="rgb(210,210,210)" />
            <stop offset="95%" stopColor="rgb(100,100,100)" />
            <stop offset="100%" stopColor="rgb(45,45,45)" />
          </linearGradient>

          <linearGradient
            id="grad-band-3"
            gradientUnits="userSpaceOnUse"
            x1={axis.x1}
            y1={axis.y1}
            x2={axis.x2}
            y2={axis.y2}
          >
            <stop offset="0%" stopColor="rgb(110,110,110)" />
            <stop offset="15%" stopColor="rgb(35,35,35)" />
            <stop offset="28%" stopColor="black" />
            <stop offset="72%" stopColor="black" />
            <stop offset="84%" stopColor="rgb(175,175,175)" />
            <stop offset="94%" stopColor="rgb(245,245,245)" />
            <stop offset="100%" stopColor="white" />
          </linearGradient>

          {/* Local optical cutouts: preserve dark upper arc of second "o" while melting its bottom rim */}
          <radialGradient
            id="cutout-lower-right"
            gradientUnits="userSpaceOnUse"
            cx={botRightOCx}
            cy={botRightOCy}
            r="60"
          >
            <stop offset="0%" stopColor="black" stopOpacity="1" />
            <stop offset="48%" stopColor="black" stopOpacity="0.86" />
            <stop offset="100%" stopColor="black" stopOpacity="0" />
          </radialGradient>

          <radialGradient
            id="boost-lower-right"
            gradientUnits="userSpaceOnUse"
            cx={botRightOCx}
            cy={botRightOCy}
            r="72"
          >
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="52%" stopColor="white" stopOpacity="0.85" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>

          {/* Tightly scoped feathering on the very top crown of "p" (keeps stem & lower bowl rich) */}
          <radialGradient
            id="cutout-upper-left"
            gradientUnits="userSpaceOnUse"
            cx={topPCx}
            cy={topPCy}
            r="44"
          >
            <stop offset="0%" stopColor="black" stopOpacity="0.92" />
            <stop offset="52%" stopColor="black" stopOpacity="0.55" />
            <stop offset="100%" stopColor="black" stopOpacity="0" />
          </radialGradient>

          <radialGradient
            id="boost-upper-left"
            gradientUnits="userSpaceOnUse"
            cx={topPCx}
            cy={topPCy}
            r="52"
          >
            <stop offset="0%" stopColor="white" stopOpacity="0.95" />
            <stop offset="55%" stopColor="white" stopOpacity="0.65" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>

          <mask id="mask-band-0" maskUnits="userSpaceOnUse" x="-120" y="-120" width="640" height="530">
            <rect x="-120" y="-120" width="640" height="530" fill="url(#grad-band-0)" />
            <rect x="-120" y="-120" width="640" height="530" fill="url(#cutout-lower-right)" />
            <rect x="-120" y="-120" width="640" height="530" fill="url(#cutout-upper-left)" />
          </mask>
          <mask id="mask-band-1" maskUnits="userSpaceOnUse" x="-120" y="-120" width="640" height="530">
            <rect x="-120" y="-120" width="640" height="530" fill="url(#grad-band-1)" />
            <rect x="-120" y="-120" width="640" height="530" fill="url(#cutout-lower-right)" />
          </mask>
          <mask id="mask-band-2" maskUnits="userSpaceOnUse" x="-120" y="-120" width="640" height="530">
            <rect x="-120" y="-120" width="640" height="530" fill="url(#grad-band-2)" />
            <rect x="-120" y="-120" width="640" height="530" fill="url(#boost-upper-left)" />
          </mask>
          <mask id="mask-band-3" maskUnits="userSpaceOnUse" x="-120" y="-120" width="640" height="530">
            <rect x="-120" y="-120" width="640" height="530" fill="url(#grad-band-3)" />
            <rect x="-120" y="-120" width="640" height="530" fill="url(#boost-lower-right)" />
          </mask>
        </defs>

        {/* Layer 3: Full-density deep smoky bokeh cloud dissolving bottom rim of second "o" */}
        <g mask="url(#mask-band-3)">
          <use href="#portfolio-glyphs" filter="url(#dof-band-3)" />
        </g>

        {/* Layer 2: Full-density mid optical bokeh feathering top crown of "p" & lower "l i o" */}
        <g mask="url(#mask-band-2)">
          <use href="#portfolio-glyphs" filter="url(#dof-band-2)" />
        </g>

        {/* Layer 1: Full-density near-focus transition */}
        <g mask="url(#mask-band-1)">
          <use href="#portfolio-glyphs" filter="url(#dof-band-1)" />
        </g>

        {/* Layer 0: Velvety darkroom focal core (bottom-left "o", top "o", "r t f", upper "l") */}
        <g mask="url(#mask-band-0)">
          <use href="#portfolio-glyphs" filter="url(#dof-band-0)" />
        </g>
      </svg>
    </div>
  );
};
