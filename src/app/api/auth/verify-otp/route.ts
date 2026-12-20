import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth, generateOtp } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const user = await requireAuth();
    const body = await req.json();

    if (body.action === "resend") {
      const otpCode = generateOtp();
      await prisma.user.update({
        where: { id: user.id },
        data: { otpCode, otpExpiresAt: new Date(Date.now() + 15 * 60 * 1000) },
      });
      return NextResponse.json({
        ok: true,
        demoOtpHint: otpCode,
        message: "A fresh 6-digit OTP has been issued.",
      });
    }

    const code = String(body.otp || "").trim();
    if (!user.otpCode || user.otpCode !== code) {
      return NextResponse.json({ error: "Invalid verification code." }, { status: 400 });
    }
    if (user.otpExpiresAt && user.otpExpiresAt < new Date()) {
      return NextResponse.json({ error: "OTP has expired. Request a new code." }, { status: 400 });
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { emailVerified: true, otpCode: null, otpExpiresAt: null },
    });

    return NextResponse.json({ ok: true, message: "Email verified successfully." });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Please log in first." }, { status: 401 });
    }
    return NextResponse.json({ error: "Verification failed." }, { status: 500 });
  }
}
