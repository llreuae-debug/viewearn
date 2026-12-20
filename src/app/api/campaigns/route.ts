import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, requireAdmin } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";
import { CampaignStatus, SocialPlatform } from "@prisma/client";

const createCampaignSchema = z.object({
  title: z.string().min(3).max(160),
  brandName: z.string().min(2).max(100),
  category: z.string().min(2).max(60).default("General"),
  description: z.string().min(10).max(2000),
  instructions: z.string().min(5).max(3000),
  requiredHashtags: z.array(z.string()).default([]),
  allowedPlatforms: z.array(z.nativeEnum(SocialPlatform)).min(1),
  thumbnailUrl: z.string().min(1).default("/assets/demo/payfast-thumb.svg"),
  videoUrl: z.string().min(1).default("/assets/demo/payfast-reel-9x16.mp4"),
  videoDuration: z.string().default("0:30"),
  budgetPkr: z.number().positive(),
  targetViews: z.number().int().positive(),
  campaignChargePerMillion: z.number().positive().default(7500),
  promoterRewardPerMillion: z.number().positive().default(5000),
  platformMarginPerMillion: z.number().nonnegative().default(2500),
  maxPayableViewsPerPost: z.number().int().positive().default(2000000),
  approvalRequirements: z.string().min(5).max(1000).default("Public post with organic engagement."),
  startDate: z.string(),
  endDate: z.string(),
  status: z.nativeEnum(CampaignStatus).default(CampaignStatus.ACTIVE),
});

export async function GET(req: Request) {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ campaigns: [] });
  }
  try {
    const { searchParams } = new URL(req.url);
    const includeAll = searchParams.get("all") === "true";
    const user = await getCurrentUser();
    const isAdmin = user?.role === "ADMIN";

    const campaigns = await prisma.campaign.findMany({
      where: includeAll && isAdmin ? {} : { status: CampaignStatus.ACTIVE },
      include: {
        assets: { orderBy: { createdAt: "desc" } },
        _count: { select: { submissions: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    const enriched = campaigns.map((c) => {
      const remainingBudgetPkr = Math.max(0, c.budgetPkr - c.spentPkr);
      const budgetUtilizationPct =
        c.budgetPkr > 0 ? Math.min(100, Math.round((c.spentPkr / c.budgetPkr) * 1000) / 10) : 0;
      return {
        ...c,
        remainingBudgetPkr,
        budgetUtilizationPct,
      };
    });

    return NextResponse.json({ campaigns: enriched });
  } catch (err) {
    console.error("GET campaigns error:", err);
    return NextResponse.json({ campaigns: [] });
  }
}

export async function POST(req: Request) {
  try {
    const admin = await requireAdmin();
    const body = await req.json();
    const parsed = createCampaignSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid campaign fields" },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const slugBase = d.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 48);
    const slug = `${slugBase}-${Date.now().toString(36)}`;

    const campaign = await prisma.campaign.create({
      data: {
        slug,
        title: d.title.trim(),
        brandName: d.brandName.trim(),
        category: d.category.trim(),
        description: d.description.trim(),
        instructions: d.instructions.trim(),
        requiredHashtags: d.requiredHashtags,
        allowedPlatforms: d.allowedPlatforms,
        thumbnailUrl: d.thumbnailUrl,
        videoUrl: d.videoUrl,
        videoDuration: d.videoDuration,
        budgetPkr: d.budgetPkr,
        targetViews: d.targetViews,
        campaignChargePerMillion: d.campaignChargePerMillion,
        promoterRewardPerMillion: d.promoterRewardPerMillion,
        platformMarginPerMillion: d.platformMarginPerMillion,
        maxPayableViewsPerPost: d.maxPayableViewsPerPost,
        approvalRequirements: d.approvalRequirements,
        startDate: new Date(d.startDate),
        endDate: new Date(d.endDate),
        status: d.status,
        isDemo: false,
      },
      include: { assets: true },
    });

    await recordAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "CREATE_CAMPAIGN",
      entityType: "Campaign",
      entityId: campaign.id,
      details: { title: campaign.title, budgetPkr: campaign.budgetPkr },
    });

    return NextResponse.json({ campaign }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    console.error("POST campaign error:", err);
    return NextResponse.json({ error: "Failed to create campaign." }, { status: 500 });
  }
}
