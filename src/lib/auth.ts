import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { prisma } from "./prisma";
import { CreatorLevel, PaymentMethod, PromoterType, UserRole, UserStatus, type Prisma } from "@prisma/client";

type UserWithWallet = Prisma.UserGetPayload<{ include: { wallet: true } }>;

const SESSION_COOKIE = "viewearn_session";
const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "viewearn-fallback-dev-secret-2026"
);

export interface SessionPayload {
  userId: string;
  email: string;
  role: UserRole;
  promoterId: string;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function createSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(SECRET);
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return {
      userId: String(payload.userId),
      email: String(payload.email),
      role: payload.role as UserRole,
      promoterId: String(payload.promoterId),
    };
  } catch {
    return null;
  }
}

export async function setSessionCookie(payload: SessionPayload) {
  const token = await createSessionToken(payload);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export async function getCurrentUser(): Promise<UserWithWallet | null> {
  const session = await getSession();
  if (!session) return null;

  if (process.env.DATABASE_URL) {
    try {
      const user = await prisma.user.findUnique({
        where: { id: session.userId },
        include: { wallet: true },
      });
      if (user) return user;
    } catch {
      // Fall through to stateless signed-session identity
    }
  }

  const now = new Date();
  return {
    id: session.userId,
    promoterId: session.promoterId,
    referralCode: session.promoterId,
    role: session.role,
    status: UserStatus.ACTIVE,
    fullName: session.role === UserRole.ADMIN ? "Super Admin" : session.email.split("@")[0],
    email: session.email,
    passwordHash: process.env.SUPER_ADMIN_PASSWORD_HASH || "",
    mobileNumber: "",
    whatsappNumber: "",
    city: "Pakistan",
    country: "Pakistan",
    promoterType: PromoterType.SOCIAL_MEDIA_PROMOTER,
    preferredPaymentMethod: PaymentMethod.JAZZCASH,
    paymentAccountTitle: null,
    paymentAccountNumber: null,
    bankName: null,
    socialLinks: {},
    socialVerified: true,
    creatorLevel: CreatorLevel.BEGINNER,
    preferredFormat: null,
    experienceSummary: null,
    portfolioUrl: null,
    emailVerified: true,
    otpCode: null,
    otpExpiresAt: null,
    resetToken: null,
    resetTokenExpiresAt: null,
    referredById: null,
    createdAt: now,
    updatedAt: now,
    wallet: null,
  };
}

export async function requireAuth() {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("UNAUTHORIZED");
  }
  if (user.status === "SUSPENDED") {
    throw new Error("SUSPENDED");
  }
  return user;
}

export async function requireAdmin() {
  const user = await requireAuth();
  if (user.role !== UserRole.ADMIN) {
    throw new Error("FORBIDDEN");
  }
  return user;
}

export function generateOtp(): string {
  return String(crypto.randomInt(100000, 999999));
}

export function generateCode(prefix: string, len = 6): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < len; i++) {
    out += chars[crypto.randomInt(0, chars.length)];
  }
  return `${prefix}${out}`;
}
