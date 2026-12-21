import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { verifyPassword, setSessionCookie } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { recordAuditLog } from "@/lib/audit";
import { UserRole } from "@prisma/client";

const loginSchema = z.object({
  email: z.string().email().transform((v) => v.toLowerCase().trim()),
  password: z.string().min(1, "Password is required"),
});

async function trySuperAdminEnvLogin(email: string, password: string) {
  const adminEmail = (process.env.SUPER_ADMIN_EMAIL || "llre.uae@gmail.com").toLowerCase().trim();
  const adminHash = process.env.SUPER_ADMIN_PASSWORD_HASH || "";
  if (!adminHash || email !== adminEmail) return null;

  const ok = await verifyPassword(password, adminHash);
  if (!ok) return null;

  const adminUser = {
    id: "super-admin-env",
    promoterId: "VE-ADMIN-001",
    referralCode: "VE-ADMIN-001",
    fullName: "Super Admin",
    email: adminEmail,
    role: UserRole.ADMIN,
    emailVerified: true,
  };

  await setSessionCookie({
    userId: adminUser.id,
    email: adminUser.email,
    role: adminUser.role,
    promoterId: adminUser.promoterId,
  });

  return adminUser;
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const rl = checkRateLimit(`login:${ip}`, 20, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many login attempts. Please wait a minute." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid email or password format." }, { status: 400 });
    }

    if (process.env.DATABASE_URL) {
      try {
        const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
        if (user) {
          if (user.status === "SUSPENDED") {
            return NextResponse.json(
              { error: "Your account has been suspended. Please contact ViewEarn support." },
              { status: 403 }
            );
          }

          const valid = await verifyPassword(parsed.data.password, user.passwordHash);
          if (!valid) {
            return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
          }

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
            action: "USER_LOGIN",
            entityType: "User",
            entityId: user.id,
            ipAddress: ip,
          });

          return NextResponse.json({
            user: {
              id: user.id,
              promoterId: user.promoterId,
              referralCode: user.referralCode,
              fullName: user.fullName,
              email: user.email,
              role: user.role,
              emailVerified: user.emailVerified,
            },
          });
        }
      } catch (dbErr) {
        console.warn("Login DB unavailable, checking env admin fallback:", dbErr);
      }
    }

    const envAdmin = await trySuperAdminEnvLogin(parsed.data.email, parsed.data.password);
    if (envAdmin) {
      return NextResponse.json({ user: envAdmin });
    }

    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}
