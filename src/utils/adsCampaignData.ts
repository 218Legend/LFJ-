/**
 * Pure domain data, filtering, summary metrics, and brief validation for
 * Folder 03 (Ads) — standard editorial Paid Ads & Performance Creative page.
 *
 * Kept strictly DOM-free so filtering, ROAS calculations, and form validation
 * are deterministically verified via node:test.
 */

export type AdsChannelId =
  | 'all'
  | 'paid-social'
  | 'short-form'
  | 'search-shopping'
  | 'launch';

export interface AdsChannelOption {
  id: AdsChannelId;
  label: string;
}

export type AdsImageKey =
  | 'reel1'
  | 'reel2'
  | 'reel3'
  | 'reel4'
  | 'reel5'
  | 'reel6'
  | 'reel7';

export interface AdsScriptBeat {
  timecode: string;
  phase: string;
  direction: string;
}

export interface AdsBeforeAfterRow {
  metric: string;
  before: string;
  after: string;
  delta: string;
}

export interface AdsCampaignCase {
  id: string;
  index: string;
  client: string;
  sector: string;
  channel: Exclude<AdsChannelId, 'all'>;
  channelLabel: string;
  platformSpec: string;
  year: string;
  featured: boolean;
  headlineMetric: string;
  secondaryMetric: string;
  roasMultiple: number;
  monthlySpendK: number;
  spendDisplay: string;
  window: string;
  adHeadline: string;
  adCta: string;
  hookOpener: string;
  summary: string;
  imageKey: AdsImageKey;
  scriptBeats: AdsScriptBeat[];
  beforeAfter: AdsBeforeAfterRow[];
}

export interface AdsSystemStage {
  number: string;
  days: string;
  title: string;
  summary: string;
  deliverables: string[];
  surface: 'sage' | 'slate' | 'blush' | 'mist';
  colSpanClass: string;
}

export interface AdsFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface AdsBriefPayload {
  brand: string;
  email: string;
  channel: string;
  monthlySpend: string;
  notes: string;
}

export interface AdsBriefValidationResult {
  valid: boolean;
  error: string | null;
  referenceId?: string;
}

export const ADS_CHANNELS: AdsChannelOption[] = [
  { id: 'all', label: 'All 8 ads' },
  { id: 'paid-social', label: 'June · Hiring' },
  { id: 'short-form', label: 'September · Hiring & chair rent' },
];

export const ADS_SPEND_TIERS = [
  'Under €300 / mo',
  '€300 – €1,000 / mo',
  '€1,000 – €3,000 / mo',
  '€3,000+ / mo',
];

export const ADS_CHANNEL_FOCUS_OPTIONS = [
  'Meta ads (Facebook + Instagram)',
  'Google Search ads',
  'Recruiting ads (find staff)',
  'Not sure yet',
];

// Real ads LFJ ran for Wilson's Barbershop in 2026, as listed in Meta's public Ad Library.
// Reach = Meta's own EU reach figure per ad. Images are stills from LFJ's Wilson's footage.
export const ADS_CAMPAIGNS: AdsCampaignCase[] = [
  {
    id: 'wilsons-chair-rent',
    index: '01',
    client: "Wilson's Barbershop",
    sector: 'Barbershop · Haarlem',
    channel: 'short-form',
    channelLabel: 'Meta · Chair rental',
    platformSpec: 'Facebook, Instagram & Messenger · Video',
    year: '2026',
    featured: true,
    headlineMetric: '1,825 people reached',
    secondaryMetric: 'Sep 17 – 25, 2026',
    roasMultiple: 0,
    monthlySpendK: 0,
    spendDisplay: 'In Dutch',
    window: '9 days',
    adHeadline: 'Deel jij je omzet nog met de zaak?',
    adCta: 'Apply now',
    hookOpener: 'Opens with the question every employed barber knows: are you still sharing your takings with the shop?',
    summary: 'For barbers who want to work for themselves: rent your own chair for a fixed price per day and keep everything above it. No percentages, your own clients, your own hours.',
    imageKey: 'reel1',
    scriptBeats: [
      { timecode: 'Line 1', phase: 'Hook', direction: 'Deel jij je omzet nog met de zaak? (Still sharing your takings with the shop?)' },
      { timecode: 'Lines 2–4', phase: 'Offer', direction: 'Your own chair for a fixed price per day. What you earn above it is yours. No percentages, no cut, no discussion at the end of the month.' },
      { timecode: 'Checklist', phase: 'Proof + CTA', direction: 'Chair rent from €50 a day · your clients stay yours · you pick your days · family barbershop with international guests. Apply now.' },
    ],
    beforeAfter: [
      { metric: 'Hairstylist chair', before: 'Empty, stylist left', after: 'Filled, Oct 2026', delta: 'Hired' },
      { metric: 'Barbers', before: 'Looking', after: 'Two joined, Nov 2026', delta: '+2' },
      { metric: 'People reached', before: '–', after: '1,825', delta: 'This ad' },
    ],
  },
  {
    id: 'wilsons-new-destination',
    index: '02',
    client: "Wilson's Barbershop",
    sector: 'Barbershop · Haarlem',
    channel: 'paid-social',
    channelLabel: 'Meta · Hiring',
    platformSpec: 'Facebook & Instagram · Video',
    year: '2026',
    featured: true,
    headlineMetric: '1,136 people reached',
    secondaryMetric: 'Jun 25 – 30, 2026',
    roasMultiple: 0,
    monthlySpendK: 0,
    spendDisplay: 'In English',
    window: '6 days',
    adHeadline: 'Ready for a new destination in your barbering career?',
    adCta: 'Apply now',
    hookOpener: 'Speaks straight to stylists and barbers who feel stuck in a standard salon.',
    summary: "The first wave, on a €5-a-day test budget. It introduced Wilson's as Haarlem's #1 family barbershop, where culture, craftsmanship and community come together.",
    imageKey: 'reel5',
    scriptBeats: [
      { timecode: 'Line 1', phase: 'Hook', direction: 'Ready for a new destination in your barbering career?' },
      { timecode: 'Lines 2–3', phase: 'Problem', direction: 'Are you a talented hairstylist or barber looking for more than just a standard salon? A place where your skills, creativity and personality are truly valued?' },
      { timecode: 'Line 4', phase: 'Pitch + CTA', direction: "Welcome to Wilson's Barber, Haarlem's #1 family barbershop, where culture, craftsmanship and community come together. Apply now." },
    ],
    beforeAfter: [
      { metric: 'Hairstylist chair', before: 'Empty, stylist left', after: 'Filled, Oct 2026', delta: 'Hired' },
      { metric: 'Barbers', before: 'Looking', after: 'Two joined, Nov 2026', delta: '+2' },
      { metric: 'People reached', before: '–', after: '1,136', delta: 'This ad' },
    ],
  },
  {
    id: 'wilsons-stylist-left',
    index: '03',
    client: "Wilson's Barbershop",
    sector: 'Barbershop · Haarlem',
    channel: 'short-form',
    channelLabel: 'Meta · Hairstylist',
    platformSpec: 'Facebook, Instagram & Messenger · Video · 2 versions',
    year: '2026',
    featured: true,
    headlineMetric: 'Founder story, 2 versions',
    secondaryMetric: 'Sep 12 – 25, 2026',
    roasMultiple: 0,
    monthlySpendK: 0,
    spendDisplay: 'In Dutch',
    window: '14 days',
    adHeadline: 'Onze haarstylist is vertrokken.',
    adCta: 'Apply now',
    hookOpener: "In Lloyd's own words: their hairstylist left, and since then women in Haarlem keep asking him the same question.",
    summary: 'A founder-story ad: the demand is there, the chair is empty. It ran as two versions in one campaign.',
    imageKey: 'reel3',
    scriptBeats: [
      { timecode: 'Line 1', phase: 'Hook', direction: 'Onze haarstylist is vertrokken. (Our hairstylist has left.)' },
      { timecode: 'Line 2', phase: 'Story', direction: 'Since then, women in Haarlem keep asking Lloyd the same question.' },
      { timecode: 'End', phase: 'CTA', direction: 'Apply now.' },
    ],
    beforeAfter: [
      { metric: 'Hairstylist chair', before: 'Empty, stylist left', after: 'Filled, Oct 2026', delta: 'Hired' },
      { metric: 'Barbers', before: 'Looking', after: 'Two joined, Nov 2026', delta: '+2' },
      { metric: 'Versions tested', before: '–', after: '2', delta: 'A/B' },
    ],
  },
  {
    id: 'wilsons-barber-wanted',
    index: '04',
    client: "Wilson's Barbershop",
    sector: 'Barbershop · Haarlem',
    channel: 'short-form',
    channelLabel: 'Meta · Barber',
    platformSpec: 'Facebook, Instagram & Messenger · Video · 2 versions',
    year: '2026',
    featured: true,
    headlineMetric: 'Job ad, 2 versions',
    secondaryMetric: 'Sep 11 – 17, 2026',
    roasMultiple: 0,
    monthlySpendK: 0,
    spendDisplay: 'In English',
    window: '7 days',
    adHeadline: 'Looking for a skilled barber to join the team.',
    adCta: 'Apply now',
    hookOpener: "Wilson's Barbershop 'Caribbean Experience' in Haarlem is looking for a skilled barber.",
    summary: 'A short, direct job ad for barbers, run as two versions in one campaign.',
    imageKey: 'reel2',
    scriptBeats: [
      { timecode: 'Line 1', phase: 'Hook', direction: "Wilson's Barbershop 'Caribbean Experience' in Haarlem is looking for a skilled barber to join the team." },
      { timecode: 'Line 2', phase: 'Filter', direction: "If you've got the talent and the passion for great cuts and good vibes…" },
      { timecode: 'End', phase: 'CTA', direction: '…we want to hear from you. Apply now.' },
    ],
    beforeAfter: [
      { metric: 'Hairstylist chair', before: 'Empty, stylist left', after: 'Filled, Oct 2026', delta: 'Hired' },
      { metric: 'Barbers', before: 'Looking', after: 'Two joined, Nov 2026', delta: '+2' },
      { metric: 'Versions tested', before: '–', after: '2', delta: 'A/B' },
    ],
  },
  {
    id: 'wilsons-new-destination-2',
    index: '05',
    client: "Wilson's Barbershop",
    sector: 'Barbershop · Haarlem',
    channel: 'paid-social',
    channelLabel: 'Meta · Hiring',
    platformSpec: 'Facebook & Instagram · Video',
    year: '2026',
    featured: false,
    headlineMetric: '1,006 people reached',
    secondaryMetric: 'Jun 30 – Jul 5, 2026',
    roasMultiple: 0,
    monthlySpendK: 0,
    spendDisplay: 'In English',
    window: '6 days',
    adHeadline: 'Ready for a new destination?',
    adCta: 'Apply now',
    hookOpener: 'Are you a talented hairstylist or barber looking for more than just a standard salon?',
    summary: 'A second June version with a shorter opening line.',
    imageKey: 'reel4',
    scriptBeats: [
      { timecode: 'Line 1', phase: 'Hook', direction: 'Ready for a new destination?' },
      { timecode: 'Line 2', phase: 'Problem', direction: 'More than just a standard salon.' },
      { timecode: 'End', phase: 'CTA', direction: 'Apply now.' },
    ],
    beforeAfter: [
      { metric: 'Hairstylist chair', before: 'Empty, stylist left', after: 'Filled, Oct 2026', delta: 'Hired' },
      { metric: 'Barbers', before: 'Looking', after: 'Two joined, Nov 2026', delta: '+2' },
      { metric: 'People reached', before: '–', after: '1,006', delta: 'This ad' },
    ],
  },
  {
    id: 'wilsons-new-destination-3',
    index: '06',
    client: "Wilson's Barbershop",
    sector: 'Barbershop · Haarlem',
    channel: 'paid-social',
    channelLabel: 'Meta · Hiring',
    platformSpec: 'Facebook & Instagram · Video',
    year: '2026',
    featured: false,
    headlineMetric: '609 people reached',
    secondaryMetric: 'Jun 29 – Jul 4, 2026',
    roasMultiple: 0,
    monthlySpendK: 0,
    spendDisplay: 'In English',
    window: '6 days',
    adHeadline: 'Ready for a new destination?',
    adCta: 'Apply now',
    hookOpener: 'Are you a talented hairstylist or barber looking for more than just a standard salon?',
    summary: 'The third June version, tested alongside the other two.',
    imageKey: 'reel7',
    scriptBeats: [
      { timecode: 'Line 1', phase: 'Hook', direction: 'Ready for a new destination?' },
      { timecode: 'Line 2', phase: 'Problem', direction: 'More than just a standard salon.' },
      { timecode: 'End', phase: 'CTA', direction: 'Apply now.' },
    ],
    beforeAfter: [
      { metric: 'Hairstylist chair', before: 'Empty, stylist left', after: 'Filled, Oct 2026', delta: 'Hired' },
      { metric: 'Barbers', before: 'Looking', after: 'Two joined, Nov 2026', delta: '+2' },
      { metric: 'People reached', before: '–', after: '609', delta: 'This ad' },
    ],
  },
  {
    id: 'wilsons-hiring-hairstylist',
    index: '07',
    client: "Wilson's Barbershop",
    sector: 'Barbershop · Haarlem',
    channel: 'short-form',
    channelLabel: 'Meta · Hairstylist',
    platformSpec: 'Facebook & Instagram · Video',
    year: '2026',
    featured: false,
    headlineMetric: '385 people reached',
    secondaryMetric: 'Sep 7 – 11, 2026',
    roasMultiple: 0,
    monthlySpendK: 0,
    spendDisplay: 'In English',
    window: '5 days',
    adHeadline: "We're hiring!",
    adCta: 'Apply now',
    hookOpener: "Wilson's Barbershop Caribbean Experience is looking for a talented hairstylist to join the growing team.",
    summary: 'The opener of the September wave: a straight hiring ad for a hairstylist.',
    imageKey: 'reel5',
    scriptBeats: [
      { timecode: 'Line 1', phase: 'Hook', direction: "We're hiring!" },
      { timecode: 'Line 2', phase: 'Who', direction: 'A talented hairstylist for a growing team.' },
      { timecode: 'End', phase: 'CTA', direction: 'Apply now.' },
    ],
    beforeAfter: [
      { metric: 'Hairstylist chair', before: 'Empty, stylist left', after: 'Filled, Oct 2026', delta: 'Hired' },
      { metric: 'Barbers', before: 'Looking', after: 'Two joined, Nov 2026', delta: '+2' },
      { metric: 'People reached', before: '–', after: '385', delta: 'This ad' },
    ],
  },
  {
    id: 'wilsons-work-for-yourself',
    index: '08',
    client: "Wilson's Barbershop",
    sector: 'Barbershop · Haarlem',
    channel: 'short-form',
    channelLabel: 'Meta · Hairstylist',
    platformSpec: 'Facebook & Instagram · Video',
    year: '2026',
    featured: false,
    headlineMetric: '116 people reached',
    secondaryMetric: 'Sep 12 – 24, 2026',
    roasMultiple: 0,
    monthlySpendK: 0,
    spendDisplay: 'In Dutch',
    window: '13 days',
    adHeadline: 'Ben jij haarstylist en werk je liever voor jezelf dan voor een baas?',
    adCta: 'Apply now',
    hookOpener: 'For hairstylists who would rather work for themselves than for a boss.',
    summary: 'The chair-rental angle, aimed at hairstylists instead of barbers.',
    imageKey: 'reel6',
    scriptBeats: [
      { timecode: 'Line 1', phase: 'Hook', direction: 'Ben jij haarstylist en werk je liever voor jezelf dan voor een baas?' },
      { timecode: 'Line 2', phase: 'Offer', direction: 'Rent your own chair at Wilson’s in Haarlem.' },
      { timecode: 'End', phase: 'CTA', direction: 'Apply now.' },
    ],
    beforeAfter: [
      { metric: 'Hairstylist chair', before: 'Empty, stylist left', after: 'Filled, Oct 2026', delta: 'Hired' },
      { metric: 'Barbers', before: 'Looking', after: 'Two joined, Nov 2026', delta: '+2' },
      { metric: 'People reached', before: '–', after: '116', delta: 'This ad' },
    ],
  },
];

export const ADS_SYSTEM_STAGES: AdsSystemStage[] = [
  {
    number: '01.',
    days: 'Week 1',
    title: 'Goal & angle',
    summary: 'What do you need more of: customers, bookings or staff? We pick one goal, one offer and two angles worth testing.',
    deliverables: ['One clear goal per campaign', 'Two hooks to test against each other', 'Ad copy in Dutch and English'],
    surface: 'sage',
    colSpanClass: 'lg:col-span-7',
  },
  {
    number: '02.',
    days: 'Week 1',
    title: 'Filmed in your business',
    summary: 'We shoot short vertical videos on location, with your real team in your real place. No stock footage.',
    deliverables: ['Vertical video for Reels and Stories', 'Captions on screen', 'Versions for the feed'],
    surface: 'slate',
    colSpanClass: 'lg:col-span-5',
  },
  {
    number: '03.',
    days: 'Week 2',
    title: 'Test two versions',
    summary: 'Both ads run in one campaign on a small daily budget, so Meta shows us which one people respond to.',
    deliverables: ['A/B test inside one campaign', 'Tight local targeting', 'Lead form, WhatsApp or a call'],
    surface: 'blush',
    colSpanClass: 'lg:col-span-5',
  },
  {
    number: '04.',
    days: 'Week 3 +',
    title: 'Back the winner',
    summary: 'The better ad gets the budget. Every week you get a short report: what we spent, who saw it and what came back.',
    deliverables: ['Weekly report in plain language', 'New hooks when results drop', 'Monthly check-in'],
    surface: 'mist',
    colSpanClass: 'lg:col-span-7',
  },
];

export const ADS_FAQ_ITEMS: AdsFaqItem[] = [
  {
    id: 'faq-minimum',
    question: 'What budget do I need?',
    answer: "You can start small. Wilson's first test ran on €5 a day. Before you spend anything, we tell you what makes sense for your goal.",
  },
  {
    id: 'faq-buying',
    question: 'Do you only make the ads, or run them too?',
    answer: 'Both. We film and write the ads, set up the campaign in Meta Ads Manager and look after it week by week.',
  },
  {
    id: 'faq-usage',
    question: 'Can ads help me hire staff?',
    answer: "Yes. Wilson's Barbershop ran eight recruiting ads with us in 2026. Since then a hairstylist and two barbers have joined the team.",
  },
  {
    id: 'faq-turnaround',
    question: 'How fast can ads go live?',
    answer: 'Once we have filmed, usually within a few days. Meta reviews every new ad first, which normally takes less than 24 hours.',
  },
];

export function filterAdsCampaigns(
  campaigns: AdsCampaignCase[],
  channel: AdsChannelId
): AdsCampaignCase[] {
  if (channel === 'all') return campaigns;
  return campaigns.filter((c) => c.channel === channel);
}

export function computePortfolioRoasSummary(campaigns: AdsCampaignCase[]): {
  campaignCount: number;
  medianRoas: string;
  totalMonthlySpendK: number;
} {
  if (campaigns.length === 0) {
    return { campaignCount: 0, medianRoas: '0.0×', totalMonthlySpendK: 0 };
  }
  const sortedRoas = [...campaigns]
    .map((c) => c.roasMultiple)
    .sort((a, b) => a - b);
  const mid = Math.floor(sortedRoas.length / 2);
  const median =
    sortedRoas.length % 2 === 0
      ? (sortedRoas[mid - 1] + sortedRoas[mid]) / 2
      : sortedRoas[mid];
  const totalMonthlySpendK = campaigns.reduce((acc, c) => acc + c.monthlySpendK, 0);

  return {
    campaignCount: campaigns.length,
    medianRoas: `${median.toFixed(1)}×`,
    totalMonthlySpendK,
  };
}

export function validateAdsSprintBrief(
  payload: AdsBriefPayload
): AdsBriefValidationResult {
  const brand = payload.brand.trim();
  const email = payload.email.trim();
  const notes = payload.notes.trim();

  if (brand.length < 2) {
    return { valid: false, error: 'Please enter your brand name or website URL.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { valid: false, error: 'Please enter a valid work email address.' };
  }
  if (notes.length < 10) {
    return {
      valid: false,
      error: 'Share a short note on your current ad bottleneck or launch goal (10+ characters).',
    };
  }

  const hash = Math.abs(
    brand.length * 61 + email.length * 37 + notes.length * 19
  );
  const referenceId = `ADS-26-${String((hash % 899) + 100)}`;
  return { valid: true, error: null, referenceId };
}
