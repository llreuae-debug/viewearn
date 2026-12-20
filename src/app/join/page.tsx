"use client";

import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ViewEarnLogo } from "@/components/ViewEarnLogo";
import { useLanguage } from "@/components/LanguageProvider";
import {
  CheckCircle2,
  ArrowUpRight,
  ShieldCheck,
  Megaphone,
  TrendingUp,
  BadgeDollarSign,
} from "lucide-react";

export default function JoinPage() {
  const { locale } = useLanguage();
  const isUr = locale === "ur";

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9FF]">
      <Navbar dark />

      <main className="flex-1">
        {/* Hero Header */}
        <section className="ve-hero text-white py-12 sm:py-16 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="flex justify-center">
              <ViewEarnLogo variant="full" dark className="max-w-[200px]" />
            </div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-400/20 border border-amber-300/45 text-amber-200">
              <ShieldCheck className="w-4 h-4 text-amber-300" />
              {isUr ? (
                <span>
                  ہر اکاؤنٹ کے لیے ایک بار کی <bdi dir="ltr">Rs. 1,000</bdi> لائف ٹائم رجسٹریشن فیس · کوئی ماہانہ چارج نہیں
                </span>
              ) : (
                <span>One-time Rs. 1,000 lifetime registration fee for each account · No monthly fees</span>
              )}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {isUr ? "ویو ارن پر اپنا کردار منتخب کریں" : "Choose How You Use ViewEarn"}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto">
              {isUr
                ? "چاہے آپ اشتہارات شیئر کر کے کمانا چاہتے ہوں یا اپنے کاروبار کی مہم چلانا چاہتے ہوں، صحیح اکاؤنٹ کا انتخاب کریں۔"
                : "One two-sided marketplace connecting verified social media Publishers with brands and Advertisers across Pakistan."}
            </p>
          </div>
        </section>

        {/* Dual Role Cards */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 -mt-8 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Publisher Card */}
            <div className="rounded-3xl bg-white border-2 border-[#0A5CD6]/20 hover:border-[#0A5CD6] shadow-lg p-7 sm:p-8 flex flex-col justify-between transition-all space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#0A5CD6]">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 mb-2">
                    {isUr ? "کمانے والے ممبرز" : "EARN FROM VIEWS"}
                  </span>
                  <h2 className="text-2xl font-extrabold text-[#071B4D]">
                    {isUr ? "میں پبلشر ہوں" : "I'm a Publisher"}
                  </h2>
                  <p className="text-sm text-[#5B6B8C] mt-1.5 leading-relaxed">
                    {isUr
                      ? "منظور شدہ ویڈیوز اور اشتہارات اپنے سوشل میڈیا اکاؤنٹس پر شیئر کریں، لنک جمع کروائیں اور تصدیق شدہ ویوز پر کمائی کریں۔"
                      : "Download approved brand videos, publish them on TikTok, Instagram, Facebook, or YouTube, submit your post link, and earn Rs. 5,000 per 1M verified views."}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-100 flex items-center justify-between text-xs font-bold text-[#071B4D]">
                  <span>{isUr ? "معیاری شرح" : "Standard Publisher Rate"}</span>
                  <span className="text-[#1FA32A]">
                    <bdi dir="ltr">Rs. 5,000 / 1M</bdi> {isUr ? "ویوز" : "views"}
                  </span>
                </div>

                <ul className="space-y-2.5 text-sm text-slate-700">
                  {(isUr
                    ? [
                        "پروموشن سینٹر سے HD ویڈیوز اور کیپشنز ڈاؤن لوڈ کریں",
                        "ہر پوسٹ کے تصدیق شدہ ویوز پر شفاف PKR کمائی",
                        "ہر مہینے کی 1 اور 15 تاریخ کو جاز کیش، ایزی پیسہ یا بینک ادائیگی",
                        "ذاتی ریفرل لنک اور مکمل ڈیش بورڈ",
                      ]
                    : [
                        "Download HD videos, reels & captions from Promotion Center",
                        "Earn proportional PKR payouts on every verified view",
                        "Scheduled payouts on the 1st & 15th via JazzCash, Easypaisa & Bank",
                        "Unique referral link & transparent verification ledger",
                      ]
                  ).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#1FA32A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5 pt-2">
                <Link
                  href="/register"
                  className="cta-primary w-full py-3.5 text-sm sm:text-base inline-flex items-center justify-center gap-2"
                >
                  <span>
                    {isUr ? (
                      <>بطور پبلشر شامل ہوں — <bdi dir="ltr">Rs. 1,000</bdi></>
                    ) : (
                      "Join as a Publisher — Rs. 1,000"
                    )}
                  </span>
                  <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                </Link>
                <p className="text-[11px] text-center text-slate-500">
                  {isUr ? "ایک بار کی لائف ٹائم رجسٹریشن فیس (واپس نہیں ہوگی)" : "One-time lifetime registration fee · No monthly renewal"}
                </p>
              </div>
            </div>

            {/* Advertiser Card */}
            <div className="rounded-3xl bg-[#071B4D] text-white border-2 border-amber-400/35 hover:border-amber-400 shadow-lg p-7 sm:p-8 flex flex-col justify-between transition-all space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-400/15 border border-amber-300/35 flex items-center justify-center text-amber-300">
                  <Megaphone className="w-6 h-6" />
                </div>
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-400/20 text-amber-300 border border-amber-300/35 mb-2">
                    {isUr ? "برانڈز اور کاروبار" : "BRANDS & BUSINESSES"}
                  </span>
                  <h2 className="text-2xl font-extrabold text-white">
                    {isUr ? "میں ایڈورٹائزر ہوں" : "I'm an Advertiser"}
                  </h2>
                  <p className="text-sm text-slate-200 mt-1.5 leading-relaxed">
                    {isUr
                      ? "اپنے برانڈ کی ویڈیوز اپ لوڈ کریں، بجٹ مقرر کریں اور حقیقی پبلشرز کے ذریعے تصدیق شدہ ویوز حاصل کریں۔"
                      : "Upload your promotional videos, set your campaign budget, and pay only for real, administrator-verified views delivered by our Publisher network."}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-200">{isUr ? "معیاری مہم ریٹ" : "Standard Campaign Rate"}</span>
                  <span className="text-amber-300">
                    <bdi dir="ltr">Rs. 7,500 / 1M</bdi> {isUr ? "ویوز" : "views"}
                  </span>
                </div>

                <ul className="space-y-2.5 text-sm text-slate-200">
                  {(isUr
                    ? [
                        "اپنے ویڈیو اشتہارات، ہیش ٹیگز اور مہم کے اصول اپ لوڈ کریں",
                        "صرف تصدیق شدہ ویوز کے لیے ادائیگی کریں (بوٹ ویوز پر کوئی چارج نہیں)",
                        "ٹارگٹ ویوز یا بجٹ مکمل ہوتے ہی مہم خودکار رک جائے گی",
                        "مکمل ایڈورٹائزر ڈیش بورڈ اور کارکردگی کی رپورٹس",
                      ]
                    : [
                        "Upload brand videos, captions, hashtags & platform rules",
                        "Pay strictly for verified views — zero charge for bot traffic",
                        "Auto-stop campaigns the moment target views or budget hit",
                        "Dedicated Advertiser Dashboard & transparent spend ledger",
                      ]
                  ).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5 pt-2">
                <Link
                  href="/register/advertiser"
                  className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071B4D] font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors shadow-lg"
                >
                  <span>
                    {isUr ? (
                      <>بطور ایڈورٹائزر شامل ہوں — <bdi dir="ltr">Rs. 1,000</bdi></>
                    ) : (
                      "Join as an Advertiser — Rs. 1,000"
                    )}
                  </span>
                  <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                </Link>
                <p className="text-[11px] text-center text-slate-300">
                  {isUr ? "ایک بار کی لائف ٹائم رجسٹریشن فیس (مہم کا بجٹ علیحدہ ہے)" : "One-time lifetime registration fee · Campaign budgets funded separately"}
                </p>
              </div>
            </div>
          </div>

          {/* Transparent Pricing & Login Bar */}
          <div className="mt-8 rounded-2xl bg-white border border-[#D9E3F5] p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shrink-0">
                <BadgeDollarSign className="w-5 h-5" />
              </div>
              <div className="text-xs sm:text-sm text-slate-600 space-y-0.5">
                <p className="font-bold text-[#071B4D]">
                  {isUr ? "شفاف مارکیٹ پلیس ماڈل" : "Transparent Fee & Pricing Disclosure"}
                </p>
                <p>
                  {isUr
                    ? "Rs. 1,000 کی فیس صرف اکاؤنٹ کی تصدیق اور لائف ٹائم رسائی کے لیے ہے۔ یہ کوئی سرمایہ کاری یا آمدنی کی گارنٹی نہیں ہے۔"
                    : "The Rs. 1,000 fee is a one-time registration fee, not an investment or earnings guarantee. Standard campaigns charge Rs. 7,500 per 1M verified views (Rs. 5,000 to Publishers, Rs. 2,500 platform margin)."}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/api/auth/google"
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-[#071B4D] hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                {isUr ? "Google کے ساتھ جاری رکھیں" : "Continue with Google"}
              </Link>
              <Link
                href="/login"
                className="px-4 py-2.5 rounded-xl bg-[#0A5CD6] text-white text-xs font-bold hover:bg-blue-700 transition-colors whitespace-nowrap"
              >
                {isUr ? "لاگ ان کریں" : "Member Login"}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
