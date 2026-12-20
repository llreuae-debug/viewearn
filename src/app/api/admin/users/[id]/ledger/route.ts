import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await context.params;
    const [user, transactions] = await Promise.all([
      prisma.user.findUnique({
        where: { id },
        select: {
          id: true,
          fullName: true,
          email: true,
          promoterId: true,
          status: true,
          preferredPaymentMethod: true,
          paymentAccountNumber: true,
          wallet: true,
        },
      }),
      prisma.transaction.findMany({
        where: { userId: id },
        orderBy: { createdAt: "desc" },
        take: 100,
      }),
    ]);

    if (!user) return NextResponse.json({ error: "Promoter not found." }, { status: 404 });
    return NextResponse.json({ user, transactions });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    return NextResponse.json({ error: "Failed to load promoter ledger." }, { status: 500 });
  }
}
