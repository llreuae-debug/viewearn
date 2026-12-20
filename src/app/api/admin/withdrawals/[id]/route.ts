import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin, generateCode } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";
import { TransactionStatus, TransactionType, WithdrawalStatus } from "@prisma/client";

const updateWithdrawalSchema = z.object({
  status: z.nativeEnum(WithdrawalStatus),
  adminNote: z.string().max(500).optional().default(""),
});

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    const { id } = await context.params;
    const body = await req.json();
    const parsed = updateWithdrawalSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid withdrawal update." }, { status: 400 });
    }

    const { status, adminNote } = parsed.data;

    const updated = await prisma.$transaction(async (tx) => {
      const existing = await tx.withdrawal.findUnique({
        where: { id },
        include: { wallet: true },
      });
      if (!existing) throw new Error("NOT_FOUND");
      if (existing.status === WithdrawalStatus.PAID || existing.status === WithdrawalStatus.REJECTED) {
        throw new Error("ALREADY_FINALIZED");
      }

      const wd = await tx.withdrawal.update({
        where: { id },
        data: {
          status,
          adminNote: adminNote || existing.adminNote,
          processedById: admin.id,
          processedAt:
            status === WithdrawalStatus.PAID || status === WithdrawalStatus.REJECTED
              ? new Date()
              : existing.processedAt,
        },
      });

      if (status === WithdrawalStatus.PAID) {
        await tx.wallet.update({
          where: { id: existing.walletId },
          data: { totalWithdrawalsPkr: { increment: existing.amountPkr } },
        });
        await tx.transaction.updateMany({
          where: { withdrawalId: existing.id, type: TransactionType.WITHDRAWAL_DEBIT },
          data: { status: TransactionStatus.COMPLETED },
        });
      }

      if (status === WithdrawalStatus.REJECTED) {
        const refundedWallet = await tx.wallet.update({
          where: { id: existing.walletId },
          data: { withdrawableBalancePkr: { increment: existing.amountPkr } },
        });
        await tx.transaction.updateMany({
          where: { withdrawalId: existing.id, type: TransactionType.WITHDRAWAL_DEBIT },
          data: { status: TransactionStatus.REVERSED },
        });
        await tx.transaction.create({
          data: {
            referenceId: generateCode("TXN-", 8),
            userId: existing.userId,
            walletId: existing.walletId,
            type: TransactionType.WITHDRAWAL_REFUND,
            amountPkr: existing.amountPkr,
            balanceAfterPkr: refundedWallet.withdrawableBalancePkr,
            status: TransactionStatus.COMPLETED,
            description: `Withdrawal ${existing.transactionRef} rejected & refunded: ${adminNote || "Verification failed"}`,
            withdrawalId: existing.id,
          },
        });
      }

      return wd;
    });

    await recordAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: `WITHDRAWAL_${status}`,
      entityType: "Withdrawal",
      entityId: updated.id,
      details: { amountPkr: updated.amountPkr, adminNote },
    });

    return NextResponse.json({ withdrawal: updated });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    if (err instanceof Error && err.message === "ALREADY_FINALIZED") {
      return NextResponse.json({ error: "This withdrawal is already finalized." }, { status: 400 });
    }
    if (err instanceof Error && err.message === "NOT_FOUND") {
      return NextResponse.json({ error: "Withdrawal not found." }, { status: 404 });
    }
    return NextResponse.json({ error: "Failed to update withdrawal." }, { status: 500 });
  }
}
