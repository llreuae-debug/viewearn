import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ entries: [], month: new Date().toISOString().slice(0, 7) });
  }

  try {
    const now = new Date();
    const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));

    const grouped = await prisma.submission.groupBy({
      by: ["userId"],
      where: {
        status: "APPROVED",
        isDemo: false,
        updatedAt: { gte: monthStart },
        verifiedViews: { gt: 0 },
      },
      _sum: { verifiedViews: true, rewardEarnedPkr: true },
      _count: { id: true },
      orderBy: { _sum: { verifiedViews: "desc" } },
      take: 10,
    });

    if (grouped.length === 0) {
      return NextResponse.json({ entries: [], month: monthStart.toISOString().slice(0, 7) });
    }

    const users = await prisma.user.findMany({
      where: { id: { in: grouped.map((g) => g.userId) } },
      select: { id: true, promoterId: true, city: true, creatorLevel: true },
    });
    const userMap = new Map(users.map((u) => [u.id, u]));

    const entries = grouped.map((g, idx) => {
      const u = userMap.get(g.userId);
      return {
        rank: idx + 1,
        promoterId: u?.promoterId || "PUB-******",
        city: u?.city || "Pakistan",
        creatorLevel: u?.creatorLevel || "BEGINNER",
        verifiedViews: g._sum.verifiedViews || 0,
        approvedPosts: g._count.id,
      };
    });

    return NextResponse.json({ entries, month: monthStart.toISOString().slice(0, 7) });
  } catch {
    return NextResponse.json({ entries: [], month: new Date().toISOString().slice(0, 7) });
  }
}
