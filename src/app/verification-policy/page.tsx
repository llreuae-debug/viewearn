import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ShieldCheck, CheckCircle2, Ban, Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "How We Verify Views & Prevent Fraud — Trust & Safety Policy",
  description:
    "Is ViewEarn legit? Learn exactly how we verify genuine social media views, block duplicate URLs, detect fake bot traffic, enforce campaign budgets, and process audited PKR payouts.",
  alternates: {
    canonical: "/verification-policy",
    languages: {
      "en-PK": "/verification-policy",
      "ur-PK": "/verification-policy?lang=ur",
      "x-default": "/verification-policy",
    },
  },
};

export default function VerificationPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <section className="bg-[#0B1B3A] text-white py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <p className="text-xs text-slate-300">Last updated: December 2026</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            How We Verify Views &amp; Pay Members
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl">
            Honest transparency for both Pakistani promoters and brand advertisers: every rupee earned
            must come from genuine, verified reach.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 w-full">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Verification Policy", path: "/verification-policy" },
          ]}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            {
              icon: ShieldCheck,
              title: "1. URL Normalization & Duplicate Blocking",
              body: "Every submitted link is normalized (removing tracking query strings and trailing slashes) and checked against a unique database index. Duplicate submissions are immediately rejected with HTTP 409.",
            },
            {
              icon: Ban,
              title: "2. Anti-Fraud Risk Screening",
              body: "Each post receives a risk score based on platform/domain consistency, publication timestamp validity, and abnormal view velocity. High-risk submissions are held automatically for manual analytics proof.",
            },
            {
              icon: CheckCircle2,
              title: "3. Authorized Telemetry & Manual Evidence",
              body: "Not all social platforms expose unrestricted public view-count APIs. Where official APIs are unavailable, ViewEarn combines creator analytics screenshots with manual reviewer audits.",
            },
            {
              icon: Lock,
              title: "4. No Double Payout & Atomic Budgets",
              body: "We track rewarded views per submission so only newly verified incremental views generate rewards. Campaign budgets are checked and decremented atomically, auto-pausing campaigns once exhausted.",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="rounded-2xl bg-white border border-slate-200 p-6 space-y-2.5">
                <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </span>
                <h2 className="text-base font-extrabold text-slate-900">{card.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{card.body}</p>
              </div>
            );
          })}
        </div>

        <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-3">
          <h2 className="text-xl font-extrabold text-slate-900">Honest Earnings Disclaimer</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            ViewEarn never promises guaranteed income. Your actual cash reward depends entirely on the
            number of eligible, verified, organic views your published post earns before a campaign&apos;s
            approved budget is exhausted or the campaign end date passes.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link href="/calculator" className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">
              Open Earning Calculator
            </Link>
            <Link href="/terms" className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-semibold">
              Read Full Terms &amp; Conditions
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
