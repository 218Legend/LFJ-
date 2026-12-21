export type WebsiteCategory =
  | 'all'
  | 'editorial'
  | 'architecture'
  | 'ecommerce'
  | 'fashion'
  | 'hospitality';

export type WebsiteHeroImageKey =
  | 'solen'
  | 'varma'
  | 'bocado'
  | 'monograph'
  | 'koma'
  | 'madrid'
  | 'mika'
  | 'halden'
  | 'vela'
  | 'nori'
  | 'kensho'
  | 'cinder'
  | 'onda'
  | 'sora'
  | 'bouwmaxim'
  | 'longhorn';

export interface WebsitePlateSpec {
  id: string;
  index: string;
  title: string;
  posterMark: string;
  posterSubtitle: string;
  posterTone: 'light' | 'dark';
  domain: string;
  client: string;
  category: Exclude<WebsiteCategory, 'all'>;
  categoryLabel: string;
  year: string;
  timeline: string;
  lcp: string;
  metric: string;
  tagline: string;
  summary: string;
  deliverables: string[];
  featured?: boolean;
  heroImageKey: WebsiteHeroImageKey;
  bg: string;
  surfaceBg: string;
  accent: string;
  ink: string;
  mutedInk: string;
  border: string;
  layoutVariant: 'split' | 'hero' | 'editorial' | 'grid' | 'minimal';
}

export interface WebsiteActDescriptor {
  id: 'hero-ribbon' | 'idea-decks' | 'brief-ribbon' | 'radial-orbit';
  number: string;
  label: string;
  targetProgress: number;
}

export interface WebsiteCardTransform {
  x: number;
  y: number;
  z: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  scale: number;
  opacity: number;
  zIndex: number;
  isPulledOut: boolean;
}

export interface HeroMotionState {
  opacity: number;
  topLineX: number;
  bottomLineX: number;
  motionBlurPx: number;
  scaleXStretch: number;
  subtitleOpacity: number;
}

export interface ActVisibilityState {
  hero: HeroMotionState;
  decksOpacity: number;
  decksWordReveal: number; // 0..1 progressive text illumination
  decksShippedCount: number;
  briefOpacity: number;
  orbitOpacity: number;
  orbitWordReveal: number; // 0..1 progressive speed statement illumination
  darkModeMix: number; // 0 = warm paper #15120f, 1 = deep obsidian #0f0f0e
  activeActId: WebsiteActDescriptor['id'];
}

export const WEBSITE_ACTS: WebsiteActDescriptor[] = [
  { id: 'hero-ribbon', number: '01', label: 'Hero', targetProgress: 0.02 },
  { id: 'idea-decks', number: '02', label: 'Decks', targetProgress: 0.56 },
  { id: 'brief-ribbon', number: '03', label: 'Brief', targetProgress: 0.78 },
  { id: 'radial-orbit', number: '04', label: 'Orbit', targetProgress: 0.96 },
];

export const WEBSITE_CATEGORIES: { id: WebsiteCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'ecommerce', label: 'E-commerce' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'hospitality', label: 'Hospitality' },
];

export const WEBSITE_PLATES: WebsitePlateSpec[] = [
  {
    id: 'web-01',
    index: '01',
    title: 'Solen Arch',
    posterMark: 'Solen.',
    posterSubtitle: 'COASTAL LIMESTONE',
    posterTone: 'light',
    domain: 'solenarch.studio',
    client: 'Solen Architects · Lisbon',
    category: 'architecture',
    categoryLabel: 'Architecture',
    year: '2026',
    timeline: '4 Weeks',
    lcp: '0.7s LCP',
    metric: '+142% residential inquiries in 90 days',
    tagline: 'Quiet limestone residences structured around coastal light.',
    summary:
      'A monograph-paced architectural portfolio pairing full-bleed courtyard photography with instant plan/elevation switching and zero-jank scroll transitions.',
    deliverables: [
      'Editorial Grid & Design System',
      'Interactive Plan & Elevation Index',
      'Production React Build & CMS',
    ],
    featured: true,
    heroImageKey: 'solen',
    bg: '#1d1915',
    surfaceBg: '#dcd9d0',
    accent: '#232320',
    ink: '#efe8dc',
    mutedInk: '#9e9585',
    border: 'rgba(246,241,232,0.14)',
    layoutVariant: 'split',
  },
  {
    id: 'web-02',
    index: '02',
    title: 'Atelier Varma',
    posterMark: 'VARMA',
    posterSubtitle: 'RAW SILK · AW26',
    posterTone: 'dark',
    domain: 'ateliervarma.com',
    client: 'Atelier Varma · Mumbai & London',
    category: 'fashion',
    categoryLabel: 'Fashion',
    year: '2026',
    timeline: '4 Weeks',
    lcp: '0.8s LCP',
    metric: '3.4× collection page dwell time',
    tagline: 'Raw silk drapery and sculpted outerwear presented as cinema.',
    summary:
      'Digital flagship for an independent fashion house uniting lookbook storytelling, private showroom appointments, and textile provenance notes.',
    deliverables: [
      'Lookbook Art Direction & Motion',
      'Private Showroom Booking Flow',
      'Responsive Multi-Region Storefront',
    ],
    featured: true,
    heroImageKey: 'varma',
    bg: '#ebe3d6',
    surfaceBg: '#d6ccbe',
    accent: '#3a3029',
    ink: '#1d1915',
    mutedInk: '#564e45',
    border: 'rgba(255,255,255,0.14)',
    layoutVariant: 'hero',
  },
  {
    id: 'web-03',
    index: '03',
    title: 'Bocado Table',
    posterMark: 'Bocado.',
    posterSubtitle: 'SAN SEBASTIÁN',
    posterTone: 'dark',
    domain: 'bocadotable.es',
    client: 'Bocado Dining · San Sebastián',
    category: 'hospitality',
    categoryLabel: 'Hospitality',
    year: '2025',
    timeline: '3 Weeks',
    lcp: '0.6s LCP',
    metric: '94% direct table bookings without aggregators',
    tagline: 'Seasonal coastal tasting menus served with editorial calm.',
    summary:
      'A tactile restaurant flagship with real-time seasonal menu updates, cellar notes, and a frictionless 2-step reservation journey built for mobile diners.',
    deliverables: [
      'Brand Digital Language & Typography',
      'Live Seasonal Tasting Menu System',
      'Direct Table Reservation Integration',
    ],
    featured: true,
    heroImageKey: 'bocado',
    bg: '#3f352c',
    surfaceBg: '#c5b3a0',
    accent: '#1a1816',
    ink: '#191614',
    mutedInk: '#5c5248',
    border: 'rgba(246,241,232,0.15)',
    layoutVariant: 'editorial',
  },
  {
    id: 'web-04',
    index: '04',
    title: 'Monograph 04',
    posterMark: 'MONOGRAPH',
    posterSubtitle: 'ISSUE 04 · ZURICH',
    posterTone: 'light',
    domain: 'monograph04.press',
    client: 'Monograph Quarterly · Zurich',
    category: 'editorial',
    categoryLabel: 'Editorial',
    year: '2026',
    timeline: '3 Weeks',
    lcp: '0.7s LCP',
    metric: '+68% print edition subscriptions',
    tagline: 'Long-form essays and print archives engineered for quiet reading.',
    summary:
      'An online reading room and issue archive balancing Swiss typographic rigor with distraction-free footnotes and print-edition checkout.',
    deliverables: [
      'Editorial Reading Mode & Footnotes',
      'Searchable Issue & Essay Archive',
      'Print Subscription Checkout',
    ],
    heroImageKey: 'monograph',
    bg: '#2c2620',
    surfaceBg: '#cdd1c4',
    accent: '#242921',
    ink: '#171914',
    mutedInk: '#54584b',
    border: 'rgba(246,241,232,0.14)',
    layoutVariant: 'grid',
  },
  {
    id: 'web-05',
    index: '05',
    title: 'Koma Objects',
    posterMark: 'KOMA',
    posterSubtitle: 'KYOTO INDUSTRIAL',
    posterTone: 'dark',
    domain: 'komaobjects.jp',
    client: 'Koma Industrial · Kyoto',
    category: 'ecommerce',
    categoryLabel: 'E-commerce',
    year: '2026',
    timeline: '5 Weeks',
    lcp: '0.8s LCP',
    metric: '+51% direct-to-collector checkout conversion',
    tagline: 'Machined aluminum lighting and turned timber objects for daily work.',
    summary:
      'A calm, high-converting industrial design storefront featuring finish swatches, millimeter spec drawings, and instant slide-out bag ergonomics.',
    deliverables: [
      'Product Photography Art Direction',
      'Finish & Dimension Spec Configurator',
      'Headless Commerce Frontend',
    ],
    featured: true,
    heroImageKey: 'koma',
    bg: '#3f4247',
    surfaceBg: '#4f535a',
    accent: '#15120f',
    ink: '#1d1915',
    mutedInk: '#b7bbc2',
    border: 'rgba(255,255,255,0.15)',
    layoutVariant: 'split',
  },
  {
    id: 'web-06',
    index: '06',
    title: 'Casa Madrid',
    posterMark: 'Madrid',
    posterSubtitle: 'ESTUDIO SERRANO',
    posterTone: 'dark',
    domain: 'casamadrid.arch',
    client: 'Estudio Serrano · Madrid',
    category: 'architecture',
    categoryLabel: 'Architecture',
    year: '2025',
    timeline: '4 Weeks',
    lcp: '0.7s LCP',
    metric: '12 international press features at launch',
    tagline: 'Adaptive reuse and travertine interiors cataloged by material.',
    summary:
      'Spatial portfolio structured around tactile material filters—allowing prospective clients to browse finished works by stone, timber, or daylight.',
    deliverables: [
      'Material-Indexed Case Study Engine',
      'Full-Screen Architectural Lightbox',
      'Press Kit & Monograph PDF Generator',
    ],
    heroImageKey: 'madrid',
    bg: '#3a322a',
    surfaceBg: '#beb7aa',
    accent: '#1c1b18',
    ink: '#171614',
    mutedInk: '#555249',
    border: 'rgba(246,241,232,0.15)',
    layoutVariant: 'minimal',
  },
  {
    id: 'web-07',
    index: '07',
    title: 'Mika Silk',
    posterMark: 'Mika',
    posterSubtitle: 'ANTWERP · SILK',
    posterTone: 'light',
    domain: 'mikasilk.co',
    client: 'Mika Studio · Antwerp',
    category: 'fashion',
    categoryLabel: 'Fashion',
    year: '2026',
    timeline: '4 Weeks',
    lcp: '0.8s LCP',
    metric: '2.6× returning customer order rate',
    tagline: 'Small-batch botanical dyed garments with transparent mill records.',
    summary:
      'Editorial commerce site presenting each seasonal drop with dye-lot stories, fabric drape clips, and minimalist size guidance.',
    deliverables: [
      'Seasonal Drop Editorial Templates',
      'Garment Care & Fit Guide Module',
      'Mobile-First Commerce Experience',
    ],
    heroImageKey: 'mika',
    bg: '#dfd3d1',
    surfaceBg: '#cebfbc',
    accent: '#261e1d',
    ink: '#1b1616',
    mutedInk: '#5e504f',
    border: 'rgba(246,241,232,0.14)',
    layoutVariant: 'editorial',
  },
  {
    id: 'web-08',
    index: '08',
    title: 'Halden Living',
    posterMark: 'halden',
    posterSubtitle: 'COPENHAGEN OAK',
    posterTone: 'light',
    domain: 'haldenliving.dk',
    client: 'Halden Furniture · Copenhagen',
    category: 'ecommerce',
    categoryLabel: 'E-commerce',
    year: '2025',
    timeline: '5 Weeks',
    lcp: '0.9s LCP',
    metric: '+38% trade & architect sample orders',
    tagline: 'Modular solid-oak seating configured to exact room dimensions.',
    summary:
      'Trade-ready furniture storefront pairing calm Nordic photography with instant upholstery swatch ordering and downloadable CAD sheets.',
    deliverables: [
      'Upholstery Swatch Request Flow',
      'Trade Account & CAD Library',
      'Fast Image CDN Pipeline',
    ],
    heroImageKey: 'halden',
    bg: '#e5e2da',
    surfaceBg: '#d4d0c5',
    accent: '#262521',
    ink: '#efe8dc',
    mutedInk: '#a89f90',
    border: 'rgba(246,241,232,0.14)',
    layoutVariant: 'hero',
  },
  {
    id: 'web-09',
    index: '09',
    title: 'Vela Press',
    posterMark: 'Vela.',
    posterSubtitle: 'MILAN EDITIONS',
    posterTone: 'dark',
    domain: 'velapress.org',
    client: 'Vela Art Books · Milan',
    category: 'editorial',
    categoryLabel: 'Editorial',
    year: '2026',
    timeline: '3 Weeks',
    lcp: '0.6s LCP',
    metric: '100% sell-through on Issue 09 pre-order',
    tagline: 'Independent photography books and limited-run artist editions.',
    summary:
      'Darkroom-toned publisher catalog featuring page-spread previews, edition numbering readouts, and collector pre-order reservations.',
    deliverables: [
      'Book Spread Lightbox Viewer',
      'Edition Availability Tracker',
      'Global Collector Shipping Flow',
    ],
    heroImageKey: 'vela',
    bg: '#262523',
    surfaceBg: '#363430',
    accent: '#302922',
    ink: '#1d1915',
    mutedInk: '#4f483f',
    border: 'rgba(255,255,255,0.14)',
    layoutVariant: 'minimal',
  },
  {
    id: 'web-10',
    index: '10',
    title: 'Nori Bistro',
    posterMark: 'NORI',
    posterSubtitle: 'SHOREDITCH · BAR',
    posterTone: 'dark',
    domain: 'noribistro.uk',
    client: 'Nori Kitchen · London',
    category: 'hospitality',
    categoryLabel: 'Hospitality',
    year: '2025',
    timeline: '3 Weeks',
    lcp: '0.7s LCP',
    metric: '420+ weekly covers booked via mobile',
    tagline: 'Wood-fired small plates and natural wines in Shoreditch.',
    summary:
      'Thumb-friendly neighborhood restaurant site with instant evening availability, wine list filtering, and private dining inquiries.',
    deliverables: [
      'Mobile-First Menu & Wine List',
      'Private Dining Inquiry Funnel',
      'Local SEO & Performance Tuning',
    ],
    heroImageKey: 'nori',
    bg: '#3a3029',
    surfaceBg: '#b6a79b',
    accent: '#1f1b18',
    ink: '#181614',
    mutedInk: '#574e47',
    border: 'rgba(246,241,232,0.15)',
    layoutVariant: 'split',
  },
  {
    id: 'web-11',
    index: '11',
    title: 'Kensho Wear',
    posterMark: 'KENSHO',
    posterSubtitle: 'TOKYO TECHNICAL',
    posterTone: 'light',
    domain: 'kenshowear.com',
    client: 'Kensho Technical · Tokyo',
    category: 'fashion',
    categoryLabel: 'Fashion',
    year: '2026',
    timeline: '4 Weeks',
    lcp: '0.7s LCP',
    metric: '+76% international launch-day sales',
    tagline: 'Weatherproof technical tailoring built for urban transit.',
    summary:
      'Clean architectural product grid highlighting textile waterproof specs, seam diagrams, and rapid dual-currency checkout.',
    deliverables: [
      'Technical Spec Comparison Grid',
      'Bilingual EN/JP Content System',
      'High-Velocity Launch Storefront',
    ],
    heroImageKey: 'kensho',
    bg: '#f2f3f2',
    surfaceBg: '#e4e7e6',
    accent: '#18211f',
    ink: '#151a19',
    mutedInk: '#4d5957',
    border: 'rgba(246,241,232,0.14)',
    layoutVariant: 'grid',
  },
  {
    id: 'web-12',
    index: '12',
    title: 'Cinder Journal',
    posterMark: 'CINDER',
    posterSubtitle: 'BERLIN ACOUSTICS',
    posterTone: 'dark',
    domain: 'cinderjournal.io',
    client: 'Cinder Culture · Berlin',
    category: 'editorial',
    categoryLabel: 'Editorial',
    year: '2025',
    timeline: '4 Weeks',
    lcp: '0.8s LCP',
    metric: '4m 40s average article reading session',
    tagline: 'Essays on cinema, spatial acoustics, and contemporary craft.',
    summary:
      'Bespoke cultural publication pairing dark cinematic lead features with crisp audio-essay playback and newsletter curation.',
    deliverables: [
      'Article + Inline Audio Essay Player',
      'Curated Contributor Directory',
      'Reader Membership Integration',
    ],
    heroImageKey: 'cinder',
    bg: '#2e2f2c',
    surfaceBg: '#3e403c',
    accent: '#3a322a',
    ink: '#1d1915',
    mutedInk: '#aeb0a7',
    border: 'rgba(255,255,255,0.14)',
    layoutVariant: 'hero',
  },
  {
    id: 'web-13',
    index: '13',
    title: 'Onda Roast',
    posterMark: 'Onda.',
    posterSubtitle: 'PORTO ROASTERY',
    posterTone: 'light',
    domain: 'ondaroast.co',
    client: 'Onda Coffee Roasters · Porto',
    category: 'hospitality',
    categoryLabel: 'Hospitality',
    year: '2026',
    timeline: '3 Weeks',
    lcp: '0.6s LCP',
    metric: '+92% recurring roast subscriptions',
    tagline: 'Single-origin micro-lot coffees roasted weekly by the Atlantic.',
    summary:
      'Warm paper-toned roastery storefront with interactive flavor profile cards, brew guides, and flexible subscription cadences.',
    deliverables: [
      'Interactive Brew Ratio Guide',
      'Roast Subscription Builder',
      'Wholesale Cafe Partner Portal',
    ],
    heroImageKey: 'onda',
    bg: '#e2dcd3',
    surfaceBg: '#d1c8bc',
    accent: '#231e19',
    ink: '#181512',
    mutedInk: '#615950',
    border: 'rgba(246,241,232,0.14)',
    layoutVariant: 'editorial',
  },
  {
    id: 'web-14',
    index: '14',
    title: 'Sora Form',
    posterMark: 'SORA',
    posterSubtitle: 'SEOUL KNITWEAR',
    posterTone: 'light',
    domain: 'soraform.studio',
    client: 'Sora Knitwear · Seoul',
    category: 'fashion',
    categoryLabel: 'Fashion',
    year: '2026',
    timeline: '4 Weeks',
    lcp: '0.7s LCP',
    metric: '+118% lookbook-to-cart clickthrough',
    tagline: 'Architectural knit silhouettes photographed in natural shadow.',
    summary:
      'Minimalist capsule lookbook and direct storefront emphasizing full-bleed garment texture and rapid editorial page loads.',
    deliverables: [
      'Interactive Capsule Lookbook',
      'Instant Quick-Add Drawer',
      'Editorial CMS & Asset Pipeline',
    ],
    heroImageKey: 'sora',
    bg: '#c6c9c2',
    surfaceBg: '#b3b7ae',
    accent: '#1a1c18',
    ink: '#161815',
    mutedInk: '#4f544b',
    border: 'rgba(246,241,232,0.14)',
    layoutVariant: 'minimal',
  },
];

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function rangeProgress(p: number, start: number, end: number): number {
  if (end <= start) return p >= end ? 1 : 0;
  return clamp01((p - start) / (end - start));
}

function smoothstep(t: number): number {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

/**
 * Evaluates a 2D cubic Bezier curve and its exact analytical tangent vector
 * so Act 1A cards ride along a silky, kink-free curved ribbon path.
 */
function evalCubicBezier(
  tRaw: number,
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number]
): { x: number; y: number; dx: number; dy: number } {
  const t = Math.max(-0.2, Math.min(1.25, tRaw));
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;

  const x =
    mt2 * mt * p0[0] +
    3 * mt2 * t * p1[0] +
    3 * mt * t2 * p2[0] +
    t2 * t * p3[0];
  const y =
    mt2 * mt * p0[1] +
    3 * mt2 * t * p1[1] +
    3 * mt * t2 * p2[1] +
    t2 * t * p3[1];

  const dx =
    3 * mt2 * (p1[0] - p0[0]) +
    6 * mt * t * (p2[0] - p1[0]) +
    3 * t2 * (p3[0] - p2[0]);
  const dy =
    3 * mt2 * (p1[1] - p0[1]) +
    6 * mt * t * (p2[1] - p1[1]) +
    3 * t2 * (p3[1] - p2[1]);

  return { x, y, dx, dy };
}

interface RawPose {
  x: number;
  y: number;
  z: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  scale: number;
  opacity: number;
}

function lerpPose(a: RawPose, b: RawPose, t: number): RawPose {
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    z: lerp(a.z, b.z, t),
    rotateX: lerp(a.rotateX, b.rotateX, t),
    rotateY: lerp(a.rotateY, b.rotateY, t),
    rotateZ: lerp(a.rotateZ, b.rotateZ, t),
    scale: lerp(a.scale, b.scale, t),
    opacity: lerp(a.opacity, b.opacity, t),
  };
}

/**
 * Frame-rate-independent damped scroll-progress smoothing so wheel/trackpad scrolling
 * moves with cinema-grade weighted inertia instead of stepped jumps.
 */
export function stepDampedProgress(
  current: number,
  target: number,
  dtSec: number,
  damping = 8.5
): { value: number; settled: boolean } {
  const safeDt = Math.min(0.05, Math.max(0.001, dtSec));
  const diff = target - current;
  if (Math.abs(diff) < 0.00025) {
    return { value: target, settled: true };
  }
  const alpha = 1 - Math.exp(-damping * safeDt);
  const next = current + diff * alpha;
  return { value: next, settled: false };
}

/**
 * Computes normalized [0..1] progress strictly over the sticky animation track
 * even when rich product showcase sections live below the track in the same scroller.
 */
export function computeTrackScrollProgress(
  scrollTop: number,
  trackOffsetTop: number,
  trackHeight: number,
  stageHeight: number
): number {
  const scrollableSpan = Math.max(1, trackHeight - stageHeight);
  return clamp01((scrollTop - trackOffsetTop) / scrollableSpan);
}

/**
 * Computes whether the sticky header should render in obsidian dark mode (1) or warm paper (0):
 * - Acts 1..3 (p < 0.86): paper (0)
 * - Act 4 Radial Orbit & Featured Dark Showcase: obsidian (1)
 * - Shipped Archive & Deliverables (warm paper section below): smoothly back to paper (0)
 */
export function computeHeaderThemeMix(
  trackDarkModeMix: number,
  isInLightArchiveSection: boolean
): number {
  if (isInLightArchiveSection) return 0;
  return clamp01(trackDarkModeMix);
}

/**
 * Computes visibility, typography choreography, true horizontal motion-blur shoot-out,
 * and theme mix across seconds 00:00–00:17.5 of the Websites sequence.
 */
export function computeActVisibility(
  rawProgress: number,
  viewportWidth: number
): ActVisibilityState {
  const p = clamp01(rawProgress);
  const isCompact = viewportWidth < 768;

  // Subtle asymmetric editorial drift in Act 1C (00:04.5) right before the horizontal shoot-out
  const preShift = smoothstep(rangeProgress(p, 0.3, 0.355));
  const preShiftPx = (isCompact ? 14 : 44) * preShift;

  // Act 1 Hero Typography + 00:05.0–00:05.6 horizontal-only motion-blur shoot-out
  const heroExit = easeInOutCubic(rangeProgress(p, 0.355, 0.435));
  const exitDist = (isCompact ? 380 : 720) * heroExit;
  const heroBlur = Math.sin(heroExit * Math.PI) * 28;
  const heroOpacity = 1 - smoothstep(rangeProgress(p, 0.385, 0.44));
  const subtitleOpacity = 1 - smoothstep(rangeProgress(p, 0.355, 0.405));

  // Act 2 Dual 3D Isometric Decks + Editorial Word-by-Word Illumination (00:06–00:13.5)
  const decksIn = smoothstep(rangeProgress(p, 0.435, 0.495));
  const decksOut = 1 - smoothstep(rangeProgress(p, 0.665, 0.72));
  const decksOpacity = decksIn * decksOut;
  const decksWordReveal = smoothstep(rangeProgress(p, 0.47, 0.6));
  const decksShippedCount = Math.round(
    lerp(1, WEBSITE_PLATES.length, smoothstep(rangeProgress(p, 0.44, 0.55)))
  );

  // Act 3 "Built for the brief. Tuned for the click." + Concave Ribbon (00:13.8–00:15.6)
  const briefIn = smoothstep(rangeProgress(p, 0.705, 0.755));
  const briefOut = 1 - smoothstep(rangeProgress(p, 0.845, 0.895));
  const briefOpacity = briefIn * briefOut;

  // Act 4 Deep Obsidian 3-Ring Radial Vortex Tunnel Finale (00:15.8–00:17.5)
  const orbitIn = smoothstep(rangeProgress(p, 0.88, 0.94));
  const orbitWordReveal = smoothstep(rangeProgress(p, 0.895, 0.985));
  const darkModeMix = smoothstep(rangeProgress(p, 0.86, 0.93));

  let activeActId: WebsiteActDescriptor['id'] = 'hero-ribbon';
  if (p >= 0.87) {
    activeActId = 'radial-orbit';
  } else if (p >= 0.695) {
    activeActId = 'brief-ribbon';
  } else if (p >= 0.425) {
    activeActId = 'idea-decks';
  }

  return {
    hero: {
      opacity: Number(heroOpacity.toFixed(4)),
      topLineX: Number((preShiftPx + exitDist).toFixed(2)),
      bottomLineX: Number((-(preShiftPx * 1.25 + exitDist)).toFixed(2)),
      motionBlurPx: Number(heroBlur.toFixed(2)),
      scaleXStretch: Number((1 + heroExit * 0.46).toFixed(3)),
      subtitleOpacity: Number(subtitleOpacity.toFixed(4)),
    },
    decksOpacity: Number(decksOpacity.toFixed(4)),
    decksWordReveal: Number(decksWordReveal.toFixed(4)),
    decksShippedCount,
    briefOpacity: Number(briefOpacity.toFixed(4)),
    orbitOpacity: Number(orbitIn.toFixed(4)),
    orbitWordReveal: Number(orbitWordReveal.toFixed(4)),
    darkModeMix: Number(darkModeMix.toFixed(4)),
    activeActId,
  };
}

/**
 * Computes continuous 3D pose for each of the 14 website plates across all 4 acts
 * calibrated frame-by-frame against seconds 00:00 -> 00:17.5 of the reference video.
 */
export function computeWebsiteCardTransform(
  cardIndex: number,
  totalCards: number,
  rawProgress: number,
  viewportWidth: number,
  viewportHeight: number,
  options?: {
    isPulledOut?: boolean;
    pulledSlotIndex?: number;
    pulledTotalCount?: number;
    ambientTimeSec?: number;
  }
): WebsiteCardTransform {
  const p = clamp01(rawProgress);
  const vw = Math.max(320, viewportWidth);
  const vh = Math.max(520, viewportHeight);
  const isCompact = vw < 768;
  const centerIdx = (totalCards - 1) / 2;
  const relIdx = cardIndex - centerIdx;
  const uNorm = relIdx / Math.max(1, centerIdx);
  const ambientTime = options?.ambientTimeSec ?? 0;

  // --- POSE 1A: Tight sinuous cubic Bezier ribbon emerging bottom-left (00:00.0–00:01.2) ---
  // Matches Sheet 1 Frames 1-3: emerges steeply from bottom-left, curves horizontally across
  // the top of "people remember.", and glides cleanly rightward as a continuous filmstrip.
  const t1A = smoothstep(rangeProgress(p, 0.0, 0.115));
  const gentleIdleDrift = p < 0.09 ? Math.sin(ambientTime * 0.45) * 0.025 : 0;
  const archStep = isCompact ? 0.072 : 0.068;
  const archBaseOffset = lerp(-0.14, 0.12, t1A) + gentleIdleDrift;
  const archU = archBaseOffset + cardIndex * archStep;

  const bz = evalCubicBezier(
    archU,
    [-vw * (isCompact ? 0.4 : 0.27), vh * 0.58],
    [-vw * (isCompact ? 0.24 : 0.19), vh * 0.065],
    [vw * 0.03, vh * 0.05],
    [vw * (isCompact ? 0.58 : 0.52), -vh * 0.045]
  );
  const tangentDeg = (Math.atan2(bz.dy, bz.dx) * 180) / Math.PI;
  const archDepthFactor = clamp01(archU);
  const archVisibility =
    archU < -0.08
      ? clamp01((archU + 0.18) / 0.1)
      : archU > 1.05
        ? clamp01((1.16 - archU) / 0.11)
        : 1;

  const pose1A: RawPose = {
    x: bz.x,
    y: bz.y,
    z: -110 + archDepthFactor * 85,
    rotateX: 6,
    rotateY: -10 + archDepthFactor * 16,
    rotateZ: tangentDeg,
    scale: (isCompact ? 0.37 : 0.44) + archDepthFactor * (isCompact ? 0.04 : 0.06),
    opacity: archVisibility,
  };

  // --- POSE 1B: Dramatic 3D Cylindrical Foreground Carousel Fly-By (00:01.4–00:03.6) ---
  // Matches Sheet 1 Frames 4-8: massive hero cards (~2.1x scale) sweep across the lens
  // edge-to-edge while trailing left cards still dip gracefully down into the lower-left curve.
  const sweepT = rangeProgress(p, 0.11, 0.285);
  const sweepSpacing = isCompact ? vw * 0.72 : Math.min(486, vw * 0.35);
  const sweepTrackOffset = lerp(
    sweepSpacing * 3.15,
    -sweepSpacing * 3.35,
    easeInOutCubic(sweepT)
  );
  const sweepX = relIdx * sweepSpacing + sweepTrackOffset;
  const sweepNorm = Math.max(-1.65, Math.min(1.65, sweepX / Math.max(260, vw * 0.52)));
  const tailDrop = sweepNorm < -0.78 ? Math.pow(Math.abs(sweepNorm) - 0.78, 1.45) : 0;

  const pose1B: RawPose = {
    x: sweepX,
    y: Math.abs(sweepNorm) * (isCompact ? 16 : 22) + tailDrop * (isCompact ? 120 : 190),
    z: 215 - Math.abs(sweepNorm) * 155,
    rotateX: 1.5,
    rotateY: -sweepNorm * 11.5,
    rotateZ: -tailDrop * 34,
    scale: (isCompact ? 1.42 : 2.12) - Math.abs(sweepNorm) * 0.22 - tailDrop * 0.45,
    opacity: Math.abs(sweepNorm) > 1.48 ? 0 : 1,
  };

  // --- POSE 1C: Taut -9.5deg Diagonal Filmstrip Across Hero (00:03.9–00:05.5) ---
  // Matches Sheet 1 Frames 9-12: crisp edge-to-edge straight filmstrip rising across
  // the upper edge of "I build websites" while the headline prepares to streak horizontally.
  const diagDrift = rangeProgress(p, 0.285, 0.41);
  const diagStepX = isCompact ? 70 : Math.min(126, vw * 0.088);
  const diagX = (relIdx + lerp(1.0, -1.35, diagDrift)) * diagStepX;
  const diagY = -vh * 0.12 - diagX * 0.167;
  const pose1C: RawPose = {
    x: diagX,
    y: diagY,
    z: -32,
    rotateX: 3,
    rotateY: -5,
    rotateZ: -9.5,
    scale: isCompact ? 0.43 : 0.54,
    opacity: Math.abs(diagX) > vw * 0.64 ? 0 : 1,
  };

  // --- POSE 2: Dual Opposing 3D Isometric Stacked Decks (00:06.0–00:13.5) ---
  // Matches Sheet 2 Frames 14-24 & Sheet 3 Frames 25-28: two tight parallel isometric decks
  // standing upright at bottom-left and top-right with an open central stage for pulled cards.
  const half = Math.ceil(totalCards / 2);
  const isBottomLeftDeck = cardIndex < half;
  const deckLocalIdx = isBottomLeftDeck ? cardIndex : cardIndex - half;
  const deckSpan = Math.max(1, half - 1);
  const deckU = deckLocalIdx / deckSpan;

  const pose2Deck: RawPose = isBottomLeftDeck
    ? {
        x: lerp(-vw * 0.35, -vw * (isCompact ? 0.04 : 0.13), deckU),
        y: lerp(vh * 0.35, vh * 0.12, deckU),
        z: -50 - (1 - deckU) * 150,
        rotateX: 12,
        rotateY: 54,
        rotateZ: -21,
        scale: isCompact ? 0.52 : 0.78,
        opacity: 1,
      }
    : {
        x: lerp(vw * (isCompact ? 0.08 : 0.16), vw * 0.39, deckU),
        y: lerp(-vh * 0.08, -vh * 0.32, deckU),
        z: -20 - deckU * 150,
        rotateX: 12,
        rotateY: 54,
        rotateZ: -21,
        scale: isCompact ? 0.52 : 0.78,
        opacity: 1,
      };

  const isAct2Window = p >= 0.435 && p <= 0.705;
  const pulledOut = Boolean(options?.isPulledOut) && isAct2Window;
  let pose2: RawPose = pose2Deck;

  if (pulledOut) {
    const slotIdx = options?.pulledSlotIndex ?? 0;
    const totalPulled = Math.max(1, options?.pulledTotalCount ?? 1);
    const useTwoRows = totalPulled >= 4;
    const cols = useTwoRows ? 2 : totalPulled;
    const row = useTwoRows ? Math.floor(slotIdx / 2) : 0;
    const col = useTwoRows ? slotIdx % 2 : slotIdx;
    const colCenter = (cols - 1) / 2;
    const rowCenter = useTwoRows ? (Math.ceil(totalPulled / 2) - 1) / 2 : 0;

    const gapX = isCompact
      ? useTwoRows
        ? 158
        : 166
      : useTwoRows
        ? Math.min(266, vw * 0.19)
        : Math.min(292, vw * 0.215);
    const gapY = isCompact ? 116 : 176;
    const centerShiftX = isCompact ? 0 : vw * 0.015;
    const centerShiftY = isCompact ? 10 : 14;

    pose2 = {
      x: centerShiftX + (col - colCenter) * gapX,
      y: centerShiftY + (row - rowCenter) * gapY,
      z: 145,
      rotateX: 0,
      rotateY: 0,
      rotateZ: 0,
      scale: isCompact ? (useTwoRows ? 0.66 : 0.8) : useTwoRows ? 0.98 : 1.14,
      opacity: 1,
    };
  }

  // --- POSE 3: Full-Width Edge-to-Edge CONCAVE Amphitheater Ribbon (00:14.0–00:15.5) ---
  // Matches Sheet 3 Frames 30-32: tight continuous curved inner wall spanning edge-to-edge;
  // center cards sit small and recessed while outer left/right cards loom large and close.
  const briefDrift = Math.sin(ambientTime * 0.28) * 0.14;
  const concavePos = uNorm + briefDrift * 0.22;
  const absConcave = Math.min(1.18, Math.abs(concavePos));
  const concaveX =
    concavePos * vw * (isCompact ? 0.58 : 0.518) * (0.82 + Math.pow(absConcave, 1.32) * 0.3);
  const concaveScale =
    (isCompact ? 0.34 : 0.42) + Math.pow(absConcave, 1.65) * (isCompact ? 0.48 : 0.72);
  const concaveZ = -235 + Math.pow(absConcave, 1.6) * 355;
  const pose3: RawPose = {
    x: concaveX,
    y: isCompact ? 4 : 6,
    z: concaveZ,
    rotateX: 0,
    rotateY: -concavePos * 33,
    rotateZ: 0,
    scale: concaveScale,
    opacity: Math.abs(concavePos) > 1.14 ? 0 : 1,
  };

  // --- POSE 4: Deep Obsidian 3-Ring Concentric Radial Vortex Tunnel (00:15.8–00:17.5) ---
  // Matches Sheet 3 Frames 33-36: inner, middle, and outer counter-rotating rings
  // orbiting a luminous central aperture with outer cards sweeping dramatically to the frame edge.
  const orbitScrollSpin = rangeProgress(p, 0.87, 1.0) * 1.05 + ambientTime * 0.16;
  // Ring mapping: even indices outer/mid, odd indices inner/mid for balanced visual density
  // 5 outer (0, 3, 6, 9, 12), 5 mid (2, 4, 8, 10, 13), 4 inner (1, 5, 7, 11)
  const ringTier: 0 | 1 | 2 =
    cardIndex === 0 || cardIndex === 3 || cardIndex === 6 || cardIndex === 9 || cardIndex === 12
      ? 2 // outer
      : cardIndex === 1 || cardIndex === 5 || cardIndex === 7 || cardIndex === 11
        ? 0 // inner
        : 1; // mid

  const ringMembers =
    ringTier === 2
      ? [0, 3, 6, 9, 12]
      : ringTier === 1
        ? [2, 4, 8, 10, 13]
        : [1, 5, 7, 11];
  const ringSlot = Math.max(0, ringMembers.indexOf(cardIndex));
  const ringCount = ringMembers.length;

  const spinDir = ringTier === 1 ? -0.75 : ringTier === 0 ? 1.15 : 0.85;
  const phaseOffset = ringTier === 2 ? -0.3 : ringTier === 1 ? 0.55 : 0.15;
  const theta = (ringSlot / ringCount) * Math.PI * 2 + orbitScrollSpin * spinDir + phaseOffset;

  const radiusX =
    ringTier === 2
      ? Math.min(vw * 0.295, isCompact ? 142 : 326)
      : ringTier === 1
        ? Math.min(vw * 0.185, isCompact ? 94 : 210)
        : Math.min(vw * 0.1, isCompact ? 54 : 112);

  const radiusY =
    ringTier === 2
      ? Math.min(vh * 0.315, isCompact ? 132 : 248)
      : ringTier === 1
        ? Math.min(vh * 0.21, isCompact ? 88 : 168)
        : Math.min(vh * 0.12, isCompact ? 50 : 96);

  const vortexCenterX = isCompact ? 0 : vw * 0.045;
  const vortexCenterY = isCompact ? 0 : -vh * 0.02;

  const pose4: RawPose = {
    x: vortexCenterX + Math.cos(theta) * radiusX,
    y: vortexCenterY + Math.sin(theta) * radiusY,
    z:
      ringTier === 2
        ? 75 + Math.sin(theta) * 55
        : ringTier === 1
          ? -35 + Math.cos(theta) * 45
          : -145 + Math.sin(theta) * 35,
    rotateX: Math.sin(theta) * (ringTier === 2 ? 16 : 12),
    rotateY: -Math.cos(theta) * (ringTier === 2 ? 20 : 15),
    rotateZ: (theta * 180) / Math.PI + 90,
    scale:
      ringTier === 2
        ? isCompact
          ? 0.58
          : 0.88
        : ringTier === 1
          ? isCompact
            ? 0.44
            : 0.58
          : isCompact
            ? 0.28
            : 0.35,
    opacity: ringTier === 2 ? 0.98 : ringTier === 1 ? 0.86 : 0.72,
  };

  // --- Smooth Continuous Crossfade Across All Acts (0.00 -> 1.00) ---
  let finalPose: RawPose;
  if (p < 0.105) {
    finalPose = pose1A;
  } else if (p < 0.155) {
    const t = easeInOutCubic(rangeProgress(p, 0.105, 0.155));
    finalPose = lerpPose(pose1A, pose1B, t);
  } else if (p < 0.27) {
    finalPose = pose1B;
  } else if (p < 0.32) {
    const t = easeInOutCubic(rangeProgress(p, 0.27, 0.32));
    finalPose = lerpPose(pose1B, pose1C, t);
  } else if (p < 0.39) {
    finalPose = pose1C;
  } else if (p < 0.475) {
    const t = easeInOutCubic(rangeProgress(p, 0.39, 0.475));
    const scatterArc = Math.sin(t * Math.PI);
    const blended = lerpPose(pose1C, pose2, t);
    finalPose = {
      ...blended,
      y: blended.y - scatterArc * (cardIndex % 2 === 0 ? 54 : -42),
      rotateZ: blended.rotateZ + scatterArc * (cardIndex % 2 === 0 ? 16 : -14),
    };
  } else if (p < 0.675) {
    finalPose = pose2;
  } else if (p < 0.745) {
    const t = easeInOutCubic(rangeProgress(p, 0.675, 0.745));
    finalPose = lerpPose(pose2, pose3, t);
  } else if (p < 0.855) {
    finalPose = pose3;
  } else if (p < 0.935) {
    const t = easeOutCubic(rangeProgress(p, 0.855, 0.935));
    finalPose = lerpPose(pose3, pose4, t);
  } else {
    finalPose = pose4;
  }

  const zIndex = pulledOut
    ? 60 + (options?.pulledSlotIndex ?? 0)
    : Math.max(1, Math.round(30 + finalPose.z / 12 + finalPose.scale * 8));

  return {
    x: Number(finalPose.x.toFixed(2)),
    y: Number(finalPose.y.toFixed(2)),
    z: Number(finalPose.z.toFixed(2)),
    rotateX: Number(finalPose.rotateX.toFixed(2)),
    rotateY: Number(finalPose.rotateY.toFixed(2)),
    rotateZ: Number(finalPose.rotateZ.toFixed(2)),
    scale: Number(Math.max(0.05, finalPose.scale).toFixed(4)),
    opacity: Number(clamp01(finalPose.opacity).toFixed(4)),
    zIndex,
    isPulledOut: pulledOut,
  };
}

// The two sites LFJ has actually built. The reading sections (live preview, stats, archive)
// use these; the intro animation keeps WEBSITE_PLATES above.
// Speed and SEO numbers: Google Lighthouse desktop test, Dec 2026.
export const REAL_WEBSITE_PLATES: WebsitePlateSpec[] = [
  {
    id: 'web-bouw-maxim',
    index: '01',
    title: 'Bouw Maxim',
    posterMark: 'Bouw Maxim.',
    posterSubtitle: 'BATHROOMS & RENOVATION',
    posterTone: 'light',
    domain: 'bouwmaxim.nl',
    client: 'Bouw Maxim · Haarlem',
    category: 'architecture',
    categoryLabel: 'Construction',
    year: '2026',
    timeline: 'Live',
    lcp: '2.3s LCP',
    metric: '19 projects and 638 site photos, all on one site',
    tagline: 'Exclusive bathroom renovations, from bare walls to the last tile.',
    summary:
      'A sales site for renovation company Bouw Maxim: 19 real projects with before and after photos, typical prices up front, a five-step plan with no surprises, and one tap to WhatsApp or call Maksym.',
    deliverables: [
      'Before/after archive: 19 projects, 638 photos',
      'Prices and a 5-step process up front',
      'WhatsApp and call buttons on every screen',
      'Mobile-first build, SEO score 100/100',
    ],
    featured: true,
    heroImageKey: 'bouwmaxim',
    bg: '#1d1915',
    surfaceBg: '#26211c',
    accent: '#ff7a1a',
    ink: '#f6f1e8',
    mutedInk: '#b3aa9c',
    border: '#3a332c',
    layoutVariant: 'split',
  },
  {
    id: 'web-longhorn',
    index: '02',
    title: 'Longhorn Bar & Grill',
    posterMark: 'Longhorn.',
    posterSubtitle: 'BAR & GRILL · UTRECHT',
    posterTone: 'dark',
    domain: 'longhorn-brown.vercel.app',
    client: 'Longhorn Bar & Grill · Utrecht',
    category: 'hospitality',
    categoryLabel: 'Hospitality',
    year: '2026',
    timeline: 'Live',
    lcp: '1.2s LCP',
    metric: 'Menus, events, group bookings and table booking, in English and Dutch',
    tagline: 'Ribs, cold beer and live music near Jaarbeurs.',
    summary:
      "A new site for a steak house and sports bar in Utrecht: the BBQ menu and cocktails, what's on every week, a business page for group and company events, and table booking, in English and Dutch.",
    deliverables: [
      'BBQ menu and cocktail pages',
      "What's on: weekly deals and live music",
      'Business page for group and company events',
      'Table booking in English and Dutch',
    ],
    featured: true,
    heroImageKey: 'longhorn',
    bg: '#1d1915',
    surfaceBg: '#26211c',
    accent: '#ff7a1a',
    ink: '#f6f1e8',
    mutedInk: '#b3aa9c',
    border: '#3a332c',
    layoutVariant: 'hero',
  },
];

export const REAL_WEBSITE_CATEGORIES: { id: WebsiteCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'architecture', label: 'Construction' },
  { id: 'hospitality', label: 'Hospitality' },
];
