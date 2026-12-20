import { NextResponse } from "next/server";
import { getCurrentUser, getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ user: null }, { status: 200 });
  }

  try {
    const user = await getCurrentUser();
    if (user) {
      return NextResponse.json({
        user: {
          id: user.id,
          promoterId: user.promoterId,
          referralCode: user.referralCode,
          role: user.role,
          status: user.status,
          fullName: user.fullName,
          email: user.email,
          mobileNumber: user.mobileNumber,
          whatsappNumber: user.whatsappNumber,
          city: user.city,
          country: user.country,
          promoterType: user.promoterType,
          preferredPaymentMethod: user.preferredPaymentMethod,
          paymentAccountTitle: user.paymentAccountTitle,
          paymentAccountNumber: user.paymentAccountNumber,
          bankName: user.bankName,
          socialLinks: user.socialLinks,
          socialVerified: user.socialVerified,
          emailVerified: user.emailVerified,
          createdAt: user.createdAt,
          wallet: user.wallet,
        },
      });
    }
  } catch {
    // Database not yet connected — return signed stateless session profile
  }

  return NextResponse.json({
    user: {
      id: session.userId,
      promoterId: session.promoterId,
      referralCode: session.promoterId,
      role: session.role,
      status: "ACTIVE",
      fullName: session.email.split("@")[0],
      email: session.email,
      emailVerified: true,
      socialVerified: false,
      wallet: {
        totalEarningsPkr: 0,
        pendingEarningsPkr: 0,
        approvedEarningsPkr: 0,
        withdrawableBalancePkr: 0,
        totalWithdrawalsPkr: 0,
      },
    },
  });
}
