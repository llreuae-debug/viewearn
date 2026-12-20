"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PortalShell } from "@/components/PortalShell";
import { PublisherLivePostsPanel } from "@/components/PublisherLivePostsPanel";
import { CreatorHighlightsPanel } from "@/components/CreatorHighlightsPanel";
import { formatPkr, formatViews } from "@/lib/calculations";
import {
  Wallet,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  Megaphone,
  ArrowDownToLine,
  FileCheck2,
  TrendingUp,
  BadgeCheck,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

interface DashboardData {
  user: {
    fullName: string;
    promoterId: string;
    referralCode: string;
    emailVerified: boolean;
    socialVerified: boolean;
  };
  stats: {
    totalEarningsPkr: number;
    availableBalancePkr: number;
    pendingEarningsPkr: number;
    approvedEarningsPkr: number;
    totalWithdrawalsPkr: number;
    totalSubmissions: number;
    approvedPosts: number;
    rejectedPosts: number;
    underReviewPosts: number;
    totalVerifiedViews: number;
    activeCampaignsCount: number;
    referralsCount: number;
  };
  earningsChart: { date: string; earnings: number; withdrawals: number }[];
  platformChart: { platform: string; views: number; earnings: number; posts: number }[];
  recentSubmissions: {
    id: string;
    submissionCode: string;
    platform: string;
    status: string;
    verifiedViews: number;
    rewardEarnedPkr: number;
    campaign: { title: string };
    createdAt: string;
  }[];
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((r) => r.json())
      .then((d) => {
        if (d.stats) setData(d);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <PortalShell
      title="Member Dashboard"
      subtitle="Live earnings, verified views, and campaign performance"
    >
      {loading || !data ? (
        <div className="p-12 text-center text-sm text-slate-500">Loading live dashboard metrics...</div>
      ) : (
        <div className="space-y-6">
          {/* Welcome Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-[#081020] via-[#0F2147] to-[#0B1B3A] text-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-semibold bg-white/15 text-blue-200">
                  {data.user.promoterId}
                </span>
                {data.user.emailVerified ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-500/20 text-emerald-300">
                    <BadgeCheck className="w-3.5 h-3.5" /> Email Verified
                  </span>
                ) : (
                  <Link
                    href="/profile"
                    className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-amber-500/20 text-amber-200 hover:bg-amber-500/30"
                  >
                    Verify Email OTP
                  </Link>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold">Welcome back, {data.user.fullName}</h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Download active campaigns, submit your post links, and track every verified PKR reward.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/promotion-center"
                className="px-4 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs sm:text-sm hover:bg-slate-100 transition-colors"
              >
                Open Promotion Center
              </Link>
              <Link
                href="/withdrawals"
                className="px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs sm:text-sm hover:bg-emerald-400 transition-colors"
              >
                Request Withdrawal
              </Link>
            </div>
          </div>

          {/* Guided Onboarding Checklist */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-sm font-extrabold text-slate-900">Guided Promoter Checklist</h3>
              <span className="text-xs text-slate-500">Complete these steps to start withdrawing PKR rewards</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs">
              {[
                { label: "1. Verify Email OTP", done: data.user.emailVerified, href: "/profile" },
                { label: "2. Verify Social Link", done: data.user.socialVerified, href: "/profile" },
                { label: "3. Download Campaign Ad", done: data.stats.totalSubmissions > 0, href: "/promotion-center" },
                { label: "4. Submit Post URL", done: data.stats.totalSubmissions > 0, href: "/submit-post" },
                { label: "5. Withdraw Earnings", done: data.stats.totalWithdrawalsPkr > 0, href: "/withdrawals" },
              ].map((step) => (
                <Link
                  key={step.label}
                  href={step.href}
                  className={`flex items-center gap-2 p-3 rounded-xl border transition-colors ${
                    step.done
                      ? "bg-emerald-50 border-emerald-200 text-emerald-900 font-semibold"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-300"
                  }`}
                >
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${step.done ? "text-emerald-600" : "text-slate-300"}`} />
                  <span className="truncate">{step.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* 10 Live KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
            {[
              { label: "Total Earnings", value: formatPkr(data.stats.totalEarningsPkr), icon: TrendingUp, color: "text-blue-600 bg-blue-50" },
              { label: "Available Balance", value: formatPkr(data.stats.availableBalancePkr), icon: Wallet, color: "text-emerald-600 bg-emerald-50" },
              { label: "Pending Earnings", value: formatPkr(data.stats.pendingEarningsPkr), icon: Clock, color: "text-amber-600 bg-amber-50" },
              { label: "Approved Earnings", value: formatPkr(data.stats.approvedEarningsPkr), icon: CheckCircle2, color: "text-emerald-700 bg-emerald-50" },
              { label: "Total Withdrawals", value: formatPkr(data.stats.totalWithdrawalsPkr), icon: ArrowDownToLine, color: "text-slate-700 bg-slate-100" },
              { label: "Total Verified Views", value: formatViews(data.stats.totalVerifiedViews), icon: Eye, color: "text-indigo-600 bg-indigo-50" },
              { label: "Submitted Campaigns", value: String(data.stats.totalSubmissions), icon: FileCheck2, color: "text-blue-600 bg-blue-50" },
              { label: "Approved Posts", value: String(data.stats.approvedPosts), icon: CheckCircle2, color: "text-emerald-600 bg-emerald-50" },
              { label: "Rejected Posts", value: String(data.stats.rejectedPosts), icon: XCircle, color: "text-red-600 bg-red-50" },
              { label: "Active Campaigns", value: String(data.stats.activeCampaignsCount), icon: Megaphone, color: "text-violet-600 bg-violet-50" },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div key={kpi.label} className="rounded-xl bg-white border border-slate-200 p-4 shadow-2xs">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-medium text-slate-500">{kpi.label}</span>
                    <span className={`w-7 h-7 rounded-lg flex items-center justify-center ${kpi.color}`}>
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>
                  <p className="text-lg sm:text-xl font-extrabold text-slate-900 font-[family-name:var(--font-mono)] tabular-nums">
                    {kpi.value}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Interactive Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Earnings &amp; Withdrawals Trend (PKR)</h3>
                  <p className="text-xs text-slate-500">Approved wallet credits vs payouts</p>
                </div>
              </div>
              <div className="h-64 w-full">
                {data.earningsChart.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-sm text-slate-400">
                    No earnings history yet. Submit your first campaign post!
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data.earningsChart}>
                      <defs>
                        <linearGradient id="earnGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10B981" stopOpacity={0.35} />
                          <stop offset="95%" stopColor="#10B981" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="date" tick={{ fontSize: 12, fill: "#64748B" }} />
                      <YAxis tick={{ fontSize: 12, fill: "#64748B" }} />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="earnings"
                        name="Approved Earnings (PKR)"
                        stroke="#10B981"
                        strokeWidth={2.5}
                        fill="url(#earnGrad)"
                      />
                      <Area
                        type="monotone"
                        dataKey="withdrawals"
                        name="Withdrawals (PKR)"
                        stroke="#2563EB"
                        strokeWidth={2}
                        fill="transparent"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6">
              <div className="mb-5">
                <h3 className="text-base font-bold text-slate-900">Earnings by Platform (PKR)</h3>
                <p className="text-xs text-slate-500">Performance across connected social channels</p>
              </div>
              <div className="h-64 w-full">
                {data.platformChart.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-sm text-slate-400">
                    Submit posts to view platform breakdown.
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.platformChart}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="platform" tick={{ fontSize: 11, fill: "#64748B" }} />
                      <YAxis tick={{ fontSize: 12, fill: "#64748B" }} />
                      <Tooltip />
                      <Bar dataKey="earnings" name="Earned (PKR)" fill="#2563EB" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>

          {/* Recent Submissions */}
          <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Recent Campaign Submissions</h3>
              <Link href="/submissions" className="text-xs font-semibold text-blue-600 hover:underline">
                View all submissions
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                    <th className="py-3 px-6 font-semibold">Code</th>
                    <th className="py-3 px-4 font-semibold">Campaign</th>
                    <th className="py-3 px-4 font-semibold">Platform</th>
                    <th className="py-3 px-4 font-semibold text-right">Verified Views</th>
                    <th className="py-3 px-4 font-semibold text-right">Reward (PKR)</th>
                    <th className="py-3 px-6 font-semibold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.recentSubmissions.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-400 text-sm">
                        No submissions yet. Download a video from the Promotion Center and submit your link.
                      </td>
                    </tr>
                  ) : (
                    data.recentSubmissions.map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 px-6 font-mono text-xs font-semibold text-slate-700">
                          {s.submissionCode}
                        </td>
                        <td className="py-3.5 px-4 font-medium text-slate-900">{s.campaign.title}</td>
                        <td className="py-3.5 px-4 text-xs text-slate-600">{s.platform.replace(/_/g, " ")}</td>
                        <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700">
                          {s.verifiedViews.toLocaleString("en-PK")}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono tabular-nums font-bold text-emerald-700">
                          {formatPkr(s.rewardEarnedPkr)}
                        </td>
                        <td className="py-3.5 px-6 text-right">
                          <span
                            className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                              s.status === "APPROVED"
                                ? "bg-emerald-50 text-emerald-700"
                                : s.status === "REJECTED"
                                ? "bg-red-50 text-red-700"
                                : s.status === "FLAGGED"
                                ? "bg-amber-50 text-amber-800"
                                : "bg-blue-50 text-blue-700"
                            }`}
                          >
                            {s.status.replace(/_/g, " ")}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Multi-Post 30-Day Live Views Panel */}
          <PublisherLivePostsPanel />

          {/* Campaign Invitations & Real Monthly Leaderboard */}
          <CreatorHighlightsPanel />
        </div>
      )}
    </PortalShell>
  );
}
