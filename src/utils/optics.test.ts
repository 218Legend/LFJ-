import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_FOCAL_PLANE,
  computeSignedFocalDistance,
  computeEffectiveBlurSigma,
  computeFocalPlaneShift,
  computeMaskGradientAxis,
} from './optics';

test('focal plane keeps bottom-left o and upper-right t/f near sharp focus', () => {
  const bottomLeftO = computeEffectiveBlurSigma(88, 206);
  const upperRightT = computeEffectiveBlurSigma(275, 108);

  assert.ok(
    bottomLeftO <= DEFAULT_FOCAL_PLANE.minSigma + 0.5,
    `Expected bottom-left o to be in focus, got sigma=${bottomLeftO}`
  );
  assert.ok(
    upperRightT <= DEFAULT_FOCAL_PLANE.minSigma + 0.5,
    `Expected upper-right t/f to be in focus, got sigma=${upperRightT}`
  );
});

test('upper-left p top edge and lower-right second o fall on opposite sides of focal axis', () => {
  const topP = computeSignedFocalDistance(74, 84);
  const bottomRightO = computeSignedFocalDistance(236, 224);

  assert.ok(topP < -40, `Expected negative distance for upper-left p, got ${topP}`);
  assert.ok(bottomRightO > 50, `Expected positive distance for lower-right o, got ${bottomRightO}`);
});

test('lower-right bokeh zone reaches deeper blur than upper-left p feathering', () => {
  const topPSigma = computeEffectiveBlurSigma(74, 84);
  const bottomRightOSigma = computeEffectiveBlurSigma(236, 224);

  assert.ok(topPSigma > 5.5, `Expected upper-left p blur > 5.5, got ${topPSigma}`);
  assert.ok(bottomRightOSigma > 12, `Expected lower-right o bokeh > 12, got ${bottomRightOSigma}`);
  assert.ok(
    bottomRightOSigma > topPSigma,
    `Expected lower-right o (${bottomRightOSigma}) to be softer than upper-left p (${topPSigma})`
  );
});

test('idle pointer and reduced-motion always return exact zero optical shift', () => {
  assert.deepEqual(computeFocalPlaneShift(null, null, false), {
    shiftX: 0,
    shiftY: 0,
    tiltDeg: 0,
  });
  assert.deepEqual(computeFocalPlaneShift(0.9, -0.8, true), {
    shiftX: 0,
    shiftY: 0,
    tiltDeg: 0,
  });
});

test('pointer shift clamps out-of-range coordinates and updates gradient axis symmetrically', () => {
  const clamped = computeFocalPlaneShift(5, -5, false);
  assert.equal(clamped.shiftX, 14);
  assert.equal(clamped.shiftY, -12);
  assert.equal(clamped.tiltDeg, 4.5);

  const axis = computeMaskGradientAxis({ shiftX: 0, shiftY: 0, tiltDeg: 0 });
  const midX = (axis.x1 + axis.x2) / 2;
  const midY = (axis.y1 + axis.y2) / 2;
  assert.ok(Math.abs(midX - DEFAULT_FOCAL_PLANE.anchorX) < 0.05);
  assert.ok(Math.abs(midY - DEFAULT_FOCAL_PLANE.anchorY) < 0.05);
});
