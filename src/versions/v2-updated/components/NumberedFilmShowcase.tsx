import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FILM_SHOWCASE_ITEMS, FilmShowcaseItem } from '../data/filmPortfolioData';

interface NumberedFilmShowcaseProps {
  onSelectFilm: (film: FilmShowcaseItem) => void;
}

export const NumberedFilmShowcase: React.FC<NumberedFilmShowcaseProps> = ({
  onSelectFilm,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFilm = FILM_SHOWCASE_ITEMS[activeIndex] ?? FILM_SHOWCASE_ITEMS[0];

  return (
    <section
      id="filmography"
      aria-label="Selected filmography showcase"
      className="relative z-10 mx-auto max-w-[1280px] px-5 py-20 md:px-8 md:py-28"
    >
      {/* Top Section Header (matching 00:12-00:17 split eyebrow + bold headline) */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-5">
          <span className="font-typewriter text-[11px] font-bold tracking-[0.12em] text-[#4b4b47] uppercase">
            Selected Filmography
          </span>
        </div>
        <div className="md:col-span-7">
          <h2 className="font-portfolio-display text-[clamp(1.85rem,3.4vw,3rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#121210] [text-wrap:balance]">
            Six films built around
            <br />
            <span className="text-[#4b4b47]">atmosphere and restraint.</span>
          </h2>
        </div>
      </div>

      {/* Two-Column Interactive Showcase */}
      <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Expandable 01-06 Numbered Film Index */}
        <div className="divide-y divide-[#121210]/12 border-y border-[#121210]/12 lg:col-span-5">
          {FILM_SHOWCASE_ITEMS.map((film, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div key={film.id} className="py-4">
                <button
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className="flex w-full cursor-pointer items-baseline gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#121210]"
                >
                  <span
                    className={`font-typewriter text-xs font-bold tabular-nums transition-colors ${
                      isActive ? 'text-[#121210]' : 'text-[#4b4b47]/70'
                    }`}
                  >
                    {film.index}
                  </span>
                  <span
                    className={`font-portfolio-display text-lg tracking-[-0.015em] transition-colors md:text-xl ${
                      isActive
                        ? 'font-semibold text-[#121210]'
                        : 'font-normal text-[#4b4b47] hover:text-[#121210]'
                    }`}
                  >
                    {film.title}
                  </span>
                </button>

                {isActive && (
                  <div className="mt-3 space-y-4 pl-8 pr-2">
                    <div className="font-typewriter flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-bold tracking-[0.04em] text-[#4b4b47] uppercase">
                      <span>{film.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{film.runtime}</span>
                      <span aria-hidden="true">·</span>
                      <span>{film.format}</span>
                    </div>
                    <p className="font-portfolio-display text-sm leading-relaxed text-[#4b4b47]">
                      {film.synopsis}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectFilm(film)}
                      className="font-typewriter inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#121210]/20 bg-[#efefe9] px-3.5 py-2 text-[11px] font-bold tracking-[0.03em] text-[#121210] transition-colors hover:bg-[#121210] hover:text-[#efefe9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210]"
                    >
                      <span>View film notes</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Column: Dynamic Preview Window + Warm Geometric Vector Panel (matching 00:12-00:17) */}
        <div className="lg:col-span-7">
          <div
            data-testid="film-showcase-preview"
            className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#121210]/15 bg-[#191917] text-[#efefe9] shadow-[0_24px_56px_rgba(18,18,16,0.12)] sm:grid-cols-12"
          >
            {/* Main Film Still & Production Workflow Timeline */}
            <div className="flex flex-col justify-between p-5 sm:col-span-8 sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3">
                  <span className="font-typewriter text-[10px] font-bold tracking-[0.08em] text-[#c7bab0] uppercase">
                    {activeFilm.index} · {activeFilm.laurel}
                  </span>
                  <span className="font-typewriter text-[10px] tabular-nums text-[#9e9d96]">
                    {activeFilm.format}
                  </span>
                </div>

                {/* Widescreen 16:9 Film Still */}
                <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[#121210]">
                  <img
                    key={activeFilm.id}
                    src={activeFilm.stillImage}
                    alt={activeFilm.stillAlt}
                    referrerPolicy="no-referrer"
                    className="aspect-[16/9] w-full object-cover transition-opacity duration-300"
                  />
                </div>
              </div>

              {/* Layered Production Workflow Cards (matching AgentMail stacked timeline) */}
              <div className="mt-5 space-y-2">
                {activeFilm.workflowSteps.map((step, sIdx) => (
                  <div
                    key={step.timecode}
                    className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#23221f] px-3.5 py-2.5"
                    style={{
                      marginLeft: `${sIdx * 8}px`,
                    }}
                  >
                    <div className="min-w-0">
                      <div className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#c7bab0] uppercase">
                        {step.label}
                      </div>
                      <div className="font-portfolio-display truncate text-xs text-[#efefe9]/90">
                        {step.detail}
                      </div>
                    </div>
                    <span className="font-typewriter shrink-0 text-[10px] tabular-nums text-[#9e9d96]">
                      {step.timecode}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Decorative Warm Geometric Wireframe Side-Panel (matching 00:12-00:17) */}
            <div className="relative hidden flex-col justify-between overflow-hidden border-l border-[#121210]/15 bg-[#cfc9be] p-5 text-[#121210] sm:col-span-4 sm:flex">
              <svg
                viewBox="0 0 220 380"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="110" cy="190" r="92" stroke="#121210" strokeWidth="0.9" />
                <ellipse
                  cx="110"
                  cy="190"
                  rx="130"
                  ry="52"
                  stroke="#121210"
                  strokeWidth="0.9"
                  transform="rotate(-32 110 190)"
                />
                <ellipse
                  cx="110"
                  cy="190"
                  rx="130"
                  ry="52"
                  stroke="#121210"
                  strokeWidth="0.9"
                  transform="rotate(32 110 190)"
                />
                <line x1="110" y1="0" x2="110" y2="380" stroke="#121210" strokeWidth="0.7" strokeDasharray="3 4" />
                <line x1="0" y1="190" x2="220" y2="190" stroke="#121210" strokeWidth="0.7" strokeDasharray="3 4" />
              </svg>

              <div className="relative z-10">
                <div className="font-typewriter text-[10px] font-bold tracking-[0.08em] text-[#4b4b47] uppercase">
                  Credits
                </div>
                <div className="mt-3 space-y-2.5">
                  {activeFilm.credits.map((credit) => (
                    <div key={credit.role}>
                      <div className="font-typewriter text-[9px] tracking-[0.06em] text-[#4b4b47] uppercase">
                        {credit.role}
                      </div>
                      <div className="font-portfolio-display text-xs font-semibold text-[#121210]">
                        {credit.name}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 border-t border-[#121210]/15 pt-3">
                <div className="font-typewriter text-[9px] font-bold tracking-[0.08em] text-[#4b4b47] uppercase">
                  Role
                </div>
                <div className="font-portfolio-display mt-0.5 text-xs font-medium text-[#121210]">
                  {activeFilm.role}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
