"use client";

import Link from "next/link";
import { Globe } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { ViewEarnLogo } from "@/components/ViewEarnLogo";

export function Footer() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <footer className="bg-[#071B4D] text-slate-300 border-t border-amber-400/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="inline-block">
              <ViewEarnLogo variant="full" dark className="max-w-[210px]" />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed">
              {locale === "ur"
                ? "سوشل میڈیا ویوز کو آمدنی میں بدلیں۔ ہر 10 لاکھ تصدیق شدہ ویوز پر 5,000 روپے۔ ایک بار کی Rs. 1,000 لائف ٹائم ممبرشپ۔"
                : "Turn social media views into income. Earn Rs. 5,000 per 1 Million verified views with transparent PKR payouts via JazzCash, Easypaisa, and Bank Transfer."}
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 p-1 text-xs font-bold">
              <Globe className="w-3.5 h-3.5 text-slate-400 ms-1.5" />
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`px-2.5 py-1 rounded cursor-pointer ${locale === "en" ? "bg-[#0A5CD6] text-white" : "text-slate-300"}`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLocale("ur")}
                className={`px-2.5 py-1 rounded cursor-pointer ${locale === "ur" ? "bg-[#0A5CD6] text-white" : "text-slate-300"}`}
              >
                اردو
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-amber-300 mb-4">{t("footer.platform")}</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">{t("nav.home")}</Link></li>
              <li><Link href="/how-it-works" className="hover:text-white transition-colors">{t("nav.howItWorks")}</Link></li>
              <li><Link href="/calculator" className="hover:text-white transition-colors">{t("nav.calculator")}</Link></li>
              <li><Link href="/campaigns" className="hover:text-white transition-colors">{t("nav.campaigns")}</Link></li>
              <li><Link href="/for-brands" className="hover:text-white transition-colors">For Brands</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Guides &amp; Blog</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-amber-300 mb-4">{t("footer.portal")}</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/join" className="hover:text-white transition-colors">Join (Publisher / Advertiser)</Link></li>
              <li><Link href="/register/advertiser" className="hover:text-white transition-colors">Advertiser Registration</Link></li>
              <li><Link href="/advertiser/dashboard" className="hover:text-white transition-colors">Advertiser Dashboard</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition-colors">{t("portal.dashboard")}</Link></li>
              <li><Link href="/promotion-center" className="hover:text-white transition-colors">{t("portal.promoCenter")}</Link></li>
              <li><Link href="/wallet" className="hover:text-white transition-colors">{t("portal.wallet")}</Link></li>
              <li><Link href="/activate" className="hover:text-white transition-colors">Activate Membership</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-amber-300 mb-4">{t("footer.support")}</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ &amp; Glossary</Link></li>
              <li><Link href="/verification-policy" className="hover:text-white transition-colors">Verification Policy</Link></li>
              <li><Link href="/transparency" className="hover:text-white transition-colors">Transparency Center</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About ViewEarn</Link></li>
              <li><Link href="/support" className="hover:text-white transition-colors">{t("nav.support")}</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 space-y-2 text-xs text-slate-400">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>&copy; <bdi dir="ltr">{new Date().getFullYear()}</bdi> ViewEarn. All rights reserved.</p>
            <p className="text-amber-300/90 font-medium">{t("footer.disclaimer")}</p>
          </div>
          <p className="text-[11px] text-slate-500 text-center sm:text-start">{t("footer.trademark")}</p>
        </div>
      </div>
    </footer>
  );
}
