import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, SITE_URL } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "About ViewEarn — Pakistan's Social Media Promoter Network",
  description:
    "Learn about ViewEarn (ویو ارن), our mission to connect Pakistani brands with verified social media promoters, and our commitment to transparent PKR view-based payouts.",
  alternates: {
    canonical: "/about",
    languages: { "en-PK": "/about", "ur-PK": "/about?lang=ur", "x-default": "/about" },
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About ViewEarn",
          url: `${SITE_URL}/about`,
          description:
            "ViewEarn connects Pakistani brands with social media promoters who earn transparent PKR rewards for verified organic views.",
        }}
      />
      <Navbar />

      <section className="bg-[#0B1B3A] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold">About ViewEarn</h1>
          <p className="text-slate-300 text-sm sm:text-base">
            Promote. Get Views. Earn Money. — Built for transparency in Pakistan&apos;s creator economy.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 w-full">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />

        <div className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-9 space-y-5 text-sm text-slate-600 leading-relaxed">
          <h2 className="text-xl font-extrabold text-slate-900">Who We Are</h2>
          <p>
            <strong>ViewEarn (ویو ارن)</strong> is a bilingual English and Urdu social media promoter and
            affiliate earning platform focused on Pakistan. We give independent creators, students,
            freelancers, and digital marketing partners a clear, rules-based way to earn money by
            promoting approved brand videos across TikTok, Instagram Reels, Facebook, YouTube Shorts,
            and YouTube.
          </p>
          <h2 className="text-xl font-extrabold text-slate-900 pt-2">Our Core Principles</h2>
          <ul className="list-disc ps-5 space-y-2">
            <li>
              <strong>Transparent math:</strong> Every promoter sees the exact campaign charge (Rs. 7,500),
              promoter reward (Rs. 5,000), and platform margin (Rs. 2,500) per million verified views.
            </li>
            <li>
              <strong>Verified reach only:</strong> Bot views, duplicates, and manipulated traffic are
              rejected so brand budgets reward genuine creators.
            </li>
            <li>
              <strong>Bilingual accessibility:</strong> Every core workflow supports both English and Urdu
              with full RTL layout support and local PKR payout methods (JazzCash, Easypaisa, Bank Transfer).
            </li>
            <li>
              <strong>No fake testimonials:</strong> We publish only genuine, consented promoter stories
              tied to completed payouts.
            </li>
          </ul>
          <div className="pt-4 flex flex-wrap gap-3">
            <Link href="/register" className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold">
              Join as a Promoter
            </Link>
            <Link href="/for-brands" className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-800 text-xs font-bold">
              For Brands &amp; Advertisers
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
