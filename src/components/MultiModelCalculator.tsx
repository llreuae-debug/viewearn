"use client";

import { useState } from "react";
import {
  calculateMultiModelEstimate,
  type EarningModelKey,
} from "@/lib/creator-marketplace";
import { Calculator, AlertTriangle } from "lucide-react";

export function MultiModelCalculator() {
  const [model, setModel] = useState<EarningModelKey>("PER_MILLION");
  const [videos, setVideos] = useState(5);
  const [viewsPerVideo, setViewsPerVideo] = useState(50_000);
  const [campaigns, setCampaigns] = useState(2);
  const [ratePerMillion, setRatePerMillion] = useState(5000);
  const [fixedFeePerVideo, setFixedFeePerVideo] = useState(500);

  const result = calculateMultiModelEstimate({
    model,
    videos,
    viewsPerVideo,
    campaigns,
    ratePerMillion,
    fixedFeePerVideo,
  });

  return (
    <section className="rounded-3xl bg-white border border-[#D9E3F5] p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A5CD6] mb-1">
            <Calculator className="w-4 h-4" />
            Multi-Model Creator Estimator
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#071B4D]">
            Estimate Earnings Across Videos &amp; Campaigns
          </h2>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 border border-slate-200 p-1 text-xs font-bold">
          {[
            { key: "PER_MILLION", label: "Per 1M Views" },
            { key: "PER_THOUSAND", label: "Per 1K Views" },
            { key: "FIXED_VIDEO", label: "Fixed / Video" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setModel(tab.key as EarningModelKey)}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                model === tab.key
                  ? "bg-[#071B4D] text-white shadow-sm"
                  : "text-slate-600 hover:text-[#071B4D]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Videos per Campaign
          </label>
          <input
            type="number"
            min={1}
            max={100}
            value={videos}
            onChange={(e) => setVideos(Number(e.target.value) || 1)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Number of Campaigns
          </label>
          <input
            type="number"
            min={1}
            max={50}
            value={campaigns}
            onChange={(e) => setCampaigns(Number(e.target.value) || 1)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Est. Views per Video
          </label>
          <input
            type="number"
            min={0}
            step={5000}
            value={viewsPerVideo}
            onChange={(e) => setViewsPerVideo(Number(e.target.value) || 0)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
          />
        </div>
        <div>
          {model === "FIXED_VIDEO" ? (
            <>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Fixed Fee / Approved Video (PKR)
              </label>
              <input
                type="number"
                min={0}
                step={100}
                value={fixedFeePerVideo}
                onChange={(e) => setFixedFeePerVideo(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
              />
            </>
          ) : (
            <>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Rate per 1M Views (PKR)
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={ratePerMillion}
                onChange={(e) => setRatePerMillion(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
              />
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl bg-[#071B4D] text-white p-5 text-center">
        <div>
          <p className="text-xs text-slate-300 font-semibold">Total Videos</p>
          <p className="text-2xl font-extrabold font-mono mt-1">
            {result.totalVideos.toLocaleString("en-PK")}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-300 font-semibold">Est. Total Views</p>
          <p className="text-2xl font-extrabold font-mono text-cyan-300 mt-1">
            {result.totalViews.toLocaleString("en-PK")}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-300 font-semibold">Est. Creator Reward</p>
          <p className="text-2xl font-extrabold font-mono text-amber-300 mt-1">
            Rs. {result.estimatedPkr.toLocaleString("en-PK")}
          </p>
        </div>
      </div>

      <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <span>
          <strong>Non-Guaranteed Estimate:</strong> Actual payouts depend strictly on eligible verified views, active campaign budgets, and admin-configured rates.
        </span>
      </p>
    </section>
  );
}
