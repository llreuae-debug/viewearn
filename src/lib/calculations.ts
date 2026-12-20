import { SocialPlatform } from "@prisma/client";

export const STANDARD_CAMPAIGN_CHARGE_PER_MILLION = 7500;
export const STANDARD_PROMOTER_REWARD_PER_MILLION = 5000;
export const STANDARD_PLATFORM_MARGIN_PER_MILLION = 2500;

export function calculateRewardPkr(
  verifiedViews: number,
  promoterRewardPerMillion = STANDARD_PROMOTER_REWARD_PER_MILLION
): number {
  if (!Number.isFinite(verifiedViews) || verifiedViews <= 0) return 0;
  return Math.round((verifiedViews / 1_000_000) * promoterRewardPerMillion * 100) / 100;
}

export function calculateCampaignChargePkr(
  verifiedViews: number,
  campaignChargePerMillion = STANDARD_CAMPAIGN_CHARGE_PER_MILLION
): number {
  if (!Number.isFinite(verifiedViews) || verifiedViews <= 0) return 0;
  return Math.round((verifiedViews / 1_000_000) * campaignChargePerMillion * 100) / 100;
}

export function calculatePlatformMarginPkr(
  verifiedViews: number,
  platformMarginPerMillion = STANDARD_PLATFORM_MARGIN_PER_MILLION
): number {
  if (!Number.isFinite(verifiedViews) || verifiedViews <= 0) return 0;
  return Math.round((verifiedViews / 1_000_000) * platformMarginPerMillion * 100) / 100;
}

export function formatPkr(amount: number): string {
  const val = Number.isFinite(amount) ? amount : 0;
  return `Rs. ${val.toLocaleString("en-PK", {
    minimumFractionDigits: val % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatViews(views: number): string {
  if (!Number.isFinite(views)) return "0";
  if (views >= 1_000_000) {
    const m = views / 1_000_000;
    return `${m % 1 === 0 ? m.toFixed(0) : m.toFixed(2)}M`;
  }
  if (views >= 1_000) {
    const k = views / 1_000;
    return `${k % 1 === 0 ? k.toFixed(0) : k.toFixed(1)}K`;
  }
  return views.toLocaleString("en-PK");
}

export function normalizePostUrl(rawUrl: string): string {
  try {
    const u = new URL(rawUrl.trim());
    const host = u.hostname.replace(/^www\./, "").toLowerCase();
    const path = u.pathname.replace(/\/+$/, "").toLowerCase();
    const videoId = u.searchParams.get("v");
    if (host.includes("youtube.com") && videoId) {
      return `${host}${path}?v=${videoId.toLowerCase()}`;
    }
    return `${host}${path}`;
  } catch {
    return rawUrl.trim().toLowerCase().replace(/^https?:\/\/(www\.)?/, "").replace(/\/+$/, "");
  }
}

export function runFraudHeuristics(input: {
  postUrl: string;
  platform: SocialPlatform;
  initialViews: number;
  publishedAt: Date;
}): { fraudScore: number; fraudFlags: string[] } {
  const flags: string[] = [];
  let score = 5;

  const lower = input.postUrl.toLowerCase();
  const domainMatches: Record<SocialPlatform, string[]> = {
    TIKTOK: ["tiktok.com"],
    INSTAGRAM_REELS: ["instagram.com", "instagr.am"],
    FACEBOOK: ["facebook.com", "fb.watch", "fb.com"],
    YOUTUBE_SHORTS: ["youtube.com", "youtu.be"],
    YOUTUBE: ["youtube.com", "youtu.be"],
    OTHER: [],
  };

  const expected = domainMatches[input.platform];
  if (expected.length > 0 && !expected.some((d) => lower.includes(d))) {
    score += 35;
    flags.push(`Post URL domain does not match selected platform (${input.platform})`);
  }

  const hoursSincePublish = Math.max(
    0.1,
    (Date.now() - input.publishedAt.getTime()) / (1000 * 60 * 60)
  );
  const viewsPerHour = input.initialViews / hoursSincePublish;

  if (input.initialViews > 500_000 && hoursSincePublish < 2) {
    score += 40;
    flags.push("Unusually high view velocity (>500k views in under 2 hours) — manual analytics proof required");
  } else if (viewsPerHour > 250_000) {
    score += 25;
    flags.push("Rapid view spike detected — verify organic engagement ratio");
  }

  if (input.initialViews > 0 && input.initialViews % 100000 === 0 && input.initialViews >= 500000) {
    score += 10;
    flags.push("Exact round view count reported — verify exact count via screenshot/API");
  }

  if (input.publishedAt.getTime() > Date.now() + 1000 * 60 * 15) {
    score += 30;
    flags.push("Publication date is in the future");
  }

  return {
    fraudScore: Math.min(100, score),
    fraudFlags: flags,
  };
}
