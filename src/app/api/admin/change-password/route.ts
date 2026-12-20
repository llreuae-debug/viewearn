import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin, setSessionCookie } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";

const schema = z.object({
  currentPassword: z.string().min(1, "Current password is required."),
  newPassword: z
    .string()
    .min(12, "New password must be at least 12 characters.")
    .regex(/[A-Z]/, "Include at least one uppercase letter.")
    .regex(/[a-z]/, "Include at least one lowercase letter.")
    .regex(/[0-9]/, "Include at least one number.")
    .regex(/[^A-Za-z0-9]/, "Include at least one symbol."),
  confirmPassword: z.string().min(1),
});

export async function POST(req: Request) {
  try {
    const admin = await requireAdmin();
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid password input." },
        { status: 400 }
      );
    }

    const { currentPassword, newPassword, confirmPassword } = parsed.data;
    if (newPassword !== confirmPassword) {
      return NextResponse.json({ error: "New passwords do not match." }, { status: 400 });
    }
    if (newPassword.toLowerCase().includes(admin.email.split("@")[0].toLowerCase())) {
      return NextResponse.json(
        { error: "New password cannot contain your email name." },
        { status: 400 }
      );
    }

    const currentValid = await bcrypt.compare(currentPassword, admin.passwordHash);
    if (!currentValid) {
      return NextResponse.json({ error: "Current password is incorrect." }, { status: 400 });
    }

    // Check against current password and last 5 password history records
    const history = await prisma.adminPasswordHistory.findMany({
      where: { adminId: admin.id },
      orderBy: { changedAt: "desc" },
      take: 5,
    });
    for (const h of [{ passwordHash: admin.passwordHash }, ...history]) {
      if (await bcrypt.compare(newPassword, h.passwordHash)) {
        return NextResponse.json(
          { error: "Cannot reuse any of your last 5 passwords." },
          { status: 400 }
        );
      }
    }

    const newHash = await bcrypt.hash(newPassword, 12);

    await prisma.$transaction([
      prisma.adminPasswordHistory.create({
        data: { adminId: admin.id, passwordHash: admin.passwordHash },
      }),
      prisma.user.update({
        where: { id: admin.id },
        data: { passwordHash: newHash },
      }),
    ]);

    await setSessionCookie({
      userId: admin.id,
      email: admin.email,
      role: admin.role,
      promoterId: admin.promoterId,
    });

    await recordAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "ADMIN_CHANGE_PASSWORD",
      entityType: "User",
      entityId: admin.id,
      details: { note: "Admin password updated with history check & session reissue." },
    });

    return NextResponse.json({
      ok: true,
      message: "Password changed successfully. Your session has been refreshed.",
    });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    return NextResponse.json({ error: "Could not change password." }, { status: 500 });
  }
}
