import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * About us: the photo of Legend and Dylan + a short, plain intro.
 * Copy is LFJ's own wording from lfjmarketing.com/about.
 */
export const AboutSection: React.FC<{ onNavigate: (id: string) => void }> = ({ onNavigate }) => (
  <section
    id="about"
    aria-label="About us"
    className="mx-auto max-w-[1200px] px-5 pb-20 pt-16 md:px-8 md:pb-24 md:pt-24"
  >
    <div data-reveal-children className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-14">
      <figure className="md:col-span-6">
        <div className="overflow-hidden rounded-[20px] border border-white/10 bg-[#1d1915] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
          <img
            src="/images/lfj/about.webp"
            alt="Legend and Dylan, the founders of LFJ Marketing, working together at a laptop"
            loading="lazy"
            decoding="async"
            className="aspect-square w-full object-cover"
            style={{ objectPosition: "50% 62%" }}
          />
        </div>
        <figcaption className="font-typewriter mt-3 text-[11px] font-bold tracking-[0.04em] text-[#8f8676]">
          Legend &amp; Dylan, founders
        </figcaption>
      </figure>

      <div className="md:col-span-6">
        <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
          About us
        </p>
        <h2 className="font-portfolio-display mt-3 text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.05] font-medium tracking-[-0.035em] text-[#f6f1e8]">
          A small studio that{' '}
          <span className="font-editorial-serif font-normal italic tracking-[-0.01em]">ships</span>.
        </h2>

        <div className="font-portfolio-display mt-6 max-w-[46ch] space-y-4 text-[15px] leading-relaxed text-[#b3aa9c] md:text-base">
          <p>
            LFJ Marketing is deliberately small, founded by Legend and Dylan. You work
            directly with the people who write the scripts, shoot the videos and build the
            sites, not with layers of account managers.
          </p>
          <p>
            That means fewer clients, faster turnarounds, and work that sounds like you
            instead of sounding like an agency.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('vsl-apply')}
            className="font-typewriter inline-flex min-h-[46px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#ff7a1a] px-6 py-3 text-xs font-bold tracking-[0.04em] text-[#1f1b16] transition-colors hover:bg-[#e8620b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6f1e8]"
          >
            <span>Book a free strategy call</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('content')}
            className="font-typewriter min-h-[44px] cursor-pointer whitespace-nowrap px-2 py-2 text-xs font-bold tracking-[0.03em] text-[#b3aa9c] underline-offset-4 transition-colors hover:text-[#f6f1e8] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6f1e8]"
          >
            See our work
          </button>
        </div>
      </div>
    </div>
  </section>
);
