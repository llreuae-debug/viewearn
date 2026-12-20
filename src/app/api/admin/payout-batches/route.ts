import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin, generateCode } from "@/lib/auth";
import { getNextPayoutInfo } from "@/lib/payout-schedule";
import { recordAuditLog } from "@/lib/audit";

export async function GET() {
  try {
    await requireAdmin();
    const settings = await prisma.platformSetting.findUnique({ where: { id: "default" } });
    const minPayout = settings?.minWithdrawalPkr ?? 1000;
    const cutoffDays = settings?.payoutCutoffDaysBefore ?? 5;
    const schedule = getNextPayoutInfo(new Date(), cutoffDays, minPayout);

    const [batches, promoters] = await Promise.all([
      prisma.payoutBatch.findMany({
        include: { items: true },
        orderBy: { createdAt: "desc" },
        take: 20,
      }),
      prisma.user.findMany({
        where: { role: "PROMOTER", status: "ACTIVE" },
        include: { wallet: true },
      }),
    ]);

    const eligible = promoters.filter((p) => (p.wallet?.withdrawableBalancePkr ?? 0) >= minPayout);
    const rollover = promoters.filter(
      (p) => (p.wallet?.withdrawableBalancePkr ?? 0) > 0 && (p.wallet?.withdrawableBalancePkr ?? 0) < minPayout
    );
    const estimatedTotalPkr = eligible.reduce((s, p) => s + (p.wallet?.withdrawableBalancePkr ?? 0), 0);

    return NextResponse.json({
      schedule,
      preview: {
        eligibleCount: eligible.length,
        rolloverCount: rollover.length,
        estimatedTotalPkr,
        eligiblePromoters: eligible.map((p) => ({
          id: p.id,
          fullName: p.fullName,
          promoterId: p.promoterId,
          method: p.preferredPaymentMethod,
          accountNumber: p.paymentAccountNumber || "Not set",
          amountPkr: p.wallet?.withdrawableBalancePkr ?? 0,
        })),
        rolloverPromoters: rollover.map((p) => ({
          id: p.id,
          fullName: p.fullName,
          promoterId: p.promoterId,
          balancePkr: p.wallet?.withdrawableBalancePkr ?? 0,
          shortByPkr: Math.max(0, minPayout - (p.wallet?.withdrawableBalancePkr ?? 0)),
        })),
      },
      batches,
    });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    return NextResponse.json({ error: "Failed to load payout batches." }, { status: 500 });
  }
}

export async function POST() {
  try {
    const admin = await requireAdmin();
    const settings = await prisma.platformSetting.findUnique({ where: { id: "default" } });
    const minPayout = settings?.minWithdrawalPkr ?? 1000;
    const cutoffDays = settings?.payoutCutoffDaysBefore ?? 5;
    const schedule = getNextPayoutInfo(new Date(), cutoffDays, minPayout);

    const promoters = await prisma.user.findMany({
      where: { role: "PROMOTER", status: "ACTIVE" },
      include: { wallet: true },
    });

    const eligible = promoters.filter((p) => (p.wallet?.withdrawableBalancePkr ?? 0) >= minPayout);
    if (eligible.length === 0) {
      return NextResponse.json(
        { error: `No active promoters currently meet the minimum payout of Rs. ${minPayout}.` },
        { status: 400 }
      );
    }

    const totalAmountPkr = eligible.reduce((s, p) => s + (p.wallet?.withdrawableBalancePkr ?? 0), 0);

    const batch = await prisma.payoutBatch.create({
      data: {
        batchCode: generateCode("PAY-", 6),
        cycleDate: schedule.nextPayoutDate,
        cutoffDate: schedule.cutoffDate,
        totalAmountPkr,
        promotersCount: eligible.length,
        status: "DRAFT",
        createdById: admin.id,
        items: {
          create: eligible.map((p) => ({
            userId: p.id,
            amountPkr: p.wallet?.withdrawableBalancePkr ?? 0,
            method: p.preferredPaymentMethod,
            accountHolderName: p.paymentAccountTitle || p.fullName,
            accountNumber: p.paymentAccountNumber || "PENDING_UPDATE",
            status: "SCHEDULED",
          })),
        },
      },
      include: { items: true },
    });

    await recordAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "CREATE_PAYOUT_BATCH",
      entityType: "PayoutBatch",
      entityId: batch.id,
      details: { batchCode: batch.batchCode, promotersCount: eligible.length, totalAmountPkr },
    });

    return NextResponse.json({ batch }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    return NextResponse.json({ error: "Failed to create payout batch." }, { status: 500 });
  }
}
