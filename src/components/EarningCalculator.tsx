"use client";

import { useState } from "react";
import { Calculator, CheckCircle2 } from "lucide-react";
import {
  calculateCampaignChargePkr,
  calculatePlatformMarginPkr,
  calculateRewardPkr,
  formatPkr,
} from "@/lib/calculations";

const TIERS = [
  { views: 100_000, label: "100,000" },
  { views: 250_000, label: "250,000" },
  { views: 500_000, label: "500,000" },
  { views: 1_000_000, label: "1 Million" },
  { views: 2_000_000, label: "2 Million" },
  { views: 5_000_000, label: "5 Million" },
  { views: 10_000_000, label: "10 Million" },
];

export function EarningCalculator({
  promoterRate = 5000,
  campaignChargeRate = 7500,
  platformMarginRate = 2500,
  compact = false,
}: {
  promoterRate?: number;
  campaignChargeRate?: number;
  platformMarginRate?: number;
  compact?: boolean;
}) {
  const [views, setViews] = useState<number>(1_000_000);

  const promoterReward = calculateRewardPkr(views, promoterRate);
  const campaignCharge = calculateCampaignChargePkr(views, campaignChargeRate);
  const platformMargin = calculatePlatformMarginPkr(views, platformMarginRate);

  return (
    <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 sm:p-8 border-b border-slate-100 bg-gradient-to-br from-slate-900 via-[#0B1730] to-slate-900 text-white">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-400/30 flex items-center justify-center text-blue-300">
              <Calculator className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold">Automated Earning Calculator</h3>
              <p className="text-xs text-slate-300">
                Formula: Verified Views &divide; 1,000,000 &times; {formatPkr(promoterRate)}
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/25">
            Pakistani Rupees (PKR)
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="views-input" className="text-sm font-medium text-slate-200">
                Verified Eligible Views
              </label>
              <input
                id="views-input"
                type="number"
                min={0}
                max={50_000_000}
                step={50_000}
                value={views}
                onChange={(e) => setViews(Math.max(0, Number(e.target.value) || 0))}
                className="w-44 px-3.5 py-2 rounded-lg bg-white/10 border border-white/20 text-right font-[family-name:var(--font-mono)] font-semibold text-white focus:outline-none focus:ring-2 focus:ring-blue-400 tabular-nums"
              />
            </div>

            <input
              type="range"
              min={50_000}
              max={10_000_000}
              step={50_000}
              value={Math.min(views, 10_000_000)}
              onChange={(e) => setViews(Number(e.target.value))}
              aria-label="Verified views slider"
              className="w-full accent-emerald-400 cursor-pointer h-2 bg-white/15 rounded-lg"
            />

            <div className="flex flex-wrap gap-2">
              {TIERS.map((t) => (
                <button
                  key={t.views}
                  type="button"
                  onClick={() => setViews(t.views)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    views === t.views
                      ? "bg-blue-600 text-white"
                      : "bg-white/10 text-slate-200 hover:bg-white/20"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-white/8 border border-white/15 p-5 space-y-3">
            <p className="text-xs font-medium text-slate-300">Estimated Promoter Cash Reward</p>
            <p className="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-[family-name:var(--font-mono)] tabular-nums">
              {formatPkr(promoterReward)}
            </p>
            <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-400 block">Campaign Charge</span>
                <span className="font-semibold text-white font-[family-name:var(--font-mono)] tabular-nums">
                  {formatPkr(campaignCharge)}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Platform Margin</span>
                <span className="font-semibold text-blue-300 font-[family-name:var(--font-mono)] tabular-nums">
                  {formatPkr(platformMargin)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {!compact && (
        <div className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <h4 className="text-sm font-bold text-slate-900">Transparent View-Based Reward Schedule</h4>
            <p className="text-xs text-slate-500 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Paid strictly on eligible, verified, organic views
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 text-xs">
                  <th className="py-2.5 pr-4 font-semibold">Verified Views</th>
                  <th className="py-2.5 px-4 font-semibold text-right">Campaign Charge</th>
                  <th className="py-2.5 px-4 font-semibold text-right">Promoter Reward</th>
                  <th className="py-2.5 pl-4 font-semibold text-right">Platform Margin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {TIERS.map((tier) => {
                  const isActive = views === tier.views;
                  return (
                    <tr
                      key={tier.views}
                      onClick={() => setViews(tier.views)}
                      className={`cursor-pointer transition-colors ${
                        isActive ? "bg-blue-50/70" : "hover:bg-slate-50"
                      }`}
                    >
                      <td className="py-3 pr-4 font-semibold text-slate-900">{tier.label}</td>
                      <td className="py-3 px-4 text-right text-slate-600 font-[family-name:var(--font-mono)]">
                        {formatPkr(calculateCampaignChargePkr(tier.views, campaignChargeRate))}
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-emerald-700 font-[family-name:var(--font-mono)]">
                        {formatPkr(calculateRewardPkr(tier.views, promoterRate))}
                      </td>
                      <td className="py-3 pl-4 text-right text-slate-500 font-[family-name:var(--font-mono)]">
                        {formatPkr(calculatePlatformMarginPkr(tier.views, platformMarginRate))}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
