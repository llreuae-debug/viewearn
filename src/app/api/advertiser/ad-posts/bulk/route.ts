import { NextResponse } from "next/server";
import { z } from "zod";
import {
  STANDARD_CHARGE_PER_MILLION_PKR,
  STANDARD_REWARD_PER_MILLION_PKR,
  calculateAdPostPricePkr,
  formatYearSeqId,
  generateRandomSeq,
  makeTrackingTag,
} from "@/lib/marketplace";

const adPostInputSchema = z.object({
  title: z.string().min(3).max(160),
  caption: z.string().max(1000).optional(),
  hashtags: z.string().max(300).optional(),
  platforms: z.array(z.string()).min(1).max(5),
  targetViews: z.number().int().min(100_000).max(50_000_000),
  publishDeadline: z.string().max(30).optional(),
  notes: z.string().max(500).optional(),
});

const bulkAdSchema = z.object({
  advertiserId: z.string().max(40).optional(),
  registeredEmail: z.string().email().optional(),
  posts: z.array(adPostInputSchema).min(1).max(20),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = bulkAdSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check your Ad Post titles, platforms, and target views (min 100,000)." },
        { status: 400 }
      );
    }

    const year = new Date().getFullYear();
    const invoiceRef = formatYearSeqId("INV", year, generateRandomSeq(5));
    const advertiserId = parsed.data.advertiserId?.trim().toUpperCase() || "ADV-100245";

    let grandTotalPkr = 0;
    const created = parsed.data.posts.map((p) => {
      const displayId = formatYearSeqId("AP", year, generateRandomSeq(6));
      const prepaidPkr = calculateAdPostPricePkr(p.targetViews, STANDARD_CHARGE_PER_MILLION_PKR);
      grandTotalPkr += prepaidPkr;
      return {
        displayId,
        advertiserId,
        trackingTag: makeTrackingTag(displayId),
        title: p.title.trim(),
        platforms: p.platforms,
        targetViews: p.targetViews,
        rateChargePerMillion: STANDARD_CHARGE_PER_MILLION_PKR,
        rateRewardPerMillion: STANDARD_REWARD_PER_MILLION_PKR,
        prepaidPkr,
        status: "AWAITING_PAYMENT",
      };
    });

    return NextResponse.json(
      {
        invoiceRef,
        advertiserId,
        grandTotalPkr,
        created,
        message: `${created.length} prepaid Ad Post${created.length === 1 ? "" : "s"} prepared. Invoice ${invoiceRef} totaling Rs. ${grandTotalPkr.toLocaleString("en-PK")}.`,
        mode: process.env.DATABASE_URL ? "live" : "preview",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Bulk ad post error:", err);
    return NextResponse.json({ error: "Could not create Ad Posts." }, { status: 500 });
  }
}
