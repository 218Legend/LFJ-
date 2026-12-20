import React, { useState } from 'react';
import { ArrowUpRight, LayoutGrid, Smartphone } from 'lucide-react';
import type { AdsCampaignCase, AdsImageKey } from '../utils/adsCampaignData';

export type AdFormatMode = 'vertical' | 'feed';
export type AdWorkbenchTab = 'preview' | 'script' | 'lift';

interface AdsCreativeWorkbenchProps {
  featuredCampaigns: AdsCampaignCase[];
  activeCampaignId: string;
  onSelectCampaign: (id: string) => void;
  images: Record<AdsImageKey, string>;
  onScopeSimilar: (campaign: AdsCampaignCase) => void;
}

export const AdsCreativeWorkbench: React.FC<AdsCreativeWorkbenchProps> = ({
  featuredCampaigns,
  activeCampaignId,
  onSelectCampaign,
  images,
  onScopeSimilar,
}) => {
  const [formatMode, setFormatMode] = useState<AdFormatMode>('vertical');
  const [activeTab, setActiveTab] = useState<AdWorkbenchTab>('preview');

  const active =
    featuredCampaigns.find((c) => c.id === activeCampaignId) ??
    featuredCampaigns[0];

  if (!active) return null;

  const imgSrc = images[active.imageKey];

  return (
    <section
      id="ads-workbench"
      data-testid="ads-workbench-section"
      aria-label="Live Ad Creative Workbench"
      className="scroll-mt-[56px] border-t border-white/10 bg-[#0e0b09] px-5 py-20 text-[#dfdbd2] sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Section Editorial Header */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#cac6be] uppercase">
              Creative Workbench · Live Ad Specimens
            </p>
            <h2 className="font-portfolio-display mt-3 text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.06] font-medium tracking-[-0.035em] text-[#dfdbd2] [text-wrap:balance]">
              Inspect the exact ad creative, hook script, and measured lift.
            </h2>
          </div>
          <p className="font-portfolio-display text-sm leading-relaxed text-[#b0aca5] md:col-span-5 md:text-base">
            Switch between 9:16 vertical video placements and 4:5 editorial feed
            cards, read the 3-beat storyboard behind each winner, and verify the
            before-and-after account metrics.
          </p>
        </div>

        {/* 2-Column Split: Campaign Rail + Interactive Specimen Stage */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Rail: 4 Flagship Ad Campaigns */}
          <div className="flex flex-col justify-between lg:col-span-4">
            <div
              role="listbox"
              aria-label="Select flagship ad campaign to inspect"
              className="divide-y divide-white/10 border-y border-white/10"
            >
              {featuredCampaigns.map((campaign) => {
                const isSelected = campaign.id === active.id;
                return (
                  <button
                    key={campaign.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    data-testid={`workbench-campaign-${campaign.index}`}
                    onClick={() => {
                      onSelectCampaign(campaign.id);
                    }}
                    className={`group flex w-full cursor-pointer flex-col gap-1.5 px-3.5 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfdbd2] ${
                      isSelected ? 'bg-white/[0.07]' : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-portfolio-display text-lg font-medium tracking-[-0.02em] text-[#dfdbd2]">
                        {campaign.client}
                      </span>
                      <span className="font-typewriter text-[10px] tabular-nums text-[#b0aca5]">
                        {campaign.index}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#b0aca5]">
                      <span>{campaign.channelLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{campaign.spendDisplay}</span>
                      <span aria-hidden="true">·</span>
                      <span>{campaign.window}</span>
                    </div>
                    <p
                      className={`font-portfolio-display text-xs font-medium tabular-nums transition-colors ${
                        isSelected ? 'text-[#c6c1ba]' : 'text-[#837f79]'
                      }`}
                    >
                      {campaign.headlineMetric} · {campaign.secondaryMetric}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 pt-2">
              <span className="font-typewriter text-[10px] tracking-[0.05em] text-[#b0aca5] uppercase">
                {active.platformSpec}
              </span>
              <button
                type="button"
                onClick={() => onScopeSimilar(active)}
                className="font-typewriter inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap text-xs font-bold text-[#dfdbd2] underline decoration-white/35 underline-offset-4 transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfdbd2]"
              >
                <span>Scope Similar</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Stage: Interactive Ad Format & Breakdown Inspector */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#292622] p-5 sm:p-6 lg:col-span-8">
            {/* Top Toolbar: Inner View Tabs + 9:16 / 4:5 Format Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div
                role="tablist"
                aria-label="Inspect campaign details"
                className="flex items-center gap-4"
              >
                {(
                  [
                    { id: 'preview', label: 'Ad Preview' },
                    { id: 'script', label: 'Hook & Script' },
                    { id: 'lift', label: 'Before → After' },
                  ] as const
                ).map((tab) => {
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      data-testid={`workbench-tab-${tab.id}`}
                      onClick={() => setActiveTab(tab.id)}
                      className={`font-typewriter min-h-[34px] cursor-pointer whitespace-nowrap text-[11px] tracking-[0.04em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dfdbd2] ${
                        selected
                          ? 'font-bold text-[#dfdbd2] underline underline-offset-8'
                          : 'text-[#b0aca5] hover:text-[#dfdbd2]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {activeTab === 'preview' && (
                <div
                  role="group"
                  aria-label="Ad placement aspect ratio"
                  className="flex items-center gap-1 rounded-lg border border-white/12 bg-[#211e1b] p-1"
                >
                  <button
                    type="button"
                    data-testid="workbench-format-vertical"
                    aria-pressed={formatMode === 'vertical'}
                    onClick={() => setFormatMode('vertical')}
                    className={`font-typewriter inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-md px-2.5 text-[10px] font-bold whitespace-nowrap transition-colors ${
                      formatMode === 'vertical'
                        ? 'bg-[#dfdbd2] text-[#211e1b]'
                        : 'text-[#b0aca5] hover:text-[#dfdbd2]'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>9:16 Vertical</span>
                  </button>
                  <button
                    type="button"
                    data-testid="workbench-format-feed"
                    aria-pressed={formatMode === 'feed'}
                    onClick={() => setFormatMode('feed')}
                    className={`font-typewriter inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-md px-2.5 text-[10px] font-bold whitespace-nowrap transition-colors ${
                      formatMode === 'feed'
                        ? 'bg-[#dfdbd2] text-[#211e1b]'
                        : 'text-[#b0aca5] hover:text-[#dfdbd2]'
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>4:5 Feed</span>
                  </button>
                </div>
              )}
            </div>

            {/* Active Specimen Canvas */}
            <div
              data-testid="workbench-stage"
              data-format={formatMode}
              data-tab={activeTab}
              className="my-auto py-6"
            >
              {activeTab === 'preview' && (
                <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12">
                  {/* Live Ad Placement Mockup */}
                  <div className="flex justify-center md:col-span-6">
                    {formatMode === 'vertical' ? (
                      <div className="relative w-full max-w-[262px] overflow-hidden rounded-[34px] border-[7px] border-[#211e1b] bg-[#eae5dc] shadow-[0_28px_64px_-16px_rgba(0,0,0,0.6)] ring-1 ring-white/14">
                        <div className="relative aspect-[9/15] w-full overflow-hidden bg-[#d6d2ca]">
                          <img
                            src={imgSrc}
                            alt={`${active.client} 9:16 vertical paid ad creative`}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                          {/* Dynamic Island */}
                          <div
                            aria-hidden="true"
                            className="absolute left-1/2 top-2.5 h-4 w-16 -translate-x-1/2 rounded-full bg-[#211e1b]"
                          />
                          {/* Top Placement Info */}
                          <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/65 via-black/25 to-transparent px-4 pb-6 pt-8">
                            <div className="flex items-center justify-between text-[10px] text-[#dfdbd2]">
                              <span className="font-portfolio-display font-semibold">
                                {active.client}
                              </span>
                              <span className="font-typewriter text-[9px] text-[#c6c1ba] uppercase">
                                Sponsored
                              </span>
                            </div>
                          </div>
                          {/* Bottom Measured Scrim + Ad Hook & CTA Bar */}
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/48 to-transparent px-4 pb-4 pt-12 text-[#dfdbd2]">
                            <p className="font-portfolio-display text-[13px] leading-snug font-medium tracking-[-0.015em]">
                              {active.adHeadline}
                            </p>
                            <div className="mt-3 flex items-center justify-between rounded-lg bg-[#dfdbd2] px-3 py-2 text-[#211e1b]">
                              <span className="font-typewriter text-[10px] font-bold tracking-[0.03em] uppercase">
                                {active.adCta}
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full max-w-[330px] overflow-hidden rounded-xl border border-white/14 bg-[#dfdbd2] text-[#211e1b] shadow-[0_24px_60px_-16px_rgba(0,0,0,0.55)]">
                        {/* Clean 4:5 Feed Ad Top Bar */}
                        <div className="flex items-center justify-between border-b border-[#211e1b]/10 px-3.5 py-2.5">
                          <span className="font-portfolio-display text-xs font-semibold">
                            {active.client}
                          </span>
                          <span className="font-typewriter text-[9.5px] text-[#696560] uppercase">
                            Sponsored
                          </span>
                        </div>
                        <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#d4cfc7]">
                          <img
                            src={imgSrc}
                            alt={`${active.client} 4:5 editorial feed ad creative`}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="space-y-2.5 border-t border-[#211e1b]/10 bg-[#e6e1d8] px-3.5 py-3">
                          <p className="font-portfolio-display text-[12.5px] leading-snug font-medium text-[#211e1b]">
                            {active.adHeadline}
                          </p>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-typewriter text-[9.5px] text-[#696560] uppercase">
                              {active.channelLabel}
                            </span>
                            <span className="font-typewriter inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md bg-[#211e1b] px-2.5 py-1.5 text-[9.5px] font-bold text-[#dfdbd2] uppercase">
                              <span>{active.adCta}</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Editorial Anatomy Readout */}
                  <div className="space-y-5 md:col-span-6">
                    <div>
                      <p className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#cac6be] uppercase">
                        {active.sector} · {active.year}
                      </p>
                      <h3 className="font-portfolio-display mt-1.5 text-2xl font-medium tracking-[-0.025em] text-[#dfdbd2]">
                        {active.headlineMetric}
                      </h3>
                      <p className="font-typewriter mt-1 text-xs text-[#b0aca5]">
                        {active.secondaryMetric} · {active.spendDisplay}
                      </p>
                    </div>

                    <p className="font-portfolio-display text-sm leading-relaxed text-[#46423e]">
                      {active.summary}
                    </p>

                    <div className="border-t border-white/10 pt-4">
                      <p className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#cac6be] uppercase">
                        Winning Opening Hook (0–3s)
                      </p>
                      <p className="font-portfolio-display mt-1.5 text-sm leading-relaxed text-[#dfdbd2]">
                        {active.hookOpener}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'script' && (
                <div className="space-y-5 py-1">
                  <div>
                    <p className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#cac6be] uppercase">
                      Production Storyboard · {active.client}
                    </p>
                    <h3 className="font-portfolio-display mt-1.5 text-2xl font-medium tracking-[-0.025em] text-[#dfdbd2]">
                      How the winning 18-second cut holds attention.
                    </h3>
                  </div>

                  <ol className="divide-y divide-white/10 border-y border-white/10">
                    {active.scriptBeats.map((beat) => (
                      <li
                        key={beat.timecode}
                        className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-4"
                      >
                        <div className="sm:col-span-3">
                          <span className="font-typewriter text-xs font-bold tabular-nums text-[#c6c1ba]">
                            {beat.timecode}
                          </span>
                          <div className="font-portfolio-display mt-0.5 text-sm font-semibold text-[#dfdbd2]">
                            {beat.phase}
                          </div>
                        </div>
                        <p className="font-portfolio-display text-sm leading-relaxed text-[#beb9b2] sm:col-span-9">
                          {beat.direction}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {activeTab === 'lift' && (
                <div className="space-y-5 py-1">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#cac6be] uppercase">
                        Account Performance · {active.window}
                      </p>
                      <h3 className="font-portfolio-display mt-1.5 text-2xl font-medium tracking-[-0.025em] text-[#dfdbd2]">
                        {active.client} — Before vs. After Sprint
                      </h3>
                    </div>
                    <span className="font-typewriter text-xs tabular-nums text-[#b0aca5]">
                      {active.spendDisplay}
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-y border-white/12 font-typewriter text-[10px] tracking-[0.05em] text-[#b0aca5] uppercase">
                          <th className="py-3 pr-4 font-bold">Metric</th>
                          <th className="py-3 pr-4 font-bold">Before</th>
                          <th className="py-3 pr-4 font-bold">After Sprint</th>
                          <th className="py-3 text-right font-bold">Lift</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-sm">
                        {active.beforeAfter.map((row) => (
                          <tr key={row.metric}>
                            <td className="font-portfolio-display py-3.5 pr-4 font-medium text-[#dfdbd2]">
                              {row.metric}
                            </td>
                            <td className="font-typewriter py-3.5 pr-4 tabular-nums text-[#8f8b84]">
                              {row.before}
                            </td>
                            <td className="font-portfolio-display py-3.5 pr-4 text-base font-semibold tabular-nums text-[#dfdbd2]">
                              {row.after}
                            </td>
                            <td className="font-typewriter py-3.5 text-right text-xs font-bold tabular-nums text-[#c6c1ba]">
                              {row.delta}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Quiet Footer Note Inside Stage */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5 text-xs text-[#8f8b84]">
              <span className="font-typewriter text-[10px]">
                Verified client account data · {active.window}
              </span>
              <span className="font-typewriter text-[10px] tabular-nums text-[#cac6be]">
                {active.headlineMetric}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
