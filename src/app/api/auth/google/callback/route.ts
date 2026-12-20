import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { generateCode, hashPassword, setSessionCookie } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";
import { PaymentMethod, PromoterType, UserRole, UserStatus } from "@prisma/client";

const OAUTH_COOKIE = "ve_oauth_pkce";

function getPublicOrigin(req: Request): string {
  const configured = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/+$/, "");
  if (configured && !configured.includes("0.0.0.0")) return configured;
  const fwdHost = req.headers.get("x-forwarded-host") || req.headers.get("host");
  const fwdProto = req.headers.get("x-forwarded-proto") || "https";
  if (fwdHost && !fwdHost.includes("0.0.0.0")) return `${fwdProto}://${fwdHost}`;
  return "https://viewearn.store";
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const publicOrigin = getPublicOrigin(req);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const errorParam = url.searchParams.get("error");
  const loginUrl = new URL("/login", publicOrigin);

  if (errorParam) {
    loginUrl.searchParams.set("error", "google_cancelled");
    return NextResponse.redirect(loginUrl);
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    loginUrl.searchParams.set("error", "google_not_configured");
    return NextResponse.redirect(loginUrl);
  }

  const cookieStore = await cookies();
  const raw = cookieStore.get(OAUTH_COOKIE)?.value;
  cookieStore.set(OAUTH_COOKIE, "", { path: "/", maxAge: 0 });

  if (!raw || !code || !state) {
    loginUrl.searchParams.set("error", "google_invalid_state");
    return NextResponse.redirect(loginUrl);
  }

  let stored: { state: string; codeVerifier: string; redirectUri: string };
  try {
    stored = JSON.parse(raw);
  } catch {
    loginUrl.searchParams.set("error", "google_invalid_state");
    return NextResponse.redirect(loginUrl);
  }

  if (stored.state !== state) {
    loginUrl.searchParams.set("error", "google_state_mismatch");
    return NextResponse.redirect(loginUrl);
  }

  try {
    // 1. Exchange authorization code + PKCE verifier for tokens
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: stored.redirectUri,
        grant_type: "authorization_code",
        code_verifier: stored.codeVerifier,
      }),
    });

    if (!tokenRes.ok) {
      loginUrl.searchParams.set("error", "google_token_exchange_failed");
      return NextResponse.redirect(loginUrl);
    }

    const tokenData = await tokenRes.json();
    const accessToken = String(tokenData.access_token || "");
    if (!accessToken) {
      loginUrl.searchParams.set("error", "google_missing_token");
      return NextResponse.redirect(loginUrl);
    }

    // 2. Fetch verified Google profile (openid email profile)
    const profileRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!profileRes.ok) {
      loginUrl.searchParams.set("error", "google_profile_failed");
      return NextResponse.redirect(loginUrl);
    }

    const profile = (await profileRes.json()) as {
      sub: string;
      email: string;
      email_verified?: boolean;
      name?: string;
    };

    if (!profile.email || !profile.email_verified) {
      loginUrl.searchParams.set("error", "google_email_unverified");
      return NextResponse.redirect(loginUrl);
    }

    const email = profile.email.toLowerCase().trim();
    const fullName = (profile.name || email.split("@")[0]).slice(0, 100);
    const isAdminEmail =
      email === (process.env.ADMIN_EMAIL || "llre.uae@gmail.com").toLowerCase().trim();

    // 3. Find existing user or create promoter account in PostgreSQL when DATABASE_URL is configured
    let user: {
      id: string;
      email: string;
      role: UserRole;
      promoterId: string;
      status: UserStatus;
    } | null = null;
    let isNewUser = false;
    let dbAvailable = Boolean(process.env.DATABASE_URL);

    if (dbAvailable) {
      try {
        user = await prisma.user.findUnique({ where: { email } });

        if (!user) {
          isNewUser = true;
          const randomPass = crypto.randomBytes(24).toString("base64url");
          const passwordHash = await hashPassword(randomPass);
          user = await prisma.$transaction(async (tx) => {
            const created = await tx.user.create({
              data: {
                promoterId: generateCode("VE-", 6),
                referralCode: generateCode("PROMO", 5),
                role: UserRole.PROMOTER,
                status: UserStatus.ACTIVE,
                fullName,
                email,
                passwordHash,
                mobileNumber: "",
                whatsappNumber: "",
                city: "",
                country: "Pakistan",
                promoterType: PromoterType.SOCIAL_MEDIA_PROMOTER,
                preferredPaymentMethod: PaymentMethod.JAZZCASH,
                emailVerified: true,
                wallet: { create: {} },
              },
            });
            await tx.authIdentity.create({
              data: {
                userId: created.id,
                provider: "google",
                providerUserId: profile.sub,
                email,
              },
            });
            return created;
          });
        } else {
          const existingIdentity = await prisma.authIdentity.findUnique({
            where: { provider_providerUserId: { provider: "google", providerUserId: profile.sub } },
          });
          if (!existingIdentity) {
            await prisma.authIdentity.create({
              data: {
                userId: user.id,
                provider: "google",
                providerUserId: profile.sub,
                email,
              },
            });
          }
        }
      } catch (dbErr) {
        console.warn("Google OAuth DB unavailable, falling back to signed session:", dbErr);
        dbAvailable = false;
        user = null;
      }
    }

    if (!user) {
      // Graceful stateless signed session while PostgreSQL DATABASE_URL is not connected yet
      await setSessionCookie({
        userId: `google:${profile.sub}`,
        email,
        role: isAdminEmail ? UserRole.ADMIN : UserRole.PROMOTER,
        promoterId: isAdminEmail ? "VE-ADMIN-01" : `VE-${profile.sub.slice(-6).toUpperCase()}`,
      });
      const fallbackDest = new URL(isAdminEmail ? "/admin" : "/dashboard", publicOrigin);
      return NextResponse.redirect(fallbackDest);
    }

    if (user.status === UserStatus.SUSPENDED) {
      loginUrl.searchParams.set("error", "account_suspended");
      return NextResponse.redirect(loginUrl);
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
      action: isNewUser ? "GOOGLE_REGISTER" : "GOOGLE_LOGIN",
      entityType: "User",
      entityId: user.id,
      details: { provider: "google" },
    });

    const dest = new URL(
      isNewUser ? "/activate" : user.role === "ADMIN" ? "/admin" : "/dashboard",
      publicOrigin
    );
    return NextResponse.redirect(dest);
  } catch (err) {
    console.error("Google OAuth callback error:", err);
    loginUrl.searchParams.set("error", "google_callback_error");
    return NextResponse.redirect(loginUrl);
  }
}
