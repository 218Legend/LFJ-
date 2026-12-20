import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import {
  ARTIST_PROFILE,
  DISCIPLINES,
  DisciplineId,
  DisciplineSection,
} from '../data/portfolioData';

interface EditorialDrawerProps {
  activeView: DisciplineId | 'artist' | null;
  onSelectDiscipline: (id: DisciplineId) => void;
  onClose: () => void;
}

export const EditorialDrawer: React.FC<EditorialDrawerProps> = ({
  activeView,
  onSelectDiscipline,
  onClose,
}) => {
  useEffect(() => {
    if (!activeView) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeView, onClose]);

  if (!activeView) return null;

  const activeDiscipline: DisciplineSection | undefined =
    activeView === 'artist'
      ? undefined
      : DISCIPLINES.find((item) => item.id === activeView);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={
        activeView === 'artist'
          ? ARTIST_PROFILE.name
          : activeDiscipline?.label ?? 'Portfolio index'
      }
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#121210]/20 p-4 backdrop-blur-[2px] md:p-10"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[86vh] w-full max-w-3xl flex-col overflow-hidden border border-[#121210]/15 bg-[#e8e8e3] text-[#121210] shadow-[0_24px_60px_rgba(0,0,0,0.12)]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#121210]/12 px-6 py-4 md:px-8 md:py-5">
          <div className="font-typewriter text-xs font-bold tracking-[0.04em] uppercase">
            {activeView === 'artist'
              ? ARTIST_PROFILE.name
              : activeDiscipline?.label}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close archive view"
            className="font-typewriter inline-flex min-h-[40px] items-center gap-1.5 px-2 py-1.5 text-xs font-bold text-[#121210]/80 transition-colors hover:text-[#121210] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210]"
          >
            <span>Close</span>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Discipline Navigation Tabs (when viewing a discipline) */}
        {activeDiscipline && (
          <div
            role="tablist"
            aria-label="Switch discipline"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#121210]/10 px-6 py-3 md:px-8"
          >
            {DISCIPLINES.map((discipline) => {
              const isSelected = discipline.id === activeDiscipline.id;
              return (
                <button
                  key={discipline.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectDiscipline(discipline.id)}
                  className={`font-typewriter whitespace-nowrap py-1 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121210] ${
                    isSelected
                      ? 'font-bold text-[#121210] underline decoration-[#121210] underline-offset-4'
                      : 'text-[#121210]/55 hover:text-[#121210]'
                  }`}
                >
                  {discipline.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Drawer Body */}
        <div className="overflow-y-auto px-6 py-6 md:px-8 md:py-8">
          {activeView === 'artist' ? (
            <div className="space-y-8">
              <div className="space-y-3">
                <p className="font-typewriter text-xs text-[#4b4b47]">
                  {ARTIST_PROFILE.role} · {ARTIST_PROFILE.location}
                </p>
                <p className="font-portfolio-display max-w-2xl text-xl leading-relaxed font-medium text-[#121210] md:text-2xl">
                  {ARTIST_PROFILE.bio}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-[#121210]/12 pt-6 sm:grid-cols-3">
                <div>
                  <div className="font-typewriter text-[11px] font-bold text-[#4b4b47]">
                    Inquiries
                  </div>
                  <a
                    href={`mailto:${ARTIST_PROFILE.email}`}
                    className="font-typewriter mt-1.5 inline-block text-xs font-bold text-[#121210] underline-offset-4 hover:underline"
                  >
                    {ARTIST_PROFILE.email}
                  </a>
                </div>
                <div>
                  <div className="font-typewriter text-[11px] font-bold text-[#4b4b47]">
                    Journal
                  </div>
                  <div className="font-typewriter mt-1.5 text-xs font-bold text-[#121210]">
                    {ARTIST_PROFILE.instagram}
                  </div>
                </div>
                <div>
                  <div className="font-typewriter text-[11px] font-bold text-[#4b4b47]">
                    Commissions
                  </div>
                  <div className="font-typewriter mt-1.5 text-xs text-[#121210]">
                    {ARTIST_PROFILE.availability}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            activeDiscipline && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-12">
                  <div className="aspect-[3/4] w-40 overflow-hidden border border-[#121210]/10 bg-[#dfded8] sm:col-span-4 sm:w-full">
                    <img
                      src={activeDiscipline.plateImage}
                      alt={activeDiscipline.plateAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="space-y-3 sm:col-span-8">
                    <div className="font-typewriter text-[11px] font-bold tabular-nums text-[#4b4b47]">
                      Plate {activeDiscipline.plateNumber} · {activeDiscipline.plateCaption}
                    </div>
                    <p className="font-portfolio-display text-lg leading-relaxed text-[#121210]/90">
                      {activeDiscipline.statement}
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-[#121210]/12 border-y border-[#121210]/12">
                  {activeDiscipline.works.map((work) => (
                    <article
                      key={work.index}
                      className="grid grid-cols-1 gap-3 py-5 md:grid-cols-12 md:gap-4"
                    >
                      <div className="font-typewriter text-xs font-bold tabular-nums text-[#4b4b47] md:col-span-2">
                        {work.index} · {work.year}
                      </div>
                      <div className="space-y-1.5 md:col-span-10">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h2 className="font-portfolio-display text-lg font-medium text-[#121210]">
                            {work.title}
                          </h2>
                          <span className="font-typewriter text-[11px] text-[#4b4b47]">
                            {work.client} / {work.medium}
                          </span>
                        </div>
                        <p className="font-typewriter text-xs leading-relaxed text-[#121210]/80">
                          {work.summary}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};
