"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PortalShell } from "@/components/PortalShell";
import { CopyIdBadge } from "@/components/CopyIdBadge";
import {
  type AdPostItem,
  detectPlatformFromUrl,
} from "@/lib/marketplace";
import {
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Search,
  Send,
  Sparkles,
  ExternalLink,
} from "lucide-react";

interface PostRow {
  localId: string;
  postUrl: string;
  username: string;
  publishedDate: string;
  initialViews: string;
  note: string;
}

function makeRow(idx: number): PostRow {
  return {
    localId: `row-${Date.now()}-${idx}`,
    postUrl: "",
    username: "",
    publishedDate: new Date().toISOString().slice(0, 10),
    initialViews: "0",
    note: "",
  };
}

export default function SubmitPostPage() {
  const [lookupQuery, setLookupQuery] = useState("");
  const [adPosts, setAdPosts] = useState<AdPostItem[]>([]);
  const [selectedAd, setSelectedAd] = useState<AdPostItem | null>(null);
  const [manualAdPostId, setManualAdPostId] = useState("");
  const [manualAdvertiserId, setManualAdvertiserId] = useState("");
  const [bulkText, setBulkText] = useState("");
  const [showPasteBox, setShowPasteBox] = useState(false);

  const [rows, setRows] = useState<PostRow[]>([makeRow(1)]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{
    message: string;
    created: Array<{
      displayId: string;
      adPostId: string;
      advertiserId: string;
      platform: string;
      postUrl: string;
      status: string;
    }>;
    errors: Array<{ index: number; postUrl: string; error: string }>;
  } | null>(null);

  useEffect(() => {
    const q = lookupQuery.trim();
    const timer = setTimeout(() => {
      fetch(`/api/ads/lookup${q ? `?id=${encodeURIComponent(q)}` : ""}`)
        .then((r) => r.json())
        .then((d) => {
          if (Array.isArray(d.adPosts)) {
            setAdPosts(d.adPosts);
            if (d.adPosts.length > 0 && !selectedAd) {
              setSelectedAd(d.adPosts[0]);
            }
          }
        })
        .catch(() => {});
    }, 250);
    return () => clearTimeout(timer);
  }, [lookupQuery]);

  function updateRow(localId: string, patch: Partial<PostRow>) {
    setRows((prev) => prev.map((r) => (r.localId === localId ? { ...r, ...patch } : r)));
  }

  function removeRow(localId: string) {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.localId !== localId) : prev));
  }

  function handlePasteImport() {
    const lines = bulkText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .slice(0, 50);
    if (lines.length === 0) return;

    const imported: PostRow[] = lines.map((url, idx) => {
      const check = detectPlatformFromUrl(url);
      return {
        localId: `paste-${Date.now()}-${idx}`,
        postUrl: url,
        username: check.username || "",
        publishedDate: new Date().toISOString().slice(0, 10),
        initialViews: "0",
        note: "",
      };
    });

    setRows(imported);
    setBulkText("");
    setShowPasteBox(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const targetAdPostId = selectedAd?.displayId || manualAdPostId.trim();
    const targetAdvertiserId = selectedAd?.advertiserId || manualAdvertiserId.trim();
    if (!targetAdPostId) {
      setError("Please select a live Ad Post or enter an Ad Post ID (AP-YYYY-######).");
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch("/api/publisher/posts/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rows: rows.map((r) => ({
            postUrl: r.postUrl.trim(),
            adPostId: targetAdPostId,
            advertiserId: targetAdvertiserId || undefined,
            username: r.username.trim(),
            publishedDate: r.publishedDate,
            initialViews: Number(r.initialViews) || 0,
            note: r.note.trim(),
          })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Some links could not be submitted. Please check the rows below.");
        setSubmitting(false);
        return;
      }

      setResult({
        message: data.message,
        created: data.created || [],
        errors: data.errors || [],
      });
    } catch {
      setError("Network error while submitting post links.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <PortalShell title="Add Post Links">
      <div className="max-w-5xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#0A5CD6] border border-blue-200 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Multi-Post Link Submission · 30-Day Tracking Window
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#071B4D]">
              Add Post Links
            </h1>
            <p className="text-sm text-[#5B6B8C]">
              Enter an <strong>Advertiser ID</strong> (e.g. <code className="font-mono">ADV-100245</code>) or <strong>Ad Post ID</strong> (e.g. <code className="font-mono">AP-2026-000123</code>), then add one or many social post links.
            </p>
          </div>
          <Link href="/dashboard" className="text-xs font-bold text-[#0A5CD6] hover:underline whitespace-nowrap">
            ← Back to Dashboard
          </Link>
        </div>

        {result ? (
          <div className="rounded-3xl bg-white border border-green-200 shadow-sm p-6 sm:p-8 space-y-5">
            <div className="text-center space-y-2">
              <CheckCircle2 className="w-11 h-11 text-[#1FA32A] mx-auto" />
              <h2 className="text-xl font-extrabold text-[#071B4D]">Submitted — Under Review</h2>
              <p className="text-sm text-slate-600">{result.message}</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-y border-slate-200 text-[#071B4D]">
                    <th className="py-2.5 px-3 text-start font-bold">Publisher Post ID</th>
                    <th className="py-2.5 px-3 text-start font-bold">Linked Ad Post · Advertiser</th>
                    <th className="py-2.5 px-3 text-start font-bold">Platform</th>
                    <th className="py-2.5 px-3 text-start font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {result.created.map((c) => (
                    <tr key={c.displayId}>
                      <td className="py-2.5 px-3"><CopyIdBadge id={c.displayId} /></td>
                      <td className="py-2.5 px-3">
                        <div className="flex flex-wrap gap-1.5">
                          <CopyIdBadge id={c.adPostId} />
                          <CopyIdBadge id={c.advertiserId} />
                        </div>
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-slate-700">{c.platform}</td>
                      <td className="py-2.5 px-3">
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                          Under review
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {result.errors.length > 0 && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 space-y-1">
                <p className="font-bold">Skipped rows ({result.errors.length}):</p>
                {result.errors.map((er) => (
                  <p key={er.index}>Row {er.index + 1}: {er.postUrl} — {er.error}</p>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setRows([makeRow(1)]);
                }}
                className="cta-primary px-5 py-2.5 text-xs sm:text-sm cursor-pointer"
              >
                + Add More Links
              </button>
              <Link
                href="/dashboard"
                className="px-5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-bold text-[#071B4D] hover:bg-slate-50"
              >
                Go to My Posts &amp; Live Views
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step A: Lookup Advertiser ID / Ad Post ID */}
            <div className="rounded-2xl bg-white border border-[#D9E3F5] p-5 sm:p-6 space-y-4 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2 className="text-base font-extrabold text-[#071B4D]">
                  Step 1 — Select Ad Post (by Advertiser ID or Ad Post ID)
                </h2>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-3" />
                <input
                  type="text"
                  value={lookupQuery}
                  onChange={(e) => setLookupQuery(e.target.value)}
                  placeholder="Search live ads by Advertiser ID (ADV-...) or Ad Post ID (AP-...)"
                  className="w-full ps-10 pe-4 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                />
              </div>

              {adPosts.length === 0 ? (
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                  <p className="text-xs text-slate-600">
                    No live Ad Posts are currently listed. Check back soon, or enter an assigned Ad Post ID and Advertiser ID directly below:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={manualAdPostId}
                      onChange={(e) => setManualAdPostId(e.target.value)}
                      placeholder="Ad Post ID (e.g. AP-2026-000001)"
                      className="px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono bg-white"
                    />
                    <input
                      type="text"
                      value={manualAdvertiserId}
                      onChange={(e) => setManualAdvertiserId(e.target.value)}
                      placeholder="Advertiser ID (optional, ADV-...)"
                      className="px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono bg-white"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {adPosts.map((ad) => {
                      const active = selectedAd?.displayId === ad.displayId;
                      return (
                        <button
                          key={ad.displayId}
                          type="button"
                          onClick={() => setSelectedAd(ad)}
                          className={`text-left rounded-xl border p-3.5 space-y-2 transition-all cursor-pointer ${
                            active
                              ? "border-[#0A5CD6] bg-blue-50/70 ring-2 ring-blue-100"
                              : "border-slate-200 bg-slate-50/50 hover:border-slate-300"
                          }`}
                        >
                          <div className="flex flex-wrap items-center gap-1">
                            <CopyIdBadge id={ad.displayId} />
                            <CopyIdBadge id={ad.advertiserId} />
                          </div>
                          <p className="text-xs font-extrabold text-[#071B4D] line-clamp-1">{ad.title}</p>
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-mono font-bold text-[#0A5CD6]">{ad.trackingTag}</span>
                            <span className="font-bold text-[#1FA32A]">
                              Rs. {ad.rateRewardPerMillion.toLocaleString("en-PK")}/1M
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {selectedAd && (
                    <div className="p-3.5 rounded-xl bg-[#071B4D] text-white text-xs flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-slate-300">Required tracking tag in caption:</span>{" "}
                        <strong className="font-mono text-amber-300">{selectedAd.trackingTag}</strong>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-emerald-300 font-bold">
                          Reward: Rs. {selectedAd.rateRewardPerMillion.toLocaleString("en-PK")} / 1M verified views
                        </span>
                        <Link href="/promotion-center" className="text-amber-300 hover:underline inline-flex items-center gap-1">
                          Download creative <ExternalLink className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Step B: Multiple Links */}
            <div className="rounded-2xl bg-white border border-[#D9E3F5] p-5 sm:p-6 space-y-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-extrabold text-[#071B4D]">
                  Step 2 — Add One or Multiple Post Links ({rows.length})
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowPasteBox((v) => !v)}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-[#071B4D] hover:bg-slate-50 cursor-pointer"
                  >
                    {showPasteBox ? "Close Paste Box" : "Paste Multiple Links"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRows((prev) => [...prev, makeRow(prev.length + 1)])}
                    className="px-3 py-1.5 rounded-lg bg-[#0A5CD6] text-white text-xs font-bold hover:bg-blue-700 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Another Link
                  </button>
                </div>
              </div>

              {showPasteBox && (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                  <p className="text-xs font-bold text-slate-700">
                    Paste up to 50 social post links (one per line). Platforms are auto-detected.
                  </p>
                  <textarea
                    rows={4}
                    value={bulkText}
                    onChange={(e) => setBulkText(e.target.value)}
                    placeholder={"https://tiktok.com/@you/video/123456\nhttps://instagram.com/reel/AbCdEf\nhttps://youtube.com/shorts/XyZ123"}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono bg-white"
                  />
                  <button
                    type="button"
                    onClick={handlePasteImport}
                    className="px-4 py-2 rounded-lg bg-[#071B4D] text-white text-xs font-bold cursor-pointer"
                  >
                    Import Links Into Rows
                  </button>
                </div>
              )}

              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div className="space-y-3">
                {rows.map((row, idx) => {
                  const check = row.postUrl.trim() ? detectPlatformFromUrl(row.postUrl) : null;
                  return (
                    <div
                      key={row.localId}
                      className={`rounded-xl border p-4 space-y-3 ${
                        check && !check.valid
                          ? "border-red-300 bg-red-50/40"
                          : check && check.valid
                          ? "border-emerald-300 bg-emerald-50/30"
                          : "border-slate-200 bg-slate-50/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-[#071B4D]">
                          Link #{idx + 1}
                          {check?.platform && (
                            <span className="ms-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#071B4D] text-white">
                              {check.platform}
                            </span>
                          )}
                        </span>
                        {rows.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeRow(row.localId)}
                            className="text-red-600 hover:bg-red-100 p-1 rounded-lg cursor-pointer"
                            aria-label="Remove row"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                        <div className="md:col-span-6">
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">Published Post URL *</label>
                          <input
                            type="url"
                            required
                            value={row.postUrl}
                            onChange={(e) => {
                              const val = e.target.value;
                              const det = detectPlatformFromUrl(val);
                              updateRow(row.localId, {
                                postUrl: val,
                                username: row.username || det.username || "",
                              });
                            }}
                            placeholder="https://tiktok.com/@username/video/..."
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono bg-white"
                          />
                        </div>
                        <div className="md:col-span-3">
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">Account Handle</label>
                          <input
                            type="text"
                            value={row.username}
                            onChange={(e) => updateRow(row.localId, { username: e.target.value })}
                            placeholder="@yourhandle"
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                          />
                        </div>
                        <div className="md:col-span-3">
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">Published Date</label>
                          <input
                            type="date"
                            value={row.publishedDate}
                            onChange={(e) => updateRow(row.localId, { publishedDate: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                          />
                        </div>
                      </div>

                      {check && (
                        <p className={`text-[11px] font-semibold flex items-center gap-1.5 ${check.valid ? "text-[#1FA32A]" : "text-red-600"}`}>
                          {check.valid ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                              Valid {check.platform} post link detected — ready for review.
                            </>
                          ) : (
                            <>
                              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                              {check.error}
                            </>
                          )}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-200">
                <p className="text-[11px] text-slate-500">
                  Each valid link receives a unique <code className="font-mono">PP-YYYY-######</code> ID. Its 30-day earning window starts once approved.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="cta-primary px-6 py-3 text-sm inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? "Submitting..." : `Submit All (${rows.length})`}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </PortalShell>
  );
}
