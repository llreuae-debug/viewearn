import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

export async function GET() {
  try {
    const user = await requireAuth();
    const [wallet, transactions, withdrawals, settings] = await Promise.all([
      prisma.wallet.findUnique({ where: { userId: user.id } }),
      prisma.transaction.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: "desc" },
        take: 100,
      }),
      prisma.withdrawal.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: "desc" },
        take: 50,
      }),
      prisma.platformSetting.findUnique({ where: { id: "default" } }),
    ]);

    return NextResponse.json({
      wallet,
      transactions,
      withdrawals,
      minWithdrawalPkr: settings?.minWithdrawalPkr ?? 500,
      defaultPaymentMethod: user.preferredPaymentMethod,
      paymentAccountTitle: user.paymentAccountTitle || user.fullName,
      paymentAccountNumber: user.paymentAccountNumber || "",
      bankName: user.bankName || "",
    });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to load wallet." }, { status: 500 });
  }
}
