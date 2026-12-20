import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";

const createSchema = z.object({
  title: z.string().min(3).max(160),
  category: z.string().min(2).max(60).default("Tutorial"),
  contentFormat: z.string().max(80).optional(),
  summary: z.string().min(10).max(400),
  body: z.string().min(10).max(6000),
  videoUrl: z.string().url().max(400).optional().or(z.literal("")),
  resourceUrl: z.string().url().max(400).optional().or(z.literal("")),
});

export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ materials: [] });
  }
  try {
    const materials = await prisma.trainingMaterial.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: "desc" },
      take: 50,
    });
    return NextResponse.json({ materials });
  } catch {
    return NextResponse.json({ materials: [] });
  }
}

export async function POST(req: Request) {
  try {
    const admin = await requireAdmin();
    const body = await req.json();
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Please provide a title, summary, and guide content." }, { status: 400 });
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json({ error: "Database not configured." }, { status: 503 });
    }

    const material = await prisma.trainingMaterial.create({
      data: {
        title: parsed.data.title.trim(),
        category: parsed.data.category.trim(),
        contentFormat: parsed.data.contentFormat?.trim() || null,
        summary: parsed.data.summary.trim(),
        body: parsed.data.body.trim(),
        videoUrl: parsed.data.videoUrl || null,
        resourceUrl: parsed.data.resourceUrl || null,
        createdById: admin.id,
      },
    });

    await recordAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "TRAINING_MATERIAL_PUBLISHED",
      entityType: "TrainingMaterial",
      entityId: material.id,
      details: { title: material.title, category: material.category },
    });

    return NextResponse.json({ material }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    return NextResponse.json({ error: "Could not publish training material." }, { status: 500 });
  }
}
