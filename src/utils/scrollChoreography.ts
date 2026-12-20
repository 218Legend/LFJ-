export interface Card3DState {
  /** Horizontal translation in px relative to viewport center */
  x: number;
  /** Vertical translation in px relative to viewport center */
  y: number;
  /** Depth translation in px (positive = closer to camera) */
  z: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  scale: number;
  opacity: number;
  zIndex: number;
}

export interface SplitTextState {
  leftX: number;
  leftY: number;
  rightX: number;
  rightY: number;
  opacity: number;
  captionOpacity: number;
}

export interface ScrollPhase {
  id: string;
  number: string;
  label: string;
  /** Normalized scroll progress [0..1] to jump directly to this phase */
  targetProgress: number;
  rangeStart: number;
  rangeEnd: number;
}

export const SCROLL_PHASES: ScrollPhase[] = [
  {
    id: 'split-drift',
    number: '01',
    label: 'Split Drift',
    targetProgress: 0.08,
    rangeStart: 0.0,
    rangeEnd: 0.12,
  },
  {
    id: 'arc-sweep',
    number: '02',
    label: '3D Arc Sweep',
    targetProgress: 0.28,
    rangeStart: 0.12,
    rangeEnd: 0.42,
  },
  {
    id: 'ribbon-lift',
    number: '03',
    label: 'Ribbon Lift',
    targetProgress: 0.49,
    rangeStart: 0.42,
    rangeEnd: 0.52,
  },
  {
    id: 'grid-lock',
    number: '04',
    label: 'Grid Lock',
    targetProgress: 0.86,
    rangeStart: 0.52,
    rangeEnd: 1.0,
  },
];

export interface GridMetrics {
  cardWidth: number;
  cardHeight: number;
  gapX: number;
  gapY: number;
  cols: number;
}

export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function remap(value: number, inMin: number, inMax: number): number {
  if (inMax === inMin) return 0;
  return clamp01((value - inMin) / (inMax - inMin));
}

export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

export function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function easeOutQuart(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 4);
}

/**
 * Computes responsive 3x2 (desktop) or 2x3 (mobile) grid slot geometry
 * centered cleanly inside the sticky viewport with generous editorial margins.
 */
export function computeGridMetrics(
  viewportWidth: number,
  viewportHeight: number
): GridMetrics {
  const isMobile = viewportWidth < 768;
  const cols = isMobile ? 2 : 3;
  const rows = isMobile ? 3 : 2;
  const marginX = isMobile ? 20 : Math.max(44, viewportWidth * 0.085);
  const gapX = isMobile ? 12 : Math.max(16, viewportWidth * 0.015);
  const gapY = isMobile ? 12 : Math.max(16, viewportHeight * 0.022);

  const availW = Math.max(240, viewportWidth - marginX * 2 - gapX * (cols - 1));
  const availH = Math.max(220, viewportHeight * 0.64 - gapY * (rows - 1));

  // Target crisp 16:10 editorial card aspect ratio
  const aspect = 1.56;
  const widthFromW = availW / cols;
  const widthFromH = (availH / rows) * aspect;
  const cardWidth = Math.min(widthFromW, widthFromH);
  const cardHeight = cardWidth / aspect;

  return { cardWidth, cardHeight, gapX, gapY, cols };
}

/**
 * Returns the exact target (x, y) center coordinates for cardIndex (0..5)
 * inside the settled grid relative to viewport center.
 */
export function computeGridSlotPosition(
  cardIndex: number,
  metrics: GridMetrics
): { x: number; y: number } {
  const col = cardIndex % metrics.cols;
  const row = Math.floor(cardIndex / metrics.cols);
  const rows = Math.ceil(6 / metrics.cols);

  const totalW = metrics.cols * metrics.cardWidth + (metrics.cols - 1) * metrics.gapX;
  const totalH = rows * metrics.cardHeight + (rows - 1) * metrics.gapY;

  const x =
    -totalW / 2 +
    metrics.cardWidth / 2 +
    col * (metrics.cardWidth + metrics.gapX);
  const y =
    -totalH / 2 +
    metrics.cardHeight / 2 +
    row * (metrics.cardHeight + metrics.gapY) -
    10;

  return { x, y };
}

/**
 * Phase 0 -> Phase 1 background split typography (fast-entry calibration):
 * - 0.00 -> 0.07: Already visible on arrival and snaps rapidly into central split.
 * - 0.07 -> 0.50: Continuous counter-directional horizontal parallax drift across the
 *   stage as the 3D ribbon sweeps in front.
 * - 0.48 -> 0.58: Smooth dissolve out so the landing 3x2 grid commands full attention.
 */
export function computeSplitTextState(
  progress: number,
  viewportWidth: number,
  viewportHeight: number
): SplitTextState {
  const p = clamp01(progress);
  const entry = easeOutCubic(remap(p, 0.0, 0.07));
  const drift = easeInOutCubic(remap(p, 0.07, 0.50));
  const fadeOut = 1 - easeOutCubic(remap(p, 0.48, 0.58));

  const startOffsetX = viewportWidth * 0.34;
  const restOffsetX = viewportWidth * 0.23;
  const driftTravelX = viewportWidth * 0.44;

  // Left phrase ("DESIGN IN") snaps cleanly from lower-left to upper-left, then drifts right
  const leftX = lerp(-startOffsetX, -restOffsetX, entry) + drift * driftTravelX;
  const leftY = lerp(viewportHeight * 0.10, -viewportHeight * 0.045, entry);

  // Right phrase ("MOTION") snaps cleanly from lower-right to lower-right-center, then drifts left
  const rightX = lerp(startOffsetX, restOffsetX, entry) - drift * driftTravelX;
  const rightY = lerp(viewportHeight * 0.12, viewportHeight * 0.045, entry);

  const captionFadeIn = easeOutCubic(remap(p, 0.0, 0.05));
  const captionFadeOut = 1 - easeOutCubic(remap(p, 0.48, 0.56));

  return {
    leftX,
    leftY,
    rightX,
    rightY,
    opacity: Number((Math.min(1, remap(p, 0.0, 0.025) + 0.72) * fadeOut).toFixed(3)),
    captionOpacity: Number((captionFadeIn * captionFadeOut).toFixed(3)),
  };
}

/**
 * Evaluates a card's position along the sweeping 3D curved cylindrical ribbon (00:02 -> 00:06).
 * `s` is the continuous arc parameter where:
 *  - s < -1.15: entering from bottom-left depth
 *  - s ≈ 0: foreground hero peak right in front of the viewer
 *  - s > +1.15: sweeping up and away toward top-right depth
 */
function evaluateHelixArc(
  s: number,
  viewportWidth: number,
  viewportHeight: number
): Omit<Card3DState, 'zIndex'> {
  // Angle along the tilted curved cylinder (-1.35 rad .. +1.35 rad)
  const theta = s * 1.02;
  const radiusX = Math.min(viewportWidth * 0.62, 760);
  const radiusZ = Math.min(viewportWidth * 0.36, 460);

  // Sweep diagonally from bottom-left (+y) through center (0) up toward top-right (-y)
  const x = Math.sin(theta) * radiusX;
  const y = -s * viewportHeight * 0.22 + Math.pow(s, 2) * viewportHeight * 0.045;
  const z = (Math.cos(theta) - 0.55) * radiusZ;

  // Perspective pitch & bank matching the curved filmstrip look (00:03 - 00:05)
  const rotateY = -theta * 42;
  const rotateX = 8 - s * 5;
  const rotateZ = -8 + Math.cos(theta) * 14;

  // Dramatic close-up swell near center foreground (s ≈ 0), compact in periphery
  const centerProximity = Math.exp(-s * s * 1.45);
  const scale = 0.58 + centerProximity * 0.72;

  // Smooth alpha fade at the far ends of the helical track
  const opacity = clamp01(1 - Math.max(0, Math.abs(s) - 1.38) / 0.38);

  return { x, y, z, rotateX, rotateY, rotateZ, scale, opacity };
}

/**
 * Evaluates the compact upper curved 6-card ribbon banner seen at 00:06 (p ≈ 0.56).
 */
function evaluateUpperRibbon(
  cardIndex: number,
  viewportWidth: number,
  viewportHeight: number
): Omit<Card3DState, 'zIndex'> {
  // Normalized slot across [-1 .. +1] for cards 0..5
  const u = (cardIndex - 2.5) / 2.5;
  const spreadX = Math.min(viewportWidth * 0.33, 450);

  const x = u * spreadX;
  // Concave upward sweep toward the upper-right corner (matching 00:06!)
  const y = -viewportHeight * 0.14 - u * viewportHeight * 0.055 - u * u * viewportHeight * 0.04;
  const z = -120 - Math.abs(u) * 60;
  const rotateY = -u * 26;
  const rotateX = 6;
  const rotateZ = -u * 9 - 3;
  const scale = viewportWidth < 768 ? 0.42 : 0.44;

  return { x, y, z, rotateX, rotateY, rotateZ, scale, opacity: 1 };
}

/**
 * Master scroll-scrubbed 3D choreography for each of the 6 placeholder cards:
 * - 0.03 -> 0.42: Curved 3D helical carousel sweep across the foreground
 * - 0.42 -> 0.51: Morph into the compact curved upper-third ribbon banner
 * - 0.51 -> 0.75: Deconstruct & land staggered into the 3x2 grid
 * - 0.75 -> 1.00: Locked flat 3x2 grid while white inner pages peek out rapidly (0.75 -> 0.83)
 */
export function computeCardTransform(
  cardIndex: number,
  progress: number,
  viewportWidth: number,
  viewportHeight: number
): Card3DState {
  const p = clamp01(progress);
  const metrics = computeGridMetrics(viewportWidth, viewportHeight);
  const gridPos = computeGridSlotPosition(cardIndex, metrics);

  // Continuous helical track parameter `s` starting immediately at p=0.03
  const ribbonProgress = remap(p, 0.03, 0.46);
  const cardSpacing = 0.34;
  const s = lerp(-1.82, 1.55, ribbonProgress) - cardIndex * cardSpacing + 0.85;
  const helix = evaluateHelixArc(s, viewportWidth, viewportHeight);
  const upper = evaluateUpperRibbon(cardIndex, viewportWidth, viewportHeight);

  // Subtle upward lift during the closing footer reveal (0.81 -> 0.92)
  const footerLift = easeOutCubic(remap(p, 0.81, 0.92)) * (viewportHeight * 0.042);

  // Phase A: Pure helical 3D sweep (0.00 -> 0.42)
  if (p <= 0.42) {
    return {
      ...helix,
      zIndex: Math.round(50 + helix.z / 8),
    };
  }

  // Phase B: Gather smoothly from helical sweep into the upper curved 6-card ribbon (0.42 -> 0.51)
  if (p <= 0.51) {
    const t = easeInOutCubic(remap(p, 0.42, 0.51));
    const state = {
      x: lerp(helix.x, upper.x, t),
      y: lerp(helix.y, upper.y, t),
      z: lerp(helix.z, upper.z, t),
      rotateX: lerp(helix.rotateX, upper.rotateX, t),
      rotateY: lerp(helix.rotateY, upper.rotateY, t),
      rotateZ: lerp(helix.rotateZ, upper.rotateZ, t),
      scale: lerp(helix.scale, upper.scale, t),
      opacity: lerp(helix.opacity, 1, t),
    };
    return {
      ...state,
      zIndex: Math.round(40 + state.z / 10 + cardIndex),
    };
  }

  // Phase C: Staggered deconstruction & landing into the flat 3x2 grid (0.51 -> 0.75)
  const isRow1 = cardIndex < 3;
  if (isRow1) {
    const start = 0.51 + cardIndex * 0.025;
    const end = start + 0.12;
    const t = easeOutQuart(remap(p, start, end));

    return {
      x: lerp(upper.x, gridPos.x, t),
      y: lerp(upper.y, gridPos.y - footerLift, t),
      z: lerp(upper.z, 0, t),
      rotateX: lerp(upper.rotateX, 0, t),
      rotateY: lerp(upper.rotateY, 0, t),
      rotateZ: lerp(upper.rotateZ, 0, t),
      scale: lerp(upper.scale, 1, t),
      opacity: 1,
      zIndex: 30 + cardIndex,
    };
  }

  // Row 2 (cards 3, 4, 5): sweeps out off ribbon (0.51 -> 0.58), rises from below (0.58 -> 0.75)
  const row2Index = cardIndex - 3;
  if (p < 0.58) {
    const exitT = easeInOutCubic(remap(p, 0.51, 0.575));
    return {
      x: lerp(upper.x, upper.x + viewportWidth * 0.24, exitT),
      y: lerp(upper.y, -viewportHeight * 0.58, exitT),
      z: lerp(upper.z, -240, exitT),
      rotateX: lerp(upper.rotateX, 14, exitT),
      rotateY: lerp(upper.rotateY, -35, exitT),
      rotateZ: lerp(upper.rotateZ, -14, exitT),
      scale: lerp(upper.scale, 0.34, exitT),
      opacity: 1 - exitT,
      zIndex: 20 + cardIndex,
    };
  }

  const riseStart = 0.58 + row2Index * 0.032;
  const riseEnd = riseStart + 0.105;
  const t = easeOutQuart(remap(p, riseStart, riseEnd));

  return {
    x: lerp(gridPos.x - 16 + row2Index * 16, gridPos.x, t),
    y: lerp(viewportHeight * 0.64, gridPos.y - footerLift, t),
    z: lerp(-80, 0, t),
    rotateX: lerp(18, 0, t),
    rotateY: lerp(row2Index === 0 ? -10 : row2Index === 2 ? 10 : 0, 0, t),
    rotateZ: lerp(row2Index === 0 ? -4 : row2Index === 2 ? 4 : 0, 0, t),
    scale: lerp(0.86, 1, t),
    opacity: clamp01(remap(t, 0.0, 0.22)),
    zIndex: 30 + cardIndex,
  };
}

/**
 * Computes the rising dark closing editorial band progress.
 */
export function computeClosingFooterProgress(progress: number): number {
  return easeOutCubic(remap(progress, 0.81, 0.92));
}

/**
 * Computes the white inner file-page peek progress for each folder plate (0..5).
 * Stays closed during the 3D sweep and grid lock (0.00 -> 0.75), then pops out
 * quickly right after all 6 folders settle (0.75 -> 0.83) so the white pages
 * appear briskly without long extra scrolling.
 */
export function computeFilePeekProgress(
  cardIndex: number,
  progress: number
): number {
  const p = clamp01(progress);
  const start = 0.75 + cardIndex * 0.006;
  const end = Math.min(1.0, start + 0.048);
  return easeOutCubic(remap(p, start, end));
}

export function computeActivePhase(progress: number): ScrollPhase {
  const p = clamp01(progress);
  return (
    SCROLL_PHASES.find((phase) => p >= phase.rangeStart && p < phase.rangeEnd) ??
    SCROLL_PHASES[SCROLL_PHASES.length - 1]
  );
}
