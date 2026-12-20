import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { formatPkr, formatViews } from "@/lib/calculations";
import { CampaignStatus } from "@prisma/client";
import { CheckCircle2, Calendar, Play, UploadCloud } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function CampaignsPage() {
  let campaigns: {
    id: string;
    title: string;
    brandName: string;
    category: string;
    description: string;
    thumbnailUrl: string;
    budgetPkr: number;
    spentPkr: number;
    targetViews: number;
    promoterRewardPerMillion: number;
    maxPayableViewsPerPost: number;
    approvalRequirements: string;
    endDate: Date;
    isDemo: boolean;
    _count: { submissions: number; assets: number };
  }[] = [];

  try {
    campaigns = await prisma.campaign.findMany({
      where: { status: CampaignStatus.ACTIVE },
      include: { _count: { select: { submissions: true, assets: true } } },
      orderBy: { createdAt: "desc" },
    });
  } catch {
    campaigns = [];
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <section className="bg-[#081020] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Active Campaigns</h1>
            <p className="mt-2 text-slate-300 max-w-2xl text-sm sm:text-base">
              Browse live promotional campaigns with real-time remaining budgets and transparent PKR
              payout rates per 1 Million verified views.
            </p>
          </div>
          <Link
            href="/promotion-center"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold"
          >
            <Play className="w-4 h-4" />
            Open Promotion Center
          </Link>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {campaigns.map((c) => {
            const remaining = Math.max(0, c.budgetPkr - c.spentPkr);
            const pct = c.budgetPkr > 0 ? Math.min(100, Math.round((c.spentPkr / c.budgetPkr) * 100)) : 0;
            return (
              <div
                key={c.id}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/7] bg-slate-900 overflow-hidden">
                    <img src={c.thumbnailUrl} alt={c.title} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-xs font-bold bg-slate-950/80 text-white">
                      {c.isDemo ? "Demo Campaign" : c.category}
                    </span>
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-500 text-slate-950 font-mono">
                      {formatPkr(c.promoterRewardPerMillion)} / 1M Views
                    </span>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <p className="text-xs font-bold text-blue-600">{c.brandName}</p>
                      <h2 className="text-lg font-extrabold text-slate-900 mt-0.5">{c.title}</h2>
                      <p className="text-sm text-slate-600 mt-2">{c.description}</p>
                    </div>

                    {/* Budget Utilization */}
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-700">Campaign Budget Utilization</span>
                        <span className="font-mono font-bold text-slate-900">{pct}% used</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                        <div className="h-full bg-blue-600 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                        <span>Total Budget: <strong className="text-slate-800">{formatPkr(c.budgetPkr)}</strong></span>
                        <span>Remaining: <strong className="text-emerald-700">{formatPkr(remaining)}</strong></span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                      <div>
                        <span className="text-slate-500 block">Target Views</span>
                        <span className="font-bold text-slate-900 font-mono">{formatViews(c.targetViews)}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Max Payable / Post</span>
                        <span className="font-bold text-slate-900 font-mono">{formatViews(c.maxPayableViewsPerPost)}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> Ends
                        </span>
                        <span className="font-bold text-slate-900">
                          {new Date(c.endDate).toLocaleDateString("en-PK")}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 text-xs text-slate-600 bg-emerald-50/70 border border-emerald-100 rounded-xl p-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Approval Requirements:</strong> {c.approvalRequirements}</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-wrap gap-3">
                  <Link
                    href="/promotion-center"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Download Media ({c._count.assets})
                  </Link>
                  <Link
                    href={`/submit-post?campaignId=${c.id}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
                  >
                    <UploadCloud className="w-3.5 h-3.5" />
                    Submit Post Link
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
