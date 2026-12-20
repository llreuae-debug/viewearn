"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PortalShell } from "@/components/PortalShell";
import { formatPkr } from "@/lib/calculations";
import { ExternalLink, ShieldAlert, History } from "lucide-react";

interface VerificationLog {
  id: string;
  method: string;
  previousViews: number;
  reportedViews: number;
  eligibleViews: number;
  deltaViews: number;
  rewardCreditedPkr: number;
  notes: string | null;
  status: string;
  createdAt: string;
}

interface SubmissionItem {
  id: string;
  submissionCode: string;
  platform: string;
  postUrl: string;
  socialUsername: string;
  initialViews: number;
  verifiedViews: number;
  paidViews: number;
  rewardEarnedPkr: number;
  status: string;
  fraudScore: number;
  fraudFlags: string[];
  adminNotes: string | null;
  createdAt: string;
  campaign: {
    title: string;
    brandName: string;
    promoterRewardPerMillion: number;
  };
  verifications: VerificationLog[];
}

export default function MySubmissionsPage() {
  const [submissions, setSubmissions] = useState<SubmissionItem[]>([]);
  const [filter, setFilter] = useState("ALL");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/submissions")
      .then((r) => r.json())
      .then((d) => setSubmissions(d.submissions || []))
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === "ALL" ? submissions : submissions.filter((s) => s.status === filter);

  return (
    <PortalShell
      title="My Submissions"
      subtitle="Track post review status, verified views, reward calculations, and verification history"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200">
          <div className="flex flex-wrap gap-2">
            {["ALL", "UNDER_REVIEW", "APPROVED", "FLAGGED", "INFO_REQUESTED", "REJECTED"].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  filter === st ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {st.replace(/_/g, " ")}
              </button>
            ))}
          </div>
          <Link
            href="/submit-post"
            className="px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-blue-700"
          >
            + Submit New Post
          </Link>
        </div>

        {loading ? (
          <div className="p-10 text-center text-sm text-slate-500">Loading your submissions...</div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center rounded-2xl bg-white border border-slate-200 text-sm text-slate-500">
            No submissions found for this status.
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((s) => (
              <div key={s.id} className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                        {s.submissionCode}
                      </span>
                      <span className="text-xs font-semibold text-blue-600">{s.platform.replace(/_/g, " ")}</span>
                      <span className="text-xs text-slate-400">&middot; {s.socialUsername}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mt-1">{s.campaign.title}</h3>
                    <a
                      href={s.postUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-blue-600 hover:underline mt-1 break-all"
                    >
                      {s.postUrl} <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      s.status === "APPROVED"
                        ? "bg-emerald-100 text-emerald-800"
                        : s.status === "REJECTED"
                        ? "bg-red-100 text-red-800"
                        : s.status === "FLAGGED"
                        ? "bg-amber-100 text-amber-900"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {s.status.replace(/_/g, " ")}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                    <span className="text-slate-500 block">Initial Views</span>
                    <span className="font-bold font-mono text-slate-900">
                      {s.initialViews.toLocaleString("en-PK")}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                    <span className="text-slate-500 block">Verified Eligible Views</span>
                    <span className="font-bold font-mono text-blue-700">
                      {s.verifiedViews.toLocaleString("en-PK")}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                    <span className="text-slate-500 block">Campaign Rate</span>
                    <span className="font-bold font-mono text-slate-900">
                      {formatPkr(s.campaign.promoterRewardPerMillion)} / 1M
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200/70">
                    <span className="text-emerald-700 block font-semibold">Reward Credited</span>
                    <span className="font-extrabold font-mono text-emerald-800 text-sm">
                      {formatPkr(s.rewardEarnedPkr)}
                    </span>
                  </div>
                </div>

                {s.verifiedViews > 0 && (
                  <p className="text-xs text-slate-500 font-mono">
                    Calculation: {s.verifiedViews.toLocaleString("en-PK")} &divide; 1,000,000 &times;{" "}
                    {formatPkr(s.campaign.promoterRewardPerMillion)} ={" "}
                    <strong className="text-emerald-700">{formatPkr(s.rewardEarnedPkr)}</strong>
                  </p>
                )}

                {s.fraudFlags.length > 0 && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>Verification Notice:</strong> {s.fraudFlags.join(" • ")}
                    </div>
                  </div>
                )}

                {s.adminNotes && (
                  <p className="text-xs text-slate-600 bg-slate-50 px-3.5 py-2.5 rounded-lg border border-slate-200/70">
                    <strong>Reviewer Note:</strong> {s.adminNotes}
                  </p>
                )}

                <div>
                  <button
                    type="button"
                    onClick={() => setExpandedId(expandedId === s.id ? null : s.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
                  >
                    <History className="w-3.5 h-3.5" />
                    {expandedId === s.id ? "Hide Verification History" : `View Verification History (${s.verifications.length})`}
                  </button>

                  {expandedId === s.id && (
                    <div className="mt-3 border-t border-slate-100 pt-3 space-y-2">
                      {s.verifications.map((v) => (
                        <div key={v.id} className="text-xs p-3 rounded-lg bg-slate-50 flex flex-wrap justify-between gap-2">
                          <div>
                            <span className="font-bold text-slate-800">{v.method.replace(/_/g, " ")}</span>
                            <span className="text-slate-500"> &middot; {v.notes || "Checked"}</span>
                          </div>
                          <div className="font-mono text-slate-700">
                            +{v.deltaViews.toLocaleString("en-PK")} views &rarr;{" "}
                            <strong className="text-emerald-700">{formatPkr(v.rewardCreditedPkr)}</strong>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PortalShell>
  );
}
