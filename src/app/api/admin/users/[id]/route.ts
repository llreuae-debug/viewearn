import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin, generateCode } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";
import { TransactionStatus, TransactionType, UserStatus } from "@prisma/client";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    const { id } = await context.params;
    const body = await req.json();

    // Handle logged admin wallet adjustment separately
    if (body.walletAdjustmentPkr !== undefined && Number(body.walletAdjustmentPkr) !== 0) {
      const amount = Number(body.walletAdjustmentPkr);
      const reason = String(body.adjustmentReason || "Admin wallet adjustment").trim();
      const updated = await prisma.$transaction(async (tx) => {
        const wallet = await tx.wallet.findUnique({ where: { userId: id } });
        if (!wallet) throw new Error("WALLET_NOT_FOUND");
        if (wallet.withdrawableBalancePkr + amount < 0) {
          throw new Error("NEGATIVE_BALANCE");
        }
        const nextWallet = await tx.wallet.update({
          where: { id: wallet.id },
          data: {
            withdrawableBalancePkr: { increment: amount },
            ...(amount > 0
              ? { totalEarningsPkr: { increment: amount }, approvedEarningsPkr: { increment: amount } }
              : {}),
          },
        });
        await tx.transaction.create({
          data: {
            referenceId: generateCode("TXN-", 8),
            userId: id,
            walletId: wallet.id,
            type: TransactionType.ADMIN_ADJUSTMENT,
            amountPkr: amount,
            balanceAfterPkr: nextWallet.withdrawableBalancePkr,
            status: TransactionStatus.COMPLETED,
            description: `Admin adjustment: ${reason}`,
          },
        });
        return nextWallet;
      });

      await recordAuditLog({
        actorId: admin.id,
        actorEmail: admin.email,
        actorRole: admin.role,
        action: "ADMIN_WALLET_ADJUSTMENT",
        entityType: "Wallet",
        entityId: updated.id,
        details: { userId: id, amountPkr: amount, reason },
      });

      return NextResponse.json({ ok: true, wallet: updated });
    }

    const updatedUser = await prisma.user.update({
      where: { id },
      data: {
        ...(body.status !== undefined ? { status: body.status as UserStatus } : {}),
        ...(body.socialVerified !== undefined ? { socialVerified: Boolean(body.socialVerified) } : {}),
        ...(body.emailVerified !== undefined ? { emailVerified: Boolean(body.emailVerified) } : {}),
      },
    });

    await recordAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "UPDATE_MEMBER_STATUS",
      entityType: "User",
      entityId: updatedUser.id,
      details: body,
    });

    return NextResponse.json({
      ok: true,
      user: {
        id: updatedUser.id,
        status: updatedUser.status,
        socialVerified: updatedUser.socialVerified,
        emailVerified: updatedUser.emailVerified,
      },
    });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    if (err instanceof Error && err.message === "NEGATIVE_BALANCE") {
      return NextResponse.json({ error: "Adjustment would result in a negative wallet balance." }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to update member." }, { status: 500 });
  }
}
