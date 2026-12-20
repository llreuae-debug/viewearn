import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  // Forward Google OAuth callback when redirect_uri is registered as /login or /
  if (
    (pathname === "/" || pathname === "/login") &&
    searchParams.has("state") &&
    (searchParams.has("code") || searchParams.has("error"))
  ) {
    const callbackUrl = new URL("/api/auth/google/callback", req.url);
    callbackUrl.search = req.nextUrl.search;
    return NextResponse.rewrite(callbackUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login"],
};
