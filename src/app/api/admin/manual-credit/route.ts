import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin, generateCode } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";
import { TransactionStatus, TransactionType } from "@prisma/client";

const schema = z.object({
  userId: z.string().min(1),
  amountPkr: z.coerce.number().refine((n) => n !== 0 && Math.abs(n) <= 500000, "Amount must be non-zero and ≤ Rs. 500,000."),
  creditType: z.enum(["BONUS", "CORRECTION", "GOODWILL", "REFERRAL", "DEBIT"]).default("BONUS"),
  reason: z.string().min(5, "A mandatory reason (min 5 chars) is required.").max(400),
});

export async function POST(req: Request) {
  try {
    const admin = await requireAdmin();
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid manual credit request." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const signedAmount = d.creditType === "DEBIT" ? -Math.abs(d.amountPkr) : Math.abs(d.amountPkr);

    const result = await prisma.$transaction(async (tx) => {
      const wallet = await tx.wallet.findUnique({ where: { userId: d.userId } });
      if (!wallet) throw new Error("WALLET_NOT_FOUND");
      if (wallet.withdrawableBalancePkr + signedAmount < 0) {
        throw new Error("NEGATIVE_BALANCE");
      }

      const nextWallet = await tx.wallet.update({
        where: { id: wallet.id },
        data: {
          withdrawableBalancePkr: { increment: signedAmount },
          ...(signedAmount > 0
            ? {
                totalEarningsPkr: { increment: signedAmount },
                approvedEarningsPkr: { increment: signedAmount },
              }
            : {}),
        },
      });

      const txn = await tx.transaction.create({
        data: {
          referenceId: generateCode("MC-", 8),
          userId: d.userId,
          walletId: wallet.id,
          type: TransactionType.ADMIN_ADJUSTMENT,
          amountPkr: signedAmount,
          balanceAfterPkr: nextWallet.withdrawableBalancePkr,
          status: TransactionStatus.COMPLETED,
          description: `[${d.creditType}] ${d.reason}`,
          metadata: { creditType: d.creditType, adminEmail: admin.email },
        },
      });

      return { wallet: nextWallet, transaction: txn };
    });

    await recordAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: signedAmount > 0 ? "MANUAL_CREDIT_SENT" : "MANUAL_DEBIT_APPLIED",
      entityType: "Wallet",
      entityId: result.wallet.id,
      details: { userId: d.userId, amountPkr: signedAmount, creditType: d.creditType, reason: d.reason },
    });

    return NextResponse.json({
      ok: true,
      transaction: result.transaction,
      balanceAfterPkr: result.wallet.withdrawableBalancePkr,
    });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    if (err instanceof Error && err.message === "NEGATIVE_BALANCE") {
      return NextResponse.json({ error: "Debit would make promoter balance negative." }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to send manual credit." }, { status: 500 });
  }
}
