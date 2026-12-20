import React, { useState } from 'react';
import { ArrowRight, ArrowUp, Check, ChevronDown } from 'lucide-react';
import {
  VSL_BUDGET_OPTIONS,
  VSL_CALL_SLOTS,
  VSL_CASE_PROOFS,
  VSL_FAQ_ITEMS,
  VSL_OUTCOME_METRICS,
  VSL_SCOPE_OPTIONS,
  VSL_SPRINT_STAGES,
  VslSprintStage,
} from '../data/vslData';
import { validateVslApplication } from '../utils/vslLogic';
import { VslVideoTheater } from './VslVideoTheater';

interface VslPageSectionProps {
  reducedMotion: boolean;
}

function getStageSurfaceClasses(surface: VslSprintStage['surface']): {
  window: string;
  titlebar: string;
  muted: string;
  divider: string;
} {
  switch (surface) {
    case 'charcoal':
      // Dull muted slate-indigo frosted glass (inspired by dusty blue iMac & dark macOS glass)
      return {
        window:
          'border-white/25 bg-[#4d5666]/82 text-[#f2f3ef] ring-1 ring-[#121210]/18 shadow-[0_24px_52px_-16px_rgba(18,22,30,0.28),0_2px_10px_rgba(18,22,30,0.12),inset_0_1px_0_rgba(255,255,255,0.26)]',
        titlebar: 'border-white/12 bg-[#606a7c]/40',
        muted: 'text-[#d2d7df]',
        divider: 'border-white/14',
      };
    case 'stone':
      // Dull muted dusty blush-rose frosted glass (inspired by soft dusty pink iMac)
      return {
        window:
          'border-white/55 bg-[#decbc9]/64 text-[#1d1717] ring-1 ring-[#121210]/10 shadow-[0_20px_46px_-16px_rgba(18,18,16,0.14),0_2px_8px_rgba(18,18,16,0.05),inset_0_1px_0_rgba(255,255,255,0.68)]',
        titlebar: 'border-[#121210]/9 bg-[#efe4e3]/52',
        muted: 'text-[#574949]',
        divider: 'border-[#121210]/12',
      };
    case 'clay':
      // Dull muted sea-mist silver frosted glass (inspired by soft silver/aqua-mist anodized finish)
      return {
        window:
          'border-white/60 bg-[#cdd7d5]/64 text-[#151b1a] ring-1 ring-[#121210]/10 shadow-[0_20px_46px_-16px_rgba(18,18,16,0.14),0_2px_8px_rgba(18,18,16,0.05),inset_0_1px_0_rgba(255,255,255,0.72)]',
        titlebar: 'border-[#121210]/9 bg-[#e6eceb]/55',
        muted: 'text-[#465352]',
        divider: 'border-[#121210]/12',
      };
    default:
      // Dull muted sage-citron frosted glass (inspired by soft muted olive-yellow iMac)
      return {
        window:
          'border-white/55 bg-[#d9dabe]/62 text-[#191a14] ring-1 ring-[#121210]/10 shadow-[0_20px_46px_-16px_rgba(18,18,16,0.14),0_2px_8px_rgba(18,18,16,0.05),inset_0_1px_0_rgba(255,255,255,0.68)]',
        titlebar: 'border-[#121210]/9 bg-[#edeee0]/52',
        muted: 'text-[#4d4f40]',
        divider: 'border-[#121210]/12',
      };
  }
}

export const VslPageSection: React.FC<VslPageSectionProps> = ({
  reducedMotion,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string>(VSL_FAQ_ITEMS[0].id);

  // Booking application state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [brand, setBrand] = useState('');
  const [scope, setScope] = useState(VSL_SCOPE_OPTIONS[0]);
  const [budget, setBudget] = useState(VSL_BUDGET_OPTIONS[1]);
  const [selectedSlot, setSelectedSlot] = useState(VSL_CALL_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedBrief, setConfirmedBrief] = useState<{
    refId: string;
    fullName: string;
    email: string;
    brand: string;
    scope: string;
    budget: string;
    slot: string;
  } | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const check = validateVslApplication({
      fullName,
      email,
      brand,
      scope,
      budget,
      slot: selectedSlot,
      notes,
    });

    if (!check.valid) {
      setFormError(check.error);
      return;
    }

    setFormError(null);
    const hash = Math.abs(
      fullName.trim().length * 73 +
        brand.trim().length * 41 +
        notes.trim().length * 17
    );
    const refId = `VSL-26-${String((hash % 899) + 100)}`;
    setConfirmedBrief({
      refId,
      fullName: fullName.trim(),
      email: email.trim(),
      brand: brand.trim(),
      scope,
      budget,
      slot: selectedSlot,
    });
    setFullName('');
    setEmail('');
    setBrand('');
    setNotes('');
  };

  return (
    <div
      id="vsl-briefing"
      data-testid="vsl-page-section"
      className="relative z-10 border-t border-[#121210]/12 bg-[#e8e8e4] text-[#121210]"
    >
      {/* 1. PROPOSITION & DOMINANT VSL VIDEO THEATER */}
      <section
        aria-label="Private Studio Video Briefing"
        className="mx-auto max-w-[1200px] px-5 pb-16 pt-14 md:px-8 md:pb-20 md:pt-16"
      >
        <div className="mx-auto max-w-[900px] text-center">
          <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#4b4b47]">
            Private Studio Briefing · 04:18 · Art Direction &amp; Campaign Cinema
          </p>
          <h2 className="font-portfolio-display mt-3.5 text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.07] font-medium tracking-[-0.035em] text-[#121210] [text-wrap:balance]">
            Turn quiet brand concepts into unmistakable visual worlds in 28 days.
          </h2>
          <p className="font-portfolio-display mx-auto mt-3.5 max-w-[62ch] text-[15px] leading-relaxed text-[#4b4b47] md:text-base">
            Watch the four-minute studio walkthrough showing how we lock art
            direction, 35mm campaign film, and editorial print plates in a
            single cohesive sprint—without agency handoffs.
          </p>
        </div>

        {/* Single Dominant Focal Anchor: Interactive 16:9 Cinema VSL */}
        <div className="mt-7 md:mt-8">
          <VslVideoTheater reducedMotion={reducedMotion} />
        </div>

        {/* Primary Conversion Action Directly Under Theater */}
        <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
          <button
            type="button"
            onClick={() => scrollToSection('vsl-apply')}
            className="font-typewriter inline-flex min-h-[46px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#121210] px-6 py-3 text-xs font-bold tracking-[0.04em] text-[#efefe9] transition-colors hover:bg-[#2a2926] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210]"
          >
            <span>Book a 20-Minute Production Call</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('vsl-system')}
            className="font-typewriter min-h-[44px] cursor-pointer whitespace-nowrap px-2 py-2 text-xs font-bold tracking-[0.03em] text-[#4b4b47] underline-offset-4 transition-colors hover:text-[#121210] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210]"
          >
            Inspect the 28-day deliverables
          </button>
        </div>
      </section>

      {/* 2. MECHANISM — THE 28-DAY DIRECTION SYSTEM (Asymmetric Bento Grid) */}
      <section
        id="vsl-system"
        aria-label="The 28-day direction system"
        className="mx-auto max-w-[1200px] border-t border-[#121210]/12 px-5 py-20 md:px-8 md:py-24"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#4b4b47]">
              The Mechanism · Fixed 4-Week Production Cadence
            </p>
            <h2 className="font-portfolio-display mt-3 text-[clamp(1.85rem,3.2vw,2.85rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#121210] [text-wrap:balance]">
              One visual director from first monograph to final print grade.
            </h2>
          </div>
          <p className="font-portfolio-display text-sm leading-relaxed text-[#4b4b47] md:col-span-5 md:text-base">
            Traditional agencies split strategy, directing, photography, and
            color across four disconnected teams. We run one continuous studio
            sprint so every frame belongs to the same world.
          </p>
        </div>

        {/* Translucent macOS-style Frosted Window Grid over Soft Atmospheric Backdrop */}
        <div className="relative mt-12">
          {/* Subtle dull diffused ambient wash + hairline grid so window transparency reads softly */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-3 -inset-y-4 overflow-hidden rounded-3xl sm:-inset-x-6 sm:-inset-y-6"
          >
            <div
              className="absolute inset-0 opacity-[0.26]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(18,18,16,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(18,18,16,0.08) 1px, transparent 1px)',
                backgroundSize: '42px 42px',
              }}
            />
            <div
              className="absolute -left-12 -top-10 h-72 w-72 rounded-full blur-3xl"
              style={{ backgroundColor: 'rgba(198, 202, 160, 0.42)' }}
            />
            <div
              className="absolute -right-8 top-6 h-80 w-80 rounded-full blur-3xl"
              style={{ backgroundColor: 'rgba(146, 158, 178, 0.36)' }}
            />
            <div
              className="absolute -bottom-10 left-[14%] h-72 w-72 rounded-full blur-3xl"
              style={{ backgroundColor: 'rgba(210, 182, 182, 0.42)' }}
            />
            <div
              className="absolute -bottom-8 right-[18%] h-72 w-80 rounded-full blur-3xl"
              style={{ backgroundColor: 'rgba(176, 198, 196, 0.38)' }}
            />
          </div>

          <div
            data-testid="vsl-macos-window-grid"
            className="relative z-10 grid grid-cols-1 gap-5 lg:grid-cols-12"
          >
            {VSL_SPRINT_STAGES.map((stage) => {
              const tone = getStageSurfaceClasses(stage.surface);
              return (
                <article
                  key={stage.number}
                  data-testid={`vsl-macos-window-${stage.number.replace('.', '')}`}
                  className={`flex flex-col overflow-hidden rounded-[20px] border backdrop-blur-xl backdrop-saturate-125 transition-transform duration-300 hover:-translate-y-0.5 ${tone.window} ${stage.colSpanClass}`}
                >
                  {/* macOS Translucent Window Titlebar with Softened Traffic-Light Controls */}
                  <div
                    className={`flex items-center justify-between gap-4 border-b px-4 py-3 sm:px-5 ${tone.titlebar}`}
                  >
                    <div
                      aria-hidden="true"
                      className="flex items-center gap-[7px]"
                    >
                      <span className="h-[11px] w-[11px] rounded-full bg-[#e36b61] ring-1 ring-inset ring-black/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]" />
                      <span className="h-[11px] w-[11px] rounded-full bg-[#e5ba50] ring-1 ring-inset ring-black/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]" />
                      <span className="h-[11px] w-[11px] rounded-full bg-[#62b967] ring-1 ring-inset ring-black/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]" />
                    </div>

                    <div
                      className={`font-typewriter flex items-center gap-2 text-[11px] font-bold tabular-nums ${tone.muted}`}
                    >
                      <span>{stage.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{stage.days}</span>
                    </div>
                  </div>

                  {/* Window Content Body */}
                  <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                    <div>
                      <h3 className="font-portfolio-display text-xl font-semibold tracking-[-0.02em] md:text-2xl">
                        {stage.title}
                      </h3>
                      <p
                        className={`font-portfolio-display mt-3 max-w-[54ch] text-sm leading-relaxed md:text-[15px] ${tone.muted}`}
                      >
                        {stage.summary}
                      </p>
                    </div>

                    <ul
                      className={`mt-7 space-y-2 border-t pt-4 ${tone.divider}`}
                    >
                      {stage.deliverables.map((item) => (
                        <li
                          key={item}
                          className="font-typewriter flex items-baseline gap-2.5 text-xs"
                        >
                          <span aria-hidden="true" className={tone.muted}>
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PROOF OF IMPACT — QUANTIFIED OUTCOMES & CASE STUDIES */}
      <section
        aria-label="Measured client outcomes and case studies"
        className="mx-auto max-w-[1200px] border-t border-[#121210]/12 px-5 py-20 md:px-8 md:py-24"
      >
        <div className="max-w-[680px]">
          <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#4b4b47]">
            Verified Outcomes · Film &amp; Fashion Commissions
          </p>
          <h2 className="font-portfolio-display mt-3 text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#121210] [text-wrap:balance]">
            Measured permanence across luxury houses and independent cinema.
          </h2>
        </div>

        {/* Quantitative Metrics Strip (Tabular Numerals + Context) */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-[#121210]/12 border-y border-[#121210]/12 md:grid-cols-3 md:divide-x md:divide-y-0">
          {VSL_OUTCOME_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="py-6 md:px-7 md:first:pl-0 md:last:pr-0"
            >
              <div className="font-portfolio-display text-4xl font-medium tabular-nums tracking-[-0.03em] text-[#121210] md:text-5xl">
                {metric.value}
              </div>
              <div className="font-portfolio-display mt-2 text-sm font-semibold text-[#121210]">
                {metric.label}
              </div>
              <div className="font-typewriter mt-1 text-[11px] text-[#4b4b47]">
                {metric.context}
              </div>
            </div>
          ))}
        </div>

        {/* Attributable Case Study Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {VSL_CASE_PROOFS.map((proof) => (
            <article
              key={proof.id}
              className="flex flex-col overflow-hidden rounded-xl border border-[#121210]/14 bg-[#efefe9]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#191917]">
                <img
                  src={proof.stillImage}
                  alt={proof.stillAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                <div>
                  <div className="font-typewriter flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-bold text-[#4b4b47]">
                    <span>{proof.client}</span>
                    <span aria-hidden="true">·</span>
                    <span>{proof.project}</span>
                  </div>
                  <div className="font-portfolio-display mt-2.5 text-base font-semibold text-[#121210]">
                    {proof.metric}
                  </div>
                  <blockquote className="font-portfolio-display mt-3 text-sm leading-relaxed text-[#4b4b47] md:text-[15px]">
                    {proof.quote}
                  </blockquote>
                </div>

                <div className="mt-6 border-t border-[#121210]/10 pt-4">
                  <div className="font-portfolio-display text-sm font-semibold text-[#121210]">
                    {proof.author}
                  </div>
                  <div className="font-typewriter text-[11px] text-[#4b4b47]">
                    {proof.role}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. COMMON QUESTIONS (Accessible Editorial Disclosures) */}
      <section
        aria-label="Production briefing questions"
        className="mx-auto max-w-[1200px] border-t border-[#121210]/12 px-5 py-20 md:px-8 md:py-24"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#4b4b47]">
              Before We Speak
            </p>
            <h2 className="font-portfolio-display mt-3 text-2xl font-medium tracking-[-0.025em] text-[#121210] md:text-3xl">
              Practical details on scope, travel, and capacity.
            </h2>
          </div>

          <div className="divide-y divide-[#121210]/14 border-y border-[#121210]/14 lg:col-span-8">
            {VSL_FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="flex w-full min-h-[44px] cursor-pointer items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#121210]"
                  >
                    <span className="font-portfolio-display text-base font-medium text-[#121210] md:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#4b4b47] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="font-portfolio-display mt-2.5 max-w-[64ch] pb-1 text-sm leading-relaxed text-[#4b4b47] md:text-[15px]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CONVERSION — PRODUCTION BRIEFING APPLICATION */}
      <section
        id="vsl-apply"
        aria-label="Book a 20-minute production call"
        className="mx-auto max-w-[1200px] border-t border-[#121210]/12 px-5 py-20 md:px-8 md:py-28"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Call Expectations & Interactive Time-Slot Picker */}
          <div className="space-y-7 lg:col-span-5">
            <div>
              <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#4b4b47]">
                Q2–Q3 2026 Availability · 2 Sprint Slots Open
              </p>
              <h2 className="font-portfolio-display mt-3 text-[clamp(1.9rem,3.3vw,2.85rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#121210] [text-wrap:balance]">
                Reserve your 20-minute production call.
              </h2>
              <p className="font-portfolio-display mt-3 text-sm leading-relaxed text-[#4b4b47] md:text-base">
                Speak directly with Saachi—no sales reps. We review your launch
                window, visual references, and confirm whether a 28-day sprint
                fits your calendar.
              </p>
            </div>

            <ol className="space-y-3 border-t border-[#121210]/12 pt-5">
              <li className="font-portfolio-display flex gap-3 text-sm text-[#121210]">
                <span className="font-typewriter text-xs font-bold text-[#4b4b47]">
                  01.
                </span>
                <span>10 minutes auditing your current visual identity &amp; launch date.</span>
              </li>
              <li className="font-portfolio-display flex gap-3 text-sm text-[#121210]">
                <span className="font-typewriter text-xs font-bold text-[#4b4b47]">
                  02.
                </span>
                <span>Format recommendation (35mm, 16mm, or Alexa 35) + crew footprint.</span>
              </li>
              <li className="font-portfolio-display flex gap-3 text-sm text-[#121210]">
                <span className="font-typewriter text-xs font-bold text-[#4b4b47]">
                  03.
                </span>
                <span>Fixed budget range &amp; 28-day production calendar sent within 24 hours.</span>
              </li>
            </ol>

            {/* Interactive Preferred Window Selector */}
            <div className="space-y-2.5">
              <div className="font-typewriter text-[11px] font-bold tracking-[0.05em] text-[#121210]">
                Select Preferred Call Window
              </div>
              <div
                role="radiogroup"
                aria-label="Preferred briefing call window"
                className="grid grid-cols-2 gap-2"
              >
                {VSL_CALL_SLOTS.map((slot) => {
                  const active = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => {
                        setSelectedSlot(slot);
                        if (formError) setFormError(null);
                      }}
                      className={`font-typewriter min-h-[42px] cursor-pointer whitespace-nowrap rounded-lg border px-3 py-2 text-[11px] font-bold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210] ${
                        active
                          ? 'border-[#121210] bg-[#121210] text-[#efefe9]'
                          : 'border-[#121210]/18 bg-[#efefe9] text-[#121210] hover:bg-[#dfddd6]'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Production Call Application Card */}
          <div className="rounded-xl border border-[#121210]/16 bg-[#efefe9] p-6 md:p-8 lg:col-span-7">
            {confirmedBrief ? (
              <div
                data-testid="vsl-booking-confirmation"
                className="space-y-5 py-4"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#121210] text-[#efefe9]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-typewriter text-[11px] font-bold tracking-[0.06em] text-[#4b4b47]">
                    Briefing Reserved · Reference {confirmedBrief.refId}
                  </p>
                  <h3 className="font-portfolio-display mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#121210]">
                    Your production call request is confirmed.
                  </h3>
                  <p className="font-portfolio-display mt-2 text-sm leading-relaxed text-[#4b4b47]">
                    Thank you, {confirmedBrief.fullName}. A calendar invite for{' '}
                    <span className="font-semibold text-[#121210]">
                      {confirmedBrief.slot}
                    </span>{' '}
                    and a pre-call visual dossier are being prepared for{' '}
                    {confirmedBrief.email}.
                  </p>
                </div>

                <dl className="grid grid-cols-1 gap-3 border-y border-[#121210]/12 py-4 sm:grid-cols-2">
                  <div>
                    <dt className="font-typewriter text-[10px] font-bold text-[#4b4b47]">
                      Brand / Studio
                    </dt>
                    <dd className="font-portfolio-display mt-0.5 text-sm font-medium text-[#121210]">
                      {confirmedBrief.brand}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-typewriter text-[10px] font-bold text-[#4b4b47]">
                      Selected Scope
                    </dt>
                    <dd className="font-portfolio-display mt-0.5 text-sm font-medium text-[#121210]">
                      {confirmedBrief.scope}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-typewriter text-[10px] font-bold text-[#4b4b47]">
                      Estimated Budget
                    </dt>
                    <dd className="font-typewriter mt-0.5 text-xs font-bold tabular-nums text-[#121210]">
                      {confirmedBrief.budget}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-typewriter text-[10px] font-bold text-[#4b4b47]">
                      Call Window
                    </dt>
                    <dd className="font-typewriter mt-0.5 text-xs font-bold tabular-nums text-[#121210]">
                      {confirmedBrief.slot}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setConfirmedBrief(null)}
                  className="font-typewriter min-h-[42px] cursor-pointer rounded-lg border border-[#121210]/20 bg-[#dfddd6] px-4 py-2 text-xs font-bold text-[#121210] transition-colors hover:bg-[#cfc9be]"
                >
                  Submit Another Brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="vsl-full-name"
                      className="font-typewriter block text-[11px] font-bold text-[#121210]"
                    >
                      Full Name
                    </label>
                    <input
                      id="vsl-full-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="Arundhati Varma"
                      className="font-portfolio-display min-h-[44px] w-full rounded-lg border border-[#121210]/18 bg-[#e8e8e4] px-3.5 py-2 text-sm text-[#121210] placeholder:text-[#7c7b74] focus:border-[#121210] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="vsl-email"
                      className="font-typewriter block text-[11px] font-bold text-[#121210]"
                    >
                      Work Email
                    </label>
                    <input
                      id="vsl-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="name@maison.com"
                      className="font-portfolio-display min-h-[44px] w-full rounded-lg border border-[#121210]/18 bg-[#e8e8e4] px-3.5 py-2 text-sm text-[#121210] placeholder:text-[#7c7b74] focus:border-[#121210] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="vsl-brand"
                      className="font-typewriter block text-[11px] font-bold text-[#121210]"
                    >
                      Brand or Production House
                    </label>
                    <input
                      id="vsl-brand"
                      type="text"
                      value={brand}
                      onChange={(e) => {
                        setBrand(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="Atelier Varma"
                      className="font-portfolio-display min-h-[44px] w-full rounded-lg border border-[#121210]/18 bg-[#e8e8e4] px-3.5 py-2 text-sm text-[#121210] placeholder:text-[#7c7b74] focus:border-[#121210] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="vsl-budget"
                      className="font-typewriter block text-[11px] font-bold text-[#121210]"
                    >
                      Production Budget
                    </label>
                    <select
                      id="vsl-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="font-portfolio-display min-h-[44px] w-full rounded-lg border border-[#121210]/18 bg-[#e8e8e4] px-3.5 py-2 text-sm text-[#121210] focus:border-[#121210] focus:outline-none"
                    >
                      {VSL_BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="vsl-scope"
                    className="font-typewriter block text-[11px] font-bold text-[#121210]"
                  >
                    Commission Scope
                  </label>
                  <select
                    id="vsl-scope"
                    value={scope}
                    onChange={(e) => setScope(e.target.value)}
                    className="font-portfolio-display min-h-[44px] w-full rounded-lg border border-[#121210]/18 bg-[#e8e8e4] px-3.5 py-2 text-sm text-[#121210] focus:border-[#121210] focus:outline-none"
                  >
                    {VSL_SCOPE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="vsl-notes"
                    className="font-typewriter block text-[11px] font-bold text-[#121210]"
                  >
                    Campaign Concept &amp; Target Launch Window
                  </label>
                  <textarea
                    id="vsl-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="Share your collection or film overview, preferred cities, and desired launch month..."
                    className="font-portfolio-display w-full rounded-lg border border-[#121210]/18 bg-[#e8e8e4] px-3.5 py-2.5 text-sm text-[#121210] placeholder:text-[#7c7b74] focus:border-[#121210] focus:outline-none"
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

                <div className="flex flex-col items-start justify-between gap-3 border-t border-[#121210]/12 pt-4 sm:flex-row sm:items-center">
                  <span className="font-typewriter text-[11px] text-[#4b4b47]">
                    Slot: {selectedSlot}
                  </span>
                  <button
                    type="submit"
                    className="font-typewriter inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#121210] px-5 py-2.5 text-xs font-bold tracking-[0.04em] text-[#efefe9] transition-colors hover:bg-[#2a2926] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210] sm:w-auto"
                  >
                    <span>Confirm Briefing Call</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 6. QUIET EDITORIAL FOOTER */}
      <footer className="border-t border-[#121210]/14 bg-[#121210] text-[#efefe9]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-5 px-5 py-10 sm:flex-row sm:items-center md:px-8">
          <div className="space-y-1">
            <div className="font-portfolio-display text-base font-medium tracking-[-0.015em]">
              Saachi Sadhwani Studio
            </div>
            <div className="font-typewriter text-[11px] text-[#a8a69e]">
              Mumbai · London · studio@saachisadhwani.com
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#motion-sequence"
              className="font-typewriter text-[11px] font-bold text-[#c7bab0] transition-colors hover:text-[#efefe9]"
            >
              Folder Sequence
            </a>
            <a
              href="#vsl-briefing"
              className="font-typewriter text-[11px] font-bold text-[#c7bab0] transition-colors hover:text-[#efefe9]"
            >
              Studio Briefing
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="font-typewriter inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-[11px] font-bold text-[#efefe9] transition-opacity hover:opacity-75"
            >
              <span>Back to Portfolio</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
