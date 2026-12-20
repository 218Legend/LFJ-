import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowUp, Check, ChevronDown, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import type { OriginRectSnapshot } from './SocialMediaPageView';
import { AdsExcelChrome } from './AdsExcelChrome';
import {
  HOPSCOTCH_BRIDGE_STEPS,
  OPENING_HOPSCOTCH_CELLS,
  computeBridgeTileTransform,
  computeSurrealObjectOpacity,
  resolveActiveExcelState,
  stepDampedScroll,
  type ActiveExcelState,
  type AdsClientCase,
  type BridgeStoryBeat,
} from '../utils/adsHopscotchChoreography';

// Static high-angle editorial studio cutouts on pure white (#FFFFFF)
import jumperImg from '../assets/images/ads_hopscotch_jumper_1797794844879.jpg';
import sitterCrossImg from '../assets/images/ads_suited_sitter_cross_1797794848112.jpg';
import sitterKneesImg from '../assets/images/ads_suited_sitter_knees_1797794846348.jpg';
import sitterBeardedImg from '../assets/images/ads_ref_sitter_bearded_1797795879205.jpg';
import duckImg from '../assets/images/ads_giant_rubber_duck_1797794847751.jpg';
import phoneCallerImg from '../assets/images/ads_story_phone_caller_1797795882323.jpg';
import velvetLoungerImg from '../assets/images/ads_story_velvet_lounger_1797795883526.jpg';

// Editorial campaign specimens reused cleanly for client ad squares
import solenImg from '../assets/images/website_solen_arch_1797789426548.jpg';
import varmaImg from '../assets/images/website_atelier_varma_1797789430344.jpg';
import bocadoImg from '../assets/images/website_bocado_table_1797789428365.jpg';
import komaImg from '../assets/images/website_koma_objects_1797789429812.jpg';
import haldenImg from '../assets/images/website_halden_living_1797792892629.jpg';
import ondaImg from '../assets/images/website_onda_roast_1797792896467.jpg';
import velaImg from '../assets/images/website_vela_press_1797792923191.jpg';

const CASE_IMAGES: Record<AdsClientCase['imageKey'], string> = {
  solen: solenImg,
  varma: varmaImg,
  bocado: bocadoImg,
  koma: komaImg,
  halden: haldenImg,
  onda: ondaImg,
  vela: velaImg,
};

const DESKTOP_COLUMNS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];
const MOBILE_COLUMNS = ['A', 'B', 'C', 'D', 'E', 'F'];
const ROW_HEIGHT = 32;

interface AdsPageViewProps {
  originRect: OriginRectSnapshot | null;
  reducedMotion: boolean;
  onClose: () => void;
}

/**
 * Pure-white high-angle cutout rendered seamlessly onto the Excel spreadsheet
 * using mix-blend-mode: multiply on its outer non-isolated wrapper so white
 * backgrounds turn 100% transparent while preserving bold slate-grey shadows.
 * Completely static — never moves, wiggles, or bounces.
 */
const StaticGridCutout: React.FC<{
  src: string;
  alt: string;
  flipHorizontal?: boolean;
  className?: string;
}> = ({ src, alt, flipHorizontal = false, className = '' }) => (
  <img
    src={src}
    alt={alt}
    draggable={false}
    className={`pointer-events-none select-none object-contain ${className}`}
    style={{
      filter: 'contrast(1.14) brightness(1.02)',
      transform: flipHorizontal ? 'scaleX(-1)' : undefined,
      WebkitMaskImage:
        'radial-gradient(ellipse 88% 88% at 50% 50%, #000 70%, transparent 99%)',
      maskImage:
        'radial-gradient(ellipse 88% 88% at 50% 50%, #000 70%, transparent 99%)',
    }}
  />
);

/**
 * Renders each silent visual-story character vignette calmly beside its bridge chapter.
 * All figures & objects remain static with matching bottom-left cast shadows.
 */
const StoryBeatVignette: React.FC<{ beat: BridgeStoryBeat }> = ({ beat }) => {
  switch (beat.scene) {
    case 'duck-audit':
      return (
        <div className="relative flex h-[210px] w-full max-w-[260px] items-center justify-center">
          {/* Bearded suited strategist leaning in toward the giant yellow duck */}
          <StaticGridCutout
            src={sitterBeardedImg}
            alt="Bearded person in dark navy suit studying an oversized yellow rubber duck on the spreadsheet"
            flipHorizontal
            className="relative -mr-9 h-[176px] w-[176px]"
          />
          <StaticGridCutout
            src={duckImg}
            alt="Oversized yellow rubber duck sitting calmly on spreadsheet cells"
            className="relative mt-10 h-[112px] w-[112px]"
          />
        </div>
      );
    case 'watcher-knees':
      return (
        <StaticGridCutout
          src={sitterKneesImg}
          alt="Person in dark navy suit sitting with knees up watching the client ad results"
          flipHorizontal
          className="h-[188px] w-[188px]"
        />
      );
    case 'phone-call':
      return (
        <StaticGridCutout
          src={phoneCallerImg}
          alt="Person in dark navy suit sitting cross-legged answering a vintage sage-green rotary telephone"
          className="h-[208px] w-[208px]"
        />
      );
    case 'velvet-autopilot':
      return (
        <StaticGridCutout
          src={velvetLoungerImg}
          alt="Person in dark navy suit lounging with coffee in a crimson velvet armchair beside an orange traffic cone"
          flipHorizontal
          className="h-[214px] w-[214px]"
        />
      );
    case 'finish-calm':
      return (
        <StaticGridCutout
          src={sitterCrossImg}
          alt="Person in dark navy suit sitting calmly cross-legged at the finish line"
          flipHorizontal
          className="h-[184px] w-[184px]"
        />
      );
  }
};

/**
 * Spreadsheet-integrated Hopscotch Square for a client Ad Result.
 * Clicking expands a crisp inline Excel breakdown table directly inside the path
 * (ZERO dark-backdrop modal popups!).
 */
const HopscotchResultSquare: React.FC<{
  item: AdsClientCase;
  isTwin: boolean;
  isExpanded: boolean;
  onToggle: () => void;
  onHover: (state: ActiveExcelState | null) => void;
}> = ({ item, isTwin, isExpanded, onToggle, onHover }) => {
  return (
    <div
      data-testid={`hopscotch-case-${item.squareNumber}`}
      className={`group relative flex flex-col bg-white text-left transition-colors ${
        isExpanded
          ? 'z-10 ring-2 ring-[#217346] ring-inset'
          : 'hover:bg-[#fafdfb]'
      }`}
      onMouseEnter={() =>
        onHover({ cellRef: item.cellRef, formula: item.formula })
      }
      onMouseLeave={() => onHover(null)}
    >
      {/* Authentic Excel Green Corner Fill-Handle when active/expanded */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-[2px] -right-[2px] z-20 h-2.5 w-2.5 border border-white bg-[#217346] transition-opacity ${
          isExpanded ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      />

      {/* Clickable Main Path Tile (Native Button for Full Keyboard & SR Accessibility) */}
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={`breakdown-${item.id}`}
        onClick={onToggle}
        className="flex w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#217346]"
      >
        {/* Top Integrated Excel Header Row (continuing the 1..10 hopscotch numeral rhythm) */}
        <div className="flex h-8 w-full items-center justify-between border-b border-[#d4d4d4] bg-[#f7f7f5] px-3 text-[11px]">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="inline-flex h-5 min-w-[22px] items-center justify-center border border-[#1d1d1b] bg-white px-1 font-mono text-[11px] font-bold tabular-nums text-[#141412]">
              {item.squareNumber}
            </span>
            <span className="truncate font-semibold text-[#151513]">
              {item.client}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2 pl-2 font-mono text-[10px]">
            <span className="hidden text-[#217346] sm:inline">
              {item.channel}
            </span>
            <span className="text-[#787872]">{item.cellRef}</span>
          </div>
        </div>

        {/* Main Integrated Content Cells */}
        <div
          className={`grid w-full ${
            isTwin ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-12'
          }`}
        >
          {/* Editorial Campaign Photo Cell (clean borderless image, zero floating badges) */}
          <div
            className={`relative overflow-hidden bg-[#f2f1ed] ${
              isTwin
                ? 'h-40 border-b border-[#dcdcd8] sm:h-44'
                : 'h-48 border-b border-[#dcdcd8] sm:col-span-5 sm:h-auto sm:min-h-[208px] sm:border-b-0 sm:border-r'
            }`}
          >
            <img
              src={CASE_IMAGES[item.imageKey]}
              alt={`${item.client} paid ad campaign creative`}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Structured Spreadsheet Metric & Narrative Cells */}
          <div
            className={`flex flex-col justify-between ${
              isTwin ? '' : 'sm:col-span-7'
            }`}
          >
            {/* Metric Cell Row */}
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-[#e4e4e0] px-3.5 py-2.5 sm:px-4">
              <span className="text-[20px] font-bold tracking-[-0.025em] tabular-nums text-[#1d6b41] sm:text-[23px]">
                {item.headlineMetric}
              </span>
              <span className="font-mono text-[11px] font-medium text-[#4a4a46]">
                {item.secondaryMetric}
              </span>
            </div>

            {/* Complete Unclipped Insight Row */}
            <div className="border-b border-[#e4e4e0] px-3.5 py-3 sm:px-4">
              <p className="text-[12.5px] leading-[1.5] text-[#2f2f2c] sm:text-[13px]">
                {item.summary}
              </p>
            </div>

            {/* Spreadsheet-Native Inline Expand Toggle Row */}
            <div className="flex items-center justify-between bg-[#fafaf8] px-3.5 py-2 font-mono text-[10.5px] sm:px-4">
              <span className="text-[#666660]">
                {item.spendScaled} · {item.timeframe}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#217346]">
                {isExpanded ? (
                  <>
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Hide breakdown</span>
                  </>
                ) : (
                  <>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Hook &amp; before/after</span>
                  </>
                )}
              </span>
            </div>
          </div>
        </div>
      </button>

      {/* Smooth Inline Spreadsheet Row Expansion (ZERO Modal Popups — 100% reliable on desktop & mobile!) */}
      {isExpanded && (
        <motion.div
          id={`breakdown-${item.id}`}
          data-testid={`inline-breakdown-${item.squareNumber}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.22 }}
          className="border-t border-[#217346]/40 bg-[#f4faf6] text-[12px]"
        >
          <div className="grid grid-cols-12 border-b border-[#d5e7dc]">
            <div className="col-span-4 border-r border-[#d5e7dc] bg-[#eaf4ee] px-3 py-2 font-mono text-[10px] font-semibold tracking-[0.03em] text-[#1c5e3a] uppercase sm:col-span-3">
              Winning Hook
            </div>
            <div className="col-span-8 px-3 py-2 leading-snug text-[#1c2620] sm:col-span-9">
              {item.hookAngle}
            </div>
          </div>

          <div className="grid grid-cols-12 border-b border-[#d5e7dc]">
            <div className="col-span-4 border-r border-[#d5e7dc] bg-[#eaf4ee] px-3 py-2 font-mono text-[10px] font-semibold tracking-[0.03em] text-[#1c5e3a] uppercase sm:col-span-3">
              Before → After
            </div>
            <div className="col-span-8 px-3 py-2 font-mono text-[11.5px] font-semibold text-[#175131] sm:col-span-9">
              {item.beforeAfter}
            </div>
          </div>

          <div className="grid grid-cols-12">
            <div className="col-span-4 border-r border-[#d5e7dc] bg-[#eaf4ee] px-3 py-2 font-mono text-[10px] font-semibold tracking-[0.03em] text-[#1c5e3a] uppercase sm:col-span-3">
              Formula
            </div>
            <div className="col-span-8 truncate px-3 py-2 font-mono text-[11px] text-[#3b4d42] sm:col-span-9">
              {item.formula}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export const AdsPageView: React.FC<AdsPageViewProps> = ({
  originRect,
  reducedMotion,
  onClose,
}) => {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const sheetContentRef = useRef<HTMLDivElement | null>(null);
  const bridgeAnchorRef = useRef<HTMLDivElement | null>(null);
  const stepRowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const beatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const closingTileRef = useRef<HTMLDivElement | null>(null);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [rowCount, setRowCount] = useState(96);
  const [focusedCell, setFocusedCell] = useState<ActiveExcelState | null>(null);
  const [scrollExcel, setScrollExcel] = useState<ActiveExcelState>({
    cellRef: 'F4',
    formula: '=HOPSCOTCH_BRIDGE("Scroll down to walk client ad results ↓")',
  });
  const [expandedCaseId, setExpandedCaseId] = useState<string | null>(null);
  const [selectedOpeningNum, setSelectedOpeningNum] = useState<number | null>(null);

  // Closing Excel brief form state
  const [briefBrand, setBriefBrand] = useState('');
  const [briefBudget, setBriefBudget] = useState('$25K–$75K / mo');
  const [briefError, setBriefError] = useState<string | null>(null);
  const [briefLogged, setBriefLogged] = useState<string | null>(null);

  const columns = isMobile ? MOBILE_COLUMNS : DESKTOP_COLUMNS;

  // Morph clipPath from Folder 03
  const initialClip = useMemo(() => {
    if (!originRect || typeof window === 'undefined' || reducedMotion) {
      return 'inset(0px 0px 0px 0px round 0px)';
    }
    const top = Math.max(0, originRect.top);
    const left = Math.max(0, originRect.left);
    const right = Math.max(0, window.innerWidth - (originRect.left + originRect.width));
    const bottom = Math.max(0, window.innerHeight - (originRect.top + originRect.height));
    return `inset(${top.toFixed(1)}px ${right.toFixed(1)}px ${bottom.toFixed(1)}px ${left.toFixed(1)}px round 10px)`;
  }, [originRect, reducedMotion]);

  // Lock body scroll while sheet is open
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Track responsive breakpoint
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Dynamically match left row-number rail to full content height (even when inline rows expand!)
  useEffect(() => {
    const content = sheetContentRef.current;
    if (!content) return;
    const syncRows = () => {
      const needed = Math.max(84, Math.ceil(content.scrollHeight / ROW_HEIGHT) + 4);
      setRowCount(needed);
    };
    syncRows();
    const observer = new ResizeObserver(syncRows);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  // Escape collapses expanded inline breakdown first, otherwise returns to folders
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (expandedCaseId) {
          setExpandedCaseId(null);
          setFocusedCell(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedCaseId, onClose]);

  // Damped 60fps scroll choreography loop (direct DOM refs -> zero 60Hz React renders)
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    let smoothY = scroller.scrollTop;
    let targetY = scroller.scrollTop;
    let rafId = 0;
    let lastTime = performance.now();
    let lastStepIndex = -99;

    const applyFrame = (currentY: number) => {
      const vh = scroller.clientHeight || window.innerHeight || 900;
      const scrollerRect = scroller.getBoundingClientRect();
      let closestStepIdx = -1;
      let closestDist = Infinity;

      // 1. Update each connected hopscotch bridge row (perspective rise toward viewer)
      HOPSCOTCH_BRIDGE_STEPS.forEach((step, idx) => {
        const rowEl = stepRowRefs.current[idx];
        if (!rowEl) return;

        // Measure outer un-transformed parent slot so layoutCenterY never jitters
        const slotEl = rowEl.parentElement ?? rowEl;
        const rect = slotEl.getBoundingClientRect();
        const layoutCenterY =
          rect.top - scrollerRect.top + scroller.scrollTop + rect.height / 2;

        const isStepExpanded = step.cases.some((c) => c.id === expandedCaseId);
        const t = computeBridgeTileTransform(layoutCenterY, currentY, vh, reducedMotion);
        rowEl.style.opacity = String(isStepExpanded ? 1 : t.opacity);
        rowEl.style.zIndex = String(isStepExpanded ? 35 : Math.round(t.buildProgress * 20));
        rowEl.style.transform = isStepExpanded
          ? 'translate3d(0, 0px, 0px) rotateX(0deg) scale(1)'
          : `translate3d(0, ${t.translateY}px, ${t.translateZ}px) rotateX(${t.rotateX}deg) scale(${t.scale})`;

        const shadowAlpha = (0.11 * t.shadowStrength).toFixed(3);
        const shadowBlur = Math.round(10 + 22 * t.shadowStrength);
        const shadowOffset = Math.round(4 + 14 * t.shadowStrength);
        rowEl.style.boxShadow =
          t.shadowStrength > 0.08
            ? `0 ${shadowOffset}px ${shadowBlur}px -6px rgba(18, 24, 20, ${shadowAlpha})`
            : 'none';

        // Track closest visible step for live Excel formula bar
        const distFromMid = Math.abs(layoutCenterY - (currentY + vh * 0.48));
        if (currentY > 260 && distFromMid < closestDist && distFromMid < vh * 0.55) {
          closestDist = distFromMid;
          closestStepIdx = idx;
        }

        // 2. Update paired static story-character vignette (STRICTLY OPACITY ONLY, ZERO MOTION!)
        const beatEl = beatRefs.current[idx];
        if (beatEl) {
          const opacity = computeSurrealObjectOpacity(
            layoutCenterY,
            currentY,
            vh,
            reducedMotion
          );
          beatEl.style.opacity = String(opacity);
        }
      });

      // 3. Update final finish-line square (Square 18 / =START_CAMPAIGN())
      const closingEl = closingTileRef.current;
      if (closingEl) {
        const rect = closingEl.getBoundingClientRect();
        const centerY =
          rect.top - scrollerRect.top + scroller.scrollTop + rect.height / 2;
        const t = computeBridgeTileTransform(centerY, currentY, vh, reducedMotion);
        closingEl.style.opacity = String(t.opacity);
        closingEl.style.zIndex = String(Math.round(t.buildProgress * 20));
        closingEl.style.transform = `translate3d(0, ${t.translateY}px, ${t.translateZ}px) rotateX(${t.rotateX}deg) scale(${t.scale})`;
        if (currentY + vh * 0.65 > centerY - rect.height * 0.35) {
          closestStepIdx = 99;
        }
      }

      if (closestStepIdx !== lastStepIndex) {
        lastStepIndex = closestStepIdx;
        setScrollExcel(resolveActiveExcelState(closestStepIdx, null));
      }
    };

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      targetY = scroller.scrollTop;
      smoothY = reducedMotion
        ? targetY
        : stepDampedScroll(smoothY, targetY, dt, 9.5);

      applyFrame(smoothY);

      if (Math.abs(targetY - smoothY) > 0.25) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    applyFrame(smoothY);
    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      scroller.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, expandedCaseId]);

  const jumpToBridge = useCallback(() => {
    const scroller = scrollerRef.current;
    const anchor = bridgeAnchorRef.current;
    if (!scroller || !anchor) return;
    const top =
      anchor.getBoundingClientRect().top -
      scroller.getBoundingClientRect().top +
      scroller.scrollTop -
      20;
    scroller.scrollTo({
      top: Math.max(0, top),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [reducedMotion]);

  const jumpToTop = useCallback(() => {
    scrollerRef.current?.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [reducedMotion]);

  const handleBriefSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = briefBrand.trim();
    if (cleaned.length < 2) {
      setBriefError('#VALUE! Enter your brand name or URL first.');
      return;
    }
    setBriefError(null);
    setBriefLogged(`ROW ${rowCount} APPENDED · "${cleaned}" (${briefBudget}) queued for Ad Sprint.`);
    setBriefBrand('');
  };

  const activeExcel = focusedCell ?? scrollExcel;

  return (
    <motion.div
      role="region"
      aria-label="Ads Portfolio — Excel Hopscotch Bridge"
      data-testid="ads-page-view"
      initial={{ clipPath: initialClip, opacity: reducedMotion ? 0 : 0.96 }}
      animate={{ clipPath: 'inset(0px 0px 0px 0px round 0px)', opacity: 1 }}
      exit={{ clipPath: initialClip, opacity: 0 }}
      transition={{
        duration: reducedMotion ? 0.18 : 0.56,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed inset-0 z-50 flex flex-col bg-white text-[#1a1a1a]"
    >
      {/* Scrollable Full-Viewport Spreadsheet Container */}
      <div
        ref={scrollerRef}
        data-testid="ads-scroller"
        className="relative h-full w-full overflow-y-auto overflow-x-hidden bg-white"
      >
        {/* Sticky Authentic Excel Chrome */}
        <AdsExcelChrome
          activeExcel={activeExcel}
          onClose={onClose}
          onJumpToBridge={jumpToBridge}
          onJumpToTop={jumpToTop}
        />

        {/* Sticky Column Headers Bar (A..L on desktop, A..F on mobile) */}
        <div
          aria-hidden="true"
          className="sticky top-[64px] z-30 flex h-6 w-full border-b border-[#bfbfbf] bg-[#e9e9e9] text-[11px] font-medium text-[#444] md:top-[144px]"
        >
          <div className="relative flex w-10 shrink-0 items-end justify-end border-r border-[#bfbfbf] bg-[#e3e3e3] p-0.5 sm:w-12">
            <span className="block h-0 w-0 border-b-[8px] border-l-[8px] border-b-[#9a9a9a] border-l-transparent" />
          </div>
          <div
            className="grid flex-1"
            style={{
              gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
            }}
          >
            {columns.map((col) => (
              <div
                key={col}
                className="flex items-center justify-center border-r border-[#cbcbcb] text-[11px] font-normal text-[#3c3c3c] last:border-r-0"
              >
                {col}
              </div>
            ))}
          </div>
        </div>

        {/* Continuous Persistent Excel Spreadsheet Canvas — NEVER LEAVES */}
        <div className="relative flex w-full bg-white">
          {/* Synchronized Left Row Number Rail */}
          <div
            aria-hidden="true"
            className="w-10 shrink-0 select-none border-r border-[#bfbfbf] bg-[#ececec] sm:w-12"
          >
            {Array.from({ length: rowCount }, (_, idx) => (
              <div
                key={idx + 1}
                className="flex items-center justify-center border-b border-[#cbcbcb] text-[11px] tabular-nums text-[#4a4a4a]"
                style={{ height: `${ROW_HEIGHT}px` }}
              >
                {idx + 1}
              </div>
            ))}
          </div>

          {/* Main Spreadsheet Cells Field (gridlines persist continuously behind everything) */}
          <div ref={sheetContentRef} className="relative flex-1 bg-white pb-20">
            {/* Layer 0: Persistent Crisp White Excel Cell Gridlines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #d4d4d4 1px, transparent 1px), linear-gradient(to bottom, #d4d4d4 1px, transparent 1px)',
                backgroundSize: `calc(100% / ${columns.length}) ${ROW_HEIGHT}px`,
              }}
            />

            {/* ACT I: Opening Classic Hopscotch (10..1) + Reference-Matched Gathering of Watchers
                No z-index on section so mix-blend-mode: multiply blends cleanly over gridlines! */}
            <section
              aria-label="Opening Excel Hopscotch"
              className="relative w-full"
              style={{ height: `${21 * ROW_HEIGHT}px` }}
            >
              {/* Quiet deadpan merged sheet title cell B2:D3 */}
              <div
                className="pointer-events-none absolute hidden flex-col justify-center bg-white/95 px-2.5 md:flex"
                style={{
                  left: `${(1 / 12) * 100}%`,
                  top: `${1 * ROW_HEIGHT}px`,
                  width: `${(3 / 12) * 100}%`,
                  height: `${2 * ROW_HEIGHT}px`,
                  boxShadow: 'inset 0 0 0 1px #d4d4d4',
                }}
              >
                <span className="font-mono text-[9.5px] tracking-[0.04em] text-[#217346] uppercase">
                  Sheet 03 · Paid Ads
                </span>
                <span className="truncate text-[12px] font-medium text-[#222]">
                  Scroll down — the hopscotch becomes the path
                </span>
              </div>

              {/* Merged-Cell Hopscotch 10..1 locked directly to Excel column & row borders */}
              <div
                data-testid="opening-hopscotch"
                className="absolute"
                style={{
                  left: isMobile ? `${(1 / 6) * 100}%` : `${(4 / 12) * 100}%`,
                  width: isMobile ? `${(4 / 6) * 100}%` : `${(4 / 12) * 100}%`,
                  top: `${7 * ROW_HEIGHT}px`,
                  height: `${14 * ROW_HEIGHT}px`,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                  gridTemplateRows: `repeat(14, ${ROW_HEIGHT}px)`,
                }}
              >
                {OPENING_HOPSCOTCH_CELLS.map((cell) => {
                  const isActive = selectedOpeningNum === cell.number;
                  return (
                    <button
                      key={cell.number}
                      type="button"
                      aria-label={`Hopscotch square ${cell.number}, cells ${cell.cellRef}`}
                      onMouseEnter={() =>
                        setFocusedCell({ cellRef: cell.cellRef, formula: cell.formula })
                      }
                      onMouseLeave={() => setFocusedCell(null)}
                      onClick={() => {
                        setSelectedOpeningNum(cell.number);
                        setFocusedCell({ cellRef: cell.cellRef, formula: cell.formula });
                      }}
                      className="relative flex cursor-pointer items-center justify-center bg-white text-[14px] font-normal text-[#1a1a1a] transition-colors hover:bg-[#f6fbf8] focus-visible:outline-2 focus-visible:outline-[#217346]"
                      style={{
                        gridColumn: `${cell.colStart} / span ${cell.colSpan}`,
                        gridRow: `${cell.rowStart - 7} / span ${cell.rowSpan}`,
                        boxShadow: isActive
                          ? 'inset 0 0 0 2px #217346'
                          : 'inset 0 0 0 1px #1d1d1b',
                      }}
                    >
                      <span className="tabular-nums">{cell.number}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-[3px] -right-[3px] h-2 w-2 border border-white bg-[#217346]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* STATIC REFERENCE-MATCHED CHARACTERS — Gathered tight around the hopscotch so
                  their shoes & rich bottom-left shadows touch the outer squares just like the reference! */}

              {/* 1. Top-Right Watcher (G1:I6 — knees up, leaning forward looking at square 10) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute"
                style={{
                  left: isMobile ? '54%' : `${(6.35 / 12) * 100}%`,
                  top: `${0.4 * ROW_HEIGHT}px`,
                  width: isMobile ? '144px' : '216px',
                  height: isMobile ? '144px' : '216px',
                  mixBlendMode: 'multiply',
                }}
              >
                <StaticGridCutout
                  src={sitterKneesImg}
                  alt=""
                  flipHorizontal
                  className="h-full w-full"
                />
              </div>

              {/* 2. Mid-Left Bearded Watcher (C5.4:D11.4 — sitting sideways facing RIGHT right beside Square 8!) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute hidden sm:block"
                style={{
                  left: `${(2.05 / 12) * 100}%`,
                  top: `${5.1 * ROW_HEIGHT}px`,
                  width: '214px',
                  height: '214px',
                  mixBlendMode: 'multiply',
                }}
              >
                <StaticGridCutout
                  src={sitterBeardedImg}
                  alt=""
                  flipHorizontal
                  className="h-full w-full"
                />
              </div>

              {/* 3. Mid-Right Watcher (H6.2:J12.2 — knees up facing LEFT kissing the right edge of Square 9!) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute hidden sm:block"
                style={{
                  left: `${(7.65 / 12) * 100}%`,
                  top: `${6.1 * ROW_HEIGHT}px`,
                  width: '212px',
                  height: '212px',
                  mixBlendMode: 'multiply',
                }}
              >
                <StaticGridCutout
                  src={sitterKneesImg}
                  alt=""
                  flipHorizontal
                  className="h-full w-full"
                />
              </div>

              {/* 4. Bottom-Left Cross-Legged Watcher (C13:D19 — right beside Squares 5 & 2) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute hidden sm:block"
                style={{
                  left: `${(2.15 / 12) * 100}%`,
                  top: `${12.9 * ROW_HEIGHT}px`,
                  width: '204px',
                  height: '204px',
                  mixBlendMode: 'multiply',
                }}
              >
                <StaticGridCutout
                  src={sitterCrossImg}
                  alt=""
                  flipHorizontal
                  className="h-full w-full"
                />
              </div>

              {/* 5. Bottom-Right Cross-Legged Watcher (H13.2:J19.2 — right beside Squares 6 & 3) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute hidden sm:block"
                style={{
                  left: `${(7.75 / 12) * 100}%`,
                  top: `${13.1 * ROW_HEIGHT}px`,
                  width: '204px',
                  height: '204px',
                  mixBlendMode: 'multiply',
                }}
              >
                <StaticGridCutout
                  src={sitterCrossImg}
                  alt=""
                  flipHorizontal
                  className="h-full w-full"
                />
              </div>

              {/* 6. Center Protagonist mid-step right over Squares 7/5/6/4 casting shadow down across 2 & 1 */}
              <div
                className="pointer-events-none absolute"
                style={{
                  left: '50%',
                  top: `${10.3 * ROW_HEIGHT}px`,
                  width: isMobile ? '164px' : '238px',
                  height: isMobile ? '218px' : '316px',
                  transform: 'translateX(-50%)',
                  mixBlendMode: 'multiply',
                }}
              >
                <StaticGridCutout
                  src={jumperImg}
                  alt="Person in dark navy suit stepping down the Excel hopscotch"
                  className="h-full w-full"
                />
              </div>
            </section>

            {/* SEAMLESS CONNECTED BRIDGE NECK (Rows 22–23, touching Square 1's bottom border directly!) */}
            <div
              ref={bridgeAnchorRef}
              className="relative flex w-full justify-center"
              style={{ height: `${2 * ROW_HEIGHT}px` }}
            >
              <button
                type="button"
                onClick={jumpToBridge}
                className="flex h-full cursor-pointer items-center justify-center border-x-[1.5px] border-b-[1.5px] border-[#1d1d1b] bg-white font-mono text-[11px] font-medium text-[#217346] transition-colors hover:bg-[#f4faf6] focus-visible:outline-2 focus-visible:outline-[#217346]"
                style={{
                  width: isMobile ? `${(2 / 6) * 100}%` : `${(2 / 12) * 100}%`,
                  marginTop: '-1px',
                }}
              >
                <span>↓ 11 · Results</span>
              </button>
            </div>

            {/* CONTINUOUS CONNECTED HOPSCOTCH BRIDGE (Squares 11 -> 12|13 -> 14 -> 15|16 -> 17 -> 18)
                Every step shares crisp 1.5px Excel borders directly with the previous step, while
                silent story-telling characters fade in calmly along alternating left/right margins! */}
            <section
              aria-label="Connected Client Ad Results Hopscotch Bridge"
              className="relative w-full"
            >
              {HOPSCOTCH_BRIDGE_STEPS.map((step, stepIdx) => {
                const isTwin = step.layout === 'twin';
                const beat = step.storyBeat;
                const isLeftBeat = beat.side === 'left';
                const hasExpandedCase = step.cases.some((c) => c.id === expandedCaseId);

                return (
                  <div
                    key={step.id}
                    className={`relative w-full ${hasExpandedCase ? 'z-30' : ''}`}
                    style={{
                      marginTop: '-1.5px',
                    }}
                  >
                    {/* Silent Visual Story Character Vignette on Alternating Margin
                        (Opacity fade-in ONLY — ZERO movement, mix-blend-mode: multiply!) */}
                    <div
                      ref={(node) => {
                        beatRefs.current[stepIdx] = node;
                      }}
                      data-testid={beat.id}
                      className="pointer-events-none absolute top-1/2 hidden -translate-y-1/2 flex-col items-center justify-center md:flex"
                      style={{
                        left: isLeftBeat ? '0.6%' : undefined,
                        right: !isLeftBeat ? '0.6%' : undefined,
                        width: isTwin ? '15.8%' : '23.8%',
                        opacity: reducedMotion ? 1 : 0,
                        mixBlendMode: 'multiply',
                      }}
                    >
                      <StoryBeatVignette beat={beat} />
                      <div className="mt-1 flex flex-col items-center text-center font-mono leading-tight">
                        <span className="text-[9px] font-semibold tracking-[0.06em] text-[#217346] uppercase">
                          {beat.chapterTag}
                        </span>
                        <span className="text-[10px] text-[#6d6d68]">
                          {beat.cellNote}
                        </span>
                      </div>
                    </div>

                    {/* Perspective-Approaching Hopscotch Bridge Step */}
                    <div
                      className="relative mx-auto"
                      style={{
                        width: isMobile
                          ? '92%'
                          : isTwin
                            ? `${(8 / 12) * 100}%`
                            : `${(6 / 12) * 100}%`,
                        perspective: '1150px',
                        perspectiveOrigin: '50% 40%',
                      }}
                    >
                      <div
                        ref={(node) => {
                          stepRowRefs.current[stepIdx] = node;
                        }}
                        data-testid={`bridge-step-${step.id}`}
                        className="relative border-[1.5px] border-[#1d1d1b] bg-white will-change-transform"
                        style={{ transformOrigin: '50% 0%' }}
                      >
                        {isTwin ? (
                          <div className="grid grid-cols-1 divide-y-[1.5px] divide-[#1d1d1b] md:grid-cols-2 md:divide-x-[1.5px] md:divide-y-0">
                            {step.cases.map((item) => (
                              <HopscotchResultSquare
                                key={item.id}
                                item={item}
                                isTwin
                                isExpanded={expandedCaseId === item.id}
                                onToggle={() => {
                                  const next = expandedCaseId === item.id ? null : item.id;
                                  setExpandedCaseId(next);
                                  setFocusedCell(
                                    next
                                      ? { cellRef: item.cellRef, formula: item.formula }
                                      : null
                                  );
                                }}
                                onHover={setFocusedCell}
                              />
                            ))}
                          </div>
                        ) : (
                          <HopscotchResultSquare
                            item={step.cases[0]}
                            isTwin={false}
                            isExpanded={expandedCaseId === step.cases[0].id}
                            onToggle={() => {
                              const item = step.cases[0];
                              const next = expandedCaseId === item.id ? null : item.id;
                              setExpandedCaseId(next);
                              setFocusedCell(
                                next
                                  ? { cellRef: item.cellRef, formula: item.formula }
                                  : null
                              );
                            }}
                            onHover={setFocusedCell}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* FINAL FINISH-LINE SQUARE (Square 18 / =START_CAMPAIGN(), connected directly below Square 17!) */}
              <div
                className="relative mx-auto"
                style={{
                  marginTop: '-1.5px',
                  width: isMobile ? '92%' : `${(6 / 12) * 100}%`,
                  perspective: '1150px',
                  perspectiveOrigin: '50% 40%',
                }}
              >
                <div
                  ref={closingTileRef}
                  data-testid="bridge-closing-cell"
                  className="border-[1.5px] border-[#1d1d1b] bg-white will-change-transform"
                  style={{ transformOrigin: '50% 0%' }}
                >
                  <div className="flex h-8 items-center justify-between border-b border-[#d4d4d4] bg-[#f7f7f5] px-3 font-mono text-[11px]">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-5 min-w-[22px] items-center justify-center border border-[#1d1d1b] bg-white px-1 font-bold text-[#141412]">
                        18
                      </span>
                      <span className="font-semibold text-[#151513]">
                        Finish Line
                      </span>
                    </div>
                    <span className="text-[#217346]">=START_CAMPAIGN()</span>
                  </div>

                  <div className="p-4 sm:p-6">
                    <h2 className="text-[20px] font-semibold tracking-[-0.025em] text-[#141412] sm:text-[23px]">
                      Ready for ads people actually stop scrolling for?
                    </h2>
                    <p className="mt-1.5 max-w-[54ch] text-[13px] leading-relaxed text-[#4f4f4a]">
                      Drop your brand below to log a Paid Ads creative sprint directly into the next
                      row — or hop back up to inspect the other portfolio folders.
                    </p>

                    <form
                      onSubmit={handleBriefSubmit}
                      className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-stretch"
                    >
                      <label htmlFor="ads-brand-input" className="sr-only">
                        Brand name or website
                      </label>
                      <input
                        id="ads-brand-input"
                        type="text"
                        value={briefBrand}
                        onChange={(e) => {
                          setBriefBrand(e.target.value);
                          if (briefError) setBriefError(null);
                        }}
                        placeholder="Brand or URL (e.g. solenarch.com)"
                        className="h-10 min-w-0 flex-1 border border-[#c8c8c8] bg-[#fafaf8] px-3 font-mono text-[12px] text-[#1a1a1a] placeholder:text-[#8a8a84] focus:border-[#217346] focus:bg-white focus:outline-none"
                      />
                      <label htmlFor="ads-budget-select" className="sr-only">
                        Monthly ad spend
                      </label>
                      <select
                        id="ads-budget-select"
                        value={briefBudget}
                        onChange={(e) => setBriefBudget(e.target.value)}
                        className="h-10 border border-[#c8c8c8] bg-[#fafaf8] px-2.5 font-mono text-[12px] text-[#1a1a1a] focus:border-[#217346] focus:bg-white focus:outline-none"
                      >
                        <option value="$10K–$25K / mo">$10K–$25K / mo</option>
                        <option value="$25K–$75K / mo">$25K–$75K / mo</option>
                        <option value="$75K+ / mo">$75K+ / mo</option>
                      </select>
                      <button
                        type="submit"
                        className="h-10 shrink-0 cursor-pointer bg-[#217346] px-4 font-mono text-[12px] font-semibold text-white transition-colors hover:bg-[#1a5d38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#217346]"
                      >
                        =RUN_ADS()
                      </button>
                    </form>

                    {briefError && (
                      <p
                        role="alert"
                        className="mt-2 font-mono text-[11px] font-medium text-[#b91c1c]"
                      >
                        {briefError}
                      </p>
                    )}

                    {briefLogged && (
                      <p
                        role="status"
                        data-testid="ads-brief-confirmation"
                        className="mt-2 inline-flex items-center gap-1.5 border border-[#b7d3c2] bg-[#eef7f2] px-2.5 py-1 font-mono text-[11px] text-[#1b5e39]"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{briefLogged}</span>
                      </p>
                    )}

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#e8e8e4] pt-3">
                      <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11.5px] font-semibold text-[#1a1a1a] hover:text-[#217346]"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Return to Portfolio Folders</span>
                      </button>
                      <button
                        type="button"
                        onClick={jumpToTop}
                        className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11.5px] text-[#555] hover:text-[#1a1a1a]"
                      >
                        <span>Back to Cell A1</span>
                        <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
