import React from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Bold,
  Check,
  Clipboard,
  Copy,
  Grid2x2,
  Italic,
  PaintBucket,
  Redo2,
  Save,
  Scissors,
  Underline,
  Undo2,
  WrapText,
  X,
} from 'lucide-react';
import type { ActiveExcelState } from '../utils/adsHopscotchChoreography';

interface AdsExcelChromeProps {
  activeExcel: ActiveExcelState;
  onClose: () => void;
  onJumpToBridge: () => void;
  onJumpToTop: () => void;
}

const RIBBON_TABS = [
  'File',
  'Home',
  'Insert',
  'Draw',
  'Page Layout',
  'Formulas',
  'Data',
  'Review',
  'View',
  'Add-Ins',
];

export const AdsExcelChrome: React.FC<AdsExcelChromeProps> = ({
  activeExcel,
  onClose,
  onJumpToBridge,
  onJumpToTop,
}) => {
  return (
    <header
      aria-label="Spreadsheet toolbar"
      className="sticky top-0 z-40 w-full select-none border-b border-[#bfbfbf] bg-[#f3f3f3] text-[#1f1f1f] shadow-[0_2px_10px_rgba(0,0,0,0.06)]"
    >
      {/* Row 1: Authentic Excel Forest Green Titlebar (#217346) */}
      <div className="flex h-9 items-center justify-between gap-2 bg-[#217346] px-2.5 text-white sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back to Portfolio Folders"
            className="inline-flex min-h-[30px] cursor-pointer items-center gap-1.5 rounded-[3px] px-2 py-1 text-[11px] font-semibold tracking-[0.01em] text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Back to Folders</span>
          </button>

          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-white/25 sm:inline-block"
          />

          {/* Authentic Autosave On toggle + Quick Access Icons */}
          <div className="hidden items-center gap-2 sm:flex">
            <span className="text-[11px] font-medium text-white/90">
              Autosave
            </span>
            <span
              aria-hidden="true"
              className="inline-flex h-[18px] w-10 items-center justify-between rounded-full bg-white px-1.5 text-[9.5px] font-bold text-[#217346]"
            >
              <span>On</span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#217346]" />
            </span>
            <Save className="ml-1 h-3.5 w-3.5 text-white/85" aria-hidden="true" />
            <Undo2 className="h-3.5 w-3.5 text-white/75" aria-hidden="true" />
            <Redo2 className="h-3.5 w-3.5 text-white/60" aria-hidden="true" />
          </div>
        </div>

        {/* Center Workbook Title */}
        <div className="hidden truncate text-[11.5px] font-medium tracking-[0.01em] text-white/90 lg:block">
          Ads_Hopscotch_2026.xlsx — Saved
        </div>

        {/* Right Compact Navigation Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onJumpToBridge}
            className="inline-flex min-h-[28px] cursor-pointer items-center gap-1 rounded-[3px] bg-white/12 px-2 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-white/22 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
          >
            <span>Client Results</span>
            <ArrowDown className="h-3 w-3" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onJumpToTop}
            aria-label="Scroll back to cell A1"
            className="hidden min-h-[28px] cursor-pointer items-center gap-1 rounded-[3px] px-2 py-1 text-[11px] font-medium text-white/85 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white sm:inline-flex"
          >
            <span>A1</span>
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Row 2: Ribbon Tabs Strip (Desktop only to keep mobile sticky header slim) */}
      <div
        aria-hidden="true"
        className="hidden h-6 items-end gap-0.5 bg-[#217346] px-3 text-[11.5px] md:flex"
      >
        {RIBBON_TABS.map((tab) => {
          const isHome = tab === 'Home';
          return (
            <span
              key={tab}
              className={
                isHome
                  ? 'rounded-t-[2px] bg-[#f3f3f3] px-3.5 py-0.5 font-semibold text-[#217346]'
                  : 'px-3 py-0.5 font-normal text-white/85'
              }
            >
              {tab}
            </span>
          );
        })}
      </div>

      {/* Row 3: Authentic Compact Home Ribbon Toolbar (Desktop only) */}
      <div
        aria-hidden="true"
        className="hidden h-[56px] items-stretch border-b border-[#d4d4d4] bg-[#f3f3f3] px-3 py-1 text-[10.5px] text-[#3a3a3a] md:flex"
      >
        {/* Clipboard Group */}
        <div className="flex items-center gap-2.5 border-r border-[#d4d4d4] pr-3.5">
          <div className="flex flex-col items-center justify-center gap-0.5 px-1">
            <Clipboard className="h-5 w-5 text-[#5c5c5c]" strokeWidth={1.6} />
            <span className="text-[9.5px] text-[#555]">Paste</span>
          </div>
          <div className="flex flex-col justify-center gap-0.5 text-[10px] leading-tight text-[#444]">
            <span className="inline-flex items-center gap-1.5">
              <Scissors className="h-3 w-3 text-[#666]" /> Cut
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Copy className="h-3 w-3 text-[#666]" /> Copy
            </span>
            <span className="text-[#666]">Format Painter</span>
          </div>
        </div>

        {/* Font Group */}
        <div className="flex flex-col justify-between border-r border-[#d4d4d4] px-3.5">
          <div className="flex items-center gap-1">
            <span className="flex h-5 w-24 items-center justify-between border border-[#c8c8c8] bg-white px-1.5 text-[10.5px] text-[#222]">
              <span>Calibri</span>
              <span className="text-[8px] text-[#777]">▾</span>
            </span>
            <span className="flex h-5 w-10 items-center justify-between border border-[#c8c8c8] bg-white px-1.5 text-[10.5px] text-[#222]">
              <span>11</span>
              <span className="text-[8px] text-[#777]">▾</span>
            </span>
            <span className="px-1 text-[11px] font-medium text-[#333]">A^</span>
            <span className="px-0.5 text-[9.5px] font-medium text-[#555]">Aˇ</span>
          </div>
          <div className="flex items-center gap-2.5 pt-0.5 text-[#333]">
            <Bold className="h-3.5 w-3.5" strokeWidth={2.3} />
            <Italic className="h-3.5 w-3.5" strokeWidth={1.8} />
            <Underline className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span className="h-3.5 w-px bg-[#d4d4d4]" />
            <Grid2x2 className="h-3.5 w-3.5 text-[#333]" strokeWidth={1.6} />
            <span className="inline-flex flex-col items-center">
              <PaintBucket className="h-3 w-3 text-[#444]" />
              <span className="mt-0.5 h-[2.5px] w-3.5 bg-[#f4d03f]" />
            </span>
            <span className="inline-flex flex-col items-center leading-none">
              <span className="text-[11px] font-bold text-[#222]">A</span>
              <span className="h-[2.5px] w-3.5 bg-[#c0392b]" />
            </span>
          </div>
        </div>

        {/* Alignment Group */}
        <div className="flex items-center gap-3 border-r border-[#d4d4d4] px-3.5">
          <div className="flex flex-col justify-between gap-1.5">
            <div className="flex items-center gap-1.5 text-[#555]">
              <AlignLeft className="h-3.5 w-3.5" />
              <AlignCenter className="h-3.5 w-3.5" />
              <AlignRight className="h-3.5 w-3.5" />
            </div>
            <div className="flex items-center gap-1.5 text-[#333]">
              <AlignLeft className="h-3.5 w-3.5" />
              <AlignCenter className="h-3.5 w-3.5 rounded-[2px] bg-[#dcdcdc] p-0.5" />
              <AlignRight className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="flex flex-col justify-center gap-1 text-[10px] text-[#333]">
            <span className="inline-flex items-center gap-1.5">
              <WrapText className="h-3.5 w-3.5 text-[#4b6a88]" />
              <span>Wrap Text</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#b7d3c2] bg-[#e2efe7] px-1.5 py-0.5 font-medium text-[#1b5e39]">
              <Grid2x2 className="h-3 w-3" />
              <span>Merge &amp; Center</span>
            </span>
          </div>
        </div>

        {/* Deadpan Portfolio Sheet Summary */}
        <div className="ml-auto hidden items-center gap-5 px-3 text-[10.5px] text-[#555] lg:flex">
          <div className="flex flex-col">
            <span className="text-[9px] tracking-[0.04em] text-[#777] uppercase">
              Avg. Blended ROAS
            </span>
            <span className="font-semibold tabular-nums text-[#1f1f1f]">
              5.0× across 7 campaigns
            </span>
          </div>
          <span className="h-7 w-px bg-[#d4d4d4]" />
          <div className="flex flex-col">
            <span className="text-[9px] tracking-[0.04em] text-[#777] uppercase">
              Sheet Mode
            </span>
            <span className="font-semibold text-[#217346]">
              Hopscotch Bridge · Scroll ↓
            </span>
          </div>
        </div>
      </div>

      {/* Row 4: Live Interactive Excel Formula Bar */}
      <div className="flex h-7 items-center border-b border-[#c8c8c8] bg-white text-[11.5px]">
        {/* Active Cell Name Box */}
        <div
          data-testid="excel-name-box"
          className="flex h-full w-20 shrink-0 items-center justify-between border-r border-[#d4d4d4] px-2 font-mono text-[11px] font-semibold text-[#1f1f1f] sm:w-28 sm:px-2.5"
        >
          <span className="truncate">{activeExcel.cellRef}</span>
          <span aria-hidden="true" className="text-[9px] text-[#888]">
            ▾
          </span>
        </div>

        {/* × ✓ fx Icons */}
        <div
          aria-hidden="true"
          className="hidden h-full items-center gap-2 border-r border-[#d4d4d4] px-2.5 text-[#777] sm:flex"
        >
          <X className="h-3 w-3 opacity-60" />
          <Check className="h-3 w-3 opacity-60" />
          <span className="font-serif text-[13px] italic font-semibold text-[#333]">
            fx
          </span>
        </div>

        {/* Live Formula Readout */}
        <div
          data-testid="excel-formula-bar"
          className="min-w-0 flex-1 truncate px-2.5 font-mono text-[11px] text-[#222] sm:px-3 sm:text-[11.5px]"
        >
          {activeExcel.formula}
        </div>
      </div>
    </header>
  );
};
