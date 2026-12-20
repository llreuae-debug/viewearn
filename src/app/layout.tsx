import type { Metadata } from "next";
import { LanguageProvider } from "@/components/LanguageProvider";
import { FloatingHelpWidget } from "@/components/FloatingHelpWidget";
import { JsonLd, SITE_URL, organizationSchema, websiteSchema } from "@/components/JsonLd";
import "./globals.css";

export const viewport = {
  themeColor: "#0B2A6F",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ViewEarn — Turn Social Media Views into Income | Pakistan",
    template: "%s | ViewEarn",
  },
  description:
    "Join ViewEarn with a one-time Rs. 1,000 lifetime membership. Download approved videos, share on TikTok, Instagram Reels, Facebook, or YouTube, and earn Rs. 5,000 per 1 Million verified views.",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  keywords: [
    "ViewEarn",
    "social media promoter Pakistan",
    "earn money online Pakistan",
    "TikTok earning Pakistan",
    "Instagram Reels earning",
    "YouTube Shorts earning Pakistan",
    "affiliate marketing Pakistan",
    "JazzCash earning",
    "Easypaisa earning",
    "آن لائن کمائی پاکستان",
    "ویڈیو شیئر کر کے پیسے کمائیں",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "en-PK": "/",
      "ur-PK": "/?lang=ur",
      "x-default": "/",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    alternateLocale: ["ur_PK"],
    url: SITE_URL,
    siteName: "ViewEarn",
    title: "ViewEarn — Promote Content. Generate Views. Earn Real Money.",
    description:
      "Earn Rs. 5,000 per 1 Million verified views by promoting approved brand videos across TikTok, Instagram Reels, Facebook & YouTube.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ViewEarn — Promote. Get Views. Earn Money." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ViewEarn — Promote. Get Views. Earn Money.",
    description:
      "Pakistan's transparent social media promoter network. Earn Rs. 5,000 per 1M verified views. Withdraw via JazzCash, Easypaisa & Bank.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" data-intro-enabled="true" data-intro-days="7" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;var q=new URLSearchParams(location.search);var c=navigator.connection||{};var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;var slow=c.saveData||/^(slow-)?2g$/.test(c.effectiveType||"");var fromSearch=false;try{if(document.referrer){fromSearch=/(^|\\.)(google|bing|yahoo|duckduckgo|yandex)\\./.test(new URL(document.referrer).hostname);}}catch(e){}var isHome=/^\\/(en|ur)?\\/?$/.test(location.pathname);var loggedIn=document.cookie.indexOf("ve_session=")>-1;var last=Number(localStorage.getItem("ve_intro_seen_v1")||0);var days=Number(d.dataset.introDays||7);var recent=last&&Date.now()-last<days*864e5;if(isHome&&!reduced&&!slow&&!fromSearch&&!loggedIn&&!recent&&!q.has("nointro")&&d.dataset.introEnabled!=="false"){d.setAttribute("data-intro","pending");}}catch(e){}})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Noto+Naskh+Arabic:wght@400;500;600;700&family=Noto+Nastaliq+Urdu:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-[family-name:var(--font-jakarta)] bg-[#F6F8FC] text-[#0F172A] min-h-screen antialiased transition-colors">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <LanguageProvider>
          {children}
          <FloatingHelpWidget />
        </LanguageProvider>
      </body>
    </html>
  );
}
