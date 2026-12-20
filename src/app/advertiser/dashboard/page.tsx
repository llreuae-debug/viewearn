"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CopyIdBadge } from "@/components/CopyIdBadge";
import { CalcInfoButton } from "@/components/CalcInfoButton";
import { useLanguage } from "@/components/LanguageProvider";
import { type AdPostItem } from "@/lib/marketplace";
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
  Search,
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
  const [adPosts, setAdPosts] = useState<AdPostItem[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d?.user) setUser(d.user);
      })
      .catch(() => {});

    fetch("/api/ads/lookup")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.adPosts)) setAdPosts(d.adPosts);
      })
      .catch(() => {});
  }, []);

  const filtered = adPosts.filter((a) => {
    const q = search.trim().toUpperCase();
    if (!q) return true;
    return (
      a.displayId.toUpperCase().includes(q) ||
      a.advertiserId.toUpperCase().includes(q) ||
      a.title.toUpperCase().includes(q)
    );
  });

  const totalPrepaid = adPosts.reduce((s, a) => s + a.prepaidPkr, 0);
  const totalUsed = adPosts.reduce((s, a) => s + a.usedPkr, 0);
  const totalLiveViews = adPosts.reduce((s, a) => s + a.deliveredLiveViews, 0);
  const activeCount = adPosts.filter((a) => a.status === "LIVE").length;

  const kpis = [
    {
      label: isUr ? "دستیاب فنڈز" : "Available Funds",
      value: "Rs. 0",
      sub: isUr ? "نئی مہمات کے لیے" : "Wallet ready for prepay",
      icon: Wallet,
      color: "text-[#0A5CD6] bg-blue-50 border-blue-200",
    },
    {
      label: isUr ? "پیشگی محفوظ بجٹ" : "Prepaid & Reserved",
      value: `Rs. ${(totalPrepaid - totalUsed).toLocaleString("en-PK")}`,
      sub: `of Rs. ${totalPrepaid.toLocaleString("en-PK")} prepaid`,
      icon: ShieldCheck,
      color: "text-amber-700 bg-amber-50 border-amber-200",
    },
    {
      label: isUr ? "خرچ شدہ رقم" : "Amount Used",
      value: `Rs. ${totalUsed.toLocaleString("en-PK")}`,
      sub: isUr ? "تصدیق شدہ ویوز پر" : "Charged on verified views",
      icon: TrendingUp,
      color: "text-[#1FA32A] bg-emerald-50 border-emerald-200",
    },
    {
      label: isUr ? "کل لائیو ویوز" : "Total Live Views Delivered",
      value: totalLiveViews.toLocaleString("en-PK"),
      sub: isUr ? "جعلی ویوز شامل نہیں" : "Verified & platform-read",
      icon: Eye,
      color: "text-indigo-700 bg-indigo-50 border-indigo-200",
    },
    {
      label: isUr ? "فعال ایڈ پوسٹس" : "Active Ad Posts",
      value: String(activeCount),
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
                ? "ہر ایڈ پوسٹ کی پیشگی ادائیگی کریں، لائیو ویوز دیکھیں اور غیر استعمال شدہ بجٹ واپس پائیں۔"
                : "Prepay each uniquely numbered Ad Post, watch verified views arrive per post, and track every rupee transparently."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/advertiser/ad-posts/new"
              className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071B4D] font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors shadow-md"
            >
              <PlusCircle className="w-4 h-4" />
              {isUr ? "+ ایڈ پوسٹس بنائیں" : "+ Create Ad Posts"}
            </Link>
            <Link
              href={`/activate?role=ADVERTISER${user?.email ? `&email=${encodeURIComponent(user.email)}` : ""}`}
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              {isUr ? "اکاؤنٹ فعال کریں" : "Activate (Rs. 1,000)"}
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
                Upload your Rs. 1,000 payment screenshot linked to your registered email ID to activate your Advertiser account and launch live Ad Posts.
              </p>
            </div>
          </div>
          <Link
            href={`/activate?role=ADVERTISER${user?.email ? `&email=${encodeURIComponent(user.email)}` : ""}`}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold whitespace-nowrap inline-flex items-center gap-1.5"
          >
            Upload Payment Proof
            <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
          </Link>
        </div>

        {/* 6 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-2xl bg-white border border-[#D9E3F5] p-5 shadow-sm flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#5B6B8C]">{k.label}</p>
                <p className="text-2xl font-extrabold text-[#071B4D] font-mono"><bdi dir="ltr">{k.value}</bdi></p>
                <p className="text-[11px] text-slate-500">{k.sub}</p>
              </div>
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${k.color}`}>
                <k.icon className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>

        {/* My Ad Posts Table */}
        <section className="rounded-2xl bg-white border border-[#D9E3F5] shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#071B4D]">My Ad Posts (Prepaid)</h2>
              <p className="text-xs text-[#5B6B8C]">
                Every Ad Post has a unique ID, reserved budget, live views count, and auto-stop cap.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute start-3 top-2.5" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search AP-ID or title..."
                  className="ps-8 pe-3 py-1.5 rounded-lg border border-slate-300 text-xs w-48"
                />
              </div>
              <Link
                href="/advertiser/ad-posts/new"
                className="px-3.5 py-2 rounded-lg bg-[#0A5CD6] text-white text-xs font-bold hover:bg-blue-700 whitespace-nowrap"
              >
                + New Ad Post
              </Link>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="py-12 px-4 text-center space-y-3">
              <p className="text-sm font-bold text-[#071B4D]">No Ad Posts yet</p>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Create your first prepaid Ad Post to receive a unique <code className="font-mono">AP-YYYY-######</code> ID and reach verified Publishers across Pakistan.
              </p>
              <Link
                href="/advertiser/ad-posts/new"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071B4D] text-xs font-extrabold"
              >
                <PlusCircle className="w-4 h-4" /> Create your first ad post
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[#071B4D] border-b border-slate-200">
                    <th className="py-3 px-4 text-start font-bold">Ad Post ID</th>
                    <th className="py-3 px-4 text-start font-bold">Title &amp; Tag</th>
                    <th className="py-3 px-4 text-end font-bold">Target Views</th>
                    <th className="py-3 px-4 text-end font-bold">Live / Verified</th>
                    <th className="py-3 px-4 text-center font-bold">% Target</th>
                    <th className="py-3 px-4 text-end font-bold">Prepaid</th>
                    <th className="py-3 px-4 text-end font-bold">Used / Rem.</th>
                    <th className="py-3 px-4 text-center font-bold">Posts</th>
                    <th className="py-3 px-4 text-center font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((a) => {
                    const pct = Math.min(100, Math.round((a.verifiedViews / a.targetViews) * 100));
                    const rem = Math.max(0, a.prepaidPkr - a.usedPkr);
                    return (
                      <tr key={a.displayId} className="hover:bg-blue-50/40">
                        <td className="py-3 px-4">
                          <CopyIdBadge id={a.displayId} />
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-bold text-[#071B4D]">{a.title}</p>
                          <span className="font-mono text-[11px] text-[#0A5CD6]">{a.trackingTag}</span>
                        </td>
                        <td className="py-3 px-4 text-end font-mono font-semibold">
                          {a.targetViews.toLocaleString("en-PK")}
                        </td>
                        <td className="py-3 px-4 text-end font-mono">
                          <span className="font-bold text-[#071B4D]">{a.deliveredLiveViews.toLocaleString("en-PK")}</span>
                          <span className="block text-[11px] text-[#1FA32A]">
                            {a.verifiedViews.toLocaleString("en-PK")} verified
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="w-24 mx-auto space-y-1">
                            <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                              <div className="h-full bg-[#1FA32A]" style={{ width: `${pct}%` }} />
                            </div>
                            <p className="text-[10px] font-mono text-center font-bold text-slate-600">{pct}%</p>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-end font-mono font-bold text-[#071B4D]">
                          Rs. {a.prepaidPkr.toLocaleString("en-PK")}
                        </td>
                        <td className="py-3 px-4 text-end font-mono">
                          <div className="inline-flex items-center gap-1 font-bold text-[#0A5CD6]">
                            <span>Rs. {a.usedPkr.toLocaleString("en-PK")}</span>
                            <CalcInfoButton
                              title={a.title}
                              role="ADVERTISER"
                              displayId={a.displayId}
                              verifiedViews={a.verifiedViews}
                              ratePerMillion={a.rateChargePerMillion}
                              resultPkr={a.usedPkr}
                              statusLabel="Prepaid & Reserved"
                              note={`Remaining reserved budget: Rs. ${rem.toLocaleString("en-PK")}. Unused balance refunds automatically when all 30-day windows finish.`}
                            />
                          </div>
                          <span className="block text-[10px] text-slate-500">
                            Rem: Rs. {rem.toLocaleString("en-PK")}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center font-mono font-bold">{a.publisherPostsCount}</td>
                        <td className="py-3 px-4 text-center">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            {a.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Transparent Pricing Panel */}
        <div className="rounded-2xl bg-white border border-[#D9E3F5] p-6 space-y-3 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-extrabold text-[#071B4D]">Standard Transparent Pricing</h2>
            <Link href="/transparency" className="text-xs font-bold text-[#0A5CD6] hover:underline">
              Open Transparency Center →
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#1FA32A]" /> Rs. 7,500 / 1M verified views</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#1FA32A]" /> Auto-stop at target or deadline</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#1FA32A]" /> Unused prepaid refunded after Day 30 windows</span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
