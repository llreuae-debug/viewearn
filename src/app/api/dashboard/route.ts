import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { CampaignStatus, SubmissionStatus } from "@prisma/client";

export async function GET() {
  try {
    const user = await requireAuth();

    const [submissions, activeCampaignsCount, transactions, withdrawals, referralsCount] =
      await Promise.all([
        prisma.submission.findMany({
          where: { userId: user.id },
          include: {
            campaign: { select: { title: true, brandName: true, promoterRewardPerMillion: true } },
          },
          orderBy: { createdAt: "desc" },
        }),
        prisma.campaign.count({ where: { status: CampaignStatus.ACTIVE } }),
        prisma.transaction.findMany({
          where: { userId: user.id },
          orderBy: { createdAt: "desc" },
          take: 25,
        }),
        prisma.withdrawal.findMany({
          where: { userId: user.id },
          orderBy: { createdAt: "desc" },
          take: 10,
        }),
        prisma.referral.count({ where: { referrerId: user.id } }),
      ]);

    const approvedPosts = submissions.filter((s) => s.status === SubmissionStatus.APPROVED).length;
    const rejectedPosts = submissions.filter((s) => s.status === SubmissionStatus.REJECTED).length;
    const underReviewPosts = submissions.filter(
      (s) => s.status === SubmissionStatus.UNDER_REVIEW || s.status === SubmissionStatus.FLAGGED
    ).length;
    const totalVerifiedViews = submissions.reduce((sum, s) => sum + s.verifiedViews, 0);

    // Build platform performance series
    const platformMap = new Map<string, { platform: string; views: number; earnings: number; posts: number }>();
    for (const s of submissions) {
      const key = s.platform.replace(/_/g, " ");
      const cur = platformMap.get(key) || { platform: key, views: 0, earnings: 0, posts: 0 };
      cur.views += s.verifiedViews;
      cur.earnings += s.rewardEarnedPkr;
      cur.posts += 1;
      platformMap.set(key, cur);
    }

    // Build earnings timeline from transactions (last 10 credit events or daily buckets)
    const chartMap = new Map<string, { date: string; earnings: number; withdrawals: number }>();
    for (const t of [...transactions].reverse()) {
      const d = new Date(t.createdAt).toLocaleDateString("en-PK", { month: "short", day: "numeric" });
      const cur = chartMap.get(d) || { date: d, earnings: 0, withdrawals: 0 };
      if (t.amountPkr > 0) cur.earnings += t.amountPkr;
      else cur.withdrawals += Math.abs(t.amountPkr);
      chartMap.set(d, cur);
    }

    return NextResponse.json({
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        promoterId: user.promoterId,
        referralCode: user.referralCode,
        role: user.role,
        emailVerified: user.emailVerified,
        socialVerified: user.socialVerified,
      },
      stats: {
        totalEarningsPkr: user.wallet?.totalEarningsPkr ?? 0,
        availableBalancePkr: user.wallet?.withdrawableBalancePkr ?? 0,
        pendingEarningsPkr: user.wallet?.pendingEarningsPkr ?? 0,
        approvedEarningsPkr: user.wallet?.approvedEarningsPkr ?? 0,
        totalWithdrawalsPkr: user.wallet?.totalWithdrawalsPkr ?? 0,
        totalSubmissions: submissions.length,
        approvedPosts,
        rejectedPosts,
        underReviewPosts,
        totalVerifiedViews,
        activeCampaignsCount,
        referralsCount,
      },
      earningsChart: Array.from(chartMap.values()),
      platformChart: Array.from(platformMap.values()),
      recentSubmissions: submissions.slice(0, 6),
      recentTransactions: transactions.slice(0, 6),
      recentWithdrawals: withdrawals.slice(0, 5),
    });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error("Dashboard error:", err);
    return NextResponse.json({ error: "Failed to load dashboard." }, { status: 500 });
  }
}
