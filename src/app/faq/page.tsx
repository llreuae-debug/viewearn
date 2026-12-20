import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, faqSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "FAQ & Glossary — Online Earning by Sharing Videos in Pakistan",
  description:
    "Direct answers to common questions about ViewEarn in English, Urdu, and Roman Urdu: earning rates, view verification, JazzCash/Easypaisa withdrawals, and account safety.",
  alternates: {
    canonical: "/faq",
    languages: { "en-PK": "/faq", "ur-PK": "/faq?lang=ur", "x-default": "/faq" },
  },
};

const FAQ_GROUPS = [
  {
    topic: "Earning & Rates",
    items: [
      {
        question: "How do I earn money by posting promotional videos on ViewEarn?",
        answer:
          "Register free, pick an active campaign in the Promotion Center, download the approved video, post it on your TikTok, Instagram Reels, Facebook, or YouTube account, and submit your public post URL. After eligible views are verified, your PKR reward is credited to your wallet.",
      },
      {
        question: "How much do I earn for 1 million verified views?",
        answer:
          "On standard campaigns you earn Rs. 5,000 for 1,000,000 verified eligible views. The advertiser pays Rs. 7,500 and ViewEarn retains Rs. 2,500 as its platform service margin. Rewards scale proportionally using (Verified Views ÷ 1,000,000) × Promoter Rate.",
      },
      {
        question: "How much does ViewEarn membership cost?",
        answer:
          "ViewEarn charges a one-time Rs. 1,000 (PKR) lifetime membership fee with no recurring monthly renewal fees. It activates Promotion Center access, submissions, verification, support, and payout tools. It is not an investment or earnings guarantee.",
      },
      {
        question: "Online paisay kamane ka tarika kya hai ViewEarn par? (Roman Urdu)",
        answer:
          "ViewEarn par muft account banayein, Promotion Center se brand video download karein, apne TikTok/Reels/YouTube par post karein aur link submit karein. Sirf verified genuine views par Rs. 5,000 per 1 Million ke hisaab se earning wallet mein credit hoti hai.",
      },
    ],
  },
  {
    topic: "Verification & Safety",
    items: [
      {
        question: "How are views verified on ViewEarn?",
        answer:
          "Every submitted URL is normalized to block duplicates, screened with fraud heuristics, and reviewed against authorized platform telemetry or creator analytics screenshots. Only incremental, verified organic views are paid.",
      },
      {
        question: "Can I submit the same published post twice?",
        answer:
          "No. Duplicate post URLs are blocked automatically, and ViewEarn tracks rewarded views per submission so the same views are never paid twice.",
      },
      {
        question: "What causes a post to be rejected or flagged?",
        answer:
          "Common reasons include bot or purchased views, unnatural view spikes with low engagement, private or deleted posts, missing required hashtags, mismatched platform URLs, or duplicate submissions.",
      },
    ],
  },
  {
    topic: "Payments & Withdrawals (PKR)",
    items: [
      {
        question: "How do I withdraw earnings to JazzCash, Easypaisa, or Bank Transfer?",
        answer:
          "Open the Withdrawals page inside the Member Portal, enter an amount at or above the minimum threshold (default Rs. 500), select JazzCash, Easypaisa, or Bank Transfer, confirm your account number twice, and submit. Admin reviews and settles payouts with a transaction reference ID.",
      },
      {
        question: "What is the difference between Pending, Approved, and Withdrawable Balance?",
        answer:
          "Pending earnings are estimates from submitted posts still under review. Approved earnings are rewards confirmed from verified views. Withdrawable balance is the approved amount currently available to withdraw after any prior payouts or open requests.",
      },
    ],
  },
  {
    topic: "Urdu Questions (اردو سوالات)",
    items: [
      {
        question: "پاکستان میں ویڈیو شیئر کر کے پیسے کیسے کمائیں؟",
        answer:
          "ویو ارن پر مفت اکاؤنٹ بنائیں، پروموشن سینٹر سے منظور شدہ ویڈیو ڈاؤن لوڈ کریں، اپنے ٹک ٹاک، انسٹاگرام ریلز، فیس بک یا یوٹیوب اکاؤنٹ پر شیئر کریں اور لنک جمع کروائیں۔ تصدیق شدہ حقیقی ویوز پر فی 10 لاکھ ویوز 5,000 روپے ملتے ہیں۔",
      },
      {
        question: "کیا رقم جاز کیش یا ایزی پیسہ میں نکلوائی جا سکتی ہے؟",
        answer:
          "جی ہاں۔ کم از کم 500 روپے دستیاب بیلنس ہونے پر آپ جاز کیش، ایزی پیسہ یا پاکستانی بینک ٹرانسفر کے ذریعے رقم نکال سکتے ہیں۔",
      },
    ],
  },
];

const GLOSSARY = [
  { term: "Verified Views", def: "Genuine, organic post views confirmed after anti-fraud checks and admin or authorized API review." },
  { term: "Campaign Charge", def: "The total amount (standard Rs. 7,500 per 1M views) funded by the advertiser/brand for a campaign." },
  { term: "Promoter Reward", def: "The cash reward (standard Rs. 5,000 per 1M verified views) credited to the promoter's wallet." },
  { term: "Platform Margin", def: "The service fee (standard Rs. 2,500 per 1M verified views) retained by ViewEarn for verification and operations." },
  { term: "Eligible Views", def: "Views that meet campaign rules, remain within the per-post cap, and pass organic authenticity checks." },
  { term: "Rewarded Views", def: "Cumulative views already paid on a submission, preventing any double payout on re-verification." },
];

export default function FaqPage() {
  const flatFaqs = FAQ_GROUPS.flatMap((g) => g.items);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <JsonLd data={faqSchema(flatFaqs)} />
      <Navbar />

      <section className="bg-[#0B1B3A] text-white py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <p className="text-xs text-slate-300">Last updated: December 2026 &middot; English &amp; Urdu</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Frequently Asked Questions &amp; Glossary</h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl">
            Clear, direct answers about earning rates, view verification, JazzCash/Easypaisa payouts, and safety on ViewEarn.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 w-full">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }]} />

        {FAQ_GROUPS.map((group) => (
          <section key={group.topic} className="space-y-4">
            <h2 className="text-xl font-extrabold text-slate-900">{group.topic}</h2>
            <div className="space-y-3">
              {group.items.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-2xl bg-white border border-slate-200 p-5 open:border-blue-300"
                >
                  <summary className="font-bold text-slate-900 cursor-pointer list-none flex items-center justify-between gap-4">
                    <span>{item.question}</span>
                    <span className="text-blue-600 text-lg group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        ))}

        {/* Glossary */}
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-slate-900">Key Terms Glossary</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GLOSSARY.map((g) => (
              <div key={g.term} className="rounded-2xl bg-white border border-slate-200 p-5 space-y-1.5">
                <h3 className="text-sm font-extrabold text-blue-700">{g.term}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{g.def}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="rounded-2xl bg-[#0B1B3A] text-white p-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold">Still have a question?</h2>
            <p className="text-xs text-slate-300">Open a support ticket or calculate your potential rewards.</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/support" className="px-4 py-2.5 rounded-xl bg-white text-slate-900 text-xs font-bold">
              Contact Support
            </Link>
            <Link href="/calculator" className="px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold">
              Earning Calculator
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
