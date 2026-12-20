import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://viewearn.store";

const DISALLOWED = [
  "/api/",
  "/dashboard",
  "/wallet",
  "/withdrawals",
  "/submissions",
  "/submit-post",
  "/earnings",
  "/profile",
  "/referrals",
  "/promotion-center",
  "/advertiser",
  "/advertiser/",
  "/admin",
  "/admin/",
  "/login",
  "/forgot-password",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOWED },
      // Explicitly allow reputable search & AI answer crawlers on public content only
      { userAgent: "Googlebot", allow: "/", disallow: DISALLOWED },
      { userAgent: "Bingbot", allow: "/", disallow: DISALLOWED },
      { userAgent: "OAI-SearchBot", allow: "/", disallow: DISALLOWED },
      { userAgent: "GPTBot", allow: "/", disallow: DISALLOWED },
      { userAgent: "PerplexityBot", allow: "/", disallow: DISALLOWED },
      { userAgent: "ClaudeBot", allow: "/", disallow: DISALLOWED },
      { userAgent: "Google-Extended", allow: "/", disallow: DISALLOWED },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
