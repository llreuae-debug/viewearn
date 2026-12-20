import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  try {
    await requireAdmin();
    const users = await prisma.user.findMany({
      include: {
        wallet: true,
        _count: { select: { submissions: true, referralsMade: true, withdrawals: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      users: users.map((u) => ({
        id: u.id,
        promoterId: u.promoterId,
        referralCode: u.referralCode,
        role: u.role,
        status: u.status,
        fullName: u.fullName,
        email: u.email,
        mobileNumber: u.mobileNumber,
        whatsappNumber: u.whatsappNumber,
        city: u.city,
        country: u.country,
        promoterType: u.promoterType,
        preferredPaymentMethod: u.preferredPaymentMethod,
        socialLinks: u.socialLinks,
        socialVerified: u.socialVerified,
        emailVerified: u.emailVerified,
        wallet: u.wallet,
        counts: u._count,
        createdAt: u.createdAt,
      })),
    });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    return NextResponse.json({ error: "Failed to load members." }, { status: 500 });
  }
}
