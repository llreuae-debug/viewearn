import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { DEMO_AD_POSTS } from "@/lib/marketplace";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const raw = (searchParams.get("id") || "").trim().toUpperCase();

  if (!process.env.DATABASE_URL) {
    const matches = raw
      ? DEMO_AD_POSTS.filter(
          (a) =>
            a.displayId.toUpperCase().includes(raw) ||
            a.advertiserId.toUpperCase().includes(raw) ||
            a.title.toUpperCase().includes(raw) ||
            a.brandName.toUpperCase().includes(raw)
        )
      : DEMO_AD_POSTS;
    return NextResponse.json({ adPosts: matches, mode: "demo" });
  }

  try {
    const rows = await prisma.adPost.findMany({
      where: raw
        ? {
            status: "LIVE",
            OR: [
              { displayId: { contains: raw, mode: "insensitive" } },
              { advertiserDisplayId: { contains: raw, mode: "insensitive" } },
              { title: { contains: raw, mode: "insensitive" } },
            ],
          }
        : { status: "LIVE" },
      orderBy: { createdAt: "desc" },
      take: 30,
    });

    if (rows.length === 0 && !raw) {
      return NextResponse.json({ adPosts: DEMO_AD_POSTS, mode: "demo" });
    }

    const adPosts = rows.map((r) => ({
      displayId: r.displayId,
      advertiserId: r.advertiserDisplayId,
      brandName: `Verified Advertiser (${r.advertiserDisplayId})`,
      title: r.title,
      titleUr: r.titleUr || r.title,
      trackingTag: r.trackingTag,
      platforms: r.platforms,
      targetViews: r.targetViews,
      deliveredLiveViews: 0,
      verifiedViews: 0,
      rateChargePerMillion: r.rateChargePerMillion,
      rateRewardPerMillion: r.rateRewardPerMillion,
      prepaidPkr: r.prepaidPkr,
      usedPkr: r.chargedPkr,
      publisherPostsCount: 0,
      deadline: r.publishDeadline ? r.publishDeadline.toISOString().slice(0, 10) : "Open",
      status: r.status,
      isDemo: false,
    }));

    return NextResponse.json({ adPosts, mode: "live" });
  } catch (err) {
    console.error("Ad lookup error:", err);
    return NextResponse.json({ adPosts: DEMO_AD_POSTS, mode: "demo" });
  }
}
