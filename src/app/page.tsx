import { prisma } from "@/lib/prisma";
import { HomeClient, HomeCampaign } from "@/components/HomeClient";
import { CampaignStatus } from "@prisma/client";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let campaigns: HomeCampaign[] = [];
  let settings: {
    defaultPromoterRewardPerMillion: number;
    defaultCampaignChargePerMillion: number;
    defaultPlatformMarginPerMillion: number;
    announcementBanner: string;
  } | null = null;

  try {
    const [dbCampaigns, dbSettings] = await Promise.all([
      prisma.campaign.findMany({
        where: { status: CampaignStatus.ACTIVE },
        orderBy: { createdAt: "desc" },
        take: 4,
      }),
      prisma.platformSetting.findUnique({ where: { id: "default" } }),
    ]);
    campaigns = dbCampaigns;
    settings = dbSettings;
  } catch {
    settings = {
      defaultPromoterRewardPerMillion: 5000,
      defaultCampaignChargePerMillion: 7500,
      defaultPlatformMarginPerMillion: 2500,
      announcementBanner: "",
    };
    campaigns = [];
  }

  return (
    <HomeClient
      campaigns={campaigns}
      promoterRate={settings?.defaultPromoterRewardPerMillion ?? 5000}
      chargeRate={settings?.defaultCampaignChargePerMillion ?? 7500}
      marginRate={settings?.defaultPlatformMarginPerMillion ?? 2500}
      announcementBanner={settings?.announcementBanner ?? ""}
    />
  );
}
