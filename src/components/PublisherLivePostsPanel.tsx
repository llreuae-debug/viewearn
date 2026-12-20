"use client";

import Link from "next/link";
import { useState } from "react";
import { CopyIdBadge } from "@/components/CopyIdBadge";
import { CalcInfoButton } from "@/components/CalcInfoButton";
import {
  type PublisherPostItem,
  calculatePublisherRewardPkr,
  computeWindowProgress,
} from "@/lib/marketplace";
import {
  Eye,
  Plus,
  ExternalLink,
  Clock,
  Lock,
  CheckCircle2,
  Search,
} from "lucide-react";

export function PublisherLivePostsPanel({ initialPosts = [] }: { initialPosts?: PublisherPostItem[] }) {
  const [search, setSearch] = useState("");
  const posts = initialPosts;

  const filtered = posts.filter((p) => {
    const q = search.trim().toUpperCase();
    if (!q) return true;
    return (
      p.displayId.toUpperCase().includes(q) ||
      p.adPostId.toUpperCase().includes(q) ||
      p.advertiserId.toUpperCase().includes(q) ||
      p.platform.toUpperCase().includes(q)
    );
  });

  const totalLiveViews = posts.reduce((s, p) => s + p.liveViews, 0);
  const totalDailyDelta = posts.reduce((s, p) => s + p.dailyDelta, 0);
  const lockedReward = posts
    .filter((p) => p.status === "IN_WINDOW")
    .reduce((s, p) => s + calculatePublisherRewardPkr(p.verifiedViews, p.rateRewardPerMillion), 0);
  const unlockedReward = posts
    .filter((p) => p.status === "UNLOCKED" || p.status === "PAID")
    .reduce((s, p) => s + calculatePublisherRewardPkr(p.verifiedViews, p.rateRewardPerMillion), 0);

  return (
    <section className="rounded-2xl bg-white border border-[#D9E3F5] shadow-sm overflow-hidden">
      <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-[#071B4D]">
            My Posts — Live Views &amp; 30-Day Windows
          </h2>
          <p className="text-xs text-[#5B6B8C]">
            Every post unlocks its verified-view reward after its own 30-day tracking window.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute start-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search PP / AP / ADV ID..."
              className="ps-8 pe-3 py-1.5 rounded-lg border border-slate-300 text-xs w-48"
            />
          </div>
          <Link
            href="/submit-post"
            className="px-3.5 py-2 rounded-lg bg-[#0A5CD6] text-white text-xs font-bold hover:bg-blue-700 inline-flex items-center gap-1 whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" /> Add Post Links
          </Link>
        </div>
      </div>

      {/* Live Views Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-slate-50/80 border-b border-slate-200 text-xs">
        <div className="rounded-xl bg-white border border-slate-200 p-3.5 flex items-center justify-between">
          <div>
            <p className="text-slate-500 font-semibold">Total Live Views</p>
            <p className="text-xl font-extrabold text-[#071B4D] font-mono">
              {totalLiveViews.toLocaleString("en-PK")}
            </p>
            <p className="text-[11px] font-bold text-[#1FA32A]">
              {totalDailyDelta > 0 ? `▲ +${totalDailyDelta.toLocaleString("en-PK")} today` : "No active snapshots yet"}
            </p>
          </div>
          <Eye className="w-6 h-6 text-[#0A5CD6]" />
        </div>
        <div className="rounded-xl bg-white border border-slate-200 p-3.5 flex items-center justify-between">
          <div>
            <p className="text-slate-500 font-semibold">Earned So Far (Locked)</p>
            <p className="text-xl font-extrabold text-amber-700 font-mono">
              Rs. {lockedReward.toLocaleString("en-PK")}
            </p>
            <p className="text-[11px] text-slate-500">Estimated · unlocks Day 30</p>
          </div>
          <Lock className="w-6 h-6 text-amber-600" />
        </div>
        <div className="rounded-xl bg-white border border-slate-200 p-3.5 flex items-center justify-between">
          <div>
            <p className="text-slate-500 font-semibold">Payable Now (Unlocked)</p>
            <p className="text-xl font-extrabold text-[#1FA32A] font-mono">
              Rs. {unlockedReward.toLocaleString("en-PK")}
            </p>
            <p className="text-[11px] text-slate-500">Joins next 1st / 15th payout</p>
          </div>
          <CheckCircle2 className="w-6 h-6 text-[#1FA32A]" />
        </div>
      </div>

      {/* Table or Empty State */}
      {filtered.length === 0 ? (
        <div className="py-12 px-4 text-center space-y-3">
          <p className="text-sm font-bold text-[#071B4D]">No posts submitted yet</p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Once you publish an approved Ad Post on TikTok, Instagram, Facebook, or YouTube, add your post link here to start your 30-day live-view tracking window.
          </p>
          <Link
            href="/submit-post"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0A5CD6] text-white text-xs font-bold hover:bg-blue-700"
          >
            <Plus className="w-3.5 h-3.5" /> Add your first post link
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-white text-[#071B4D] border-b border-slate-200">
                <th className="py-3 px-4 text-start font-bold">Post ID (PP)</th>
                <th className="py-3 px-4 text-start font-bold">Ad · Advertiser</th>
                <th className="py-3 px-4 text-start font-bold">Platform / Link</th>
                <th className="py-3 px-4 text-center font-bold">30-Day Window</th>
                <th className="py-3 px-4 text-end font-bold">Live Views</th>
                <th className="py-3 px-4 text-end font-bold">Verified</th>
                <th className="py-3 px-4 text-end font-bold">Reward (Rs.)</th>
                <th className="py-3 px-4 text-center font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((p) => {
                const w = computeWindowProgress(p.windowStart, 30);
                const reward = calculatePublisherRewardPkr(p.verifiedViews, p.rateRewardPerMillion);
                const isUnlocked = p.status === "UNLOCKED" || p.status === "PAID" || w.isComplete;

                return (
                  <tr key={p.displayId} className="hover:bg-blue-50/40">
                    <td className="py-3 px-4">
                      <CopyIdBadge id={p.displayId} />
                      <span className="block text-[10px] text-slate-500 mt-1">
                        {p.lastUpdatedLabel} · {p.sourceLabel}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-col gap-1">
                        <CopyIdBadge id={p.adPostId} />
                        <CopyIdBadge id={p.advertiserId} />
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-bold text-[#071B4D]">{p.platform}</span>
                      <a
                        href={p.postUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-[11px] text-[#0A5CD6] hover:underline mt-0.5"
                      >
                        {p.username || "Open post"} <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                    <td className="py-3 px-4">
                      <div className="w-28 mx-auto space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-bold text-slate-600">
                          <span className="inline-flex items-center gap-0.5">
                            <Clock className="w-3 h-3" />
                            Day {w.dayNumber}/30
                          </span>
                          <span>{w.progressPct}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className={`h-full ${isUnlocked ? "bg-[#1FA32A]" : "bg-[#0A5CD6]"}`}
                            style={{ width: `${w.progressPct}%` }}
                          />
                        </div>
                        <p className="text-[10px] text-slate-500 text-center">
                          {isUnlocked ? "Complete" : `Unlocks ${w.unlockDateLabel}`}
                        </p>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-end font-mono">
                      <span className="font-bold text-[#071B4D]">
                        {p.liveViews.toLocaleString("en-PK")}
                      </span>
                      {p.dailyDelta > 0 && (
                        <span className="block text-[10px] font-bold text-[#1FA32A]">
                          ▲ +{p.dailyDelta.toLocaleString("en-PK")}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-end font-mono font-semibold text-[#1FA32A]">
                      {p.verifiedViews.toLocaleString("en-PK")}
                    </td>
                    <td className="py-3 px-4 text-end font-mono">
                      <div className="inline-flex items-center gap-1 font-extrabold text-[#071B4D]">
                        <span>Rs. {reward.toLocaleString("en-PK")}</span>
                        <CalcInfoButton
                          title={`Post ${p.displayId} Reward`}
                          role="PUBLISHER"
                          displayId={p.displayId}
                          verifiedViews={p.verifiedViews}
                          excludedViews={p.excludedViews}
                          excludedReason={p.excludedReason}
                          ratePerMillion={p.rateRewardPerMillion}
                          resultPkr={reward}
                          statusLabel={isUnlocked ? "Verified & Unlocked" : `Locked (Day ${w.dayNumber}/30)`}
                          note={
                            isUnlocked
                              ? `Eligible for next scheduled payout on ${w.nextPayoutDateLabel}.`
                              : `Estimated reward unlocks on ${w.unlockDateLabel} after final Day 30 verification.`
                          }
                        />
                      </div>
                      <span className={`block text-[10px] font-semibold ${isUnlocked ? "text-[#1FA32A]" : "text-amber-700"}`}>
                        {isUnlocked ? "Unlocked" : "Estimated · Locked"}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                          isUnlocked
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-blue-50 text-[#0A5CD6] border-blue-200"
                        }`}
                      >
                        {isUnlocked ? "Unlocked" : "Tracking"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
