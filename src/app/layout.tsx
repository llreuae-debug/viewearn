import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Noto_Nastaliq_Urdu, Noto_Naskh_Arabic } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { FloatingHelpWidget } from "@/components/FloatingHelpWidget";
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

export const metadata: Metadata = {
  title: "ViewEarn — Promote. Get Views. Earn Money.",
  description:
    "Pakistan's bilingual (English & Urdu) social media promoter & affiliate earning platform. Download approved brand videos, publish on TikTok, Instagram Reels, Facebook, and YouTube, and earn Rs. 5,000 per 1 Million verified views.",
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
        <LanguageProvider>
          {children}
          <FloatingHelpWidget />
        </LanguageProvider>
      </body>
    </html>
  );
}
