import React, { useEffect, useState } from 'react';

/**
 * Top header, copied from lfjmarketing.com: "LFJ. Marketing" wordmark, main
 * links, NL switch and the orange "Book a call" button. Transparent over the
 * hero, turns into dark glass once you scroll.
 */

const LIVE = 'https://www.lfjmarketing.com';

type NavLink = { label: string; href: string; scrollTo?: string };

const LINKS: NavLink[] = [
  { label: 'Work', href: '#motion-sequence', scrollTo: 'motion-sequence' },
  { label: 'Cases', href: '#vsl-system', scrollTo: 'vsl-system' },
  { label: 'Services', href: '#motion-sequence', scrollTo: 'motion-sequence' },
  { label: 'Process', href: '#vsl-briefing', scrollTo: 'vsl-briefing' },
  { label: 'Pricing', href: `${LIVE}/pricing` },
  { label: 'About', href: `${LIVE}/about` },
];

interface SiteHeaderProps {
  reducedMotion: boolean;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({ reducedMotion }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (event: React.MouseEvent, link: NavLink) => {
    setMenuOpen(false);
    if (!link.scrollTo) return;
    const el = document.getElementById(link.scrollTo);
    if (!el) return;
    event.preventDefault();
    el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const bookCall = (event: React.MouseEvent) => {
    setMenuOpen(false);
    const el = document.getElementById('vsl-apply');
    if (!el) return;
    event.preventDefault();
    el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <header
      className={`font-lfj fixed inset-x-0 top-0 z-[45] border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || menuOpen
          ? 'border-white/10 bg-[rgba(21,18,15,0.72)] backdrop-blur-[14px]'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] w-[min(1180px,calc(100%-40px))] items-center justify-between gap-6">
        <a
          href="/"
          aria-label="LFJ Marketing, home"
          className="whitespace-nowrap text-[18px] font-bold tracking-[-0.02em] text-[#f6f1e8] no-underline"
        >
          LFJ<span className="text-[#ff7a1a]">.</span>
          <span className="ml-1.5 font-normal text-[#b3aa9c]">Marketing</span>
        </a>

        <nav aria-label="Main" className="hidden gap-[30px] lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => go(e, link)}
              className="text-[15px] text-[#b3aa9c] no-underline transition-colors duration-150 hover:text-[#f6f1e8]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`${LIVE}/nl`}
            hrefLang="nl"
            lang="nl"
            aria-label="Nederlands"
            className="hidden px-1 py-2 text-[13px] font-semibold sm:inline tracking-[0.08em] text-[#b3aa9c] no-underline transition-colors duration-150 hover:text-[#f6f1e8]"
          >
            NL
          </a>
          <a
            href="#vsl-apply"
            onClick={bookCall}
            className="whitespace-nowrap rounded-full bg-[#ff7a1a] px-4 py-[10px] sm:px-5 sm:py-[11px] text-[14px] font-semibold text-[#1f1b16] no-underline transition-colors duration-150 hover:bg-[#e8620b]"
          >
            Book a call
          </a>
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[6px] lg:hidden"
          >
            <span
              className={`block h-[1.5px] w-5 bg-[#f6f1e8] transition-transform duration-200 ${
                menuOpen ? 'translate-y-[3.75px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-[1.5px] w-5 bg-[#f6f1e8] transition-transform duration-200 ${
                menuOpen ? '-translate-y-[3.75px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile" className="flex flex-col gap-1 px-5 pb-6 lg:hidden">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => go(e, link)}
              className="border-b border-white/10 py-3 text-[17px] text-[#f6f1e8] no-underline"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
