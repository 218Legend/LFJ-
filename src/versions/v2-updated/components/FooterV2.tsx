import React, { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { validateNewsletterEmail } from '../utils/filmPortfolioLogic';

interface FooterV2Props {
  onOpenShowreel: () => void;
  onOpenBooking: () => void;
  onRollbackToV1: () => void;
}

export const FooterV2: React.FC<FooterV2Props> = ({
  onOpenShowreel,
  onOpenBooking,
  onRollbackToV1,
}) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const check = validateNewsletterEmail(email);
    if (!check.valid) {
      setError(check.error);
      setSubscribedEmail(null);
      return;
    }
    setError(null);
    setSubscribedEmail(email.trim());
    setEmail('');
  };

  return (
    <footer className="relative z-10 border-t border-[#121210]/15 bg-[#121210] text-[#efefe9]">
      <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-20">
        {/* Top Row: Large Brand Logo + Multi-Column Monospace Links */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand + Newsletter Column */}
          <div className="space-y-6 lg:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-3 text-[#efefe9] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#efefe9]"
            >
              <svg
                width="28"
                height="28"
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
                  stroke="#efefe9"
                  strokeWidth="1.6"
                />
                <circle cx="12" cy="12" r="3.6" stroke="#c7bab0" strokeWidth="1.5" />
                <circle cx="12" cy="12" r="1.1" fill="#efefe9" />
              </svg>
              <span className="font-portfolio-display text-2xl font-medium tracking-[-0.025em]">
                Saachi Sadhwani
              </span>
            </a>

            <p className="font-portfolio-display max-w-[38ch] text-sm leading-relaxed text-[#a8a69e]">
              Director &amp; Cinematographer working across 35mm celluloid,
              narrative cinema, and sculptural fashion film between Mumbai and
              London.
            </p>

            {/* Newsletter Signup Form */}
            <form onSubmit={handleSubmit} noValidate className="max-w-[380px] space-y-2.5 pt-2">
              <label
                htmlFor="screening-dispatch-email"
                className="font-typewriter block text-[10px] font-bold tracking-[0.1em] text-[#c7bab0] uppercase"
              >
                Screening Dispatches &amp; Festival Dates
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="screening-dispatch-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="producer@studio.com"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'newsletter-error' : undefined}
                  className="font-typewriter min-h-[42px] flex-1 rounded-lg border border-white/15 bg-[#1b1b19] px-3.5 py-2 text-xs text-[#efefe9] placeholder:text-[#7c7b74] focus:border-[#c7bab0] focus:outline-none"
                />
                <button
                  type="submit"
                  className="font-typewriter inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#c7bab0] px-4 py-2 text-[11px] font-bold tracking-[0.04em] text-[#121210] transition-colors hover:bg-[#dfddd6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efefe9]"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {error && (
                <p
                  id="newsletter-error"
                  role="alert"
                  className="font-typewriter text-[11px] text-[#e5a99c]"
                >
                  {error}
                </p>
              )}

              {subscribedEmail && (
                <p
                  role="status"
                  className="font-typewriter text-[11px] text-[#c7bab0]"
                >
                  Subscribed {subscribedEmail} to festival screening notices.
                </p>
              )}
            </form>
          </div>

          {/* Multi-Column Monospace Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-8">
            <div className="space-y-3.5">
              <div className="font-typewriter text-[10px] font-bold tracking-[0.12em] text-[#9e9d96] uppercase">
                Showcase
              </div>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="#filmography"
                    className="font-typewriter text-xs text-[#efefe9]/80 transition-colors hover:text-[#efefe9]"
                  >
                    FILMOGRAPHY
                  </a>
                </li>
                <li>
                  <a
                    href="#craft"
                    className="font-typewriter text-xs text-[#efefe9]/80 transition-colors hover:text-[#efefe9]"
                  >
                    CRAFT &amp; PROCESS
                  </a>
                </li>
                <li>
                  <a
                    href="#milestones"
                    className="font-typewriter text-xs text-[#efefe9]/80 transition-colors hover:text-[#efefe9]"
                  >
                    FESTIVAL LAURELS
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenShowreel}
                    className="font-typewriter cursor-pointer text-xs text-[#efefe9]/80 transition-colors hover:text-[#efefe9]"
                  >
                    2026 SHOWREEL
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3.5">
              <div className="font-typewriter text-[10px] font-bold tracking-[0.12em] text-[#9e9d96] uppercase">
                Technical
              </div>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="#specs"
                    className="font-typewriter text-xs text-[#efefe9]/80 transition-colors hover:text-[#efefe9]"
                  >
                    CAMERA PACKAGE
                  </a>
                </li>
                <li>
                  <a
                    href="#capabilities"
                    className="font-typewriter text-xs text-[#efefe9]/80 transition-colors hover:text-[#efefe9]"
                  >
                    CAPABILITIES
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="font-typewriter cursor-pointer text-xs text-[#efefe9]/80 transition-colors hover:text-[#efefe9]"
                  >
                    BOOK A SHOOT
                  </button>
                </li>
              </ul>
            </div>

            <div className="col-span-2 space-y-3.5 sm:col-span-1">
              <div className="font-typewriter text-[10px] font-bold tracking-[0.12em] text-[#9e9d96] uppercase">
                Direct Studio
              </div>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="mailto:studio@saachisadhwani.com"
                    className="font-typewriter break-all text-xs text-[#c7bab0] transition-opacity hover:opacity-80"
                  >
                    studio@saachisadhwani.com
                  </a>
                </li>
                <li className="font-typewriter text-[11px] text-[#9e9d96]">
                  MUMBAI · BANDRA WEST
                </li>
                <li className="font-typewriter text-[11px] text-[#9e9d96]">
                  LONDON · SOHO REPRESENTATION
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Version Control Rollback Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 md:flex-row md:items-center">
          <div className="font-typewriter flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#9e9d96]">
            <span>© 2026 Saachi Sadhwani Studio</span>
            <span aria-hidden="true">·</span>
            <span>All rights reserved</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#c7bab0]">Version 2 (Updated)</span>
          </div>

          <button
            type="button"
            onClick={onRollbackToV1}
            className="font-typewriter inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-lg border border-white/18 bg-[#1b1b19] px-3.5 py-2 text-[11px] font-bold tracking-[0.03em] text-[#efefe9] transition-colors hover:border-[#c7bab0] hover:text-[#c7bab0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efefe9]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Roll back to Version 1 (Backup)</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
