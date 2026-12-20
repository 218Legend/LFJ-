import React from 'react';

export interface FolderPlateSpec {
  id: string;
  index: string;
  label: string;
  subtitle: string;
  /** File slip monospace snippet shown when the inner sheet peeks out */
  slipPrefix: string;
  slipHighlight: string;
  slipSuffix: string;
  /** Tactile folder palette tuned to the warm uncoated paper & charcoal aesthetic */
  frontBg: string;
  backBg: string;
  borderColor: string;
  stackTab1Bg: string;
  stackTab2Bg: string;
  inkColor: string;
  mutedInkColor: string;
  embossStroke: string;
  embossHighlight: string;
  isDark: boolean;
  emblem: 'grid' | 'frame' | 'arch' | 'iris' | 'globe' | 'seal';
  interactive?: boolean;
}

export const FOLDER_PLATES: FolderPlateSpec[] = [
  {
    id: 'card-01',
    index: '01',
    label: 'Social Media',
    subtitle: 'Open Case View →',
    slipPrefix: 'const',
    slipHighlight: 'social_01',
    slipSuffix: '= feed.open()',
    frontBg: '#dfddd6',
    backBg: '#cbc8be',
    borderColor: 'rgba(18, 18, 16, 0.16)',
    stackTab1Bg: '#cfc9be',
    stackTab2Bg: '#bdb7aa',
    inkColor: '#191917',
    mutedInkColor: 'rgba(18, 18, 16, 0.56)',
    embossStroke: 'rgba(18, 18, 16, 0.24)',
    embossHighlight: 'rgba(255, 255, 255, 0.55)',
    isDark: false,
    emblem: 'grid',
    interactive: true,
  },
  {
    id: 'card-02',
    index: '02',
    label: 'Websites',
    subtitle: 'Open Case View →',
    slipPrefix: 'const',
    slipHighlight: 'web_02',
    slipSuffix: '= site.build()',
    frontBg: '#1b1b19',
    backBg: '#10100e',
    borderColor: 'rgba(255, 255, 255, 0.14)',
    stackTab1Bg: '#3a3935',
    stackTab2Bg: '#67655e',
    inkColor: '#eae9e3',
    mutedInkColor: 'rgba(234, 233, 227, 0.56)',
    embossStroke: 'rgba(255, 255, 255, 0.2)',
    embossHighlight: 'rgba(0, 0, 0, 0.65)',
    isDark: true,
    emblem: 'frame',
    interactive: true,
  },
  {
    id: 'card-03',
    index: '03',
    label: 'Ads',
    subtitle: 'Open Case View →',
    slipPrefix: 'const',
    slipHighlight: 'ads_03',
    slipSuffix: '= ads.scale()',
    frontBg: '#cfc9be',
    backBg: '#bab3a5',
    borderColor: 'rgba(18, 18, 16, 0.16)',
    stackTab1Bg: '#dfddd6',
    stackTab2Bg: '#a9a295',
    inkColor: '#181816',
    mutedInkColor: 'rgba(18, 18, 16, 0.56)',
    embossStroke: 'rgba(18, 18, 16, 0.24)',
    embossHighlight: 'rgba(255, 255, 255, 0.48)',
    isDark: false,
    emblem: 'arch',
    interactive: true,
  },
  {
    id: 'card-04',
    index: '04',
    label: 'Placeholder D',
    subtitle: 'Warm Clay Study',
    slipPrefix: 'const',
    slipHighlight: 'plate_04',
    slipSuffix: '= clay.specimen()',
    frontBg: '#c7bab0',
    backBg: '#b0a195',
    borderColor: 'rgba(18, 18, 16, 0.16)',
    stackTab1Bg: '#dcd6ce',
    stackTab2Bg: '#998e84',
    inkColor: '#191715',
    mutedInkColor: 'rgba(21, 20, 18, 0.55)',
    embossStroke: 'rgba(18, 18, 16, 0.24)',
    embossHighlight: 'rgba(255, 255, 255, 0.42)',
    isDark: false,
    emblem: 'iris',
  },
  {
    id: 'card-05',
    index: '05',
    label: 'Placeholder E',
    subtitle: 'Slate Wireframe',
    slipPrefix: 'const',
    slipHighlight: 'plate_05',
    slipSuffix: '= slate.render()',
    frontBg: '#3f3f3b',
    backBg: '#2c2c29',
    borderColor: 'rgba(255, 255, 255, 0.15)',
    stackTab1Bg: '#6c6b64',
    stackTab2Bg: '#9a9890',
    inkColor: '#ecebe5',
    mutedInkColor: 'rgba(236, 235, 229, 0.58)',
    embossStroke: 'rgba(255, 255, 255, 0.22)',
    embossHighlight: 'rgba(0, 0, 0, 0.48)',
    isDark: true,
    emblem: 'globe',
  },
  {
    id: 'card-06',
    index: '06',
    label: 'Placeholder F',
    subtitle: 'Paper Specimen',
    slipPrefix: 'const',
    slipHighlight: 'plate_06',
    slipSuffix: '= paper.archive()',
    frontBg: '#d8d6ce',
    backBg: '#c2bfb5',
    borderColor: 'rgba(18, 18, 16, 0.15)',
    stackTab1Bg: '#c7bab0',
    stackTab2Bg: '#aaa59b',
    inkColor: '#161614',
    mutedInkColor: 'rgba(18, 18, 16, 0.52)',
    embossStroke: 'rgba(18, 18, 16, 0.22)',
    embossHighlight: 'rgba(255, 255, 255, 0.52)',
    isDark: false,
    emblem: 'seal',
  },
];

const FolderEmblem: React.FC<{
  emblem: FolderPlateSpec['emblem'];
  stroke: string;
  highlight: string;
}> = ({ emblem, stroke, highlight }) => {
  const renderPaths = (color: string) => {
    switch (emblem) {
      case 'grid':
        return (
          <>
            <rect x="10" y="10" width="12" height="24" rx="1.5" stroke={color} strokeWidth="1.7" />
            <rect x="26" y="10" width="12" height="10" rx="1.5" stroke={color} strokeWidth="1.7" />
            <rect x="26" y="24" width="12" height="10" rx="1.5" stroke={color} strokeWidth="1.7" />
          </>
        );
      case 'frame':
        return (
          <>
            <rect x="8" y="12" width="32" height="22" rx="2.5" stroke={color} strokeWidth="1.7" />
            <circle cx="24" cy="23" r="5.5" stroke={color} strokeWidth="1.6" />
            <path d="M14 12V9.5M34 12V9.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
          </>
        );
      case 'arch':
        return (
          <>
            <path d="M12 36V22a12 12 0 0 1 24 0v14" stroke={color} strokeWidth="1.7" />
            <path d="M18 36V23a6 6 0 0 1 12 0v13" stroke={color} strokeWidth="1.5" />
            <line x1="9" y1="36" x2="39" y2="36" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          </>
        );
      case 'iris':
        return (
          <>
            <circle cx="24" cy="24" r="14" stroke={color} strokeWidth="1.7" />
            <circle cx="24" cy="24" r="6" stroke={color} strokeWidth="1.5" />
            <path
              d="M24 10L29 21M38 24L27 29M24 38L19 27M10 24L21 19"
              stroke={color}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </>
        );
      case 'globe':
        return (
          <>
            <circle cx="24" cy="24" r="13.5" stroke={color} strokeWidth="1.7" />
            <ellipse cx="24" cy="24" rx="6.5" ry="13.5" stroke={color} strokeWidth="1.4" />
            <line x1="10.5" y1="24" x2="37.5" y2="24" stroke={color} strokeWidth="1.4" />
          </>
        );
      case 'seal':
        return (
          <>
            <polygon points="24,9 37,16.5 37,31.5 24,39 11,31.5 11,16.5" stroke={color} strokeWidth="1.7" />
            <circle cx="24" cy="24" r="5" stroke={color} strokeWidth="1.6" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="h-6 w-6 sm:h-8 sm:w-8 md:h-12 md:w-12"
    >
      {/* Subtle debossed highlight offset 1px down */}
      <g transform="translate(0, 1)">{renderPaths(highlight)}</g>
      <g>{renderPaths(stroke)}</g>
    </svg>
  );
};

interface FolderPlateAssetProps {
  plate: FolderPlateSpec;
  /** 0 = tucked closed inside pocket, 1 = chamfered file slip peeking out the top slit */
  peekProgress: number;
}

export const FolderPlateAsset: React.FC<FolderPlateAssetProps> = ({
  plate,
  peekProgress,
}) => {
  // Subtle opening of the top back lip as the inner file slip peeks out
  const backLipOffsetY = (1 - peekProgress) * 14;
  // Inner chamfered paper slip translates from tucked behind pocket (106%) up to peeking cleanly (4%)
  const slipTranslateY = 106 - peekProgress * 102;
  const slipOpacity = peekProgress <= 0.01 ? 0 : Math.min(1, peekProgress * 1.6);

  return (
    <div
      data-peek={peekProgress.toFixed(2)}
      className={`group relative flex h-full w-full flex-col select-none ${
        plate.interactive
          ? 'transition-transform duration-300 ease-out hover:-translate-y-1.5'
          : ''
      }`}
    >
      {/* Upper Recessed Folder Back Flap + Peeking Chamfered File Contents Slot */}
      <div
        className="relative z-0 mx-[1.5%] h-[25%] w-[97%] overflow-visible"
        style={{
          transform: `translate3d(0, ${backLipOffsetY.toFixed(1)}px, 0)`,
        }}
      >
        {/* Slightly tapered back folder lip matching Image 1 */}
        <div
          className="absolute inset-x-0 bottom-[-10px] top-0 rounded-t-[10px] border-x border-t"
          style={{
            backgroundColor: plate.backBg,
            borderColor: plate.borderColor,
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.16)',
            clipPath: 'polygon(1.5% 0%, 98.5% 0%, 100% 100%, 0% 100%)',
          }}
        />

        {/* Clipped Pocket Mouth hosting the chamfered white file slip (matching Image 4) */}
        <div className="absolute inset-x-[4%] bottom-0 top-[14%] z-10 overflow-hidden">
          <div
            data-testid={`${plate.id}-slip`}
            className="flex h-[94%] w-full items-center justify-between gap-2 bg-[#f4f3ef] px-2.5 text-[#191917] shadow-[0_-2px_10px_rgba(18,18,16,0.14)] md:px-3"
            style={{
              borderTopLeftRadius: '5px',
              clipPath:
                'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)',
              transform: `translate3d(0, ${slipTranslateY.toFixed(1)}%, 0)`,
              opacity: slipOpacity,
            }}
          >
            {/* Monospace file contents line matching Image 4's typographic rhythm */}
            <div className="font-typewriter min-w-0 truncate text-[8.5px] leading-none tracking-[-0.01em] md:text-[10px]">
              <span className="text-[#8a8880]">{plate.slipPrefix} </span>
              <span className="font-bold text-[#151513]">{plate.slipHighlight}</span>
              <span className="text-[#6d6b64]"> {plate.slipSuffix}</span>
            </div>

            {/* Three compact muted monochrome glyphs tucked next to the 45° chamfer (matching Image 4) */}
            <div
              aria-hidden="true"
              className="mr-1.5 flex shrink-0 items-center gap-1.5 text-[#8a8880]"
            >
              {/* Glyph 1: Aperture knot */}
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                <circle cx="6" cy="6" r="4.2" stroke="currentColor" strokeWidth="1.15" />
                <circle cx="6" cy="6" r="1.5" stroke="currentColor" strokeWidth="1" />
              </svg>
              {/* Glyph 2: Radial star */}
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                <path
                  d="M6 1.2V10.8M1.2 6H10.8M2.6 2.6L9.4 9.4M9.4 2.6L2.6 9.4"
                  stroke="currentColor"
                  strokeWidth="1.05"
                  strokeLinecap="round"
                />
              </svg>
              {/* Glyph 3: Solid lens dot */}
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                <circle cx="6" cy="6" r="4.2" fill="currentColor" />
                <circle cx="7.4" cy="4.6" r="1" fill="#f4f3ef" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Main Front Folder Pocket Cover (matching Image 1's rounded speckled pocket) */}
      <div
        className="relative z-20 flex flex-1 flex-col justify-between overflow-hidden rounded-[8px] border px-2.5 py-1.5 shadow-[0_10px_26px_rgba(18,18,16,0.14)] md:px-4 md:py-3"
        style={{
          backgroundColor: plate.frontBg,
          borderColor: plate.borderColor,
          color: plate.inkColor,
          boxShadow: plate.isDark
            ? '0 12px 28px rgba(18,18,16,0.28), inset 0 1px 0 rgba(255,255,255,0.14)'
            : '0 10px 24px rgba(18,18,16,0.12), inset 0 1px 0 rgba(255,255,255,0.45)',
        }}
      >
        {/* Subtle uncoated cardboard / paper fiber micro-speckle texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage: plate.isDark
              ? 'radial-gradient(rgba(255,255,255,0.28) 0.75px, transparent 0.75px)'
              : 'radial-gradient(rgba(18,18,16,0.28) 0.75px, transparent 0.75px)',
            backgroundSize: '11px 11px',
          }}
        />

        {/* Subtle pocket top seam bevel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
          style={{
            background: plate.isDark
              ? 'linear-gradient(to bottom, rgba(255,255,255,0.12), transparent)'
              : 'linear-gradient(to bottom, rgba(255,255,255,0.45), transparent)',
          }}
        />

        {/* Quiet Top-Left Folder Index */}
        <div className="relative z-10 flex items-center justify-between gap-1 leading-none">
          <span
            className="font-typewriter text-[7.5px] font-bold tabular-nums tracking-[0.06em] md:text-[10px]"
            style={{ color: plate.mutedInkColor }}
          >
            {plate.index}
          </span>
          <span
            className="font-typewriter truncate text-[7px] tracking-[0.04em] uppercase md:text-[9.5px]"
            style={{ color: plate.mutedInkColor }}
          >
            {plate.label}
          </span>
        </div>

        {/* Center Debossed Geometric Emblem (matching Image 1's centered mark) */}
        <div className="relative z-10 my-auto flex items-center justify-center">
          <FolderEmblem
            emblem={plate.emblem}
            stroke={plate.embossStroke}
            highlight={plate.embossHighlight}
          />
        </div>

        {/* Bottom-Right Subtle Uppercase Label (matching Image 1's corner imprint) */}
        <div className="relative z-10 flex items-baseline justify-end leading-none">
          <span
            className="font-typewriter truncate text-[7px] font-bold tracking-[0.07em] uppercase md:text-[9.5px]"
            style={{ color: plate.mutedInkColor }}
          >
            {plate.subtitle}
          </span>
        </div>
      </div>

      {/* Two Layered Folder Stack Edges Peeking Beneath Bottom (matching Image 1's stacked base) */}
      <div className="relative z-10 mx-auto -mt-[2px] flex w-full flex-col items-center">
        <div
          className="h-[7px] w-[96%] rounded-b-[5px] border-x border-b md:h-[8px]"
          style={{
            backgroundColor: plate.stackTab1Bg,
            borderColor: plate.borderColor,
            boxShadow: 'inset 0 2px 3px rgba(18,18,16,0.12)',
          }}
        />
        <div
          className="-mt-[1px] h-[6px] w-[92%] rounded-b-[5px] border-x border-b md:h-[7px]"
          style={{
            backgroundColor: plate.stackTab2Bg,
            borderColor: plate.borderColor,
            boxShadow: '0 4px 10px rgba(18,18,16,0.1), inset 0 2px 3px rgba(18,18,16,0.1)',
          }}
        />
      </div>
    </div>
  );
};
