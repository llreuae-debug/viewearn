"use client";

import Link from "next/link";
import { Play, Globe } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <footer className="bg-[#0B1B3A] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center">
                <Play className="w-4 h-4 text-white fill-white" />
              </span>
              <div>
                <span className="font-extrabold text-lg text-white block leading-none">{t("brand.name")}</span>
                <span className="text-[11px] text-slate-400">{t("brand.tagline")}</span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              {locale === "ur"
                ? "پاکستان کا شفاف سوشل میڈیا پروموٹر اور ایفیلی ایٹ نیٹ ورک۔ ہر 10 لاکھ تصدیق شدہ ویوز پر 5,000 روپے کمائیں۔"
                : "Pakistan's transparent social media promoter & affiliate distribution network. Companies pay for genuine reach; promoters earn Rs. 5,000 per 1 Million verified views."}
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 p-1 text-xs font-bold">
              <Globe className="w-3.5 h-3.5 text-slate-400 ms-1.5" />
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`px-2.5 py-1 rounded cursor-pointer ${locale === "en" ? "bg-blue-600 text-white" : "text-slate-300"}`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLocale("ur")}
                className={`px-2.5 py-1 rounded cursor-pointer ${locale === "ur" ? "bg-blue-600 text-white" : "text-slate-300"}`}
              >
                اردو
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Platform</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">{t("nav.home")}</Link></li>
              <li><Link href="/how-it-works" className="hover:text-white transition-colors">{t("nav.howItWorks")}</Link></li>
              <li><Link href="/calculator" className="hover:text-white transition-colors">Earning Calculator</Link></li>
              <li><Link href="/campaigns" className="hover:text-white transition-colors">{t("nav.campaigns")}</Link></li>
              <li><Link href="/for-brands" className="hover:text-white transition-colors">For Brands</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Guides &amp; Blog</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">{t("nav.portal")}</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/dashboard" className="hover:text-white transition-colors">{t("portal.dashboard")}</Link></li>
              <li><Link href="/promotion-center" className="hover:text-white transition-colors">{t("portal.promoCenter")}</Link></li>
              <li><Link href="/submit-post" className="hover:text-white transition-colors">{t("portal.submitPost")}</Link></li>
              <li><Link href="/wallet" className="hover:text-white transition-colors">{t("portal.wallet")}</Link></li>
              <li><Link href="/referrals" className="hover:text-white transition-colors">{t("portal.referrals")}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">{t("nav.support")}</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ &amp; Glossary</Link></li>
              <li><Link href="/verification-policy" className="hover:text-white transition-colors">Verification Policy</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About ViewEarn</Link></li>
              <li><Link href="/support" className="hover:text-white transition-colors">{t("nav.support")}</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li className="pt-2 text-xs text-slate-400">Payouts: JazzCash · Easypaisa · Bank Transfer (PKR)</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} ViewEarn Pakistan. All rights reserved.</p>
          <p>{t("calc.verifiedOnly")}</p>
        </div>
      </div>
    </footer>
  );
}
