import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://viewearn.store";

const PUBLIC_ROUTES: {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}[] = [
  { path: "", priority: 1.0, changeFrequency: "daily" },
  { path: "/how-it-works", priority: 0.9, changeFrequency: "weekly" },
  { path: "/calculator", priority: 0.9, changeFrequency: "weekly" },
  { path: "/campaigns", priority: 0.85, changeFrequency: "daily" },
  { path: "/coaching", priority: 0.85, changeFrequency: "weekly" },
  { path: "/levels", priority: 0.8, changeFrequency: "monthly" },
  { path: "/transparency", priority: 0.85, changeFrequency: "monthly" },
  { path: "/join", priority: 0.85, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.85, changeFrequency: "weekly" },
  { path: "/verification-policy", priority: 0.8, changeFrequency: "monthly" },
  { path: "/for-brands", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { path: "/support", priority: 0.65, changeFrequency: "monthly" },
  { path: "/register", priority: 0.75, changeFrequency: "monthly" },
  { path: "/register/advertiser", priority: 0.75, changeFrequency: "monthly" },
  { path: "/terms", priority: 0.4, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.4, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PUBLIC_ROUTES.map((route) => {
    const url = `${SITE_URL}${route.path}`;
    return {
      url,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: {
          "en-PK": url,
          "ur-PK": `${url}?lang=ur`,
          "x-default": url,
        },
      },
    };
  });
}
