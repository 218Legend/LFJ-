import React from 'react';

/**
 * The six portfolio folders on the home page.
 * Top row = live work (Social Media, Websites, Ads), each with a small drawing of
 * what's inside. Bottom row = "Coming soon".
 * One shared warm-dark palette with LFJ orange as the only accent, so the grid
 * reads as one family.
 */

export type FolderKind = 'social' | 'web' | 'ads' | 'soon';

export interface FolderPlateSpec {
  id: string;
  index: string;
  label: string;
  subtitle: string;
  /** File slip monospace snippet shown when the inner sheet peeks out */
  slipPrefix: string;
  slipHighlight: string;
  slipSuffix: string;
  kind: FolderKind;
  interactive?: boolean;
  /**
   * Real client work shown on the folder (a photo or screenshot in /public).
   * Leave it out and the folder shows the simple drawing as a placeholder.
   * To swap: drop a file in public/images/folders/ and put its path here.
   */
  image?: string;
  /** Client name shown on the photo, e.g. "Wilson's Barbershop". */
  client?: string;
  /** Which part of the photo to keep in view (CSS object-position). */
  imagePosition?: string;
}

export const FOLDER_PLATES: FolderPlateSpec[] = [
  {
    id: 'card-01',
    index: '01',
    label: 'Social Media',
    subtitle: 'Open folder',
    slipPrefix: 'const',
    slipHighlight: 'social_01',
    slipSuffix: '= feed.open()',
    kind: 'social',
    image: '/images/lfj/behind-the-scenes.jpg',
    client: "Wilson's Barbershop",
    imagePosition: '50% 40%',
    interactive: true,
  },
  {
    id: 'card-02',
    index: '02',
    label: 'Websites',
    subtitle: 'Open folder',
    slipPrefix: 'const',
    slipHighlight: 'web_02',
    slipSuffix: '= site.build()',
    kind: 'web',
    image: '/images/lfj/case-longhorn-site.jpg',
    client: 'Longhorn Bar & Grill',
    imagePosition: '50% 30%',
    interactive: true,
  },
  {
    id: 'card-03',
    index: '03',
    label: 'Ads',
    subtitle: 'Open folder',
    slipPrefix: 'const',
    slipHighlight: 'ads_03',
    slipSuffix: '= ads.scale()',
    kind: 'ads',
    // image: '/images/folders/ads.jpg',   <- add a real ad screenshot here
    // client: 'Client name',
    interactive: true,
  },
  {
    id: 'card-04',
    index: '04',
    label: 'Coming soon',
    subtitle: 'In production',
    slipPrefix: '//',
    slipHighlight: 'coming_soon',
    slipSuffix: '',
    kind: 'soon',
  },
  {
    id: 'card-05',
    index: '05',
    label: 'Coming soon',
    subtitle: 'In production',
    slipPrefix: '//',
    slipHighlight: 'coming_soon',
    slipSuffix: '',
    kind: 'soon',
  },
  {
    id: 'card-06',
    index: '06',
    label: 'Coming soon',
    subtitle: 'In production',
    slipPrefix: '//',
    slipHighlight: 'coming_soon',
    slipSuffix: '',
    kind: 'soon',
  },
];

// Shared palette
const ORANGE = '#ff7a1a';
const CREAM = '#f6f1e8';
const LINE = 'rgba(246,241,232,0.55)';
const FAINT = 'rgba(246,241,232,0.14)';
const PANEL = 'rgba(246,241,232,0.06)';

/* ---------------- Drawings (viewBox 160 x 92) ---------------- */

const SocialArt = () => (
  <>
    {/* back phone, tilted */}
    <g transform="rotate(-9 58 50)" opacity="0.55">
      <rect x="38" y="10" width="40" height="74" rx="7" fill={PANEL} stroke={FAINT} strokeWidth="1.2" />
    </g>
    {/* main phone */}
    <rect x="62" y="6" width="44" height="80" rx="8" fill="#1a1612" stroke={LINE} strokeWidth="1.4" />
    <rect x="76" y="9.5" width="16" height="3.5" rx="1.75" fill={FAINT} />
    {/* reel / post */}
    <rect x="66" y="16" width="36" height="46" rx="3" fill="url(#lfj-social-post)" />
    <path d="M80.5 34.5 L80.5 43.5 L88 39 Z" fill={CREAM} opacity="0.9" />
    {/* caption lines */}
    <rect x="66" y="66" width="24" height="2.6" rx="1.3" fill={FAINT} />
    <rect x="66" y="71" width="16" height="2.6" rx="1.3" fill={FAINT} />
    {/* side action icons */}
    <path d="M97 66.5c-1.4-1.6-4-.9-4 1.1 0 1.8 4 4 4 4s4-2.2 4-4c0-2-2.6-2.7-4-1.1z" fill={ORANGE} />
    {/* floating like pill */}
    <g>
      <rect x="110" y="20" width="40" height="15" rx="7.5" fill={ORANGE} />
      <path d="M118 25.2c-1-1.2-3-.7-3 .8 0 1.3 3 3 3 3s3-1.7 3-3c0-1.5-2-2-3-.8z" fill="#1f1b16" />
      <text x="124" y="30.6" fontSize="7.5" fontWeight="700" fill="#1f1b16" fontFamily="Space Grotesk, sans-serif">2.4K</text>
    </g>
    {/* views pill */}
    <g>
      <rect x="112" y="42" width="38" height="13" rx="6.5" fill="#1a1612" stroke={FAINT} />
      <path d="M118.5 45.8 L118.5 51.2 L122.8 48.5 Z" fill={CREAM} />
      <text x="125.5" y="51" fontSize="6.5" fill={CREAM} fontFamily="Space Grotesk, sans-serif">18K</text>
    </g>
    {/* comment bubble */}
    <g>
      <rect x="14" y="56" width="34" height="13" rx="6.5" fill="#1a1612" stroke={FAINT} />
      <rect x="20" y="61.2" width="18" height="2.6" rx="1.3" fill={LINE} />
    </g>
  </>
);

const WebArt = () => (
  <>
    {/* browser window */}
    <rect x="14" y="8" width="132" height="78" rx="6" fill="#1a1612" stroke={LINE} strokeWidth="1.4" />
    <path d="M14 20 H146" stroke={FAINT} />
    <circle cx="22" cy="14" r="2" fill="#e36b61" opacity="0.85" />
    <circle cx="29" cy="14" r="2" fill="#e5ba50" opacity="0.85" />
    <circle cx="36" cy="14" r="2" fill="#62b967" opacity="0.85" />
    <rect x="48" y="11" width="64" height="6" rx="3" fill={PANEL} />
    <text x="54" y="15.8" fontSize="4.6" fill={LINE} fontFamily="Space Grotesk, sans-serif">yourbrand.com</text>
    {/* nav */}
    <rect x="22" y="26" width="16" height="3" rx="1.5" fill={CREAM} opacity="0.8" />
    <rect x="96" y="26.5" width="9" height="2" rx="1" fill={FAINT} />
    <rect x="108" y="26.5" width="9" height="2" rx="1" fill={FAINT} />
    <rect x="120" y="25" width="18" height="5" rx="2.5" fill={ORANGE} />
    {/* hero copy */}
    <rect x="22" y="38" width="52" height="5" rx="2" fill={CREAM} opacity="0.9" />
    <rect x="22" y="46" width="40" height="5" rx="2" fill={CREAM} opacity="0.9" />
    <rect x="22" y="56" width="46" height="2.4" rx="1.2" fill={FAINT} />
    <rect x="22" y="61" width="36" height="2.4" rx="1.2" fill={FAINT} />
    <rect x="22" y="69" width="26" height="8" rx="4" fill={ORANGE} />
    {/* hero image */}
    <rect x="84" y="36" width="54" height="42" rx="3" fill="url(#lfj-web-img)" />
    <circle cx="124" cy="46" r="4" fill={CREAM} opacity="0.35" />
    <path d="M84 72 L100 58 L112 67 L122 60 L138 72 V78 H84 Z" fill="rgba(0,0,0,0.28)" />
    {/* cursor */}
    <path d="M58 70 L58 81 L61 78 L63.5 83 L65.5 82 L63 77 L67 77 Z" fill={CREAM} stroke="#1a1612" strokeWidth="0.8" />
  </>
);

const AdsArt = () => (
  <>
    {/* ad card */}
    <rect x="16" y="6" width="62" height="80" rx="6" fill="#1a1612" stroke={LINE} strokeWidth="1.4" />
    <circle cx="25" cy="15" r="4" fill={ORANGE} />
    <rect x="32" y="12" width="20" height="2.6" rx="1.3" fill={CREAM} opacity="0.85" />
    <text x="32" y="20" fontSize="4.2" fill={LINE} fontFamily="Space Grotesk, sans-serif">Sponsored</text>
    <rect x="20" y="24" width="54" height="38" rx="2.5" fill="url(#lfj-ad-img)" />
    <rect x="20" y="66" width="30" height="2.6" rx="1.3" fill={FAINT} />
    <rect x="20" y="74" width="54" height="8" rx="4" fill={ORANGE} />
    <text x="38" y="79.6" fontSize="4.8" fontWeight="700" fill="#1f1b16" fontFamily="Space Grotesk, sans-serif">Shop now</text>
    {/* results panel */}
    <rect x="88" y="16" width="58" height="60" rx="6" fill={PANEL} stroke={FAINT} />
    <text x="95" y="28" fontSize="5" fill={LINE} fontFamily="Space Grotesk, sans-serif">ROAS</text>
    <text x="95" y="40" fontSize="11" fontWeight="700" fill={CREAM} fontFamily="Space Grotesk, sans-serif">4.9×</text>
    <path d="M129 33 l4 -5 l4 5" stroke={ORANGE} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {/* bars */}
    <rect x="95" y="60" width="7" height="10" rx="1.2" fill={FAINT} />
    <rect x="105" y="55" width="7" height="15" rx="1.2" fill={FAINT} />
    <rect x="115" y="50" width="7" height="20" rx="1.2" fill="rgba(255,122,26,0.55)" />
    <rect x="125" y="44" width="7" height="26" rx="1.2" fill={ORANGE} />
    <rect x="135" y="47" width="5" height="23" rx="1.2" fill="rgba(255,122,26,0.35)" />
  </>
);

const SoonArt = () => (
  <>
    <rect x="44" y="14" width="72" height="64" rx="8" fill="none" stroke={FAINT} strokeWidth="1.3" strokeDasharray="4 4" />
    <circle cx="80" cy="40" r="11" fill="none" stroke={LINE} strokeWidth="1.4" />
    <path d="M80 33 V40 L85 43" stroke={LINE} strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <text x="80" y="66" textAnchor="middle" fontSize="7" letterSpacing="0.6" fill={LINE} fontFamily="Space Grotesk, sans-serif">COMING SOON</text>
  </>
);

const Defs = () => (
  <defs>
    <linearGradient id="lfj-social-post" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#ff9a4d" />
      <stop offset="55%" stopColor="#c2541a" />
      <stop offset="100%" stopColor="#4a2414" />
    </linearGradient>
    <linearGradient id="lfj-web-img" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#5b4a3b" />
      <stop offset="100%" stopColor="#2a221b" />
    </linearGradient>
    <linearGradient id="lfj-ad-img" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#d9a77a" />
      <stop offset="60%" stopColor="#8a5a36" />
      <stop offset="100%" stopColor="#3a2618" />
    </linearGradient>
  </defs>
);

const FolderArt: React.FC<{ kind: FolderKind }> = ({ kind }) => (
  <svg viewBox="0 0 160 92" fill="none" aria-hidden="true" className="h-full w-full overflow-visible">
    <Defs />
    {kind === 'social' && <SocialArt />}
    {kind === 'web' && <WebArt />}
    {kind === 'ads' && <AdsArt />}
    {kind === 'soon' && <SoonArt />}
  </svg>
);

/* ---------------- Folder ---------------- */

interface FolderPlateAssetProps {
  plate: FolderPlateSpec;
  /** 0 = tucked closed inside pocket, 1 = file slip peeking out the top slit */
  peekProgress: number;
}

export const FolderPlateAsset: React.FC<FolderPlateAssetProps> = ({ plate, peekProgress }) => {
  const live = plate.kind !== 'soon';
  const backLipOffsetY = (1 - peekProgress) * 14;
  const slipTranslateY = 106 - peekProgress * 102;
  const slipOpacity = peekProgress <= 0.01 ? 0 : Math.min(1, peekProgress * 1.6);

  return (
    <div
      data-peek={peekProgress.toFixed(2)}
      data-kind={plate.kind}
      className={`group relative flex h-full w-full flex-col select-none ${
        plate.interactive ? 'transition-transform duration-300 ease-out hover:-translate-y-1.5' : ''
      }`}
    >
      {/* Back flap + peeking file slip */}
      <div
        className="relative z-0 mx-[1.5%] h-[25%] w-[97%] overflow-visible"
        style={{ transform: `translate3d(0, ${backLipOffsetY.toFixed(1)}px, 0)` }}
      >
        <div
          className="absolute inset-x-0 bottom-[-10px] top-0 rounded-t-[10px] border-x border-t"
          style={{
            background: live
              ? 'linear-gradient(180deg, #3b3229 0%, #2c251f 100%)'
              : 'linear-gradient(180deg, #2a241f 0%, #221d19 100%)',
            borderColor: 'rgba(246,241,232,0.08)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)',
            clipPath: 'polygon(1.5% 0%, 98.5% 0%, 100% 100%, 0% 100%)',
          }}
        />
        <div className="absolute inset-x-[4%] bottom-0 top-[14%] z-10 overflow-hidden">
          <div
            data-testid={`${plate.id}-slip`}
            className="flex h-[94%] w-full items-center justify-between gap-2 bg-[#f6f1e8] px-2.5 text-[#1f1b16] shadow-[0_-2px_10px_rgba(0,0,0,0.25)] md:px-3"
            style={{
              borderTopLeftRadius: '5px',
              clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)',
              transform: `translate3d(0, ${slipTranslateY.toFixed(1)}%, 0)`,
              opacity: slipOpacity,
            }}
          >
            <div className="font-typewriter min-w-0 truncate text-[8.5px] leading-none tracking-[-0.01em] md:text-[10px]">
              <span className="text-[#8a8174]">{plate.slipPrefix} </span>
              <span className={`font-bold ${live ? 'text-[#1f1b16]' : 'text-[#8a8174]'}`}>{plate.slipHighlight}</span>
              {plate.slipSuffix && <span className="text-[#8a8174]"> {plate.slipSuffix}</span>}
            </div>
            <span
              aria-hidden="true"
              className="mr-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ background: live ? ORANGE : 'rgba(31,27,22,0.25)', boxShadow: live ? `0 0 6px rgba(255,122,26,0.6)` : 'none' }}
            />
          </div>
        </div>
      </div>

      {/* Front pocket */}
      <div
        className="relative z-20 flex flex-1 flex-col justify-between overflow-hidden rounded-[10px] border px-2.5 py-1.5 transition-[box-shadow,border-color] duration-300 md:px-4 md:py-3"
        style={{
          background: live
            ? 'linear-gradient(160deg, #2b241e 0%, #1e1915 60%, #1a1612 100%)'
            : 'linear-gradient(160deg, #221d19 0%, #1a1612 100%)',
          borderColor: live ? 'rgba(246,241,232,0.1)' : 'rgba(246,241,232,0.06)',
          color: CREAM,
          boxShadow: '0 16px 34px -12px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.07)',
        }}
      >
        {/* Real client work (photo/screenshot) filling the pocket */}
        {plate.image && (
          <>
            <img
              src={plate.image}
              alt=""
              loading="lazy"
              decoding="async"
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              style={{ objectPosition: plate.imagePosition ?? '50% 50%' }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(18,15,12,0.72) 0%, rgba(18,15,12,0.1) 32%, rgba(18,15,12,0.15) 60%, rgba(18,15,12,0.85) 100%)',
              }}
            />
          </>
        )}

        {/* Warm glow behind the drawing (brighter on hover) */}
        {live && !plate.image && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(60% 70% at 50% 58%, rgba(255,122,26,0.16) 0%, rgba(255,122,26,0) 70%)',
            }}
          />
        )}
        {/* Orange edge light on hover */}
        {live && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[10px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ boxShadow: 'inset 0 0 0 1px rgba(255,122,26,0.45)' }}
          />
        )}

        {/* Top row: index + label */}
        <div className="relative z-10 flex items-center justify-between gap-1 leading-none">
          <span
            className="font-typewriter text-[7.5px] font-bold tabular-nums tracking-[0.06em] md:text-[10px]"
            style={{ color: live ? ORANGE : 'rgba(246,241,232,0.3)' }}
          >
            {plate.index}
          </span>
          <span
            className="font-lfj truncate text-[8px] font-semibold tracking-[0.06em] uppercase md:text-[11px]"
            style={{ color: live ? 'rgba(246,241,232,0.85)' : 'rgba(246,241,232,0.35)' }}
          >
            {plate.label}
          </span>
        </div>

        {/* Drawing (placeholder when there is no client photo yet) */}
        {plate.image ? (
          <div className="relative z-10 flex-1" />
        ) : (
        <div
          className={`relative z-10 mx-auto my-[2%] h-[74%] w-[92%] transition-transform duration-300 ${
            live ? 'group-hover:-translate-y-0.5 group-hover:scale-[1.03]' : 'opacity-80'
          }`}
        >
          <FolderArt kind={plate.kind} />
        </div>
        )}

        {/* Bottom row */}
        <div className="relative z-10 flex items-baseline justify-between gap-2 leading-none">
          <span className="font-lfj truncate text-[8px] font-medium text-[#f6f1e8]/80 md:text-[11px]">
            {plate.client ?? ''}
          </span>
          <span
            className="font-lfj shrink-0 text-[7.5px] font-semibold tracking-[0.06em] uppercase md:text-[10px]"
            style={{ color: live ? ORANGE : 'rgba(246,241,232,0.3)' }}
          >
            {plate.subtitle}
            {live ? ' →' : ''}
          </span>
        </div>
      </div>

      {/* Stacked edges underneath */}
      <div className="relative z-10 mx-auto -mt-[2px] flex w-full flex-col items-center">
        <div
          className="h-[7px] w-[96%] rounded-b-[5px] border-x border-b md:h-[8px]"
          style={{ backgroundColor: '#211c17', borderColor: 'rgba(246,241,232,0.06)' }}
        />
        <div
          className="-mt-[1px] h-[6px] w-[92%] rounded-b-[5px] border-x border-b md:h-[7px]"
          style={{
            backgroundColor: '#1a1612',
            borderColor: 'rgba(246,241,232,0.05)',
            boxShadow: '0 6px 14px rgba(0,0,0,0.35)',
          }}
        />
      </div>
    </div>
  );
};
