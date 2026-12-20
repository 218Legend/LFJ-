import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { OriginRectSnapshot } from './SocialMediaPageView';
import { AdsCreativeWorkbench } from './AdsCreativeWorkbench';
import {
  ADS_CAMPAIGNS,
  ADS_CHANNELS,
  ADS_CHANNEL_FOCUS_OPTIONS,
  ADS_FAQ_ITEMS,
  ADS_SPEND_TIERS,
  ADS_SYSTEM_STAGES,
  computePortfolioRoasSummary,
  filterAdsCampaigns,
  validateAdsSprintBrief,
  type AdsCampaignCase,
  type AdsChannelId,
  type AdsImageKey,
  type AdsSystemStage,
} from '../utils/adsCampaignData';

// Bespoke editorial campaign photography
import heroStudioSetImg from '../assets/images/ads_hero_studio_set_1797797916292.jpg';
import apothecaryImg from '../assets/images/ads_campaign_apothecary_1797797916941.jpg';
import footwearImg from '../assets/images/ads_campaign_footwear_drop_1797797915443.jpg';
import eyewearImg from '../assets/images/ads_campaign_eyewear_still_1797797918605.jpg';
import solenImg from '../assets/images/website_solen_arch_1797789426548.jpg';
import varmaImg from '../assets/images/website_atelier_varma_1797789430344.jpg';
import komaImg from '../assets/images/website_koma_objects_1797789429812.jpg';
import ondaImg from '../assets/images/website_onda_roast_1797792896467.jpg';

const ADS_CAMPAIGN_IMAGES: Record<AdsImageKey, string> = {
  apothecary: apothecaryImg,
  footwear: footwearImg,
  eyewear: eyewearImg,
  solen: solenImg,
  varma: varmaImg,
  koma: komaImg,
  onda: ondaImg,
};

interface AdsPageViewProps {
  originRect: OriginRectSnapshot | null;
  reducedMotion: boolean;
  onClose: () => void;
}

function getMacWindowTone(surface: AdsSystemStage['surface']): {
  window: string;
  titlebar: string;
  muted: string;
  divider: string;
} {
  switch (surface) {
    case 'slate':
      return {
        window:
          'border-white/10 bg-[#26211c]/90 text-[#f6f1e8] ring-1 ring-white/5 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.6)]',
        titlebar: 'border-white/12 bg-[#606a7c]/40',
        muted: 'text-[#b3aa9c]',
        divider: 'border-white/14',
      };
    case 'blush':
      return {
        window:
          'border-white/10 bg-[#2a2220]/90 text-[#f6f1e8] ring-1 ring-white/5 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.6)]',
        titlebar: 'border-white/10 bg-white/[0.04]',
        muted: 'text-[#b3aa9c]',
        divider: 'border-white/10',
      };
    case 'mist':
      return {
        window:
          'border-white/10 bg-[#1f2524]/90 text-[#f6f1e8] ring-1 ring-white/5 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.6)]',
        titlebar: 'border-white/10 bg-white/[0.04]',
        muted: 'text-[#b3aa9c]',
        divider: 'border-white/10',
      };
    default:
      return {
        window:
          'border-white/10 bg-[#24241c]/90 text-[#f6f1e8] ring-1 ring-white/5 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.6)]',
        titlebar: 'border-white/10 bg-white/[0.04]',
        muted: 'text-[#b3aa9c]',
        divider: 'border-white/10',
      };
  }
}

export const AdsPageView: React.FC<AdsPageViewProps> = ({
  originRect,
  reducedMotion,
  onClose,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const featuredCampaigns = useMemo(
    () => ADS_CAMPAIGNS.filter((c) => c.featured),
    []
  );
  const summaryStats = useMemo(
    () => computePortfolioRoasSummary(ADS_CAMPAIGNS),
    []
  );

  const [activeWorkbenchId, setActiveWorkbenchId] = useState<string>(
    featuredCampaigns[0]?.id ?? 'ads-botanica'
  );
  const [selectedChannel, setSelectedChannel] = useState<AdsChannelId>('all');
  const [expandedArchiveId, setExpandedArchiveId] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(ADS_FAQ_ITEMS[0].id);

  // Brief form state
  const [brand, setBrand] = useState('');
  const [email, setEmail] = useState('');
  const [channelFocus, setChannelFocus] = useState(ADS_CHANNEL_FOCUS_OPTIONS[0]);
  const [monthlySpend, setMonthlySpend] = useState(ADS_SPEND_TIERS[1]);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedBrief, setConfirmedBrief] = useState<{
    referenceId: string;
    brand: string;
    email: string;
    channelFocus: string;
    monthlySpend: string;
  } | null>(null);

  const filteredCampaigns = useMemo(
    () => filterAdsCampaigns(ADS_CAMPAIGNS, selectedChannel),
    [selectedChannel]
  );

  // Lock background page scroll & wire Escape to close smoothly
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const scrollToAnchor = useCallback(
    (elementId: string) => {
      const scroller = scrollContainerRef.current;
      const target = document.getElementById(elementId);
      if (!scroller || !target) return;
      const top =
        target.getBoundingClientRect().top -
        scroller.getBoundingClientRect().top +
        scroller.scrollTop -
        56;
      scroller.scrollTo({
        top: Math.max(0, top),
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    },
    [reducedMotion]
  );

  const scrollToTop = useCallback(() => {
    scrollContainerRef.current?.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [reducedMotion]);

  const handleScopeSimilar = useCallback(
    (campaign: AdsCampaignCase) => {
      setNotes(
        `Interested in a 14-day ad creative sprint similar to ${campaign.client} (${campaign.platformSpec}).`
      );
      setConfirmedBrief(null);
      setFormError(null);
      scrollToAnchor('ads-brief');
    },
    [scrollToAnchor]
  );

  const handleBriefSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateAdsSprintBrief({
      brand,
      email,
      channel: channelFocus,
      monthlySpend,
      notes,
    });
    if (!result.valid || !result.referenceId) {
      setFormError(result.error);
      return;
    }

    setFormError(null);
    setConfirmedBrief({
      referenceId: result.referenceId,
      brand: brand.trim(),
      email: email.trim(),
      channelFocus,
      monthlySpend,
    });
    setBrand('');
    setEmail('');
    setNotes('');
  };

  // GPU-composited FLIP morph matching SocialMediaPageView & WebsitesPageView
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
  const initialMorph =
    originRect && !reducedMotion
      ? {
          x: originRect.left + originRect.width / 2 - vw / 2,
          y: originRect.top + originRect.height / 2 - vh / 2,
          scaleX: Math.max(0.15, originRect.width / Math.max(1, vw)),
          scaleY: Math.max(0.15, originRect.height / Math.max(1, vh)),
          borderRadius: 24,
          opacity: 0.9,
        }
      : {
          x: 0,
          y: 0,
          scaleX: 1,
          scaleY: 1,
          borderRadius: 0,
          opacity: 0,
        };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Paid Ads & Performance Creative"
      data-testid="ads-page-view"
      initial={initialMorph}
      animate={{
        x: 0,
        y: 0,
        scaleX: 1,
        scaleY: 1,
        borderRadius: 0,
        opacity: 1,
      }}
      exit={initialMorph}
      transition={
        reducedMotion
          ? { duration: 0.15 }
          : { duration: 0.48, ease: [0.22, 1, 0.36, 1] }
      }
      className="fixed inset-0 z-50 overflow-hidden bg-[#15120f] text-[#f6f1e8] shadow-[0_32px_90px_rgba(18,18,16,0.28)]"
    >
      <div
        ref={scrollContainerRef}
        data-testid="ads-scroll-container"
        className="h-full w-full overflow-x-clip overflow-y-auto bg-[#15120f]"
      >
        {/* Clean 3-Zone Sticky Top Navigation Bar (56px, single-line controls) */}
        <header className="sticky top-0 z-40 h-[56px] border-b border-[#f6f1e8]/10 bg-[#15120f]/90 backdrop-blur-md">
          <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-8 px-5 md:px-8">
            {/* Zone 1: Back to Folders */}
            <button
              type="button"
              data-testid="ads-back-btn"
              onClick={onClose}
              className="font-typewriter inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap text-xs font-bold tracking-[0.03em] text-[#f6f1e8] transition-opacity hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f6f1e8]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Folders</span>
            </button>

            {/* Zone 2: 4 Clean Single-Line Section Links */}
            <nav
              aria-label="Ads page sections"
              className="hidden items-center gap-6 md:flex"
            >
              <button
                type="button"
                onClick={() => scrollToAnchor('ads-workbench')}
                className="font-typewriter shrink-0 cursor-pointer whitespace-nowrap py-1 text-[11px] font-bold tracking-[0.03em] text-[#b3aa9c] transition-colors hover:text-[#f6f1e8] hover:underline hover:underline-offset-4"
              >
                Workbench
              </button>
              <button
                type="button"
                onClick={() => scrollToAnchor('ads-archive')}
                className="font-typewriter shrink-0 cursor-pointer whitespace-nowrap py-1 text-[11px] font-bold tracking-[0.03em] text-[#b3aa9c] transition-colors hover:text-[#f6f1e8] hover:underline hover:underline-offset-4"
              >
                Campaigns
              </button>
              <button
                type="button"
                onClick={() => scrollToAnchor('ads-system')}
                className="font-typewriter shrink-0 cursor-pointer whitespace-nowrap py-1 text-[11px] font-bold tracking-[0.03em] text-[#b3aa9c] transition-colors hover:text-[#f6f1e8] hover:underline hover:underline-offset-4"
              >
                14-Day System
              </button>
              <button
                type="button"
                onClick={() => scrollToAnchor('ads-faq')}
                className="font-typewriter shrink-0 cursor-pointer whitespace-nowrap py-1 text-[11px] font-bold tracking-[0.03em] text-[#b3aa9c] transition-colors hover:text-[#f6f1e8] hover:underline hover:underline-offset-4"
              >
                Questions
              </button>
            </nav>

            {/* Zone 3: Single Primary Action */}
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => scrollToAnchor('ads-brief')}
                className="font-typewriter inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#ff7a1a] px-3.5 py-2 text-[11px] font-bold tracking-[0.03em] text-[#1f1b16] transition-colors hover:bg-[#e8620b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6f1e8]"
              >
                <span>Start Ad Sprint</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </header>

        {/* ===================================================================== */}
        {/* SECTION 1: EDITORIAL HERO SPLIT + 4-COLUMN QUANTIFIED PROOF STRIP     */}
        {/* ===================================================================== */}
        <section
          aria-label="Paid Ads Hero"
          className="mx-auto max-w-[1240px] px-5 pb-16 pt-12 sm:px-8 md:pb-24 md:pt-16"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            {/* Left Editorial Proposition */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
                  File 03 · Paid Ads &amp; Performance Creative
                </p>
                <h1 className="font-editorial-serif mt-4 text-[clamp(2.8rem,5.4vw,5rem)] leading-[0.95] font-normal tracking-[-0.025em] text-[#f6f1e8] [text-wrap:balance]">
                  Paid ads built like editorial film —{' '}
                  <span className="italic">measured by revenue.</span>
                </h1>
                <p className="font-portfolio-display mt-6 max-w-[52ch] text-[15px] leading-relaxed text-[#b3aa9c] md:text-base">
                  Most performance ads look like templates people scroll past in
                  half a second. We script, shoot, and cut high-craft Meta,
                  TikTok, and Shopping creative engineered to hold attention for
                  three seconds and convert cold traffic at scale.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToAnchor('ads-brief')}
                  className="font-typewriter inline-flex min-h-[46px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#ff7a1a] px-6 py-3 text-xs font-bold tracking-[0.04em] text-[#1f1b16] transition-colors hover:bg-[#e8620b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6f1e8]"
                >
                  <span>Book a 15-Minute Creative Audit</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToAnchor('ads-workbench')}
                  className="font-typewriter inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap px-1 py-2 text-xs font-bold tracking-[0.03em] text-[#b3aa9c] underline-offset-4 transition-colors hover:text-[#f6f1e8] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6f1e8]"
                >
                  <span>Inspect live ads</span>
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Dominant Production Still */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[290px] overflow-hidden rounded-2xl border border-[#f6f1e8]/14 bg-[#efe8dc] sm:min-h-[380px]">
                <img
                  src={heroStudioSetImg}
                  alt="Sunlit limestone studio commercial set with cinema camera capturing minimalist ceramic and linen product still"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#f6f1e8]/94 via-[#f6f1e8]/68 via-55% to-transparent px-5 pb-5 pt-16 text-[#26211c] sm:px-6 sm:pb-6">
                  <div className="font-typewriter flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[10px] font-bold tracking-[0.06em] text-[#e6dacd] uppercase">
                    <span>In-House Studio Production</span>
                    <span className="whitespace-nowrap">9:16 · 4:5 · 16:9 Formats</span>
                  </div>
                  <p className="font-portfolio-display mt-2 max-w-[44ch] text-sm leading-snug text-[#26211c]">
                    One daylight shoot yields 15–20 testable paid creative
                    variants ready to launch in 14 days.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Proof Strip Beneath Hero Split */}
          <dl className="mt-14 grid grid-cols-2 gap-6 border-y border-[#f6f1e8]/12 py-8 md:grid-cols-4">
            <div>
              <dt className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
                Monthly Spend Active
              </dt>
              <dd className="font-portfolio-display mt-1.5 text-3xl font-medium tabular-nums tracking-[-0.03em] text-[#f6f1e8] sm:text-4xl">
                ${summaryStats.totalMonthlySpendK}K+
              </dd>
              <p className="font-portfolio-display mt-1 text-xs text-[#a89f90]">
                Across {summaryStats.campaignCount} active brand accounts
              </p>
            </div>

            <div>
              <dt className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
                Median Blended ROAS
              </dt>
              <dd className="font-portfolio-display mt-1.5 text-3xl font-medium tabular-nums tracking-[-0.03em] text-[#f6f1e8] sm:text-4xl">
                {summaryStats.medianRoas}
              </dd>
              <p className="font-portfolio-display mt-1 text-xs text-[#a89f90]">
                Verified over 60–90 day attribution windows
              </p>
            </div>

            <div>
              <dt className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
                Avg. 3-Second Hold
              </dt>
              <dd className="font-portfolio-display mt-1.5 text-3xl font-medium tabular-nums tracking-[-0.03em] text-[#f6f1e8] sm:text-4xl">
                43%
              </dd>
              <p className="font-portfolio-display mt-1 text-xs text-[#a89f90]">
                Cold-audience Meta Reels &amp; TikTok Spark
              </p>
            </div>

            <div>
              <dt className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
                Sprint Turnaround
              </dt>
              <dd className="font-portfolio-display mt-1.5 text-3xl font-medium tabular-nums tracking-[-0.03em] text-[#f6f1e8] sm:text-4xl">
                14 Days
              </dd>
              <p className="font-portfolio-display mt-1 text-xs text-[#a89f90]">
                Kickoff brief to 15–20 live testable cuts
              </p>
            </div>
          </dl>
        </section>

        {/* ===================================================================== */}
        {/* SECTION 2: DEEP OBSIDIAN LIVE AD CREATIVE WORKBENCH                   */}
        {/* ===================================================================== */}
        <AdsCreativeWorkbench
          featuredCampaigns={featuredCampaigns}
          activeCampaignId={activeWorkbenchId}
          onSelectCampaign={setActiveWorkbenchId}
          images={ADS_CAMPAIGN_IMAGES}
          onScopeSimilar={handleScopeSimilar}
        />

        {/* ===================================================================== */}
        {/* SECTION 3: COMPLETE CAMPAIGN ARCHIVE WITH CHANNEL FILTERS             */}
        {/* ===================================================================== */}
        <section
          id="ads-archive"
          data-testid="ads-archive-section"
          aria-label="Paid ads campaign archive"
          className="mx-auto max-w-[1240px] scroll-mt-[56px] px-5 py-20 sm:px-8 md:py-28"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
                Campaign Archive · {filteredCampaigns.length} of{' '}
                {ADS_CAMPAIGNS.length} Accounts
              </p>
              <h2 className="font-portfolio-display mt-2.5 text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.06] font-medium tracking-[-0.035em] text-[#f6f1e8] [text-wrap:balance]">
                Measured returns across luxury goods, design &amp; hospitality.
              </h2>
            </div>

            {/* Interactive Channel Segmented Control */}
            <div
              role="group"
              aria-label="Filter ad campaigns by channel"
              className="flex max-w-full shrink-0 flex-wrap items-center gap-1 rounded-xl border border-[#f6f1e8]/12 bg-[#2c2620] p-1 lg:flex-nowrap"
            >
              {ADS_CHANNELS.map((ch) => {
                const isSelected = selectedChannel === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    data-testid={`ads-filter-${ch.id}`}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedChannel(ch.id)}
                    className={`font-typewriter min-h-[34px] shrink-0 cursor-pointer rounded-lg px-2.5 text-[11px] whitespace-nowrap transition-colors ${
                      isSelected
                        ? 'bg-[#f6f1e8] font-bold text-[#1d1915]'
                        : 'text-[#b3aa9c] hover:text-[#f6f1e8]'
                    }`}
                  >
                    {ch.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Asymmetric 12-Column Editorial Campaign Grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
            {filteredCampaigns.map((item, idx) => {
              const isWide =
                selectedChannel === 'all' ? idx < 2 || idx === 5 : idx % 2 === 0;
              const isExpanded = expandedArchiveId === item.id;
              const imgSrc = ADS_CAMPAIGN_IMAGES[item.imageKey];

              return (
                <article
                  key={item.id}
                  data-testid={`ads-archive-card-${item.index}`}
                  className={`${
                    isWide ? 'md:col-span-6' : 'md:col-span-4'
                  } group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#f6f1e8]/14 bg-[#1d1915] transition-transform duration-200 hover:-translate-y-0.5`}
                >
                  <div>
                    {/* Full-Bleed Campaign Still */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#f6f1e8]/10 bg-[#2c2620]">
                      <img
                        src={imgSrc}
                        alt={`${item.client} paid campaign visual`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>

                    {/* Clean Unboxed Card Header, Metrics & Complete Copy */}
                    <div className="p-5 sm:p-6">
                      <div className="font-typewriter flex flex-wrap items-center gap-2 text-[10.5px] text-[#a89f90]">
                        <span className="font-bold text-[#f6f1e8] tabular-nums">
                          {item.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.channelLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.spendDisplay}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.window}</span>
                      </div>

                      <div className="mt-2.5 flex items-baseline justify-between gap-3">
                        <h3 className="font-portfolio-display text-xl font-medium tracking-[-0.02em] text-[#f6f1e8]">
                          {item.client}
                        </h3>
                        <span className="font-portfolio-display shrink-0 text-base font-semibold tabular-nums text-[#f6f1e8]">
                          {item.headlineMetric}
                        </span>
                      </div>

                      <p className="font-typewriter mt-1 text-[11px] text-[#b3aa9c]">
                        {item.secondaryMetric} · {item.platformSpec}
                      </p>

                      <p className="font-portfolio-display mt-3 text-sm leading-relaxed text-[#b3aa9c]">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  {/* Inline Expandable Teardown Control (Zero Popup Modals!) */}
                  <div className="border-t border-[#f6f1e8]/10">
                    <div className="flex items-center justify-between gap-3 px-5 py-3.5 sm:px-6">
                      <button
                        type="button"
                        data-testid={`ads-teardown-toggle-${item.index}`}
                        aria-expanded={isExpanded}
                        aria-controls={`teardown-${item.id}`}
                        onClick={() =>
                          setExpandedArchiveId(isExpanded ? null : item.id)
                        }
                        className="font-typewriter inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 text-[11px] font-bold text-[#f6f1e8] transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6f1e8]"
                      >
                        {isExpanded ? (
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {isExpanded ? 'Hide breakdown' : 'Hook & before/after'}
                        </span>
                      </button>

                      {item.featured && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveWorkbenchId(item.id);
                            scrollToAnchor('ads-workbench');
                          }}
                          className="font-typewriter inline-flex min-h-[34px] cursor-pointer items-center gap-1 text-[10.5px] font-bold text-[#b3aa9c] transition-colors hover:text-[#f6f1e8]"
                        >
                          <span>Workbench</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                      )}
                    </div>

                    {isExpanded && (
                      <div
                        id={`teardown-${item.id}`}
                        data-testid={`ads-teardown-panel-${item.index}`}
                        className="space-y-4 border-t border-[#f6f1e8]/10 bg-[#e4e3dc] px-5 py-4 sm:px-6"
                      >
                        <div>
                          <p className="font-typewriter text-[10px] font-bold tracking-[0.05em] text-[#b3aa9c] uppercase">
                            Winning Opening Hook
                          </p>
                          <p className="font-portfolio-display mt-1 text-xs leading-relaxed text-[#f6f1e8] sm:text-[13px]">
                            {item.hookOpener}
                          </p>
                        </div>

                        <div className="divide-y divide-[#f6f1e8]/10 border-t border-[#f6f1e8]/10">
                          {item.beforeAfter.slice(0, 3).map((row) => (
                            <div
                              key={row.metric}
                              className="flex items-center justify-between gap-3 py-2 text-xs"
                            >
                              <span className="font-portfolio-display text-[#b3aa9c]">
                                {row.metric}
                              </span>
                              <span className="font-typewriter font-bold tabular-nums text-[#f6f1e8]">
                                {row.before} → {row.after} ({row.delta})
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ===================================================================== */}
        {/* SECTION 4: 14-DAY SYSTEM (TRANSLUCENT SOFT-TINTED MACOS WINDOWS)      */}
        {/* ===================================================================== */}
        <section
          id="ads-system"
          aria-label="The 14-day paid creative system"
          className="mx-auto max-w-[1240px] scroll-mt-[56px] border-t border-[#f6f1e8]/12 px-5 py-20 sm:px-8 md:py-24"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
                The Mechanism · 14-Day Ad Creative Sprint
              </p>
              <h2 className="font-portfolio-display mt-3 text-[clamp(1.85rem,3.2vw,2.85rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#f6f1e8] [text-wrap:balance]">
                One studio team from hook strategy to winning ad scale.
              </h2>
            </div>
            <p className="font-portfolio-display text-sm leading-relaxed text-[#b3aa9c] md:col-span-5 md:text-base">
              No bloated agency retainers or endless deck cycles. Every sprint
              delivers a complete modular batch of high-craft ads ready for live
              account testing in two weeks.
            </p>
          </div>

          {/* Translucent Soft-Tinted macOS Frosted Windows (matching VslPageSection) */}
          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-3 -inset-y-4 overflow-hidden rounded-3xl sm:-inset-x-6 sm:-inset-y-6"
            >
              <div
                className="absolute inset-0 opacity-[0.24]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(18,18,16,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(18,18,16,0.08) 1px, transparent 1px)',
                  backgroundSize: '42px 42px',
                }}
              />
              <div
                className="absolute -left-12 -top-10 h-72 w-72 rounded-full blur-3xl"
                style={{ backgroundColor: 'rgba(198, 202, 160, 0.42)' }}
              />
              <div
                className="absolute -right-8 top-6 h-80 w-80 rounded-full blur-3xl"
                style={{ backgroundColor: 'rgba(146, 158, 178, 0.36)' }}
              />
              <div
                className="absolute -bottom-10 left-[14%] h-72 w-72 rounded-full blur-3xl"
                style={{ backgroundColor: 'rgba(210, 182, 182, 0.42)' }}
              />
              <div
                className="absolute -bottom-8 right-[18%] h-72 w-80 rounded-full blur-3xl"
                style={{ backgroundColor: 'rgba(176, 198, 196, 0.38)' }}
              />
            </div>

            <div className="relative z-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
              {ADS_SYSTEM_STAGES.map((stage) => {
                const tone = getMacWindowTone(stage.surface);
                return (
                  <article
                    key={stage.number}
                    className={`flex flex-col overflow-hidden rounded-[20px] border backdrop-blur-xl backdrop-saturate-125 transition-transform duration-300 hover:-translate-y-0.5 ${tone.window} ${stage.colSpanClass}`}
                  >
                    <div
                      className={`flex items-center justify-between gap-4 border-b px-4 py-3 sm:px-5 ${tone.titlebar}`}
                    >
                      <div aria-hidden="true" className="flex items-center gap-[7px]">
                        <span className="h-[11px] w-[11px] rounded-full bg-[#e36b61] ring-1 ring-inset ring-black/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]" />
                        <span className="h-[11px] w-[11px] rounded-full bg-[#e5ba50] ring-1 ring-inset ring-black/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]" />
                        <span className="h-[11px] w-[11px] rounded-full bg-[#62b967] ring-1 ring-inset ring-black/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]" />
                      </div>

                      <div
                        className={`font-typewriter flex items-center gap-2 text-[11px] font-bold tabular-nums ${tone.muted}`}
                      >
                        <span>{stage.number}</span>
                        <span aria-hidden="true">·</span>
                        <span>{stage.days}</span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                      <div>
                        <h3 className="font-portfolio-display text-xl font-semibold tracking-[-0.02em] md:text-2xl">
                          {stage.title}
                        </h3>
                        <p
                          className={`font-portfolio-display mt-3 max-w-[54ch] text-sm leading-relaxed md:text-[15px] ${tone.muted}`}
                        >
                          {stage.summary}
                        </p>
                      </div>

                      <ul className={`mt-7 space-y-2 border-t pt-4 ${tone.divider}`}>
                        {stage.deliverables.map((d) => (
                          <li
                            key={d}
                            className="font-typewriter flex items-baseline gap-2.5 text-xs"
                          >
                            <span aria-hidden="true" className={tone.muted}>
                              —
                            </span>
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* SECTION 5: PRACTICAL QUESTIONS (ACCESSIBLE DISCLOSURES)               */}
        {/* ===================================================================== */}
        <section
          id="ads-faq"
          aria-label="Paid ads sprint questions"
          className="mx-auto max-w-[1240px] scroll-mt-[56px] border-t border-[#f6f1e8]/12 px-5 py-20 sm:px-8 md:py-24"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
                Before We Launch
              </p>
              <h2 className="font-portfolio-display mt-3 text-2xl font-medium tracking-[-0.025em] text-[#f6f1e8] md:text-3xl">
                Straight answers on spend, usage rights, and turnaround.
              </h2>
            </div>

            <div className="divide-y divide-[#f6f1e8]/14 border-y border-[#f6f1e8]/14 lg:col-span-8">
              {ADS_FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id} className="py-4">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f6f1e8]"
                    >
                      <span className="font-portfolio-display text-base font-medium text-[#f6f1e8] md:text-lg">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#b3aa9c] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="font-portfolio-display mt-2.5 max-w-[64ch] pb-1 text-sm leading-relaxed text-[#b3aa9c] md:text-[15px]">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* SECTION 6: START AN AD CREATIVE SPRINT (VALIDATED BRIEF CAPTURE)      */}
        {/* ===================================================================== */}
        <section
          id="ads-brief"
          data-testid="ads-brief-section"
          aria-label="Start an ad creative sprint"
          className="mx-auto max-w-[1240px] scroll-mt-[56px] border-t border-[#f6f1e8]/12 px-5 py-20 sm:px-8 md:py-28"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-7 lg:col-span-5">
              <div>
                <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
                  Q2–Q3 2026 Availability · 2 Sprint Slots Open
                </p>
                <h2 className="font-portfolio-display mt-3 text-[clamp(1.9rem,3.3vw,2.85rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#f6f1e8] [text-wrap:balance]">
                  Request your 15-minute creative audit.
                </h2>
                <p className="font-portfolio-display mt-3 text-sm leading-relaxed text-[#b3aa9c] md:text-base">
                  Share your brand and current ad channels. We review your top
                  live ads before the call and bring three fresh hook concepts
                  tailored to your product.
                </p>
              </div>

              {/* Monthly Ad Spend Selector */}
              <div className="space-y-2.5 border-t border-[#f6f1e8]/12 pt-5">
                <div className="font-typewriter text-[11px] font-bold tracking-[0.05em] text-[#f6f1e8]">
                  Current Monthly Ad Spend
                </div>
                <div
                  role="radiogroup"
                  aria-label="Current monthly ad spend"
                  className="grid grid-cols-2 gap-2"
                >
                  {ADS_SPEND_TIERS.map((tier) => {
                    const active = monthlySpend === tier;
                    return (
                      <button
                        key={tier}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setMonthlySpend(tier)}
                        className={`font-typewriter min-h-[42px] cursor-pointer whitespace-nowrap rounded-lg border px-3 py-2 text-[11px] font-bold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6f1e8] ${
                          active
                            ? 'border-[#f6f1e8] bg-[#f6f1e8] text-[#1d1915]'
                            : 'border-[#f6f1e8]/18 bg-[#1d1915] text-[#f6f1e8] hover:bg-[#2c2620]'
                        }`}
                      >
                        {tier}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Validated Brief Form */}
            <div className="rounded-2xl border border-[#f6f1e8]/16 bg-[#1d1915] p-6 md:p-8 lg:col-span-7">
              {confirmedBrief ? (
                <div
                  data-testid="ads-brief-confirmation"
                  className="space-y-5 py-3"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f6f1e8] text-[#1d1915]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#b3aa9c]">
                      Creative Audit Logged · Reference {confirmedBrief.referenceId}
                    </p>
                    <h3 className="font-portfolio-display mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#f6f1e8]">
                      Your ad sprint brief is in review.
                    </h3>
                    <p className="font-portfolio-display mt-2 text-sm leading-relaxed text-[#b3aa9c]">
                      We are reviewing {confirmedBrief.brand}’s active placements
                      and sending three initial hook angles plus calendar times
                      to <span className="font-semibold text-[#f6f1e8]">{confirmedBrief.email}</span>{' '}
                      within 24 hours.
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 gap-3 border-y border-[#f6f1e8]/12 py-4 sm:grid-cols-2">
                    <div>
                      <dt className="font-typewriter text-[10px] font-bold text-[#b3aa9c]">
                        Primary Focus
                      </dt>
                      <dd className="font-portfolio-display mt-0.5 text-sm font-medium text-[#f6f1e8]">
                        {confirmedBrief.channelFocus}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-typewriter text-[10px] font-bold text-[#b3aa9c]">
                        Monthly Spend
                      </dt>
                      <dd className="font-typewriter mt-0.5 text-xs font-bold tabular-nums text-[#f6f1e8]">
                        {confirmedBrief.monthlySpend}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => setConfirmedBrief(null)}
                    className="font-typewriter min-h-[42px] cursor-pointer rounded-lg border border-[#f6f1e8]/20 bg-[#2c2620] px-4 py-2 text-xs font-bold text-[#f6f1e8] transition-colors hover:bg-[#3a322a]"
                  >
                    Submit Another Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBriefSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="ads-brand"
                        className="font-typewriter block text-[11px] font-bold text-[#f6f1e8]"
                      >
                        Brand or Website
                      </label>
                      <input
                        id="ads-brand"
                        data-testid="ads-brief-brand"
                        type="text"
                        value={brand}
                        onChange={(e) => {
                          setBrand(e.target.value);
                          if (formError) setFormError(null);
                        }}
                        placeholder="solaapothecary.com"
                        className="font-portfolio-display min-h-[44px] w-full rounded-lg border border-[#f6f1e8]/18 bg-[#15120f] px-3.5 py-2 text-sm text-[#f6f1e8] placeholder:text-[#8f8676] focus:border-[#f6f1e8] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="ads-email"
                        className="font-typewriter block text-[11px] font-bold text-[#f6f1e8]"
                      >
                        Work Email
                      </label>
                      <input
                        id="ads-email"
                        data-testid="ads-brief-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (formError) setFormError(null);
                        }}
                        placeholder="founder@brand.com"
                        className="font-portfolio-display min-h-[44px] w-full rounded-lg border border-[#f6f1e8]/18 bg-[#15120f] px-3.5 py-2 text-sm text-[#f6f1e8] placeholder:text-[#8f8676] focus:border-[#f6f1e8] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="ads-channel-focus"
                      className="font-typewriter block text-[11px] font-bold text-[#f6f1e8]"
                    >
                      Primary Channel Focus
                    </label>
                    <select
                      id="ads-channel-focus"
                      value={channelFocus}
                      onChange={(e) => setChannelFocus(e.target.value)}
                      className="font-portfolio-display min-h-[44px] w-full rounded-lg border border-[#f6f1e8]/18 bg-[#15120f] px-3.5 py-2 text-sm text-[#f6f1e8] focus:border-[#f6f1e8] focus:outline-none"
                    >
                      {ADS_CHANNEL_FOCUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="ads-notes"
                      className="font-typewriter block text-[11px] font-bold text-[#f6f1e8]"
                    >
                      Current Bottleneck or Upcoming Drop
                    </label>
                    <textarea
                      id="ads-notes"
                      data-testid="ads-brief-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => {
                        setNotes(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="Tell us what is fatiguing in your ad account, your target CPA/ROAS, or your next product launch date..."
                      className="font-portfolio-display w-full rounded-lg border border-[#f6f1e8]/18 bg-[#15120f] px-3.5 py-2.5 text-sm text-[#f6f1e8] placeholder:text-[#8f8676] focus:border-[#f6f1e8] focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      data-testid="ads-brief-error"
                      className="font-typewriter rounded-lg border border-[#7f2b22]/30 bg-[#7f2b22]/10 px-3.5 py-2.5 text-xs font-bold text-[#7f2b22]"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="flex flex-col items-start justify-between gap-3 border-t border-[#f6f1e8]/12 pt-4 sm:flex-row sm:items-center">
                    <span className="font-typewriter text-[11px] tabular-nums text-[#b3aa9c]">
                      Spend: {monthlySpend}
                    </span>
                    <button
                      type="submit"
                      data-testid="ads-brief-submit"
                      className="font-typewriter inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#ff7a1a] px-5 py-2.5 text-xs font-bold tracking-[0.04em] text-[#1f1b16] transition-colors hover:bg-[#e8620b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6f1e8] sm:w-auto"
                    >
                      <span>Request Creative Audit</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Quiet Editorial Return Bar matching SocialMediaPageView & VslPageSection */}
        <footer className="border-t border-[#211e1b]/12 bg-[#0e0b09] text-[#dfdbd2]">
          <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-4 px-5 py-8 sm:flex-row sm:items-center sm:px-8">
            <button
              type="button"
              onClick={onClose}
              className="font-typewriter inline-flex min-h-[42px] cursor-pointer items-center gap-2 text-xs font-bold tracking-[0.03em] text-[#dfdbd2] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfdbd2]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return to 06 Folders</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="font-typewriter inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 text-xs font-bold text-[#cac6be] transition-colors hover:text-[#dfdbd2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfdbd2]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </footer>
      </div>
    </motion.div>
  );
};
