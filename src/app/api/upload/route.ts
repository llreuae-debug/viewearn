import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import crypto from "crypto";

const ALLOWED_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".svg", ".mp4", ".webm", ".mov"]);
const MAX_SIZE_BYTES = 25 * 1024 * 1024; // 25MB

export async function POST(req: Request) {
  try {
    const user = await requireAuth();
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json({ error: "File exceeds 25 MB limit." }, { status: 400 });
    }

    const ext = path.extname(file.name).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return NextResponse.json(
        { error: "Unsupported file format. Allowed: PNG, JPG, WEBP, SVG, MP4, WEBM, MOV." },
        { status: 400 }
      );
    }

    // Only admins can upload video files
    if ([".mp4", ".webm", ".mov"].includes(ext) && user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Only administrators can upload promotional videos. Promoters may upload screenshots (PNG/JPG/WEBP)." },
        { status: 403 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });

    const safeName = `user-${user.promoterId.toLowerCase()}-${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`;
    await writeFile(path.join(uploadDir, safeName), buffer);

    const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
    return NextResponse.json({
      url: `/uploads/${safeName}`,
      fileSize: file.size < 1024 * 1024 ? `${Math.round(file.size / 1024)} KB` : `${sizeMb} MB`,
    });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Please log in to upload files." }, { status: 401 });
    }
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Upload failed." }, { status: 500 });
  }
}
