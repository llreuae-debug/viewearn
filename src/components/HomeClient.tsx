"use client";

import Link from "next/link";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EarningCalculator } from "@/components/EarningCalculator";
import { IntroSplash } from "@/components/IntroSplash";
import { ScrollProgress, type ChapterItem } from "@/components/ScrollProgress";
import { AmbientParticles } from "@/components/AmbientParticles";
import { useLanguage } from "@/components/LanguageProvider";
import { formatPkr, formatViews } from "@/lib/calculations";
import {
  CheckCircle2,
  Download,
  Share2,
  Link2,
  ShieldCheck,
  Wallet,
  Sparkles,
  Play,
  ArrowUpRight,
  HelpCircle,
  Megaphone,
  TrendingUp,
  Clock,
  CalendarDays,
  ChevronDown,
  Pause,
  PlayCircle,
  Eye,
} from "lucide-react";
import {
  TikTokIcon,
  InstagramIcon,
  FacebookIcon,
  YouTubeShortsIcon,
  YouTubeIcon,
} from "@/components/SocialIcons";

export interface HomeCampaign {
  id: string;
  title: string;
  brandName: string;
  category: string;
  description: string;
  thumbnailUrl: string;
  videoDuration: string;
  budgetPkr: number;
  spentPkr: number;
  verifiedViewsTotal: number;
  promoterRewardPerMillion: number;
  isDemo: boolean;
}

const CHAPTERS: ChapterItem[] = [
  { id: "hero", label: "Hero" },
  { id: "how", label: "How It Works" },
  { id: "sides", label: "Two Sides" },
  { id: "money-flow", label: "Money Flow" },
  { id: "calculator", label: "Calculator" },
  { id: "platforms", label: "Platforms" },
  { id: "payouts", label: "Payouts" },
  { id: "faq", label: "FAQ" },
  { id: "final-cta", label: "Get Started" },
];

const PLATFORMS = [
  {
    name: "TikTok",
    format: "9:16 Vertical Reels",
    reach: "Fastest organic discovery in Pakistan",
    Icon: TikTokIcon,
    badgeBg: "bg-slate-950/70 text-white border-cyan-400/40",
  },
  {
    name: "Instagram Reels",
    format: "9:16 & 1:1 Video",
    reach: "High-intent lifestyle & retail audiences",
    Icon: InstagramIcon,
    badgeBg: "bg-gradient-to-br from-pink-500/80 via-rose-500/80 to-amber-400/80 text-white border-pink-300/40",
  },
  {
    name: "Facebook",
    format: "Reels, Feed & Watch",
    reach: "Broad nationwide reach across all cities",
    Icon: FacebookIcon,
    badgeBg: "bg-blue-600/80 text-white border-blue-300/40",
  },
  {
    name: "YouTube Shorts",
    format: "9:16 Short Video",
    reach: "Sustained search & feed views",
    Icon: YouTubeShortsIcon,
    badgeBg: "bg-red-600/85 text-white border-red-300/40",
  },
  {
    name: "YouTube",
    format: "16:9 Long-form Video",
    reach: "Deep tech, finance & explainer reach",
    Icon: YouTubeIcon,
    badgeBg: "bg-red-700/85 text-white border-red-300/40",
  },
];

const FAQS = [
  {
    q: "How are Publisher earnings calculated on ViewEarn?",
    qUr: "ویو ارن پر پبلشر کی کمائی کا حساب کیسے لگایا جاتا ہے؟",
    a: "Standard Ad Posts pay Rs. 5,000 per 1 Million verified views (Advertiser charge Rs. 7,500; Platform margin Rs. 2,500). Formula: (Verified Views ÷ 1,000,000) × Rate.",
    aUr: "معیاری مہمات پر ہر 10 لاکھ تصدیق شدہ ویوز کے 5,000 روپے ملتے ہیں (ایڈورٹائزر چارج 7,500 روپے، پلیٹ فارم مارجن 2,500 روپے)۔",
  },
  {
    q: "What is the registration fee?",
    qUr: "رجسٹریشن فیس کتنی ہے؟",
    a: "Both Publisher and Advertiser accounts require a one-time Rs. 1,000 lifetime registration fee. There are no monthly renewal fees. This is a registration fee, not an investment or earnings guarantee.",
    aUr: "پبلشر اور ایڈورٹائزر دونوں اکاؤنٹس کے لیے صرف ایک بار 1,000 روپے لائف ٹائم رجسٹریشن فیس ہے۔ کوئی ماہانہ فیس نہیں۔",
  },
  {
    q: "When do post earnings unlock and get paid?",
    qUr: "کمائی کب دستیاب اور ادا کی جاتی ہے؟",
    a: "Each submitted post runs a 30-day tracking window starting on approval. After Day 30 final verification, verified earnings unlock and join the next scheduled payout on the 1st or 15th of the month (PKT).",
    aUr: "ہر پوسٹ 30 دن کے ٹریکنگ ونڈو کے بعد حتمی تصدیق پر دستیاب ہوتی ہے اور ہر مہینے کی 1 یا 15 تاریخ کو ادا کی جاتی ہے۔",
  },
  {
    q: "How are views verified?",
    qUr: "ویوز کی تصدیق کیسے ہوتی ہے؟",
    a: "Every view figure displays its last-updated time and data source (Official API, Public page, or Manual proof). Duplicate links, bot spikes, and private/deleted posts are excluded.",
    aUr: "ہر ویو نمبر کے ساتھ آخری اپ ڈیٹ اور ذریعہ دکھایا جاتا ہے۔ ڈپلیکیٹ لنک، بوٹ اور جعلی ویوز شامل نہیں کیے جاتے۔",
  },
  {
    q: "How do I withdraw earnings in Pakistan?",
    qUr: "پاکستان میں رقم کیسے نکلوائی جائے؟",
    a: "Unlocked balances meeting the minimum payout threshold are paid via JazzCash, Easypaisa, or Pakistani Bank Transfer.",
    aUr: "کم از کم حد پوری ہونے پر جاز کیش، ایزی پیسہ یا پاکستانی بینک ٹرانسفر کے ذریعے ادائیگی کی جاتی ہے۔",
  },
];

export function HomeClient({
  campaigns,
  promoterRate,
  chargeRate,
  marginRate,
  announcementBanner,
}: {
  campaigns: HomeCampaign[];
  promoterRate: number;
  chargeRate: number;
  marginRate: number;
  announcementBanner: string;
}) {
  const { t, locale } = useLanguage();
  const isUr = locale === "ur";
  const [heroRole, setHeroRole] = useState<"PUBLISHER" | "ADVERTISER">("PUBLISHER");
  const [animationsPaused, setAnimationsPaused] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <IntroSplash />
      <ScrollProgress chapters={CHAPTERS} />
      <Navbar dark />

      {announcementBanner && (
        <div className="bg-blue-600 text-white text-xs sm:text-sm py-2 px-4 text-center font-medium">
          {announcementBanner}
        </div>
      )}

      <main className="flex-1">
        {/* CHAPTER 1: Animated Hero continuing the Intro Video atmosphere */}
        <section id="hero" className="relative overflow-hidden ve-hero text-white">
          <AmbientParticles paused={animationsPaused} />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-18 lg:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                {/* Role Audience Toggle */}
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex rounded-xl border border-white/25 bg-white/10 p-1 backdrop-blur-md">
                    {(["PUBLISHER", "ADVERTISER"] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setHeroRole(r)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                          heroRole === r
                            ? "bg-amber-400 text-[#071B4D] shadow-sm"
                            : "text-slate-200 hover:text-white"
                        }`}
                      >
                        {r === "PUBLISHER"
                          ? isUr ? "پبلشر" : "Publisher"
                          : isUr ? "ایڈورٹائزر" : "Advertiser"}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setAnimationsPaused((p) => !p)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-slate-200 cursor-pointer"
                  >
                    {animationsPaused ? <PlayCircle className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                    {animationsPaused ? "Resume motion" : "Pause animations"}
                  </button>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/18 border border-amber-300/45 text-amber-200 text-xs sm:text-sm font-bold">
                  <Sparkles className="w-4 h-4 shrink-0 text-amber-300" />
                  <span>
                    {heroRole === "PUBLISHER"
                      ? t("hero.badge")
                      : isUr
                      ? "صرف تصدیق شدہ ویوز کے لیے ادائیگی کریں — Rs. 7,500 / 1M"
                      : "Pay only for verified views — Rs. 7,500 per 1 Million"}
                  </span>
                </div>

                <h1
                  id="hero-title"
                  tabIndex={-1}
                  className="text-3xl sm:text-5xl lg:text-[3.2rem] font-extrabold tracking-tight leading-[1.12] text-white outline-none"
                >
                  {heroRole === "PUBLISHER"
                    ? t("hero.title")
                    : isUr
                    ? "اپنے برانڈ کو فروغ دیں۔ صرف حقیقی ویوز کی ادائیگی کریں۔"
                    : "PROMOTE YOUR BRAND. PAY ONLY FOR VERIFIED VIEWS."}
                </h1>

                <p className="text-base sm:text-lg text-slate-100 max-w-2xl leading-relaxed">
                  {heroRole === "PUBLISHER"
                    ? t("hero.subtitle")
                    : isUr
                    ? "ہر ایڈ پوسٹ کی پیشگی ادائیگی کریں، منفرد AP-ID حاصل کریں اور حقیقی پبلشرز کے ذریعے تصدیق شدہ ویوز دیکھیں۔"
                    : "Prepay for each uniquely numbered Ad Post, let verified Publishers share your creative across Pakistan, and pay strictly for real, audited views."}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <Link
                    href="/register"
                    className="cta-primary inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base min-h-[48px]"
                  >
                    <span>{t("hero.ctaFee")}</span>
                    <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                  </Link>
                  <Link
                    href="/register/advertiser"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm sm:text-base font-extrabold bg-amber-400 hover:bg-amber-300 text-[#071B4D] transition-colors min-h-[48px] shadow-md"
                  >
                    <span>{t("hero.ctaAdvertiser")}</span>
                    <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                  </Link>
                  <Link
                    href="/login"
                    className="inline-flex items-center justify-center px-5 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-white/12 hover:bg-white/20 text-white border border-white/25 transition-colors min-h-[48px]"
                  >
                    {t("nav.login")}
                  </Link>
                </div>

                <p className="text-xs text-amber-200/90">{t("hero.feeNote")}</p>

                <div className="pt-4 grid grid-cols-3 gap-4 max-w-lg border-t border-white/15">
                  <div>
                    <p className="text-xl sm:text-2xl font-extrabold text-[#2EC13A] font-[family-name:var(--font-mono)] tabular-nums">
                      <bdi dir="ltr">Rs. 5,000</bdi>
                    </p>
                    <p className="text-xs text-slate-200">{t("hero.stat1")}</p>
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-extrabold text-amber-300 font-[family-name:var(--font-mono)] tabular-nums">
                      <bdi dir="ltr">Rs. 1,000</bdi>
                    </p>
                    <p className="text-xs text-slate-200">{t("hero.stat2")}</p>
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-extrabold text-cyan-300 font-[family-name:var(--font-mono)] tabular-nums">
                      30 Days
                    </p>
                    <p className="text-xs text-slate-200">Per-post window</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Official Logo Animation Showcase + Rate Card */}
              <div className="lg:col-span-5 space-y-5">
                <div className={`relative rounded-3xl overflow-hidden border border-white/25 bg-[#061631]/80 shadow-2xl ${animationsPaused ? "" : "ve-sweep float-slow"}`}>
                  <video
                    src="/brand/intro/viewearn-intro-720.mp4"
                    poster="/brand/intro/viewearn-intro-poster.jpg"
                    autoPlay={!animationsPaused}
                    muted
                    loop
                    playsInline
                    aria-hidden="true"
                    className="w-full aspect-video object-cover"
                  />
                </div>

                <div className="glass-card-step !min-h-0 p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-200">{t("hero.splitLabel")}</span>
                    <span className="text-amber-300">{t("hero.splitTitle")}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl bg-slate-950/40 border border-white/15 p-2.5">
                      <span className="block text-[10px] text-slate-300">Charge</span>
                      <span className="font-mono font-bold text-sm text-white">{formatPkr(chargeRate)}</span>
                    </div>
                    <div className="rounded-xl bg-slate-950/40 border border-white/15 p-2.5">
                      <span className="block text-[10px] text-slate-300">Publisher</span>
                      <span className="font-mono font-bold text-sm text-[#2EC13A]">{formatPkr(promoterRate)}</span>
                    </div>
                    <div className="rounded-xl bg-slate-950/40 border border-white/15 p-2.5">
                      <span className="block text-[10px] text-slate-300">Margin</span>
                      <span className="font-mono font-bold text-sm text-amber-300">{formatPkr(marginRate)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-100">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#2EC13A] shrink-0" />
                    <span>{t("hero.verifyNote")}</span>
                  </div>
                </div>
              </div>
            </div>

            <a
              href="#how"
              className="mt-10 inline-flex items-center gap-2 text-xs font-bold text-cyan-200/90 hover:text-amber-300 transition-colors"
            >
              <ChevronDown className="w-4 h-4 animate-bounce" />
              {isUr ? "نیچے سکرول کریں" : "Scroll to explore"}
            </a>
          </div>
        </section>

        {/* CHAPTER 2: How It Works (Frosted Glass Cards + Gradient Icons) */}
        <section id="how" className="py-16 sm:py-20 ve-hero text-white border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full ve-reveal">
            <div className="max-w-2xl mb-12">
              <h2 className="text-3xl font-extrabold text-white tracking-tight">{t("flow.title")}</h2>
              <p className="mt-2.5 text-slate-200">{t("flow.subtitle")}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {[
                {
                  step: "1",
                  title: t("flow.step1.title"),
                  desc: t("flow.step1.desc"),
                  icon: Download,
                  badge: "from-[#2D8CFF] to-[#0A5CD6] border-blue-200/50",
                },
                {
                  step: "2",
                  title: t("flow.step2.title"),
                  desc: t("flow.step2.desc"),
                  icon: Share2,
                  badge: "from-[#2EC13A] to-[#1FA32A] border-emerald-200/50",
                },
                {
                  step: "3",
                  title: t("flow.step3.title"),
                  desc: t("flow.step3.desc"),
                  icon: Link2,
                  badge: "from-[#FFC83D] to-[#F5B316] border-amber-200/60 text-[#071B4D]",
                },
                {
                  step: "4",
                  title: t("flow.step4.title"),
                  desc: t("flow.step4.desc"),
                  icon: Wallet,
                  badge: "from-[#38BDF8] to-[#0284C7] border-sky-200/50",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="glass-card-step p-6 sm:p-7 flex flex-col justify-between h-full"
                  >
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <span
                          className={`w-14 h-14 rounded-2xl bg-gradient-to-br border shadow-lg flex items-center justify-center shrink-0 ${item.badge}`}
                        >
                          <Icon className="w-7 h-7" strokeWidth={2.2} />
                        </span>
                        <span className="text-sm font-extrabold font-[family-name:var(--font-mono)] text-white/60">
                          0{item.step}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-lg font-extrabold text-white mb-2">{item.title}</h3>
                        <p className="text-sm text-slate-100/90 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                    <div className="pt-5 mt-5 border-t border-white/15 flex items-center justify-between text-[11px] font-bold text-amber-200/90">
                      <span>Step 0{item.step}</span>
                      <span className="w-2 h-2 rounded-full bg-[#2EC13A]" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CHAPTER 3: Two Sides, One Marketplace */}
        <section id="sides" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ve-reveal">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-[#071B4D] tracking-tight">
              {isUr ? "ایک مارکیٹ پلیس، دو فریق" : "One Marketplace, Two Sides"}
            </h2>
            <p className="mt-2 text-[#5B6B8C]">
              Every view, ID, and rupee is traceable between Publishers and Advertisers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white border-2 border-[#0A5CD6]/20 hover:border-[#0A5CD6] p-7 shadow-sm space-y-4 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#0A5CD6]">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#071B4D]">For Publishers</h3>
              <p className="text-sm text-[#5B6B8C] leading-relaxed">
                Download approved brand ads, publish across TikTok, Instagram, Facebook, or YouTube, add multiple post links against an Advertiser / Ad Post ID, and earn <strong>Rs. 5,000 per 1M verified views</strong> after each post&apos;s 30-day window.
              </p>
              <Link href="/register" className="cta-primary inline-flex items-center gap-2 px-5 py-3 text-sm">
                Join as a Publisher — Rs. 1,000 <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
              </Link>
            </div>
            <div className="rounded-3xl bg-[#071B4D] text-white border-2 border-amber-400/35 hover:border-amber-400 p-7 shadow-md space-y-4 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center text-amber-300">
                <Megaphone className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-white">For Advertisers</h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                Create multiple prepaid Ad Posts (`AP-YYYY-######`) in one session, reserve budgets at <strong>Rs. 7,500 per 1M verified views</strong>, watch live views per post, and get unused prepaid budget refunded automatically when windows close.
              </p>
              <Link href="/register/advertiser" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071B4D] font-extrabold text-sm">
                Join as an Advertiser — Rs. 1,000 <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
              </Link>
            </div>
          </div>
        </section>

        {/* CHAPTER 4: Where the Money Flows & 30-Day Window */}
        <section id="money-flow" className="py-16 bg-white border-y border-slate-200/80 ve-reveal">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold text-[#071B4D] tracking-tight">
                {isUr ? "رقم کہاں سے کہاں جاتی ہے اور 30 دن کا اصول" : "Where the Money Flows & The 30-Day Window"}
              </h2>
              <p className="mt-2 text-[#5B6B8C]">
                Example of the published rate: 1M verified views = Rs. 7,500 advertiser charge → Rs. 5,000 Publisher reward + Rs. 2,500 platform margin.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-3 text-xs">
              {[
                { label: "1. Prepay", desc: "Advertiser reserves Ad Post budget", icon: Wallet },
                { label: "2. Go Live", desc: "Admin approves AP-ID & #tag", icon: CheckCircle2 },
                { label: "3. Publish", desc: "Publisher adds PP-ID link(s)", icon: Link2 },
                { label: "4. Verify", desc: "Real views tracked with source", icon: Eye },
                { label: "5. Day 30", desc: "Final audit unlocks reward", icon: Clock },
                { label: "6. Payout", desc: "Paid on 1st or 15th (PKT)", icon: CalendarDays },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl bg-[#F6F9FF] border border-[#D9E3F5] p-4 space-y-2">
                  <s.icon className="w-5 h-5 text-[#0A5CD6]" />
                  <p className="font-extrabold text-[#071B4D]">{s.label}</p>
                  <p className="text-slate-600 leading-snug">{s.desc}</p>
                </div>
              ))}
            </div>
            <Link href="/transparency" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0A5CD6] hover:underline">
              Read the full Transparency Center <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
            </Link>
          </div>
        </section>

        {/* CHAPTER 5: Interactive Earning Calculator */}
        <section id="calculator" className="py-12 sm:py-16 bg-slate-100/80 border-b border-slate-200/80 ve-reveal">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8">
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t("calc.heading")}</h2>
              <p className="mt-2 text-slate-600">{t("calc.sub")}</p>
            </div>
            <EarningCalculator
              promoterRate={promoterRate}
              campaignChargeRate={chargeRate}
              platformMarginRate={marginRate}
            />
          </div>
        </section>

        {/* Live Campaigns (only shown when real active campaigns exist) */}
        {campaigns.length > 0 && (
          <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full ve-reveal">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t("campaigns.heading")}</h2>
                <p className="mt-2 text-slate-600">{t("campaigns.sub")}</p>
              </div>
              <Link
                href="/campaigns"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                {t("campaigns.viewAll")}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {campaigns.map((c) => {
                const pct = c.budgetPkr > 0 ? Math.min(100, Math.round((c.spentPkr / c.budgetPkr) * 100)) : 0;
                return (
                  <div
                    key={c.id}
                    className="rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col shadow-xs hover:-translate-y-1 transition-transform"
                  >
                    <div className="relative aspect-video bg-slate-900 overflow-hidden">
                      <img src={c.thumbnailUrl} alt={c.title} className="w-full h-full object-cover" />
                      <span className="absolute top-3 start-3 px-2.5 py-1 rounded-md text-[11px] font-bold bg-slate-950/80 text-white backdrop-blur-xs">
                        {c.category}
                      </span>
                      <span className="absolute bottom-3 end-3 px-2 py-0.5 rounded bg-slate-950/80 text-white text-[11px] font-mono">
                        {c.videoDuration}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <p className="text-xs font-semibold text-blue-600">{c.brandName}</p>
                        <h3 className="text-sm font-bold text-slate-900 mt-1 line-clamp-2">{c.title}</h3>
                        <p className="text-xs text-slate-500 mt-2 line-clamp-2">{c.description}</p>
                      </div>
                      <div className="space-y-3 pt-2 border-t border-slate-100">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-500">Publisher Rate</span>
                          <span className="font-bold text-emerald-700 font-[family-name:var(--font-mono)]">
                            {formatPkr(c.promoterRewardPerMillion)} / 1M
                          </span>
                        </div>
                        <div>
                          <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                            <span>Budget ({pct}%)</span>
                            <span>{formatViews(c.verifiedViewsTotal)} verified</span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                            <div className="h-full rounded-full bg-blue-600" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                        <Link
                          href="/promotion-center"
                          className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold bg-[#0B1B3A] text-white hover:bg-blue-600 transition-colors"
                        >
                          <Play className="w-3.5 h-3.5" />
                          {t("campaigns.cta")}
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* CHAPTER 6: Supported Social Platforms */}
        <section id="platforms" className="py-16 mesh-navy text-white ve-reveal">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="text-3xl font-extrabold tracking-tight">{t("platforms.heading")}</h2>
              <p className="mt-2 text-slate-200">{t("platforms.sub")}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
              {PLATFORMS.map((p) => {
                const Icon = p.Icon;
                return (
                  <div key={p.name} className="glass-card-step !min-h-0 p-5 flex flex-col h-full min-w-0">
                    <span
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 shadow-sm shrink-0 ${p.badgeBg}`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="text-base font-bold text-white">{p.name}</h3>
                    <p className="text-xs font-semibold text-[#2EC13A] mt-1">{p.format}</p>
                    <p className="text-xs text-slate-100 mt-3 leading-relaxed">{p.reach}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CHAPTER 7 & 8: Payout Calendar & Honest Fee Card */}
        <section id="payouts" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ve-reveal">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white border border-[#D9E3F5] p-7 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 text-[#071B4D]">
                <CalendarDays className="w-6 h-6 text-[#0A5CD6]" />
                <h2 className="text-2xl font-extrabold">
                  {isUr ? "ادائیگیاں ہر مہینے کی 1 اور 15 تاریخ کو" : "Payouts on the 1st & 15th (PKT)"}
                </h2>
              </div>
              <p className="text-sm text-[#5B6B8C] leading-relaxed">
                Verified earnings unlock after each post&apos;s 30-day window and automatically join the next scheduled payout date via JazzCash, Easypaisa, or Bank Transfer.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                  <p className="text-2xl font-extrabold text-[#1FA32A] font-mono">1st</p>
                  <p className="text-xs font-semibold text-emerald-900">Of every month</p>
                </div>
                <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-center">
                  <p className="text-2xl font-extrabold text-[#0A5CD6] font-mono">15th</p>
                  <p className="text-xs font-semibold text-blue-900">Of every month</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-[#071B4D] text-white border border-amber-400/30 p-7 shadow-md space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Honest Fee &amp; Earnings Policy
              </div>
              <h2 className="text-2xl font-extrabold">
                One-Time Rs. 1,000 Lifetime Registration
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                Applies once to each Publisher or Advertiser account with no monthly fees. Earnings depend strictly on verified eligible views and available campaigns — rewards are never guaranteed.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/join" className="cta-primary px-5 py-2.5 text-sm">Choose Role &amp; Join</Link>
                <Link href="/verification-policy" className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-semibold">
                  Verification Policy
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 9: FAQ */}
        <section id="faq" className="py-16 bg-slate-100/80 border-t border-slate-200 ve-reveal">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-2 mb-8">
              <HelpCircle className="w-6 h-6 text-[#0A5CD6]" />
              <h2 className="text-3xl font-extrabold text-[#071B4D] tracking-tight">{t("faq.title")}</h2>
            </div>
            <div className="space-y-4">
              {FAQS.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl bg-white border border-slate-200 p-5 open:border-[#0A5CD6]/40 transition-colors"
                >
                  <summary className="flex items-center justify-between cursor-pointer font-bold text-[#071B4D] text-sm sm:text-base list-none">
                    <span>{isUr ? item.qUr : item.q}</span>
                    <span className="ms-4 text-slate-400 group-open:rotate-45 transition-transform text-xl leading-none">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{isUr ? item.aUr : item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER 10: Final CTA */}
        <section id="final-cta" className="py-16 ve-hero text-white text-center border-t border-white/15">
          <div className="max-w-3xl mx-auto px-4 space-y-5">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              {isUr ? "شروع کرنے کے لیے تیار ہیں؟" : "Ready to Start With ViewEarn?"}
            </h2>
            <p className="text-sm sm:text-base text-slate-200">
              Choose your role to register with a one-time Rs. 1,000 lifetime fee. No monthly renewals.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link href="/register" className="cta-primary px-6 py-3.5 text-sm sm:text-base">
                {t("hero.ctaFee")}
              </Link>
              <Link
                href="/register/advertiser"
                className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071B4D] font-extrabold text-sm sm:text-base transition-colors"
              >
                {t("hero.ctaAdvertiser")}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
