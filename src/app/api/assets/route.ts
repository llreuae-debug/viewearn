import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";
import { AssetType } from "@prisma/client";

const assetSchema = z.object({
  campaignId: z.string().min(1),
  title: z.string().min(2).max(140),
  assetType: z.nativeEnum(AssetType),
  fileUrl: z.string().min(1),
  fileSize: z.string().default("2.5 MB"),
  dimensions: z.string().default("1080x1920"),
  duration: z.string().optional(),
  captionText: z.string().optional(),
  hashtags: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const admin = await requireAdmin();
    const body = await req.json();
    const parsed = assetSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid asset payload." }, { status: 400 });
    }

    const asset = await prisma.promotionalAsset.create({
      data: parsed.data,
    });

    await recordAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "UPLOAD_PROMOTIONAL_ASSET",
      entityType: "PromotionalAsset",
      entityId: asset.id,
      details: { campaignId: asset.campaignId, title: asset.title },
    });

    return NextResponse.json({ asset }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    return NextResponse.json({ error: "Failed to create asset." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const admin = await requireAdmin();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Asset id required." }, { status: 400 });

    await prisma.promotionalAsset.delete({ where: { id } });

    await recordAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "DELETE_PROMOTIONAL_ASSET",
      entityType: "PromotionalAsset",
      entityId: id,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    return NextResponse.json({ error: "Failed to delete asset." }, { status: 500 });
  }
}
