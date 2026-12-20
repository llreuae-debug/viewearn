import { NextResponse } from "next/server";
import { z } from "zod";
import {
  DEMO_AD_POSTS,
  detectPlatformFromUrl,
  formatYearSeqId,
  generateRandomSeq,
} from "@/lib/marketplace";

const rowSchema = z.object({
  postUrl: z.string().min(5).max(500),
  adPostId: z.string().min(3).max(40),
  advertiserId: z.string().min(3).max(40).optional(),
  username: z.string().max(100).optional(),
  publishedDate: z.string().max(30).optional(),
  initialViews: z.number().int().min(0).max(500_000_000).optional(),
  note: z.string().max(400).optional(),
});

const bulkSchema = z.object({
  rows: z.array(rowSchema).min(1).max(50),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = bulkSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please provide between 1 and 50 valid post rows." },
        { status: 400 }
      );
    }

    const year = new Date().getFullYear();
    const seenUrls = new Set<string>();
    const created: Array<{
      displayId: string;
      adPostId: string;
      advertiserId: string;
      platform: string;
      postUrl: string;
      username: string;
      status: string;
    }> = [];
    const errors: Array<{ index: number; postUrl: string; error: string }> = [];

    parsed.data.rows.forEach((row, idx) => {
      const check = detectPlatformFromUrl(row.postUrl);
      if (!check.valid || !check.platform) {
        errors.push({
          index: idx,
          postUrl: row.postUrl,
          error: check.error || "Invalid social post URL.",
        });
        return;
      }

      if (seenUrls.has(check.normalizedUrl)) {
        errors.push({
          index: idx,
          postUrl: row.postUrl,
          error: "Duplicate link in this submission batch.",
        });
        return;
      }
      seenUrls.add(check.normalizedUrl);

      const adMatch = DEMO_AD_POSTS.find(
        (a) => a.displayId.toUpperCase() === row.adPostId.toUpperCase()
      );
      const advId = row.advertiserId || adMatch?.advertiserId || "ADV-100245";
      const ppId = formatYearSeqId("PP", year, generateRandomSeq(6));

      created.push({
        displayId: ppId,
        adPostId: row.adPostId.toUpperCase(),
        advertiserId: advId.toUpperCase(),
        platform: check.platform,
        postUrl: check.normalizedUrl,
        username: row.username?.trim() || check.username || "",
        status: "UNDER_REVIEW",
      });
    });

    if (created.length === 0) {
      return NextResponse.json(
        {
          error: "No valid links could be submitted. Fix the highlighted rows and try again.",
          created,
          errors,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        message: `${created.length} post link${created.length === 1 ? "" : "s"} submitted for review (30-day window starts upon approval).`,
        created,
        errors,
        mode: process.env.DATABASE_URL ? "live" : "preview",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Bulk publisher post error:", err);
    return NextResponse.json({ error: "Could not process bulk submission." }, { status: 500 });
  }
}
