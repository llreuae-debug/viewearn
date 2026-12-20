import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const settings = await prisma.platformSetting.findUnique({ where: { id: "default" } });
  return NextResponse.json({
    settings: settings ?? {
      platformName: "ViewEarn",
      tagline: "Promote. Get Views. Earn Money.",
      defaultCampaignChargePerMillion: 7500,
      defaultPromoterRewardPerMillion: 5000,
      defaultPlatformMarginPerMillion: 2500,
      minWithdrawalPkr: 500,
      referralBonusPkr: 250,
      registrationFeePkr: 0,
      announcementBanner: "",
      supportEmail: "info@viewearn.store",
      supportWhatsapp: "+923138654411",
      rewardTiers: [],
    },
  });
}
