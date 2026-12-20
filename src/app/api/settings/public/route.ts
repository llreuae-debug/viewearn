import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const DEFAULT_PUBLIC_SETTINGS = {
  platformName: "ViewEarn",
  tagline: "Turn social media views into income.",
  defaultCampaignChargePerMillion: 7500,
  defaultPromoterRewardPerMillion: 5000,
  defaultPlatformMarginPerMillion: 2500,
  minWithdrawalPkr: 1000,
  payoutDays: "1,15",
  referralBonusPkr: 250,
  registrationFeePkr: 1000,
  announcementBanner: "",
  supportEmail: "info@viewearn.store",
  supportWhatsapp: "+923138654411",
  rewardTiers: [],
};

export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ settings: DEFAULT_PUBLIC_SETTINGS });
  }

  try {
    const settings = await prisma.platformSetting.findUnique({ where: { id: "default" } });
    return NextResponse.json({ settings: settings ?? DEFAULT_PUBLIC_SETTINGS });
  } catch {
    return NextResponse.json({ settings: DEFAULT_PUBLIC_SETTINGS });
  }
}
