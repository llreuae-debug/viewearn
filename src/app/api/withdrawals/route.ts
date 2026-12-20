import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAuth, generateCode } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { recordAuditLog } from "@/lib/audit";
import { PaymentMethod, TransactionStatus, TransactionType, WithdrawalStatus } from "@prisma/client";

const withdrawSchema = z.object({
  amountPkr: z.coerce.number().positive("Amount must be greater than zero"),
  method: z.nativeEnum(PaymentMethod),
  accountHolderName: z.string().min(2, "Account holder name is required").max(100),
  accountNumber: z.string().min(6, "Valid wallet or account number is required").max(60),
  bankName: z.string().max(80).optional().default(""),
});

export async function POST(req: Request) {
  try {
    const user = await requireAuth();
    const ip = getClientIp(req);
    const rl = checkRateLimit(`withdraw:${user.id}`, 8, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many withdrawal requests. Please wait a minute." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = withdrawSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid withdrawal details." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    if (d.method === PaymentMethod.BANK_TRANSFER && (!d.bankName || d.bankName.trim().length < 2)) {
      return NextResponse.json({ error: "Bank name is required for Bank Transfer." }, { status: 400 });
    }

    const settings = await prisma.platformSetting.findUnique({ where: { id: "default" } });
    const minWithdrawal = settings?.minWithdrawalPkr ?? 500;
    if (d.amountPkr < minWithdrawal) {
      return NextResponse.json(
        { error: `Minimum withdrawal amount is Rs. ${minWithdrawal.toLocaleString("en-PK")}.` },
        { status: 400 }
      );
    }

    const withdrawal = await prisma.$transaction(async (tx) => {
      const wallet = await tx.wallet.findUnique({ where: { userId: user.id } });
      if (!wallet || wallet.withdrawableBalancePkr < d.amountPkr) {
        throw new Error("INSUFFICIENT_BALANCE");
      }

      const updatedWallet = await tx.wallet.update({
        where: { id: wallet.id },
        data: {
          withdrawableBalancePkr: { decrement: d.amountPkr },
        },
      });

      const wd = await tx.withdrawal.create({
        data: {
          transactionRef: generateCode("WD-", 8),
          userId: user.id,
          walletId: wallet.id,
          amountPkr: d.amountPkr,
          method: d.method,
          accountHolderName: d.accountHolderName.trim(),
          accountNumber: d.accountNumber.trim(),
          bankName: d.bankName?.trim() || null,
          status: WithdrawalStatus.PENDING,
        },
      });

      await tx.transaction.create({
        data: {
          referenceId: generateCode("TXN-", 8),
          userId: user.id,
          walletId: wallet.id,
          type: TransactionType.WITHDRAWAL_DEBIT,
          amountPkr: -d.amountPkr,
          balanceAfterPkr: updatedWallet.withdrawableBalancePkr,
          status: TransactionStatus.PENDING,
          description: `Withdrawal requested via ${d.method.replace("_", " ")} (${wd.transactionRef})`,
          withdrawalId: wd.id,
        },
      });

      return wd;
    });

    await recordAuditLog({
      actorId: user.id,
      actorEmail: user.email,
      actorRole: user.role,
      action: "REQUEST_WITHDRAWAL",
      entityType: "Withdrawal",
      entityId: withdrawal.id,
      details: { amountPkr: withdrawal.amountPkr, method: withdrawal.method },
      ipAddress: ip,
    });

    return NextResponse.json(
      {
        withdrawal,
        message: `Withdrawal request ${withdrawal.transactionRef} submitted. Status: Pending.`,
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (err instanceof Error && err.message === "INSUFFICIENT_BALANCE") {
      return NextResponse.json(
        { error: "Insufficient withdrawable balance for this request." },
        { status: 400 }
      );
    }
    console.error("Withdrawal error:", err);
    return NextResponse.json({ error: "Could not process withdrawal request." }, { status: 500 });
  }
}
