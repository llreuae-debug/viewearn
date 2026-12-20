import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, SITE_URL } from "@/components/JsonLd";
import { Calendar, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Guides & Blog — Social Media Promotion & Earning Tips Pakistan",
  description:
    "Practical guides on earning from verified social media views in Pakistan, avoiding rejected posts, and withdrawing PKR rewards via JazzCash, Easypaisa, and Bank Transfer.",
  alternates: {
    canonical: "/blog",
    languages: { "en-PK": "/blog", "ur-PK": "/blog?lang=ur", "x-default": "/blog" },
  },
};

const ARTICLES = [
  {
    slug: "how-view-verification-works",
    title: "How View Verification Works on ViewEarn (And How to Avoid Rejected Posts)",
    titleUr: "ویو ارن پر ویوز کی تصدیق کیسے ہوتی ہے؟",
    date: "2026-12-20",
    summary:
      "A clear checklist covering duplicate URL detection, organic engagement ratios, creator analytics screenshots, and required hashtags so your posts pass verification smoothly.",
    href: "/verification-policy",
  },
  {
    slug: "jazzcash-easypaisa-withdrawal-guide",
    title: "Step-by-Step Guide: Withdrawing PKR Earnings via JazzCash, Easypaisa & Bank",
    titleUr: "جاز کیش، ایزی پیسہ اور بینک سے رقم نکالنے کا مکمل طریقہ",
    date: "2026-12-20",
    summary:
      "Learn the difference between pending, approved, and withdrawable balances, confirm-twice wallet number checks, and how payout reference IDs work.",
    href: "/faq",
  },
  {
    slug: "calculate-promoter-earnings-pakistan",
    title: "How Much Can You Realistically Earn Per 1 Million Verified Views in Pakistan?",
    titleUr: "10 لاکھ تصدیق شدہ ویوز پر کتنی کمائی ہوتی ہے؟",
    date: "2026-12-20",
    summary:
      "Understand the exact Rs. 7,500 campaign charge split (Rs. 5,000 promoter reward, Rs. 2,500 platform margin), per-post caps, and why organic reach matters.",
    href: "/calculator",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <JsonLd
        data={ARTICLES.map((a) => ({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          datePublished: a.date,
          dateModified: a.date,
          author: { "@type": "Organization", name: "ViewEarn Editorial Team" },
          publisher: { "@type": "Organization", name: "ViewEarn", url: SITE_URL },
          mainEntityOfPage: `${SITE_URL}${a.href}`,
        }))}
      />
      <Navbar />

      <section className="bg-[#0B1B3A] text-white py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold">ViewEarn Guides &amp; Resources</h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl">
            Original, transparent guides in English and Urdu to help Pakistani promoters grow genuine reach
            and get paid without confusion.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 w-full">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Blog & Guides", path: "/blog" }]} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between space-y-4 hover:-translate-y-0.5 transition-transform"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Updated {article.date}</span>
                </div>
                <h2 className="text-base font-extrabold text-slate-900 leading-snug">{article.title}</h2>
                <p className="text-xs text-blue-700 font-semibold" dir="rtl">
                  {article.titleUr}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">{article.summary}</p>
              </div>
              <Link
                href={article.href}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline"
              >
                Read guide <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
