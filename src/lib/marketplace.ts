// Core marketplace helpers for ViewEarn:
// - Unique human-friendly display IDs (ADV, PUB, AP, PP, TXN, INV, PAY)
// - 30-day earning window calculations & unlock/payout dates
// - Platform auto-detection, URL normalization & handle extraction
// - Prepaid Ad Post pricing & transparent reward math

import { getNextPayoutInfo } from "@/lib/payout-schedule";

export const STANDARD_CHARGE_PER_MILLION_PKR = 7500;
export const STANDARD_REWARD_PER_MILLION_PKR = 5000;
export const STANDARD_MARGIN_PER_MILLION_PKR = 2500;
export const DEFAULT_EARNING_WINDOW_DAYS = 30;

export type MarketplacePlatform =
  | "TIKTOK"
  | "INSTAGRAM"
  | "FACEBOOK"
  | "YOUTUBE_SHORTS"
  | "YOUTUBE";

export function formatDisplayId(
  prefix: "ADV" | "PUB" | "CMP" | "DEP" | "TXN",
  seq: number
): string {
  const pad = prefix === "TXN" ? 8 : 6;
  return `${prefix}-${String(seq).padStart(pad, "0")}`;
}

export function formatYearSeqId(
  prefix: "AP" | "PP" | "INV" | "RCT",
  year: number,
  seq: number
): string {
  const pad = prefix === "INV" || prefix === "RCT" ? 5 : 6;
  return `${prefix}-${year}-${String(seq).padStart(pad, "0")}`;
}

export function makeTrackingTag(apDisplayId: string): string {
  return `#${apDisplayId.replace(/[^A-Za-z0-9]/g, "").toUpperCase()}`;
}

export function generateRandomSeq(digits = 6): number {
  const min = Math.pow(10, digits - 1);
  const max = Math.pow(10, digits) - 1;
  return Math.floor(min + Math.random() * (max - min));
}

export function calculateAdPostPricePkr(
  targetViews: number,
  rateChargePerMillion = STANDARD_CHARGE_PER_MILLION_PKR
): number {
  if (!Number.isFinite(targetViews) || targetViews <= 0) return 0;
  return Math.round((targetViews / 1_000_000) * rateChargePerMillion);
}

export function calculatePublisherRewardPkr(
  verifiedViews: number,
  rateRewardPerMillion = STANDARD_REWARD_PER_MILLION_PKR
): number {
  if (!Number.isFinite(verifiedViews) || verifiedViews <= 0) return 0;
  return Math.round((verifiedViews / 1_000_000) * rateRewardPerMillion);
}

export interface WindowProgress {
  windowStart: string;
  windowEnd: string;
  dayNumber: number;
  totalDays: number;
  progressPct: number;
  daysRemaining: number;
  isComplete: boolean;
  unlockDateLabel: string;
  nextPayoutDateLabel: string;
}

export function computeWindowProgress(
  windowStartIso: string,
  windowDays = DEFAULT_EARNING_WINDOW_DAYS,
  now: Date = new Date()
): WindowProgress {
  const start = new Date(windowStartIso);
  const end = new Date(start.getTime() + windowDays * 24 * 60 * 60 * 1000);
  const elapsedMs = Math.max(0, now.getTime() - start.getTime());
  const elapsedDays = Math.floor(elapsedMs / (24 * 60 * 60 * 1000));
  const dayNumber = Math.min(windowDays, Math.max(1, elapsedDays + 1));
  const isComplete = now.getTime() >= end.getTime();
  const daysRemaining = isComplete
    ? 0
    : Math.max(1, Math.ceil((end.getTime() - now.getTime()) / (24 * 60 * 60 * 1000)));
  const progressPct = Math.min(100, Math.round((elapsedMs / (windowDays * 24 * 60 * 60 * 1000)) * 100));

  const unlockDateLabel = end.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const nextPayoutDateLabel = getNextPayoutInfo(isComplete ? now : end).label;

  return {
    windowStart: start.toISOString(),
    windowEnd: end.toISOString(),
    dayNumber,
    totalDays: windowDays,
    progressPct: isComplete ? 100 : progressPct,
    daysRemaining,
    isComplete,
    unlockDateLabel,
    nextPayoutDateLabel,
  };
}

export function detectPlatformFromUrl(rawUrl: string): {
  valid: boolean;
  platform: MarketplacePlatform | null;
  normalizedUrl: string;
  username: string;
  isProfileOnly: boolean;
  error?: string;
} {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return {
      valid: false,
      platform: null,
      normalizedUrl: "",
      username: "",
      isProfileOnly: false,
      error: "Please enter a post link.",
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
  } catch {
    return {
      valid: false,
      platform: null,
      normalizedUrl: "",
      username: "",
      isProfileOnly: false,
      error: "Invalid link format. Paste a full URL starting with https://",
    };
  }

  const host = parsed.hostname.replace(/^www\./i, "").toLowerCase();
  const pathname = parsed.pathname.replace(/\/+$/, "");
  const normalizedUrl = `https://${host}${pathname}`;

  if (host.includes("tiktok.com")) {
    const match = pathname.match(/^\/@([^/]+)\/video\/\d+/i);
    if (!match) {
      const isProfile = /^\/@[^/]+$/i.test(pathname);
      return {
        valid: false,
        platform: "TIKTOK",
        normalizedUrl,
        username: isProfile ? `@${pathname.slice(2)}` : "",
        isProfileOnly: isProfile,
        error: isProfile
          ? "That looks like a profile link. Paste the specific video link."
          : "Unsupported TikTok link. Use a /video/... link.",
      };
    }
    return { valid: true, platform: "TIKTOK", normalizedUrl, username: `@${match[1]}`, isProfileOnly: false };
  }

  if (host.includes("instagram.com")) {
    const ok = /^\/(reel|reels|p|tv)\/[^/]+/i.test(pathname);
    if (!ok) {
      return {
        valid: false,
        platform: "INSTAGRAM",
        normalizedUrl,
        username: "",
        isProfileOnly: pathname.split("/").filter(Boolean).length <= 1,
        error: "Use an Instagram Reel or Post link (/reel/... or /p/...).",
      };
    }
    return { valid: true, platform: "INSTAGRAM", normalizedUrl, username: "", isProfileOnly: false };
  }

  if (host.includes("facebook.com") || host === "fb.watch") {
    const ok = host === "fb.watch" || /\/(reel|reels|videos|watch|posts|share)/i.test(pathname) || parsed.searchParams.has("v");
    if (!ok) {
      return {
        valid: false,
        platform: "FACEBOOK",
        normalizedUrl,
        username: "",
        isProfileOnly: true,
        error: "Use a Facebook Reel, Video, or Post link rather than a profile page.",
      };
    }
    return { valid: true, platform: "FACEBOOK", normalizedUrl, username: "", isProfileOnly: false };
  }

  if (host.includes("youtube.com") || host === "youtu.be") {
    if (pathname.startsWith("/shorts/")) {
      return { valid: true, platform: "YOUTUBE_SHORTS", normalizedUrl, username: "", isProfileOnly: false };
    }
    if (host === "youtu.be" && pathname.length > 1) {
      return { valid: true, platform: "YOUTUBE", normalizedUrl, username: "", isProfileOnly: false };
    }
    if (pathname === "/watch" && parsed.searchParams.has("v")) {
      return {
        valid: true,
        platform: "YOUTUBE",
        normalizedUrl: `https://youtube.com/watch?v=${parsed.searchParams.get("v")}`,
        username: "",
        isProfileOnly: false,
      };
    }
    return {
      valid: false,
      platform: "YOUTUBE",
      normalizedUrl,
      username: "",
      isProfileOnly: true,
      error: "Use a YouTube video or Shorts link (/shorts/... or /watch?v=...).",
    };
  }

  return {
    valid: false,
    platform: null,
    normalizedUrl,
    username: "",
    isProfileOnly: false,
    error: "Unsupported platform. Allowed: TikTok, Instagram, Facebook, YouTube Shorts, YouTube.",
  };
}

export interface AdPostItem {
  displayId: string;
  advertiserId: string;
  brandName: string;
  title: string;
  titleUr: string;
  trackingTag: string;
  platforms: MarketplacePlatform[];
  targetViews: number;
  deliveredLiveViews: number;
  verifiedViews: number;
  rateChargePerMillion: number;
  rateRewardPerMillion: number;
  prepaidPkr: number;
  usedPkr: number;
  publisherPostsCount: number;
  deadline: string;
  status: "LIVE" | "PENDING_APPROVAL" | "TARGET_REACHED" | "COMPLETED";
}

export interface PublisherPostItem {
  displayId: string;
  adPostId: string;
  advertiserId: string;
  platform: MarketplacePlatform;
  postUrl: string;
  username: string;
  addedDate: string;
  windowStart: string;
  status: "IN_WINDOW" | "UNDER_REVIEW" | "UNLOCKED" | "PAID";
  liveViews: number;
  dailyDelta: number;
  verifiedViews: number;
  excludedViews: number;
  excludedReason?: string;
  rateRewardPerMillion: number;
  lastUpdatedLabel: string;
  sourceLabel: "Official API" | "Public page" | "Manual proof";
}
