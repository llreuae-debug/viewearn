"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PortalShell } from "@/components/PortalShell";
import { formatPkr, formatViews } from "@/lib/calculations";
import { Download, Copy, Check, Film, Calendar, Hash, UploadCloud } from "lucide-react";

interface Asset {
  id: string;
  title: string;
  assetType: string;
  fileUrl: string;
  fileSize: string;
  dimensions: string;
  duration: string | null;
  captionText: string | null;
  hashtags: string | null;
  downloadCount: number;
}

interface Campaign {
  id: string;
  title: string;
  brandName: string;
  category: string;
  description: string;
  instructions: string;
  requiredHashtags: string[];
  allowedPlatforms: string[];
  thumbnailUrl: string;
  videoUrl: string;
  videoDuration: string;
  budgetPkr: number;
  spentPkr: number;
  remainingBudgetPkr: number;
  budgetUtilizationPct: number;
  promoterRewardPerMillion: number;
  maxPayableViewsPerPost: number;
  startDate: string;
  endDate: string;
  status: string;
  isDemo: boolean;
  assets: Asset[];
}

export default function PromotionCenterPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [platformFilter, setPlatformFilter] = useState<string>("ALL");

  useEffect(() => {
    fetch("/api/campaigns")
      .then((r) => r.json())
      .then((d) => setCampaigns(d.campaigns || []))
      .finally(() => setLoading(false));
  }, []);

  async function handleDownload(asset: Asset) {
    try {
      await fetch(`/api/assets/${asset.id}/download`, { method: "POST" });
      setCampaigns((prev) =>
        prev.map((c) => ({
          ...c,
          assets: c.assets.map((a) =>
            a.id === asset.id ? { ...a, downloadCount: a.downloadCount + 1 } : a
          ),
        }))
      );
    } catch {
      // still allow download
    }
    const link = document.createElement("a");
    link.href = asset.fileUrl;
    link.download = asset.title.replace(/[^a-z0-9-_]+/gi, "-").toLowerCase();
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function handleCopy(id: string, text: string) {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  }

  const filtered =
    platformFilter === "ALL"
      ? campaigns
      : campaigns.filter((c) => c.allowedPlatforms.includes(platformFilter));

  return (
    <PortalShell
      title="Promotion Center"
      subtitle="Download approved company ads, vertical 9:16 reels, square videos, banners, and hashtags"
    >
      <div className="space-y-6">
        {/* Platform Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200">
          <div className="flex flex-wrap gap-2">
            {["ALL", "TIKTOK", "INSTAGRAM_REELS", "FACEBOOK", "YOUTUBE_SHORTS", "YOUTUBE"].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPlatformFilter(p)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  platformFilter === p
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {p === "ALL" ? "All Platforms" : p.replace(/_/g, " ")}
              </button>
            ))}
          </div>
          <span className="text-xs text-slate-500 font-medium">
            {filtered.length} active campaign{filtered.length === 1 ? "" : "s"} available
          </span>
        </div>

        {loading ? (
          <div className="p-12 text-center text-sm text-slate-500">Loading promotional assets...</div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-white border border-slate-200 text-sm text-slate-500">
            No active campaigns match this platform filter.
          </div>
        ) : (
          <div className="space-y-8">
            {filtered.map((c) => (
              <div
                key={c.id}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Video & Thumbnail Column */}
                  <div className="lg:col-span-5 bg-slate-950 p-5 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          {c.status} {c.isDemo ? "• Demo Data" : ""}
                        </span>
                        <span className="text-xs font-mono text-slate-300">
                          Duration: {c.videoDuration}
                        </span>
                      </div>
                      <video
                        controls
                        poster={c.thumbnailUrl}
                        src={c.videoUrl}
                        className="w-full aspect-video rounded-xl bg-black object-cover border border-white/10"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={c.videoUrl}
                        download
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        Download Main Video
                      </a>
                      <Link
                        href={`/submit-post?campaignId=${c.id}`}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-colors"
                      >
                        <UploadCloud className="w-4 h-4" />
                        Submit Post
                      </Link>
                    </div>
                  </div>

                  {/* Campaign Details & Assets Column */}
                  <div className="lg:col-span-7 p-6 space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold text-blue-600">{c.brandName}</p>
                        <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">{c.title}</h2>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-500">Promoter Rate</p>
                        <p className="text-lg font-extrabold text-emerald-700 font-[family-name:var(--font-mono)]">
                          {formatPkr(c.promoterRewardPerMillion)} / 1M
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">{c.description}</p>

                    {/* Meta Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                        <span className="text-slate-500 block">Remaining Budget</span>
                        <span className="font-bold text-slate-900 font-mono">
                          {formatPkr(c.remainingBudgetPkr)}
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                        <span className="text-slate-500 block">Max Views / Post</span>
                        <span className="font-bold text-slate-900 font-mono">
                          {formatViews(c.maxPayableViewsPerPost)}
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                        <span className="text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> Start Date
                        </span>
                        <span className="font-bold text-slate-900">
                          {new Date(c.startDate).toLocaleDateString("en-PK")}
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                        <span className="text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> End Date
                        </span>
                        <span className="font-bold text-slate-900">
                          {new Date(c.endDate).toLocaleDateString("en-PK")}
                        </span>
                      </div>
                    </div>

                    {/* Instructions & Hashtags */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-100">
                        <p className="text-xs font-bold text-blue-900 mb-1.5">Campaign Instructions</p>
                        <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed">
                          {c.instructions}
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold text-slate-900 flex items-center gap-1">
                            <Hash className="w-3.5 h-3.5 text-blue-600" /> Required Hashtags
                          </p>
                          <button
                            type="button"
                            onClick={() => handleCopy(`tags-${c.id}`, c.requiredHashtags.join(" "))}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:underline cursor-pointer"
                          >
                            {copiedId === `tags-${c.id}` ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                            {copiedId === `tags-${c.id}` ? "Copied" : "Copy tags"}
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {c.requiredHashtags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-xs font-mono text-slate-700"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="pt-1">
                          <p className="text-[11px] font-semibold text-slate-500 mb-1">Allowed Platforms:</p>
                          <div className="flex flex-wrap gap-1.5">
                            {c.allowedPlatforms.map((pl) => (
                              <span
                                key={pl}
                                className="px-2 py-0.5 rounded bg-slate-200/80 text-[11px] font-semibold text-slate-700"
                              >
                                {pl.replace(/_/g, " ")}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Downloadable Materials List */}
                    {c.assets.length > 0 && (
                      <div className="space-y-2.5">
                        <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                          <Film className="w-4 h-4 text-blue-600" />
                          Downloadable Creative Pack ({c.assets.length})
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {c.assets.map((asset) => (
                            <div
                              key={asset.id}
                              className="p-3.5 rounded-xl border border-slate-200 bg-white flex flex-col justify-between gap-2.5"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-xs font-bold text-slate-900">{asset.title}</span>
                                  <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-mono text-slate-600">
                                    {asset.assetType.replace(/_/g, " ")}
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-500 mt-1">
                                  {asset.dimensions} &middot; {asset.fileSize} &middot; {asset.downloadCount} downloads
                                </p>
                                {asset.captionText && (
                                  <p className="text-[11px] text-slate-600 mt-1.5 italic line-clamp-2">
                                    &ldquo;{asset.captionText}&rdquo;
                                  </p>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleDownload(asset)}
                                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold transition-colors cursor-pointer"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                  Download
                                </button>
                                {asset.captionText && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleCopy(
                                        `cap-${asset.id}`,
                                        `${asset.captionText}\n\n${asset.hashtags || ""}`
                                      )
                                    }
                                    className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                                  >
                                    {copiedId === `cap-${asset.id}` ? "Copied" : "Copy Caption"}
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PortalShell>
  );
}
