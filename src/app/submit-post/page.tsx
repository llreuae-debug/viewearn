"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { PortalShell } from "@/components/PortalShell";
import { calculateRewardPkr, formatPkr } from "@/lib/calculations";
import { CheckCircle2, UploadCloud, ShieldAlert } from "lucide-react";

interface CampaignOption {
  id: string;
  title: string;
  brandName: string;
  allowedPlatforms: string[];
  promoterRewardPerMillion: number;
  maxPayableViewsPerPost: number;
  remainingBudgetPkr: number;
}

function SubmitPostFormInner() {
  const searchParams = useSearchParams();
  const initialCampaignId = searchParams.get("campaignId") || "";

  const [campaigns, setCampaigns] = useState<CampaignOption[]>([]);
  const [campaignId, setCampaignId] = useState(initialCampaignId);
  const [platform, setPlatform] = useState("TIKTOK");
  const [postUrl, setPostUrl] = useState("");
  const [socialUsername, setSocialUsername] = useState("");
  const [initialViews, setInitialViews] = useState("10000");
  const [publishedAt, setPublishedAt] = useState(new Date().toISOString().slice(0, 10));
  const [notes, setNotes] = useState("");
  const [screenshotUrl, setScreenshotUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ submissionCode: string; statusLabel: string; message: string } | null>(null);

  useEffect(() => {
    fetch("/api/campaigns")
      .then((r) => r.json())
      .then((d) => {
        const list: CampaignOption[] = d.campaigns || [];
        setCampaigns(list);
        if (!initialCampaignId && list.length > 0) {
          setCampaignId(list[0].id);
          setPlatform(list[0].allowedPlatforms[0] || "TIKTOK");
        } else if (initialCampaignId) {
          const found = list.find((x) => x.id === initialCampaignId);
          if (found) setPlatform(found.allowedPlatforms[0] || "TIKTOK");
        }
      });
  }, [initialCampaignId]);

  const selectedCampaign = campaigns.find((c) => c.id === campaignId);

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Screenshot upload failed.");
      else setScreenshotUrl(data.url);
    } catch {
      setError("Failed to upload screenshot.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          campaignId,
          platform,
          postUrl,
          socialUsername,
          screenshotUrl,
          initialViews: Number(initialViews) || 0,
          publishedAt,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Submission failed.");
      } else {
        setResult({
          submissionCode: data.submission.submissionCode,
          statusLabel: data.statusLabel,
          message: data.message,
        });
      }
    } catch {
      setError("Network error while submitting post.");
    } finally {
      setSubmitting(false);
    }
  }

  const estReward = selectedCampaign
    ? calculateRewardPkr(
        Math.min(Number(initialViews) || 0, selectedCampaign.maxPayableViewsPerPost),
        selectedCampaign.promoterRewardPerMillion
      )
    : 0;

  if (result) {
    return (
      <div className="max-w-2xl mx-auto rounded-2xl bg-white border border-slate-200 p-8 space-y-5 text-center">
        <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div>
          <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
            Status: {result.statusLabel}
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-3">Promotional Post Submitted</h2>
          <p className="text-sm text-slate-600 mt-1.5">{result.message}</p>
          <p className="text-xs font-mono text-slate-500 mt-2">
            Reference Code: <strong className="text-slate-900">{result.submissionCode}</strong>
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/submissions"
            className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700"
          >
            Track My Submissions
          </Link>
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setPostUrl("");
              setScreenshotUrl("");
              setNotes("");
            }}
            className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
          >
            Submit Another Post
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs text-amber-900">
          <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong>Verification Rule:</strong> Duplicate post URLs are blocked automatically. Earnings are credited strictly on eligible, verified views after administrator review — not raw submitted view counts.
          </div>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Select Active Campaign *</label>
              <select
                required
                value={campaignId}
                onChange={(e) => {
                  setCampaignId(e.target.value);
                  const found = campaigns.find((c) => c.id === e.target.value);
                  if (found && !found.allowedPlatforms.includes(platform)) {
                    setPlatform(found.allowedPlatforms[0] || "TIKTOK");
                  }
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {campaigns.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} ({formatPkr(c.promoterRewardPerMillion)}/1M • Rem: {formatPkr(c.remainingBudgetPkr)})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Social Media Platform *</label>
              <select
                required
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {(selectedCampaign?.allowedPlatforms || ["TIKTOK", "INSTAGRAM_REELS", "FACEBOOK", "YOUTUBE_SHORTS", "YOUTUBE"]).map(
                  (pl) => (
                    <option key={pl} value={pl}>
                      {pl.replace(/_/g, " ")}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Social Media Username *</label>
              <input
                type="text"
                required
                value={socialUsername}
                onChange={(e) => setSocialUsername(e.target.value)}
                placeholder="@yourhandle"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Published Post URL *</label>
              <input
                type="url"
                required
                value={postUrl}
                onChange={(e) => setPostUrl(e.target.value)}
                placeholder="https://www.tiktok.com/@yourhandle/video/..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Initial View Count *</label>
              <input
                type="number"
                required
                min={0}
                value={initialViews}
                onChange={(e) => setInitialViews(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Publication Date *</label>
              <input
                type="date"
                required
                value={publishedAt}
                onChange={(e) => setPublishedAt(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Screenshot of Published Post / Creator Analytics (PNG, JPG, WEBP)
              </label>
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer">
                  <UploadCloud className="w-4 h-4 text-blue-600" />
                  {uploading ? "Uploading..." : screenshotUrl ? "Change Screenshot" : "Upload Screenshot"}
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
                {screenshotUrl && (
                  <span className="text-xs text-emerald-700 font-semibold">
                    Uploaded: {screenshotUrl.split("/").pop()}
                  </span>
                )}
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Additional Information (Optional)</label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share notes about audience region, posting time, or analytics proof..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {selectedCampaign && (
            <div className="p-4 rounded-xl bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs text-slate-400">Estimated Reward (if all initial views are verified)</p>
                <p className="text-xs text-slate-300 font-mono mt-0.5">
                  {Number(initialViews || 0).toLocaleString("en-PK")} &divide; 1,000,000 &times;{" "}
                  {formatPkr(selectedCampaign.promoterRewardPerMillion)}
                </p>
              </div>
              <p className="text-xl font-extrabold text-emerald-400 font-mono tabular-nums">
                {formatPkr(estReward)}
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || uploading}
            className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-colors disabled:opacity-50 cursor-pointer"
          >
            {submitting ? "Submitting Post..." : "Submit Promotional Post for Review"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function SubmitPostPage() {
  return (
    <PortalShell
      title="Submit Your Post"
      subtitle="Submit your published promotional link for view verification and PKR rewards"
    >
      <Suspense fallback={<div className="p-8 text-center text-sm text-slate-500">Loading form...</div>}>
        <SubmitPostFormInner />
      </Suspense>
    </PortalShell>
  );
}
