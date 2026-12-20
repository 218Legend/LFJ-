import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Pause, Play, X } from 'lucide-react';
import {
  FilmShowcaseItem,
  HERO_REEL_TABS,
  HeroReelTab,
} from '../data/filmPortfolioData';
import { validateBookingInquiry } from '../utils/filmPortfolioLogic';

export type ActiveModalV2 =
  | { type: 'none' }
  | { type: 'showreel'; initialTabId?: string }
  | { type: 'film'; film: FilmShowcaseItem }
  | { type: 'booking'; defaultProjectType?: string };

interface FilmModalsV2Props {
  modal: ActiveModalV2;
  onClose: () => void;
  onSwitchToBooking: (projectType?: string) => void;
  onSwitchToShowreel: (tabId?: string) => void;
}

const PROJECT_TYPES = [
  'Narrative Film',
  'Fashion / Campaign Film',
  'Director of Photography (35mm / Digital)',
  'Commercial / Music Video',
  'Technical Rider Request',
];

function formatTimecode(progress: number): string {
  const totalSeconds = Math.floor(progress * 168); // 2m48s reel
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  const frames = String(Math.floor((progress * 168 * 24) % 24)).padStart(2, '0');
  return `00:${mins}:${secs}:${frames}`;
}

export const FilmModalsV2: React.FC<FilmModalsV2Props> = ({
  modal,
  onClose,
  onSwitchToBooking,
  onSwitchToShowreel,
}) => {
  // Showreel state
  const [reelTabId, setReelTabId] = useState<string>(HERO_REEL_TABS[0].id);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0.18);

  // Booking form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [brief, setBrief] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedBooking, setSubmittedBooking] = useState<{
    name: string;
    email: string;
    projectType: string;
    refCode: string;
  } | null>(null);

  useEffect(() => {
    if (modal.type === 'showreel') {
      setReelTabId(modal.initialTabId ?? HERO_REEL_TABS[0].id);
      setIsPlaying(true);
      setProgress(0.14);
    } else if (modal.type === 'booking') {
      setProjectType(modal.defaultProjectType ?? PROJECT_TYPES[0]);
      setFormError(null);
      setSubmittedBooking(null);
    }
  }, [modal]);

  useEffect(() => {
    if (modal.type === 'none') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modal.type, onClose]);

  useEffect(() => {
    if (modal.type !== 'showreel' || !isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev >= 0.995 ? 0 : prev + 0.004));
    }, 120);
    return () => window.clearInterval(timer);
  }, [modal.type, isPlaying]);

  if (modal.type === 'none') return null;

  const activeReel: HeroReelTab =
    HERO_REEL_TABS.find((t) => t.id === reelTabId) ?? HERO_REEL_TABS[0];

  const handleBookingSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const check = validateBookingInquiry({ name, email, projectType, brief });
    if (!check.valid) {
      setFormError(check.error);
      return;
    }
    setFormError(null);
    const refCode = `SS-2026-${String(Math.abs(name.trim().length * 137 + brief.trim().length * 19) % 900 + 100)}`;
    setSubmittedBooking({
      name: name.trim(),
      email: email.trim(),
      projectType,
      refCode,
    });
    setName('');
    setEmail('');
    setBrief('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={
        modal.type === 'showreel'
          ? 'Director Showreel Screening Room'
          : modal.type === 'film'
            ? `${modal.film.title} Film Case Study`
            : 'Book a Film Production'
      }
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121210]/70 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-[820px] overflow-y-auto rounded-2xl border border-[#121210]/20 bg-[#efefe9] text-[#121210] shadow-[0_32px_90px_rgba(18,18,16,0.4)]"
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#121210]/12 bg-[#efefe9]/95 px-6 py-4 backdrop-blur-sm">
          <span className="font-typewriter text-[11px] font-bold tracking-[0.1em] text-[#4b4b47] uppercase">
            {modal.type === 'showreel'
              ? 'Screening Room · 2026 Reels'
              : modal.type === 'film'
                ? `Film Dossier · ${modal.film.index} / ${modal.film.year}`
                : 'Production Inquiry · 2026–2027 Slate'}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex min-h-[38px] min-w-[38px] cursor-pointer items-center justify-center rounded-lg border border-[#121210]/15 bg-[#dfddd6] text-[#121210] transition-colors hover:bg-[#121210] hover:text-[#efefe9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* SHOWREEL MODAL */}
        {modal.type === 'showreel' && (
          <div className="space-y-6 p-6">
            {/* Reel Selector Tabs */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Showreel chapters">
              {HERO_REEL_TABS.map((tab) => {
                const selected = tab.id === activeReel.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setReelTabId(tab.id);
                      setProgress(0.12);
                      setIsPlaying(true);
                    }}
                    className={`font-typewriter cursor-pointer rounded-lg border px-3 py-2 text-[11px] font-bold tracking-[0.04em] uppercase transition-colors ${
                      selected
                        ? 'border-[#121210] bg-[#121210] text-[#efefe9]'
                        : 'border-[#121210]/18 bg-[#dfddd6] text-[#121210] hover:bg-[#cfc9be]'
                    }`}
                  >
                    {tab.tabIndex} · {tab.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* Widescreen Screening Frame */}
            <div className="overflow-hidden rounded-xl border border-[#121210]/20 bg-[#121210] text-[#efefe9]">
              <div className="relative">
                <img
                  src={activeReel.stillImage}
                  alt={activeReel.stillAlt}
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#121210] via-[#121210]/45 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                  <div>
                    <div className="font-typewriter text-[10px] font-bold tracking-[0.08em] text-[#c7bab0] uppercase">
                      {activeReel.slugline}
                    </div>
                    <div className="font-portfolio-display mt-1 text-xl font-semibold text-[#efefe9]">
                      {activeReel.title}
                    </div>
                  </div>
                  <span className="font-typewriter text-xs font-bold tabular-nums text-[#efefe9]">
                    {formatTimecode(progress)}
                  </span>
                </div>
              </div>

              {/* Playback Transport Bar */}
              <div className="flex items-center gap-3 border-t border-white/10 bg-[#191917] px-4 py-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause showreel preview' : 'Play showreel preview'}
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md bg-[#c7bab0] text-[#121210] transition-colors hover:bg-[#efefe9]"
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  )}
                </button>
                <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full bg-[#c7bab0] transition-[width] duration-150"
                    style={{ width: `${Math.round(progress * 100)}%` }}
                  />
                </div>
                <span className="font-typewriter shrink-0 text-[10px] tracking-[0.06em] text-[#9e9d96] uppercase">
                  {activeReel.runtime}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-[#121210]/12 pt-4 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <div className="font-typewriter text-[10px] font-bold tracking-[0.06em] text-[#4b4b47] uppercase">
                  {activeReel.formatSpec}
                </div>
                <p className="font-portfolio-display max-w-[48ch] text-sm text-[#4b4b47]">
                  {activeReel.scriptExcerpt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSwitchToBooking('Narrative Film')}
                className="font-typewriter inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-[#121210] px-4 py-2 text-[11px] font-bold tracking-[0.04em] text-[#efefe9] transition-colors hover:bg-[#2a2926]"
              >
                <span>Inquire for Similar Shoot</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* FILM CASE STUDY MODAL */}
        {modal.type === 'film' && (
          <div className="space-y-6 p-6">
            <div className="overflow-hidden rounded-xl border border-[#121210]/15 bg-[#121210]">
              <img
                src={modal.film.stillImage}
                alt={modal.film.stillAlt}
                referrerPolicy="no-referrer"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-portfolio-display text-2xl font-semibold tracking-[-0.02em] text-[#121210] sm:text-3xl">
                {modal.film.title}
              </h3>
              <span className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#4b4b47] uppercase">
                {modal.film.laurel}
              </span>
            </div>

            <div className="font-typewriter flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-[#121210]/12 py-3 text-[11px] font-bold tracking-[0.04em] text-[#4b4b47] uppercase">
              <span>{modal.film.role}</span>
              <span aria-hidden="true">·</span>
              <span>{modal.film.runtime}</span>
              <span aria-hidden="true">·</span>
              <span>{modal.film.format}</span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="space-y-4 md:col-span-7">
                <div>
                  <div className="font-typewriter text-[10px] font-bold tracking-[0.1em] text-[#4b4b47] uppercase">
                    Synopsis
                  </div>
                  <p className="font-portfolio-display mt-1.5 text-sm leading-relaxed text-[#121210]">
                    {modal.film.synopsis}
                  </p>
                </div>
                <div>
                  <div className="font-typewriter text-[10px] font-bold tracking-[0.1em] text-[#4b4b47] uppercase">
                    Director&apos;s Note
                  </div>
                  <p className="font-portfolio-display mt-1.5 text-sm leading-relaxed text-[#4b4b47]">
                    {modal.film.directorNote}
                  </p>
                </div>
              </div>

              <div className="space-y-3 rounded-xl border border-[#121210]/12 bg-[#dfddd6] p-4 md:col-span-5">
                <div className="font-typewriter text-[10px] font-bold tracking-[0.1em] text-[#4b4b47] uppercase">
                  Key Credits
                </div>
                <div className="space-y-2.5">
                  {modal.film.credits.map((credit) => (
                    <div key={credit.role}>
                      <div className="font-typewriter text-[9px] tracking-[0.06em] text-[#4b4b47] uppercase">
                        {credit.role}
                      </div>
                      <div className="font-portfolio-display text-xs font-semibold text-[#121210]">
                        {credit.name}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="font-typewriter text-[10px] font-bold tracking-[0.1em] text-[#4b4b47] uppercase">
                Production Notes &amp; Timecodes
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {modal.film.workflowSteps.map((step) => (
                  <div
                    key={step.timecode}
                    className="rounded-lg border border-[#121210]/14 bg-[#191917] p-3 text-[#efefe9]"
                  >
                    <div className="font-typewriter text-[10px] font-bold text-[#c7bab0]">
                      {step.label} · {step.timecode}
                    </div>
                    <div className="font-portfolio-display mt-1 text-xs text-[#efefe9]/85">
                      {step.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#121210]/12 pt-4">
              <button
                type="button"
                onClick={() => onSwitchToShowreel()}
                className="font-typewriter inline-flex min-h-[40px] cursor-pointer items-center rounded-lg border border-[#121210]/20 bg-[#dfddd6] px-4 py-2 text-[11px] font-bold text-[#121210] transition-colors hover:bg-[#cfc9be]"
              >
                Open Showreel
              </button>
              <button
                type="button"
                onClick={() => onSwitchToBooking('Narrative Film')}
                className="font-typewriter inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#121210] px-4 py-2 text-[11px] font-bold text-[#efefe9] transition-colors hover:bg-[#2a2926]"
              >
                <span>Commission a Project</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* BOOK A SHOOT MODAL */}
        {modal.type === 'booking' && (
          <div className="p-6">
            {submittedBooking ? (
              <div className="space-y-5 py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#121210] text-[#efefe9]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <div className="font-typewriter text-[11px] font-bold tracking-[0.1em] text-[#4b4b47] uppercase">
                    Brief Logged · Ref {submittedBooking.refCode}
                  </div>
                  <h3 className="font-portfolio-display text-2xl font-semibold text-[#121210]">
                    Production inquiry received.
                  </h3>
                  <p className="font-portfolio-display mx-auto max-w-[46ch] text-sm leading-relaxed text-[#4b4b47]">
                    Thank you, {submittedBooking.name}. Saachi&apos;s studio will
                    review your {submittedBooking.projectType.toLowerCase()}{' '}
                    brief and respond to {submittedBooking.email} within 48
                    hours.
                  </p>
                </div>
                <div className="flex justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmittedBooking(null)}
                    className="font-typewriter inline-flex min-h-[40px] cursor-pointer items-center rounded-lg border border-[#121210]/20 bg-[#dfddd6] px-4 py-2 text-[11px] font-bold text-[#121210] hover:bg-[#cfc9be]"
                  >
                    Send Another Brief
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="font-typewriter inline-flex min-h-[40px] cursor-pointer items-center rounded-lg bg-[#121210] px-4 py-2 text-[11px] font-bold text-[#efefe9] hover:bg-[#2a2926]"
                  >
                    Return to Portfolio
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-portfolio-display text-2xl font-semibold tracking-[-0.02em] text-[#121210]">
                    Book a Shoot or Request Technical Rider
                  </h3>
                  <p className="font-portfolio-display mt-1 text-sm text-[#4b4b47]">
                    Share script dates, format preferences (35mm, 16mm, or ARRI
                    Alexa 35), and location scope.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="booking-name"
                      className="font-typewriter block text-[11px] font-bold tracking-[0.06em] text-[#121210] uppercase"
                    >
                      Name / Studio
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="Vikramaditya Sen · Kala Pictures"
                      className="font-portfolio-display min-h-[42px] w-full rounded-lg border border-[#121210]/20 bg-[#e8e8e4] px-3.5 py-2 text-sm text-[#121210] placeholder:text-[#7c7b74] focus:border-[#121210] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="booking-email"
                      className="font-typewriter block text-[11px] font-bold tracking-[0.06em] text-[#121210] uppercase"
                    >
                      Work Email
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="producer@studio.com"
                      className="font-portfolio-display min-h-[42px] w-full rounded-lg border border-[#121210]/20 bg-[#e8e8e4] px-3.5 py-2 text-sm text-[#121210] placeholder:text-[#7c7b74] focus:border-[#121210] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="booking-type"
                    className="font-typewriter block text-[11px] font-bold tracking-[0.06em] text-[#121210] uppercase"
                  >
                    Commission Type
                  </label>
                  <select
                    id="booking-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="font-portfolio-display min-h-[42px] w-full rounded-lg border border-[#121210]/20 bg-[#e8e8e4] px-3.5 py-2 text-sm text-[#121210] focus:border-[#121210] focus:outline-none"
                  >
                    {PROJECT_TYPES.map((typeOption) => (
                      <option key={typeOption} value={typeOption}>
                        {typeOption}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="booking-brief"
                    className="font-typewriter block text-[11px] font-bold tracking-[0.06em] text-[#121210] uppercase"
                  >
                    Project Brief &amp; Shoot Window
                  </label>
                  <textarea
                    id="booking-brief"
                    rows={4}
                    value={brief}
                    onChange={(e) => {
                      setBrief(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="Outline the treatment concept, estimated shoot dates, cities, and desired film or digital format..."
                    className="font-portfolio-display w-full rounded-lg border border-[#121210]/20 bg-[#e8e8e4] px-3.5 py-2.5 text-sm text-[#121210] placeholder:text-[#7c7b74] focus:border-[#121210] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="font-typewriter rounded-lg border border-[#7f2b22]/30 bg-[#7f2b22]/10 px-3.5 py-2.5 text-xs font-bold text-[#7f2b22]"
                  >
                    {formError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#121210]/12 pt-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="font-typewriter min-h-[42px] cursor-pointer rounded-lg border border-[#121210]/20 bg-[#dfddd6] px-4 py-2 text-[11px] font-bold text-[#121210] hover:bg-[#cfc9be]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="font-typewriter inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#121210] px-5 py-2 text-[11px] font-bold tracking-[0.04em] text-[#efefe9] transition-colors hover:bg-[#2a2926]"
                  >
                    <span>Submit Production Brief</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
