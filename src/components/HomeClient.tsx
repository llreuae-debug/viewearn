"use client";

import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EarningCalculator } from "@/components/EarningCalculator";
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
} from "lucide-react";
import {
  TikTokIcon,
  InstagramIcon,
  FacebookIcon,
  YouTubeShortsIcon,
  YouTubeIcon,
} from "@/components/SocialIcons";
import { ViewEarnLogo } from "@/components/ViewEarnLogo";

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
    q: "How are promoter earnings calculated on ViewEarn?",
    qUr: "ویو ارن پر پروموٹر کی کمائی کا حساب کیسے لگایا جاتا ہے؟",
    a: "Standard campaigns pay Rs. 5,000 for every 1 Million eligible, verified views (Campaign Charge Rs. 7,500; Platform Margin Rs. 2,500). Rewards scale proportionally using Verified Views ÷ 1,000,000 × Campaign Promoter Rate.",
    aUr: "معیاری مہمات پر ہر 10 لاکھ تصدیق شدہ ویوز کے 5,000 روپے ملتے ہیں (کمپنی چارج 7,500 روپے، پلیٹ فارم مارجن 2,500 روپے)۔",
  },
  {
    q: "Is registration free?",
    qUr: "کیا رجسٹریشن مفت ہے؟",
    a: "Yes. Joining ViewEarn as a Social Media Promoter, Affiliate Marketer, or Content Distribution Partner is free unless an administrator explicitly configures a fee.",
    aUr: "جی ہاں، ویو ارن پر بطور پروموٹر رجسٹریشن بالکل مفت ہے۔",
  },
  {
    q: "Why are views verified before payout?",
    qUr: "ادائیگی سے پہلے ویوز کی تصدیق کیوں کی جاتی ہے؟",
    a: "Companies pay ViewEarn for genuine promotional reach. Every submitted post goes through duplicate URL checks, automated fraud screening, and administrator or API verification so bot views and fake traffic are never rewarded.",
    aUr: "کمپنیاں حقیقی ناظرین کے لیے ادائیگی کرتی ہیں۔ ڈپلیکیٹ لنک اور جعلی ویوز کو روکنے کے لیے ہر پوسٹ کی تصدیق کی جاتی ہے۔",
  },
  {
    q: "How can I withdraw my earnings in Pakistan?",
    qUr: "میں پاکستان میں اپنی کمائی کیسے نکال سکتا ہوں؟",
    a: "Once your verified views are approved and credited to your withdrawable balance (minimum Rs. 500), you can request payouts directly to JazzCash, Easypaisa, or any Pakistani Bank Transfer account.",
    aUr: "کم از کم 500 روپے دستیاب بیلنس ہونے پر آپ جاز کیش، ایزی پیسہ یا کسی بھی پاکستانی بینک اکاؤنٹ میں رقم نکال سکتے ہیں۔",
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

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar dark />

      {announcementBanner && (
        <div className="bg-blue-600 text-white text-xs sm:text-sm py-2 px-4 text-center font-medium">
          {announcementBanner}
        </div>
      )}

      {/* Hero Section with Official ViewEarn Gradient & Animated Logo */}
      <section className="relative overflow-hidden ve-hero text-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/18 border border-amber-300/45 text-amber-200 text-xs sm:text-sm font-bold">
                <Sparkles className="w-4 h-4 shrink-0 text-amber-300" />
                <span>{t("hero.badge")}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.2rem] font-extrabold tracking-tight leading-[1.12] text-white">
                {t("hero.title")}
              </h1>

              <p className="text-base sm:text-lg text-slate-100 max-w-2xl leading-relaxed">
                {t("hero.subtitle")}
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
                  <p className="text-xl sm:text-2xl font-extrabold text-blue-200 font-[family-name:var(--font-mono)] tabular-nums">
                    <bdi dir="ltr">PKR</bdi>
                  </p>
                  <p className="text-xs text-slate-200">{t("hero.stat3")}</p>
                </div>
              </div>
            </div>

            {/* Official Animated ViewEarn Logo Video + Rate Split Glass Card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl overflow-hidden border border-amber-300/35 shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-[#071B4D] ring-1 ring-white/15">
                <video
                  src="/brand/viewearn-hero.mp4"
                  poster="/brand/viewearn-logo.png"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  aria-label="ViewEarn animated logo — Turn social media views into income."
                  className="w-full h-auto aspect-video object-cover block"
                />
              </div>

              <div className="glass-card p-5 space-y-3 max-w-md mx-auto">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-amber-200">{t("hero.splitLabel")}</span>
                  <span className="font-mono font-bold text-white">{t("hero.splitTitle")}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-slate-950/40 border border-white/15 p-2.5">
                    <span className="block text-[10px] text-slate-300">Charge</span>
                    <span className="font-mono font-bold text-sm text-white">{formatPkr(chargeRate)}</span>
                  </div>
                  <div className="rounded-xl bg-green-500/25 border border-green-300/45 p-2.5">
                    <span className="block text-[10px] text-green-200 font-semibold">Promoter</span>
                    <span className="font-mono font-extrabold text-sm text-green-300">{formatPkr(promoterRate)}</span>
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
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-20 ve-hero text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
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

      {/* Interactive Earning Calculator */}
      <section className="py-12 sm:py-16 bg-slate-100/80 border-y border-slate-200/80">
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

      {/* Promotional Campaign Previews (hidden when no live campaigns exist) */}
      {campaigns.length > 0 && (
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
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

      {/* Supported Social Platforms with Glass Cards */}
      <section className="py-16 mesh-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-3xl font-extrabold tracking-tight">{t("platforms.heading")}</h2>
            <p className="mt-2 text-slate-200">{t("platforms.sub")}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
            {PLATFORMS.map((p) => {
              const Icon = p.Icon;
              return (
                <div key={p.name} className="glass-card p-5 flex flex-col h-full min-w-0">
                  <span
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 shadow-sm shrink-0 ${p.badgeBg}`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <p className="text-base font-bold text-white">{p.name}</p>
                  <p className="text-xs font-semibold text-emerald-300 mt-1">{p.format}</p>
                  <p className="text-xs text-slate-200 mt-2.5 leading-relaxed">{p.reach}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Genuine Member Stories Policy */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="rounded-2xl bg-white border border-slate-200 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {t("stories.badge")}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{t("stories.title")}</h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{t("stories.body")}</p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <Link
              href="/register"
              className="w-full text-center px-5 py-3 rounded-xl text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              {t("stories.cta1")}
            </Link>
            <Link
              href="/how-it-works"
              className="w-full text-center px-5 py-3 rounded-xl text-sm font-semibold border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors"
            >
              {t("stories.cta2")}
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-14 bg-slate-100/70 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-8">
            <HelpCircle className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{t("faq.title")}</h2>
          </div>
          <div className="space-y-3.5">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl bg-white border border-slate-200 p-5 open:border-blue-300"
              >
                <summary className="font-bold text-slate-900 cursor-pointer list-none flex items-center justify-between gap-4">
                  <span>{locale === "ur" ? item.qUr : item.q}</span>
                  <span className="text-blue-600 text-lg font-normal group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {locale === "ur" ? item.aUr : item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
