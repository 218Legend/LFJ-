import test from 'node:test';
import assert from 'node:assert/strict';
import {
  VSL_TOTAL_DURATION_SEC,
  computeVslProgressPercent,
  formatVslClock,
  resolveActiveChapterIndex,
  validateVslApplication,
} from './vslLogic';

const CHAPTERS = [
  { id: 'ch-1', startSec: 0, endSec: 64 },
  { id: 'ch-2', startSec: 64, endSec: 138 },
  { id: 'ch-3', startSec: 138, endSec: 202 },
  { id: 'ch-4', startSec: 202, endSec: 258 },
];

test('formatVslClock and progress percent clamp cleanly within duration bounds', () => {
  assert.equal(formatVslClock(-10), '00:00');
  assert.equal(formatVslClock(64), '01:04');
  assert.equal(formatVslClock(VSL_TOTAL_DURATION_SEC), '04:18');
  assert.equal(formatVslClock(999), '04:18');
  assert.equal(computeVslProgressPercent(0), 0);
  assert.equal(computeVslProgressPercent(129), 50);
  assert.equal(computeVslProgressPercent(300), 100);
});

test('resolveActiveChapterIndex selects exact chapter across boundaries', () => {
  assert.equal(resolveActiveChapterIndex(0, CHAPTERS), 0);
  assert.equal(resolveActiveChapterIndex(63.9, CHAPTERS), 0);
  assert.equal(resolveActiveChapterIndex(64, CHAPTERS), 1);
  assert.equal(resolveActiveChapterIndex(150, CHAPTERS), 2);
  assert.equal(resolveActiveChapterIndex(258, CHAPTERS), 3);
});

test('validateVslApplication rejects incomplete or malformed submissions and accepts valid applications', () => {
  const empty = validateVslApplication({
    fullName: '',
    email: '',
    brand: '',
    scope: 'Campaign Film + Stills',
    budget: '$30k – $60k',
    slot: 'Tue · 11:00 GMT',
    notes: '',
  });
  assert.equal(empty.valid, false);
  assert.equal(empty.field, 'fullName');

  const badEmail = validateVslApplication({
    fullName: 'Ananya Sen',
    email: 'ananya@invalid',
    brand: 'Maison Nori',
    scope: 'Campaign Film + Stills',
    budget: '$30k – $60k',
    slot: 'Tue · 11:00 GMT',
    notes: 'Autumn collection 35mm campaign film and 30 stills.',
  });
  assert.equal(badEmail.valid, false);
  assert.equal(badEmail.field, 'email');

  const shortNotes = validateVslApplication({
    fullName: 'Ananya Sen',
    email: 'ananya@maisonnori.com',
    brand: 'Maison Nori',
    scope: 'Campaign Film + Stills',
    budget: '$30k – $60k',
    slot: 'Tue · 11:00 GMT',
    notes: 'Short note',
  });
  assert.equal(shortNotes.valid, false);
  assert.equal(shortNotes.field, 'notes');

  const valid = validateVslApplication({
    fullName: 'Ananya Sen',
    email: 'ananya@maisonnori.com',
    brand: 'Maison Nori',
    scope: 'Campaign Film + Stills',
    budget: '$30k – $60k',
    slot: 'Tue · 11:00 GMT',
    notes: 'Autumn collection 35mm campaign film and 30 print plates launching in October.',
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.error, null);
});
