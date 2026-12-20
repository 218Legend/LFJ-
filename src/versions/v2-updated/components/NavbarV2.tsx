import React, { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

interface NavbarV2Props {
  onOpenShowreel: () => void;
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { label: 'FILMS', href: '#filmography' },
  { label: 'CRAFT', href: '#craft' },
  { label: 'MILESTONES', href: '#milestones' },
  { label: 'SPECS', href: '#specs' },
  { label: 'CAPABILITIES', href: '#capabilities' },
];

export const NavbarV2: React.FC<NavbarV2Props> = ({
  onOpenShowreel,
  onOpenBooking,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#121210]/10 bg-[#e8e8e4]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-5 md:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#121210] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#121210]"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="2.5"
              y="4.5"
              width="19"
              height="15"
              rx="2"
              stroke="#121210"
              strokeWidth="1.75"
            />
            <circle cx="12" cy="12" r="3.6" stroke="#121210" strokeWidth="1.6" />
            <circle cx="12" cy="12" r="1.1" fill="#121210" />
          </svg>
          <span className="font-portfolio-display text-base font-semibold tracking-[-0.02em]">
            Saachi Sadhwani
          </span>
        </a>

        {/* Zone 2: Center Uppercase Monospace Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-typewriter shrink-0 whitespace-nowrap text-[11px] font-bold tracking-[0.09em] text-[#4b4b47] uppercase transition-colors hover:text-[#121210] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#121210]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Two Rounded CTA Buttons (Secondary + Primary) */}
        <div className="hidden shrink-0 items-center gap-2.5 sm:flex">
          <button
            type="button"
            onClick={onOpenShowreel}
            className="font-typewriter inline-flex min-h-[38px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-lg border border-[#121210]/18 bg-[#efefe9] px-4 py-2 text-[11px] font-bold tracking-[0.04em] text-[#121210] transition-colors hover:bg-[#dfddd6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210]"
          >
            Showreel
          </button>
          <button
            type="button"
            onClick={onOpenBooking}
            className="font-typewriter inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#121210] px-4 py-2 text-[11px] font-bold tracking-[0.04em] text-[#efefe9] transition-colors hover:bg-[#2a2926] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210]"
          >
            <span>Book a Shoot</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-[#121210]/15 bg-[#efefe9] text-[#121210] lg:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#121210]/10 bg-[#e8e8e4] px-5 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-typewriter min-h-[44px] py-2.5 text-xs font-bold tracking-[0.08em] text-[#121210] uppercase"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex flex-wrap gap-2.5 border-t border-[#121210]/10 pt-3 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenShowreel();
              }}
              className="font-typewriter min-h-[44px] flex-1 cursor-pointer rounded-lg border border-[#121210]/20 bg-[#efefe9] px-4 py-2 text-xs font-bold text-[#121210]"
            >
              Showreel
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="font-typewriter min-h-[44px] flex-1 cursor-pointer rounded-lg bg-[#121210] px-4 py-2 text-xs font-bold text-[#efefe9]"
            >
              Book a Shoot
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
