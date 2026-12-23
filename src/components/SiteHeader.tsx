import React, { useEffect, useState } from 'react';
import { linkClick, useRoute } from '../utils/router';

/**
 * Top header (same look as lfjmarketing.com): "LFJ. Marketing" wordmark, main
 * links and the orange "Book a call" button. Transparent over the hero, dark
 * glass once you scroll. Every link stays on this site.
 */

type NavLink = { label: string; to: string };

// Sections live on the home page ("/#id"); Websites and Pricing are their own pages.
const LINKS: NavLink[] = [
  { label: 'Content', to: '/#content' },
  { label: 'Websites', to: '/websites' },
  { label: 'Cases', to: '/#cases' },
  { label: 'How we work', to: '/#how-we-work' },
  { label: 'Pricing', to: '/pricing' },
];

export const SiteHeader: React.FC = () => {
  const route = useRoute();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (event: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    setMenuOpen(false);
    linkClick(event, to);
  };

  const isActive = (to: string) => to === route;

  return (
    <header
      className={`font-lfj fixed inset-x-0 top-0 z-[45] border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || menuOpen || route !== '/'
          ? 'border-white/10 bg-[rgba(21,18,15,0.93)] backdrop-blur-[14px]'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] w-[min(1180px,calc(100%-40px))] items-center justify-between gap-6">
        <a
          href="/"
          onClick={(e) => {
            setMenuOpen(false);
            if (route === '/') {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              linkClick(e, '/');
            }
          }}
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
              href={link.to}
              onClick={(e) => go(e, link.to)}
              aria-current={isActive(link.to) ? 'page' : undefined}
              className={`text-[15px] no-underline transition-colors duration-150 hover:text-[#f6f1e8] ${
                isActive(link.to) ? 'text-[#f6f1e8]' : 'text-[#b3aa9c]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="/#vsl-apply"
            onClick={(e) => go(e, '/#vsl-apply')}
            className="whitespace-nowrap rounded-full bg-[#ff7a1a] px-4 py-[10px] text-[14px] font-semibold text-[#1f1b16] no-underline transition-colors duration-150 hover:bg-[#e8620b] sm:px-5 sm:py-[11px]"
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
              href={link.to}
              onClick={(e) => go(e, link.to)}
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
