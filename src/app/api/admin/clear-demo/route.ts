import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";

export async function POST() {
  try {
    const admin = await requireAdmin();

    const [deletedSubmissions, deletedCampaigns] = await prisma.$transaction([
      prisma.submission.deleteMany({ where: { isDemo: true } }),
      prisma.campaign.deleteMany({ where: { isDemo: true } }),
    ]);

    await recordAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "CLEAR_DEMO_DATA",
      entityType: "System",
      details: {
        deletedCampaigns: deletedCampaigns.count,
        deletedSubmissions: deletedSubmissions.count,
      },
    });

    return NextResponse.json({
      ok: true,
      deletedCampaigns: deletedCampaigns.count,
      deletedSubmissions: deletedSubmissions.count,
    });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    return NextResponse.json({ error: "Failed to clear demo data." }, { status: 500 });
  }
}
