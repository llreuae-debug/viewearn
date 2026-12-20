"use client";

import { useEffect, useState } from "react";
import { PortalShell } from "@/components/PortalShell";
import { EarningCalculator } from "@/components/EarningCalculator";
import { formatPkr } from "@/lib/calculations";

interface SubRow {
  id: string;
  submissionCode: string;
  verifiedViews: number;
  rewardEarnedPkr: number;
  status: string;
  campaign: { title: string; promoterRewardPerMillion: number };
}

export default function MyEarningsPage() {
  const [subs, setSubs] = useState<SubRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/submissions")
      .then((r) => r.json())
      .then((d) => setSubs(d.submissions || []))
      .finally(() => setLoading(false));
  }, []);

  const approved = subs.filter((s) => s.status === "APPROVED");
  const totalViews = approved.reduce((sum, s) => sum + s.verifiedViews, 0);
  const totalReward = approved.reduce((sum, s) => sum + s.rewardEarnedPkr, 0);

  return (
    <PortalShell
      title="My Earnings"
      subtitle="Transparent view-by-view breakdown of how every rupee in your wallet was calculated"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5">
            <p className="text-xs font-medium text-slate-500">Total Campaign Earnings</p>
            <p className="text-2xl font-extrabold text-emerald-700 font-mono mt-1">{formatPkr(totalReward)}</p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-5">
            <p className="text-xs font-medium text-slate-500">Total Verified Eligible Views</p>
            <p className="text-2xl font-extrabold text-slate-900 font-mono mt-1">
              {totalViews.toLocaleString("en-PK")}
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-5">
            <p className="text-xs font-medium text-slate-500">Approved Earning Posts</p>
            <p className="text-2xl font-extrabold text-blue-700 font-mono mt-1">{approved.length}</p>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900">Exact Reward Calculation Breakdown</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                  <th className="py-3 px-6 font-semibold">Submission</th>
                  <th className="py-3 px-4 font-semibold">Campaign</th>
                  <th className="py-3 px-4 font-semibold text-right">Verified Views</th>
                  <th className="py-3 px-4 font-semibold text-right">Rate / 1M</th>
                  <th className="py-3 px-4 font-semibold">Formula</th>
                  <th className="py-3 px-6 font-semibold text-right">Earned (PKR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr><td colSpan={6} className="py-8 text-center text-slate-400">Loading...</td></tr>
                ) : approved.length === 0 ? (
                  <tr><td colSpan={6} className="py-8 text-center text-slate-400">No approved campaign earnings yet.</td></tr>
                ) : (
                  approved.map((s) => (
                    <tr key={s.id}>
                      <td className="py-3.5 px-6 font-mono text-xs font-semibold">{s.submissionCode}</td>
                      <td className="py-3.5 px-4 font-medium text-slate-900">{s.campaign.title}</td>
                      <td className="py-3.5 px-4 text-right font-mono">{s.verifiedViews.toLocaleString("en-PK")}</td>
                      <td className="py-3.5 px-4 text-right font-mono">{formatPkr(s.campaign.promoterRewardPerMillion)}</td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-500">
                        ({s.verifiedViews.toLocaleString("en-PK")} &divide; 1M) &times; {s.campaign.promoterRewardPerMillion}
                      </td>
                      <td className="py-3.5 px-6 text-right font-mono font-bold text-emerald-700">
                        {formatPkr(s.rewardEarnedPkr)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <EarningCalculator />
      </div>
    </PortalShell>
  );
}
