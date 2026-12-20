import React, { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import {
  CAPABILITIES,
  CapabilityItem,
  PRODUCTION_BRIEF_TEMPLATE,
} from '../data/filmPortfolioData';

interface CapabilitiesAndCTAProps {
  onOpenBooking: (defaultType?: string) => void;
  onOpenShowreel: () => void;
}

const CapabilityWireframe: React.FC<{ motif: CapabilityItem['motif'] }> = ({
  motif,
}) => {
  if (motif === 'orbit') {
    return (
      <svg
        viewBox="0 0 320 200"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-6 h-48 w-64 opacity-45"
      >
        <ellipse
          cx="205"
          cy="86"
          rx="120"
          ry="44"
          stroke="#121210"
          strokeOpacity="0.28"
          strokeWidth="1"
          transform="rotate(-22 205 86)"
        />
        <ellipse
          cx="205"
          cy="86"
          rx="86"
          ry="30"
          stroke="#121210"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="3 5"
          transform="rotate(-22 205 86)"
        />
        <circle cx="116" cy="118" r="3.5" fill="#c7bab0" stroke="#121210" strokeWidth="1" />
        <circle cx="242" cy="48" r="3" fill="#121210" />
      </svg>
    );
  }

  if (motif === 'nodes') {
    return (
      <svg
        viewBox="0 0 320 200"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-4 h-48 w-64 opacity-45"
      >
        <path
          d="M90 150C140 120 175 64 275 44"
          stroke="#121210"
          strokeOpacity="0.26"
          strokeWidth="1"
        />
        <path
          d="M124 166C184 114 218 96 296 96"
          stroke="#121210"
          strokeOpacity="0.2"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <circle cx="170" cy="96" r="28" stroke="#121210" strokeOpacity="0.2" strokeWidth="1" />
        <circle cx="170" cy="96" r="4" fill="#121210" />
        <circle cx="250" cy="52" r="3.5" fill="#c7bab0" stroke="#121210" strokeWidth="1" />
        <circle cx="128" cy="128" r="3" fill="#121210" fillOpacity="0.6" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute -right-8 -top-6 h-48 w-64 opacity-45"
    >
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M${65 + i * 18} ${165 - i * 16}Q${175} ${70 - i * 8} ${300} ${105 - i * 14}`}
          stroke="#121210"
          strokeOpacity={0.26 - i * 0.04}
          strokeWidth="1"
          strokeDasharray={i % 2 === 1 ? '3 5' : undefined}
        />
      ))}
      <circle cx="215" cy="92" r="3.5" fill="#c7bab0" stroke="#121210" strokeWidth="1" />
    </svg>
  );
};

export const CapabilitiesAndCTA: React.FC<CapabilitiesAndCTAProps> = ({
  onOpenBooking,
  onOpenShowreel,
}) => {
  const [copiedBrief, setCopiedBrief] = useState(false);

  const briefLines = PRODUCTION_BRIEF_TEMPLATE.split('\n');

  const handleCopyBrief = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PRODUCTION_BRIEF_TEMPLATE).catch(() => {});
    }
    setCopiedBrief(true);
    window.setTimeout(() => setCopiedBrief(false), 1800);
  };

  return (
    <div className="relative z-10">
      {/* Section 9: Three-Column Capabilities Grid */}
      <section
        id="capabilities"
        aria-label="Production capabilities and control"
        className="relative mx-auto max-w-[1280px] overflow-hidden px-5 py-20 md:px-8 md:py-28"
      >
        {/* Subtle Top-Right Dotted Globe-Arc Motif */}
        <svg
          viewBox="0 0 560 280"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-6 hidden w-[460px] opacity-60 lg:block"
        >
          {[0, 1, 2, 3].map((ring) => (
            <ellipse
              key={ring}
              cx="360"
              cy="195"
              rx={220 - ring * 34}
              ry={115 - ring * 18}
              stroke="#121210"
              strokeOpacity={0.14 - ring * 0.02}
              strokeWidth="1"
              strokeDasharray="3 6"
            />
          ))}
          <circle cx="236" cy="112" r="3" fill="#121210" fillOpacity="0.65" />
          <circle cx="430" cy="94" r="4" fill="#c7bab0" stroke="#121210" strokeWidth="1" />
        </svg>

        <div className="relative z-10 max-w-[540px]">
          <span className="font-typewriter text-[11px] font-bold tracking-[0.12em] text-[#4b4b47] uppercase">
            Production &amp; Control
          </span>
          <h2 className="font-portfolio-display mt-3 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[#121210] [text-wrap:balance]">
            Vision needs discipline.
          </h2>
          <p className="font-portfolio-display mt-4 text-base leading-relaxed text-[#4b4b47]">
            Every commission moves through a unified directorial pipeline—from
            early treatment studies and optical tests to final theatrical DCP
            delivery.
          </p>
        </div>

        {/* Three Equal Elevated Capability Cards */}
        <div className="relative z-10 mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CAPABILITIES.map((item, idx) => (
            <article
              key={item.id}
              className="relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-2xl border border-[#121210]/14 bg-[#efefe9] p-6 shadow-[0_14px_34px_rgba(18,18,16,0.06)] transition-transform duration-300 hover:-translate-y-0.5 md:p-7"
            >
              <CapabilityWireframe motif={item.motif} />

              <div className="relative z-10">
                <span className="font-typewriter text-[11px] font-bold tracking-[0.08em] text-[#4b4b47]">
                  0{idx + 1}
                </span>
                <h3 className="font-portfolio-display mt-4 text-xl font-semibold tracking-[-0.02em] text-[#121210]">
                  {item.title}
                </h3>
                <p className="font-portfolio-display mt-3 text-sm leading-relaxed text-[#4b4b47]">
                  {item.description}
                </p>
              </div>

              <div className="relative z-10 mt-8 border-t border-[#121210]/12 pt-4">
                <div className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#4b4b47] uppercase">
                  Deliverables
                </div>
                <div className="font-typewriter mt-1 text-xs font-bold text-[#121210]">
                  {item.deliverable}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom-Left CTAs */}
        <div className="relative z-10 mt-10 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenBooking('Narrative Film')}
            className="font-typewriter inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#121210] px-4 py-2.5 text-[11px] font-bold tracking-[0.04em] text-[#efefe9] transition-colors hover:bg-[#2a2926] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210]"
          >
            <span>Book Production</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onOpenShowreel}
            className="font-typewriter inline-flex min-h-[42px] cursor-pointer items-center rounded-lg border border-[#121210]/20 bg-[#efefe9] px-4 py-2.5 text-[11px] font-bold tracking-[0.04em] text-[#121210] transition-colors hover:bg-[#dfddd6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210]"
          >
            Watch Showreel
          </button>
        </div>
      </section>

      {/* Section 10: High-Contrast Bottom CTA Banner */}
      <section
        aria-label="Start your next film production"
        className="mx-auto max-w-[1280px] px-5 pb-24 pt-6 md:px-8 md:pb-28"
      >
        <div className="relative overflow-hidden rounded-3xl border border-[#121210]/16 bg-[#efefe9] p-7 shadow-[0_24px_60px_rgba(18,18,16,0.09)] md:p-12">
          {/* Geometric Wireframe Grid Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(18,18,16,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(18,18,16,0.07) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left: Floating Dark Production Brief / Call-Sheet Preview Card */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#121210]/25 bg-[#191917] text-[#efefe9] shadow-[0_26px_64px_rgba(18,18,16,0.24)]">
                <div className="flex items-center justify-between border-b border-white/10 bg-[#141412] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="font-typewriter text-[10px] font-bold tracking-[0.08em] text-[#c7bab0] uppercase">
                      CALL_SHEET_2026.TXT
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    aria-label="Copy production brief template"
                    className="font-typewriter inline-flex cursor-pointer items-center gap-1.5 rounded px-2 py-1 text-[10px] font-bold text-[#c7bab0] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efefe9]"
                  >
                    {copiedBrief ? (
                      <>
                        <Check className="h-3 w-3" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy Brief</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-5 sm:p-6">
                  <pre className="font-typewriter overflow-x-auto text-xs leading-7 text-[#efefe9]/90">
                    {briefLines.map((line, index) => (
                      <div key={index} className="flex gap-4">
                        <span className="select-none tabular-nums text-[#9e9d96]/55">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{line}</span>
                      </div>
                    ))}
                  </pre>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                    <span className="font-typewriter text-[10px] tracking-[0.06em] text-[#9e9d96] uppercase">
                      AVAILABILITY · Q2–Q4 2026
                    </span>
                    <span className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#c7bab0] uppercase">
                      MUMBAI · LONDON · TRAVEL
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Bold CTA Headline & Booking Actions */}
            <div className="space-y-5 lg:col-span-6 lg:pl-4">
              <span className="font-typewriter text-[11px] font-bold tracking-[0.12em] text-[#4b4b47] uppercase">
                2026–2027 Production Slate
              </span>
              <h2 className="font-portfolio-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[#121210] [text-wrap:balance]">
                Start your next
                <br />
                <span className="text-[#4b4b47]">production.</span>
              </h2>
              <p className="font-portfolio-display max-w-[44ch] text-base leading-relaxed text-[#4b4b47]">
                Available for narrative features, art-house shorts, fashion
                campaigns, and international cinematography collaborations.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenBooking('Narrative Film')}
                  className="font-typewriter inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#121210] px-5 py-2.5 text-xs font-bold tracking-[0.04em] text-[#efefe9] transition-colors hover:bg-[#2a2926] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210]"
                >
                  <span>Book a Project</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenShowreel}
                  className="font-typewriter inline-flex min-h-[44px] cursor-pointer items-center rounded-lg border border-[#121210]/22 bg-[#dfddd6] px-5 py-2.5 text-xs font-bold tracking-[0.04em] text-[#121210] transition-colors hover:bg-[#cfc9be] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210]"
                >
                  Watch Showreel
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
