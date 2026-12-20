import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeFolderRevealState,
  generateMilestoneDotMatrix,
  validateBookingInquiry,
  validateNewsletterEmail,
} from './filmPortfolioLogic';

test('hero folder remains closed at top without hover and opens smoothly on scroll or hover', () => {
  const closed = computeFolderRevealState(false, false, 0);
  const midScroll = computeFolderRevealState(false, false, 0.21);
  const hovered = computeFolderRevealState(true, false, 0);

  assert.equal(closed.openAmount, 0);
  assert.equal(closed.cardTranslateY, 0);
  assert.ok(midScroll.openAmount > 0.4 && midScroll.openAmount < 0.7);
  assert.ok(midScroll.cardTranslateY < -50);
  assert.equal(hovered.openAmount, 1);
  assert.equal(hovered.cardTranslateY, -186);
});

test('milestone dot-matrix generators return full deterministic grids with active pixels', () => {
  for (const variant of ['wave', 'laurel', 'aperture'] as const) {
    const cells = generateMilestoneDotMatrix(variant, 17, 11);
    assert.equal(cells.length, 17 * 11);
    const activeCount = cells.filter((cell) => cell.intensity > 0).length;
    assert.ok(activeCount >= 30, `Expected >= 30 lit dots for ${variant}, got ${activeCount}`);
  }
});

test('newsletter email validation rejects empty or malformed addresses and accepts valid emails', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('not-an-email').valid, false);
  assert.equal(validateNewsletterEmail('producer@kalapictures.com').valid, true);
});

test('booking inquiry validation checks required name, email, and brief length', () => {
  assert.equal(
    validateBookingInquiry({
      name: '',
      email: 'a@b.com',
      projectType: 'Feature Film',
      brief: '35mm autumn shoot in Mumbai.',
    }).valid,
    false
  );
  assert.equal(
    validateBookingInquiry({
      name: 'Kala Pictures',
      email: 'casting@kalapictures.com',
      projectType: 'Commercial Campaign',
      brief: 'Short',
    }).valid,
    false
  );
  assert.equal(
    validateBookingInquiry({
      name: 'Kala Pictures',
      email: 'casting@kalapictures.com',
      projectType: 'Feature Film',
      brief: 'Three-week 35mm shoot in Mumbai and Goa starting October 2026.',
    }).valid,
    true
  );
});
