import assert from 'node:assert/strict';
import test from 'node:test';
import {
  WEBSITE_ACTS,
  WEBSITE_CATEGORIES,
  WEBSITE_PLATES,
  computeActVisibility,
  computeHeaderThemeMix,
  computeTrackScrollProgress,
  computeWebsiteCardTransform,
  stepDampedProgress,
} from './websitesChoreography';

test('WEBSITE_PLATES exposes 14 editorial website plates with bespoke hero imagery and 4 flagship builds', () => {
  assert.equal(WEBSITE_PLATES.length, 14);
  const categories = new Set(WEBSITE_PLATES.map((p) => p.category));
  for (const cat of WEBSITE_CATEGORIES) {
    if (cat.id === 'all') continue;
    assert.ok(categories.has(cat.id), `Missing category ${cat.id} in WEBSITE_PLATES`);
  }
  assert.equal(WEBSITE_ACTS.length, 4);

  const featured = WEBSITE_PLATES.filter((p) => p.featured);
  assert.equal(featured.length, 4);
  const heroKeys = new Set<string>();
  for (const plate of WEBSITE_PLATES) {
    assert.ok(plate.domain.includes('.'));
    assert.ok(plate.tagline.length > 10);
    assert.ok(plate.summary.length > 20);
    assert.ok(plate.deliverables.length >= 3);
    assert.ok(plate.metric.length > 5);
    assert.ok(plate.posterMark.length > 0);
    assert.ok(plate.heroImageKey.length > 0);
    heroKeys.add(plate.heroImageKey);
  }
  assert.equal(heroKeys.size, 14, 'All 14 plates should have distinct bespoke imagery');
});

test('stepDampedProgress smoothly interpolates toward target and settles cleanly', () => {
  let current = 0;
  for (let i = 0; i < 40; i++) {
    const step = stepDampedProgress(current, 0.5, 1 / 60, 8.5);
    assert.ok(step.value > current && step.value <= 0.5);
    current = step.value;
  }
  assert.ok(current > 0.45 && current <= 0.5);
  const snapped = stepDampedProgress(0.4999, 0.5, 1 / 60, 8.5);
  assert.equal(snapped.value, 0.5);
  assert.equal(snapped.settled, true);
});

test('computeTrackScrollProgress bounds animation to track span and clamps at 1.0 when scrolling into product sections below', () => {
  assert.equal(computeTrackScrollProgress(0, 0, 4200, 844), 0);
  const mid = computeTrackScrollProgress(1678, 0, 4200, 844);
  assert.ok(Math.abs(mid - 0.5) < 0.01, `Expected ~0.5, got ${mid}`);
  assert.equal(computeTrackScrollProgress(5800, 0, 4200, 844), 1);
  assert.equal(computeTrackScrollProgress(-40, 0, 4200, 844), 0);
});

test('computeHeaderThemeMix keeps obsidian header in Act 4 / Featured showcase and restores paper header in light archive', () => {
  assert.equal(computeHeaderThemeMix(0, false), 0);
  assert.equal(computeHeaderThemeMix(1, false), 1);
  assert.equal(computeHeaderThemeMix(1, true), 0);
});

test('computeWebsiteCardTransform produces finite values across all scroll checkpoints and viewports', () => {
  const checkpoints = [0, 0.05, 0.12, 0.19, 0.28, 0.34, 0.4, 0.49, 0.56, 0.71, 0.78, 0.89, 0.96, 1];
  const viewports = [
    [1440, 900],
    [390, 844],
  ] as const;

  for (const [vw, vh] of viewports) {
    for (const p of checkpoints) {
      for (let i = 0; i < WEBSITE_PLATES.length; i++) {
        const tf = computeWebsiteCardTransform(i, WEBSITE_PLATES.length, p, vw, vh);
        for (const [key, val] of Object.entries(tf)) {
          if (typeof val === 'number') {
            assert.ok(Number.isFinite(val), `Non-finite ${key} at p=${p}, card=${i}, vw=${vw}`);
          }
        }
        assert.ok(tf.scale > 0);
        assert.ok(tf.opacity >= 0 && tf.opacity <= 1);
      }
    }
  }
});

test('Act 1B foreground zoom scales cards much larger than Act 1A Bezier arch', () => {
  const centerIdx = 6;
  const pose1A = computeWebsiteCardTransform(centerIdx, WEBSITE_PLATES.length, 0.02, 1440, 900);
  const pose1B = computeWebsiteCardTransform(centerIdx, WEBSITE_PLATES.length, 0.195, 1440, 900);

  assert.ok(pose1A.scale < 0.6, `Expected compact Act 1A card, got scale=${pose1A.scale}`);
  assert.ok(pose1B.scale > 1.7, `Expected giant foreground zoom in Act 1B, got scale=${pose1B.scale}`);
});

test('Act 1C diagonal ribbon aligns cards along taut -9.5deg rising slant', () => {
  const leftCard = computeWebsiteCardTransform(3, WEBSITE_PLATES.length, 0.345, 1440, 900);
  const rightCard = computeWebsiteCardTransform(9, WEBSITE_PLATES.length, 0.345, 1440, 900);

  assert.ok(rightCard.x > leftCard.x);
  assert.ok(rightCard.y < leftCard.y, 'Diagonal ribbon should rise from left to right');
  assert.ok(Math.abs(leftCard.rotateZ - -9.5) < 0.5);
  assert.ok(Math.abs(rightCard.rotateZ - -9.5) < 0.5);
});

test('Act 1 -> Act 2 transition shoots hero lines horizontally in opposite directions with strong horizontal blur', () => {
  const atRest = computeActVisibility(0.04, 1440);
  assert.equal(atRest.activeActId, 'hero-ribbon');
  assert.equal(atRest.hero.opacity, 1);
  assert.equal(atRest.hero.topLineX, 0);
  assert.equal(atRest.hero.bottomLineX, 0);
  assert.equal(atRest.hero.motionBlurPx, 0);

  const midExit = computeActVisibility(0.395, 1440);
  assert.ok(midExit.hero.topLineX > 150, `Expected topLineX > 150, got ${midExit.hero.topLineX}`);
  assert.ok(midExit.hero.bottomLineX < -150, `Expected bottomLineX < -150, got ${midExit.hero.bottomLineX}`);
  assert.ok(midExit.hero.motionBlurPx > 12, `Expected motionBlurPx > 12, got ${midExit.hero.motionBlurPx}`);
  assert.ok(midExit.hero.scaleXStretch > 1.1);
});

test('Act 2 forms dual opposing 3D isometric decks and pulls selected category cards flat to center', () => {
  const vis = computeActVisibility(0.56, 1440);
  assert.equal(vis.activeActId, 'idea-decks');
  assert.ok(vis.decksOpacity > 0.9);
  assert.equal(vis.decksShippedCount, 14);

  const bottomLeftCard = computeWebsiteCardTransform(1, WEBSITE_PLATES.length, 0.56, 1440, 900);
  const topRightCard = computeWebsiteCardTransform(11, WEBSITE_PLATES.length, 0.56, 1440, 900);

  assert.ok(bottomLeftCard.x < 0 && bottomLeftCard.y > 0, 'First deck sits bottom-left');
  assert.ok(topRightCard.x > 0 && topRightCard.y < 0, 'Second deck sits top-right');
  assert.ok(bottomLeftCard.rotateY > 45 && topRightCard.rotateY > 45, 'Decks are 3D isometric slanted');

  const pulledA = computeWebsiteCardTransform(0, WEBSITE_PLATES.length, 0.56, 1440, 900, {
    isPulledOut: true,
    pulledSlotIndex: 0,
    pulledTotalCount: 2,
  });
  const pulledB = computeWebsiteCardTransform(5, WEBSITE_PLATES.length, 0.56, 1440, 900, {
    isPulledOut: true,
    pulledSlotIndex: 1,
    pulledTotalCount: 2,
  });

  assert.equal(pulledA.isPulledOut, true);
  assert.equal(pulledA.rotateX, 0);
  assert.equal(pulledA.rotateY, 0);
  assert.equal(pulledA.rotateZ, 0);
  assert.ok(pulledA.z > bottomLeftCard.z);
  assert.ok(pulledA.zIndex > bottomLeftCard.zIndex);
  assert.ok(pulledB.x > pulledA.x, 'Two pulled cards arrange side-by-side');
});

test('Act 3 renders a CONCAVE amphitheater ribbon (outer cards larger & closer than center cards)', () => {
  const vis = computeActVisibility(0.78, 1440);
  assert.equal(vis.activeActId, 'brief-ribbon');
  assert.ok(vis.briefOpacity > 0.9);

  const centerCard = computeWebsiteCardTransform(6, WEBSITE_PLATES.length, 0.78, 1440, 900);
  const outerLeftCard = computeWebsiteCardTransform(0, WEBSITE_PLATES.length, 0.78, 1440, 900);
  const outerRightCard = computeWebsiteCardTransform(13, WEBSITE_PLATES.length, 0.78, 1440, 900);

  assert.ok(
    outerLeftCard.scale > centerCard.scale + 0.45,
    `Outer left scale (${outerLeftCard.scale}) should be significantly larger than center (${centerCard.scale})`
  );
  assert.ok(
    outerRightCard.scale > centerCard.scale + 0.45,
    `Outer right scale (${outerRightCard.scale}) should be significantly larger than center (${centerCard.scale})`
  );
  assert.ok(outerLeftCard.z > centerCard.z);
  assert.ok(outerRightCard.z > centerCard.z);
  assert.ok(outerLeftCard.rotateY > 20 && outerRightCard.rotateY < -20);
});

test('Act 4 transitions to dark obsidian 3-ring concentric radial orbit finale', () => {
  const vis = computeActVisibility(0.96, 1440);
  assert.equal(vis.activeActId, 'radial-orbit');
  assert.ok(vis.orbitOpacity > 0.9);
  assert.ok(vis.orbitWordReveal > 0.6);
  assert.ok(vis.darkModeMix > 0.9);

  const outerCard = computeWebsiteCardTransform(0, WEBSITE_PLATES.length, 0.96, 1440, 900);
  const midCard = computeWebsiteCardTransform(2, WEBSITE_PLATES.length, 0.96, 1440, 900);
  const innerCard = computeWebsiteCardTransform(1, WEBSITE_PLATES.length, 0.96, 1440, 900);

  const outerRadius = Math.hypot(outerCard.x, outerCard.y);
  const midRadius = Math.hypot(midCard.x, midCard.y);
  const innerRadius = Math.hypot(innerCard.x, innerCard.y);
  assert.ok(outerRadius > midRadius && midRadius > innerRadius, `Expected 3 concentric rings: ${outerRadius} > ${midRadius} > ${innerRadius}`);
  assert.ok(outerCard.scale > midCard.scale && midCard.scale > innerCard.scale);
});
