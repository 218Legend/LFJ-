import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Play } from 'lucide-react';
import { HERO_REEL_TABS, HeroReelTab } from '../data/filmPortfolioData';
import { computeFolderRevealState } from '../utils/filmPortfolioLogic';

interface HeroFolderSectionProps {
  onOpenShowreel: (tabId?: string) => void;
}

const GLOBE_COORDINATES = [
  { x: '7%', y: '68%', label: '35MM · 2.39:1' },
  { x: '13%', y: '53%', label: 'T1.4 · 40MM' },
  { x: '11%', y: '81%', label: 'ISO 800 · 500T' },
  { x: '79%', y: '53%', label: '24.000 FPS' },
  { x: '83%', y: '68%', label: '180° SHUTTER' },
  { x: '77%', y: '81%', label: '4K RAW LOGC4' },
];

export const HeroFolderSection: React.FC<HeroFolderSectionProps> = ({
  onOpenShowreel,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isPinnedOpen, setIsPinnedOpen] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height * 0.65)));
      setScrollRatio(progress);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateScroll();
      });
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const reveal = useMemo(
    () => computeFolderRevealState(isHovered, isPinnedOpen, scrollRatio),
    [isHovered, isPinnedOpen, scrollRatio]
  );

  const activeReel: HeroReelTab = HERO_REEL_TABS[activeTabIndex] ?? HERO_REEL_TABS[0];

  const handleCopySlugline = (event: React.MouseEvent) => {
    event.stopPropagation();
    const payload = `${activeReel.title}\n${activeReel.slugline}\n${activeReel.formatSpec}\n${activeReel.scriptExcerpt}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(payload).catch(() => {});
    }
    setCopiedId(activeReel.id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      data-testid="hero-folder-section"
      className="relative overflow-hidden pb-16 pt-14 md:pb-24 md:pt-20"
    >
      {/* Subtle architectural geometric grid motif behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(18,18,16,0.16) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          maskImage: 'linear-gradient(to bottom, black 25%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-8">
        {/* Top split headline + right subtext & CTA (matching 00:00-00:02) */}
        <div className="mx-auto grid max-w-[1040px] grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <h1 className="font-portfolio-display text-[clamp(2.5rem,5.2vw,4.35rem)] leading-[1.03] font-medium tracking-[-0.035em] text-[#121210] [text-wrap:balance]">
              Cinema crafted
              <br />
              <span className="text-[#4b4b47]">in quiet motion.</span>
            </h1>
          </div>

          <div className="space-y-4 md:col-span-5 md:pb-1">
            <p className="font-portfolio-display max-w-[34ch] text-base leading-relaxed text-[#4b4b47] md:text-[17px]">
              35mm narrative films, sculptural fashion cinema, and architectural
              cinematography directed by Saachi Sadhwani.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenShowreel(activeReel.id)}
                className="font-typewriter inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#121210]/18 bg-[#efefe9] px-4 py-2 text-xs font-bold tracking-[0.03em] text-[#121210] transition-colors hover:bg-[#dfddd6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210]"
              >
                <span>Watch 2026 Reel</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsPinnedOpen((open) => !open)}
                className="font-typewriter inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 px-2 py-2 text-[11px] font-bold tracking-[0.04em] text-[#4b4b47] underline-offset-4 transition-colors hover:text-[#121210] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210]"
              >
                {isPinnedOpen ? 'Close reel folder' : 'Inspect script card'}
              </button>
            </div>
          </div>
        </div>

        {/* Centerpiece: Interactive Stacked Film Folder over Dotted Wireframe Globe */}
        <div className="relative mt-12 flex flex-col items-center justify-center pt-16 md:mt-16 md:pt-20">
          {/* Custom SVG Dotted Wireframe Globe Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[-36px] top-[-10px] flex items-end justify-center overflow-hidden"
          >
            <svg
              viewBox="0 0 1100 440"
              className="h-auto w-full max-w-[1140px] opacity-85"
              fill="none"
            >
              {/* Wireframe latitude arcs */}
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <ellipse
                  key={`lat-${i}`}
                  cx="550"
                  cy={355 + i * 10}
                  rx={490 - i * 44}
                  ry={210 - i * 24}
                  stroke="#121210"
                  strokeOpacity={0.14 - i * 0.015}
                  strokeWidth="1"
                  strokeDasharray="3 6"
                />
              ))}
              {/* Wireframe meridian ellipses */}
              {[-3, -2, -1, 0, 1, 2, 3].map((m) => (
                <ellipse
                  key={`lon-${m}`}
                  cx="550"
                  cy="360"
                  rx={Math.max(40, Math.abs(m) * 140)}
                  ry="225"
                  stroke="#121210"
                  strokeOpacity="0.11"
                  strokeWidth="1"
                  strokeDasharray="2 5"
                  transform={`rotate(${m * 8}, 550, 360)`}
                />
              ))}
              {/* Highlighted orbital node points */}
              {[
                [172, 275],
                [268, 224],
                [242, 336],
                [838, 218],
                [898, 290],
                [804, 344],
              ].map(([cx, cy], idx) => (
                <g key={`node-${idx}`}>
                  <circle cx={cx} cy={cy} r="5.5" fill="#c7bab0" fillOpacity="0.45" />
                  <circle cx={cx} cy={cy} r="2.6" fill="#121210" />
                </g>
              ))}
            </svg>

            {/* Floating optical coordinate readouts matching AgentMail globe labels */}
            <div className="hidden md:block">
              {GLOBE_COORDINATES.map((coord) => (
                <span
                  key={coord.label}
                  className="font-typewriter absolute text-[10px] font-bold tracking-[0.04em] text-[#4b4b47]/80"
                  style={{ left: coord.x, top: coord.y }}
                >
                  ({coord.label})
                </span>
              ))}
            </div>
          </div>

          {/* Interactive Stacked Folder Assembly */}
          <div
            data-testid="hero-reel-folder"
            data-open={reveal.openAmount > 0.35 ? 'true' : 'false'}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative z-20 w-full max-w-[540px] pt-24 sm:pt-28"
            style={{ perspective: '1200px' }}
          >
            {/* Back Folder Body */}
            <div className="relative mx-auto h-[250px] w-full rounded-t-2xl rounded-b-xl border border-[#121210]/20 bg-[#23221f] shadow-[0_28px_70px_rgba(18,18,16,0.18)] sm:h-[285px]">
              {/* Folder Top Tab Notch */}
              <div className="absolute -top-5 left-0 flex h-6 w-48 items-center rounded-t-xl border-x border-t border-[#121210]/20 bg-[#23221f] px-4">
                <span className="font-typewriter text-[9px] font-bold tracking-[0.08em] text-[#d4d2c9] uppercase">
                  {activeReel.folderTag}
                </span>
              </div>

              {/* Slide-Out Script & Film Reel Preview Card (glides up smoothly on hover or scroll) */}
              <div
                data-testid="folder-preview-card"
                className="absolute inset-x-4 top-3 z-10 overflow-hidden rounded-xl border border-[#121210]/18 bg-[#efefe9] text-[#121210] shadow-[0_18px_42px_rgba(18,18,16,0.2)] transition-transform duration-500 ease-out sm:inset-x-6"
                style={{
                  transform: `translate3d(0, ${reveal.cardTranslateY}px, 0)`,
                  opacity: reveal.cardOpacity,
                }}
              >
                {/* Script Header Bar */}
                <div className="flex items-center justify-between gap-2 border-b border-[#121210]/12 bg-[#dfddd6] px-4 py-2.5">
                  <span className="font-typewriter truncate text-[10px] font-bold tracking-[0.05em] text-[#121210] uppercase">
                    {activeReel.slugline}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopySlugline}
                    aria-label="Copy film treatment excerpt"
                    className="inline-flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold text-[#4b4b47] transition-colors hover:bg-[#121210]/10 hover:text-[#121210]"
                  >
                    {copiedId === activeReel.id ? (
                      <>
                        <Check className="h-3 w-3" />
                        <span className="font-typewriter">Copied</span>
                      </>
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </button>
                </div>

                {/* Script + Film Still Split Body */}
                <div className="grid grid-cols-12 gap-3 p-3.5 sm:p-4">
                  <div className="col-span-5 overflow-hidden rounded-md border border-[#121210]/12 bg-[#191917]">
                    <img
                      src={activeReel.stillImage}
                      alt={activeReel.stillAlt}
                      referrerPolicy="no-referrer"
                      className="aspect-[16/10] h-full w-full object-cover"
                    />
                  </div>
                  <div className="col-span-7 flex flex-col justify-between gap-2">
                    <div>
                      <div className="font-typewriter text-[9px] font-bold tracking-[0.05em] text-[#4b4b47] uppercase">
                        {activeReel.runtime} · {activeReel.laurel}
                      </div>
                      <div className="font-portfolio-display mt-0.5 text-sm font-semibold text-[#121210] sm:text-base">
                        {activeReel.title}
                      </div>
                      <p className="font-typewriter mt-1 line-clamp-2 text-[10px] leading-relaxed text-[#4b4b47]">
                        {activeReel.scriptExcerpt}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#121210]/10 pt-2">
                      <span className="font-typewriter truncate text-[9px] text-[#4b4b47]">
                        {activeReel.formatSpec}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenShowreel(activeReel.id)}
                        className="font-typewriter inline-flex shrink-0 cursor-pointer items-center gap-1 text-[10px] font-bold text-[#121210] hover:underline"
                      >
                        <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                        <span>Play</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Front Hinged Folder Flap (charcoal + warm clay editorial trim) */}
              <div
                onClick={() => setIsPinnedOpen((open) => !open)}
                className="absolute inset-0 z-20 flex cursor-pointer flex-col justify-between rounded-2xl border border-[#121210]/25 bg-gradient-to-b from-[#c7bab0] via-[#bfb1a5] to-[#b2a296] p-6 text-[#121210] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition-transform duration-500 ease-out sm:p-7"
                style={{
                  transformOrigin: 'bottom center',
                  transform: `rotateX(-${reveal.flapRotateX}deg)`,
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-typewriter text-[10px] font-bold tracking-[0.08em] text-[#121210]/70 uppercase">
                    SAACHI SADHWANI · FILM ARCHIVE
                  </span>
                  <span className="h-3.5 w-3.5 rounded-full bg-[#121210]/85 shadow-inner" />
                </div>

                {/* Central embossed aperture seal matching AgentMail emblem */}
                <div className="my-auto flex flex-col items-center justify-center gap-2 py-4">
                  <svg
                    width="54"
                    height="54"
                    viewBox="0 0 64 64"
                    fill="none"
                    aria-hidden="true"
                    className="opacity-35"
                  >
                    <circle cx="32" cy="32" r="24" stroke="#121210" strokeWidth="2.4" />
                    <circle cx="32" cy="32" r="11" stroke="#121210" strokeWidth="2" />
                    <path
                      d="M32 8L41 26M56 32L38 41M32 56L23 38M8 32L26 23"
                      stroke="#121210"
                      strokeWidth="1.8"
                    />
                  </svg>
                  <span className="font-typewriter text-[10px] font-bold tracking-[0.12em] text-[#121210]/65 uppercase">
                    {reveal.openAmount > 0.35
                      ? 'PREVIEW ACTIVE · CLICK TO LOCK'
                      : 'HOVER OR SCROLL TO OPEN REEL'}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-3 border-t border-[#121210]/15 pt-3">
                  <span className="font-typewriter truncate text-[10px] font-bold tracking-[0.06em] text-[#121210]/75 uppercase">
                    {activeReel.tabIndex} / {activeReel.tabLabel}
                  </span>
                  <span className="font-typewriter shrink-0 text-[10px] font-bold tracking-[0.06em] text-[#121210]/75 uppercase">
                    35MM · DIGITAL
                  </span>
                </div>
              </div>
            </div>

            {/* Layered Clickable Folder Tabs Peeking Underneath (matching AgentMail stacked tabs) */}
            <div className="relative z-10 mx-auto -mt-2 flex w-[94%] flex-col items-center">
              {HERO_REEL_TABS.map((tab, idx) => {
                const isSelected = idx === activeTabIndex;
                const widthClasses = ['w-full', 'w-[95%]', 'w-[90%]'];
                const toneClasses = [
                  'bg-[#dfddd6] text-[#121210] border-[#121210]/18',
                  'bg-[#cfc9be] text-[#121210] border-[#121210]/18',
                  'bg-[#191917] text-[#efefe9] border-[#121210]/30',
                ];

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTabIndex(idx);
                      setIsPinnedOpen(true);
                    }}
                    className={`font-typewriter -mt-1.5 flex min-h-[38px] cursor-pointer items-center justify-between gap-3 rounded-b-xl border px-3.5 py-2 text-[10px] font-bold tracking-[0.05em] uppercase transition-transform duration-200 hover:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210] sm:px-4 ${
                      widthClasses[idx]
                    } ${toneClasses[idx]} ${isSelected ? 'ring-1 ring-[#121210]/45' : 'opacity-90'}`}
                  >
                    <span className="truncate">
                      {tab.tabIndex} · {tab.tabLabel}
                    </span>
                    <span className="shrink-0 opacity-70">
                      {isSelected ? 'ACTIVE' : tab.runtime}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
