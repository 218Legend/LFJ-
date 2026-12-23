import React from 'react';
import { REAL_WEBSITE_PLATES } from '../utils/websitesChoreography';
import { SPRINT_PHASES } from './WebsitesProductShowcase';

/**
 * Plain version of the Websites page, written into websites.html at build time.
 * Google and AI tools can read it without running JavaScript, and visitors see the
 * headline straight away while the animated page loads and takes its place.
 */
export const WebsitesStatic: React.FC = () => (
  <main className="relative min-h-screen w-full bg-[#15120f] text-[#f6f1e8]">
    <header className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <h1 className="font-editorial-serif text-[clamp(3.1rem,9.2vw,8.6rem)] leading-[0.95] font-normal tracking-[-0.025em]">
        We build <span className="italic">websites</span> people remember.
      </h1>
      <p className="font-portfolio-display mt-7 max-w-[34ch] text-[13px] leading-[1.45] text-[#b3aa9c]">
        A two-founder studio in Amsterdam. Strategy, design and code, live in weeks.
      </p>
    </header>
    <div className="font-portfolio-display mx-auto max-w-[760px] space-y-14 px-5 pb-28 text-[15px] leading-relaxed text-[#b3aa9c]">
      <section>
        <h2 className="text-3xl font-medium text-[#f6f1e8]">Websites we&apos;ve built</h2>
        {REAL_WEBSITE_PLATES.map((site) => (
          <article key={site.id} className="mt-8">
            <h3 className="text-xl font-medium text-[#f6f1e8]">
              <a href={`https://${site.domain}`}>{site.client}</a>
            </h3>
            <p className="mt-2">{site.summary}</p>
            <ul className="mt-2 list-disc pl-5">
              {site.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <section>
        <h2 className="text-3xl font-medium text-[#f6f1e8]">From first call to a live site</h2>
        {SPRINT_PHASES.map((phase) => (
          <div key={phase.number} className="mt-6">
            <h3 className="text-xl font-medium text-[#f6f1e8]">{phase.title}</h3>
            <p className="mt-2">{phase.description}</p>
            <ul className="mt-2 list-disc pl-5">
              {phase.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <p>
        Websites are priced per project. See <a href="/pricing" className="underline">pricing</a>, look at our{' '}
        <a href="/#content" className="underline">video work</a> or{' '}
        <a href="mailto:dylan@lfjmarketing.com" className="underline">email us</a> to book a free strategy call.
      </p>
    </div>
  </main>
);
