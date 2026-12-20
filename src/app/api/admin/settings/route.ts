import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";

export async function GET() {
  try {
    await requireAdmin();
    const settings = await prisma.platformSetting.findUnique({ where: { id: "default" } });
    return NextResponse.json({ settings });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    return NextResponse.json({ error: "Failed to load settings." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const admin = await requireAdmin();
    const body = await req.json();

    const settings = await prisma.platformSetting.upsert({
      where: { id: "default" },
      update: {
        ...(body.platformName !== undefined ? { platformName: String(body.platformName) } : {}),
        ...(body.tagline !== undefined ? { tagline: String(body.tagline) } : {}),
        ...(body.defaultCampaignChargePerMillion !== undefined
          ? { defaultCampaignChargePerMillion: Number(body.defaultCampaignChargePerMillion) }
          : {}),
        ...(body.defaultPromoterRewardPerMillion !== undefined
          ? { defaultPromoterRewardPerMillion: Number(body.defaultPromoterRewardPerMillion) }
          : {}),
        ...(body.defaultPlatformMarginPerMillion !== undefined
          ? { defaultPlatformMarginPerMillion: Number(body.defaultPlatformMarginPerMillion) }
          : {}),
        ...(body.minWithdrawalPkr !== undefined ? { minWithdrawalPkr: Number(body.minWithdrawalPkr) } : {}),
        ...(body.referralBonusPkr !== undefined ? { referralBonusPkr: Number(body.referralBonusPkr) } : {}),
        ...(body.referralBonusPercent !== undefined
          ? { referralBonusPercent: Number(body.referralBonusPercent) }
          : {}),
        ...(body.registrationFeePkr !== undefined
          ? { registrationFeePkr: Number(body.registrationFeePkr) }
          : {}),
        ...(body.announcementBanner !== undefined
          ? { announcementBanner: String(body.announcementBanner) }
          : {}),
        ...(body.supportEmail !== undefined ? { supportEmail: String(body.supportEmail) } : {}),
        ...(body.supportWhatsapp !== undefined ? { supportWhatsapp: String(body.supportWhatsapp) } : {}),
        ...(body.rewardTiers !== undefined ? { rewardTiers: body.rewardTiers } : {}),
      },
      create: { id: "default" },
    });

    await recordAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "UPDATE_PLATFORM_SETTINGS",
      entityType: "PlatformSetting",
      entityId: "default",
      details: body,
    });

    return NextResponse.json({ settings });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    return NextResponse.json({ error: "Failed to save settings." }, { status: 500 });
  }
}
