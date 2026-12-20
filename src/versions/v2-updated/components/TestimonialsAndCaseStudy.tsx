import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  FILM_SHOWCASE_ITEMS,
  FLAGSHIP_CASE_STUDY,
  FilmShowcaseItem,
  TESTIMONIALS,
} from '../data/filmPortfolioData';

interface TestimonialsAndCaseStudyProps {
  onOpenFilmCaseStudy: (film: FilmShowcaseItem) => void;
}

export const TestimonialsAndCaseStudy: React.FC<TestimonialsAndCaseStudyProps> = ({
  onOpenFilmCaseStudy,
}) => {
  const openFilmById = (filmId: string) => {
    const found =
      FILM_SHOWCASE_ITEMS.find((item) => item.id === filmId) ?? FILM_SHOWCASE_ITEMS[0];
    onOpenFilmCaseStudy(found);
  };

  return (
    <section
      aria-label="Producer testimonials and flagship case study"
      className="relative z-10 mx-auto max-w-[1280px] px-5 py-20 md:px-8 md:py-28"
    >
      {/* Two Staggered Floating Quote Cards (matching 00:29-00:32) */}
      <div className="space-y-8">
        {TESTIMONIALS.map((item, idx) => {
          const isDark = item.theme === 'dark';
          return (
            <div
              key={item.id}
              className={`grid grid-cols-1 items-stretch gap-3 md:max-w-[780px] md:grid-cols-12 ${
                idx === 1 ? 'md:ml-auto' : ''
              }`}
            >
              {/* Producer / Studio Identity Block */}
              <div
                className={`flex flex-col justify-between rounded-2xl border p-6 md:col-span-4 ${
                  isDark
                    ? 'border-[#121210]/25 bg-[#191917] text-[#efefe9]'
                    : 'border-[#121210]/14 bg-[#efefe9] text-[#121210]'
                }`}
              >
                <div className="font-portfolio-display text-sm font-semibold tracking-[0.06em] uppercase">
                  {item.studio}
                </div>

                <div className="mt-8 flex items-center gap-3">
                  <div
                    className={`font-typewriter flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                      isDark
                        ? 'border-white/20 bg-[#2a2926] text-[#c7bab0]'
                        : 'border-[#121210]/15 bg-[#dfddd6] text-[#121210]'
                    }`}
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="font-portfolio-display truncate text-sm font-semibold">
                      {item.author}
                    </div>
                    <div
                      className={`font-typewriter truncate text-[10px] ${
                        isDark ? 'text-[#efefe9]/65' : 'text-[#4b4b47]'
                      }`}
                    >
                      {item.role}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quote + Story CTA Block */}
              <div
                className={`flex flex-col justify-between rounded-2xl border p-6 md:col-span-8 md:p-7 ${
                  isDark
                    ? 'border-[#121210]/25 bg-[#191917] text-[#efefe9]'
                    : 'border-[#121210]/14 bg-[#efefe9] text-[#121210]'
                }`}
              >
                <blockquote className="font-portfolio-display text-base leading-relaxed md:text-lg">
                  {item.quote}
                </blockquote>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => openFilmById(item.filmRef)}
                    className={`font-typewriter inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-[11px] font-bold tracking-[0.03em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210] ${
                      isDark
                        ? 'border-white/20 bg-white/5 text-[#efefe9] hover:bg-white/15'
                        : 'border-[#121210]/18 bg-[#dfddd6] text-[#121210] hover:bg-[#121210] hover:text-[#efefe9]'
                    }`}
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full-Width Highlighted Flagship Film Banner (matching 00:29-00:33 bottom banner) */}
      <div className="mt-10 rounded-2xl border border-[#121210]/18 bg-[#c7bab0] p-7 text-[#121210] shadow-[0_18px_46px_rgba(18,18,16,0.08)] md:p-10">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-3">
            <div className="font-typewriter text-[10px] font-bold tracking-[0.12em] text-[#121210]/75 uppercase">
              {FLAGSHIP_CASE_STUDY.eyebrow}
            </div>
            <button
              type="button"
              onClick={() => openFilmById(FLAGSHIP_CASE_STUDY.filmId)}
              className="font-typewriter inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#121210]/25 bg-[#efefe9] px-4 py-2 text-[11px] font-bold tracking-[0.03em] text-[#121210] transition-colors hover:bg-[#121210] hover:text-[#efefe9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210]"
            >
              <span>Read Film Study</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-6">
            <p className="font-portfolio-display text-lg leading-snug font-medium tracking-[-0.015em] text-[#121210] md:text-2xl">
              {FLAGSHIP_CASE_STUDY.headline}
            </p>
          </div>

          <div className="flex items-center lg:col-span-3 lg:justify-end">
            <span className="font-portfolio-display text-xl font-semibold tracking-[0.08em] text-[#121210] uppercase">
              {FLAGSHIP_CASE_STUDY.studio}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
