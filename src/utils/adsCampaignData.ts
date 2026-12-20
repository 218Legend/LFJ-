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
  | 'apothecary'
  | 'footwear'
  | 'eyewear'
  | 'solen'
  | 'varma'
  | 'koma'
  | 'onda';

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
  { id: 'all', label: 'All Work' },
  { id: 'paid-social', label: 'Paid Social' },
  { id: 'short-form', label: 'Short-Form Video' },
  { id: 'search-shopping', label: 'Search & Shopping' },
  { id: 'launch', label: 'Launch Drops' },
];

export const ADS_SPEND_TIERS = [
  '$15K – $40K / mo',
  '$40K – $100K / mo',
  '$100K – $250K / mo',
  '$250K+ / mo',
];

export const ADS_CHANNEL_FOCUS_OPTIONS = [
  'Meta Paid Social (Reels + Static)',
  'TikTok Spark & Short-Form Video',
  'Full-Funnel Creative + Media Sprint',
  'Product Launch Drop & Shopping Feeds',
];

export const ADS_CAMPAIGNS: AdsCampaignCase[] = [
  {
    id: 'ads-botanica',
    index: '01',
    client: 'Sola Apothecary',
    sector: 'Botanical Skincare',
    channel: 'paid-social',
    channelLabel: 'Paid Social',
    platformSpec: 'Meta Reels + 4:5 Editorial Static',
    year: '2026',
    featured: true,
    headlineMetric: '5.2× Blended ROAS',
    secondaryMetric: '-38% First-Order CPA',
    roasMultiple: 5.2,
    monthlySpendK: 85,
    spendDisplay: '$85K / mo',
    window: '90-Day Scale',
    adHeadline: 'Cold-pressed amber botanicals. Zero synthetic fill.',
    adCta: 'Shop Discovery Set',
    hookOpener:
      'Macro sunlight refraction through amber glass on wet travertine — 1.6s silent visual pause before a single line of ingredient proof appears.',
    summary:
      'Replaced crowded influencer talking-heads with tactile sunlit product rituals and plain-spoken formulation cards, lifting cold-traffic conversion 2.4×.',
    imageKey: 'apothecary',
    scriptBeats: [
      {
        timecode: '00–03s',
        phase: 'Visual Hook',
        direction:
          'Locked medium-format frame of amber bottle with shifting olive-leaf shadows; ambient water sound only, zero voiceover.',
      },
      {
        timecode: '03–11s',
        phase: 'Proof & Texture',
        direction:
          'Three crisp 2-second texture cuts paired with clean ingredient origin lines (4 cold-pressed oils, glass-bottled in Grasse).',
      },
      {
        timecode: '11–18s',
        phase: 'Conversion Frame',
        direction:
          'Quiet end-card featuring the 3-piece discovery kit, verified 60-day refill rate, and direct single-tap cart offer.',
      },
    ],
    beforeAfter: [
      { metric: 'Blended ROAS', before: '2.1×', after: '5.2×', delta: '+148%' },
      { metric: 'First-Order CPA', before: '$68', after: '$42', delta: '-38%' },
      { metric: '3-Second Thumbstop', before: '21%', after: '44%', delta: '+23 pts' },
      { metric: 'Monthly Spend', before: '$28K', after: '$85K', delta: '3.0× scale' },
    ],
  },
  {
    id: 'ads-marlo',
    index: '02',
    client: 'Marlo Footwear',
    sector: 'Architectural Footwear',
    channel: 'launch',
    channelLabel: 'Launch Drops',
    platformSpec: 'Meta Advantage+ & YouTube Shorts',
    year: '2026',
    featured: true,
    headlineMetric: '$1.14M Launch Rev',
    secondaryMetric: '4.9× Launch ROAS',
    roasMultiple: 4.9,
    monthlySpendK: 130,
    spendDisplay: '$130K / mo',
    window: '45-Day Drop',
    adHeadline: 'Italian calfskin on a hand-cast rubber sole.',
    adCta: 'Explore Edition 04',
    hookOpener:
      'Raking concrete studio shadow sweeps across the suede profile while crisp heel-tap foley cuts through muted feeds.',
    summary:
      'Engineered an 18-variant modular launch pack pairing sculptural product stills with material close-ups, selling out 4,200 pairs in six weeks.',
    imageKey: 'footwear',
    scriptBeats: [
      {
        timecode: '00–03s',
        phase: 'Visual Hook',
        direction:
          'Diagonal sunlight slides across raw concrete plinth revealing suede grain and stitched outsole silhouette.',
      },
      {
        timecode: '03–12s',
        phase: 'Craft Breakdown',
        direction:
          'Rapid tactile macro sequence: full-grain lining, cork footbed, and resoleable tread—captioned in concise 5-word lines.',
      },
      {
        timecode: '12–20s',
        phase: 'Drop Scarcity',
        direction:
          'Numbered run callout (Edition 04 · 4,200 pairs) with direct size-availability landing link.',
      },
    ],
    beforeAfter: [
      { metric: 'Launch ROAS', before: '2.4×', after: '4.9×', delta: '+104%' },
      { metric: 'Outbound CTR', before: '1.1%', after: '2.9%', delta: '+164%' },
      { metric: 'Cost per Purchase', before: '$79', after: '$46', delta: '-42%' },
      { metric: 'Attributed Revenue', before: '$310K', after: '$1.14M', delta: '3.7× lift' },
    ],
  },
  {
    id: 'ads-verona',
    index: '03',
    client: 'Lucca Eyewear',
    sector: 'Optical & Sunwear',
    channel: 'short-form',
    channelLabel: 'Short-Form Video',
    platformSpec: 'TikTok Spark + IG Reels',
    year: '2025',
    featured: true,
    headlineMetric: '46% 3-Sec Hold',
    secondaryMetric: '5.4× First-Order ROAS',
    roasMultiple: 5.4,
    monthlySpendK: 96,
    spendDisplay: '$96K / mo',
    window: 'Q3–Q4 Sprint',
    adHeadline: 'Hand-finished Mazzucchelli acetate. Zero logo shout.',
    adCta: 'Try Home Kit',
    hookOpener:
      'Overhead espresso-table drop where tortoise frames snap softly onto an open linen monograph—out-holding studio commercials 2.8×.',
    summary:
      'Shot 12 unhurried Mediterranean daylight vignettes on 35mm and iPhone Pro side-by-side, turning quiet editorial taste into a top-performing acquisition funnel.',
    imageKey: 'eyewear',
    scriptBeats: [
      {
        timecode: '00–03s',
        phase: 'Visual Hook',
        direction:
          'Natural sunlit hand places tortoise frames beside ceramic espresso cup with authentic hinge click audio.',
      },
      {
        timecode: '03–10s',
        phase: 'Fit & Weight Proof',
        direction:
          'Two-frame comparison showing 28-gram balance, five-barrel steel hinge, and zero nose-bridge slip.',
      },
      {
        timecode: '10–17s',
        phase: 'Home Try-On CTA',
        direction:
          'Split frame highlighting the free 3-pair home try-on kit with prepaid return slip.',
      },
    ],
    beforeAfter: [
      { metric: '3-Second Hold Rate', before: '19%', after: '46%', delta: '+27 pts' },
      { metric: 'First-Order ROAS', before: '2.2×', after: '5.4×', delta: '+145%' },
      { metric: 'Try-On Kit CPA', before: '$34', after: '$17', delta: '-50%' },
      { metric: 'Monthly Spend', before: '$30K', after: '$96K', delta: '3.2× scale' },
    ],
  },
  {
    id: 'ads-solen',
    index: '04',
    client: 'Solen Arch',
    sector: 'Architectural Practice',
    channel: 'search-shopping',
    channelLabel: 'Search & Shopping',
    platformSpec: 'High-Intent Search + Meta Retargeting',
    year: '2026',
    featured: true,
    headlineMetric: '4.8× Pipeline ROAS',
    secondaryMetric: '+142% Qualified Leads',
    roasMultiple: 4.8,
    monthlySpendK: 48,
    spendDisplay: '$48K / mo',
    window: '90-Day Retainer',
    adHeadline: 'Private limestone residences designed around daylight.',
    adCta: 'Request Monograph',
    hookOpener:
      '6-second continuous courtyard light shift paired with exact build-cost transparency—filtering out tire-kickers before the first click.',
    summary:
      'Paired high-intent architectural search capture with calm visual retargeting reels, cutting cost per qualified consultation by more than half.',
    imageKey: 'solen',
    scriptBeats: [
      {
        timecode: '00–03s',
        phase: 'Visual Hook',
        direction:
          'Silent morning reflection across limestone courtyard pool; zero flashy transitions.',
      },
      {
        timecode: '03–12s',
        phase: 'Qualification Beat',
        direction:
          'On-screen spatial specs (420 sqm · 14-month build · fixed fee structure) that immediately qualify serious private clients.',
      },
      {
        timecode: '12–18s',
        phase: 'Consultation Offer',
        direction:
          'Direct invitation to download the 2026 residential monograph and schedule a site feasibility review.',
      },
    ],
    beforeAfter: [
      { metric: 'Pipeline ROAS', before: '1.9×', after: '4.8×', delta: '+153%' },
      { metric: 'Cost per Qualified Lead', before: '$118', after: '$49', delta: '-58%' },
      { metric: 'Studio Inquiries', before: '14 / mo', after: '34 / mo', delta: '+142%' },
      { metric: 'Landing Bounce Rate', before: '64%', after: '29%', delta: '-35 pts' },
    ],
  },
  {
    id: 'ads-varma',
    index: '05',
    client: 'Atelier Varma',
    sector: 'Luxury Ready-to-Wear',
    channel: 'paid-social',
    channelLabel: 'Paid Social',
    platformSpec: 'Meta Reels + Founder Editorial Cuts',
    year: '2025',
    featured: false,
    headlineMetric: '-41% Acquisition CPA',
    secondaryMetric: '$640K Attributed',
    roasMultiple: 4.6,
    monthlySpendK: 72,
    spendDisplay: '$72K / mo',
    window: '60-Day Sprint',
    adHeadline: 'Raw hand-loomed silk tailored for ten winters.',
    adCta: 'View Autumn Coats',
    hookOpener:
      'Macro raw-silk weave audio paired with a single cost-per-wear comparison line in frame one.',
    summary:
      'Shifted spend away from generic studio lookbooks into tactile craft-first cuts that doubled cold-audience click-through rate.',
    imageKey: 'varma',
    scriptBeats: [
      {
        timecode: '00–03s',
        phase: 'Visual Hook',
        direction: 'Close-up hand brushing draped raw silk beside tailored wool lapel.',
      },
      {
        timecode: '03–10s',
        phase: 'Value Anchor',
        direction: 'Plain typographic line contrasting fast-luxury markups against direct atelier weaving.',
      },
      {
        timecode: '10–16s',
        phase: 'Collection CTA',
        direction: 'Direct click to autumn coat sizing guide and private showroom appointments.',
      },
    ],
    beforeAfter: [
      { metric: 'Acquisition CPA', before: '$94', after: '$55', delta: '-41%' },
      { metric: 'Cold CTR', before: '1.4%', after: '3.2%', delta: '+129%' },
      { metric: 'Attributed Sales', before: '$240K', after: '$640K', delta: '2.7× lift' },
    ],
  },
  {
    id: 'ads-koma',
    index: '06',
    client: 'Koma Objects',
    sector: 'Industrial Design',
    channel: 'short-form',
    channelLabel: 'Short-Form Video',
    platformSpec: 'TikTok Spark + Meta Advantage+',
    year: '2025',
    featured: false,
    headlineMetric: '5.1× Blended ROAS',
    secondaryMetric: '14 Winning Hooks',
    roasMultiple: 5.1,
    monthlySpendK: 115,
    spendDisplay: '$115K / mo',
    window: 'Q4 Scale',
    adHeadline: 'Machined brass and stoneware built to outlast trends.',
    adCta: 'Shop Objects',
    hookOpener:
      'Unscripted object weight & acoustic drop-test on bare limestone outperformed polished studio spots 3.1×.',
    summary:
      'Delivered 14 modular hook variations off a single two-day shoot, sustaining 5×+ efficiency through peak Q4 CPM inflation.',
    imageKey: 'koma',
    scriptBeats: [
      {
        timecode: '00–03s',
        phase: 'Visual Hook',
        direction: 'Crisp acoustic ring as brushed metal object sets down onto raw concrete.',
      },
      {
        timecode: '03–11s',
        phase: 'Material Spec',
        direction: 'Weight, dimensions, and lifetime warranty shown as clean typographic margins.',
      },
      {
        timecode: '11–18s',
        phase: 'Bundle Offer',
        direction: 'Two-piece desk set offer driving 38% higher average order value.',
      },
    ],
    beforeAfter: [
      { metric: 'Blended ROAS', before: '2.3×', after: '5.1×', delta: '+122%' },
      { metric: '3-Second Hold', before: '16%', after: '42%', delta: '+26 pts' },
      { metric: 'Q4 Spend Scaled', before: '$40K', after: '$115K', delta: '2.9× scale' },
    ],
  },
  {
    id: 'ads-onda',
    index: '07',
    client: 'Onda Roast',
    sector: 'Specialty Coffee Subscription',
    channel: 'search-shopping',
    channelLabel: 'Search & Shopping',
    platformSpec: 'Google Shopping + Meta Social',
    year: '2026',
    featured: false,
    headlineMetric: '-36% Subscriber CAC',
    secondaryMetric: '68% 90-Day Retain',
    roasMultiple: 4.3,
    monthlySpendK: 54,
    spendDisplay: '$54K / mo',
    window: '120-Day Funnel',
    adHeadline: 'Roasted Tuesday morning. Poured Thursday at 7 AM.',
    adCta: 'Start Two-Bag Trial',
    hookOpener:
      'Live roast-date stamp compared side-by-side against 9-month-old supermarket shelf coffee.',
    summary:
      'Rebuilt shopping thumbnails and morning pour-over reels around freshness proof, cutting subscriber acquisition cost by over a third.',
    imageKey: 'onda',
    scriptBeats: [
      {
        timecode: '00–03s',
        phase: 'Visual Hook',
        direction: 'Overhead pour-over bloom with stamped roast date held crisp in morning window light.',
      },
      {
        timecode: '03–10s',
        phase: 'Freshness Contrast',
        direction: 'Direct 48-hour roast-to-door timeline versus stale grocery warehouse storage.',
      },
      {
        timecode: '10–16s',
        phase: 'Trial CTA',
        direction: 'Zero-commitment 2-bag tasting trial with free shipping.',
      },
    ],
    beforeAfter: [
      { metric: 'Subscriber CAC', before: '$44', after: '$28', delta: '-36%' },
      { metric: '90-Day Retention', before: '49%', after: '68%', delta: '+19 pts' },
      { metric: 'Trial-to-Sub Rate', before: '31%', after: '54%', delta: '+23 pts' },
    ],
  },
];

export const ADS_SYSTEM_STAGES: AdsSystemStage[] = [
  {
    number: '01.',
    days: 'Days 01–03',
    title: 'Account Audit & Hook Matrix',
    summary:
      'We inspect your ad account, isolate why current creative fatigues after week two, and map 12 distinct visual hooks across cold and retargeting angles.',
    deliverables: [
      'Full creative fatigue & thumbstop audit',
      '12-angle hook & script matrix',
      'Shotlist built for modular 9:16 & 4:5 edits',
    ],
    surface: 'sage',
    colSpanClass: 'lg:col-span-7',
  },
  {
    number: '02.',
    days: 'Days 04–08',
    title: 'Editorial Shoot & Native Capture',
    summary:
      'One focused studio shoot captures cinema-grade product frames alongside tactile handheld variations so your ads feel native without looking cheap.',
    deliverables: [
      'Hero 35mm / digital daylight capture',
      'Tactile macro & foley audio stems',
      'Clean editorial static plates (4:5 & 1:1)',
    ],
    surface: 'slate',
    colSpanClass: 'lg:col-span-5',
  },
  {
    number: '03.',
    days: 'Days 09–11',
    title: 'Modular Editing & Variant Cuts',
    summary:
      'Every hero concept is cut into three distinct opening hooks, tight typography overlays, and platform-native aspect ratios ready for clean split testing.',
    deliverables: [
      '15–20 ready-to-launch ad variations',
      'Silent-first typography & pacing cuts',
      'Landing page message-match review',
    ],
    surface: 'blush',
    colSpanClass: 'lg:col-span-5',
  },
  {
    number: '04.',
    days: 'Days 12–14',
    title: 'Live Testing & Winning Scale',
    summary:
      'We launch structured creative tests, read 3-second hold and CPA signals within 72 hours, and iterate fresh hooks directly off the top-converting winners.',
    deliverables: [
      'Clean naming & creative test matrix',
      '72-hour thumbstop & CPA readout',
      'Iteration roadmap for next month’s spend',
    ],
    surface: 'mist',
    colSpanClass: 'lg:col-span-7',
  },
];

export const ADS_FAQ_ITEMS: AdsFaqItem[] = [
  {
    id: 'faq-minimum',
    question: 'What monthly ad spend makes a creative sprint worthwhile?',
    answer:
      'Our creative sprints work best for brands spending at least $15K/month across Meta, TikTok, or Google Shopping. Below that threshold, platforms rarely collect enough conversion signal to separate winning visual hooks cleanly.',
  },
  {
    id: 'faq-buying',
    question: 'Do you only produce the ad creative, or handle media buying too?',
    answer:
      'Both options are available. Most partners bring us in for a fixed 14-day creative sprint to feed their internal media buyer or agency, while select retainer clients have our studio manage both creative production and paid social campaign structure.',
  },
  {
    id: 'faq-usage',
    question: 'Do we own full perpetual usage rights to every ad and raw clip?',
    answer:
      'Yes. You receive 100% perpetual paid-media and organic ownership for every final cut, static plate, and clean uncaptioned master delivered in the sprint—zero hidden whitelisting fees or renewal cliffs.',
  },
  {
    id: 'faq-turnaround',
    question: 'How fast do the first testable ads go live?',
    answer:
      'Fourteen calendar days from kickoff call to a full batch of 15–20 live-ready variations across 9:16 Reels/TikTok and 4:5 Feed placements.',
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
