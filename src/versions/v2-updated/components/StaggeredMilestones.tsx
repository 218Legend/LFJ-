import React, { useMemo } from 'react';
import { Award, Clapperboard, Film } from 'lucide-react';
import { MILESTONE_METRICS, MilestoneMetric } from '../data/filmPortfolioData';
import { generateMilestoneDotMatrix } from '../utils/filmPortfolioLogic';

const DotMatrixGraphic: React.FC<{ variant: MilestoneMetric['variant'] }> = ({
  variant,
}) => {
  const cells = useMemo(() => generateMilestoneDotMatrix(variant, 17, 11), [variant]);

  const fillForIntensity = (intensity: 0 | 1 | 2 | 3) => {
    if (intensity === 3) return '#c7bab0';
    if (intensity === 2) return 'rgba(232,232,228,0.52)';
    if (intensity === 1) return 'rgba(232,232,228,0.18)';
    return 'rgba(232,232,228,0.05)';
  };

  return (
    <svg
      viewBox="0 0 272 176"
      className="h-auto w-full"
      role="img"
      aria-label={`${variant} dot matrix graphic`}
    >
      {cells.map((cell) => (
        <rect
          key={`${cell.col}-${cell.row}`}
          x={cell.col * 16 + 3}
          y={cell.row * 16 + 3}
          width={cell.intensity === 3 ? 9 : 7}
          height={cell.intensity === 3 ? 9 : 7}
          rx={variant === 'laurel' ? 4.5 : 1.5}
          fill={fillForIntensity(cell.intensity)}
        />
      ))}
    </svg>
  );
};

export const StaggeredMilestones: React.FC = () => {
  const iconForVariant = (variant: MilestoneMetric['variant']) => {
    if (variant === 'wave') return <Film className="h-4 w-4" aria-hidden="true" />;
    if (variant === 'laurel') return <Award className="h-4 w-4" aria-hidden="true" />;
    return <Clapperboard className="h-4 w-4" aria-hidden="true" />;
  };

  // Staggered vertical elevation matching 00:25-00:28 (left lowest, middle stepped up, right highest)
  const staggerClasses = ['lg:mt-24', 'lg:mt-12', 'lg:mt-0'];

  return (
    <section
      id="milestones"
      aria-label="Production milestones"
      className="relative z-10 overflow-hidden py-20 md:py-28"
    >
      {/* Subtle dotted wireframe arc top-left (matching 00:24-00:28) */}
      <svg
        viewBox="0 0 420 260"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 top-0 h-56 w-96 opacity-35"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse
            key={i}
            cx="120"
            cy="20"
            rx={180 + i * 42}
            ry={95 + i * 24}
            stroke="#121210"
            strokeOpacity={0.22 - i * 0.03}
            strokeWidth="1"
            strokeDasharray="3 5"
          />
        ))}
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="max-w-lg">
          <h2 className="font-portfolio-display text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#121210] [text-wrap:balance]">
            Already screening across
            <br />
            <span className="text-[#4b4b47]">festivals and cinemas worldwide.</span>
          </h2>
        </div>

        {/* Three Staggered Vertical Milestone Cards */}
        <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:mt-4 lg:grid-cols-3">
          {MILESTONE_METRICS.map((metric, idx) => (
            <article
              key={metric.id}
              className={`flex flex-col justify-between overflow-hidden rounded-2xl border border-[#121210]/16 bg-[#191917] p-6 text-[#efefe9] shadow-[0_22px_50px_rgba(18,18,16,0.12)] md:p-7 ${staggerClasses[idx]}`}
            >
              <div>
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-[#262623] text-[#c7bab0]">
                  {iconForVariant(metric.variant)}
                </div>

                <div className="font-portfolio-display mt-6 text-4xl font-semibold tracking-[-0.03em] tabular-nums text-[#efefe9] md:text-5xl">
                  {metric.value}
                </div>
                <div className="font-typewriter mt-2 text-xs font-bold tracking-[0.04em] text-[#c7bab0] uppercase">
                  {metric.label}
                </div>
                <p className="font-portfolio-display mt-2 text-sm leading-relaxed text-[#efefe9]/70">
                  {metric.detail}
                </p>
              </div>

              {/* Custom Pixel-Art / Dot-Matrix Iconography at Bottom */}
              <div className="mt-8 border-t border-white/10 pt-5">
                <DotMatrixGraphic variant={metric.variant} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
