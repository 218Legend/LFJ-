import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import {
  PRICING_ADDONS,
  PRICING_FAQ,
  PRICING_INTRO,
  PRICING_PACKAGES,
} from '../data/pricing';
import { linkClick } from '../utils/router';
import { SiteFooter } from './SiteFooter';

const BOOK = '/#vsl-apply';
const WHATSAPP = 'https://wa.me/31638336326';

/** Pricing page (/pricing). Same look as the rest of the site. */
export const PricingPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number>(0);

  useEffect(() => {
    const prev = document.title;
    document.title = 'Pricing | LFJ Marketing';
    window.scrollTo(0, 0);
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <div className="relative z-10 min-h-screen text-[#f6f1e8]">
      <main className="mx-auto w-[min(1180px,calc(100%-40px))] pb-24 pt-[136px] md:pt-[160px]">
        {/* Intro */}
        <div className="max-w-[720px]">
          <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
            Packages
          </p>
          <h1 className="font-portfolio-display mt-3 text-[clamp(2.4rem,5vw,4rem)] leading-[1.02] font-medium tracking-[-0.04em]">
            Straight{' '}
            <span className="font-editorial-serif font-normal italic tracking-[-0.01em]">pricing</span>.
          </h1>
          <p className="font-portfolio-display mt-5 max-w-[56ch] text-[15px] leading-relaxed text-[#b3aa9c] md:text-base">
            {PRICING_INTRO}
          </p>
        </div>

        {/* Packages */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PRICING_PACKAGES.map((pkg) => (
            <article
              key={pkg.name}
              className={`relative flex flex-col rounded-[20px] border p-7 ${
                pkg.popular
                  ? 'border-[#ff7a1a]/60 bg-[#221c16] shadow-[0_30px_70px_-35px_rgba(255,122,26,0.45)]'
                  : 'border-white/10 bg-[#1b1713]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-typewriter text-[12px] font-bold tracking-[0.06em] text-[#f6f1e8] uppercase">
                  {pkg.name}
                </h2>
                {pkg.popular && (
                  <span className="font-lfj rounded-full bg-[#ff7a1a] px-2.5 py-1 text-[11px] font-semibold text-[#1f1b16]">
                    Most popular
                  </span>
                )}
              </div>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-lfj text-[13px] text-[#b3aa9c]">from</span>
                <span className="font-portfolio-display text-[44px] leading-none font-medium tracking-[-0.03em] tabular-nums">
                  {pkg.price}
                </span>
                <span className="font-lfj text-[14px] text-[#b3aa9c]">{pkg.per}</span>
              </div>
              <p className="font-portfolio-display mt-3 text-[15px] text-[#b3aa9c]">{pkg.forWho}</p>

              <ul className="mt-6 flex-1 space-y-3 border-t border-white/10 pt-6">
                {pkg.features.map((f) => (
                  <li key={f} className="font-portfolio-display flex items-start gap-3 text-[15px] text-[#f6f1e8]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#ff7a1a]" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={BOOK}
                onClick={(e) => linkClick(e, BOOK)}
                className={`font-lfj mt-8 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-5 text-[14px] font-semibold transition-colors ${
                  pkg.popular
                    ? 'bg-[#ff7a1a] text-[#1f1b16] hover:bg-[#e8620b]'
                    : 'border border-white/20 text-[#f6f1e8] hover:border-white/50'
                }`}
              >
                Get started
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        {/* Websites & ads + add-ons */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-12">
          <article className="flex flex-col justify-between rounded-[20px] border border-white/10 bg-[#1b1713] p-7 md:col-span-5">
            <div>
              <h2 className="font-typewriter text-[12px] font-bold tracking-[0.06em] uppercase">
                Websites &amp; ads
              </h2>
              <p className="font-portfolio-display mt-4 text-[22px] leading-snug font-medium tracking-[-0.02em]">
                Priced per project.
              </p>
              <p className="font-portfolio-display mt-2 text-[15px] leading-relaxed text-[#b3aa9c]">
                A new website or an ad campaign depends on what you need. We scope it with
                you on a free strategy call.
              </p>
            </div>
            <a
              href={BOOK}
              onClick={(e) => linkClick(e, BOOK)}
              className="font-lfj mt-7 inline-flex min-h-[46px] w-fit items-center gap-2 rounded-full border border-white/20 px-5 text-[14px] font-semibold text-[#f6f1e8] transition-colors hover:border-white/50"
            >
              Talk to us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>

          <article className="rounded-[20px] border border-white/10 bg-[#1b1713] p-7 md:col-span-7">
            <h2 className="font-typewriter text-[12px] font-bold tracking-[0.06em] uppercase">
              Add-ons
            </h2>
            <p className="font-portfolio-display mt-2 text-[15px] text-[#b3aa9c]">On top of any package.</p>
            <dl className="mt-5 divide-y divide-white/10 border-y border-white/10">
              {PRICING_ADDONS.map((a) => (
                <div key={a.label} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <dt className="font-portfolio-display text-[15px] text-[#f6f1e8]">{a.label}</dt>
                  <dd className="font-portfolio-display text-[15px] text-[#b3aa9c] sm:text-right">{a.price}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>

        {/* FAQ */}
        <section aria-label="Questions" className="mt-24 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#b3aa9c] uppercase">
              Questions
            </p>
            <h2 className="font-portfolio-display mt-3 text-2xl font-medium tracking-[-0.025em] md:text-3xl">
              Good to know.
            </h2>
          </div>
          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-8">
            {PRICING_FAQ.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={item.q} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f6f1e8]"
                  >
                    <span className="font-portfolio-display text-base font-medium md:text-lg">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#b3aa9c] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="font-portfolio-display mt-2.5 max-w-[64ch] pb-1 text-[15px] leading-relaxed text-[#b3aa9c]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Closing call to action */}
        <section className="mt-24 rounded-[24px] border border-white/10 bg-[#1b1713] px-7 py-12 text-center md:px-12 md:py-16">
          <h2 className="font-portfolio-display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.08] font-medium tracking-[-0.03em]">
            Let’s make something{' '}
            <span className="font-editorial-serif font-normal italic">worth watching</span>.
          </h2>
          <p className="font-portfolio-display mx-auto mt-4 max-w-[52ch] text-[15px] leading-relaxed text-[#b3aa9c] md:text-base">
            Tell us where things are stuck. Thirty minutes, no pitch deck. You leave with a
            plan whether we work together or not.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={BOOK}
              onClick={(e) => linkClick(e, BOOK)}
              className="font-lfj inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#ff7a1a] px-6 text-[15px] font-semibold text-[#1f1b16] transition-colors hover:bg-[#e8620b]"
            >
              Book a free strategy call
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="font-lfj inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 px-6 text-[15px] font-semibold text-[#f6f1e8] transition-colors hover:border-white/50"
            >
              Message us on WhatsApp
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
};
