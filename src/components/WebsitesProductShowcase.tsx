import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  Check,
  Maximize2,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import solenHeroImg from '../assets/images/website_solen_arch_1797789426548.webp';
import varmaHeroImg from '../assets/images/website_atelier_varma_1797789430344.webp';
import bocadoHeroImg from '../assets/images/website_bocado_table_1797789428365.webp';
import monographHeroImg from '../assets/images/website_monograph_04_1797792923668.webp';
import komaHeroImg from '../assets/images/website_koma_objects_1797789429812.webp';
import madridHeroImg from '../assets/images/website_casa_madrid_1797792894027.webp';
import mikaHeroImg from '../assets/images/website_mika_silk_1797792895415.webp';
import haldenHeroImg from '../assets/images/website_halden_living_1797792892629.webp';
import velaHeroImg from '../assets/images/website_vela_press_1797792923191.webp';
import noriHeroImg from '../assets/images/website_nori_bistro_1797792896508.webp';
import kenshoHeroImg from '../assets/images/website_kensho_wear_1797792923521.webp';
import cinderHeroImg from '../assets/images/website_cinder_journal_1797792923900.webp';
import ondaHeroImg from '../assets/images/website_onda_roast_1797792896467.webp';
import soraHeroImg from '../assets/images/website_sora_form_1797792896335.webp';
import {
  WEBSITE_CATEGORIES,
  WEBSITE_PLATES,
  REAL_WEBSITE_PLATES,
  REAL_WEBSITE_CATEGORIES,
  type WebsiteCategory,
  type WebsiteHeroImageKey,
  type WebsitePlateSpec,
} from '../utils/websitesChoreography';

export const WEBSITE_HERO_IMAGES: Record<WebsiteHeroImageKey, string> = {
  solen: solenHeroImg,
  varma: varmaHeroImg,
  bocado: bocadoHeroImg,
  monograph: monographHeroImg,
  koma: komaHeroImg,
  madrid: madridHeroImg,
  mika: mikaHeroImg,
  halden: haldenHeroImg,
  vela: velaHeroImg,
  nori: noriHeroImg,
  kensho: kenshoHeroImg,
  cinder: cinderHeroImg,
  onda: ondaHeroImg,
  sora: soraHeroImg,
  bouwmaxim: '/images/work/bouwmaxim-desktop.webp',
  longhorn: '/images/work/longhorn-desktop.webp',
};

// Phone screenshots, shown when the live preview is switched to mobile.
const WEBSITE_MOBILE_IMAGES: Partial<Record<WebsiteHeroImageKey, string>> = {
  bouwmaxim: '/images/work/bouwmaxim-mobile.webp',
  longhorn: '/images/work/longhorn-mobile.webp',
};

type DevicePreviewMode = 'desktop' | 'mobile';
type SpecimenTab = 'overview' | 'deliverables' | 'outcome';

export const SPRINT_PHASES = [
  {
    number: '01.',
    window: 'Step 1',
    title: 'Questions first',
    description:
      'We start with what your customers ask before they buy, and plan every page around those answers.',
    points: [
      'The questions customers ask, answered on the page',
      'Sitemap and copy plan',
      'Your own photos, sorted and picked',
    ],
  },
  {
    number: '02.',
    window: 'Step 2',
    title: 'Copy and design',
    description:
      'We write the copy and design the pages mobile first, in your style. No templates.',
    points: [
      'Copy in English, Dutch or both',
      'Designed for phones first',
      'WhatsApp, call and booking buttons where they help',
    ],
  },
  {
    number: '03.',
    window: 'Step 3',
    title: 'Build and launch',
    description:
      'We build it fast and ready for Google, put it on your domain and check it on real phones.',
    points: [
      'Fast build, hosted on Vercel',
      'SEO basics done properly',
      'Live on your own domain',
    ],
  },
];

// Options for the "type of business" field in the website form.
const BRIEF_SECTORS: { id: Exclude<WebsiteCategory, 'all'>; label: string }[] = [
  { id: 'architecture', label: 'Construction or renovation' },
  { id: 'hospitality', label: 'Restaurant or bar' },
  { id: 'fashion', label: 'Barber, salon or beauty' },
  { id: 'ecommerce', label: 'Shop or e-commerce' },
  { id: 'editorial', label: 'Something else' },
];

// The forms open the visitor's email app with everything filled in (there is no backend).
const LFJ_EMAIL = 'dylan@lfjmarketing.com';
function openEmailDraft(subject: string, body: string) {
  window.location.href = `mailto:${LFJ_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

interface LiveWebsiteSpecimenProps {
  plate: WebsitePlateSpec;
  deviceMode: DevicePreviewMode;
  activeTab: SpecimenTab;
  onSelectTab: (tab: SpecimenTab) => void;
  compactChrome?: boolean;
}

/**
 * Interactive miniature browser / mobile frame showing the actual finished website
 * product with generated photography (or editorial architecture mockup) and live inner tabs.
 */
const LiveWebsiteSpecimen: React.FC<LiveWebsiteSpecimenProps> = ({
  plate,
  deviceMode,
  activeTab,
  onSelectTab,
  compactChrome = false,
}) => {
  const heroSrc = plate.heroImageKey ? WEBSITE_HERO_IMAGES[plate.heroImageKey] : null;
  const isMobileFrame = deviceMode === 'mobile';
  const mobileSrc = isMobileFrame && plate.heroImageKey ? WEBSITE_MOBILE_IMAGES[plate.heroImageKey] : undefined;

  return (
    <div
      className={`mx-auto transition-[max-width] duration-300 ease-out ${
        isMobileFrame ? 'w-full max-w-[330px]' : 'w-full'
      }`}
    >
      <div
        className={`overflow-hidden border shadow-[0_28px_70px_-20px_rgba(0,0,0,0.45)] transition-all duration-300 ${
          isMobileFrame ? 'rounded-[30px]' : 'rounded-[14px]'
        }`}
        style={{
          backgroundColor: plate.bg,
          borderColor: plate.border,
          color: plate.ink,
        }}
      >
        {/* Browser / Mobile Top Chrome */}
        <div
          className="flex items-center justify-between border-b px-3.5 py-2.5"
          style={{ borderColor: plate.border }}
        >
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span
              className="h-2 w-2 rounded-full opacity-45"
              style={{ backgroundColor: plate.ink }}
            />
            <span
              className="h-2 w-2 rounded-full opacity-30"
              style={{ backgroundColor: plate.ink }}
            />
            <span
              className="h-2 w-2 rounded-full opacity-20"
              style={{ backgroundColor: plate.ink }}
            />
          </div>
          <a
            href={`https://${plate.domain}`}
            target="_blank"
            rel="noreferrer"
            className="font-typewriter truncate px-2 text-[10px] tracking-[0.03em] underline-offset-4 hover:underline"
            style={{ color: plate.mutedInk }}
          >
            https://{plate.domain} ↗
          </a>
          <span
            className="font-typewriter text-[10px] font-bold tabular-nums"
            style={{ color: plate.mutedInk }}
          >
            {plate.year}
          </span>
        </div>

        {/* Simulated Live Website Navbar Inside Preview */}
        <div
          className="flex items-center justify-between gap-4 border-b px-4 py-3 sm:px-6"
          style={{ borderColor: plate.border }}
        >
          <span
            className="font-portfolio-display whitespace-nowrap text-sm font-semibold tracking-[-0.02em]"
            style={{ color: plate.ink }}
          >
            {plate.title}
          </span>

          <div className="flex items-center gap-3 sm:gap-4" role="tablist" aria-label={`${plate.title} preview sections`}>
            {(
              [
                { id: 'overview', label: 'Overview' },
                { id: 'deliverables', label: 'System' },
                { id: 'outcome', label: 'Result' },
              ] as const
            ).map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectTab(tab.id)}
                  className={`font-typewriter cursor-pointer whitespace-nowrap text-[10px] tracking-[0.04em] uppercase transition-opacity ${
                    selected ? 'font-bold underline underline-offset-4 opacity-100' : 'opacity-55 hover:opacity-90'
                  }`}
                  style={{ color: plate.ink }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Simulated Live Website Canvas */}
        <div className={compactChrome ? 'p-4 sm:p-5' : 'p-4 sm:p-6'}>
          {activeTab === 'overview' && (
            <div className="space-y-4">
              {/* Full-Bleed Visual Spread */}
              <div
                className={`relative overflow-hidden rounded-[8px] border ${
                  mobileSrc ? 'aspect-[9/16]' : isMobileFrame ? 'aspect-[4/3]' : 'aspect-[16/9]'
                }`}
                style={{
                  backgroundColor: plate.surfaceBg,
                  borderColor: plate.border,
                }}
              >
                {heroSrc ? (
                  <img
                    src={mobileSrc ?? heroSrc}
                    alt={`${plate.title} — ${plate.tagline}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between p-5">
                    <div className="flex items-center justify-between">
                      <span
                        className="font-typewriter text-[10px] tracking-[0.06em] uppercase"
                        style={{ color: plate.mutedInk }}
                      >
                        {plate.categoryLabel} · {plate.client}
                      </span>
                      <span
                        className="font-typewriter text-[10px] font-bold tabular-nums"
                        style={{ color: plate.mutedInk }}
                      >
                        Plate {plate.index}
                      </span>
                    </div>
                    <div className="grid grid-cols-12 gap-3 py-4">
                      <div
                        className="col-span-7 h-24 rounded-[6px] sm:h-32"
                        style={{ backgroundColor: plate.bg, opacity: 0.7 }}
                      />
                      <div className="col-span-5 flex flex-col justify-between gap-2">
                        <div
                          className="flex-1 rounded-[6px]"
                          style={{ backgroundColor: plate.bg, opacity: 0.55 }}
                        />
                        <div
                          className="h-3 w-3/4 rounded-full"
                          style={{ backgroundColor: plate.accent, opacity: 0.35 }}
                        />
                      </div>
                    </div>
                    <div className="font-portfolio-display text-lg font-medium tracking-[-0.02em] sm:text-2xl">
                      {plate.tagline}
                    </div>
                  </div>
                )}

                {/* Measured Scrim + Live Editorial Caption over Photography */}
                {heroSrc && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-4 text-[#1d1915] sm:p-5">
                    <p className="font-typewriter text-[9.5px] font-bold tracking-[0.06em] text-[#3f352c] uppercase">
                      {plate.client}
                    </p>
                    <p className="font-portfolio-display mt-1 max-w-[34ch] text-base leading-snug font-medium tracking-[-0.02em] sm:text-xl">
                      {plate.tagline}
                    </p>
                  </div>
                )}
              </div>

              {/* Clean Below-Hero Editorial Summary Inside Frame */}
              <div
                className={`grid gap-3 pt-1 ${
                  isMobileFrame ? 'grid-cols-1' : 'grid-cols-12 items-end'
                }`}
              >
                <p
                  className={`font-portfolio-display text-xs leading-relaxed sm:text-[13px] ${
                    isMobileFrame ? '' : 'col-span-8'
                  }`}
                  style={{ color: plate.mutedInk }}
                >
                  {plate.summary}
                </p>
                <div
                  className={`font-typewriter text-[10px] font-bold tabular-nums ${
                    isMobileFrame ? 'pt-2 border-t' : 'col-span-4 text-right'
                  }`}
                  style={{
                    color: plate.ink,
                    borderColor: plate.border,
                  }}
                >
                  {plate.lcp} · {plate.timeline}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'deliverables' && (
            <div className="space-y-4 py-2">
              <div>
                <p
                  className="font-typewriter text-[10px] font-bold tracking-[0.06em] uppercase"
                  style={{ color: plate.mutedInk }}
                >
                  Shipped System & Architecture
                </p>
                <h4 className="font-portfolio-display mt-1.5 text-xl font-medium tracking-[-0.025em]">
                  What shipped for {plate.title}
                </h4>
              </div>
              <ul className="divide-y" style={{ borderColor: plate.border }}>
                {plate.deliverables.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-center justify-between gap-4 py-3 text-xs sm:text-sm"
                    style={{ borderColor: plate.border }}
                  >
                    <span className="font-portfolio-display font-medium">{item}</span>
                    <span
                      className="font-typewriter shrink-0 text-[10px] tabular-nums"
                      style={{ color: plate.mutedInk }}
                    >
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
              <div
                className="font-typewriter flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[10px]"
                style={{ borderColor: plate.border, color: plate.mutedInk }}
              >
                <span>Client: {plate.client}</span>
                <span>Timeline: {plate.timeline}</span>
              </div>
            </div>
          )}

          {activeTab === 'outcome' && (
            <div className="space-y-5 py-3">
              <p
                className="font-typewriter text-[10px] font-bold tracking-[0.06em] uppercase"
                style={{ color: plate.mutedInk }}
              >
                Measured Post-Launch Impact
              </p>
              <p className="font-portfolio-display text-2xl leading-tight font-medium tracking-[-0.03em] sm:text-3xl">
                {plate.metric}
              </p>
              <p
                className="font-portfolio-display max-w-[52ch] text-xs leading-relaxed sm:text-sm"
                style={{ color: plate.mutedInk }}
              >
                {plate.summary}
              </p>
              <div
                className="grid grid-cols-3 gap-3 border-t pt-4"
                style={{ borderColor: plate.border }}
              >
                <div>
                  <div
                    className="font-typewriter text-[9px] uppercase"
                    style={{ color: plate.mutedInk }}
                  >
                    Speed
                  </div>
                  <div className="font-portfolio-display mt-0.5 text-base font-semibold tabular-nums">
                    {plate.lcp}
                  </div>
                </div>
                <div>
                  <div
                    className="font-typewriter text-[9px] uppercase"
                    style={{ color: plate.mutedInk }}
                  >
                    Build
                  </div>
                  <div className="font-portfolio-display mt-0.5 text-base font-semibold tabular-nums">
                    {plate.timeline}
                  </div>
                </div>
                <div>
                  <div
                    className="font-typewriter text-[9px] uppercase"
                    style={{ color: plate.mutedInk }}
                  >
                    Sector
                  </div>
                  <div className="font-portfolio-display mt-0.5 text-base font-semibold">
                    {plate.categoryLabel}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface WebsiteLightboxModalProps {
  plate: WebsitePlateSpec;
  onClose: () => void;
  onStartSimilarBrief: (plate: WebsitePlateSpec) => void;
}

export const WebsiteLightboxModal: React.FC<WebsiteLightboxModalProps> = ({
  plate,
  onClose,
  onStartSimilarBrief,
}) => {
  const [deviceMode, setDeviceMode] = useState<DevicePreviewMode>('desktop');
  const [activeTab, setActiveTab] = useState<SpecimenTab>('overview');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${plate.title} Website Preview`}
      data-testid="website-lightbox"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0d0d0b]/82 p-4 backdrop-blur-md sm:p-6 md:p-10"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-[1060px] flex-col overflow-hidden rounded-2xl border border-white/14 bg-[#efe8dc] text-[#1d1915] shadow-[0_32px_90px_rgba(0,0,0,0.55)]">
        {/* Top Lightbox Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 px-5 py-3.5 sm:px-6">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#564e45]">
              <span className="font-typewriter tabular-nums">{plate.index}</span>
              <span aria-hidden="true">·</span>
              <span>{plate.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{plate.year}</span>
            </div>
            <h3 className="font-portfolio-display truncate text-lg font-medium tracking-[-0.02em] text-[#1d1915]">
              {plate.title}
            </h3>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Desktop / Mobile Segmented Control */}
            <div
              className="flex items-center gap-1 rounded-lg border border-white/12 bg-[#1e1e1b] p-1"
              role="group"
              aria-label="Preview viewport size"
            >
              <button
                type="button"
                onClick={() => setDeviceMode('desktop')}
                className={`font-typewriter inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-md px-2.5 text-[10px] font-bold transition-colors ${
                  deviceMode === 'desktop'
                    ? 'bg-[#1d1915] text-[#f6f1e8]'
                    : 'text-[#564e45] hover:text-[#1d1915]'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setDeviceMode('mobile')}
                className={`font-typewriter inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-md px-2.5 text-[10px] font-bold transition-colors ${
                  deviceMode === 'mobile'
                    ? 'bg-[#1d1915] text-[#f6f1e8]'
                    : 'text-[#564e45] hover:text-[#1d1915]'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mobile</span>
              </button>
            </div>

            <button
              type="button"
              data-testid="website-lightbox-close"
              onClick={onClose}
              aria-label="Close website preview"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/14 bg-[#1e1e1b] text-[#1d1915] transition-colors hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d1915]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Lightbox Content */}
        <div className="overflow-y-auto p-5 sm:p-7">
          <LiveWebsiteSpecimen
            plate={plate}
            deviceMode={deviceMode}
            activeTab={activeTab}
            onSelectTab={setActiveTab}
          />

          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-5 sm:flex-row sm:items-center">
            <div className="space-y-0.5">
              <p className="font-typewriter text-[10px] font-bold tracking-[0.05em] text-[#3a3029] uppercase">
                Measured Result
              </p>
              <p className="font-portfolio-display text-sm font-medium text-[#1d1915]">
                {plate.metric}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onStartSimilarBrief(plate)}
              className="font-typewriter inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-[#1d1915] px-4 py-2 text-xs font-bold tracking-[0.03em] text-[#f6f1e8] transition-colors hover:bg-[#3f352c]"
            >
              <span>Scope a Similar Build</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface WebsitesProductShowcaseProps {
  featuredSectionRef: React.RefObject<HTMLElement | null>;
  lightArchiveSectionRef: React.RefObject<HTMLElement | null>;
  briefSectionRef: React.RefObject<HTMLElement | null>;
  initialBriefDraft: string;
  onInspectPlate: (plate: WebsitePlateSpec) => void;
  onReplayIntro: () => void;
  onClose: () => void;
}

export const WebsitesProductShowcase: React.FC<WebsitesProductShowcaseProps> = ({
  featuredSectionRef,
  lightArchiveSectionRef,
  briefSectionRef,
  initialBriefDraft,
  onInspectPlate,
  onReplayIntro,
  onClose,
}) => {
  const featuredPlates = useMemo(
    () => REAL_WEBSITE_PLATES.filter((plate) => plate.featured),
    []
  );
  const [selectedFeaturedId, setSelectedFeaturedId] = useState<string>(
    featuredPlates[0]?.id ?? 'web-01'
  );
  const [deviceMode, setDeviceMode] = useState<DevicePreviewMode>('desktop');
  const [specimenTab, setSpecimenTab] = useState<SpecimenTab>('overview');
  const [archiveCategory, setArchiveCategory] = useState<WebsiteCategory>('all');

  // Brief form state synced with Act 3 prompt bar
  const [briefSector, setBriefSector] =
    useState<Exclude<WebsiteCategory, 'all'>>('architecture');
  const [briefEmail, setBriefEmail] = useState('');
  const [briefNotes, setBriefNotes] = useState(initialBriefDraft);
  const [briefError, setBriefError] = useState<string | null>(null);
  const [briefSent, setBriefSent] = useState(false);

  // Sync whenever user submits/updates brief from Act 3 or clicks "Scope a Similar Build"
  useEffect(() => {
    if (initialBriefDraft) {
      setBriefNotes(initialBriefDraft);
      setBriefSent(false);
    }
  }, [initialBriefDraft]);

  const activeFeaturedPlate =
    featuredPlates.find((p) => p.id === selectedFeaturedId) ?? featuredPlates[0];

  const filteredArchivePlates = useMemo(
    () =>
      archiveCategory === 'all'
        ? REAL_WEBSITE_PLATES
        : REAL_WEBSITE_PLATES.filter((plate) => plate.category === archiveCategory),
    [archiveCategory]
  );

  const handleSprintFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanEmail = briefEmail.trim();
    const cleanNotes = briefNotes.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setBriefError('Please enter a valid email so we can reply.');
      return;
    }
    if (cleanNotes.length < 10) {
      setBriefError('Share a short line about your website goals (at least 10 characters).');
      return;
    }
    setBriefError(null);
    const sectorLabel = BRIEF_SECTORS.find((c) => c.id === briefSector)?.label ?? briefSector;
    openEmailDraft(
      'Website project',
      `Hi LFJ,\n\n${cleanNotes}\n\nType of business: ${sectorLabel}\nReply to: ${cleanEmail}\n`
    );
    setBriefSent(true);
  };

  return (
    <div data-testid="websites-product-showcase" className="relative z-20">
      {/* ========================================================================= */}
      {/* SECTION 1: FEATURED LIVE PRODUCT WORKBENCH (OBSIDIAN BRIDGE FROM ACT 4)  */}
      {/* ========================================================================= */}
      <section
        ref={featuredSectionRef}
        id="websites-featured-product"
        data-testid="websites-featured-section"
        aria-label="Featured live websites"
        className="border-t border-white/10 bg-[#0e0b09] px-5 py-20 text-[#dfdbd2] sm:px-8 md:py-28"
      >
        <div className="mx-auto max-w-[1280px]">
          {/* Section Editorial Header */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#cac6be] uppercase">
                Real client work · Live now
              </p>
              <h2 className="font-portfolio-display mt-3 text-[clamp(2rem,3.8vw,3.35rem)] leading-[1.05] font-medium tracking-[-0.035em] text-[#dfdbd2] [text-wrap:balance]">
                Built to be used, not just admired in motion.
              </h2>
            </div>
            <p className="font-portfolio-display text-sm leading-relaxed text-[#b0aca5] md:col-span-5 md:text-base">
              The animation above is the showreel. Below are the sites we have
              actually built: switch between desktop and phone, see what is in
              them, and open them live.
            </p>
          </div>

          {/* 2-Column Split: Flagship Selector Rail + Live Interactive Device Frame */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left Rail: 4 Flagship Builds */}
            <div className="flex flex-col justify-between lg:col-span-4">
              <div
                role="listbox"
                aria-label="Select flagship website to inspect"
                className="divide-y divide-white/10 border-y border-white/10"
              >
                {featuredPlates.map((plate) => {
                  const isSelected = plate.id === activeFeaturedPlate.id;
                  return (
                    <button
                      key={plate.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      data-testid={`featured-site-btn-${plate.index}`}
                      onClick={() => {
                        setSelectedFeaturedId(plate.id);
                        setSpecimenTab('overview');
                      }}
                      className={`group flex w-full cursor-pointer flex-col gap-1.5 px-3 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfdbd2] ${
                        isSelected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-portfolio-display text-lg font-medium tracking-[-0.02em] text-[#dfdbd2]">
                          {plate.title}
                        </span>
                        <span className="font-typewriter text-[10px] tabular-nums text-[#b0aca5]">
                          {plate.index}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[#b0aca5]">
                        <span>{plate.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{plate.year}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{plate.lcp}</span>
                      </div>
                      <p
                        className={`font-portfolio-display text-xs transition-colors ${
                          isSelected ? 'text-[#c6c1ba]' : 'text-[#8a8680]'
                        }`}
                      >
                        {plate.metric}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                <span className="font-typewriter text-[10px] tracking-[0.05em] text-[#b0aca5] uppercase">
                  Inspecting {activeFeaturedPlate.domain}
                </span>
                <button
                  type="button"
                  data-testid="open-featured-lightbox"
                  onClick={() => onInspectPlate(activeFeaturedPlate)}
                  className="font-typewriter inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 text-xs font-bold text-[#dfdbd2] underline decoration-white/35 underline-offset-4 transition-opacity hover:opacity-75"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Fullscreen</span>
                </button>
              </div>
            </div>

            {/* Right Interactive Live Specimen Stage */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#292622] p-4 sm:p-6 lg:col-span-8">
              {/* Viewport Controls Above Live Specimen */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-[#b0aca5]">
                  <span className="font-medium text-[#dfdbd2]">
                    {activeFeaturedPlate.title}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeFeaturedPlate.client}</span>
                </div>

                <div
                  className="flex items-center gap-1 rounded-lg border border-white/12 bg-[#211e1b] p-1"
                  role="group"
                  aria-label="Live preview viewport switcher"
                >
                  <button
                    type="button"
                    data-testid="preview-mode-desktop"
                    aria-pressed={deviceMode === 'desktop'}
                    onClick={() => setDeviceMode('desktop')}
                    className={`font-typewriter inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-md px-2.5 text-[10px] font-bold whitespace-nowrap transition-colors ${
                      deviceMode === 'desktop'
                        ? 'bg-[#dfdbd2] text-[#211e1b]'
                        : 'text-[#b0aca5] hover:text-[#dfdbd2]'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    data-testid="preview-mode-mobile"
                    aria-pressed={deviceMode === 'mobile'}
                    onClick={() => setDeviceMode('mobile')}
                    className={`font-typewriter inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-md px-2.5 text-[10px] font-bold whitespace-nowrap transition-colors ${
                      deviceMode === 'mobile'
                        ? 'bg-[#dfdbd2] text-[#211e1b]'
                        : 'text-[#b0aca5] hover:text-[#dfdbd2]'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Mobile</span>
                  </button>
                </div>
              </div>

              <div className="my-auto" data-testid="featured-live-specimen" data-device={deviceMode}>
                <LiveWebsiteSpecimen
                  plate={activeFeaturedPlate}
                  deviceMode={deviceMode}
                  activeTab={specimenTab}
                  onSelectTab={setSpecimenTab}
                  compactChrome
                />
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Proof Strip Beneath Hero Split */}
          <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-white/12 pt-8 md:grid-cols-4">
            <div>
              <dt className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#b0aca5] uppercase">
                Sites Live
              </dt>
              <dd className="font-portfolio-display mt-1 text-2xl font-medium tabular-nums tracking-[-0.03em] text-[#dfdbd2] sm:text-3xl">
                2
              </dd>
              <p className="font-portfolio-display mt-1 text-xs text-[#8f8b84]">
                Bouw Maxim and Longhorn, both on Vercel
              </p>
            </div>
            <div>
              <dt className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#b0aca5] uppercase">
                Google SEO Score
              </dt>
              <dd className="font-portfolio-display mt-1 text-2xl font-medium tabular-nums tracking-[-0.03em] text-[#dfdbd2] sm:text-3xl">
                100 / 100
              </dd>
              <p className="font-portfolio-display mt-1 text-xs text-[#8f8b84]">
                Lighthouse test, both sites
              </p>
            </div>
            <div>
              <dt className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#b0aca5] uppercase">
                Load Time
              </dt>
              <dd className="font-portfolio-display mt-1 text-2xl font-medium tabular-nums tracking-[-0.03em] text-[#dfdbd2] sm:text-3xl">
                1.2–2.3s
              </dd>
              <p className="font-portfolio-display mt-1 text-xs text-[#8f8b84]">
                Largest paint, desktop test
              </p>
            </div>
            <div>
              <dt className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#b0aca5] uppercase">
                Real Photos
              </dt>
              <dd className="font-portfolio-display mt-1 text-2xl font-medium tabular-nums tracking-[-0.03em] text-[#dfdbd2] sm:text-3xl">
                638
              </dd>
              <p className="font-portfolio-display mt-1 text-xs text-[#8f8b84]">
                On Bouw Maxim, all taken on site
              </p>
            </div>
          </dl>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: COMPLETE SHIPPED ARCHIVE (WARM UNCOATED PAPER #15120f)         */}
      {/* ========================================================================= */}
      <section
        ref={lightArchiveSectionRef}
        id="websites-archive"
        data-testid="websites-archive-section"
        aria-label="Shipped websites archive"
        className="border-t border-[#f6f1e8]/12 bg-[#15120f] px-5 py-20 text-[#f6f1e8] sm:px-8 md:py-28"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
                Complete Archive · {filteredArchivePlates.length} of {REAL_WEBSITE_PLATES.length} Websites
              </p>
              <h2 className="font-portfolio-display mt-2.5 text-[clamp(1.85rem,3.4vw,3rem)] leading-[1.06] font-medium tracking-[-0.035em] text-[#f6f1e8] [text-wrap:balance]">
                Every site we've built, live right now.
              </h2>
            </div>

            {/* Interactive Sector Filter Bar */}
            <div
              role="group"
              aria-label="Filter website archive by sector"
              className="flex max-w-full shrink-0 flex-wrap items-center gap-1 rounded-xl border border-[#f6f1e8]/12 bg-[#2c2620] p-1 lg:flex-nowrap"
            >
              {REAL_WEBSITE_CATEGORIES.map((cat) => {
                const isSelected = archiveCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    data-testid={`archive-filter-${cat.id}`}
                    aria-pressed={isSelected}
                    onClick={() => setArchiveCategory(cat.id)}
                    className={`font-typewriter min-h-[34px] shrink-0 cursor-pointer rounded-lg px-2.5 text-[11px] whitespace-nowrap transition-colors ${
                      isSelected
                        ? 'bg-[#f6f1e8] font-bold text-[#1d1915]'
                        : 'text-[#b3aa9c] hover:text-[#f6f1e8]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Asymmetric Editorial Grid (Flagship 6-col photo spreads + 4-col architectural plates) */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
            {filteredArchivePlates.map((plate) => {
              const heroSrc = plate.heroImageKey
                ? WEBSITE_HERO_IMAGES[plate.heroImageKey]
                : null;
              const colSpanClass = heroSrc ? 'md:col-span-6' : 'md:col-span-4';

              return (
                <article
                  key={plate.id}
                  data-testid={`archive-card-${plate.index}`}
                  className={`${colSpanClass} group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#f6f1e8]/14 bg-[#1d1915] transition-transform duration-200 hover:-translate-y-1`}
                >
                  <button
                    type="button"
                    onClick={() => onInspectPlate(plate)}
                    aria-label={`Inspect ${plate.title} website preview`}
                    className="flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6f1e8]"
                  >
                    {/* Visual Browser Frame */}
                    <div
                      className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#f6f1e8]/10"
                      style={{ backgroundColor: plate.bg }}
                    >
                      {heroSrc ? (
                        <>
                          <img
                            src={heroSrc}
                            alt={`${plate.title} shipped website preview`}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                          <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/50 to-transparent px-4 py-3 text-[#1d1915]">
                            <span className="font-typewriter text-[10px] tracking-[0.04em]">
                              {plate.domain}
                            </span>
                            <span className="font-typewriter text-[10px] font-bold tabular-nums">
                              {plate.index}
                            </span>
                          </div>
                        </>
                      ) : (
                        <div
                          className="flex h-full w-full flex-col justify-between p-4"
                          style={{ color: plate.ink }}
                        >
                          <div className="flex items-center justify-between text-[10px]">
                            <span
                              className="font-typewriter truncate"
                              style={{ color: plate.mutedInk }}
                            >
                              {plate.domain}
                            </span>
                            <span
                              className="font-typewriter font-bold tabular-nums"
                              style={{ color: plate.mutedInk }}
                            >
                              {plate.index}
                            </span>
                          </div>

                          <div
                            className="my-3 flex flex-1 flex-col justify-between rounded-lg p-3.5"
                            style={{ backgroundColor: plate.surfaceBg }}
                          >
                            <span
                              className="font-typewriter text-[9px] tracking-[0.06em] uppercase"
                              style={{ color: plate.mutedInk }}
                            >
                              {plate.categoryLabel} · {plate.lcp}
                            </span>
                            <p className="font-portfolio-display text-base leading-snug font-medium tracking-[-0.02em]">
                              {plate.tagline}
                            </p>
                          </div>

                          <div
                            className="font-typewriter flex items-center justify-between text-[9.5px]"
                            style={{ color: plate.mutedInk }}
                          >
                            <span>{plate.client}</span>
                            <span>{plate.timeline}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Clean Unboxed Card Metadata & Outcome */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-portfolio-display text-xl font-medium tracking-[-0.02em] text-[#f6f1e8]">
                            {plate.title}
                          </h3>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-[#b3aa9c] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f6f1e8]"
                            aria-hidden="true"
                          />
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#a89f90]">
                          <span>{plate.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{plate.year}</span>
                          <span aria-hidden="true">·</span>
                          <span>{plate.timeline}</span>
                        </div>

                        <p className="font-portfolio-display mt-3 text-sm leading-relaxed text-[#b3aa9c]">
                          {plate.tagline}
                        </p>
                      </div>

                      <div className="mt-4 border-t border-[#f6f1e8]/10 pt-3">
                        <span className="font-typewriter text-[10.5px] font-bold text-[#f6f1e8]">
                          {plate.metric}
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>

          {/* ======================================================================= */}
          {/* SECTION 3: 4-WEEK SPRINT DELIVERABLES (WHITESPACE + HAIRLINE DIVIDERS)  */}
          {/* ======================================================================= */}
          <div className="mt-24 border-t border-[#f6f1e8]/14 pt-16">
            <div className="max-w-[680px]">
              <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
                How we work
              </p>
              <h2 className="font-portfolio-display mt-2.5 text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#f6f1e8] [text-wrap:balance]">
                From first call to a live site.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
              {SPRINT_PHASES.map((phase) => (
                <div
                  key={phase.number}
                  className="border-t border-[#f6f1e8]/20 pt-5"
                >
                  <div className="font-typewriter flex items-center gap-2 text-[11px] font-bold text-[#b3aa9c]">
                    <span className="text-[#f6f1e8]">{phase.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{phase.window}</span>
                  </div>
                  <h3 className="font-portfolio-display mt-3 text-xl font-medium tracking-[-0.02em] text-[#f6f1e8]">
                    {phase.title}
                  </h3>
                  <p className="font-portfolio-display mt-2.5 text-sm leading-relaxed text-[#b3aa9c]">
                    {phase.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-[#b3aa9c]">
                    {phase.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-[#f6f1e8]/45">
                          —
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* ======================================================================= */}
          {/* SECTION 4: DIRECT PROJECT BRIEF HANDOFF (SYNCED WITH ACT 3 PROMPT)      */}
          {/* ======================================================================= */}
          <section
            ref={briefSectionRef}
            id="websites-start-brief"
            data-testid="websites-sprint-brief-section"
            className="mt-24 grid grid-cols-1 gap-10 border-t border-[#f6f1e8]/14 pt-16 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
                Start a website
              </p>
              <h2 className="font-portfolio-display mt-2.5 text-[clamp(1.8rem,3.2vw,2.8rem)] leading-[1.07] font-medium tracking-[-0.03em] text-[#f6f1e8] [text-wrap:balance]">
                Ready to build a site people actually stay on?
              </h2>
              <p className="font-portfolio-display mt-3 text-sm leading-relaxed text-[#b3aa9c]">
                Tell us in a few lines what you need. It opens your email app,
                addressed to us, and we come back with a plan and a price.
              </p>
            </div>

            <div className="lg:col-span-7">
              {briefSent ? (
                <div
                  data-testid="websites-sprint-brief-confirmed"
                  className="rounded-2xl border border-[#211e1b]/14 bg-[#0e0b09] p-7 text-[#dfdbd2]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#dfdbd2] text-[#211e1b]">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#cac6be] uppercase">
                        Almost done
                      </p>
                      <h3 className="font-portfolio-display text-xl font-medium">
                        Hit send in your email app.
                      </h3>
                    </div>
                  </div>
                  <p className="font-portfolio-display mt-4 text-sm leading-relaxed text-[#beb9b2]">
                    “{briefNotes}”
                  </p>
                  <button
                    type="button"
                    onClick={() => setBriefSent(false)}
                    className="font-typewriter mt-5 cursor-pointer text-xs font-bold text-[#cac6be] underline underline-offset-4 hover:text-[#dfdbd2]"
                  >
                    Edit and send again
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSprintFormSubmit}
                  className="space-y-4 rounded-2xl border border-[#f6f1e8]/14 bg-[#1d1915] p-6 sm:p-8"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="sprint-brief-email"
                        className="font-typewriter block text-[10px] font-bold tracking-[0.05em] text-[#b3aa9c] uppercase"
                      >
                        Email
                      </label>
                      <input
                        id="sprint-brief-email"
                        data-testid="sprint-brief-email"
                        type="email"
                        value={briefEmail}
                        onChange={(e) => setBriefEmail(e.target.value)}
                        placeholder="you@yourbusiness.nl"
                        className="font-portfolio-display mt-1.5 w-full rounded-xl border border-[#f6f1e8]/16 bg-[#26211c] px-3.5 py-2.5 text-sm text-[#f6f1e8] outline-none focus:border-[#f6f1e8]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="sprint-brief-sector"
                        className="font-typewriter block text-[10px] font-bold tracking-[0.05em] text-[#b3aa9c] uppercase"
                      >
                        Type of business
                      </label>
                      <select
                        id="sprint-brief-sector"
                        value={briefSector}
                        onChange={(e) =>
                          setBriefSector(
                            e.target.value as Exclude<WebsiteCategory, 'all'>
                          )
                        }
                        className="font-portfolio-display mt-1.5 w-full rounded-xl border border-[#f6f1e8]/16 bg-[#26211c] px-3.5 py-2.5 text-sm text-[#f6f1e8] outline-none focus:border-[#f6f1e8]"
                      >
                        {BRIEF_SECTORS.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="sprint-brief-notes"
                      className="font-typewriter block text-[10px] font-bold tracking-[0.05em] text-[#b3aa9c] uppercase"
                    >
                      What do you need?
                    </label>
                    <textarea
                      id="sprint-brief-notes"
                      data-testid="sprint-brief-notes"
                      rows={3}
                      value={briefNotes}
                      onChange={(e) => setBriefNotes(e.target.value)}
                      placeholder="What does your business do, and what should the new site help with?"
                      className="font-portfolio-display mt-1.5 w-full rounded-xl border border-[#f6f1e8]/16 bg-[#26211c] px-3.5 py-2.5 text-sm text-[#f6f1e8] outline-none focus:border-[#f6f1e8]"
                    />
                  </div>

                  {briefError && (
                    <p
                      role="alert"
                      className="font-portfolio-display text-xs font-medium text-[#8c2d19]"
                    >
                      {briefError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="font-typewriter text-[10px] text-[#a89f90]">
                      Opens your email app · or WhatsApp +31 6 3833 6326
                    </span>
                    <button
                      type="submit"
                      data-testid="sprint-brief-submit"
                      className="font-typewriter inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-[#ff7a1a] px-5 py-2.5 text-xs font-bold tracking-[0.03em] text-[#1f1b16] transition-colors hover:bg-[#e8620b]"
                    >
                      <span>Send to LFJ</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </section>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* QUIET EDITORIAL RETURN FOOTER                                             */}
      {/* ========================================================================= */}
      <footer className="border-t border-white/10 bg-[#0e0b09] text-[#dfdbd2]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-5 py-8 sm:flex-row sm:items-center sm:px-8">
          <button
            type="button"
            data-testid="websites-footer-return"
            onClick={onClose}
            className="font-typewriter inline-flex min-h-[42px] cursor-pointer items-center gap-2 text-xs font-bold tracking-[0.03em] text-[#dfdbd2] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfdbd2]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to folders</span>
          </button>

          <button
            type="button"
            onClick={onReplayIntro}
            className="font-typewriter inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 text-xs font-bold text-[#cac6be] transition-colors hover:text-[#dfdbd2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfdbd2]"
          >
            <span>Replay the animation</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </footer>
    </div>
  );
};
