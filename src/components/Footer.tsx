"use client";

import Link from "next/link";
import { Globe, Layers, LayoutDashboard, ShieldCheck, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { ViewEarnLogo } from "@/components/ViewEarnLogo";

export function Footer() {
  const { locale, setLocale, t } = useLanguage();
  const isUr = locale === "ur";

  const linkCls =
    "group flex items-center justify-between gap-2 text-sm text-slate-100/90 hover:text-amber-300 transition-colors py-1";

  return (
    <footer className="relative overflow-hidden ve-hero text-slate-200 border-t border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-8">
        {/* 4 Frosted Glass Footer Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {/* Card 1: Brand Identity */}
          <div className="glass-card-step !min-h-0 p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <Link href="/" className="inline-block">
                <ViewEarnLogo variant="full" dark className="max-w-[195px]" />
              </Link>
              <p className="text-sm text-slate-100/90 leading-relaxed">
                {isUr
                  ? "سوشل میڈیا ویوز کو آمدنی میں بدلیں۔ ہر 10 لاکھ تصدیق شدہ ویوز پر 5,000 روپے۔ ایک بار کی Rs. 1,000 لائف ٹائم ممبرشپ۔"
                  : "Turn social media views into income. Earn Rs. 5,000 per 1 Million verified views with transparent PKR payouts via JazzCash, Easypaisa, and Bank Transfer."}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/15">
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 p-1 text-xs font-bold backdrop-blur-md">
                <Globe className="w-3.5 h-3.5 text-amber-300 ms-1.5" />
                <button
                  type="button"
                  onClick={() => setLocale("en")}
                  className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                    locale === "en" ? "bg-[#0A5CD6] text-white shadow-sm" : "text-slate-200 hover:text-white"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLocale("ur")}
                  className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                    locale === "ur" ? "bg-[#0A5CD6] text-white shadow-sm" : "text-slate-200 hover:text-white"
                  }`}
                >
                  اردو
                </button>
              </div>
              <p className="text-[11px] font-mono font-bold text-[#2EC13A]">
                <bdi dir="ltr">Rs. 5,000 / 1M</bdi>{" "}
                <span className="font-sans text-slate-200 font-medium">
                  {isUr ? "تصدیق شدہ ویوز" : "verified views"}
                </span>
              </p>
            </div>
          </div>

          {/* Card 2: Platform */}
          <div className="glass-card-step !min-h-0 p-6 flex flex-col">
            <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-white/15">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2D8CFF] to-[#0A5CD6] border border-blue-200/50 flex items-center justify-center shadow-md shrink-0">
                <Layers className="w-4 h-4 text-white" />
              </span>
              <h3 className="text-sm font-extrabold text-white tracking-wide">{t("footer.platform")}</h3>
            </div>
            <ul className="space-y-1.5 flex-1">
              {[
                { href: "/", label: t("nav.home") },
                { href: "/how-it-works", label: t("nav.howItWorks") },
                { href: "/calculator", label: t("nav.calculator") },
                { href: "/campaigns", label: t("nav.campaigns") },
                { href: "/for-brands", label: "For Brands" },
                { href: "/blog", label: "Guides & Blog" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls}>
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:text-amber-300 transition-opacity rtl:-scale-x-100 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 3: Member Portal */}
          <div className="glass-card-step !min-h-0 p-6 flex flex-col">
            <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-white/15">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2EC13A] to-[#1FA32A] border border-emerald-200/50 flex items-center justify-center shadow-md shrink-0">
                <LayoutDashboard className="w-4 h-4 text-white" />
              </span>
              <h3 className="text-sm font-extrabold text-white tracking-wide">{t("footer.portal")}</h3>
            </div>
            <ul className="space-y-1.5 flex-1">
              {[
                { href: "/join", label: "Join (Publisher / Advertiser)" },
                { href: "/register/advertiser", label: "Advertiser Registration" },
                { href: "/advertiser/dashboard", label: "Advertiser Dashboard" },
                { href: "/dashboard", label: t("portal.dashboard") },
                { href: "/promotion-center", label: t("portal.promoCenter") },
                { href: "/coaching", label: "Coaching Center" },
                { href: "/levels", label: "Creator Levels" },
                { href: "/wallet", label: t("portal.wallet") },
                { href: "/activate", label: "Activate Membership" },
                { href: "/admin", label: "Admin Panel" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls}>
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:text-amber-300 transition-opacity rtl:-scale-x-100 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 4: Support & Legal */}
          <div className="glass-card-step !min-h-0 p-6 flex flex-col">
            <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-white/15">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FFC83D] to-[#F5B316] border border-amber-200/60 flex items-center justify-center shadow-md shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#071B4D]" />
              </span>
              <h3 className="text-sm font-extrabold text-white tracking-wide">{t("footer.support")}</h3>
            </div>
            <ul className="space-y-1.5 flex-1">
              {[
                { href: "/faq", label: "FAQ & Glossary" },
                { href: "/verification-policy", label: "Verification Policy" },
                { href: "/transparency", label: "Transparency Center" },
                { href: "/about", label: "About ViewEarn" },
                { href: "/support", label: t("nav.support") },
                { href: "/terms", label: "Terms & Conditions" },
                { href: "/privacy", label: "Privacy Policy" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls}>
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:text-amber-300 transition-opacity rtl:-scale-x-100 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Glass Legal Bar */}
        <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md px-5 py-4 space-y-2 text-xs text-slate-200">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="font-semibold text-white">
              &copy; <bdi dir="ltr">{new Date().getFullYear()}</bdi> ViewEarn. All rights reserved.
            </p>
            <p className="text-amber-300 font-semibold text-center sm:text-end">
              {t("footer.disclaimer")}
            </p>
          </div>
          <p className="text-[11px] text-slate-300/80 text-center sm:text-start">
            {t("footer.trademark")}
          </p>
        </div>
      </div>
    </footer>
  );
}
