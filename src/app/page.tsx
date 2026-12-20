import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EarningCalculator } from "@/components/EarningCalculator";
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
import { CampaignStatus } from "@prisma/client";

export const dynamic = "force-dynamic";

const PLATFORMS = [
  { name: "TikTok", format: "9:16 Vertical Reels", reach: "Fastest organic discovery in Pakistan" },
  { name: "Instagram Reels", format: "9:16 & 1:1 Video", reach: "High-intent lifestyle & retail audiences" },
  { name: "Facebook", format: "Reels, Feed & Watch", reach: "Broad nationwide reach across all cities" },
  { name: "YouTube Shorts", format: "9:16 Short Video", reach: "Sustained search & feed views" },
  { name: "YouTube", format: "16:9 Long-form Video", reach: "Deep tech, finance & explainer reach" },
];

const FAQS = [
  {
    q: "How are promoter earnings calculated on ViewEarn?",
    a: "Standard campaigns pay Rs. 5,000 for every 1 Million eligible, verified views (Campaign Charge Rs. 7,500; Platform Margin Rs. 2,500). Rewards scale proportionally using Verified Views ÷ 1,000,000 × Campaign Promoter Rate. Some campaigns offer boosted rates.",
  },
  {
    q: "Is registration free?",
    a: "Yes. Joining ViewEarn as a Social Media Promoter, Affiliate Marketer, or Content Distribution Partner is free unless an administrator explicitly configures a fee.",
  },
  {
    q: "Why are views verified before payout?",
    a: "Companies pay ViewEarn for genuine promotional reach. Every submitted post goes through duplicate URL checks, automated fraud screening, and administrator or API verification so bot views and fake traffic are never rewarded.",
  },
  {
    q: "How can I withdraw my earnings in Pakistan?",
    a: "Once your verified views are approved and credited to your withdrawable balance (minimum Rs. 500), you can request payouts directly to JazzCash, Easypaisa, or any Pakistani Bank Transfer account.",
  },
  {
    q: "Can I submit the same post twice or earn after a campaign budget ends?",
    a: "No. Duplicate post URLs are automatically blocked, each verified view is paid only once, and campaigns automatically pause as soon as their approved budget is utilized.",
  },
];

export default async function HomePage() {
  let campaigns: {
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
  }[] = [];
  let settings: {
    defaultPromoterRewardPerMillion: number;
    defaultCampaignChargePerMillion: number;
    defaultPlatformMarginPerMillion: number;
    announcementBanner: string;
  } | null = null;

  try {
    const [dbCampaigns, dbSettings] = await Promise.all([
      prisma.campaign.findMany({
        where: { status: CampaignStatus.ACTIVE },
        orderBy: { createdAt: "desc" },
        take: 4,
      }),
      prisma.platformSetting.findUnique({ where: { id: "default" } }),
    ]);
    campaigns = dbCampaigns;
    settings = dbSettings;
  } catch {
    settings = {
      defaultPromoterRewardPerMillion: 5000,
      defaultCampaignChargePerMillion: 7500,
      defaultPlatformMarginPerMillion: 2500,
      announcementBanner:
        "Demo Preview Mode: Connect a PostgreSQL DATABASE_URL in Vercel Environment Variables to enable live database persistence.",
    };
    campaigns = [
      {
        id: "demo-1",
        title: "[DEMO] PayFast Pakistan — Zero-Fee Digital Wallet Launch",
        brandName: "PayFast Pakistan (Demo Brand)",
        category: "Fintech & Payments",
        description: "Promote PayFast Pakistan's zero-fee instant bank & wallet transfers across TikTok, Instagram Reels, and YouTube Shorts.",
        thumbnailUrl: "/assets/demo/payfast-thumb.svg",
        videoDuration: "0:30",
        budgetPkr: 150000,
        spentPkr: 22500,
        verifiedViewsTotal: 3000000,
        promoterRewardPerMillion: 5000,
        isDemo: true,
      },
      {
        id: "demo-2",
        title: "[DEMO] Khaadi Winter Pret — 48-Hour Flash Collection",
        brandName: "Khaadi Apparel (Demo Brand)",
        category: "Fashion & Retail",
        description: "Showcase the new Winter Pret collection across Instagram Reels, TikTok, and Facebook Pages.",
        thumbnailUrl: "/assets/demo/khaadi-thumb.svg",
        videoDuration: "0:25",
        budgetPkr: 90000,
        spentPkr: 9375,
        verifiedViewsTotal: 1250000,
        promoterRewardPerMillion: 5000,
        isDemo: true,
      },
      {
        id: "demo-3",
        title: "[DEMO] Foodpanda Pro — Free Delivery Across Pakistan",
        brandName: "Foodpanda Pakistan (Demo Brand)",
        category: "Food & Delivery",
        description: "Boosted promoter rate campaign! Earn Rs. 5,500 per 1 Million verified views promoting Foodpanda Pro.",
        thumbnailUrl: "/assets/demo/foodpanda-thumb.svg",
        videoDuration: "0:20",
        budgetPkr: 120000,
        spentPkr: 8000,
        verifiedViewsTotal: 1000000,
        promoterRewardPerMillion: 5500,
        isDemo: true,
      },
      {
        id: "demo-4",
        title: "[DEMO] Daraz Tech Clearance — Mega Electronics Sale",
        brandName: "Daraz Pakistan (Demo Brand)",
        category: "E-Commerce & Tech",
        description: "Share the official 16:9 YouTube & Facebook tech sale promo video with up to 50% off.",
        thumbnailUrl: "/assets/demo/daraz-thumb.svg",
        videoDuration: "0:45",
        budgetPkr: 75000,
        spentPkr: 3750,
        verifiedViewsTotal: 500000,
        promoterRewardPerMillion: 5000,
        isDemo: true,
      },
    ];
  }

  const promoterRate = settings?.defaultPromoterRewardPerMillion ?? 5000;
  const chargeRate = settings?.defaultCampaignChargePerMillion ?? 7500;
  const marginRate = settings?.defaultPlatformMarginPerMillion ?? 2500;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar dark />

      {/* Demo environment disclosure strip */}
      {settings?.announcementBanner && (
        <div className="bg-blue-600 text-white text-xs sm:text-sm py-2 px-4 text-center font-medium">
          {settings.announcementBanner}
        </div>
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#081020] text-white">
        <div
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            background:
              "radial-gradient(60% 55% at 15% 15%, rgba(37, 99, 235, 0.38), transparent 70%), radial-gradient(50% 50% at 85% 20%, rgba(16, 185, 129, 0.28), transparent 70%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs sm:text-sm font-semibold">
                <Sparkles className="w-4 h-4" />
                Earn Rs. 5,000 for Every 1 Million Verified Views.
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.08] text-white">
                PROMOTE CONTENT. GENERATE VIEWS. EARN REAL MONEY.
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                Join our social media promoter network. Download promotional videos, share them
                across your social media platforms, submit your post links, and earn rewards for
                verified views.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/25 transition-colors"
                >
                  Join as a Promoter
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-white/10 hover:bg-white/15 text-white border border-white/20 transition-colors"
                >
                  Member Login
                </Link>
                <Link
                  href="/campaigns"
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded-xl text-sm font-semibold text-emerald-300 hover:text-emerald-200 transition-colors"
                >
                  Browse Active Campaigns
                </Link>
              </div>

              <div className="pt-4 grid grid-cols-3 gap-4 max-w-lg border-t border-white/10">
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-white font-[family-name:var(--font-mono)] tabular-nums">
                    Rs. 5,000
                  </p>
                  <p className="text-xs text-slate-400">Per 1M Verified Views</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-emerald-400 font-[family-name:var(--font-mono)] tabular-nums">
                    Rs. 0
                  </p>
                  <p className="text-xs text-slate-400">Free Promoter Signup</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-blue-300 font-[family-name:var(--font-mono)] tabular-nums">
                    PKR
                  </p>
                  <p className="text-xs text-slate-400">JazzCash &middot; Easypaisa &middot; Bank</p>
                </div>
              </div>
            </div>

            {/* Right-side live rate & payout card */}
            <div className="lg:col-span-5">
              <div className="glass-dark rounded-2xl p-6 sm:p-7 shadow-2xl space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-400">Standard Campaign Split</p>
                    <h2 className="text-lg font-bold text-white">1 Million Verified Views</h2>
                  </div>
                  <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/25">
                    Transparent
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-400">Company Campaign Charge</p>
                      <p className="text-sm font-medium text-slate-200">Per 1M Verified Views</p>
                    </div>
                    <p className="text-xl font-bold text-white font-[family-name:var(--font-mono)] tabular-nums">
                      {formatPkr(chargeRate)}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-500/12 border border-emerald-400/30 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-emerald-300 font-semibold">Promoter Cash Reward</p>
                      <p className="text-sm font-medium text-white">Credited directly to wallet</p>
                    </div>
                    <p className="text-2xl font-extrabold text-emerald-400 font-[family-name:var(--font-mono)] tabular-nums">
                      {formatPkr(promoterRate)}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-400">ViewEarn Service Margin</p>
                      <p className="text-xs text-slate-400">Verification, hosting &amp; payout ops</p>
                    </div>
                    <p className="text-base font-bold text-blue-300 font-[family-name:var(--font-mono)] tabular-nums">
                      {formatPkr(marginRate)}
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-2 text-xs text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Every post is checked for duplicate links &amp; genuine organic views before payout.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            How ViewEarn Works
          </h2>
          <p className="mt-2.5 text-slate-600">
            Four clear steps from downloading an approved advertisement to withdrawing verified PKR rewards.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: "1",
              title: "Download Approved Ads",
              desc: "Pick an active brand campaign in the Promotion Center and download vertical reels, square clips, banners, and required hashtags.",
              icon: Download,
            },
            {
              step: "2",
              title: "Publish on Social Media",
              desc: "Share the video on your TikTok, Instagram Reels, Facebook, or YouTube account following the campaign instructions.",
              icon: Share2,
            },
            {
              step: "3",
              title: "Submit Post Link",
              desc: "Paste your published post URL, username, initial views, and screenshot in the portal. Status updates to Under Review.",
              icon: Link2,
            },
            {
              step: "4",
              title: "Verify Views & Withdraw",
              desc: "Once eligible organic views are verified, earnings credit automatically to your wallet for JazzCash, Easypaisa, or Bank payout.",
              icon: Wallet,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-bold font-[family-name:var(--font-mono)] text-slate-400">
                      STEP 0{item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Earning Calculator */}
      <section className="py-12 sm:py-16 bg-slate-100/80 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Calculate Your Potential Earnings
            </h2>
            <p className="mt-2 text-slate-600">
              See exact promoter payouts, campaign charges, and platform margins in Pakistani Rupees.
            </p>
          </div>
          <EarningCalculator
            promoterRate={promoterRate}
            campaignChargeRate={chargeRate}
            platformMarginRate={marginRate}
          />
        </div>
      </section>

      {/* Promotional Campaign Previews */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Active Promotional Campaigns
            </h2>
            <p className="mt-2 text-slate-600">
              Sample campaigns currently loaded in the platform (clearly labeled as Demo Data).
            </p>
          </div>
          <Link
            href="/campaigns"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            View all campaigns
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {campaigns.map((c) => {
            const pct = c.budgetPkr > 0 ? Math.min(100, Math.round((c.spentPkr / c.budgetPkr) * 100)) : 0;
            return (
              <div
                key={c.id}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col shadow-xs"
              >
                <div className="relative aspect-video bg-slate-900 overflow-hidden">
                  <img
                    src={c.thumbnailUrl}
                    alt={c.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-bold bg-slate-950/80 text-white backdrop-blur-xs">
                    {c.isDemo ? "Demo Campaign" : c.category}
                  </span>
                  <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-slate-950/80 text-white text-[11px] font-mono">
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
                      <span className="text-slate-500">Promoter Rate</span>
                      <span className="font-bold text-emerald-700 font-[family-name:var(--font-mono)]">
                        {formatPkr(c.promoterRewardPerMillion)} / 1M
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                        <span>Budget Used ({pct}%)</span>
                        <span>{formatViews(c.verifiedViewsTotal)} verified</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-blue-600"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                    <Link
                      href="/promotion-center"
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-blue-600 transition-colors"
                    >
                      <Play className="w-3.5 h-3.5" />
                      Download &amp; Promote
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Supported Social Platforms */}
      <section className="py-16 bg-[#081020] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-3xl font-extrabold tracking-tight">Supported Social Media Platforms</h2>
            <p className="mt-2 text-slate-300">
              Distribute approved brand videos across the channels where your audience already watches.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PLATFORMS.map((p) => (
              <div key={p.name} className="rounded-xl bg-white/6 border border-white/10 p-5">
                <p className="text-base font-bold text-white">{p.name}</p>
                <p className="text-xs font-semibold text-emerald-400 mt-1">{p.format}</p>
                <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">{p.reach}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Genuine Member Stories Policy */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="rounded-2xl bg-white border border-slate-200 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Verified Member Stories Policy
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Built on Real Payouts — Zero Fabricated Testimonials
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              ViewEarn publishes only genuine, verified promoter stories tied to completed campaign
              payouts. Because this workspace is initialized with sample demo campaigns, verified
              member testimonials will appear here automatically once real promoters opt in after
              their first completed withdrawal.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <Link
              href="/register"
              className="w-full text-center px-5 py-3 rounded-xl text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              Become a Founding Promoter
            </Link>
            <Link
              href="/how-it-works"
              className="w-full text-center px-5 py-3 rounded-xl text-sm font-semibold border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Read Verification Standards
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-14 bg-slate-100/70 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-8">
            <HelpCircle className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3.5">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl bg-white border border-slate-200 p-5 open:border-blue-300"
              >
                <summary className="font-bold text-slate-900 cursor-pointer list-none flex items-center justify-between gap-4">
                  <span>{item.q}</span>
                  <span className="text-blue-600 text-lg font-normal group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
