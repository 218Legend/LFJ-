import React from 'react';
import { ArrowUp } from 'lucide-react';
import { COMPANY } from '../data/legal';
import { linkClick } from '../utils/router';

/** Shared footer for every page except Websites, which has its own. */
export const SiteFooter: React.FC = () => (
  <footer className="font-lfj relative z-10 border-t border-white/10 bg-[#0e0b09] text-[#f6f1e8]">
    <div className="mx-auto flex w-[min(1180px,calc(100%-40px))] flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center">
      <div className="space-y-1.5">
        <div className="text-[17px] font-bold tracking-[-0.02em]">
          LFJ<span className="text-[#ff7a1a]">.</span>
          <span className="ml-1.5 font-normal text-[#b3aa9c]">Marketing</span>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-[#b3aa9c]">
          <a href="mailto:dylan@lfjmarketing.com" className="transition-colors hover:text-[#f6f1e8]">
            dylan@lfjmarketing.com
          </a>
          <a
            href="https://www.instagram.com/lfj.marketing/"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#f6f1e8]"
          >
            Instagram
          </a>
        </div>
        <p className="text-[13px] text-[#b3aa9c]">
          KVK {COMPANY.kvk}
          {COMPANY.vat && ` · VAT ${COMPANY.vat}`}
        </p>
      </div>

      <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-[#b3aa9c]">
        <a href="/#content" onClick={(e) => linkClick(e, '/#content')} className="transition-colors hover:text-[#f6f1e8]">
          Content
        </a>
        <a href="/websites" onClick={(e) => linkClick(e, '/websites')} className="transition-colors hover:text-[#f6f1e8]">
          Websites
        </a>
        <a href="/#about" onClick={(e) => linkClick(e, '/#about')} className="transition-colors hover:text-[#f6f1e8]">
          About us
        </a>
        <a href="/pricing" onClick={(e) => linkClick(e, '/pricing')} className="transition-colors hover:text-[#f6f1e8]">
          Pricing
        </a>
        <a href="/terms" onClick={(e) => linkClick(e, '/terms')} className="transition-colors hover:text-[#f6f1e8]">
          Terms
        </a>
        <a href="/privacy" onClick={(e) => linkClick(e, '/privacy')} className="transition-colors hover:text-[#f6f1e8]">
          Privacy
        </a>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex cursor-pointer items-center gap-1.5 text-[#f6f1e8] transition-opacity hover:opacity-75"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </nav>
    </div>
  </footer>
);
