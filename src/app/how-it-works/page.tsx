import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EarningCalculator } from "@/components/EarningCalculator";
import { JsonLd } from "@/components/JsonLd";
import { ShieldCheck, Download, Share2, CheckCircle2, Wallet, AlertTriangle } from "lucide-react";

export const metadata: Metadata = {
  title: "How It Works — Promote Videos & Earn PKR for Verified Views",
  description:
    "Step-by-step guide to earning on ViewEarn: register free, download approved videos, publish on TikTok/Reels/YouTube, submit your link, verify views, and withdraw via JazzCash or Easypaisa.",
  alternates: {
    canonical: "/how-it-works",
    languages: { "en-PK": "/how-it-works", "ur-PK": "/how-it-works?lang=ur", "x-default": "/how-it-works" },
  },
};

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to Earn Money on ViewEarn by Promoting Approved Videos",
          description: "Four simple steps to earn PKR rewards for verified social media views.",
          step: [
            { "@type": "HowToStep", position: 1, name: "Register Free", text: "Create a free ViewEarn promoter account and add your social media links and PKR payout method." },
            { "@type": "HowToStep", position: 2, name: "Download Approved Videos", text: "Open the Promotion Center and download approved 9:16 reels, square clips, banners, and hashtags." },
            { "@type": "HowToStep", position: 3, name: "Publish & Submit Link", text: "Publish on TikTok, Instagram Reels, Facebook, or YouTube and submit your public post URL." },
            { "@type": "HowToStep", position: 4, name: "Verify Views & Withdraw", text: "After eligible organic views are verified, withdraw PKR rewards via JazzCash, Easypaisa, or Bank Transfer." },
          ],
        }}
      />
      <Navbar />

      <section className="bg-[#081020] text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            How ViewEarn Works
          </h1>
          <p className="mt-3 text-slate-300 max-w-2xl text-base leading-relaxed">
            A transparent, audit-backed workflow that connects Pakistani brands with social media
            promoters and pays strictly for verified, genuine views.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14 w-full">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "How It Works", path: "/how-it-works" }]} />
        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              n: "1",
              title: "Register & Verify Your Account",
              body: "Sign up free as a Social Media Promoter, Affiliate Marketer, Digital Marketing Partner, or Content Distribution Partner. Add your TikTok, Instagram, Facebook, or YouTube links and preferred PKR payout method.",
              icon: CheckCircle2,
            },
            {
              n: "2",
              title: "Download Approved Brand Creatives",
              body: "Open the Promotion Center to preview active campaigns, review budget availability, and download ready-to-post 9:16 vertical reels, 1:1 square videos, banners, captions, and required hashtags.",
              icon: Download,
            },
            {
              n: "3",
              title: "Publish & Submit Your Post URL",
              body: "Publish on any platform allowed by the campaign. Submit your public post URL, username, initial view count, and screenshot. Your submission immediately enters Under Review.",
              icon: Share2,
            },
            {
              n: "4",
              title: "View Verification & PKR Payout",
              body: "Our verification team checks organic authenticity via authorized platform telemetry and creator analytics proof. Eligible views credit directly to your wallet for JazzCash, Easypaisa, or Bank Transfer withdrawal.",
              icon: Wallet,
            },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.n} className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h2 className="text-lg font-bold text-slate-900">
                    {s.n}. {s.title}
                  </h2>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{s.body}</p>
              </div>
            );
          })}
        </div>

        {/* Fraud & Integrity Standards */}
        <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 text-emerald-600" />
            <h2 className="text-xl font-extrabold text-slate-900">
              View Verification &amp; Anti-Fraud Standards
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
              <p className="font-bold text-slate-900 mb-1">Duplicate URL Blocking</p>
              <p>Every submitted URL is normalized and indexed uniquely. The same post cannot be submitted twice or rewarded more than once for the same views.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
              <p className="font-bold text-slate-900 mb-1">Organic Traffic Screening</p>
              <p>Sudden unnatural spikes, mismatched platform URLs, or missing creator insights trigger manual verification holds before any wallet credit is issued.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
              <p className="font-bold text-slate-900 mb-1">Budget Cap Enforcement</p>
              <p>Every campaign tracks approved spend atomically. Once a campaign&apos;s budget is fully utilized, it pauses automatically so payouts are always backed by budget.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900 mb-1">Platform API Reality</p>
                <p>Where social platforms restrict public view-count APIs, ViewEarn combines creator analytics screenshots with manual administrator audits.</p>
              </div>
            </div>
          </div>
        </div>

        <EarningCalculator />

        <div className="text-center pt-2">
          <Link
            href="/register"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            Create Your Free Promoter Account
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
