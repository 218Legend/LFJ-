/**
 * Pricing page content. Prices are LFJ's current packages (excl. VAT).
 * Change the numbers here and the page updates.
 */
export interface PricingPackage {
  name: string;
  price: string;
  per: string;
  forWho: string;
  features: string[];
  popular?: boolean;
}

export const PRICING_INTRO =
  'Monthly packages, prices excluding VAT. No long lock-in: cancel with 30 days’ notice. Two revision rounds per video are included.';

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    name: 'Starter',
    price: '€1,200',
    per: '/month',
    forWho: 'For a first consistent presence.',
    features: ['8–12 short videos a month', 'Content calendar', 'Basic reporting', '2 revision rounds per video'],
  },
  {
    name: 'Growth',
    price: '€2,200',
    per: '/month',
    forWho: 'For a steady flow of leads.',
    features: ['16–20 short videos a month', 'Content strategy', '2 platforms', 'Monthly call'],
    popular: true,
  },
  {
    name: 'Studio + AI',
    price: '€3,800',
    per: '/month',
    forWho: 'For brands that want visibility and systems.',
    features: ['Full video production', 'AI visibility (AEO) monitoring', 'AI call bot or automation'],
  },
];

export const PRICING_ADDONS: { label: string; price: string }[] = [
  { label: 'AEO audit (one-time)', price: 'from €1,500' },
  { label: 'AI call bot setup', price: 'from €800, plus management from €400/month' },
  { label: 'Extra revisions or rush work', price: 'billed separately' },
];

export const PRICING_FAQ: { q: string; a: string }[] = [
  {
    q: 'Are the prices fixed?',
    a: 'They are starting prices per month, excluding VAT. The exact price depends on the number of videos, platforms and AI services; you get a clear scope before you start.',
  },
  {
    q: 'Is there a long contract?',
    a: 'No. Every package is monthly, without a long lock-in. You can cancel with 30 days’ notice.',
  },
  {
    q: 'Which package should I start with?',
    a: 'Starter for a first consistent presence, Growth for a steady flow of leads, Studio + AI if you want video, AI visibility and automation together. Not sure? The strategy call is free.',
  },
  {
    q: 'What about a website or ads?',
    a: 'Websites and ad campaigns are priced per project, depending on what you need. We scope it with you on the free strategy call.',
  },
  {
    q: 'How many revisions are included?',
    a: 'Two revision rounds per video. Extra revisions or rush work are billed separately.',
  },
];
