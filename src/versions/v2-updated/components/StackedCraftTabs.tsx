import React, { useState } from 'react';
import { CRAFT_TABS } from '../data/filmPortfolioData';

export const StackedCraftTabs: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState(CRAFT_TABS[0].id);
  const activeTab = CRAFT_TABS.find((t) => t.id === activeTabId) ?? CRAFT_TABS[0];

  return (
    <section
      id="craft"
      aria-label="Craft and production process"
      className="relative z-10 overflow-hidden py-20 md:py-28"
    >
      {/* Curved vector wireframe sweep on left edge (matching 00:18-00:23) */}
      <svg
        viewBox="0 0 360 320"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 bottom-6 h-72 w-80 opacity-35"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <path
            key={i}
            d={`M ${-20 + i * 10} ${310 - i * 14} C ${95 + i * 12} ${190 - i * 10}, ${180 + i * 8} ${120 + i * 12}, ${340} ${280 - i * 16}`}
            stroke="#121210"
            strokeOpacity={0.28 - i * 0.015}
            strokeWidth="1"
          />
        ))}
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-portfolio-display text-[clamp(2rem,3.6vw,3.1rem)] leading-tight font-medium tracking-[-0.03em] text-[#121210]">
            Craft & Process
          </h2>
          <p className="font-portfolio-display max-w-md text-sm leading-relaxed text-[#4b4b47] md:text-right md:text-base">
            From first visual monograph to 35mm optical tests and 4K theatrical
            finishing — every stage is handled with editorial discipline.
          </p>
        </div>

        {/* Two-Column Stacked Folder Tabs + Detail Card */}
        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: 01, 02, 03 Vertical Stacked Folder Tabs */}
          <div
            role="tablist"
            aria-label="Production stages"
            className="flex flex-row gap-3 lg:col-span-3 lg:flex-col lg:gap-0"
          >
            {CRAFT_TABS.map((tab, idx) => {
              const isSelected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`group relative flex flex-1 cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210] lg:min-h-[126px] lg:flex-none ${
                    idx > 0 ? 'lg:-mt-2.5' : ''
                  } ${
                    isSelected
                      ? 'z-20 border-[#121210]/30 bg-[#191917] text-[#efefe9] shadow-[0_14px_34px_rgba(18,18,16,0.16)]'
                      : 'z-10 border-[#121210]/14 bg-[#dfddd6] text-[#121210] hover:bg-[#cfc9be]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`font-typewriter text-[10px] font-bold tracking-[0.06em] uppercase ${
                        isSelected ? 'text-[#c7bab0]' : 'text-[#4b4b47]'
                      }`}
                    >
                      {tab.tabTitle}
                    </span>
                  </div>

                  <div className="mt-6 flex items-end justify-between">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isSelected ? 'bg-[#c7bab0]' : 'bg-[#121210]/20'
                      }`}
                    />
                    <span
                      className={`font-typewriter text-xs font-bold tabular-nums ${
                        isSelected ? 'text-[#efefe9]' : 'text-[#4b4b47]'
                      }`}
                    >
                      {tab.index}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Large Elevated Card with 2x2 Spec Grid + Visual Preview Graphic */}
          <div
            role="tabpanel"
            className="overflow-hidden rounded-2xl border border-[#121210]/15 bg-[#191917] text-[#efefe9] shadow-[0_24px_60px_rgba(18,18,16,0.12)] lg:col-span-9"
          >
            <div className="p-6 md:p-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-5">
                <h3 className="font-portfolio-display text-2xl font-medium tracking-[-0.02em] text-[#efefe9] md:text-3xl">
                  {activeTab.heading}
                </h3>
                <span className="font-typewriter text-[11px] font-bold tracking-[0.08em] text-[#c7bab0] uppercase">
                  STAGE {activeTab.index} / 03
                </span>
              </div>

              {/* 2x2 Grid of Specs & Details */}
              <div className="mt-7 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                {activeTab.specs.map((spec) => (
                  <div key={spec.label} className="space-y-1.5">
                    <div className="font-typewriter text-[11px] font-bold tracking-[0.08em] text-[#c7bab0] uppercase">
                      {spec.label}
                    </div>
                    <p className="font-portfolio-display text-sm leading-relaxed text-[#efefe9]/75">
                      {spec.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Custom Visual Preview Stage (matching 00:19-00:23 layered preview) */}
            <div className="relative border-t border-white/10 bg-[#121210] px-6 py-7 md:px-9 md:py-8">
              {/* Background geometric vector grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(232,232,228,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(232,232,228,0.12) 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                }}
              />

              <div className="relative z-10 grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                {/* Left: Layered Warm Clay Film Folder / Still Graphic */}
                <div className="md:col-span-6">
                  <div className="relative overflow-hidden rounded-xl border border-white/12 bg-[#c7bab0] p-2.5 text-[#121210] shadow-lg">
                    <div className="mb-2 flex items-center justify-between px-1">
                      <span className="font-typewriter text-[9px] font-bold tracking-[0.08em] uppercase">
                        {activeTab.previewTag}
                      </span>
                      <span className="font-typewriter text-[9px] font-bold opacity-70">
                        24FPS
                      </span>
                    </div>
                    <div className="overflow-hidden rounded-lg border border-[#121210]/15 bg-[#191917]">
                      <img
                        src={activeTab.stillImage}
                        alt={activeTab.stillAlt}
                        referrerPolicy="no-referrer"
                        className="aspect-[16/9] w-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Right: Technical Slate Card Overlay */}
                <div className="md:col-span-6">
                  <div className="rounded-xl border border-[#121210]/15 bg-[#efefe9] p-5 text-[#121210] shadow-lg">
                    <div className="flex items-center justify-between border-b border-[#121210]/12 pb-2.5">
                      <span className="font-portfolio-display text-sm font-semibold">
                        {activeTab.previewHeadline}
                      </span>
                      <span className="font-typewriter text-[10px] font-bold text-[#4b4b47]">
                        LOG
                      </span>
                    </div>
                    <pre className="font-typewriter mt-3 overflow-x-auto text-[11px] leading-relaxed text-[#2a2926]">
                      {activeTab.previewCode.join('\n')}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
