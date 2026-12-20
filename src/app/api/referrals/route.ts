import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { ReferralStatus } from "@prisma/client";

export async function GET() {
  try {
    const user = await requireAuth();
    const [referrals, settings] = await Promise.all([
      prisma.referral.findMany({
        where: { referrerId: user.id },
        include: {
          referredUser: {
            select: {
              id: true,
              fullName: true,
              promoterId: true,
              city: true,
              status: true,
              createdAt: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.platformSetting.findUnique({ where: { id: "default" } }),
    ]);

    const totalInvited = referrals.length;
    const approvedCount = referrals.filter(
      (r) => r.status === ReferralStatus.APPROVED || r.status === ReferralStatus.PAID
    ).length;
    const totalReferralEarningsPkr = referrals
      .filter((r) => r.status === ReferralStatus.PAID)
      .reduce((sum, r) => sum + r.bonusAmountPkr, 0);

    return NextResponse.json({
      referralCode: user.referralCode,
      promoterId: user.promoterId,
      bonusPerReferralPkr: settings?.referralBonusPkr ?? 250,
      stats: {
        totalInvited,
        approvedCount,
        pendingCount: totalInvited - approvedCount,
        totalReferralEarningsPkr,
      },
      referrals,
    });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to load referrals." }, { status: 500 });
  }
}
