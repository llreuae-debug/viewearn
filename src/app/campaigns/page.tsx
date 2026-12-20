import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  CampaignMarketplaceClient,
  type MarketplaceCampaign,
} from "@/components/CampaignMarketplaceClient";
import { CampaignStatus } from "@prisma/client";
import { Play, Award } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function CampaignsPage() {
  let campaigns: MarketplaceCampaign[] = [];

  try {
    const rows = await prisma.campaign.findMany({
      where: { status: CampaignStatus.ACTIVE },
      include: { _count: { select: { submissions: true, assets: true } } },
      orderBy: { createdAt: "desc" },
    });
    campaigns = rows.map((c) => ({
      id: c.id,
      title: c.title,
      brandName: c.brandName,
      category: c.category,
      description: c.description,
      thumbnailUrl: c.thumbnailUrl,
      budgetPkr: c.budgetPkr,
      spentPkr: c.spentPkr,
      targetViews: c.targetViews,
      promoterRewardPerMillion: c.promoterRewardPerMillion,
      earningModel: c.earningModel,
      fixedFeePerVideoPkr: c.fixedFeePerVideoPkr,
      maxPayableViewsPerPost: c.maxPayableViewsPerPost,
      approvalRequirements: c.approvalRequirements,
      minCreatorLevel: c.minCreatorLevel,
      endDate: c.endDate.toISOString(),
      assetsCount: c._count.assets,
    }));
  } catch {
    campaigns = [];
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9FF]">
      <Navbar dark />

      <section className="ve-hero text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Creator Campaign Marketplace
            </h1>
            <p className="mt-2 text-slate-200 max-w-2xl text-sm sm:text-base">
              Browse live promotional campaigns by category, check transparent PKR earning models, apply directly, and access approved creative packs.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/levels"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-bold"
            >
              <Award className="w-4 h-4 text-amber-300" />
              Invitations &amp; Levels
            </Link>
            <Link
              href="/promotion-center"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold"
            >
              <Play className="w-4 h-4" />
              Promotion Center
            </Link>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <CampaignMarketplaceClient campaigns={campaigns} />
      </main>

      <Footer />
    </div>
  );
}
