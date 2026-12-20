import React, { useEffect, useMemo, useState } from 'react';
import {
  Captions,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { VSL_CHAPTERS } from '../data/vslData';
import {
  VSL_TOTAL_DURATION_SEC,
  computeVslProgressPercent,
  formatVslClock,
  resolveActiveChapterIndex,
} from '../utils/vslLogic';

interface VslVideoTheaterProps {
  reducedMotion: boolean;
}

const SPEED_OPTIONS = [1, 1.25, 1.5] as const;

export const VslVideoTheater: React.FC<VslVideoTheaterProps> = ({
  reducedMotion,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSec, setCurrentSec] = useState(0);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  const playbackRate = SPEED_OPTIONS[speedIndex];

  useEffect(() => {
    if (!isPlaying) return;
    const tickMs = 200;
    const timer = window.setInterval(() => {
      setCurrentSec((prev) => {
        const next = prev + (tickMs / 1000) * playbackRate;
        if (next >= VSL_TOTAL_DURATION_SEC) {
          setIsPlaying(false);
          return VSL_TOTAL_DURATION_SEC;
        }
        return next;
      });
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [isPlaying, playbackRate]);

  const activeChapterIdx = useMemo(
    () => resolveActiveChapterIndex(currentSec, VSL_CHAPTERS),
    [currentSec]
  );

  const activeChapter = VSL_CHAPTERS[activeChapterIdx] ?? VSL_CHAPTERS[0];
  const progressPercent = computeVslProgressPercent(currentSec);
  const isFinished = currentSec >= VSL_TOTAL_DURATION_SEC;

  const togglePlay = () => {
    if (isFinished) {
      setCurrentSec(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((playing) => !playing);
  };

  const jumpToChapter = (startSec: number) => {
    setCurrentSec(startSec);
    setIsPlaying(true);
  };

  const handleScrub = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextSec = Number(event.target.value);
    setCurrentSec(nextSec);
  };

  const cycleSpeed = () => {
    setSpeedIndex((prev) => (prev + 1) % SPEED_OPTIONS.length);
  };

  return (
    <div
      data-testid="vsl-video-theater"
      data-playing={isPlaying ? 'true' : 'false'}
      data-chapter={activeChapter.id}
      className="mx-auto w-full max-w-[920px]"
    >
      {/* 16:9 Cinema Screening Frame */}
      <div className="overflow-hidden rounded-xl border border-[#121210]/18 bg-[#121210] text-[#efefe9] shadow-[0_28px_72px_rgba(18,18,16,0.18)]">
        {/* Top Film-Plate Header Strip */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#181816] px-4 py-2.5 sm:px-5">
          <span className="font-typewriter truncate text-[10px] font-bold tracking-[0.06em] text-[#c7bab0] uppercase sm:text-[11px]">
            {activeChapter.sceneLabel}
          </span>
          <span className="font-typewriter shrink-0 text-[10px] font-bold tabular-nums tracking-[0.06em] text-[#a8a69e] sm:text-[11px]">
            {formatVslClock(currentSec)} / {formatVslClock(VSL_TOTAL_DURATION_SEC)}
          </span>
        </div>

        {/* Visual Frame & Overlay Play Surface */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#121210]">
          <img
            key={activeChapter.id}
            src={activeChapter.stillImage}
            alt={activeChapter.stillAlt}
            referrerPolicy="no-referrer"
            className={`h-full w-full object-cover transition-transform duration-1000 ease-out ${
              isPlaying && !reducedMotion ? 'scale-[1.04]' : 'scale-100'
            }`}
          />

          {/* Measured Contrast Scrim for Subtitles & Controls */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20"
          />

          {/* Interactive Center Play Button Overlay when paused or complete */}
          {!isPlaying && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label={
                isFinished ? 'Replay studio briefing video' : 'Play studio briefing video'
              }
              className="group absolute inset-0 z-10 flex cursor-pointer flex-col items-center justify-center gap-3 bg-black/25 px-4 transition-colors hover:bg-black/15 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#efefe9]"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-[#efefe9] text-[#121210] shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-105 sm:h-18 sm:w-18">
                {isFinished ? (
                  <RotateCcw className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                ) : (
                  <Play className="ml-0.5 h-6 w-6 fill-current sm:ml-1 sm:h-7 sm:w-7" aria-hidden="true" />
                )}
              </span>
              <span className="font-typewriter text-center text-[10px] font-bold tracking-[0.08em] text-[#efefe9] uppercase drop-shadow sm:text-[11px]">
                {isFinished
                  ? 'Replay 4-Minute Briefing'
                  : currentSec > 0
                    ? 'Resume Briefing'
                    : 'Play 4-Minute Studio Briefing'}
              </span>
            </button>
          )}

          {/* Click-to-pause surface while playing */}
          {isPlaying && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label="Pause studio briefing video"
              className="absolute inset-0 z-10 cursor-pointer bg-transparent focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#efefe9]"
            />
          )}

          {/* Synced Cinema Captions (visible during active playback only) */}
          {captionsOn && isPlaying && (
            <div
              data-testid="vsl-live-caption"
              className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-center px-4 sm:bottom-6 sm:px-10"
            >
              <p className="font-portfolio-display max-w-[58ch] rounded bg-black/55 px-3 py-1.5 text-center text-xs leading-snug font-normal text-[#f4f3ef] backdrop-blur-[2px] sm:bg-transparent sm:px-0 sm:py-0 sm:text-base sm:leading-relaxed sm:drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] md:text-lg">
                {activeChapter.captionLine}
              </p>
            </div>
          )}
        </div>

        {/* Transport & Timeline Controls */}
        <div className="border-t border-white/10 bg-[#181816] px-4 py-3 sm:px-5">
          {/* Interactive Range Scrubber */}
          <div className="relative mb-3 flex items-center">
            <label htmlFor="vsl-timeline-scrubber" className="sr-only">
              Briefing playback timeline
            </label>
            <div className="pointer-events-none relative h-1.5 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full bg-[#c7bab0] transition-[width] duration-150"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <input
              id="vsl-timeline-scrubber"
              type="range"
              min={0}
              max={VSL_TOTAL_DURATION_SEC}
              step={1}
              value={Math.round(currentSec)}
              onChange={handleScrub}
              aria-valuetext={`${formatVslClock(currentSec)} of ${formatVslClock(VSL_TOTAL_DURATION_SEC)}`}
              className="absolute inset-0 h-5 w-full cursor-pointer opacity-0"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause briefing' : 'Play briefing'}
                className="font-typewriter inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md bg-[#efefe9] px-3 py-1.5 text-[11px] font-bold tracking-[0.04em] text-[#121210] transition-colors hover:bg-[#c7bab0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efefe9]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>{isFinished ? 'Replay' : 'Play'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsMuted((m) => !m)}
                aria-label={isMuted ? 'Unmute briefing audio' : 'Mute briefing audio'}
                aria-pressed={isMuted}
                className="inline-flex min-h-[38px] min-w-[38px] cursor-pointer items-center justify-center rounded-md border border-white/15 bg-white/5 text-[#efefe9] transition-colors hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efefe9]"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <span className="font-typewriter ml-1 hidden text-[11px] text-[#a8a69e] sm:inline">
                {activeChapter.title}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={cycleSpeed}
                aria-label={`Change playback speed, currently ${playbackRate}x`}
                className="font-typewriter min-h-[38px] cursor-pointer rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5 text-[11px] font-bold tabular-nums text-[#efefe9] transition-colors hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efefe9]"
              >
                {playbackRate}x
              </button>
              <button
                type="button"
                onClick={() => setCaptionsOn((on) => !on)}
                aria-label={captionsOn ? 'Hide subtitles' : 'Show subtitles'}
                aria-pressed={captionsOn}
                className={`font-typewriter inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[11px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efefe9] ${
                  captionsOn
                    ? 'border-[#c7bab0] bg-[#c7bab0] text-[#121210]'
                    : 'border-white/15 bg-white/5 text-[#efefe9] hover:bg-white/12'
                }`}
              >
                <Captions className="h-3.5 w-3.5" aria-hidden="true" />
                <span>CC</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Chapter Direct Jump Strip */}
      <div
        role="tablist"
        aria-label="Briefing chapters"
        className="mt-4 grid grid-cols-2 gap-2.5 md:grid-cols-4"
      >
        {VSL_CHAPTERS.map((chapter, idx) => {
          const isActive = idx === activeChapterIdx;
          return (
            <button
              key={chapter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => jumpToChapter(chapter.startSec)}
              className={`flex min-h-[58px] cursor-pointer flex-col justify-between rounded-lg border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210] ${
                isActive
                  ? 'border-[#121210] bg-[#191917] text-[#efefe9]'
                  : 'border-[#121210]/14 bg-[#efefe9] text-[#121210] hover:bg-[#dfddd6]'
              }`}
            >
              <div className="font-typewriter flex w-full items-center justify-between text-[10px] font-bold tabular-nums opacity-70">
                <span>{chapter.number}</span>
                <span>{chapter.timestampLabel}</span>
              </div>
              <div className="font-portfolio-display mt-1 truncate text-xs font-medium sm:text-[13px]">
                {chapter.shortTitle}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
