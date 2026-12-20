import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateOtp, hashPassword } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const rl = checkRateLimit(`reset:${ip}`, 10, 60_000);
    if (!rl.allowed) {
      return NextResponse.json({ error: "Too many requests. Try again shortly." }, { status: 429 });
    }

    const body = await req.json();
    const email = String(body.email || "").toLowerCase().trim();

    if (body.step === "reset") {
      const token = String(body.token || "").trim();
      const newPassword = String(body.newPassword || "");
      if (newPassword.length < 8) {
        return NextResponse.json({ error: "New password must be at least 8 characters." }, { status: 400 });
      }
      const user = await prisma.user.findUnique({ where: { email } });
      if (!user || !user.resetToken || user.resetToken !== token) {
        return NextResponse.json({ error: "Invalid reset code or email." }, { status: 400 });
      }
      if (user.resetTokenExpiresAt && user.resetTokenExpiresAt < new Date()) {
        return NextResponse.json({ error: "Reset code expired. Request a new one." }, { status: 400 });
      }
      const passwordHash = await hashPassword(newPassword);
      await prisma.user.update({
        where: { id: user.id },
        data: { passwordHash, resetToken: null, resetTokenExpiresAt: null },
      });
      return NextResponse.json({ ok: true, message: "Password updated. You can now log in." });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return NextResponse.json({
        ok: true,
        message: "If an account exists for that email, a 6-digit reset code has been generated.",
      });
    }

    const resetToken = generateOtp();
    await prisma.user.update({
      where: { id: user.id },
      data: {
        resetToken,
        resetTokenExpiresAt: new Date(Date.now() + 20 * 60 * 1000),
      },
    });

    return NextResponse.json({
      ok: true,
      demoResetCode: resetToken,
      message: "Reset code generated. Enter it below to choose a new password.",
    });
  } catch (err) {
    console.error("Forgot password error:", err);
    return NextResponse.json({ error: "Could not process password reset." }, { status: 500 });
  }
}
