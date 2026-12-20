"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import {
  Wallet,
  Eye,
  Megaphone,
  Clock,
  ShieldCheck,
  TrendingUp,
  PlusCircle,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

interface MeUser {
  id: string;
  fullName: string;
  email: string;
  role: string;
  promoterId?: string;
}

export default function AdvertiserDashboardPage() {
  const { locale } = useLanguage();
  const isUr = locale === "ur";
  const [user, setUser] = useState<MeUser | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d?.user) setUser(d.user);
      })
      .catch(() => {});
  }, []);

  const kpis = [
    {
      label: isUr ? "دستیاب فنڈز" : "Available Funds",
      value: "Rs. 0",
      sub: isUr ? "نئی مہمات کے لیے" : "Ready for campaigns",
      icon: Wallet,
      color: "text-[#0A5CD6] bg-blue-50 border-blue-200",
    },
    {
      label: isUr ? "محفوظ شدہ بجٹ" : "Reserved Campaign Budget",
      value: "Rs. 0",
      sub: isUr ? "فعال مہمات میں" : "Locked in active ads",
      icon: ShieldCheck,
      color: "text-amber-700 bg-amber-50 border-amber-200",
    },
    {
      label: isUr ? "کل خرچ شدہ رقم" : "Total Spent",
      value: "Rs. 0",
      sub: isUr ? "تصدیق شدہ ویوز پر" : "Billed on verified views",
      icon: TrendingUp,
      color: "text-[#1FA32A] bg-emerald-50 border-emerald-200",
    },
    {
      label: isUr ? "تصدیق شدہ ویوز" : "Verified Views Delivered",
      value: "0",
      sub: isUr ? "جعلی ویوز شامل نہیں" : "Bot traffic excluded",
      icon: Eye,
      color: "text-indigo-700 bg-indigo-50 border-indigo-200",
    },
    {
      label: isUr ? "فعال مہمات" : "Active Campaigns",
      value: "0",
      sub: isUr ? "پبلشرز کو نظر آنے والی" : "Live to Publishers",
      icon: Megaphone,
      color: "text-[#0A5CD6] bg-blue-50 border-blue-200",
    },
    {
      label: isUr ? "منظوری کے منتظر" : "Pending Approvals",
      value: "0",
      sub: isUr ? "ایڈمن ریویو میں" : "Under admin review",
      icon: Clock,
      color: "text-slate-700 bg-slate-100 border-slate-200",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9FF]">
      <Navbar dark />

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 py-10 w-full space-y-8">
        {/* Welcome Header */}
        <div className="rounded-3xl ve-hero text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 border border-amber-300/40 text-amber-200">
              <Megaphone className="w-3.5 h-3.5" />
              {isUr ? "ایڈورٹائزر پورٹل" : "Advertiser Portal"}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              {user ? `Welcome, ${user.fullName}` : isUr ? "ایڈورٹائزر ڈیش بورڈ" : "Advertiser Dashboard"}
            </h1>
            <p className="text-sm text-slate-200 max-w-xl">
              {isUr
                ? "اپنی برانڈ مہمات کا انتظام کریں، صرف تصدیق شدہ ویوز کی ادائیگی کریں اور ریئل ٹائم کارکردگی دیکھیں۔"
                : "Launch campaigns, monitor verified views delivered by ViewEarn Publishers, and manage your transparent PKR spend ledger."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={`/activate?role=ADVERTISER${user?.email ? `&email=${encodeURIComponent(user.email)}` : ""}`}
              className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071B4D] font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              {isUr ? "Rs. 1,000 اکاؤنٹ فعال کریں" : "Activate Account (Rs. 1,000)"}
            </Link>
            <Link
              href="/campaigns"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              {isUr ? "مہمات دیکھیں" : "Browse Marketplace"}
            </Link>
          </div>
        </div>

        {/* Account Activation Notice */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-amber-950">
              <p className="font-bold">
                {isUr ? "مہم شروع کرنے سے پہلے اپنا اکاؤنٹ فعال کریں" : "Complete Your Rs. 1,000 Lifetime Activation"}
              </p>
              <p className="text-amber-900/80 mt-0.5">
                {isUr
                  ? "اپنا Rs. 1,000 ادائیگی کا اسکرین شاٹ اپ لوڈ کریں تاکہ ایڈمن آپ کے ایڈورٹائزر اکاؤنٹ کو فعال کر دے۔"
                  : "Upload your Rs. 1,000 payment screenshot linked to your registered email ID to unlock campaign creation and budget funding."}
              </p>
            </div>
          </div>
          <Link
            href={`/activate?role=ADVERTISER${user?.email ? `&email=${encodeURIComponent(user.email)}` : ""}`}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold whitespace-nowrap inline-flex items-center gap-1.5"
          >
            {isUr ? "پروف اپ لوڈ کریں" : "Upload Payment Proof"}
            <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
          </Link>
        </div>

        {/* 6 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-2xl bg-white border border-[#D9E3F5] p-5 shadow-sm flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#5B6B8C]">{k.label}</p>
                <p className="text-2xl font-extrabold text-[#071B4D]">{k.value}</p>
                <p className="text-[11px] text-slate-500">{k.sub}</p>
              </div>
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${k.color}`}>
                <k.icon className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>

        {/* Transparent Pricing Panel */}
        <div className="rounded-2xl bg-white border border-[#D9E3F5] p-6 sm:p-7 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-[#071B4D]">
                {isUr ? "شفاف ایڈورٹائزنگ ریٹ" : "Standard Transparent Pricing"}
              </h2>
              <p className="text-xs text-[#5B6B8C]">
                {isUr
                  ? "صرف حقیقی، تصدیق شدہ ویوز کا بل۔ بوٹ یا ڈپلیکیٹ ویوز کبھی چارج نہیں ہوتے۔"
                  : "Every Rs. 7,500 delivers 1,000,000 administrator-verified views across Pakistan."}
              </p>
            </div>
            <Link href="/for-brands" className="text-xs font-bold text-[#0A5CD6] hover:underline">
              Learn more for brands →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500 font-semibold">Campaign Charge</p>
              <p className="text-xl font-extrabold text-[#071B4D] mt-1">Rs. 7,500</p>
              <p className="text-[11px] text-slate-500">per 1M verified views</p>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
              <p className="text-xs text-emerald-800 font-semibold">Paid to Publishers</p>
              <p className="text-xl font-extrabold text-[#1FA32A] mt-1">Rs. 5,000</p>
              <p className="text-[11px] text-emerald-700">66.7% creator reward</p>
            </div>
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
              <p className="text-xs text-blue-800 font-semibold">Platform &amp; Verification</p>
              <p className="text-xl font-extrabold text-[#0A5CD6] mt-1">Rs. 2,500</p>
              <p className="text-[11px] text-blue-700">fraud screening &amp; support</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#1FA32A]" /> Auto-stop at target views</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#1FA32A]" /> Auto-pause on budget exhaustion</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#1FA32A]" /> Full verification proof ledger</span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
