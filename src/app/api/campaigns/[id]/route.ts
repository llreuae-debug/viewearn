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

    const existing = await prisma.campaign.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Campaign not found." }, { status: 404 });
    }

    const reason = String(body.reason || body.holdReason || body.stoppedReason || "Updated by admin");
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
        ...(body.holdReason !== undefined ? { holdReason: String(body.holdReason) } : {}),
        ...(body.stoppedReason !== undefined ? { stoppedReason: String(body.stoppedReason) } : {}),
        ...(body.allowedPlatforms !== undefined
          ? { allowedPlatforms: body.allowedPlatforms as SocialPlatform[] }
          : {}),
        ...(body.requiredHashtags !== undefined ? { requiredHashtags: body.requiredHashtags } : {}),
        ...(body.videoUrl !== undefined ? { videoUrl: String(body.videoUrl) } : {}),
        ...(body.thumbnailUrl !== undefined ? { thumbnailUrl: String(body.thumbnailUrl) } : {}),
      },
    });

    if (body.status && body.status !== existing.status) {
      await prisma.campaignStatusHistory.create({
        data: {
          campaignId: id,
          fromStatus: existing.status,
          toStatus: String(body.status),
          actorEmail: admin.email,
          reason,
        },
      });
    }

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
    const subCount = await prisma.submission.count({ where: { campaignId: id } });
    if (subCount > 0) {
      // Soft-delete only once a campaign has submissions or transactions
      await prisma.campaign.update({
        where: { id },
        data: { status: CampaignStatus.ARCHIVED, stoppedReason: "Archived (soft-removed) by admin." },
      });
      await prisma.campaignStatusHistory.create({
        data: {
          campaignId: id,
          fromStatus: "ACTIVE",
          toStatus: CampaignStatus.ARCHIVED,
          actorEmail: admin.email,
          reason: "Soft-removed because campaign has linked submissions/ledger history.",
        },
      });
      return NextResponse.json({ ok: true, archived: true });
    }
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
