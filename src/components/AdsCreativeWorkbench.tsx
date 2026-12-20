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
      className="scroll-mt-[56px] border-t border-white/10 bg-[#121210] px-5 py-20 text-[#efefe9] sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Section Editorial Header */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#c7bab0] uppercase">
              Creative Workbench · Live Ad Specimens
            </p>
            <h2 className="font-portfolio-display mt-3 text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.06] font-medium tracking-[-0.035em] text-[#efefe9] [text-wrap:balance]">
              Inspect the exact ad creative, hook script, and measured lift.
            </h2>
          </div>
          <p className="font-portfolio-display text-sm leading-relaxed text-[#a5a49b] md:col-span-5 md:text-base">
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
                    className={`group flex w-full cursor-pointer flex-col gap-1.5 px-3.5 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efefe9] ${
                      isSelected ? 'bg-white/[0.07]' : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-portfolio-display text-lg font-medium tracking-[-0.02em] text-[#efefe9]">
                        {campaign.client}
                      </span>
                      <span className="font-typewriter text-[10px] tabular-nums text-[#a5a49b]">
                        {campaign.index}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#a5a49b]">
                      <span>{campaign.channelLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{campaign.spendDisplay}</span>
                      <span aria-hidden="true">·</span>
                      <span>{campaign.window}</span>
                    </div>
                    <p
                      className={`font-portfolio-display text-xs font-medium tabular-nums transition-colors ${
                        isSelected ? 'text-[#d7c8b8]' : 'text-[#84837a]'
                      }`}
                    >
                      {campaign.headlineMetric} · {campaign.secondaryMetric}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 pt-2">
              <span className="font-typewriter text-[10px] tracking-[0.05em] text-[#a5a49b] uppercase">
                {active.platformSpec}
              </span>
              <button
                type="button"
                onClick={() => onScopeSimilar(active)}
                className="font-typewriter inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap text-xs font-bold text-[#efefe9] underline decoration-white/35 underline-offset-4 transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efefe9]"
              >
                <span>Scope Similar</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Stage: Interactive Ad Format & Breakdown Inspector */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#191917] p-5 sm:p-6 lg:col-span-8">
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
                      className={`font-typewriter min-h-[34px] cursor-pointer whitespace-nowrap text-[11px] tracking-[0.04em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#efefe9] ${
                        selected
                          ? 'font-bold text-[#efefe9] underline underline-offset-8'
                          : 'text-[#a5a49b] hover:text-[#efefe9]'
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
                  className="flex items-center gap-1 rounded-lg border border-white/12 bg-[#121210] p-1"
                >
                  <button
                    type="button"
                    data-testid="workbench-format-vertical"
                    aria-pressed={formatMode === 'vertical'}
                    onClick={() => setFormatMode('vertical')}
                    className={`font-typewriter inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-md px-2.5 text-[10px] font-bold whitespace-nowrap transition-colors ${
                      formatMode === 'vertical'
                        ? 'bg-[#efefe9] text-[#121210]'
                        : 'text-[#a5a49b] hover:text-[#efefe9]'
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
                        ? 'bg-[#efefe9] text-[#121210]'
                        : 'text-[#a5a49b] hover:text-[#efefe9]'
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
                      <div className="relative w-full max-w-[262px] overflow-hidden rounded-[34px] border-[7px] border-[#0b0b0a] bg-[#0e0e0d] shadow-[0_28px_64px_-16px_rgba(0,0,0,0.6)] ring-1 ring-white/14">
                        <div className="relative aspect-[9/15] w-full overflow-hidden bg-[#242421]">
                          <img
                            src={imgSrc}
                            alt={`${active.client} 9:16 vertical paid ad creative`}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                          {/* Dynamic Island */}
                          <div
                            aria-hidden="true"
                            className="absolute left-1/2 top-2.5 h-4 w-16 -translate-x-1/2 rounded-full bg-[#0b0b0a]"
                          />
                          {/* Top Placement Info */}
                          <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/65 via-black/25 to-transparent px-4 pb-6 pt-8">
                            <div className="flex items-center justify-between text-[10px] text-[#efefe9]">
                              <span className="font-portfolio-display font-semibold">
                                {active.client}
                              </span>
                              <span className="font-typewriter text-[9px] text-[#d7c8b8] uppercase">
                                Sponsored
                              </span>
                            </div>
                          </div>
                          {/* Bottom Measured Scrim + Ad Hook & CTA Bar */}
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/48 to-transparent px-4 pb-4 pt-12 text-[#efefe9]">
                            <p className="font-portfolio-display text-[13px] leading-snug font-medium tracking-[-0.015em]">
                              {active.adHeadline}
                            </p>
                            <div className="mt-3 flex items-center justify-between rounded-lg bg-[#efefe9] px-3 py-2 text-[#121210]">
                              <span className="font-typewriter text-[10px] font-bold tracking-[0.03em] uppercase">
                                {active.adCta}
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full max-w-[330px] overflow-hidden rounded-xl border border-white/14 bg-[#efefe9] text-[#121210] shadow-[0_24px_60px_-16px_rgba(0,0,0,0.55)]">
                        {/* Clean 4:5 Feed Ad Top Bar */}
                        <div className="flex items-center justify-between border-b border-[#121210]/10 px-3.5 py-2.5">
                          <span className="font-portfolio-display text-xs font-semibold">
                            {active.client}
                          </span>
                          <span className="font-typewriter text-[9.5px] text-[#5e5d55] uppercase">
                            Sponsored
                          </span>
                        </div>
                        <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#dfddd6]">
                          <img
                            src={imgSrc}
                            alt={`${active.client} 4:5 editorial feed ad creative`}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="space-y-2.5 border-t border-[#121210]/10 bg-[#e8e8e4] px-3.5 py-3">
                          <p className="font-portfolio-display text-[12.5px] leading-snug font-medium text-[#121210]">
                            {active.adHeadline}
                          </p>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-typewriter text-[9.5px] text-[#5e5d55] uppercase">
                              {active.channelLabel}
                            </span>
                            <span className="font-typewriter inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md bg-[#121210] px-2.5 py-1.5 text-[9.5px] font-bold text-[#efefe9] uppercase">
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
                      <p className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#c7bab0] uppercase">
                        {active.sector} · {active.year}
                      </p>
                      <h3 className="font-portfolio-display mt-1.5 text-2xl font-medium tracking-[-0.025em] text-[#efefe9]">
                        {active.headlineMetric}
                      </h3>
                      <p className="font-typewriter mt-1 text-xs text-[#a5a49b]">
                        {active.secondaryMetric} · {active.spendDisplay}
                      </p>
                    </div>

                    <p className="font-portfolio-display text-sm leading-relaxed text-[#c9c8bf]">
                      {active.summary}
                    </p>

                    <div className="border-t border-white/10 pt-4">
                      <p className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#c7bab0] uppercase">
                        Winning Opening Hook (0–3s)
                      </p>
                      <p className="font-portfolio-display mt-1.5 text-sm leading-relaxed text-[#efefe9]">
                        {active.hookOpener}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'script' && (
                <div className="space-y-5 py-1">
                  <div>
                    <p className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#c7bab0] uppercase">
                      Production Storyboard · {active.client}
                    </p>
                    <h3 className="font-portfolio-display mt-1.5 text-2xl font-medium tracking-[-0.025em] text-[#efefe9]">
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
                          <span className="font-typewriter text-xs font-bold tabular-nums text-[#d7c8b8]">
                            {beat.timecode}
                          </span>
                          <div className="font-portfolio-display mt-0.5 text-sm font-semibold text-[#efefe9]">
                            {beat.phase}
                          </div>
                        </div>
                        <p className="font-portfolio-display text-sm leading-relaxed text-[#b9b8af] sm:col-span-9">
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
                      <p className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#c7bab0] uppercase">
                        Account Performance · {active.window}
                      </p>
                      <h3 className="font-portfolio-display mt-1.5 text-2xl font-medium tracking-[-0.025em] text-[#efefe9]">
                        {active.client} — Before vs. After Sprint
                      </h3>
                    </div>
                    <span className="font-typewriter text-xs tabular-nums text-[#a5a49b]">
                      {active.spendDisplay}
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-y border-white/12 font-typewriter text-[10px] tracking-[0.05em] text-[#a5a49b] uppercase">
                          <th className="py-3 pr-4 font-bold">Metric</th>
                          <th className="py-3 pr-4 font-bold">Before</th>
                          <th className="py-3 pr-4 font-bold">After Sprint</th>
                          <th className="py-3 text-right font-bold">Lift</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-sm">
                        {active.beforeAfter.map((row) => (
                          <tr key={row.metric}>
                            <td className="font-portfolio-display py-3.5 pr-4 font-medium text-[#efefe9]">
                              {row.metric}
                            </td>
                            <td className="font-typewriter py-3.5 pr-4 tabular-nums text-[#8f8e85]">
                              {row.before}
                            </td>
                            <td className="font-portfolio-display py-3.5 pr-4 text-base font-semibold tabular-nums text-[#efefe9]">
                              {row.after}
                            </td>
                            <td className="font-typewriter py-3.5 text-right text-xs font-bold tabular-nums text-[#d7c8b8]">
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
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5 text-xs text-[#8f8e85]">
              <span className="font-typewriter text-[10px]">
                Verified client account data · {active.window}
              </span>
              <span className="font-typewriter text-[10px] tabular-nums text-[#c7bab0]">
                {active.headlineMetric}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
