import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Noto_Nastaliq_Urdu, Noto_Naskh_Arabic } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { FloatingHelpWidget } from "@/components/FloatingHelpWidget";
import { JsonLd, SITE_URL, organizationSchema, websiteSchema } from "@/components/JsonLd";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoUrdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  variable: "--font-urdu",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoNaskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-naskh",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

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
    <html
      lang="en"
      dir="ltr"
      className={`${jakarta.variable} ${jetbrains.variable} ${notoUrdu.variable} ${notoNaskh.variable}`}
    >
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
