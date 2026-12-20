import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeActivePhase,
  computeCardTransform,
  computeClosingFooterProgress,
  computeFilePeekProgress,
  computeGridMetrics,
  computeGridSlotPosition,
  computeSplitTextState,
} from './scrollChoreography';

const W = 1440;
const H = 900;

test('split typography appears immediately, settles quickly, drifts across, and fades before grid lock', () => {
  const start = computeSplitTextState(0.0, W, H);
  const settled = computeSplitTextState(0.07, W, H);
  const crossed = computeSplitTextState(0.44, W, H);
  const gridPhase = computeSplitTextState(0.62, W, H);

  assert.ok(start.opacity >= 0.7, 'Split typography should be immediately visible on entry');
  assert.ok(start.leftX < settled.leftX, 'Left phrase should glide rightward on entry');
  assert.ok(start.rightX > settled.rightX, 'Right phrase should glide leftward on entry');
  assert.ok(settled.leftX <= -W * 0.21, 'Left phrase should clear the center caption cleanly');
  assert.ok(settled.rightX >= W * 0.21, 'Right phrase should clear the center caption cleanly');
  assert.ok(crossed.leftX > settled.leftX, 'Left phrase should continue drifting right during sweep');
  assert.ok(crossed.rightX < settled.rightX, 'Right phrase should continue drifting left during sweep');
  assert.equal(gridPhase.opacity, 0, 'Background split text must fade out before 3x2 grid lock');
});

test('all 6 cards produce finite transforms across the entire 0..1 scroll range', () => {
  for (let step = 0; step <= 20; step++) {
    const p = step / 20;
    for (let i = 0; i < 6; i++) {
      const c = computeCardTransform(i, p, W, H);
      for (const value of [c.x, c.y, c.z, c.rotateX, c.rotateY, c.rotateZ, c.scale, c.opacity]) {
        assert.ok(Number.isFinite(value), `Non-finite value at p=${p}, card=${i}`);
      }
      assert.ok(c.opacity >= 0 && c.opacity <= 1);
      assert.ok(c.scale > 0);
    }
  }
});

test('upper curved ribbon lifts all 6 cards into the top half at p=0.50', () => {
  for (let i = 0; i < 6; i++) {
    const c = computeCardTransform(i, 0.50, W, H);
    assert.ok(c.y < 0, `Card ${i} should be elevated in upper ribbon at p=0.50, got y=${c.y}`);
    assert.ok(c.opacity > 0.9, `Card ${i} should be visible in upper ribbon`);
  }
});

test('row 1 settles before row 2 rises during staggered grid landing', () => {
  const row1Card = computeCardTransform(0, 0.64, W, H);
  const row2Card = computeCardTransform(5, 0.64, W, H);

  assert.equal(row1Card.rotateX, 0, 'Row 1 card 0 should already be flat at p=0.64');
  assert.equal(row1Card.scale, 1, 'Row 1 card 0 should be full scale at p=0.64');
  assert.ok(row2Card.y > row1Card.y + 180, 'Row 2 card 5 should still be rising from below at p=0.64');
});

test('all 6 cards lock flat and non-overlapping in a 3x2 grid at p=0.75', () => {
  const metrics = computeGridMetrics(W, H);
  const states = Array.from({ length: 6 }, (_, i) => computeCardTransform(i, 0.75, W, H));

  states.forEach((c, i) => {
    const expected = computeGridSlotPosition(i, metrics);
    assert.ok(Math.abs(c.x - expected.x) < 0.01, `Card ${i} X mismatch`);
    assert.ok(Math.abs(c.y - expected.y) < 0.01, `Card ${i} Y mismatch`);
    assert.equal(c.rotateX, 0);
    assert.equal(c.rotateY, 0);
    assert.equal(c.rotateZ, 0);
    assert.equal(c.scale, 1);
    assert.equal(c.opacity, 1);
  });

  // Ensure Row 1 and Row 2 do not overlap vertically
  assert.ok(states[3].y - states[0].y >= metrics.cardHeight + metrics.gapY - 0.1);
});

test('closing footer rises briskly after grid lock and phases map accurately', () => {
  assert.equal(computeClosingFooterProgress(0.78), 0);
  assert.equal(computeClosingFooterProgress(0.95), 1);
  assert.equal(computeActivePhase(0.06).id, 'split-drift');
  assert.equal(computeActivePhase(0.28).id, 'arc-sweep');
  assert.equal(computeActivePhase(0.49).id, 'ribbon-lift');
  assert.equal(computeActivePhase(0.86).id, 'grid-lock');
});

test('folder white file pages stay tucked during sweep and pop out rapidly right after 6-card lock', () => {
  for (let i = 0; i < 6; i++) {
    assert.equal(computeFilePeekProgress(i, 0.0), 0);
    assert.equal(computeFilePeekProgress(i, 0.50), 0);
    assert.equal(computeFilePeekProgress(i, 0.75), 0);
  }

  // Brisk stagger right after p=0.75
  assert.ok(computeFilePeekProgress(0, 0.78) > computeFilePeekProgress(5, 0.78));

  // All 6 white pages fully visible by p=0.84
  for (let i = 0; i < 6; i++) {
    assert.equal(computeFilePeekProgress(i, 0.84), 1);
  }
});
