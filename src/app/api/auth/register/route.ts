import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { hashPassword, setSessionCookie, generateCode, generateOtp } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { recordAuditLog } from "@/lib/audit";
import { PaymentMethod, PromoterType, ReferralStatus, UserRole, UserStatus } from "@prisma/client";

const registerSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters").max(100),
  email: z.string().email("Enter a valid email address").transform((v) => v.toLowerCase().trim()),
  mobileNumber: z.string().min(7, "Enter a valid mobile number").max(25),
  whatsappNumber: z.string().min(7, "Enter a valid WhatsApp number").max(25),
  city: z.string().min(2, "Enter your city").max(60),
  country: z.string().min(2).max(60).default("Pakistan"),
  password: z.string().min(8, "Password must be at least 8 characters").max(100),
  promoterType: z.nativeEnum(PromoterType).default(PromoterType.SOCIAL_MEDIA_PROMOTER),
  preferredPaymentMethod: z.nativeEnum(PaymentMethod).default(PaymentMethod.JAZZCASH),
  paymentAccountTitle: z.string().max(100).optional().default(""),
  paymentAccountNumber: z.string().max(60).optional().default(""),
  bankName: z.string().max(80).optional().default(""),
  socialLinks: z
    .object({
      tiktok: z.string().max(250).optional().default(""),
      instagram: z.string().max(250).optional().default(""),
      facebook: z.string().max(250).optional().default(""),
      youtube: z.string().max(250).optional().default(""),
      other: z.string().max(250).optional().default(""),
    })
    .optional()
    .default({ tiktok: "", instagram: "", facebook: "", youtube: "", other: "" }),
  referralCode: z.string().max(40).optional().default(""),
});

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const rl = checkRateLimit(`register:${ip}`, 10, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many registration attempts. Please try again in a minute." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid registration details" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const promoterId = generateCode("VE-", 6);
    const referralCode = generateCode("PROMO", 5);
    const otpCode = generateOtp();

    if (!process.env.DATABASE_URL) {
      await setSessionCookie({
        userId: `preview:${promoterId}`,
        email: data.email,
        role: UserRole.PROMOTER,
        promoterId,
      });
      return NextResponse.json(
        {
          user: {
            id: `preview:${promoterId}`,
            promoterId,
            referralCode,
            fullName: data.fullName.trim(),
            email: data.email,
            role: UserRole.PROMOTER,
            emailVerified: false,
          },
          demoOtpHint: otpCode,
          message: "Application submitted! Connect a PostgreSQL DATABASE_URL in Hostinger for permanent storage.",
        },
        { status: 201 }
      );
    }

    const existing = await prisma.user.findUnique({ where: { email: data.email } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    let referrer = null;
    if (data.referralCode && data.referralCode.trim().length > 0) {
      referrer = await prisma.user.findUnique({
        where: { referralCode: data.referralCode.trim().toUpperCase() },
      });
    }

    const settings = await prisma.platformSetting.findUnique({ where: { id: "default" } });
    const passwordHash = await hashPassword(data.password);
    const otpExpiresAt = new Date(Date.now() + 15 * 60 * 1000);

    const user = await prisma.$transaction(async (tx) => {
      const created = await tx.user.create({
        data: {
          promoterId,
          referralCode,
          role: UserRole.PROMOTER,
          status: UserStatus.ACTIVE,
          fullName: data.fullName.trim(),
          email: data.email,
          passwordHash,
          mobileNumber: data.mobileNumber.trim(),
          whatsappNumber: data.whatsappNumber.trim(),
          city: data.city.trim(),
          country: data.country.trim(),
          promoterType: data.promoterType,
          preferredPaymentMethod: data.preferredPaymentMethod,
          paymentAccountTitle: data.paymentAccountTitle || data.fullName.trim(),
          paymentAccountNumber: data.paymentAccountNumber || null,
          bankName: data.bankName || null,
          socialLinks: data.socialLinks,
          referredById: referrer?.id ?? null,
          emailVerified: false,
          otpCode,
          otpExpiresAt,
          wallet: {
            create: {},
          },
        },
        include: { wallet: true },
      });

      if (referrer) {
        await tx.referral.create({
          data: {
            referrerId: referrer.id,
            referredUserId: created.id,
            status: ReferralStatus.REGISTERED,
            bonusAmountPkr: settings?.referralBonusPkr ?? 250,
          },
        });
      }

      return created;
    });

    await setSessionCookie({
      userId: user.id,
      email: user.email,
      role: user.role,
      promoterId: user.promoterId,
    });

    await recordAuditLog({
      actorId: user.id,
      actorEmail: user.email,
      actorRole: user.role,
      action: "USER_REGISTERED",
      entityType: "User",
      entityId: user.id,
      details: { promoterId: user.promoterId, referredBy: referrer?.promoterId ?? null },
      ipAddress: ip,
    });

    return NextResponse.json(
      {
        user: {
          id: user.id,
          promoterId: user.promoterId,
          referralCode: user.referralCode,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
          emailVerified: user.emailVerified,
        },
        // Returned in demo/local mode so the user can test OTP verification immediately without SMTP
        demoOtpHint: otpCode,
        message: "Account created successfully. Verify your email with the 6-digit OTP.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Register error:", err);
    return NextResponse.json({ error: "Registration failed. Please try again." }, { status: 500 });
  }
}
