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
      announcementBanner:
        "DEMO DATA Preview: Sample campaigns are loaded. Connect a PostgreSQL DATABASE_URL in Vercel to enable live persistence.",
    };
    campaigns = [
      {
        id: "demo-1",
        title: "[DEMO] PayFast Pakistan — Zero-Fee Digital Wallet Launch",
        brandName: "PayFast Pakistan (Demo Brand)",
        category: "Fintech & Payments",
        description:
          "Promote PayFast Pakistan's zero-fee instant bank & wallet transfers across TikTok, Instagram Reels, and YouTube Shorts.",
        thumbnailUrl: "/assets/demo/payfast-thumb.svg",
        videoDuration: "0:30",
        budgetPkr: 150000,
        spentPkr: 22500,
        verifiedViewsTotal: 3000000,
        promoterRewardPerMillion: 5000,
        isDemo: true,
      },
      {
        id: "demo-2",
        title: "[DEMO] Khaadi Winter Pret — 48-Hour Flash Collection",
        brandName: "Khaadi Apparel (Demo Brand)",
        category: "Fashion & Retail",
        description:
          "Showcase the new Winter Pret collection across Instagram Reels, TikTok, and Facebook Pages.",
        thumbnailUrl: "/assets/demo/khaadi-thumb.svg",
        videoDuration: "0:25",
        budgetPkr: 90000,
        spentPkr: 9375,
        verifiedViewsTotal: 1250000,
        promoterRewardPerMillion: 5000,
        isDemo: true,
      },
      {
        id: "demo-3",
        title: "[DEMO] Foodpanda Pro — Free Delivery Across Pakistan",
        brandName: "Foodpanda Pakistan (Demo Brand)",
        category: "Food & Delivery",
        description:
          "Boosted promoter rate campaign! Earn Rs. 5,500 per 1 Million verified views promoting Foodpanda Pro.",
        thumbnailUrl: "/assets/demo/foodpanda-thumb.svg",
        videoDuration: "0:20",
        budgetPkr: 120000,
        spentPkr: 8000,
        verifiedViewsTotal: 1000000,
        promoterRewardPerMillion: 5500,
        isDemo: true,
      },
      {
        id: "demo-4",
        title: "[DEMO] Daraz Tech Clearance — Mega Electronics Sale",
        brandName: "Daraz Pakistan (Demo Brand)",
        category: "E-Commerce & Tech",
        description:
          "Share the official 16:9 YouTube & Facebook tech sale promo video with up to 50% off.",
        thumbnailUrl: "/assets/demo/daraz-thumb.svg",
        videoDuration: "0:45",
        budgetPkr: 75000,
        spentPkr: 3750,
        verifiedViewsTotal: 500000,
        promoterRewardPerMillion: 5000,
        isDemo: true,
      },
    ];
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
