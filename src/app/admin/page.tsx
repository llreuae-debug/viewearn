"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { formatPkr, formatViews, calculateRewardPkr } from "@/lib/calculations";
import {
  ShieldCheck,
  BarChart3,
  FileCheck2,
  Megaphone,
  Users,
  Wallet,
  Settings,
  ScrollText,
  Download,
  LogOut,
  Plus,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  LayoutDashboard,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

type Tab = "overview" | "submissions" | "campaigns" | "members" | "withdrawals" | "settings" | "audit";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("overview");
  const [authChecked, setAuthChecked] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [toast, setToast] = useState("");
  const [errorToast, setErrorToast] = useState("");

  // State per tab
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [overview, setOverview] = useState<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [submissions, setSubmissions] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [campaigns, setCampaigns] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [members, setMembers] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [withdrawals, setWithdrawals] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [settings, setSettings] = useState<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [auditLogs, setAuditLogs] = useState<any[]>([]);

  // Verification modal state
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [verifyTarget, setVerifyTarget] = useState<any | null>(null);
  const [verifyViews, setVerifyViews] = useState("0");
  const [verifyStatus, setVerifyStatus] = useState("APPROVED");
  const [verifyMethod, setVerifyMethod] = useState("MANUAL_ADMIN");
  const [verifyNotes, setVerifyNotes] = useState("");
  const [busy, setBusy] = useState(false);

  // Create campaign state
  const [showNewCampaign, setShowNewCampaign] = useState(false);
  const [newCamp, setNewCamp] = useState({
    title: "",
    brandName: "",
    category: "General",
    description: "",
    instructions: "1. Share unedited video.\n2. Include required hashtags.\n3. Submit public URL.",
    requiredHashtags: "#ViewEarnPK #Sponsored",
    allowedPlatforms: ["TIKTOK", "INSTAGRAM_REELS", "FACEBOOK", "YOUTUBE_SHORTS"],
    budgetPkr: "75000",
    targetViews: "10000000",
    campaignChargePerMillion: "7500",
    promoterRewardPerMillion: "5000",
    platformMarginPerMillion: "2500",
    maxPayableViewsPerPost: "2000000",
    approvalRequirements: "Organic Pakistani audience with public view count.",
    videoUrl: "/assets/demo/payfast-reel-9x16.mp4",
    thumbnailUrl: "/assets/demo/payfast-thumb.svg",
    videoDuration: "0:30",
    startDate: new Date().toISOString().slice(0, 10),
    endDate: new Date(Date.now() + 30 * 86400 * 1000).toISOString().slice(0, 10),
  });

  function showNotice(msg: string) {
    setToast(msg);
    setErrorToast("");
    setTimeout(() => setToast(""), 4000);
  }
  function showError(msg: string) {
    setErrorToast(msg);
    setToast("");
    setTimeout(() => setErrorToast(""), 5000);
  }

  const refreshAll = useCallback(async () => {
    const [ov, sub, camp, mem, wd, setRes, logRes] = await Promise.all([
      fetch("/api/admin/overview").then((r) => r.json()),
      fetch("/api/submissions?scope=all").then((r) => r.json()),
      fetch("/api/campaigns?all=true").then((r) => r.json()),
      fetch("/api/admin/users").then((r) => r.json()),
      fetch("/api/admin/withdrawals").then((r) => r.json()),
      fetch("/api/admin/settings").then((r) => r.json()),
      fetch("/api/admin/audit-logs").then((r) => r.json()),
    ]);
    if (ov.kpis) setOverview(ov);
    if (sub.submissions) setSubmissions(sub.submissions);
    if (camp.campaigns) setCampaigns(camp.campaigns);
    if (mem.users) setMembers(mem.users);
    if (wd.withdrawals) setWithdrawals(wd.withdrawals);
    if (setRes.settings) setSettings(setRes.settings);
    if (logRes.logs) setAuditLogs(logRes.logs);
  }, []);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (!d.user) {
          router.replace("/login?next=/admin");
        } else if (d.user.role !== "ADMIN") {
          router.replace("/dashboard");
        } else {
          setAdminEmail(d.user.email);
          setAuthChecked(true);
          refreshAll();
        }
      });
  }, [router, refreshAll]);

  async function handleVerifySubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!verifyTarget) return;
    setBusy(true);
    try {
      const res = await fetch(`/api/admin/submissions/${verifyTarget.id}/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: verifyStatus,
          eligibleViews: Number(verifyViews) || 0,
          method: verifyMethod,
          notes: verifyNotes,
        }),
      });
      const data = await res.json();
      if (!res.ok) showError(data.error || "Verification failed.");
      else {
        showNotice(
          `Verified! Credited ${formatPkr(data.rewardDeltaPkr)} for +${Number(data.deltaViews).toLocaleString("en-PK")} new eligible views.${
            data.campaignAutoPaused ? " Campaign budget exhausted & auto-paused." : ""
          }`
        );
        setVerifyTarget(null);
        await refreshAll();
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleCreateCampaign(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newCamp,
          budgetPkr: Number(newCamp.budgetPkr),
          targetViews: Number(newCamp.targetViews),
          campaignChargePerMillion: Number(newCamp.campaignChargePerMillion),
          promoterRewardPerMillion: Number(newCamp.promoterRewardPerMillion),
          platformMarginPerMillion: Number(newCamp.platformMarginPerMillion),
          maxPayableViewsPerPost: Number(newCamp.maxPayableViewsPerPost),
          requiredHashtags: newCamp.requiredHashtags
            .split(/[\s,]+/)
            .map((t) => t.trim())
            .filter(Boolean),
        }),
      });
      const data = await res.json();
      if (!res.ok) showError(data.error || "Could not create campaign.");
      else {
        showNotice(`Campaign "${data.campaign.title}" created.`);
        setShowNewCampaign(false);
        await refreshAll();
      }
    } finally {
      setBusy(false);
    }
  }

  async function toggleCampaignStatus(id: string, nextStatus: string) {
    const res = await fetch(`/api/campaigns/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      showNotice(`Campaign updated to ${nextStatus}.`);
      await refreshAll();
    }
  }

  async function updateMember(id: string, payload: Record<string, unknown>, label: string) {
    const res = await fetch(`/api/admin/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) showError(data.error || "Update failed.");
    else {
      showNotice(label);
      await refreshAll();
    }
  }

  async function updateWithdrawal(id: string, status: string) {
    const note = window.prompt(`Optional admin note / Transaction ID for marking ${status}:`, "") ?? "";
    const res = await fetch(`/api/admin/withdrawals/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, adminNote: note }),
    });
    const data = await res.json();
    if (!res.ok) showError(data.error || "Failed to update withdrawal.");
    else {
      showNotice(`Withdrawal marked ${status}.`);
      await refreshAll();
    }
  }

  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!settings) return;
    setBusy(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        showNotice("Platform settings updated.");
        await refreshAll();
      } else {
        showError("Could not save settings.");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-sm text-slate-500">
        Verifying administrator permissions...
      </div>
    );
  }

  const tabs: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "overview", label: "Overview & Reports", icon: BarChart3 },
    { id: "submissions", label: `View Verification (${overview?.kpis?.pendingSubmissions ?? 0})`, icon: FileCheck2 },
    { id: "campaigns", label: "Campaigns & Ads", icon: Megaphone },
    { id: "members", label: "Members & Wallets", icon: Users },
    { id: "withdrawals", label: `Withdrawals (${overview?.kpis?.pendingWithdrawalsCount ?? 0})`, icon: Wallet },
    { id: "settings", label: "Rates & Settings", icon: Settings },
    { id: "audit", label: "Audit Logs", icon: ScrollText },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Admin Topbar */}
      <header className="sticky top-0 z-40 bg-[#081020] text-white border-b border-white/10 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-400 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </span>
          <div>
            <span className="font-extrabold text-base block leading-none">ViewEarn Admin Control Panel</span>
            <span className="text-[11px] text-slate-400">{adminEmail}</span>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold"
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            Member View
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-200 text-xs font-semibold cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </header>

      {/* Tab Bar */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 overflow-x-auto">
        <div className="max-w-7xl mx-auto flex items-center gap-1 py-2">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  tab === t.id
                    ? "bg-blue-600 text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {toast && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            {toast}
          </div>
        )}
        {errorToast && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
            {errorToast}
          </div>
        )}

        {/* TAB 1: OVERVIEW & REPORTS */}
        {tab === "overview" && overview && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Total Campaign Charges", val: formatPkr(overview.kpis.totalCampaignChargesPkr), tone: "text-slate-900" },
                { label: "Promoter Rewards Credited", val: formatPkr(overview.kpis.totalPromoterRewardsPkr), tone: "text-blue-700" },
                { label: "Net Platform Margin", val: formatPkr(overview.kpis.totalPlatformMarginPkr), tone: "text-emerald-700" },
                { label: "Total Verified Views", val: formatViews(overview.kpis.totalVerifiedViews), tone: "text-indigo-700" },
                { label: "Registered Promoters", val: String(overview.kpis.totalPromoters), tone: "text-slate-900" },
                { label: "Active Campaigns", val: `${overview.kpis.activeCampaigns} / ${overview.kpis.totalCampaigns}`, tone: "text-slate-900" },
                { label: "Pending View Reviews", val: String(overview.kpis.pendingSubmissions), tone: "text-amber-700" },
                { label: "Pending Withdrawals", val: formatPkr(overview.kpis.pendingWithdrawalsPkr), tone: "text-red-700" },
              ].map((k) => (
                <div key={k.label} className="rounded-2xl bg-white border border-slate-200 p-5">
                  <p className="text-xs font-medium text-slate-500">{k.label}</p>
                  <p className={`text-xl sm:text-2xl font-extrabold font-mono tabular-nums mt-1 ${k.tone}`}>
                    {k.val}
                  </p>
                </div>
              ))}
            </div>

            {/* Export Reports */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">Export Financial &amp; Operations Reports (Excel / CSV)</h2>
                <p className="text-xs text-slate-500">UTF-8 BOM formatted CSV files ready for Microsoft Excel and accounting audits.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { type: "financial", label: "Financial Report" },
                  { type: "submissions", label: "Submissions Report" },
                  { type: "withdrawals", label: "Withdrawals Report" },
                  { type: "members", label: "Members Report" },
                ].map((r) => (
                  <a
                    key={r.type}
                    href={`/api/admin/reports/export?type=${r.type}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {r.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Budget vs Spend Chart */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6">
              <h3 className="text-base font-bold text-slate-900 mb-4">Campaign Budget vs Approved Spend (PKR)</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={overview.campaignBreakdown}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#64748B" }} />
                    <YAxis tick={{ fontSize: 12, fill: "#64748B" }} />
                    <Tooltip />
                    <Bar dataKey="budget" name="Budget (PKR)" fill="#CBD5E1" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="spent" name="Approved Spend (PKR)" fill="#2563EB" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SUBMISSIONS & VIEW VERIFICATION */}
        {tab === "submissions" && (
          <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">Submitted Posts &amp; View Verification Queue</h2>
              <span className="text-xs text-slate-500">{submissions.length} total submissions</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                    <th className="py-3 px-4 font-semibold">Code / Promoter</th>
                    <th className="py-3 px-4 font-semibold">Campaign &amp; Link</th>
                    <th className="py-3 px-4 font-semibold text-right">Initial / Verified</th>
                    <th className="py-3 px-4 font-semibold text-right">Reward Paid</th>
                    <th className="py-3 px-4 font-semibold">Fraud Risk</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                    <th className="py-3 px-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {submissions.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-4">
                        <span className="font-mono text-xs font-bold text-slate-900 block">{s.submissionCode}</span>
                        <span className="text-xs text-slate-500">{s.user.fullName} ({s.user.promoterId})</span>
                      </td>
                      <td className="py-3.5 px-4 max-w-xs">
                        <span className="text-xs font-bold text-slate-800 block truncate">{s.campaign.title}</span>
                        <a
                          href={s.postUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-blue-600 hover:underline truncate max-w-[260px]"
                        >
                          {s.platform} &middot; {s.socialUsername} <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs">
                        <span className="text-slate-500 block">Init: {s.initialViews.toLocaleString("en-PK")}</span>
                        <span className="font-bold text-blue-700">Ver: {s.verifiedViews.toLocaleString("en-PK")}</span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs font-bold text-emerald-700">
                        {formatPkr(s.rewardEarnedPkr)}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-mono font-bold ${
                            s.fraudScore >= 60
                              ? "bg-red-100 text-red-800"
                              : s.fraudScore >= 30
                              ? "bg-amber-100 text-amber-800"
                              : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {s.fraudScore}/100
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-800">
                          {s.status.replace(/_/g, " ")}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setVerifyTarget(s);
                            setVerifyViews(String(Math.max(s.verifiedViews, s.initialViews)));
                            setVerifyStatus("APPROVED");
                            setVerifyMethod("MANUAL_ADMIN");
                            setVerifyNotes(s.adminNotes || "");
                          }}
                          className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
                        >
                          Verify Views
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: CAMPAIGNS & PROMOTIONAL ASSETS */}
        {tab === "campaigns" && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-slate-900">Campaign Management ({campaigns.length})</h2>
              <button
                type="button"
                onClick={() => setShowNewCampaign((v) => !v)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                {showNewCampaign ? "Close Form" : "Create Campaign"}
              </button>
            </div>

            {showNewCampaign && (
              <form
                onSubmit={handleCreateCampaign}
                className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4"
              >
                <h3 className="text-base font-bold text-slate-900">Launch New Promotional Campaign</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    required
                    placeholder="Campaign Title"
                    value={newCamp.title}
                    onChange={(e) => setNewCamp({ ...newCamp, title: e.target.value })}
                    className="sm:col-span-2 px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <input
                    required
                    placeholder="Brand / Company Name"
                    value={newCamp.brandName}
                    onChange={(e) => setNewCamp({ ...newCamp, brandName: e.target.value })}
                    className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <textarea
                    required
                    rows={2}
                    placeholder="Promotional Description"
                    value={newCamp.description}
                    onChange={(e) => setNewCamp({ ...newCamp, description: e.target.value })}
                    className="sm:col-span-3 px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">Campaign Budget (PKR)</label>
                    <input
                      type="number"
                      required
                      value={newCamp.budgetPkr}
                      onChange={(e) => setNewCamp({ ...newCamp, budgetPkr: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">Target Views</label>
                    <input
                      type="number"
                      required
                      value={newCamp.targetViews}
                      onChange={(e) => setNewCamp({ ...newCamp, targetViews: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">Max Payable Views / Post</label>
                    <input
                      type="number"
                      required
                      value={newCamp.maxPayableViewsPerPost}
                      onChange={(e) => setNewCamp({ ...newCamp, maxPayableViewsPerPost: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">Charge / 1M Views (PKR)</label>
                    <input
                      type="number"
                      required
                      value={newCamp.campaignChargePerMillion}
                      onChange={(e) => setNewCamp({ ...newCamp, campaignChargePerMillion: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">Promoter Reward / 1M (PKR)</label>
                    <input
                      type="number"
                      required
                      value={newCamp.promoterRewardPerMillion}
                      onChange={(e) => setNewCamp({ ...newCamp, promoterRewardPerMillion: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">Platform Margin / 1M (PKR)</label>
                    <input
                      type="number"
                      required
                      value={newCamp.platformMarginPerMillion}
                      onChange={(e) => setNewCamp({ ...newCamp, platformMarginPerMillion: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">Required Hashtags</label>
                    <input
                      value={newCamp.requiredHashtags}
                      onChange={(e) => setNewCamp({ ...newCamp, requiredHashtags: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">Start Date</label>
                    <input
                      type="date"
                      value={newCamp.startDate}
                      onChange={(e) => setNewCamp({ ...newCamp, startDate: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">End Date</label>
                    <input
                      type="date"
                      value={newCamp.endDate}
                      onChange={(e) => setNewCamp({ ...newCamp, endDate: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={busy}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  {busy ? "Creating..." : "Publish Campaign"}
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {campaigns.map((c) => (
                <div key={c.id} className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-bold text-blue-600">{c.brandName}</span>
                      <h3 className="text-sm font-extrabold text-slate-900">{c.title}</h3>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        c.status === "ACTIVE" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {c.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                    <div className="p-2.5 rounded-lg bg-slate-50">
                      <span className="text-slate-500 block font-sans text-[11px]">Budget</span>
                      <strong>{formatPkr(c.budgetPkr)}</strong>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-50">
                      <span className="text-slate-500 block font-sans text-[11px]">Spent</span>
                      <strong className="text-blue-700">{formatPkr(c.spentPkr)}</strong>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-50">
                      <span className="text-slate-500 block font-sans text-[11px]">Rate / 1M</span>
                      <strong className="text-emerald-700">{formatPkr(c.promoterRewardPerMillion)}</strong>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                    {c.status === "ACTIVE" ? (
                      <button
                        type="button"
                        onClick={() => toggleCampaignStatus(c.id, "PAUSED")}
                        className="px-3 py-1.5 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold cursor-pointer"
                      >
                        Pause Campaign
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleCampaignStatus(c.id, "ACTIVE")}
                        className="px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-900 text-xs font-bold cursor-pointer"
                      >
                        Activate Campaign
                      </button>
                    )}
                    <span className="text-xs text-slate-500 self-center ml-auto">
                      {c._count?.submissions ?? 0} submissions &middot; {formatViews(c.verifiedViewsTotal)} verified views
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: MEMBERS & WALLETS */}
        {tab === "members" && (
          <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Registered Members &amp; Wallets ({members.length})</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                    <th className="py-3 px-4 font-semibold">Promoter</th>
                    <th className="py-3 px-4 font-semibold">Contact &amp; City</th>
                    <th className="py-3 px-4 font-semibold text-right">Total Earned</th>
                    <th className="py-3 px-4 font-semibold text-right">Withdrawable</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                    <th className="py-3 px-4 font-semibold text-right">Controls</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {members.map((m) => (
                    <tr key={m.id}>
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-slate-900 block">{m.fullName}</span>
                        <span className="font-mono text-xs text-slate-500">
                          {m.promoterId} &middot; {m.role}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">
                        <span className="block">{m.email}</span>
                        <span>{m.city}, {m.country}</span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs font-bold text-slate-800">
                        {formatPkr(m.wallet?.totalEarningsPkr ?? 0)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs font-bold text-emerald-700">
                        {formatPkr(m.wallet?.withdrawableBalancePkr ?? 0)}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                            m.status === "ACTIVE"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {m.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-1.5 whitespace-nowrap">
                        {m.role !== "ADMIN" && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                updateMember(
                                  m.id,
                                  { status: m.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE" },
                                  `Updated ${m.fullName} status.`
                                )
                              }
                              className="px-2.5 py-1 rounded-lg border border-slate-300 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                            >
                              {m.status === "ACTIVE" ? "Suspend" : "Activate"}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                updateMember(
                                  m.id,
                                  { socialVerified: !m.socialVerified },
                                  `Toggled social verification for ${m.fullName}.`
                                )
                              }
                              className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold hover:bg-blue-100 cursor-pointer"
                            >
                              {m.socialVerified ? "Unverify Social" : "Verify Social"}
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: WITHDRAWALS */}
        {tab === "withdrawals" && (
          <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Withdrawal Requests &amp; Payout Settlement</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                    <th className="py-3 px-4 font-semibold">Ref / Promoter</th>
                    <th className="py-3 px-4 font-semibold">Payout Details</th>
                    <th className="py-3 px-4 font-semibold text-right">Amount</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                    <th className="py-3 px-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {withdrawals.map((w) => (
                    <tr key={w.id}>
                      <td className="py-3.5 px-4">
                        <span className="font-mono text-xs font-bold block">{w.transactionRef}</span>
                        <span className="text-xs text-slate-500">{w.user.fullName} ({w.user.promoterId})</span>
                      </td>
                      <td className="py-3.5 px-4 text-xs">
                        <span className="font-bold text-slate-800 block">
                          {w.method.replace("_", " ")} {w.bankName ? `— ${w.bankName}` : ""}
                        </span>
                        <span className="font-mono text-slate-600">
                          {w.accountHolderName} &middot; {w.accountNumber}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-900">
                        {formatPkr(w.amountPkr)}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-800">
                          {w.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-1.5 whitespace-nowrap">
                        {(w.status === "PENDING" || w.status === "PROCESSING") && (
                          <>
                            {w.status === "PENDING" && (
                              <button
                                type="button"
                                onClick={() => updateWithdrawal(w.id, "PROCESSING")}
                                className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-bold cursor-pointer"
                              >
                                Processing
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => updateWithdrawal(w.id, "PAID")}
                              className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                            >
                              Mark Paid
                            </button>
                            <button
                              type="button"
                              onClick={() => updateWithdrawal(w.id, "REJECTED")}
                              className="px-2.5 py-1 rounded-lg bg-red-50 text-red-700 text-xs font-bold cursor-pointer"
                            >
                              Reject &amp; Refund
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 6: PLATFORM SETTINGS */}
        {tab === "settings" && settings && (
          <form onSubmit={saveSettings} className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6 max-w-4xl">
            <h2 className="text-lg font-extrabold text-slate-900">Platform Rates, Referrals &amp; Content Settings</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Default Campaign Charge / 1M (PKR)</label>
                <input
                  type="number"
                  value={settings.defaultCampaignChargePerMillion}
                  onChange={(e) => setSettings({ ...settings, defaultCampaignChargePerMillion: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Default Promoter Reward / 1M (PKR)</label>
                <input
                  type="number"
                  value={settings.defaultPromoterRewardPerMillion}
                  onChange={(e) => setSettings({ ...settings, defaultPromoterRewardPerMillion: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Default Platform Margin / 1M (PKR)</label>
                <input
                  type="number"
                  value={settings.defaultPlatformMarginPerMillion}
                  onChange={(e) => setSettings({ ...settings, defaultPlatformMarginPerMillion: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Minimum Withdrawal (PKR)</label>
                <input
                  type="number"
                  value={settings.minWithdrawalPkr}
                  onChange={(e) => setSettings({ ...settings, minWithdrawalPkr: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Referral Bonus (PKR)</label>
                <input
                  type="number"
                  value={settings.referralBonusPkr}
                  onChange={(e) => setSettings({ ...settings, referralBonusPkr: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Registration Fee (PKR, 0 = Free)</label>
                <input
                  type="number"
                  value={settings.registrationFeePkr}
                  onChange={(e) => setSettings({ ...settings, registrationFeePkr: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Homepage Announcement Banner</label>
                <input
                  type="text"
                  value={settings.announcementBanner}
                  onChange={(e) => setSettings({ ...settings, announcementBanner: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={busy}
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer"
            >
              {busy ? "Saving..." : "Save Platform Settings"}
            </button>
          </form>
        )}

        {/* TAB 7: AUDIT LOGS */}
        {tab === "audit" && (
          <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Complete System Audit Logs ({auditLogs.length})</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
                    <th className="py-3 px-4 font-semibold">Timestamp</th>
                    <th className="py-3 px-4 font-semibold">Actor</th>
                    <th className="py-3 px-4 font-semibold">Action</th>
                    <th className="py-3 px-4 font-semibold">Entity</th>
                    <th className="py-3 px-4 font-semibold">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {auditLogs.map((log) => (
                    <tr key={log.id}>
                      <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                        {new Date(log.createdAt).toLocaleString("en-PK")}
                      </td>
                      <td className="py-3 px-4 text-slate-800">{log.actorEmail || "System"}</td>
                      <td className="py-3 px-4 font-bold text-blue-700">{log.action}</td>
                      <td className="py-3 px-4 text-slate-600">{log.entityType}</td>
                      <td className="py-3 px-4 text-slate-500 max-w-md truncate">
                        {JSON.stringify(log.details)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* View Verification Modal */}
      {verifyTarget && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 space-y-4">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">Verify Views &amp; Credit Reward</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {verifyTarget.submissionCode} &middot; {verifyTarget.user.fullName} &middot; Already Paid:{" "}
                <strong className="font-mono">{verifyTarget.paidViews.toLocaleString("en-PK")} views</strong>
              </p>
            </div>

            <form onSubmit={handleVerifySubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Decision Status</label>
                  <select
                    value={verifyStatus}
                    onChange={(e) => setVerifyStatus(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="APPROVED">APPROVED</option>
                    <option value="INFO_REQUESTED">INFO REQUESTED</option>
                    <option value="FLAGGED">FLAGGED</option>
                    <option value="REJECTED">REJECTED</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Verification Method</label>
                  <select
                    value={verifyMethod}
                    onChange={(e) => setVerifyMethod(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="MANUAL_ADMIN">Manual Admin Review</option>
                    <option value="API_SYNC">Authorized API Sync</option>
                    <option value="AUTOMATED_FRAUD_CHECK">Fraud Screening</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Total Eligible Verified Views (Cumulative)
                </label>
                <input
                  type="number"
                  min={0}
                  value={verifyViews}
                  onChange={(e) => setVerifyViews(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                />
                {verifyStatus === "APPROVED" && (
                  <p className="text-xs text-emerald-700 font-mono mt-1.5">
                    New unpaid delta:{" "}
                    {Math.max(0, Number(verifyViews || 0) - verifyTarget.paidViews).toLocaleString("en-PK")} views &rarr;{" "}
                    <strong>
                      {formatPkr(
                        calculateRewardPkr(
                          Math.max(0, Number(verifyViews || 0) - verifyTarget.paidViews),
                          verifyTarget.campaign.promoterRewardPerMillion
                        )
                      )}
                    </strong>
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Reviewer Notes</label>
                <textarea
                  rows={2}
                  value={verifyNotes}
                  onChange={(e) => setVerifyNotes(e.target.value)}
                  placeholder="Evidence checked, organic ratio confirmed..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setVerifyTarget(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={busy}
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  {busy ? "Processing..." : "Confirm Verification"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
