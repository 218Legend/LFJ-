export interface CurvedCarouselConfig {
  /** Smartphone frame width in CSS px */
  phoneWidth: number;
  /** Bezel pass-through squeeze zone half-width in CSS px */
  bezelZone: number;
  /** Radius of the 3D convex cylinder in CSS px */
  arcRadius: number;
  /** Forward Z elevation (px) of the center apex card aligned with the phone screen */
  centerPeakZ: number;
  /** Perspective camera distance in CSS px (default 1200) */
  perspective?: number;
  /** Half-span of the visible horizontal ribbon in CSS px for continuous lens warp */
  ribbonHalfSpan?: number;
}

export interface RibbonSliceGeometry {
  /** Projected screen X offset relative to stage center (px) */
  screenX: number;
  /** Projected 3D depth along the convex cylinder (px; peaks at center, recedes on flanks) */
  worldZ: number;
  /** Perspective scale factor at this slice's depth */
  perspScale: number;
  /** Continuous vertical height multiplier combining 3D perspective, bezel compensation, and video-matched hourglass/almond warp */
  heightScale: number;
  /** Local horizontal width multiplier from bezel pass-through slot compression */
  bezelScaleX: number;
  /** Local vertical compensation multiplier from bezel pass-through slot compression */
  bezelScaleY: number;
  /** Video-matched continuous velocity envelope multiplier (1.0 at rest; concave hourglass for v>0; convex almond for v<0) */
  warpHeightFactor: number;
  /** Normalized bezel squeeze intensity [0..1] */
  squeezeIntensity: number;
  /** Depth/horizon opacity [0..1] */
  opacity: number;
  /** Subtle darkening factor [0..0.32] on deeply recessed flanks for 3D cylindrical realism */
  shadeAlpha: number;
  /** True when slice falls inside the smartphone display bounds */
  isInsideScreen: boolean;
}

export interface BezelSqueezeTransform {
  trackX: number;
  x: number;
  z: number;
  rotateYDeg: number;
  skewXDeg: number;
  scaleX: number;
  scaleY: number;
  uniformScale: number;
  opacity: number;
  blurPx: number;
  squeezeIntensity: number;
  velocityFactor: number;
  isInsideScreen: boolean;
  zIndex: number;
}

export interface BezelSlotGlow {
  left: number;
  right: number;
}

export interface InertiaStepResult {
  current: number;
  velocity: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

/**
 * Wraps any continuous horizontal offset smoothly into [-trackWidth / 2, +trackWidth / 2)
 * so the horizontal carousel loops seamlessly forever in either direction.
 */
export function wrapTrackPosition(offset: number, trackWidth: number): number {
  if (trackWidth <= 0) return 0;
  const half = trackWidth / 2;
  return ((((offset + half) % trackWidth) + trackWidth) % trackWidth) - half;
}

/**
 * Frame-rate-independent damped linear interpolation step for carousel scroll inertia.
 * Tuned directly to the video reference's responsive impulse attack and ~0.55s silky decay.
 */
export function stepDampedCarousel(
  current: number,
  target: number,
  dtSec: number,
  dampingLambda = 6.8
): InertiaStepResult {
  const safeDt = clamp(dtSec, 0.001, 0.05);
  const alpha = 1 - Math.exp(-dampingLambda * safeDt);
  const delta = target - current;

  if (Math.abs(delta) < 0.02) {
    return { current: target, velocity: 0 };
  }

  const step = delta * alpha;
  return {
    current: current + step,
    velocity: step / safeDt,
  };
}

/**
 * One step of a critically damped spring: speeds up and slows down softly and never overshoots.
 * `smoothTime` is roughly how long (in seconds) it takes to catch up with the target.
 */
export function stepSpringCarousel(
  current: number,
  target: number,
  velocity: number,
  dtSec: number,
  smoothTime = 0.2
): InertiaStepResult {
  const dt = clamp(dtSec, 0.001, 0.05);
  const omega = 2 / Math.max(0.01, smoothTime);
  const decay = Math.exp(-omega * dt);
  const delta = current - target;
  const temp = (velocity + omega * delta) * dt;
  const next = target + (delta + temp) * decay;
  const nextVelocity = (velocity - omega * temp) * decay;
  if (Math.abs(next - target) < 0.05 && Math.abs(nextVelocity) < 1) return { current: target, velocity: 0 };
  return { current: next, velocity: nextVelocity };
}

/**
 * Computes the nearest card-aligned target offset so a released swipe gently settles
 * with a card aligned dead-center inside the smartphone focal frame.
 */
export function computeNearestSnapTarget(offset: number, cardSpacing: number): number {
  if (cardSpacing <= 0) return offset;
  return Math.round(offset / cardSpacing) * cardSpacing;
}

/**
 * Computes the exact per-slice geometry for a vertical mesh column at continuous ribbon
 * coordinate `trackX` along the 3D convex cylinder + smartphone bezel + video-matched
 * velocity-driven lens distortion.
 *
 * Frame-by-frame video mechanics replicated here (rotated 90° to our horizontal carousel):
 * - At rest (`velocityPxPerSec = 0`): `warpHeightFactor === 1.0` everywhere — razor-crisp
 *   cards curved solely along the 3D convex cylindrical arc with the center card aligned 1:1
 *   inside the smartphone screen apex.
 * - Positive horizontal velocity (`v > 0`): **Continuous Concave Hourglass Pinch** across
 *   the whole ribbon — center pinches inward smoothly (`~0.66x` height at peak speed) while
 *   the outer left & right flanks flare wider (`~1.15x`), creating smooth curved top/bottom
 *   edges across every card.
 * - Negative horizontal velocity (`v < 0`): **Continuous Convex Almond / Eye Bulge** across
 *   the whole ribbon — center swells subtly (`~1.08x` height inside the phone) while the outer
 *   left & right flanks taper dramatically along a parabolic curve down toward narrow almond
 *   tips (`~0.16x` at far edges), relaxing smoothly back to exact straight edges as velocity damps.
 * - Bezel Slot Pass-Through: As slices cross `-phoneWidth/2` or `+phoneWidth/2`, horizontal
 *   width compresses smoothly while height compensates (`bezelScaleY`) to preserve visual volume,
 *   snapping back cleanly to 1:1 proportions inside the phone focal zone.
 */
export function computeRibbonSliceGeometry(
  trackX: number,
  config: CurvedCarouselConfig,
  velocityPxPerSec = 0
): RibbonSliceGeometry {
  const halfPhone = Math.max(40, config.phoneWidth / 2);
  const safeZone = Math.max(18, config.bezelZone);
  const safeRadius = Math.max(360, config.arcRadius);
  const perspective = Math.max(600, config.perspective ?? 1200);
  const ribbonHalfSpan = Math.max(200, config.ribbonHalfSpan ?? 450);

  // Signed velocity normalized [-1..1] with slight nonlinear punch for snappy video feel
  const rawV = clamp(velocityPxPerSec / 1450, -1, 1);
  const vSign = rawV >= 0 ? 1 : -1;
  const vMag = Math.pow(Math.abs(rawV), 0.85);
  const vNorm = vSign * vMag;

  // Elastic rubber-band spacing response during rapid swipes (relaxes to 0 at rest)
  const elasticTrackX = trackX * (1 + vMag * 0.085);

  // Local bezel squeeze localized tightly around the physical left/right bezel rims
  // so a card resting cleanly inside the screen stays 100% straight across its entire width
  const bezelRimOffset = halfPhone + 8;
  const distLeft = Math.abs(trackX + bezelRimOffset);
  const distRight = Math.abs(trackX - bezelRimOffset);
  const nearestBezelDist = Math.min(distLeft, distRight);
  const squeezeIntensity = smoothstep(1 - nearestBezelDist / safeZone);

  // Subtle horizontal pull toward the bezel slot creates true visual horizontal compression
  // of slices crossing the bezel while preserving continuous card connectivity
  const bezelPullLeft = -Math.exp(-Math.pow((trackX + bezelRimOffset) / (safeZone * 0.55), 2)) *
    ((trackX + bezelRimOffset) * 0.42);
  const bezelPullRight = -Math.exp(-Math.pow((trackX - bezelRimOffset) / (safeZone * 0.55), 2)) *
    ((trackX - bezelRimOffset) * 0.42);
  const compressedTrackX = elasticTrackX + bezelPullLeft + bezelPullRight;

  // 1. 3D Convex Cylindrical Arc (curves outward toward the viewer at center)
  const rawAngle = compressedTrackX / safeRadius;
  const maxAngle = 1.28; // ~73.3 deg horizon cap
  const clampedAngle = clamp(rawAngle, -maxAngle, maxAngle);

  const worldX = Math.sin(clampedAngle) * safeRadius;
  const worldZ = config.centerPeakZ + (Math.cos(clampedAngle) - 1) * safeRadius;
  const perspScale = perspective / Math.max(200, perspective - worldZ);
  const screenX = worldX * perspScale;

  // 2. Video-Matched Continuous Velocity Warp (Hourglass Pinch vs Convex Almond Bulge)
  const nx = clamp(screenX / ribbonHalfSpan, -1, 1);
  const nx2 = nx * nx;
  let warpHeightFactor = 1.0;

  if (vMag > 0.001) {
    if (vNorm > 0) {
      // Direction A: Concave Hourglass Waist (matches triple_check_down.png Row 2)
      // Center pinches inward to ~0.66x while outer flanks flare outward to ~1.18x
      const centerPinch = 0.34 * (1 - nx2);
      const outerFlare = 0.22 * nx2;
      warpHeightFactor = 1 - vMag * centerPinch + vMag * outerFlare;
    } else {
      // Direction B: Convex Almond / Eye Lens Bulge (matches triple_check_up.png Row 2)
      // Center swells subtly to ~1.08x while outer flanks taper gracefully to razor almond points
      const centerSwell = 1 + vMag * 0.08 * (1 - nx2);
      const outerTaper = Math.max(0.02, Math.pow(Math.max(0, 1 - vMag * 0.96 * nx2), 1.05));
      warpHeightFactor = centerSwell * outerTaper;
    }
  }

  // 3. Volume-preserving bezel slot compensation
  const bezelScaleX = lerp(1.0, 0.56, squeezeIntensity);
  const bezelScaleY = lerp(1.0, 1.09, squeezeIntensity);

  // Combined slice height scale (perspective * velocity lens warp * bezel compensation)
  const heightScale = perspScale * warpHeightFactor * bezelScaleY;

  // Horizon visibility fade beyond ~56 deg and graceful fade on razor almond tips
  const absAngle = Math.abs(rawAngle);
  const horizonFade = 1 - smoothstep((absAngle - 0.96) / 0.34);
  const tipFade = vNorm < 0 ? smoothstep((warpHeightFactor - 0.04) / 0.14) : 1;
  const isInsideScreen = Math.abs(trackX) < halfPhone;
  const insideTransition = smoothstep(
    (halfPhone - Math.abs(trackX) + safeZone * 0.3) / (safeZone * 0.6)
  );

  // Subtle opacity & depth shading (stays crisp and readable — zero heavy blur smear)
  const baseOpacity = lerp(0.92, 1.0, insideTransition);
  const opacity = lerp(baseOpacity, 0.78, squeezeIntensity) * horizonFade * tipFade;
  const shadeAlpha = clamp((1 - Math.cos(clampedAngle)) * 0.48 + squeezeIntensity * 0.14, 0, 0.34);

  return {
    screenX: Number(screenX.toFixed(2)),
    worldZ: Number(worldZ.toFixed(2)),
    perspScale: Number(perspScale.toFixed(4)),
    heightScale: Number(heightScale.toFixed(4)),
    bezelScaleX: Number(bezelScaleX.toFixed(4)),
    bezelScaleY: Number(bezelScaleY.toFixed(4)),
    warpHeightFactor: Number(warpHeightFactor.toFixed(4)),
    squeezeIntensity: Number(squeezeIntensity.toFixed(4)),
    opacity: Number(opacity.toFixed(4)),
    shadeAlpha: Number(shadeAlpha.toFixed(4)),
    isInsideScreen,
  };
}

/**
 * Computes card-center 3D transform summary for telemetry and legacy consumers.
 */
export function computeCurvedCardTransform(
  trackX: number,
  config: CurvedCarouselConfig,
  velocityPxPerSec = 0
): BezelSqueezeTransform {
  const slice = computeRibbonSliceGeometry(trackX, config, velocityPxPerSec);
  const safeRadius = Math.max(360, config.arcRadius);
  const rawV = clamp(velocityPxPerSec / 1450, -1, 1);
  const clampedAngle = clamp(trackX / safeRadius, -1.28, 1.28);
  const rotateYDeg = (clampedAngle * 180) / Math.PI;

  return {
    trackX: Number(trackX.toFixed(2)),
    x: slice.screenX,
    z: slice.worldZ,
    rotateYDeg: Number(rotateYDeg.toFixed(2)),
    skewXDeg: Number((-rawV * 4.2).toFixed(2)),
    scaleX: slice.bezelScaleX,
    scaleY: Number((slice.bezelScaleY * slice.warpHeightFactor).toFixed(4)),
    uniformScale: slice.perspScale,
    opacity: slice.opacity,
    blurPx: 0,
    squeezeIntensity: slice.squeezeIntensity,
    velocityFactor: Number(rawV.toFixed(4)),
    isInsideScreen: slice.isInsideScreen,
    zIndex: Math.max(1, Math.round(40 - Math.abs(clampedAngle) * 22)),
  };
}

/**
 * Computes live glow/tension intensity [0..1] on the phone's left and right bezel slots
 * based on how closely any card in the carousel is crossing each bezel.
 */
export function computeBezelSlotIntensity(
  cardPositions: number[],
  phoneWidth: number,
  bezelZone = 74
): BezelSlotGlow {
  const halfPhone = Math.max(40, phoneWidth / 2);
  const safeZone = Math.max(16, bezelZone);
  let left = 0;
  let right = 0;

  for (const x of cardPositions) {
    const lProx = clamp(1 - Math.abs(x + halfPhone) / safeZone, 0, 1);
    const rProx = clamp(1 - Math.abs(x - halfPhone) / safeZone, 0, 1);
    left = Math.max(left, lProx * lProx);
    right = Math.max(right, rProx * rProx);
  }

  return {
    left: Number(left.toFixed(3)),
    right: Number(right.toFixed(3)),
  };
}
