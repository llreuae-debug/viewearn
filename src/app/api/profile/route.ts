import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAuth, hashPassword, verifyPassword } from "@/lib/auth";
import { PaymentMethod, PromoterType } from "@prisma/client";

const updateProfileSchema = z.object({
  fullName: z.string().min(2).max(100).optional(),
  mobileNumber: z.string().min(7).max(25).optional(),
  whatsappNumber: z.string().min(7).max(25).optional(),
  city: z.string().min(2).max(60).optional(),
  country: z.string().min(2).max(60).optional(),
  promoterType: z.nativeEnum(PromoterType).optional(),
  preferredPaymentMethod: z.nativeEnum(PaymentMethod).optional(),
  paymentAccountTitle: z.string().max(100).optional(),
  paymentAccountNumber: z.string().max(60).optional(),
  bankName: z.string().max(80).optional(),
  socialLinks: z
    .object({
      tiktok: z.string().max(250).optional(),
      instagram: z.string().max(250).optional(),
      facebook: z.string().max(250).optional(),
      youtube: z.string().max(250).optional(),
      other: z.string().max(250).optional(),
    })
    .optional(),
  currentPassword: z.string().optional(),
  newPassword: z.string().min(8).max(100).optional(),
});

export async function PATCH(req: Request) {
  try {
    const user = await requireAuth();
    const body = await req.json();
    const parsed = updateProfileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid profile data" },
        { status: 400 }
      );
    }

    const d = parsed.data;
    let passwordHash: string | undefined;
    if (d.newPassword) {
      if (!d.currentPassword) {
        return NextResponse.json({ error: "Current password is required to set a new password." }, { status: 400 });
      }
      const ok = await verifyPassword(d.currentPassword, user.passwordHash);
      if (!ok) {
        return NextResponse.json({ error: "Current password is incorrect." }, { status: 400 });
      }
      passwordHash = await hashPassword(d.newPassword);
    }

    const updated = await prisma.user.update({
      where: { id: user.id },
      data: {
        ...(d.fullName ? { fullName: d.fullName.trim() } : {}),
        ...(d.mobileNumber ? { mobileNumber: d.mobileNumber.trim() } : {}),
        ...(d.whatsappNumber ? { whatsappNumber: d.whatsappNumber.trim() } : {}),
        ...(d.city ? { city: d.city.trim() } : {}),
        ...(d.country ? { country: d.country.trim() } : {}),
        ...(d.promoterType ? { promoterType: d.promoterType } : {}),
        ...(d.preferredPaymentMethod ? { preferredPaymentMethod: d.preferredPaymentMethod } : {}),
        ...(d.paymentAccountTitle !== undefined ? { paymentAccountTitle: d.paymentAccountTitle } : {}),
        ...(d.paymentAccountNumber !== undefined ? { paymentAccountNumber: d.paymentAccountNumber } : {}),
        ...(d.bankName !== undefined ? { bankName: d.bankName } : {}),
        ...(d.socialLinks ? { socialLinks: d.socialLinks } : {}),
        ...(passwordHash ? { passwordHash } : {}),
      },
      include: { wallet: true },
    });

    return NextResponse.json({
      ok: true,
      user: {
        id: updated.id,
        promoterId: updated.promoterId,
        referralCode: updated.referralCode,
        fullName: updated.fullName,
        email: updated.email,
        mobileNumber: updated.mobileNumber,
        whatsappNumber: updated.whatsappNumber,
        city: updated.city,
        country: updated.country,
        promoterType: updated.promoterType,
        preferredPaymentMethod: updated.preferredPaymentMethod,
        paymentAccountTitle: updated.paymentAccountTitle,
        paymentAccountNumber: updated.paymentAccountNumber,
        bankName: updated.bankName,
        socialLinks: updated.socialLinks,
        socialVerified: updated.socialVerified,
        emailVerified: updated.emailVerified,
      },
    });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to update profile." }, { status: 500 });
  }
}
