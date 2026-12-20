import React from 'react';

interface PaperCanvasProps {
  /** Kept for compatibility: 'overprint' used to add grain on top; it is now off. */
  variant?: 'base' | 'overprint';
}

/**
 * Page background: smooth dark brown with slow, warm ambient light.
 * - No visible grain (the speckled texture is gone).
 * - Three very soft glows drift slowly, like light moving across a dark studio.
 * - Pure CSS gradients + transform animation: runs on the GPU, costs almost nothing.
 */
export const PaperCanvas: React.FC<PaperCanvasProps> = ({ variant = 'base' }) => {
  if (variant === 'overprint') return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#120f0c]">
      {/* Base: smooth warm gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 50% 0%, #1f1a15 0%, #17130f 45%, #110e0b 100%)',
        }}
      />
      {/* Ambient glows */}
      <div className="lfj-glow lfj-glow-a" />
      <div className="lfj-glow lfj-glow-b" />
      <div className="lfj-glow lfj-glow-c" />
      {/* Soft vignette so the edges fall off into darkness */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(140% 110% at 50% 45%, transparent 55%, rgba(8,6,5,0.55) 100%)',
        }}
      />
      {/* Barely-there dither so the gradients never show banding (invisible as texture) */}
      <div
        className="absolute inset-0 opacity-[0.018]"
        style={{ backgroundImage: "url('/images/grain.png')", backgroundSize: '160px 160px' }}
      />
    </div>
  );
};
