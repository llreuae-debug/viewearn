import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EarningCalculator } from "@/components/EarningCalculator";
import { MultiModelCalculator } from "@/components/MultiModelCalculator";
import { JsonLd, faqSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Earning Calculator — How Much You Earn Per 1 Million Views (PKR)",
  description:
    "Calculate exact ViewEarn promoter rewards in Pakistani Rupees (PKR). Formula: (Verified Eligible Views ÷ 1,000,000) × Rs. 5,000. Transparent campaign charge and margin split.",
  alternates: {
    canonical: "/calculator",
    languages: { "en-PK": "/calculator", "ur-PK": "/calculator?lang=ur", "x-default": "/calculator" },
  },
};

const CALC_FAQS = [
  {
    question: "How much does ViewEarn pay for 1 million verified views?",
    answer:
      "Under the standard ViewEarn rate, 1,000,000 verified eligible views generate a Rs. 7,500 campaign charge. The promoter receives Rs. 5,000 cash reward and the platform retains Rs. 2,500 as its service margin.",
  },
  {
    question: "What is the exact earning calculation formula?",
    answer:
      "Reward (PKR) = (Verified Eligible Views ÷ 1,000,000) × Promoter Rate per Million. For example, 250,000 verified views at Rs. 5,000 per million equals Rs. 1,250.",
  },
  {
    question: "Are submitted view counts paid automatically?",
    answer:
      "No. Earnings are paid strictly on eligible, verified, organic views after duplicate URL checks, fraud screening, and administrator or authorized API verification.",
  },
];

export default function CalculatorPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <JsonLd data={faqSchema(CALC_FAQS)} />
      <Navbar />

      <section className="bg-[#0B1B3A] text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs text-slate-300">Last updated: December 2026</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Promoter Earning Calculator (PKR)
          </h1>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base">
            Estimate how much you earn on ViewEarn for verified organic views on TikTok, Instagram Reels,
            Facebook, YouTube Shorts, and YouTube.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 w-full">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Earning Calculator", path: "/calculator" },
          ]}
        />

        <div className="rounded-2xl bg-white border border-slate-200 p-6 text-sm text-slate-700 leading-relaxed space-y-2">
          <h2 className="text-lg font-extrabold text-slate-900">
            How ViewEarn Calculates Promoter Rewards
          </h2>
          <p>
            Every standard campaign uses a transparent formula:{" "}
            <strong className="font-mono text-emerald-700">
              Reward = (Verified Eligible Views ÷ 1,000,000) × Rs. 5,000
            </strong>
            . Advertisers pay Rs. 7,500 per million verified views, promoters receive Rs. 5,000, and
            ViewEarn retains Rs. 2,500 for verification, hosting, and payout operations. Individual
            campaigns can configure custom rates.
          </p>
        </div>

        <EarningCalculator />

        <MultiModelCalculator />

        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-slate-900">Common Calculation Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CALC_FAQS.map((f) => (
              <div key={f.question} className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2">
                <h3 className="text-sm font-bold text-slate-900">{f.question}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap gap-3 justify-center pt-2">
          <Link
            href="/register"
            className="cta-primary px-6 py-3 text-sm"
          >
            Join ViewEarn — Rs. 1,000 One-Time
          </Link>
          <Link
            href="/verification-policy"
            className="px-6 py-3 rounded-xl border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-white"
          >
            Read Verification Policy
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
