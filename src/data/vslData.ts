import imgMonsoonNocturne from '../assets/images/film_monsoon_nocturne_1797462604051.jpg';
import imgSaltHorizon from '../assets/images/film_salt_horizon_1797462603743.jpg';
import imgGlassHouse from '../assets/images/film_glass_house_1797462603788.jpg';
import imgSculptedLoom from '../assets/images/film_sculpted_loom_1797462606538.jpg';
import imgArchiveLight from '../assets/images/film_archive_light_1797462606527.jpg';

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
  metric: string;
  quote: string;
  author: string;
  role: string;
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
    stillImage: imgMonsoonNocturne,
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
    stillImage: imgGlassHouse,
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
    stillImage: imgSculptedLoom,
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
    stillImage: imgSaltHorizon,
    stillAlt: 'Minimalist silhouette mirrored across coastal salt pans at first light',
  },
];

export const VSL_SPRINT_STAGES: VslSprintStage[] = [
  {
    number: '01.',
    days: 'Days 01–07',
    title: 'Visual Monograph & Script Lock',
    summary:
      'We strip away generic moodboards and author a physical-grade treatment book defining silhouette, light temperature, sound restraint, and frame geometry.',
    deliverables: [
      '40-page visual monograph PDF',
      'Locked shotlist & pacing script',
      'Casting & location light map',
    ],
    surface: 'paper',
    colSpanClass: 'lg:col-span-7',
  },
  {
    number: '02.',
    days: 'Days 08–14',
    title: 'Optical & Material Tests',
    summary:
      'Camera, vintage glass, and textile tests run prior to principal photography so every shadow roll-off and fabric texture is verified in advance.',
    deliverables: [
      'Cooke / Primo lens test reel',
      'Custom Kodak 2383 show LUT',
      'Wardrobe & set material lock',
    ],
    surface: 'charcoal',
    colSpanClass: 'lg:col-span-5',
  },
  {
    number: '03.',
    days: 'Days 15–18',
    title: 'Unified Film & Stills Production',
    summary:
      'One focused crew led directly by Saachi captures the hero campaign film, vertical cutdowns, and editorial still photography in seamless continuity.',
    deliverables: [
      '35mm / ARRI Alexa 35 capture',
      'Dedicated medium-format stills',
      'Location binaural sound beds',
    ],
    surface: 'stone',
    colSpanClass: 'lg:col-span-5',
  },
  {
    number: '04.',
    days: 'Days 19–28',
    title: 'Photochemical Grade & Launch Kit',
    summary:
      'Offline edit, bespoke film-print color grading, understated sound design, and complete multi-format exports delivered on schedule.',
    deliverables: [
      '4K DCI-P3 master + 9:16 cuts',
      '40 color-matched print plates',
      'Archival negative & project drive',
    ],
    surface: 'clay',
    colSpanClass: 'lg:col-span-7',
  },
];

export const VSL_OUTCOME_METRICS: VslOutcomeMetric[] = [
  {
    value: '3.4×',
    label: 'Longer collection page dwell time',
    context: 'Atelier Varma autumn launch · measured over 90 days',
  },
  {
    value: '28 Days',
    label: 'Briefing call to 4K master & stills',
    context: 'Fixed production cadence across 18 studio sprints',
  },
  {
    value: '2.4M',
    label: 'Organic screening views without paid ads',
    context: 'Nocturne in Monsoon · MUBI & international festival run',
  },
];

export const VSL_CASE_PROOFS: VslCaseProof[] = [
  {
    id: 'proof-atelier-varma',
    client: 'Atelier Varma',
    project: 'Thread & Tension · Autumn Campaign',
    metric: '+184% direct showroom inquiries in 60 days',
    quote:
      '“Previous agencies delivered slick edits that felt indistinguishable from every other label. Saachi locked our entire visual language in week one and delivered both the 16mm film and 44 lookbook plates in 26 days—doubling our private appointment bookings.”',
    author: 'Arundhati Varma',
    role: 'Creative Director, Atelier Varma',
    stillImage: imgSculptedLoom,
    stillAlt: 'Atelier Varma campaign frame with raw silk drapery and tailored coat',
  },
  {
    id: 'proof-kala-pictures',
    client: 'Kala Pictures',
    project: 'Nocturne in Monsoon · Festival Commission',
    metric: 'Best Cinematography MAMI · 2.4M MUBI streams',
    quote:
      '“Having one director-cinematographer own treatment, camera package, and final 2383 grade removed every translation loss. We came in under budget and secured international distribution within six weeks of premiering.”',
    author: 'Vikramaditya Sen',
    role: 'Executive Producer, Kala Pictures',
    stillImage: imgArchiveLight,
    stillAlt: 'Cinema camera and 35mm film reels resting on travertine studio bench',
  },
];

export const VSL_FAQ_ITEMS: VslFaqItem[] = [
  {
    id: 'faq-travel',
    question: 'Do you produce campaigns outside Mumbai and London?',
    answer:
      'Yes. We regularly travel with a streamlined director + DP kit across Europe, India, Japan, and the UAE, partnering with vetted local gaffers and camera rental houses to keep travel overhead low.',
  },
  {
    id: 'faq-budget',
    question: 'What is the typical investment for a 28-day sprint?',
    answer:
      'Most unified film + editorial stills sprints sit between $30k and $90k depending on shoot days, 35mm film stock volume, and location scope. Full-feature or multi-market global campaigns are scoped transparently after the 20-minute briefing call.',
  },
  {
    id: 'faq-combined',
    question: 'Can we capture hero film and print lookbook stills on the same shoot?',
    answer:
      'Yes—that is the core advantage of our studio. Because lighting, art direction, and framing share one visual director, your moving image and print plates share identical tone and save 35–40% compared to hiring two separate teams.',
  },
  {
    id: 'faq-capacity',
    question: 'How many commissions do you take each quarter?',
    answer:
      'We cap intake at three full direction sprints per quarter so every project receives hands-on treatment authoring, on-set cinematography, and supervised color finishing directly from Saachi.',
  },
];

export const VSL_CALL_SLOTS = [
  'Tue · 11:00 GMT',
  'Wed · 15:30 GMT',
  'Thu · 10:00 GMT',
  'Fri · 14:00 GMT',
];

export const VSL_SCOPE_OPTIONS = [
  'Campaign Film + Stills Sprint (28 Days)',
  'Art Direction & Visual Monograph',
  '35mm Narrative / Brand Documentary',
  'Quarterly Creative Direction Retainer',
];

export const VSL_BUDGET_OPTIONS = [
  '$15k – $30k',
  '$30k – $60k',
  '$60k – $120k',
  '$120k+',
];
