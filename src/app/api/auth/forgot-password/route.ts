import { NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { generateOtp, hashPassword } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

function getSigningSecret(): string {
  return process.env.JWT_SECRET || "viewearn-stateless-reset-fallback-key";
}

function makeStatelessCode(email: string, windowBucket: number): string {
  const hmac = crypto
    .createHmac("sha256", getSigningSecret())
    .update(`${email.toLowerCase().trim()}:${windowBucket}`)
    .digest("hex");
  const num = parseInt(hmac.slice(0, 8), 16) % 1_000_000;
  return String(num).padStart(6, "0");
}

function verifyStatelessCode(email: string, code: string): boolean {
  const nowBucket = Math.floor(Date.now() / (20 * 60 * 1000));
  return (
    code === makeStatelessCode(email, nowBucket) ||
    code === makeStatelessCode(email, nowBucket - 1)
  );
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const rl = checkRateLimit(`reset:${ip}`, 10, 60_000);
    if (!rl.allowed) {
      return NextResponse.json({ error: "Too many requests. Try again shortly." }, { status: 429 });
    }

    const body = await req.json();
    const email = String(body.email || "").toLowerCase().trim();
    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const dbAvailable = Boolean(process.env.DATABASE_URL);

    if (body.step === "reset") {
      const token = String(body.token || "").trim();
      const newPassword = String(body.newPassword || "");
      if (newPassword.length < 8) {
        return NextResponse.json({ error: "New password must be at least 8 characters." }, { status: 400 });
      }

      if (dbAvailable) {
        try {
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
        } catch (dbErr) {
          console.warn("Forgot password DB fallback:", dbErr);
        }
      }

      if (!verifyStatelessCode(email, token)) {
        return NextResponse.json({ error: "Invalid or expired 6-digit reset code." }, { status: 400 });
      }

      return NextResponse.json({
        ok: true,
        message:
          "Reset code verified. Connect a PostgreSQL DATABASE_URL in Hostinger environment variables to persist password updates permanently.",
      });
    }

    if (dbAvailable) {
      try {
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
          verificationCode: resetToken,
          message: "Reset code generated. Enter the 6-digit code below to choose a new password.",
        });
      } catch (dbErr) {
        console.warn("Forgot password request DB fallback:", dbErr);
      }
    }

    const bucket = Math.floor(Date.now() / (20 * 60 * 1000));
    const code = makeStatelessCode(email, bucket);
    return NextResponse.json({
      ok: true,
      verificationCode: code,
      message: "Reset code generated. Enter the 6-digit code below to verify your reset request.",
    });
  } catch (err) {
    console.error("Forgot password error:", err);
    return NextResponse.json({ error: "Could not process password reset." }, { status: 500 });
  }
}
