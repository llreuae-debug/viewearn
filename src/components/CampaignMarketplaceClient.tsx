"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPkr, formatViews } from "@/lib/calculations";
import { CAMPAIGN_CATEGORIES } from "@/lib/creator-marketplace";
import {
  CheckCircle2,
  Calendar,
  Play,
  UploadCloud,
  Send,
  X,
  Megaphone,
  Award,
} from "lucide-react";

export interface MarketplaceCampaign {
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
  earningModel?: string;
  fixedFeePerVideoPkr?: number;
  maxPayableViewsPerPost: number;
  approvalRequirements: string;
  minCreatorLevel?: string;
  endDate: string;
  assetsCount: number;
}

export function CampaignMarketplaceClient({ campaigns }: { campaigns: MarketplaceCampaign[] }) {
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [appMap, setAppMap] = useState<Record<string, string>>({});
  const [applyTarget, setApplyTarget] = useState<MarketplaceCampaign | null>(null);
  const [pitch, setPitch] = useState("");
  const [sampleUrl, setSampleUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/campaigns/applications")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.applications)) {
          const map: Record<string, string> = {};
          for (const a of d.applications) {
            if (a.campaignId) map[a.campaignId] = a.status;
          }
          setAppMap(map);
        }
      })
      .catch(() => {});
  }, []);

  const filtered =
    selectedCategory === "ALL"
      ? campaigns
      : campaigns.filter((c) => {
          const cat = c.category.toLowerCase();
          const target = CAMPAIGN_CATEGORIES.find((x) => x.key === selectedCategory);
          return (
            c.category === selectedCategory ||
            (target && cat.includes(target.labelEn.toLowerCase().split(" ")[0]))
          );
        });

  async function submitApplication(e: React.FormEvent) {
    e.preventDefault();
    if (!applyTarget) return;
    setSubmitting(true);
    setError("");
    setFeedback("");

    try {
      const res = await fetch("/api/campaigns/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          campaignId: applyTarget.id,
          pitch: pitch.trim(),
          sampleUrl: sampleUrl.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Please log in to apply for campaigns.");
      } else {
        setAppMap((prev) => ({ ...prev, [applyTarget.id]: "PENDING" }));
        setFeedback(data.message || "Application submitted for admin review.");
        setPitch("");
        setSampleUrl("");
        setTimeout(() => {
          setApplyTarget(null);
          setFeedback("");
        }, 1400);
      }
    } catch {
      setError("Network error while submitting application.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Category Filter Pills */}
      <div className="rounded-2xl bg-white border border-[#D9E3F5] p-4 shadow-xs flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory("ALL")}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
            selectedCategory === "ALL"
              ? "bg-[#071B4D] text-white"
              : "bg-slate-100 text-slate-700 hover:bg-blue-50"
          }`}
        >
          All Categories ({campaigns.length})
        </button>
        {CAMPAIGN_CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            type="button"
            onClick={() => setSelectedCategory(cat.key)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              selectedCategory === cat.key
                ? "bg-[#0A5CD6] text-white"
                : "bg-slate-100 text-slate-700 hover:bg-blue-50"
            }`}
          >
            {cat.labelEn}
          </button>
        ))}
      </div>

      {/* Empty State or Campaign Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#D9E3F5] p-12 text-center space-y-4 shadow-xs">
          <Megaphone className="w-11 h-11 text-[#0A5CD6] mx-auto" />
          <h2 className="text-xl font-extrabold text-[#071B4D]">
            No Live Campaigns Available Right Now
          </h2>
          <p className="text-sm text-[#5B6B8C] max-w-lg mx-auto">
            {selectedCategory === "ALL"
              ? "Approved brand campaigns appear here as soon as Advertisers fund and launch them. Check back soon, or launch your own campaign as an Advertiser."
              : "No active campaigns match this category yet. Switch to All Categories or check back soon."}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {selectedCategory !== "ALL" && (
              <button
                type="button"
                onClick={() => setSelectedCategory("ALL")}
                className="px-5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-[#071B4D] hover:bg-slate-50 cursor-pointer"
              >
                Show All Categories
              </button>
            )}
            <Link href="/register/advertiser" className="cta-primary px-5 py-2.5 text-xs sm:text-sm">
              Launch a Brand Campaign
            </Link>
            <Link
              href="/coaching"
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-bold text-[#071B4D] hover:bg-slate-50"
            >
              Visit Creator Coaching Center
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((c) => {
            const remaining = Math.max(0, c.budgetPkr - c.spentPkr);
            const pct = c.budgetPkr > 0 ? Math.min(100, Math.round((c.spentPkr / c.budgetPkr) * 100)) : 0;
            const appStatus = appMap[c.id];
            return (
              <div
                key={c.id}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/7] bg-slate-900 overflow-hidden">
                    <img src={c.thumbnailUrl} alt={c.title} className="w-full h-full object-cover" />
                    <span className="absolute top-3 start-3 px-2.5 py-1 rounded-md text-xs font-bold bg-slate-950/80 text-white">
                      {c.category}
                    </span>
                    <span className="absolute top-3 end-3 px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-500 text-slate-950 font-mono">
                      {c.earningModel === "FIXED_PER_VIDEO" && c.fixedFeePerVideoPkr
                        ? `${formatPkr(c.fixedFeePerVideoPkr)} / Video`
                        : `${formatPkr(c.promoterRewardPerMillion)} / 1M Views`}
                    </span>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-blue-600">{c.brandName}</p>
                        <h2 className="text-lg font-extrabold text-slate-900 mt-0.5">{c.title}</h2>
                      </div>
                      {c.minCreatorLevel && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-800 border border-indigo-200 shrink-0">
                          <Award className="w-3 h-3" /> {c.minCreatorLevel}+
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-600">{c.description}</p>

                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-700">Campaign Budget Utilization</span>
                        <span className="font-mono font-bold text-slate-900">{pct}% used</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                        <div className="h-full bg-blue-600 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                        <span>Total: <strong className="text-slate-800">{formatPkr(c.budgetPkr)}</strong></span>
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
                      <span><strong>Requirements:</strong> {c.approvalRequirements}</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-wrap gap-2.5">
                  {appStatus ? (
                    <span
                      className={`px-3.5 py-2.5 rounded-xl text-xs font-extrabold border ${
                        appStatus === "APPROVED"
                          ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                          : appStatus === "REJECTED"
                          ? "bg-red-50 text-red-700 border-red-200"
                          : "bg-amber-50 text-amber-900 border-amber-200"
                      }`}
                    >
                      Application: {appStatus}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setApplyTarget(c);
                        setError("");
                        setFeedback("");
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071B4D] text-xs font-extrabold cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" /> Apply
                    </button>
                  )}
                  <Link
                    href="/promotion-center"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Media ({c.assetsCount})
                  </Link>
                  <Link
                    href={`/submit-post?campaignId=${c.id}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
                  >
                    <UploadCloud className="w-3.5 h-3.5" />
                    Submit Post
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Apply Modal */}
      {applyTarget && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setApplyTarget(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white border border-[#D9E3F5] shadow-2xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-[#0A5CD6]">{applyTarget.brandName}</p>
                <h3 className="text-lg font-extrabold text-[#071B4D]">Apply to Campaign</h3>
                <p className="text-xs text-slate-500">{applyTarget.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setApplyTarget(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {error && <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">{error}</div>}
            {feedback && <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">{feedback}</div>}

            <form onSubmit={submitApplication} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  How will you promote this campaign?
                </label>
                <textarea
                  rows={3}
                  value={pitch}
                  onChange={(e) => setPitch(e.target.value)}
                  placeholder="Preferred format (faceless, talking head, product demo), target platforms, and content angle..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Sample Video / Portfolio URL (optional)
                </label>
                <input
                  type="url"
                  value={sampleUrl}
                  onChange={(e) => setSampleUrl(e.target.value)}
                  placeholder="https://tiktok.com/@you/video/..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full cta-primary py-3 text-xs sm:text-sm cursor-pointer disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Submit Application"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
