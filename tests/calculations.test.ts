import assert from "node:assert/strict";
import {
  calculateCampaignChargePkr,
  calculatePlatformMarginPkr,
  calculateRewardPkr,
  isSafeExternalUrl,
  normalizePostUrl,
} from "../src/lib/calculations";
import { getNextPayoutInfo } from "../src/lib/payout-schedule";

const expectedTable = [
  { views: 100_000, charge: 750, reward: 500, margin: 250 },
  { views: 250_000, charge: 1875, reward: 1250, margin: 625 },
  { views: 500_000, charge: 3750, reward: 2500, margin: 1250 },
  { views: 1_000_000, charge: 7500, reward: 5000, margin: 2500 },
  { views: 2_000_000, charge: 15000, reward: 10000, margin: 5000 },
  { views: 5_000_000, charge: 37500, reward: 25000, margin: 12500 },
  { views: 10_000_000, charge: 75000, reward: 50000, margin: 25000 },
];

for (const row of expectedTable) {
  assert.equal(calculateCampaignChargePkr(row.views), row.charge, `Charge mismatch for ${row.views}`);
  assert.equal(calculateRewardPkr(row.views), row.reward, `Reward mismatch for ${row.views}`);
  assert.equal(calculatePlatformMarginPkr(row.views), row.margin, `Margin mismatch for ${row.views}`);
}

// Custom configurable campaign rates
assert.equal(calculateRewardPkr(1_000_000, 5500), 5500);
assert.equal(calculateRewardPkr(0, 5000), 0);
assert.equal(calculateRewardPkr(-5000, 5000), 0);

// URL normalization & SSRF protection
assert.equal(
  normalizePostUrl("https://www.tiktok.com/@User/video/12345/?is_from_webapp=1"),
  "tiktok.com/@user/video/12345"
);
assert.equal(isSafeExternalUrl("https://www.tiktok.com/@user/video/123"), true);
assert.equal(isSafeExternalUrl("http://127.0.0.1:5432/admin"), false);
assert.equal(isSafeExternalUrl("http://169.254.169.254/latest/meta-data"), false);
assert.equal(isSafeExternalUrl("http://localhost:3000/api/admin"), false);

// Scheduled payout calendar (1st & 15th)
const midMonth = getNextPayoutInfo(new Date("2026-12-05T00:00:00Z"), 5, 1000);
assert.equal(midMonth.nextPayoutDate.getUTCDate(), 15);
const startNextMonth = getNextPayoutInfo(new Date("2026-12-20T00:00:00Z"), 5, 1000);
assert.equal(startNextMonth.nextPayoutDate.getUTCDate(), 1);
assert.equal(startNextMonth.minPayoutPkr, 1000);

console.log("ALL UNIT TESTS PASSED (7 reward tiers, custom rates, URL normalization, SSRF guard, 1st/15th payout schedule).");
