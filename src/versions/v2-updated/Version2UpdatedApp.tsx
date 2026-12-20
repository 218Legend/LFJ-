/**
 * ============================================================================
 * VERSION 2 (UPDATED) — Film Portfolio & Directorial Showcase
 * ============================================================================
 * Built using the AgentMail layout, structural rhythm, and interactive motions
 * adapted for Saachi Sadhwani's film portfolio while preserving the original
 * warm uncoated paper & monochrome charcoal palette.
 */
import React, { useState } from 'react';
import { PaperCanvas } from '../../components/PaperCanvas';
import { NavbarV2 } from './components/NavbarV2';
import { HeroFolderSection } from './components/HeroFolderSection';
import { PartnerLogoBar } from './components/PartnerLogoBar';
import { NumberedFilmShowcase } from './components/NumberedFilmShowcase';
import { StackedCraftTabs } from './components/StackedCraftTabs';
import { StaggeredMilestones } from './components/StaggeredMilestones';
import { TestimonialsAndCaseStudy } from './components/TestimonialsAndCaseStudy';
import { InteractiveSpecViewer } from './components/InteractiveSpecViewer';
import { CapabilitiesAndCTA } from './components/CapabilitiesAndCTA';
import { FooterV2 } from './components/FooterV2';
import { ActiveModalV2, FilmModalsV2 } from './components/FilmModalsV2';

interface Version2UpdatedAppProps {
  onRollbackToV1: () => void;
}

export const Version2UpdatedApp: React.FC<Version2UpdatedAppProps> = ({
  onRollbackToV1,
}) => {
  const [activeModal, setActiveModal] = useState<ActiveModalV2>({ type: 'none' });

  const openShowreel = (initialTabId?: string) => {
    setActiveModal({ type: 'showreel', initialTabId });
  };

  const openBooking = (defaultProjectType?: string) => {
    setActiveModal({ type: 'booking', defaultProjectType });
  };

  return (
    <div
      data-version="v2-updated"
      className="relative min-h-screen w-full overflow-x-clip bg-[#e8e8e4] text-[#121210]"
    >
      {/* Preserved uncoated warm paper texture from Version 1 */}
      <PaperCanvas variant="base" />

      {/* Section 1: Sticky Top Navbar */}
      <NavbarV2
        onOpenShowreel={() => openShowreel()}
        onOpenBooking={() => openBooking('Narrative Film')}
      />

      <main className="relative z-10">
        {/* Section 2: Hero with Interactive Stacked Film Reel Folder over Wireframe Globe */}
        <HeroFolderSection onOpenShowreel={openShowreel} />

        {/* Section 3: Monochrome Studio & Festival Logo Bar */}
        <PartnerLogoBar />

        {/* Section 4: Interactive Numbered Filmography Showcase (01–06) */}
        <NumberedFilmShowcase
          onSelectFilm={(film) => setActiveModal({ type: 'film', film })}
        />

        {/* Section 5: Stacked Feature Tabs (01, 02, 03) */}
        <StackedCraftTabs />

        {/* Section 6: Staggered Metrics / Milestones Grid with Dot-Matrix Art */}
        <StaggeredMilestones />

        {/* Section 7: Testimonials & Highlighted Flagship Case Study */}
        <TestimonialsAndCaseStudy
          onOpenFilmCaseStudy={(film) => setActiveModal({ type: 'film', film })}
        />

        {/* Section 8: Interactive Technical Media / Spec Viewer */}
        <InteractiveSpecViewer
          onOpenBooking={() => openBooking('Technical Rider Request')}
          onOpenShowreel={() => openShowreel('narrative-reel')}
        />

        {/* Sections 9 & 10: Three-Column Capabilities Grid & Bottom CTA Banner */}
        <CapabilitiesAndCTA
          onOpenBooking={openBooking}
          onOpenShowreel={() => openShowreel()}
        />
      </main>

      {/* Section 11: Minimal Footer with Newsletter & Rollback to Version 1 (Backup) */}
      <FooterV2
        onOpenShowreel={() => openShowreel()}
        onOpenBooking={() => openBooking('Narrative Film')}
        onRollbackToV1={onRollbackToV1}
      />

      {/* Subtle overprint paper grain matching Version 1 */}
      <PaperCanvas variant="overprint" />

      {/* Working Showreel, Film Case Study, and Production Booking Modals */}
      <FilmModalsV2
        modal={activeModal}
        onClose={() => setActiveModal({ type: 'none' })}
        onSwitchToBooking={(projectType) => openBooking(projectType)}
        onSwitchToShowreel={(tabId) => openShowreel(tabId)}
      />
    </div>
  );
};
