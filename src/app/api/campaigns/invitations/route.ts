import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAuth, requireAdmin } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";

const inviteSchema = z.object({
  userId: z.string().min(2),
  campaignId: z.string().min(2),
  message: z.string().max(600).optional(),
  customRatePkr: z.number().min(0).max(500000).optional(),
});

const respondSchema = z.object({
  invitationId: z.string().min(2),
  status: z.enum(["ACCEPTED", "DECLINED"]),
});

export async function GET(req: Request) {
  try {
    const user = await requireAuth();
    if (!process.env.DATABASE_URL) {
      return NextResponse.json({ invitations: [] });
    }

    const { searchParams } = new URL(req.url);
    const scopeAll = searchParams.get("scope") === "all" && user.role === "ADMIN";

    const invitations = await prisma.campaignInvitation.findMany({
      where: scopeAll ? undefined : { userId: user.id },
      include: {
        campaign: {
          select: {
            id: true,
            title: true,
            brandName: true,
            category: true,
            promoterRewardPerMillion: true,
            endDate: true,
          },
        },
        user: {
          select: { id: true, fullName: true, email: true, promoterId: true, creatorLevel: true },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 100,
    });

    return NextResponse.json({ invitations });
  } catch {
    return NextResponse.json({ invitations: [] });
  }
}

export async function POST(req: Request) {
  try {
    const admin = await requireAdmin();
    const body = await req.json();
    const parsed = inviteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Select a valid creator and campaign." }, { status: 400 });
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json({ error: "Database not configured." }, { status: 503 });
    }

    const invitation = await prisma.campaignInvitation.upsert({
      where: { userId_campaignId: { userId: parsed.data.userId, campaignId: parsed.data.campaignId } },
      update: {
        status: "PENDING",
        message: parsed.data.message || null,
        customRatePkr: parsed.data.customRatePkr ?? null,
        invitedById: admin.id,
      },
      create: {
        userId: parsed.data.userId,
        campaignId: parsed.data.campaignId,
        invitedById: admin.id,
        message: parsed.data.message || null,
        customRatePkr: parsed.data.customRatePkr ?? null,
      },
    });

    await recordAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "CAMPAIGN_INVITE_SENT",
      entityType: "CampaignInvitation",
      entityId: invitation.id,
      details: { userId: parsed.data.userId, campaignId: parsed.data.campaignId },
    });

    return NextResponse.json({ invitation, message: "Creator invitation sent." }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    console.error("Invite error:", err);
    return NextResponse.json({ error: "Could not send invitation." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const user = await requireAuth();
    const body = await req.json();
    const parsed = respondSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid invitation response." }, { status: 400 });
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json({ error: "Database not configured." }, { status: 503 });
    }

    const existing = await prisma.campaignInvitation.findUnique({
      where: { id: parsed.data.invitationId },
    });
    if (!existing || existing.userId !== user.id) {
      return NextResponse.json({ error: "Invitation not found." }, { status: 404 });
    }

    const updated = await prisma.campaignInvitation.update({
      where: { id: existing.id },
      data: { status: parsed.data.status },
    });

    return NextResponse.json({ invitation: updated });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Please log in first." }, { status: 401 });
    }
    return NextResponse.json({ error: "Could not respond to invitation." }, { status: 500 });
  }
}
