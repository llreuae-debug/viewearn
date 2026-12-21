import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { CampaignStatus, SubmissionStatus, UserRole, WithdrawalStatus } from "@prisma/client";

export async function GET() {
  try {
    await requireAdmin();

    if (!process.env.DATABASE_URL) {
      return NextResponse.json({
        kpis: {
          totalPromoters: 0,
          activeCampaigns: 0,
          totalCampaignChargesPkr: 0,
          totalPromoterRewardsPkr: 0,
          totalPlatformMarginPkr: 0,
          totalVerifiedViews: 0,
          pendingSubmissions: 0,
          flaggedSubmissions: 0,
          pendingWithdrawalsCount: 0,
          pendingWithdrawalsPkr: 0,
          paidWithdrawalsPkr: 0,
          totalReferrals: 0,
          auditLogsCount: 0,
        },
        campaigns: [],
        platformBreakdown: [],
      });
    }

    const [
      totalPromoters,
      activeCampaigns,
      allCampaigns,
      submissions,
      withdrawals,
      referrals,
      auditLogsCount,
    ] = await Promise.all([
      prisma.user.count({ where: { role: UserRole.PROMOTER } }),
      prisma.campaign.count({ where: { status: CampaignStatus.ACTIVE } }),
      prisma.campaign.findMany({
        select: { id: true, title: true, budgetPkr: true, spentPkr: true, verifiedViewsTotal: true, status: true },
        orderBy: { createdAt: "desc" },
      }),
      prisma.submission.findMany({
        select: {
          status: true,
          verifiedViews: true,
          rewardEarnedPkr: true,
          campaignChargePkr: true,
          platformMarginPkr: true,
          platform: true,
          createdAt: true,
        },
      }),
      prisma.withdrawal.findMany({
        select: { status: true, amountPkr: true, method: true },
      }),
      prisma.referral.findMany({
        select: { status: true, bonusAmountPkr: true },
      }),
      prisma.auditLog.count(),
    ]);

    const totalCampaignChargesPkr = submissions.reduce((s, x) => s + x.campaignChargePkr, 0);
    const totalPromoterRewardsPkr = submissions.reduce((s, x) => s + x.rewardEarnedPkr, 0);
    const totalPlatformMarginPkr = submissions.reduce((s, x) => s + x.platformMarginPkr, 0);
    const totalVerifiedViews = submissions.reduce((s, x) => s + x.verifiedViews, 0);

    const pendingSubmissions = submissions.filter(
      (s) => s.status === SubmissionStatus.UNDER_REVIEW || s.status === SubmissionStatus.FLAGGED
    ).length;
    const flaggedSubmissions = submissions.filter((s) => s.status === SubmissionStatus.FLAGGED).length;

    const pendingWithdrawalsCount = withdrawals.filter(
      (w) => w.status === WithdrawalStatus.PENDING || w.status === WithdrawalStatus.PROCESSING
    ).length;
    const pendingWithdrawalsPkr = withdrawals
      .filter((w) => w.status === WithdrawalStatus.PENDING || w.status === WithdrawalStatus.PROCESSING)
      .reduce((s, w) => s + w.amountPkr, 0);
    const totalPaidWithdrawalsPkr = withdrawals
      .filter((w) => w.status === WithdrawalStatus.PAID)
      .reduce((s, w) => s + w.amountPkr, 0);

    const totalReferralBonusPkr = referrals
      .filter((r) => r.status === "PAID")
      .reduce((s, r) => s + r.bonusAmountPkr, 0);

    const campaignBreakdown = allCampaigns.map((c) => ({
      name: c.title.replace("[DEMO] ", "").slice(0, 22),
      budget: c.budgetPkr,
      spent: c.spentPkr,
      views: c.verifiedViewsTotal,
    }));

    return NextResponse.json({
      kpis: {
        totalPromoters,
        activeCampaigns,
        totalCampaigns: allCampaigns.length,
        totalSubmissions: submissions.length,
        pendingSubmissions,
        flaggedSubmissions,
        totalVerifiedViews,
        totalCampaignChargesPkr,
        totalPromoterRewardsPkr,
        totalPlatformMarginPkr,
        pendingWithdrawalsCount,
        pendingWithdrawalsPkr,
        totalPaidWithdrawalsPkr,
        totalReferralBonusPkr,
        auditLogsCount,
      },
      campaignBreakdown,
    });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    console.error("Admin overview error:", err);
    return NextResponse.json({ error: "Failed to load admin overview." }, { status: 500 });
  }
}
