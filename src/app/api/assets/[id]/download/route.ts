import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const asset = await prisma.promotionalAsset.update({
      where: { id },
      data: { downloadCount: { increment: 1 } },
    });
    return NextResponse.json({ fileUrl: asset.fileUrl, downloadCount: asset.downloadCount });
  } catch {
    return NextResponse.json({ error: "Asset not found." }, { status: 404 });
  }
}
