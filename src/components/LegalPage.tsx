import React, { useEffect } from 'react';
import {
  COMPANY,
  PRIVACY,
  PRIVACY_INTRO,
  TERMS,
  TERMS_DATE,
  TERMS_INTRO,
  TERMS_PDF,
} from '../data/legal';
import { linkClick } from '../utils/router';
import { SiteFooter } from './SiteFooter';

/** Terms of service (/terms) and privacy notice (/privacy). The text lives in data/legal.ts. */
export const LegalPage: React.FC<{ kind: 'terms' | 'privacy' }> = ({ kind }) => {
  const isTerms = kind === 'terms';
  const title = isTerms ? 'Terms of service' : 'Privacy';
  const sections = isTerms ? TERMS : PRIVACY;
  const other = isTerms ? { label: 'Privacy', to: '/privacy' } : { label: 'Terms of service', to: '/terms' };

  useEffect(() => {
    const prev = document.title;
    document.title = `${title} | LFJ Marketing`;
    window.scrollTo(0, 0);
    return () => {
      document.title = prev;
    };
  }, [title]);

  const details: [string, React.ReactNode][] = [
    ['Company', `${COMPANY.name}, ${COMPANY.legalForm}`],
    ['Based in', COMPANY.city],
    ['KVK number', COMPANY.kvk],
    ...(COMPANY.vat ? ([['VAT number', COMPANY.vat]] as [string, string][]) : []),
    ['Email', <a key="email" href={`mailto:${COMPANY.email}`} className="underline underline-offset-4 hover:text-white">{COMPANY.email}</a>],
    ['Phone', <a key="phone" href={COMPANY.phoneHref} className="underline underline-offset-4 hover:text-white">{COMPANY.phone}</a>],
  ];

  return (
    <div className="legal-page relative z-10 min-h-screen text-[#f6f1e8]">
      <main className="font-portfolio-display mx-auto w-[min(760px,calc(100%-40px))] pb-24 pt-[136px] md:pt-[160px]">
        <h1 className="text-[clamp(2.4rem,5vw,3.6rem)] leading-[1.02] font-medium tracking-[-0.04em]">{title}</h1>
        <p className="mt-5 text-base leading-relaxed text-[#b3aa9c]">{isTerms ? TERMS_INTRO : PRIVACY_INTRO}</p>
        <p className="mt-3 text-sm text-[#b3aa9c]">
          Valid from {TERMS_DATE}
          <span className="no-print">
            {isTerms && (
              <>
                {' · '}
                <a href={TERMS_PDF} download className="text-[#f6f1e8] underline underline-offset-4 hover:text-white">
                  Download as PDF
                </a>
              </>
            )}
            {' · '}
            <a
              href={other.to}
              onClick={(e) => linkClick(e, other.to)}
              className="text-[#f6f1e8] underline underline-offset-4 hover:text-white"
            >
              {other.label}
            </a>
          </span>
        </p>

        <dl className="mt-10 grid grid-cols-[auto_1fr] gap-x-8 gap-y-2 rounded-[20px] border border-white/10 bg-[#1b1713] p-6 text-[15px] sm:p-7">
          {details.map(([label, value]) => (
            <React.Fragment key={label}>
              <dt className="text-[#b3aa9c]">{label}</dt>
              <dd className="min-w-0 break-words">{value}</dd>
            </React.Fragment>
          ))}
        </dl>

        {sections.map((section, i) => (
          <section key={section.title} className="mt-12">
            <h2 className="text-[1.4rem] leading-tight font-medium tracking-[-0.02em]">
              {i + 1}. {section.title}
            </h2>
            <ol className="mt-4 space-y-3">
              {section.clauses.map((clause, j) => (
                <li key={clause} className="flex gap-4 text-base leading-relaxed text-[#cfc7ba]">
                  <span className="w-9 shrink-0 text-[#b3aa9c] tabular-nums">
                    {i + 1}.{j + 1}
                  </span>
                  <span className="min-w-0">{clause}</span>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </main>

      <SiteFooter />
    </div>
  );
};
