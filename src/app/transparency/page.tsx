"use client";

import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import {
  ShieldCheck,
  Clock,
  Eye,
  Wallet,
  Scale,
  AlertTriangle,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const TIERS = [
  { views: "100,000", charge: "Rs. 750", reward: "Rs. 500", margin: "Rs. 250" },
  { views: "250,000", charge: "Rs. 1,875", reward: "Rs. 1,250", margin: "Rs. 625" },
  { views: "500,000", charge: "Rs. 3,750", reward: "Rs. 2,500", margin: "Rs. 1,250" },
  { views: "1,000,000", charge: "Rs. 7,500", reward: "Rs. 5,000", margin: "Rs. 2,500" },
  { views: "2,000,000", charge: "Rs. 15,000", reward: "Rs. 10,000", margin: "Rs. 5,000" },
  { views: "5,000,000", charge: "Rs. 37,500", reward: "Rs. 25,000", margin: "Rs. 12,500" },
  { views: "10,000,000", charge: "Rs. 75,000", reward: "Rs. 50,000", margin: "Rs. 25,000" },
];

export default function TransparencyCenterPage() {
  const { locale } = useLanguage();
  const isUr = locale === "ur";

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9FF]">
      <Navbar dark />

      <main className="flex-1">
        <section className="ve-hero text-white py-14 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-400/20 border border-emerald-300/40 text-emerald-200">
              <ShieldCheck className="w-4 h-4" />
              {isUr ? "ویو ارن شفافیت سینٹر" : "ViewEarn Transparency Center"}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {isUr
                ? "ہر روپے، ہر آئی ڈی اور ہر ویو کا واضح حساب"
                : "Every Rupee, ID & View Explained"}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto">
              {isUr
                ? "یہ صفحہ آسان زبان میں بیان کرتا ہے کہ پیشگی ادائیگی، 30 دن کی ٹریکنگ، لائیو ویوز کی تصدیق اور ادائیگی کا شیڈول کیسے کام کرتا ہے۔"
                : "Plain-language rules for prepaid Ad Posts, honest live view tracking, the 30-day per-post earning window, refunds, and payouts."}
            </p>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
          {/* 1. Rates Table */}
          <section className="rounded-3xl bg-white border border-[#D9E3F5] p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 text-[#071B4D]">
              <Scale className="w-5 h-5 text-[#0A5CD6]" />
              <h2 className="text-xl font-extrabold">
                {isUr ? "1. معیاری ریٹس کا شیڈول" : "1. Standard Rate Table (PKR)"}
              </h2>
            </div>
            <p className="text-sm text-[#5B6B8C]">
              {isUr
                ? "ہر 10 لاکھ تصدیق شدہ ویوز پر ایڈورٹائزر 7,500 روپے پیشگی ادا کرتا ہے: 5,000 روپے پبلشر کو اور 2,500 روپے پلیٹ فارم سروس مارجن۔"
                : "Standard formula: Charge = (Verified Views ÷ 1,000,000) × Rs. 7,500. Publisher Reward = (Verified Views ÷ 1,000,000) × Rs. 5,000. Platform Margin = Rs. 2,500 per 1M views."}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[#071B4D] border-y border-slate-200">
                    <th className="py-3 px-4 text-start font-bold">Verified Views</th>
                    <th className="py-3 px-4 text-end font-bold">Advertiser Prepay</th>
                    <th className="py-3 px-4 text-end font-bold text-[#1FA32A]">Publisher Reward</th>
                    <th className="py-3 px-4 text-end font-bold text-[#0A5CD6]">Platform Margin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {TIERS.map((row) => (
                    <tr key={row.views} className="hover:bg-blue-50/40">
                      <td className="py-2.5 px-4 font-bold text-[#071B4D]"><bdi dir="ltr">{row.views}</bdi></td>
                      <td className="py-2.5 px-4 text-end"><bdi dir="ltr">{row.charge}</bdi></td>
                      <td className="py-2.5 px-4 text-end font-bold text-[#1FA32A]"><bdi dir="ltr">{row.reward}</bdi></td>
                      <td className="py-2.5 px-4 text-end text-[#0A5CD6]"><bdi dir="ltr">{row.margin}</bdi></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 2. 30-Day Window */}
          <section className="rounded-3xl bg-white border border-[#D9E3F5] p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5 text-[#071B4D]">
              <Clock className="w-5 h-5 text-[#0A5CD6]" />
              <h2 className="text-xl font-extrabold">
                {isUr ? "2. 30 دن کی ٹریکنگ اور ادائیگی کا اصول" : "2. The 30-Day Earning Window"}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              {[
                { step: "Day 0", title: "Approved & Live", desc: "Admin verifies your link, ownership, and required #AP tag. Window starts." },
                { step: "Days 1–29", title: "Live Tracking", desc: "Snapshots record views periodically. Earnings show as Estimated · Locked." },
                { step: "Day 30", title: "Final Audit & Unlock", desc: "Final verified views lock. Fraud/invalid views are excluded with reasons." },
                { step: "1st or 15th", title: "Scheduled Payout", desc: "Unlocked rewards join the next 1st or 15th PKT payout (min. payout applies)." },
              ].map((s) => (
                <div key={s.step} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="inline-block px-2 py-0.5 rounded-full bg-[#071B4D] text-amber-300 font-mono font-bold text-[10px]">
                    {s.step}
                  </span>
                  <p className="font-extrabold text-[#071B4D]">{s.title}</p>
                  <p className="text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. What Counts as a Verified View & Honest Live Labels */}
          <section className="rounded-3xl bg-white border border-[#D9E3F5] p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 text-[#071B4D]">
              <Eye className="w-5 h-5 text-[#0A5CD6]" />
              <h2 className="text-xl font-extrabold">
                {isUr ? "3. لائیو ویوز کا اصل مطلب کیا ہے" : "3. Honest \"Live\" Views & Verification"}
              </h2>
            </div>
            <p className="text-sm text-[#5B6B8C]">
              Every view counter displays its <strong>last updated time</strong> and <strong>data source</strong> (<em>Official API</em>, <em>Public page</em>, or <em>Manual proof</em>). We never promise second-by-second scraping. Only <strong>Verified</strong> views earn money.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
                <p className="font-extrabold text-emerald-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1FA32A]" /> What Counts
                </p>
                <ul className="space-y-1.5 text-emerald-950/90">
                  <li>• Public posts matching the Advertiser&apos;s creative &amp; #AP tracking tag</li>
                  <li>• Genuine organic views gained during the post&apos;s 30-day window</li>
                  <li>• Posts published from your verified social account after the ad went live</li>
                </ul>
              </div>
              <div className="p-4 rounded-2xl bg-red-50 border border-red-200 space-y-2">
                <p className="font-extrabold text-red-900 flex items-center gap-1.5">
                  <XCircle className="w-4 h-4 text-red-600" /> What Does NOT Count
                </p>
                <ul className="space-y-1.5 text-red-950/90">
                  <li>• Bot traffic, fake engagement spikes, or self-views</li>
                  <li>• Duplicate links, reposted old videos, or private/deleted posts</li>
                  <li>• Views beyond the Ad Post&apos;s prepaid target cap</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 4. Prepayment, Caps & Refunds */}
          <section className="rounded-3xl bg-white border border-[#D9E3F5] p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 text-[#071B4D]">
              <Wallet className="w-5 h-5 text-[#0A5CD6]" />
              <h2 className="text-xl font-extrabold">
                {isUr ? "4. پیشگی ادائیگی، حد اور ریفنڈ پالیسی" : "4. Prepayment, Budget Caps & Unused Refunds"}
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
              <li>• <strong>Upfront reservation:</strong> Every Ad Post (`AP-YYYY-######`) requires full prepayment (`Target Views ÷ 1M × Rs. 7,500`) before going live.</li>
              <li>• <strong>Strict auto-stop cap:</strong> Once verified views hit the target or the publishing deadline passes, new Publisher links stop immediately.</li>
              <li>• <strong>Automatic refund of unused budget:</strong> When an Ad Post closes and all active 30-day windows finish, any unused prepaid amount is credited back to the Advertiser&apos;s wallet with a full ledger entry.</li>
              <li>• <strong>Registration fee disclosure:</strong> Both Publisher and Advertiser accounts require a one-time <strong>Rs. 1,000 lifetime registration fee</strong>. This is not an investment or earnings guarantee.</li>
            </ul>
          </section>

          {/* 5. Changelog */}
          <section className="rounded-2xl bg-amber-50 border border-amber-200 p-5 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-extrabold">Policy Changelog</p>
              <p>
                <strong>20 Dec 2026:</strong> Introduced unique `ADV` / `PUB` / `AP` / `PP` / `INV` display IDs, prepaid multi-post Ad Posts, bulk Publisher link submission, honest live-view source labels, and the 30-day per-post earning window.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link href="/join" className="font-bold text-[#0A5CD6] hover:underline">Join ViewEarn →</Link>
                <Link href="/calculator" className="font-bold text-[#0A5CD6] hover:underline">Earning Calculator →</Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
