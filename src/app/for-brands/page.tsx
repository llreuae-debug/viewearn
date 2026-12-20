import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Building2, BarChart3, ShieldCheck, Wallet } from "lucide-react";

export const metadata: Metadata = {
  title: "For Brands & Advertisers — Social Media Video Promotion Pakistan",
  description:
    "Promote your brand videos across Pakistan through verified promoters on TikTok, Instagram Reels, Facebook, and YouTube. Transparent pricing: Rs. 7,500 per 1 Million verified views.",
  alternates: {
    canonical: "/for-brands",
    languages: { "en-PK": "/for-brands", "ur-PK": "/for-brands?lang=ur", "x-default": "/for-brands" },
  },
};

export default function ForBrandsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <section className="mesh-navy text-white py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
            <Building2 className="w-3.5 h-3.5" /> ViewEarn for Brands &amp; Agencies
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold max-w-3xl leading-tight">
            Pay Only for Verified, Organic Promotional Reach in Pakistan
          </h1>
          <p className="text-slate-200 max-w-2xl text-sm sm:text-base">
            Upload your approved reels, clips, or banners. Our promoter network distributes your content
            across TikTok, Instagram Reels, Facebook, and YouTube with hard budget caps and full audit logs.
          </p>
          <div className="pt-2">
            <Link
              href="/support"
              className="inline-flex px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm"
            >
              Request a Brand Campaign
            </Link>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 w-full">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "For Brands", path: "/for-brands" },
          ]}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: Wallet,
              title: "Rs. 7,500 / 1M Verified Views",
              desc: "Standard transparent pricing: Rs. 5,000 goes directly to the promoter and Rs. 2,500 covers verification, anti-fraud checks, and payout operations.",
            },
            {
              icon: ShieldCheck,
              title: "Atomic Budget Caps",
              desc: "Your approved campaign budget can never be exceeded. Campaigns pause automatically the moment budget utilization hits 100%.",
            },
            {
              icon: BarChart3,
              title: "Exportable Performance Reports",
              desc: "Every verified post URL, eligible view count, promoter ID, and spend line is auditable and exportable in Excel-ready CSV.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-2xl bg-white border border-slate-200 p-6 space-y-2.5">
                <span className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </span>
                <h2 className="text-base font-extrabold text-slate-900">{item.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-lg font-extrabold text-slate-900">Standard Campaign Pricing Table (PKR)</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                  <th className="py-3 px-6 font-semibold">Verified Views</th>
                  <th className="py-3 px-6 font-semibold text-right">Campaign Charge</th>
                  <th className="py-3 px-6 font-semibold text-right">Promoter Share</th>
                  <th className="py-3 px-6 font-semibold text-right">Platform Margin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                {[
                  ["100,000", "Rs. 750", "Rs. 500", "Rs. 250"],
                  ["500,000", "Rs. 3,750", "Rs. 2,500", "Rs. 1,250"],
                  ["1,000,000", "Rs. 7,500", "Rs. 5,000", "Rs. 2,500"],
                  ["5,000,000", "Rs. 37,500", "Rs. 25,000", "Rs. 12,500"],
                  ["10,000,000", "Rs. 75,000", "Rs. 50,000", "Rs. 25,000"],
                ].map((r) => (
                  <tr key={r[0]}>
                    <td className="py-3 px-6 font-sans font-semibold text-slate-900">{r[0]}</td>
                    <td className="py-3 px-6 text-right text-slate-800">{r[1]}</td>
                    <td className="py-3 px-6 text-right font-bold text-emerald-700">{r[2]}</td>
                    <td className="py-3 px-6 text-right text-slate-500">{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
