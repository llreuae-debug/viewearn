import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAuth, requireAdmin } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";

const applySchema = z.object({
  campaignId: z.string().min(2),
  pitch: z.string().max(1000).optional(),
  sampleUrl: z.string().url().max(400).optional().or(z.literal("")),
});

const reviewSchema = z.object({
  applicationId: z.string().min(2),
  status: z.enum(["APPROVED", "REJECTED"]),
  adminNote: z.string().max(500).optional(),
});

export async function GET(req: Request) {
  try {
    const user = await requireAuth();
    if (!process.env.DATABASE_URL) {
      return NextResponse.json({ applications: [] });
    }

    const { searchParams } = new URL(req.url);
    const scopeAll = searchParams.get("scope") === "all" && user.role === "ADMIN";

    const applications = await prisma.campaignApplication.findMany({
      where: scopeAll ? undefined : { userId: user.id },
      include: {
        campaign: {
          select: { id: true, title: true, brandName: true, category: true, promoterRewardPerMillion: true },
        },
        user: {
          select: { id: true, fullName: true, email: true, promoterId: true, creatorLevel: true },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 100,
    });

    return NextResponse.json({ applications });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ applications: [] }, { status: 200 });
    }
    return NextResponse.json({ applications: [] });
  }
}

export async function POST(req: Request) {
  try {
    const user = await requireAuth();
    const body = await req.json();
    const parsed = applySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Please provide a valid campaign and optional sample URL." }, { status: 400 });
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json(
        {
          application: {
            id: `app-${Date.now()}`,
            campaignId: parsed.data.campaignId,
            status: "PENDING",
            pitch: parsed.data.pitch || null,
            sampleUrl: parsed.data.sampleUrl || null,
          },
          message: "Application received (database offline — configure DATABASE_URL to persist).",
        },
        { status: 201 }
      );
    }

    const application = await prisma.campaignApplication.upsert({
      where: { userId_campaignId: { userId: user.id, campaignId: parsed.data.campaignId } },
      update: {
        pitch: parsed.data.pitch || null,
        sampleUrl: parsed.data.sampleUrl || null,
        status: "PENDING",
      },
      create: {
        userId: user.id,
        campaignId: parsed.data.campaignId,
        pitch: parsed.data.pitch || null,
        sampleUrl: parsed.data.sampleUrl || null,
      },
    });

    await recordAuditLog({
      actorId: user.id,
      actorEmail: user.email,
      actorRole: user.role,
      action: "CAMPAIGN_APPLY",
      entityType: "CampaignApplication",
      entityId: application.id,
      details: { campaignId: parsed.data.campaignId },
    });

    return NextResponse.json({ application, message: "Application submitted for admin review." }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Please log in to apply for campaigns." }, { status: 401 });
    }
    console.error("Campaign apply error:", err);
    return NextResponse.json({ error: "Could not submit campaign application." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const admin = await requireAdmin();
    const body = await req.json();
    const parsed = reviewSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid application review payload." }, { status: 400 });
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json({ error: "Database not configured." }, { status: 503 });
    }

    const updated = await prisma.campaignApplication.update({
      where: { id: parsed.data.applicationId },
      data: {
        status: parsed.data.status,
        adminNote: parsed.data.adminNote || null,
      },
    });

    await recordAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: `CAMPAIGN_APPLICATION_${parsed.data.status}`,
      entityType: "CampaignApplication",
      entityId: updated.id,
      details: { adminNote: parsed.data.adminNote || "" },
    });

    return NextResponse.json({ application: updated });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    console.error("Application review error:", err);
    return NextResponse.json({ error: "Could not update application." }, { status: 500 });
  }
}
