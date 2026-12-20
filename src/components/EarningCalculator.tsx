"use client";

import { useState } from "react";
import { Calculator, CheckCircle2 } from "lucide-react";
import {
  calculateCampaignChargePkr,
  calculatePlatformMarginPkr,
  calculateRewardPkr,
  formatPkr,
} from "@/lib/calculations";
import { useLanguage } from "@/components/LanguageProvider";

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
  const { t } = useLanguage();

  const promoterReward = calculateRewardPkr(views, promoterRate);
  const campaignCharge = calculateCampaignChargePkr(views, campaignChargeRate);
  const platformMargin = calculatePlatformMarginPkr(views, platformMarginRate);

  return (
    <div className="rounded-[20px] bg-white border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 sm:p-8 mesh-navy text-white">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-xl bg-blue-600/30 border border-blue-400/30 flex items-center justify-center text-blue-200">
              <Calculator className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold">{t("calc.title")}</h3>
              <p className="text-xs text-slate-300 font-mono">
                (Verified Views &divide; 1,000,000) &times; {formatPkr(promoterRate)}
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
            Pakistani Rupees (PKR)
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label htmlFor="views-input" className="text-sm font-medium text-slate-100">
                {t("calc.question")}
              </label>
              <input
                id="views-input"
                type="number"
                min={0}
                max={50_000_000}
                step={50_000}
                value={views}
                onChange={(e) => setViews(Math.max(0, Number(e.target.value) || 0))}
                className="w-44 px-3.5 py-2 rounded-xl bg-white/15 border border-white/25 text-end font-[family-name:var(--font-mono)] font-semibold text-white focus:outline-none focus:ring-2 focus:ring-blue-400 tabular-nums"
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
              className="w-full accent-emerald-400 cursor-pointer h-2 bg-white/20 rounded-lg"
            />

            <div className="flex flex-wrap gap-2">
              {TIERS.map((tier) => (
                <button
                  key={tier.views}
                  type="button"
                  onClick={() => setViews(tier.views)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer min-h-[36px] ${
                    views === tier.views
                      ? "bg-blue-600 text-white"
                      : "bg-white/12 text-slate-100 hover:bg-white/22"
                  }`}
                >
                  {tier.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 glass-card p-5 space-y-3">
            <p className="text-xs font-medium text-slate-200">{t("calc.estimated")}</p>
            <p className="text-3xl sm:text-4xl font-extrabold text-emerald-300 font-[family-name:var(--font-mono)] tabular-nums">
              {formatPkr(promoterReward)}
            </p>
            <div className="pt-3 border-t border-white/20 grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-300 block">{t("calc.charge")}</span>
                <span className="font-semibold text-white font-[family-name:var(--font-mono)] tabular-nums">
                  {formatPkr(campaignCharge)}
                </span>
              </div>
              <div>
                <span className="text-slate-300 block">{t("calc.margin")}</span>
                <span className="font-semibold text-blue-200 font-[family-name:var(--font-mono)] tabular-nums">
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
            <h4 className="text-sm font-bold text-slate-900">{t("calc.schedule")}</h4>
            <p className="text-xs text-slate-500 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              {t("calc.verifiedOnly")}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-start">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 text-xs">
                  <th className="py-2.5 pe-4 font-semibold">Verified Views</th>
                  <th className="py-2.5 px-4 font-semibold text-end">{t("calc.charge")}</th>
                  <th className="py-2.5 px-4 font-semibold text-end">Promoter Reward</th>
                  <th className="py-2.5 ps-4 font-semibold text-end">{t("calc.margin")}</th>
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
                      <td className="py-3 pe-4 font-semibold text-slate-900">{tier.label}</td>
                      <td className="py-3 px-4 text-end text-slate-600 font-[family-name:var(--font-mono)]">
                        {formatPkr(calculateCampaignChargePkr(tier.views, campaignChargeRate))}
                      </td>
                      <td className="py-3 px-4 text-end font-bold text-emerald-700 font-[family-name:var(--font-mono)]">
                        {formatPkr(calculateRewardPkr(tier.views, promoterRate))}
                      </td>
                      <td className="py-3 ps-4 text-end text-slate-500 font-[family-name:var(--font-mono)]">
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
