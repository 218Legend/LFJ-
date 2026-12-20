import React from 'react';
import { ArrowLeft } from 'lucide-react';

/**
 * Shared header look, so every page (home, Social, Websites, Ads) has the same
 * header as lfjmarketing.com: dark glass bar, Space Grotesk, "LFJ. Marketing"
 * wordmark, muted links, orange pill for the main action.
 */
export const HEADER_SHELL =
  'font-lfj sticky top-0 z-40 border-b border-white/10 bg-[rgba(21,18,15,0.72)] backdrop-blur-[14px]';
export const HEADER_INNER =
  'mx-auto flex h-[56px] w-[min(1180px,calc(100%-40px))] items-center justify-between gap-6';
export const HEADER_LINK =
  'shrink-0 cursor-pointer whitespace-nowrap text-[14px] text-[#b3aa9c] transition-colors duration-150 hover:text-[#f6f1e8]';
export const HEADER_LINK_ACTIVE =
  'shrink-0 cursor-pointer whitespace-nowrap text-[14px] text-[#f6f1e8]';
export const HEADER_CTA =
  'inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-[#ff7a1a] px-4 py-[9px] text-[13px] font-semibold text-[#1f1b16] transition-colors duration-150 hover:bg-[#e8620b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6f1e8]';
export const HEADER_GHOST =
  'inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 px-4 py-[9px] text-[13px] font-medium text-[#f6f1e8] transition-colors duration-150 hover:border-white/40';
export const HEADER_ICON_BTN =
  'inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-[#f6f1e8] transition-colors duration-150 hover:border-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6f1e8]';

/** Back arrow + LFJ wordmark. Clicking it goes back to the folders. */
export const BackBrand: React.FC<{ onClick: () => void; testId?: string }> = ({
  onClick,
  testId,
}) => (
  <button
    type="button"
    data-testid={testId}
    onClick={onClick}
    aria-label="Back to folders"
    className="group inline-flex shrink-0 cursor-pointer items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f6f1e8]"
  >
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#f6f1e8] transition-colors duration-150 group-hover:border-[#ff7a1a] group-hover:text-[#ff7a1a]">
      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
    </span>
    <span className="whitespace-nowrap text-[17px] font-bold tracking-[-0.02em] text-[#f6f1e8]">
      LFJ<span className="text-[#ff7a1a]">.</span>
      <span className="ml-1.5 hidden font-normal text-[#b3aa9c] sm:inline">Marketing</span>
    </span>
  </button>
);
