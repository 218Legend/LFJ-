import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeBezelSlotIntensity,
  computeCurvedCardTransform,
  computeNearestSnapTarget,
  computeRibbonSliceGeometry,
  stepDampedCarousel,
  stepSpringCarousel,
  wrapTrackPosition,
  type CurvedCarouselConfig,
} from './phonePassThrough';

const DESKTOP_CONFIG: CurvedCarouselConfig = {
  phoneWidth: 258,
  bezelZone: 72,
  arcRadius: 810,
  centerPeakZ: 24,
  perspective: 1200,
  ribbonHalfSpan: 450,
};

test('wrapTrackPosition loops continuously across negative and positive offsets', () => {
  const track = 1600;
  assert.equal(wrapTrackPosition(0, track), 0);
  assert.equal(wrapTrackPosition(800, track), -800);
  assert.equal(wrapTrackPosition(1600, track), 0);
  assert.equal(wrapTrackPosition(-801, track), 799);
  assert.equal(wrapTrackPosition(2000, track), 400);
});

test('stepDampedCarousel interpolates smoothly toward target and settles cleanly', () => {
  let current = 0;
  const target = 280;
  let lastDist = Math.abs(target - current);

  for (let i = 0; i < 50; i++) {
    const res = stepDampedCarousel(current, target, 1 / 60, 6.8);
    const nextDist = Math.abs(target - res.current);
    assert.ok(nextDist < lastDist, 'Expected monotonic convergence toward target');
    assert.ok(res.velocity > 0, 'Expected positive velocity while moving forward');
    current = res.current;
    lastDist = nextDist;
  }

  assert.ok(Math.abs(target - current) < 6, `Expected near convergence after ~0.83s, got dist ${lastDist}`);

  const settled = stepDampedCarousel(279.99, 280, 1 / 60, 6.8);
  assert.equal(settled.current, 280);
  assert.equal(settled.velocity, 0);
});

test('computeNearestSnapTarget snaps to closest card detent', () => {
  assert.equal(computeNearestSnapTarget(110, 244), 0);
  assert.equal(computeNearestSnapTarget(155, 244), 244);
  assert.equal(computeNearestSnapTarget(-155, 244), -244);
});

test('at rest, center slice sits at convex apex with zero warp and flanking slices curve backward symmetrically', () => {
  const center = computeRibbonSliceGeometry(0, DESKTOP_CONFIG, 0);
  const rightNear = computeRibbonSliceGeometry(244, DESKTOP_CONFIG, 0);
  const leftNear = computeRibbonSliceGeometry(-244, DESKTOP_CONFIG, 0);
  const rightFar = computeRibbonSliceGeometry(488, DESKTOP_CONFIG, 0);

  assert.equal(center.isInsideScreen, true);
  assert.equal(center.screenX, 0);
  assert.equal(center.worldZ, DESKTOP_CONFIG.centerPeakZ);
  assert.equal(center.warpHeightFactor, 1);
  assert.equal(center.bezelScaleX, 1);
  assert.equal(center.bezelScaleY, 1);
  assert.equal(center.opacity, 1);

  // Convex depth arc: center is strictly closest to viewer, flanks recede monotonically
  assert.ok(center.worldZ > rightNear.worldZ);
  assert.ok(rightNear.worldZ > rightFar.worldZ);
  assert.equal(rightNear.worldZ, leftNear.worldZ);
  assert.equal(rightNear.screenX, -leftNear.screenX);
  assert.equal(rightNear.warpHeightFactor, 1);
});

test('positive velocity produces video-matched continuous concave hourglass waist (center pinches, flanks flare)', () => {
  const center = computeRibbonSliceGeometry(0, DESKTOP_CONFIG, 1350);
  const midFlank = computeRibbonSliceGeometry(280, DESKTOP_CONFIG, 1350);
  const outerFlank = computeRibbonSliceGeometry(560, DESKTOP_CONFIG, 1350);

  assert.ok(
    center.warpHeightFactor < 0.72,
    `Expected deep concave waist pinch at center, got ${center.warpHeightFactor}`
  );
  assert.ok(
    midFlank.warpHeightFactor > center.warpHeightFactor,
    'Expected waist to widen smoothly moving outward from center'
  );
  assert.ok(
    outerFlank.warpHeightFactor > 1.05,
    `Expected outer edges to flare outward during hourglass impulse, got ${outerFlank.warpHeightFactor}`
  );
});

test('negative velocity produces video-matched continuous convex almond bulge (center swells, flanks taper to tips)', () => {
  const center = computeRibbonSliceGeometry(0, DESKTOP_CONFIG, -1350);
  const midFlank = computeRibbonSliceGeometry(280, DESKTOP_CONFIG, -1350);
  const outerFlank = computeRibbonSliceGeometry(560, DESKTOP_CONFIG, -1350);

  assert.ok(
    center.warpHeightFactor > 1.04,
    `Expected subtle center swell during reverse almond impulse, got ${center.warpHeightFactor}`
  );
  assert.ok(
    midFlank.warpHeightFactor < center.warpHeightFactor,
    'Expected height to taper continuously outward from center'
  );
  assert.ok(
    outerFlank.warpHeightFactor < 0.42,
    `Expected dramatic almond tip taper at outer flanks, got ${outerFlank.warpHeightFactor}`
  );
});

test('slices crossing left or right smartphone bezel compress horizontally with volume-preserving vertical compensation', () => {
  const rim = DESKTOP_CONFIG.phoneWidth / 2 + 8;
  const leftBezel = computeRibbonSliceGeometry(-rim, DESKTOP_CONFIG, 0);
  const rightBezel = computeRibbonSliceGeometry(rim, DESKTOP_CONFIG, 0);

  for (const bezel of [leftBezel, rightBezel]) {
    assert.ok(bezel.bezelScaleX <= 0.6, `Expected horizontal bezel compression, got ${bezel.bezelScaleX}`);
    assert.ok(bezel.bezelScaleY >= 1.08, `Expected volume-preserving vertical stretch, got ${bezel.bezelScaleY}`);
    assert.equal(bezel.squeezeIntensity, 1);
  }

  // Centered card outer edge (at ±95px inside a 258px phone with localized 36px bezelZone) stays straight
  const straightEdge = computeRibbonSliceGeometry(95, { ...DESKTOP_CONFIG, bezelZone: 36 }, 0);
  assert.equal(straightEdge.squeezeIntensity, 0);
  assert.equal(straightEdge.bezelScaleY, 1);
});

test('card transform stays razor-sharp (zero blur smear) and reports symmetrical convex yaw', () => {
  const left = computeCurvedCardTransform(-244, DESKTOP_CONFIG, 0);
  const right = computeCurvedCardTransform(244, DESKTOP_CONFIG, 0);
  assert.equal(left.blurPx, 0);
  assert.equal(right.blurPx, 0);
  assert.equal(right.rotateYDeg, -left.rotateYDeg);
  assert.ok(right.rotateYDeg > 14);
});

test('bezel slot intensity peaks when a card crosses that specific bezel', () => {
  const glow = computeBezelSlotIntensity([-129, 20, 420], 258, 72);
  assert.equal(glow.left, 1);
  assert.equal(glow.right, 0);
});

test('stepSpringCarousel starts softly, never overshoots and settles exactly on the target', () => {
  let x = 0;
  let v = 0;
  const seen: number[] = [];
  for (let i = 0; i < 180; i++) {
    ({ current: x, velocity: v } = stepSpringCarousel(x, 266, v, 1 / 60));
    seen.push(x);
  }
  assert.ok(seen[0] < seen[1] - seen[0], 'first step is smaller than the second');
  assert.ok(seen.every((value, i) => value <= 266 && (i === 0 || value >= seen[i - 1])));
  assert.equal(x, 266);
  assert.equal(v, 0);
});
