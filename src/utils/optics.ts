export interface FocalPlane {
  /** Anchor point on the focal line in local 400x290 SVG space */
  anchorX: number;
  anchorY: number;
  /** Angle of the focal line in degrees (negative = bottom-left to top-right) */
  angleDeg: number;
  /** Minimum optical softness right on the focal plane (Gaussian sigma) */
  minSigma: number;
  /** Maximum blur sigma in the upper-left out-of-focus zone (top of "p") */
  upperLeftMaxSigma: number;
  /** Maximum blur sigma in the lower-right deep bokeh zone (bottom of second "o") */
  lowerRightMaxSigma: number;
}

export interface OpticalShift {
  shiftX: number;
  shiftY: number;
  tiltDeg: number;
}

export interface GradientAxis {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/**
 * Exact reference tilt-shift focal plane calibrated to the 1000x562 reference hero
 * mapped into the local 400x290 wordmark coordinate space (origin at x=520, y=190).
 */
export const DEFAULT_FOCAL_PLANE: FocalPlane = {
  anchorX: 204,
  anchorY: 148,
  angleDeg: -24.5,
  minSigma: 2.5,
  upperLeftMaxSigma: 9.5,
  lowerRightMaxSigma: 15.8,
};

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Computes signed perpendicular distance from the tilted focal line.
 * Negative values lie toward upper-left (top of "p");
 * positive values lie toward lower-right (bottom of second "o" in "olio").
 */
export function computeSignedFocalDistance(
  x: number,
  y: number,
  plane: FocalPlane = DEFAULT_FOCAL_PLANE
): number {
  const rad = (plane.angleDeg * Math.PI) / 180;
  // Direction along focal line (bottom-left to top-right): (cos(rad), sin(rad))
  // Downward-right normal: (-sin(rad), cos(rad))
  const nx = -Math.sin(rad);
  const ny = Math.cos(rad);
  return (x - plane.anchorX) * nx + (y - plane.anchorY) * ny;
}

/**
 * Evaluates the effective optical blur radius (sigma in local SVG units) at point (x, y).
 */
export function computeEffectiveBlurSigma(
  x: number,
  y: number,
  plane: FocalPlane = DEFAULT_FOCAL_PLANE
): number {
  const d = computeSignedFocalDistance(x, y, plane);
  const deadZone = 20;
  if (Math.abs(d) <= deadZone) {
    return plane.minSigma;
  }

  if (d < 0) {
    // Upper-left defocus ramp (feathers top of "p")
    const t = clamp((-d - deadZone) / 96, 0, 1);
    const eased = t * t * (3 - 2 * t);
    return plane.minSigma + eased * (plane.upperLeftMaxSigma - plane.minSigma);
  }

  // Lower-right deep bokeh ramp (melts bottom of "l", "i", and second "o")
  const t = clamp((d - deadZone) / 84, 0, 1);
  const eased = t * t * (3 - 2 * t);
  return plane.minSigma + eased * (plane.lowerRightMaxSigma - plane.minSigma);
}

/**
 * Maps normalized pointer coordinates (-1..1, or null when idle) into a subtle,
 * physically bounded lens-tilt shift. Always returns exact zero when idle or reduced motion.
 */
export function computeFocalPlaneShift(
  pointerX: number | null,
  pointerY: number | null,
  reducedMotion = false
): OpticalShift {
  if (reducedMotion || pointerX === null || pointerY === null) {
    return { shiftX: 0, shiftY: 0, tiltDeg: 0 };
  }

  const nx = clamp(pointerX, -1, 1);
  const ny = clamp(pointerY, -1, 1);

  return {
    shiftX: Number((nx * 14).toFixed(2)),
    shiftY: Number((ny * 12).toFixed(2)),
    tiltDeg: Number((nx * 4.5).toFixed(2)),
  };
}

/**
 * Computes the SVG linearGradient axis endpoints perpendicular to the tilted focal plane
 * spanning [-span, +span] from the focal anchor so gradient stops map cleanly from
 * upper-left defocus (0%) -> focal core (~52%) -> lower-right deep bokeh (100%).
 */
export function computeMaskGradientAxis(
  shift: OpticalShift = { shiftX: 0, shiftY: 0, tiltDeg: 0 },
  plane: FocalPlane = DEFAULT_FOCAL_PLANE,
  span = 148
): GradientAxis {
  const rad = ((plane.angleDeg + shift.tiltDeg) * Math.PI) / 180;
  const nx = -Math.sin(rad);
  const ny = Math.cos(rad);
  const cx = plane.anchorX + shift.shiftX;
  const cy = plane.anchorY + shift.shiftY;

  return {
    x1: Number((cx - nx * span).toFixed(2)),
    y1: Number((cy - ny * span).toFixed(2)),
    x2: Number((cx + nx * span).toFixed(2)),
    y2: Number((cy + ny * span).toFixed(2)),
  };
}
