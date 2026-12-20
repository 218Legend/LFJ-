import React from 'react';
import { PARTNER_LOGOS } from '../data/filmPortfolioData';

export const PartnerLogoBar: React.FC = () => {
  return (
    <section
      aria-label="Studio and festival partners"
      className="relative z-10 mx-auto max-w-[1280px] px-5 py-8 md:px-8 md:py-12"
    >
      <div className="rounded-2xl border border-[#121210]/12 bg-[#dfddd6]/80 px-6 py-7 backdrop-blur-xs md:px-10 md:py-9">
        <div className="font-typewriter text-[10px] font-bold tracking-[0.12em] text-[#4b4b47] uppercase">
          Studios, Festivals & Production Partners
        </div>

        <div className="mt-6 grid grid-cols-2 items-center gap-x-6 gap-y-5 sm:grid-cols-4 lg:grid-cols-8">
          {PARTNER_LOGOS.map((partner, index) => (
            <div
              key={partner.id}
              className="flex items-center gap-2 text-[#121210]/75 transition-opacity hover:text-[#121210]"
            >
              {/* Minimalist custom monochrome emblem per studio/festival */}
              <svg
                width="16"
                height="16"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                {index % 4 === 0 && (
                  <>
                    <circle cx="6" cy="9" r="3.5" fill="currentColor" />
                    <circle cx="12.5" cy="9" r="3.5" stroke="currentColor" strokeWidth="1.4" />
                  </>
                )}
                {index % 4 === 1 && (
                  <rect
                    x="2.5"
                    y="3.5"
                    width="13"
                    height="11"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                )}
                {index % 4 === 2 && (
                  <path
                    d="M9 2.5L15.5 14.5H2.5L9 2.5Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                )}
                {index % 4 === 3 && (
                  <>
                    <rect x="3" y="3" width="5" height="5" fill="currentColor" />
                    <rect x="10" y="10" width="5" height="5" fill="currentColor" />
                    <rect x="10" y="3" width="5" height="5" stroke="currentColor" strokeWidth="1.3" />
                  </>
                )}
              </svg>
              <span className="font-portfolio-display truncate text-xs font-semibold tracking-[0.04em] uppercase">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
