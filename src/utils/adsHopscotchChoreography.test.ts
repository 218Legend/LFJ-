import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ADS_CLIENT_CASES,
  HOPSCOTCH_BRIDGE_STEPS,
  OPENING_HOPSCOTCH_CELLS,
  computeBridgeTileTransform,
  computeSurrealObjectOpacity,
  resolveActiveExcelState,
  stepDampedScroll,
} from './adsHopscotchChoreography';

test('stepDampedScroll converges monotonically and snaps cleanly within threshold', () => {
  const s1 = stepDampedScroll(0, 600, 1 / 60);
  const s2 = stepDampedScroll(s1, 600, 1 / 60);
  assert.ok(s1 > 0 && s1 < 600);
  assert.ok(s2 > s1 && s2 < 600);
  assert.equal(stepDampedScroll(599.85, 600, 1 / 60), 600);
});

test('computeBridgeTileTransform builds bridge smoothly toward viewer as scroll approaches', () => {
  const vh = 900;
  const tileCenterY = 2000;

  const far = computeBridgeTileTransform(tileCenterY, 700, vh, false);
  assert.equal(far.buildProgress, 0);
  assert.ok(far.opacity < 0.12);
  assert.ok(far.translateZ < -180);
  assert.ok(far.rotateX > 18);

  const rising = computeBridgeTileTransform(tileCenterY, 1240, vh, false);
  assert.ok(rising.buildProgress > 0.3 && rising.buildProgress < 0.96);
  assert.ok(rising.opacity > far.opacity && rising.opacity < 1);
  assert.ok(rising.translateZ > far.translateZ);

  const locked = computeBridgeTileTransform(tileCenterY, 1580, vh, false);
  assert.equal(locked.buildProgress, 1);
  assert.equal(locked.opacity, 1);
  assert.equal(locked.rotateX, 0);
  assert.ok(locked.translateZ > 0);

  const reduced = computeBridgeTileTransform(tileCenterY, 700, vh, true);
  assert.equal(reduced.opacity, 1);
  assert.equal(reduced.translateZ, 0);
  assert.equal(reduced.rotateX, 0);
});

test('computeSurrealObjectOpacity fades monotonically from 0 to 1 without motion', () => {
  const vh = 900;
  const objY = 2400;

  assert.equal(computeSurrealObjectOpacity(objY, 1300, vh, false), 0);
  const mid = computeSurrealObjectOpacity(objY, 1680, vh, false);
  assert.ok(mid > 0.1 && mid < 0.9);
  assert.equal(computeSurrealObjectOpacity(objY, 1950, vh, false), 1);
  assert.equal(computeSurrealObjectOpacity(objY, 0, vh, true), 1);
});

test('opening hopscotch contains all 10 numbered squares in reference order', () => {
  const nums = OPENING_HOPSCOTCH_CELLS.map((c) => c.number).sort((a, b) => a - b);
  assert.deepEqual(nums, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
});

test('continuous hopscotch bridge alternates single -> twin -> single -> twin -> single with inline breakdown data', () => {
  const layouts = HOPSCOTCH_BRIDGE_STEPS.map((s) => s.layout);
  assert.deepEqual(layouts, ['single', 'twin', 'single', 'twin', 'single']);

  for (const item of ADS_CLIENT_CASES) {
    assert.ok(item.beforeAfter.includes('→'), 'inline breakdown includes before -> after delta');
    assert.ok(item.hookAngle.length > 12);
    assert.ok(item.summary.length <= 140, 'summary fits cleanly without awkward ellipsis clipping');
  }
});

test('resolveActiveExcelState tracks active bridge step and honors explicit override', () => {
  assert.equal(resolveActiveExcelState(-1, null).cellRef, 'F4');
  assert.equal(resolveActiveExcelState(0, null).cellRef, ADS_CLIENT_CASES[0].cellRef);
  assert.equal(
    resolveActiveExcelState(99, null).cellRef,
    'D72:I79'
  );
  assert.equal(
    resolveActiveExcelState(0, { cellRef: 'G33:J42', formula: '=OVERRIDE()' }).cellRef,
    'G33:J42'
  );
});
