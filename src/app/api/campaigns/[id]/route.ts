import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";
import { CampaignStatus, SocialPlatform } from "@prisma/client";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const campaign = await prisma.campaign.findUnique({
    where: { id },
    include: { assets: true, _count: { select: { submissions: true } } },
  });
  if (!campaign) {
    return NextResponse.json({ error: "Campaign not found." }, { status: 404 });
  }
  return NextResponse.json({ campaign });
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    const { id } = await context.params;
    const body = await req.json();

    const updated = await prisma.campaign.update({
      where: { id },
      data: {
        ...(body.title !== undefined ? { title: String(body.title).trim() } : {}),
        ...(body.brandName !== undefined ? { brandName: String(body.brandName).trim() } : {}),
        ...(body.description !== undefined ? { description: String(body.description) } : {}),
        ...(body.instructions !== undefined ? { instructions: String(body.instructions) } : {}),
        ...(body.budgetPkr !== undefined ? { budgetPkr: Number(body.budgetPkr) } : {}),
        ...(body.targetViews !== undefined ? { targetViews: Number(body.targetViews) } : {}),
        ...(body.campaignChargePerMillion !== undefined
          ? { campaignChargePerMillion: Number(body.campaignChargePerMillion) }
          : {}),
        ...(body.promoterRewardPerMillion !== undefined
          ? { promoterRewardPerMillion: Number(body.promoterRewardPerMillion) }
          : {}),
        ...(body.platformMarginPerMillion !== undefined
          ? { platformMarginPerMillion: Number(body.platformMarginPerMillion) }
          : {}),
        ...(body.maxPayableViewsPerPost !== undefined
          ? { maxPayableViewsPerPost: Number(body.maxPayableViewsPerPost) }
          : {}),
        ...(body.status !== undefined ? { status: body.status as CampaignStatus } : {}),
        ...(body.allowedPlatforms !== undefined
          ? { allowedPlatforms: body.allowedPlatforms as SocialPlatform[] }
          : {}),
        ...(body.requiredHashtags !== undefined ? { requiredHashtags: body.requiredHashtags } : {}),
        ...(body.videoUrl !== undefined ? { videoUrl: String(body.videoUrl) } : {}),
        ...(body.thumbnailUrl !== undefined ? { thumbnailUrl: String(body.thumbnailUrl) } : {}),
      },
    });

    await recordAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "UPDATE_CAMPAIGN",
      entityType: "Campaign",
      entityId: updated.id,
      details: body,
    });

    return NextResponse.json({ campaign: updated });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    return NextResponse.json({ error: "Failed to update campaign." }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    const { id } = await context.params;
    await prisma.campaign.delete({ where: { id } });

    await recordAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "DELETE_CAMPAIGN",
      entityType: "Campaign",
      entityId: id,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    return NextResponse.json({ error: "Failed to delete campaign." }, { status: 500 });
  }
}
