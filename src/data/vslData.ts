
export interface VslChapter {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  startSec: number;
  endSec: number;
  timestampLabel: string;
  captionLine: string;
  sceneLabel: string;
  stillImage: string;
  stillAlt: string;
}

export interface VslSprintStage {
  number: string;
  days: string;
  title: string;
  summary: string;
  deliverables: string[];
  surface: 'paper' | 'charcoal' | 'stone' | 'clay';
  colSpanClass: string;
}

export interface VslOutcomeMetric {
  value: string;
  label: string;
  context: string;
}

export interface VslCaseProof {
  id: string;
  client: string;
  project: string;
  /** Headline line under the client name */
  metric: string;
  /** Short description of the work */
  body: string;
  /** Real client quote (optional) */
  quote?: string;
  author?: string;
  role?: string;
  /** Optional link to the live result */
  link?: { label: string; href: string };
  stillImage: string;
  stillAlt: string;
}

export interface VslFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const VSL_CHAPTERS: VslChapter[] = [
  {
    id: 'ch-attention',
    number: '01',
    title: 'Why Most Brand Campaigns Disappear in 48 Hours',
    shortTitle: 'The Attention Gap',
    startSec: 0,
    endSec: 64,
    timestampLabel: '00:00',
    captionLine:
      '“Most campaign budgets evaporate on rushed shoot days because visual architecture was never locked before production began.”',
    sceneLabel: 'Chapter 01 · Monsoon Arch Study · 35mm',
    stillImage: '/videos/hero-poster.jpg', // LFJ asset from lfjmarketing.com
    stillAlt: '35mm anamorphic still beneath rain-slicked concrete arches at dusk',
  },
  {
    id: 'ch-monograph',
    number: '02',
    title: 'The Monograph-First Direction Method',
    shortTitle: 'Monograph System',
    startSec: 64,
    endSec: 138,
    timestampLabel: '01:04',
    captionLine:
      '“Before we hire a single grip truck, we build a tactile visual monograph locking light direction, linen tones, and every frame’s pacing.”',
    sceneLabel: 'Chapter 02 · Sunlit Plaster Room · Natural Light',
    stillImage: '/videos/case-longhorn-poster.jpg', // LFJ asset from lfjmarketing.com
    stillAlt: 'Sheer linen drapery billowing in morning light inside a warm plaster room',
  },
  {
    id: 'ch-craft',
    number: '03',
    title: '35mm Optical Production & Compact Crew Discipline',
    shortTitle: 'Optical Craft',
    startSec: 138,
    endSec: 202,
    timestampLabel: '02:18',
    captionLine:
      '“A six-person director-and-DP unit shooting 35mm film and still plates together delivers theatrical authority without agency bloat.”',
    sceneLabel: 'Chapter 03 · Atelier Drapery · Super 16mm / 35mm',
    stillImage: '/images/lfj/behind-the-scenes.jpg', // LFJ asset from lfjmarketing.com
    stillAlt: 'Sculptural wool garment framed under raw khadi drapery in skylight',
  },
  {
    id: 'ch-booking',
    number: '04',
    title: 'Deliverables, 28-Day Cadence & Q2–Q3 Slots',
    shortTitle: '28-Day Delivery',
    startSec: 202,
    endSec: 258,
    timestampLabel: '03:22',
    captionLine:
      '“Four weeks from initial briefing to final 4K theatrical master, vertical social cuts, and 40 archival print plates—ready for launch.”',
    sceneLabel: 'Chapter 04 · Salt Meridian · 2.39:1 Final Grade',
    stillImage: '/images/lfj/about.jpg', // LFJ asset from lfjmarketing.com
    stillAlt: 'Minimalist silhouette mirrored across coastal salt pans at first light',
  },
];

// ---------------------------------------------------------------------------
// LFJ Marketing content (taken from LFJ's own copy on lfjmarketing.com)
// ---------------------------------------------------------------------------

/** "How it works": the four steps. */
export const VSL_SPRINT_STAGES: VslSprintStage[] = [
  {
    number: '01.',
    days: 'Free · 30 min',
    title: 'Strategy call',
    summary:
      'Thirty minutes. We look at your channel, your offer and where the gap is. Free, and you leave with a plan either way.',
    deliverables: ['Your channel and offer', 'Where the gap is', 'A plan, either way'],
    surface: 'paper',
    colSpanClass: 'lg:col-span-7',
  },
  {
    number: '02.',
    days: '90 days ahead',
    title: 'Content roadmap',
    summary:
      'We map your pillars, formats and hooks into a 90-day roadmap, so every shoot day has a reason to exist.',
    deliverables: ['Content pillars', 'Formats and hooks', '90-day roadmap'],
    surface: 'charcoal',
    colSpanClass: 'lg:col-span-5',
  },
  {
    number: '03.',
    days: 'Within 72 hours',
    title: 'Shoot & edit',
    summary:
      'One shoot day a month feeds weeks of content. Edited, captioned and delivered within 72 hours.',
    deliverables: ['One shoot day a month', 'Edit and captions', 'Delivered within 72 hours'],
    surface: 'stone',
    colSpanClass: 'lg:col-span-5',
  },
  {
    number: '04.',
    days: 'Every month',
    title: 'Publish & refine',
    summary:
      'We publish, watch retention, and feed what worked straight back into next month’s scripts.',
    deliverables: ['Publishing', 'Retention tracking', 'Learnings into next month'],
    surface: 'clay',
    colSpanClass: 'lg:col-span-7',
  },
];

/** "Results": numbers from LFJ's own site. */
export const VSL_OUTCOME_METRICS: VslOutcomeMetric[] = [
  {
    value: '101%',
    label: 'Average follower growth in the first 6 months',
    context: '',
  },
  {
    value: '9.9x',
    label: 'Return on retainer for our top-performing account',
    context: '',
  },
  {
    value: '24h',
    label: 'From shoot day to published, edited and captioned',
    context: '',
  },
];

/** Real client work. */
export const VSL_CASE_PROOFS: VslCaseProof[] = [
  {
    id: 'proof-longhorn',
    client: 'Longhorn Bar & Grill',
    project: 'Website · Utrecht',
    metric: 'A new website built around video of the bar',
    body:
      'A bar and grill with ribs, cold beer and live music. The site opens on video of the bar on a busy night, with menus, the weekly line-up and group bookings that work well on a phone.',
    link: { label: 'See it live', href: 'https://longhorn-brown.vercel.app' },
    stillImage: '/images/lfj/case-longhorn-site.jpg',
    stillAlt: 'The Longhorn Bar & Grill website we built',
  },
  {
    id: 'proof-wilsons',
    client: "Wilson's Barbershop",
    project: 'Short-form video · Haarlem',
    metric: '10.9K views on our top reel',
    body:
      'Regular reels filmed on location in the shop, with the barbers and their customers in front of the camera.',
    quote: '“These guys are really amazing, it’s always fun to work with them.”',
    author: 'Lloyd Wilson',
    role: "Wilson's Barbershop",
    stillImage: '/images/lfj/behind-the-scenes.jpg',
    stillAlt: "Filming a reel inside Wilson's Barbershop",
  },
];

/** "Good to know": questions from LFJ's own site. */
export const VSL_FAQ_ITEMS: VslFaqItem[] = [
  {
    id: 'faq-start',
    question: 'How do we start?',
    answer:
      'With a short intake and a free 30-minute strategy call. We look at your channel, your offer and where the gap is, and you leave with a plan either way.',
  },
  {
    id: 'faq-platforms',
    question: 'Which platforms do you make content for?',
    answer: 'TikTok, Instagram Reels and YouTube Shorts. Everything is made vertical, in 9:16.',
  },
  {
    id: 'faq-contract',
    question: 'Is there a long contract?',
    answer:
      'No. Every package is monthly, without a long lock-in. You can cancel with 30 days’ notice.',
  },
  {
    id: 'faq-revisions',
    question: 'How many revisions are included?',
    answer: 'Two revision rounds per video. Extra revisions or rush work are billed separately.',
  },
];

/** Preferred time for the strategy call (Dutch time). */
export const VSL_CALL_SLOTS = [
  'Weekday morning',
  'Weekday afternoon',
  'Weekday evening',
  'Any time',
];

/** What the visitor needs. */
export const VSL_SCOPE_OPTIONS = [
  'Short-form video & social',
  'A website',
  'Ads',
  'Not sure yet',
];

/** Package / budget (from the Pricing page). */
export const VSL_BUDGET_OPTIONS = [
  'Starter, from €1,200/month',
  'Growth, from €2,200/month',
  'Studio + AI, from €3,800/month',
  'Not sure yet',
];
