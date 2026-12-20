import { NextResponse } from "next/server";
import crypto from "crypto";

const OAUTH_COOKIE = "ve_oauth_pkce";

function base64Url(buf: Buffer): string {
  return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

export async function GET(req: Request) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const fwdHost = req.headers.get("x-forwarded-host") || req.headers.get("host");
  const fwdProto = req.headers.get("x-forwarded-proto") || "https";
  const reqOrigin = fwdHost && !fwdHost.includes("0.0.0.0") ? `${fwdProto}://${fwdHost}` : "https://viewearn.store";
  const appUrl = (process.env.NEXT_PUBLIC_APP_URL || reqOrigin).replace(/\/+$/, "");
  // Matches Google Cloud redirect_uris: ["https://viewearn.store/login"].
  // src/middleware.ts rewrites /login?code=...&state=... to /api/auth/google/callback automatically.
  const redirectUri = process.env.GOOGLE_REDIRECT_URI || `${appUrl}/login`;

  if (!clientId || !clientSecret) {
    return NextResponse.json({
      configured: false,
      redirectUri,
      message:
        "Google OAuth credentials are not set on Vercel yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in Vercel Project Settings → Environment Variables, then redeploy.",
    });
  }

  const state = base64Url(crypto.randomBytes(24));
  const codeVerifier = base64Url(crypto.randomBytes(32));
  const codeChallenge = base64Url(crypto.createHash("sha256").update(codeVerifier).digest());

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid email profile",
    state,
    code_challenge: codeChallenge,
    code_challenge_method: "S256",
    access_type: "offline",
    prompt: "select_account",
  });

  const res = NextResponse.json({
    configured: true,
    authUrl: `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`,
  });

  res.cookies.set(OAUTH_COOKIE, JSON.stringify({ state, codeVerifier, redirectUri }), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 600, // 10 minutes
  });

  return res;
}
