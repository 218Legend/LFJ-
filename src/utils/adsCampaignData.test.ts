import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ADS_CAMPAIGNS,
  ADS_CHANNELS,
  ADS_SYSTEM_STAGES,
  computePortfolioRoasSummary,
  filterAdsCampaigns,
  validateAdsSprintBrief,
} from './adsCampaignData';

test('filterAdsCampaigns returns all campaigns for "all" and isolates matching channels', () => {
  assert.equal(filterAdsCampaigns(ADS_CAMPAIGNS, 'all').length, ADS_CAMPAIGNS.length);
  const social = filterAdsCampaigns(ADS_CAMPAIGNS, 'paid-social');
  assert.ok(social.length >= 2);
  assert.ok(social.every((c) => c.channel === 'paid-social'));

  const shortForm = filterAdsCampaigns(ADS_CAMPAIGNS, 'short-form');
  assert.ok(shortForm.length >= 2);
  assert.ok(shortForm.every((c) => c.channel === 'short-form'));
});

test('computePortfolioRoasSummary calculates accurate median ROAS and monthly spend sum', () => {
  const summary = computePortfolioRoasSummary(ADS_CAMPAIGNS);
  assert.equal(summary.campaignCount, 7);
  assert.equal(summary.medianRoas, '4.9×');
  assert.equal(summary.totalMonthlySpendK, 600);

  const empty = computePortfolioRoasSummary([]);
  assert.equal(empty.campaignCount, 0);
  assert.equal(empty.medianRoas, '0.0×');
});

test('validateAdsSprintBrief rejects invalid inputs and returns deterministic reference on success', () => {
  assert.equal(
    validateAdsSprintBrief({
      brand: 'A',
      email: 'team@sola.com',
      channel: 'Meta',
      monthlySpend: '$40K – $100K / mo',
      notes: 'Scaling cold Reels creative for Q3 launch.',
    }).valid,
    false
  );

  assert.equal(
    validateAdsSprintBrief({
      brand: 'Sola Apothecary',
      email: 'not-an-email',
      channel: 'Meta',
      monthlySpend: '$40K – $100K / mo',
      notes: 'Scaling cold Reels creative for Q3 launch.',
    }).valid,
    false
  );

  assert.equal(
    validateAdsSprintBrief({
      brand: 'Sola Apothecary',
      email: 'team@sola.com',
      channel: 'Meta',
      monthlySpend: '$40K – $100K / mo',
      notes: 'too short',
    }).valid,
    false
  );

  const ok = validateAdsSprintBrief({
    brand: 'Sola Apothecary',
    email: 'team@sola.com',
    channel: 'Meta Paid Social',
    monthlySpend: '$40K – $100K / mo',
    notes: 'Looking to refresh cold-traffic Meta Reels and static hooks ahead of Q3.',
  });
  assert.equal(ok.valid, true);
  assert.equal(ok.error, null);
  assert.match(ok.referenceId ?? '', /^ADS-26-\d{3}$/);
});

test('all featured campaigns include complete script beats, before/after lift rows, and 4 system stages exist', () => {
  const featured = ADS_CAMPAIGNS.filter((c) => c.featured);
  assert.equal(featured.length, 4);
  for (const item of featured) {
    assert.equal(item.scriptBeats.length, 3);
    assert.ok(item.beforeAfter.length >= 3);
  }
  assert.equal(ADS_SYSTEM_STAGES.length, 4);
  assert.equal(ADS_CHANNELS.length, 5);
});
