import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { SPEC_VIEWER_TABS } from '../data/filmPortfolioData';

interface InteractiveSpecViewerProps {
  onOpenBooking: () => void;
  onOpenShowreel: () => void;
}

export const InteractiveSpecViewer: React.FC<InteractiveSpecViewerProps> = ({
  onOpenBooking,
  onOpenShowreel,
}) => {
  const [activeTabId, setActiveTabId] = useState(SPEC_VIEWER_TABS[0].id);
  const [copied, setCopied] = useState(false);

  const activeTab =
    SPEC_VIEWER_TABS.find((tab) => tab.id === activeTabId) ?? SPEC_VIEWER_TABS[0];

  const handleCopy = () => {
    const content = `${activeTab.filename}\n${activeTab.command}\n\n${activeTab.lines.join('\n')}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(content).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="specs"
      aria-label="Technical camera and production specifications"
      className="relative z-10 mx-auto max-w-[1280px] px-5 py-20 md:px-8 md:py-28"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left Column: Headline + Two Action Buttons */}
        <div className="space-y-6 lg:col-span-4">
          <h2 className="font-portfolio-display text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#121210] [text-wrap:balance]">
            Every frame begins
            <br />
            <span className="text-[#4b4b47]">with optical precision.</span>
          </h2>
          <p className="font-portfolio-display text-sm leading-relaxed text-[#4b4b47] md:text-base">
            Inspect standard camera packages, 35mm Kodak lab workflows, lighting
            diagrams, and shotlist methodology prepared for international sets.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenBooking}
              className="font-typewriter inline-flex min-h-[40px] cursor-pointer items-center rounded-lg bg-[#121210] px-4 py-2 text-[11px] font-bold tracking-[0.03em] text-[#efefe9] transition-colors hover:bg-[#2a2926] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210]"
            >
              Request Technical Rider
            </button>
            <button
              type="button"
              onClick={onOpenShowreel}
              className="font-typewriter inline-flex min-h-[40px] cursor-pointer items-center rounded-lg border border-[#121210]/20 bg-[#efefe9] px-4 py-2 text-[11px] font-bold tracking-[0.03em] text-[#121210] transition-colors hover:bg-[#dfddd6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210]"
            >
              Watch Optical Tests
            </button>
          </div>
        </div>

        {/* Right Column: Dotted-Grid Framed Tabbed Spec Terminal (matching 00:34-00:38) */}
        <div className="lg:col-span-8">
          <div
            className="rounded-2xl border border-[#121210]/14 bg-[#dfddd6] p-4 sm:p-7"
            style={{
              backgroundImage:
                'radial-gradient(rgba(18,18,16,0.16) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          >
            <div className="overflow-hidden rounded-xl border border-[#121210]/25 bg-[#191917] text-[#efefe9] shadow-[0_24px_56px_rgba(18,18,16,0.22)]">
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>
                <span className="font-typewriter text-[10px] tracking-[0.05em] text-[#9e9d96]">
                  {activeTab.filename}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label={`Copy ${activeTab.label} specifications`}
                  className="font-typewriter inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-[10px] font-bold text-[#c7bab0] transition-colors hover:bg-white/10"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Spec Tabs Row */}
              <div
                role="tablist"
                aria-label="Film specification tabs"
                className="flex flex-wrap gap-1 border-b border-white/10 bg-[#141412] px-4 py-2.5"
              >
                {SPEC_VIEWER_TABS.map((tab) => {
                  const isSelected = tab.id === activeTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`font-typewriter cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-[11px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efefe9] ${
                        isSelected
                          ? 'bg-[#c7bab0] text-[#121210]'
                          : 'text-[#efefe9]/65 hover:bg-white/10 hover:text-[#efefe9]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Command Header Line */}
              <div className="flex items-center justify-between border-b border-white/10 bg-[#201f1d] px-5 py-3">
                <span className="font-typewriter text-[11px] font-bold tracking-[0.05em] text-[#c7bab0]">
                  $ {activeTab.command}
                </span>
              </div>

              {/* Spec Body Lines */}
              <div role="tabpanel" className="p-5 sm:p-6">
                <pre className="font-typewriter overflow-x-auto text-xs leading-7 text-[#efefe9]/90">
                  {activeTab.lines.map((line, i) => (
                    <div key={i} className="flex gap-4">
                      <span className="select-none tabular-nums text-[#9e9d96]/55">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{line}</span>
                    </div>
                  ))}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
