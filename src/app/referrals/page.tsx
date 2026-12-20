"use client";

import { useEffect, useState } from "react";
import { PortalShell } from "@/components/PortalShell";
import { formatPkr } from "@/lib/calculations";
import { Copy, Check, Users, Gift } from "lucide-react";

interface ReferralData {
  referralCode: string;
  promoterId: string;
  bonusPerReferralPkr: number;
  stats: {
    totalInvited: number;
    approvedCount: number;
    pendingCount: number;
    totalReferralEarningsPkr: number;
  };
  referrals: {
    id: string;
    status: string;
    bonusAmountPkr: number;
    paidAt: string | null;
    createdAt: string;
    referredUser: {
      fullName: string;
      promoterId: string;
      city: string;
      status: string;
    };
  }[];
}

export default function ReferralsPage() {
  const [data, setData] = useState<ReferralData | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch("/api/referrals")
      .then((r) => r.json())
      .then((d) => {
        if (d.referralCode) setData(d);
      });
  }, []);

  const origin = typeof window !== "undefined" ? window.location.origin : "https://viewearn.store";
  const refUrl = data ? `${origin}/register?ref=${data.referralCode}` : "";

  function copyLink() {
    if (!refUrl) return;
    navigator.clipboard.writeText(refUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <PortalShell
      title="Affiliate Referrals"
      subtitle="Invite promoters to ViewEarn and earn configurable referral bonuses"
    >
      {!data ? (
        <div className="p-10 text-center text-sm text-slate-500">Loading referral dashboard...</div>
      ) : (
        <div className="space-y-6">
          {/* Unique Referral Link Box */}
          <div className="rounded-2xl bg-gradient-to-r from-[#081020] to-[#132852] text-white p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold">
              <Gift className="w-4 h-4" />
              Earn {formatPkr(data.bonusPerReferralPkr)} per Approved Promoter Referral
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold">Your Unique Referral Link</h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Share your link with TikTok, Instagram, Facebook, and YouTube creators. When they register and complete their first verified campaign post, your referral bonus is automatically credited to your wallet.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <input
                type="text"
                readOnly
                value={refUrl}
                className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-sm font-mono text-white"
              />
              <button
                type="button"
                onClick={copyLink}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied Link" : "Copy Referral Link"}
              </button>
            </div>
          </div>

          {/* KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-white border border-slate-200 p-5">
              <span className="text-xs text-slate-500">Total Registrations</span>
              <p className="text-2xl font-extrabold font-mono text-slate-900 mt-1">{data.stats.totalInvited}</p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-5">
              <span className="text-xs text-slate-500">Approved Referrals</span>
              <p className="text-2xl font-extrabold font-mono text-blue-700 mt-1">{data.stats.approvedCount}</p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-5">
              <span className="text-xs text-slate-500">Pending Approval</span>
              <p className="text-2xl font-extrabold font-mono text-amber-600 mt-1">{data.stats.pendingCount}</p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-5">
              <span className="text-xs text-slate-500">Referral Earnings Paid</span>
              <p className="text-2xl font-extrabold font-mono text-emerald-700 mt-1">
                {formatPkr(data.stats.totalReferralEarningsPkr)}
              </p>
            </div>
          </div>

          {/* Referral History Table */}
          <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-600" />
              <h3 className="text-base font-bold text-slate-900">Invited Promoters &amp; Bonus History</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                    <th className="py-3 px-6 font-semibold">Promoter</th>
                    <th className="py-3 px-4 font-semibold">Promoter ID</th>
                    <th className="py-3 px-4 font-semibold">City</th>
                    <th className="py-3 px-4 font-semibold text-right">Bonus</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                    <th className="py-3 px-6 font-semibold text-right">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.referrals.length === 0 ? (
                    <tr><td colSpan={6} className="py-8 text-center text-slate-400">No referrals yet. Share your link to start earning bonuses.</td></tr>
                  ) : (
                    data.referrals.map((r) => (
                      <tr key={r.id}>
                        <td className="py-3.5 px-6 font-semibold text-slate-900">{r.referredUser.fullName}</td>
                        <td className="py-3.5 px-4 font-mono text-xs text-slate-600">{r.referredUser.promoterId}</td>
                        <td className="py-3.5 px-4 text-slate-600">{r.referredUser.city}</td>
                        <td className="py-3.5 px-4 text-right font-mono font-bold text-emerald-700">
                          {formatPkr(r.bonusAmountPkr)}
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                              r.status === "PAID"
                                ? "bg-emerald-100 text-emerald-800"
                                : r.status === "APPROVED"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {r.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-6 text-right text-xs text-slate-500">
                          {new Date(r.createdAt).toLocaleDateString("en-PK")}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
