/**
 * Pure choreography math & structured spreadsheet data for Folder 03 (Ads) —
 * the continuous Excel-Hopscotch Bridge & silent visual character story.
 *
 * Kept strictly DOM-free so perspective approach transforms, opacity-only story
 * beat reveals, damped scroll smoothing, and Excel formula bar resolution are
 * deterministically verified with node:test.
 */

export interface BridgeTileTransform {
  /** 0 = faint recessed blueprint cell, 1 = locked-in bridge square */
  buildProgress: number;
  opacity: number;
  translateY: number;
  translateZ: number;
  rotateX: number;
  scale: number;
  shadowStrength: number;
}

export interface AdsClientCase {
  id: string;
  squareNumber: number;
  cellRef: string;
  formula: string;
  client: string;
  channel: string;
  headlineMetric: string;
  secondaryMetric: string;
  /** Short, complete insight sentence that fits cleanly without ellipsis truncation */
  summary: string;
  /** Expanded inline spreadsheet breakdown fields (zero modal popup) */
  hookAngle: string;
  beforeAfter: string;
  spendScaled: string;
  timeframe: string;
  imageKey:
    | 'solen'
    | 'varma'
    | 'bocado'
    | 'koma'
    | 'halden'
    | 'onda'
    | 'vela';
}

export interface BridgeStoryBeat {
  id: string;
  side: 'left' | 'right';
  chapterTag: string;
  cellNote: string;
  scene: 'duck-audit' | 'watcher-knees' | 'phone-call' | 'velvet-autopilot' | 'finish-calm';
}

export interface HopscotchBridgeStep {
  id: string;
  layout: 'single' | 'twin';
  cases: AdsClientCase[];
  storyBeat: BridgeStoryBeat;
}

export interface OpeningHopscotchCell {
  number: number;
  cellRef: string;
  formula: string;
  colStart: number;
  colSpan: number;
  rowStart: number;
  rowSpan: number;
}

export interface ActiveExcelState {
  cellRef: string;
  formula: string;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge1 === edge0) return x >= edge1 ? 1 : 0;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

/**
 * Frame-rate-independent exponential smoothing matching SocialMediaPageView
 * and WebsitesPageView for unified scroll inertia across all portfolio folders.
 */
export function stepDampedScroll(
  current: number,
  target: number,
  dtSeconds: number,
  lambda = 9.5
): number {
  if (!Number.isFinite(current) || !Number.isFinite(target)) return 0;
  const dt = Math.min(0.05, Math.max(0, dtSeconds));
  const diff = target - current;
  if (Math.abs(diff) < 0.25) return target;
  const factor = 1 - Math.exp(-lambda * dt);
  return current + diff * factor;
}

/**
 * Computes the perspective bridge-building transform for a hopscotch row as it
 * rises from the lower viewport horizon toward the viewer and locks cleanly
 * flush onto the persistent Excel grid.
 */
export function computeBridgeTileTransform(
  tileCenterY: number,
  smoothScrollY: number,
  viewportHeight: number,
  reducedMotion: boolean
): BridgeTileTransform {
  if (reducedMotion) {
    return {
      buildProgress: 1,
      opacity: 1,
      translateY: 0,
      translateZ: 0,
      rotateX: 0,
      scale: 1,
      shadowStrength: 0.4,
    };
  }

  const safeVh = Math.max(320, viewportHeight);
  const normY = (tileCenterY - smoothScrollY) / safeVh;

  // Approach window: rises smoothly from bottom horizon (1.16) into focal reading zone (0.52)
  const rawApproach = clamp01((1.16 - normY) / (1.16 - 0.52));
  const buildProgress = easeOutCubic(rawApproach);

  // Settle completely flush on the Excel grid once past the center sweet spot
  const upperSettle = smoothstep(0.36, -0.05, normY);

  const activeZ = -210 * (1 - buildProgress) + 14 * buildProgress * (1 - upperSettle);
  const activeRotateX = 22 * (1 - buildProgress);
  const activeTranslateY = 30 * (1 - buildProgress);
  const activeScale = 0.88 + 0.12 * buildProgress;
  const activeOpacity = 0.08 + 0.92 * buildProgress;
  const shadowStrength = buildProgress * (1 - 0.45 * upperSettle);

  return {
    buildProgress,
    opacity: Number(activeOpacity.toFixed(4)),
    translateY: Number(activeTranslateY.toFixed(2)),
    translateZ: Number(activeZ.toFixed(2)),
    rotateX: Number(activeRotateX.toFixed(2)),
    scale: Number(activeScale.toFixed(4)),
    shadowStrength: Number(shadowStrength.toFixed(4)),
  };
}

/**
 * Static visual-story characters and surreal objects along the bridge margins
 * NEVER move, bounce, or scale — only their opacity rises cleanly from 0 -> 1.
 */
export function computeSurrealObjectOpacity(
  objectCenterY: number,
  smoothScrollY: number,
  viewportHeight: number,
  reducedMotion: boolean
): number {
  if (reducedMotion) return 1;
  const safeVh = Math.max(320, viewportHeight);
  const normY = (objectCenterY - smoothScrollY) / safeVh;
  const opacity = smoothstep(1.08, 0.72, normY);
  return Number(opacity.toFixed(4));
}

/**
 * Classic 1-to-10 opening hopscotch matching the reference spreadsheet exactly.
 */
export const OPENING_HOPSCOTCH_CELLS: OpeningHopscotchCell[] = [
  {
    number: 10,
    cellRef: 'F8:G9',
    formula: '=HOPSCOTCH(10) // "Top of the funnel, still calm."',
    colStart: 2,
    colSpan: 2,
    rowStart: 8,
    rowSpan: 2,
  },
  {
    number: 8,
    cellRef: 'E10:F11',
    formula: '=MERGE("Hook", "Retention")',
    colStart: 1,
    colSpan: 2,
    rowStart: 10,
    rowSpan: 2,
  },
  {
    number: 9,
    cellRef: 'G10:H11',
    formula: '=SPLIT_TEST(Creative_A, Creative_B)',
    colStart: 3,
    colSpan: 2,
    rowStart: 10,
    rowSpan: 2,
  },
  {
    number: 7,
    cellRef: 'F12:G13',
    formula: '=IF(Thumbstop>38%, "Scale", "Cut")',
    colStart: 2,
    colSpan: 2,
    rowStart: 12,
    rowSpan: 2,
  },
  {
    number: 5,
    cellRef: 'E14:F15',
    formula: '=PAID_SOCIAL("Editorial + Direct Response")',
    colStart: 1,
    colSpan: 2,
    rowStart: 14,
    rowSpan: 2,
  },
  {
    number: 6,
    cellRef: 'G14:H15',
    formula: '=CPA_TARGET("Beat Benchmark", -40%)',
    colStart: 3,
    colSpan: 2,
    rowStart: 14,
    rowSpan: 2,
  },
  {
    number: 4,
    cellRef: 'F16:G17',
    formula: '=STEP_FORWARD("One foot out of the template")',
    colStart: 2,
    colSpan: 2,
    rowStart: 16,
    rowSpan: 2,
  },
  {
    number: 2,
    cellRef: 'E18:F19',
    formula: '=CREATIVE_ANGLE("Anti-Ad")',
    colStart: 1,
    colSpan: 2,
    rowStart: 18,
    rowSpan: 2,
  },
  {
    number: 3,
    cellRef: 'G18:H19',
    formula: '=SCROLL_BRIDGE("Path continues below ↓")',
    colStart: 3,
    colSpan: 2,
    rowStart: 18,
    rowSpan: 2,
  },
  {
    number: 1,
    cellRef: 'F20:G21',
    formula: '=EXTEND_HOPSCOTCH(11:18) // Scroll to build the bridge',
    colStart: 2,
    colSpan: 2,
    rowStart: 20,
    rowSpan: 2,
  },
];

export const ADS_CLIENT_CASES: AdsClientCase[] = [
  {
    id: 'ads-solen',
    squareNumber: 11,
    cellRef: 'D24:I32',
    formula: '=ROAS("Solen Arch", 90d) → 4.8x | +142% Studio Inquiries',
    client: 'Solen Arch',
    channel: 'Meta Carousel + Search',
    headlineMetric: '4.8× Blended ROAS',
    secondaryMetric: '+142% Inquiries',
    summary:
      'Replaced stiff architectural renders with 6-second daylight walkthroughs and deadpan blueprint captions.',
    hookAngle: 'Silent 1.8s light-shift opener — zero voiceover, pure spatial calm.',
    beforeAfter: '1.9× → 4.8× ROAS · $118 → $49 Cost per Lead',
    spendScaled: '$48K / mo',
    timeframe: '90-Day Sprint',
    imageKey: 'solen',
  },
  {
    id: 'ads-varma',
    squareNumber: 12,
    cellRef: 'C33:F42',
    formula: '=CPA_DROP("Atelier Varma") → -41% CPA | $640K Attributed',
    client: 'Atelier Varma',
    channel: 'Meta Reels + Founder Cuts',
    headlineMetric: '-41% CPA',
    secondaryMetric: '$640K Attributed',
    summary:
      'Hand-held loom macro shots cut against crisp price-per-wear spreadsheet frames lifted cold conversions 2.3×.',
    hookAngle: 'Macro raw-silk audio + single price-per-wear cell in frame 1.',
    beforeAfter: '$94 → $55 CPA · 1.4% → 3.2% Cold CTR',
    spendScaled: '$72K / mo',
    timeframe: '60-Day Drop',
    imageKey: 'varma',
  },
  {
    id: 'ads-bocado',
    squareNumber: 13,
    cellRef: 'G33:J42',
    formula: '=BOOKING_LIFT("Bocado Table") → 3.9x Local Reservations',
    client: 'Bocado Table',
    channel: 'Geo-Fenced IG Stories',
    headlineMetric: '3.9× Bookings',
    secondaryMetric: '94% Weekend Fill',
    summary:
      'Overhead table-setting time-lapses served within 4km between 3–6 PM turned quiet weeknights into full seatings.',
    hookAngle: 'Dayparted 4 PM hunger cut with 1-tap reservation deep-link.',
    beforeAfter: '51% → 94% Fill Rate · $6.40 Cost per Table',
    spendScaled: '$18K / mo',
    timeframe: 'Ongoing Retainer',
    imageKey: 'bocado',
  },
  {
    id: 'ads-koma',
    squareNumber: 14,
    cellRef: 'D43:I51',
    formula: '=THUMBSTOP("Koma Objects") → 42% 3s Hold | 5.4x ROAS',
    client: 'Koma Objects',
    channel: 'TikTok Spark + Meta Advantage+',
    headlineMetric: '5.4× First-Order ROAS',
    secondaryMetric: '42% 3-Sec Hold',
    summary:
      'Unscripted object drop-tests on bare concrete out-converted studio commercials 3.1× across 14 iterative hooks.',
    hookAngle: 'Acoustic drop on limestone + deadpan material spec sheet.',
    beforeAfter: '16% → 42% 3s Hold · 2.1× → 5.4× First-Order ROAS',
    spendScaled: '$115K / mo',
    timeframe: 'Q3–Q4 Scale',
    imageKey: 'koma',
  },
  {
    id: 'ads-halden',
    squareNumber: 15,
    cellRef: 'C52:F61',
    formula: '=REVENUE("Halden Living", Q4) → $1.18M Attributed',
    client: 'Halden Living',
    channel: 'YouTube + Google Shopping',
    headlineMetric: '$1.18M Q4 Rev',
    secondaryMetric: '2.9× AOV Growth',
    summary:
      'Sunlit 15-second room-transformation spots paired with clean editorial shopping feeds for high-ticket buyers.',
    hookAngle: 'Empty room to furnished calm in one continuous daylight pan.',
    beforeAfter: '$410K → $1.18M Q4 · $840 → $2,430 AOV',
    spendScaled: '$140K / mo',
    timeframe: 'Q4 Peak',
    imageKey: 'halden',
  },
  {
    id: 'ads-onda',
    squareNumber: 16,
    cellRef: 'G52:J61',
    formula: '=SUB_CAC("Onda Roast") → -36% Subscriber CAC',
    client: 'Onda Roast',
    channel: 'Meta Social + Creator Whitelisting',
    headlineMetric: '-36% Sub CAC',
    secondaryMetric: '68% 90d Retain',
    summary:
      'Morning pour-over rituals paired with honest roast-date overlays cut coffee subscription CAC by over a third.',
    hookAngle: 'Live roast-date stamp on bag vs. supermarket shelf age.',
    beforeAfter: '$44 → $28 Sub CAC · 49% → 68% 90-Day Retention',
    spendScaled: '$54K / mo',
    timeframe: '120-Day Funnel',
    imageKey: 'onda',
  },
  {
    id: 'ads-vela',
    squareNumber: 17,
    cellRef: 'D62:I70',
    formula: '=LAUNCH("Vela Press") → 18,400 Copies | 6.1x ROAS',
    client: 'Vela Press',
    channel: 'Meta Static + Editorial Motion',
    headlineMetric: '6.1× Launch ROAS',
    secondaryMetric: '18,400 Copies',
    summary:
      'Static grid-note ads styled as annotated book proofs beat video 2-to-1 and sold out the first run in 19 days.',
    hookAngle: 'Red-pencil margin note on a crisp print spread — reads native, clicks fast.',
    beforeAfter: '2.4× → 6.1× Launch ROAS · First print run sold out in 19d',
    spendScaled: '$62K Total',
    timeframe: '19-Day Sellout',
    imageKey: 'vela',
  },
];

/**
 * Unbroken hopscotch path steps directly continuing Square 1:
 *   Single (11) -> Twin (12 | 13) -> Single (14) -> Twin (15 | 16) -> Single (17)
 * Paired with a 5-beat silent character story along the spreadsheet margins.
 */
export const HOPSCOTCH_BRIDGE_STEPS: HopscotchBridgeStep[] = [
  {
    id: 'step-11',
    layout: 'single',
    cases: [ADS_CLIENT_CASES[0]],
    storyBeat: {
      id: 'beat-duck-audit',
      side: 'left',
      chapterTag: '01 · THE AUDIT',
      cellNote: '=INSPECT("anomaly_duck")',
      scene: 'duck-audit',
    },
  },
  {
    id: 'step-12-13',
    layout: 'twin',
    cases: [ADS_CLIENT_CASES[1], ADS_CLIENT_CASES[2]],
    storyBeat: {
      id: 'beat-watcher',
      side: 'right',
      chapterTag: '02 · WATCHING CPA',
      cellNote: '=CHECK_LIFT(-41%)',
      scene: 'watcher-knees',
    },
  },
  {
    id: 'step-14',
    layout: 'single',
    cases: [ADS_CLIENT_CASES[3]],
    storyBeat: {
      id: 'beat-phone-call',
      side: 'left',
      chapterTag: '03 · INBOUND LINE',
      cellNote: '=ANSWER_LEAD("Koma")',
      scene: 'phone-call',
    },
  },
  {
    id: 'step-15-16',
    layout: 'twin',
    cases: [ADS_CLIENT_CASES[4], ADS_CLIENT_CASES[5]],
    storyBeat: {
      id: 'beat-velvet-autopilot',
      side: 'right',
      chapterTag: '04 · AUTOPILOT',
      cellNote: 'STATUS: coffee_break',
      scene: 'velvet-autopilot',
    },
  },
  {
    id: 'step-17',
    layout: 'single',
    cases: [ADS_CLIENT_CASES[6]],
    storyBeat: {
      id: 'beat-finish',
      side: 'left',
      chapterTag: '05 · END OF SHEET',
      cellNote: '=BRIDGE_COMPLETE()',
      scene: 'finish-calm',
    },
  },
];

export function resolveActiveExcelState(
  activeStepIndex: number,
  focusedOverride: ActiveExcelState | null
): ActiveExcelState {
  if (focusedOverride) return focusedOverride;

  if (activeStepIndex < 0) {
    return {
      cellRef: 'F4',
      formula: '=HOPSCOTCH_BRIDGE("Scroll down to walk client ad results ↓")',
    };
  }

  const step = HOPSCOTCH_BRIDGE_STEPS[activeStepIndex];
  if (step && step.cases[0]) {
    return {
      cellRef: step.cases[0].cellRef,
      formula: step.cases[0].formula,
    };
  }

  return {
    cellRef: 'D72:I79',
    formula: '=START_CAMPAIGN("Ads that refuse to look like spreadsheets")',
  };
}
