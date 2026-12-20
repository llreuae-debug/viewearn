"use client";

import Link from "next/link";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CopyIdBadge } from "@/components/CopyIdBadge";
import {
  STANDARD_CHARGE_PER_MILLION_PKR,
  STANDARD_REWARD_PER_MILLION_PKR,
  calculateAdPostPricePkr,
} from "@/lib/marketplace";
import {
  Plus,
  Trash2,
  Copy,
  CheckCircle2,
  ShieldCheck,
  AlertTriangle,
  Megaphone,
  ArrowRight,
} from "lucide-react";

const PLATFORMS = [
  { key: "TIKTOK", label: "TikTok" },
  { key: "INSTAGRAM", label: "Instagram Reels" },
  { key: "FACEBOOK", label: "Facebook" },
  { key: "YOUTUBE_SHORTS", label: "YouTube Shorts" },
  { key: "YOUTUBE", label: "YouTube" },
];

const VIEW_PRESETS = [100_000, 250_000, 500_000, 1_000_000, 2_000_000, 5_000_000];

interface DraftAdPost {
  localId: string;
  title: string;
  caption: string;
  hashtags: string;
  platforms: string[];
  targetViews: number;
  publishDeadline: string;
  notes: string;
}

function makeDraft(index: number): DraftAdPost {
  const defaultDeadline = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);
  return {
    localId: `draft-${Date.now()}-${index}`,
    title: "",
    caption: "",
    hashtags: "",
    platforms: ["TIKTOK", "INSTAGRAM"],
    targetViews: 500_000,
    publishDeadline: defaultDeadline,
    notes: "",
  };
}

export default function NewAdPostsPage() {
  const [advertiserId, setAdvertiserId] = useState("ADV-100245");
  const [registeredEmail, setRegisteredEmail] = useState("");
  const [posts, setPosts] = useState<DraftAdPost[]>([makeDraft(1)]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [invoice, setInvoice] = useState<{
    invoiceRef: string;
    grandTotalPkr: number;
    created: Array<{
      displayId: string;
      advertiserId: string;
      trackingTag: string;
      title: string;
      targetViews: number;
      prepaidPkr: number;
      status: string;
    }>;
  } | null>(null);

  const grandTotal = posts.reduce(
    (sum, p) => sum + calculateAdPostPricePkr(p.targetViews, STANDARD_CHARGE_PER_MILLION_PKR),
    0
  );

  function updatePost(localId: string, patch: Partial<DraftAdPost>) {
    setPosts((prev) => prev.map((p) => (p.localId === localId ? { ...p, ...patch } : p)));
  }

  function togglePlatform(localId: string, key: string) {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.localId !== localId) return p;
        const exists = p.platforms.includes(key);
        const next = exists ? p.platforms.filter((k) => k !== key) : [...p.platforms, key];
        return { ...p, platforms: next.length ? next : p.platforms };
      })
    );
  }

  function duplicatePost(item: DraftAdPost) {
    setPosts((prev) => [
      ...prev,
      { ...item, localId: `draft-${Date.now()}-${prev.length + 1}`, title: `${item.title} (Copy)` },
    ]);
  }

  function removePost(localId: string) {
    setPosts((prev) => (prev.length > 1 ? prev.filter((p) => p.localId !== localId) : prev));
  }

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const invalid = posts.find((p) => p.title.trim().length < 3 || p.targetViews < 100_000);
    if (invalid) {
      setError("Each Ad Post needs a title (min 3 characters) and at least 100,000 target views.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/advertiser/ad-posts/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          advertiserId: advertiserId.trim() || "ADV-100245",
          registeredEmail: registeredEmail.trim() || undefined,
          posts: posts.map((p) => ({
            title: p.title.trim(),
            caption: p.caption.trim(),
            hashtags: p.hashtags.trim(),
            platforms: p.platforms,
            targetViews: p.targetViews,
            publishDeadline: p.publishDeadline,
            notes: p.notes.trim(),
          })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Could not prepare Ad Posts.");
        setSubmitting(false);
        return;
      }
      setInvoice({
        invoiceRef: data.invoiceRef,
        grandTotalPkr: data.grandTotalPkr,
        created: data.created,
      });
    } catch {
      setError("Network error while creating Ad Posts.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9FF]">
      <Navbar dark />

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 py-10 w-full space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-900 border border-amber-300 mb-2">
              <Megaphone className="w-3.5 h-3.5 text-amber-600" />
              Prepaid Ad Posts · Rs. 7,500 / 1M verified views
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#071B4D]">
              Create Your Ad Posts
            </h1>
            <p className="text-sm text-[#5B6B8C]">
              Prepare one or multiple Ad Posts in one session. Each post gets a unique <code className="font-mono">AP-YYYY-######</code> ID and tracking tag.
            </p>
          </div>
          <Link href="/advertiser/dashboard" className="text-xs font-bold text-[#0A5CD6] hover:underline whitespace-nowrap">
            ← Back to Advertiser Dashboard
          </Link>
        </div>

        {invoice ? (
          <div className="rounded-3xl bg-white border border-green-200 shadow-md p-6 sm:p-9 space-y-6">
            <div className="text-center space-y-2">
              <CheckCircle2 className="w-12 h-12 text-[#1FA32A] mx-auto" />
              <h2 className="text-2xl font-extrabold text-[#071B4D]">Ad Posts Reserved — Complete Prepayment</h2>
              <p className="text-sm text-slate-600">
                Invoice <strong className="font-mono">{invoice.invoiceRef}</strong> totaling{" "}
                <strong className="text-[#1FA32A]">Rs. {invoice.grandTotalPkr.toLocaleString("en-PK")}</strong> has been generated.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-y border-slate-200 text-[#071B4D]">
                    <th className="py-2.5 px-3 text-start font-bold">Ad Post ID</th>
                    <th className="py-2.5 px-3 text-start font-bold">Tracking Tag</th>
                    <th className="py-2.5 px-3 text-start font-bold">Title</th>
                    <th className="py-2.5 px-3 text-end font-bold">Target Views</th>
                    <th className="py-2.5 px-3 text-end font-bold">Prepay Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {invoice.created.map((item) => (
                    <tr key={item.displayId}>
                      <td className="py-2.5 px-3"><CopyIdBadge id={item.displayId} /></td>
                      <td className="py-2.5 px-3 font-mono font-bold text-[#0A5CD6]">{item.trackingTag}</td>
                      <td className="py-2.5 px-3 font-semibold text-[#071B4D]">{item.title}</td>
                      <td className="py-2.5 px-3 text-end font-mono">{item.targetViews.toLocaleString("en-PK")}</td>
                      <td className="py-2.5 px-3 text-end font-mono font-bold text-[#1FA32A]">
                        Rs. {item.prepaidPkr.toLocaleString("en-PK")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                <strong>Prepayment Rule:</strong> Ad Posts cannot go live until their full prepayment is verified by an administrator. Any unused budget is refunded automatically to your wallet when the Ad Post closes.
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`/activate?role=ADVERTISER${registeredEmail ? `&email=${encodeURIComponent(registeredEmail)}` : ""}`}
                className="cta-primary px-6 py-3 text-sm inline-flex items-center gap-2"
              >
                Upload Payment Proof
                <ArrowRight className="w-4 h-4 rtl:-scale-x-100" />
              </Link>
              <Link
                href="/advertiser/dashboard"
                className="px-5 py-3 rounded-xl border border-slate-300 text-sm font-bold text-[#071B4D] hover:bg-slate-50"
              >
                View Advertiser Dashboard
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Multi-Post Cards */}
            <div className="lg:col-span-8 space-y-5">
              {error && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div className="rounded-2xl bg-white border border-[#D9E3F5] p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Your Advertiser ID</label>
                  <input
                    type="text"
                    value={advertiserId}
                    onChange={(e) => setAdvertiserId(e.target.value)}
                    placeholder="ADV-100245"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Registered Email (for Invoice)</label>
                  <input
                    type="email"
                    value={registeredEmail}
                    onChange={(e) => setRegisteredEmail(e.target.value)}
                    placeholder="you@brand.pk"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              {posts.map((post, idx) => {
                const pricePkr = calculateAdPostPricePkr(post.targetViews, STANDARD_CHARGE_PER_MILLION_PKR);
                const rewardPool = calculateAdPostPricePkr(post.targetViews, STANDARD_REWARD_PER_MILLION_PKR);
                return (
                  <div
                    key={post.localId}
                    className="rounded-2xl bg-white border border-[#D9E3F5] shadow-sm p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                      <h2 className="text-base font-extrabold text-[#071B4D]">
                        Ad Post #{idx + 1}
                      </h2>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => duplicatePost(post)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" /> Duplicate
                        </button>
                        {posts.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removePost(post.localId)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-red-200 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Remove
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">Ad Post Title *</label>
                        <input
                          type="text"
                          required
                          value={post.title}
                          onChange={(e) => updatePost(post.localId, { title: e.target.value })}
                          placeholder="e.g. Summer Lawn Collection Launch Reel"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">Allowed Platforms *</label>
                        <div className="flex flex-wrap gap-2">
                          {PLATFORMS.map((pl) => {
                            const active = post.platforms.includes(pl.key);
                            return (
                              <button
                                key={pl.key}
                                type="button"
                                onClick={() => togglePlatform(post.localId, pl.key)}
                                className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                                  active
                                    ? "bg-[#071B4D] text-white border-[#071B4D]"
                                    : "bg-slate-50 text-slate-600 border-slate-200 hover:border-[#0A5CD6]"
                                }`}
                              >
                                {pl.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="sm:col-span-2 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <label className="font-bold text-slate-700">Target Verified Views *</label>
                          <span className="font-mono font-extrabold text-[#0A5CD6]">
                            {post.targetViews.toLocaleString("en-PK")} views
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {VIEW_PRESETS.map((v) => (
                            <button
                              key={v}
                              type="button"
                              onClick={() => updatePost(post.localId, { targetViews: v })}
                              className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold cursor-pointer ${
                                post.targetViews === v
                                  ? "bg-[#0A5CD6] text-white border-[#0A5CD6]"
                                  : "bg-white text-slate-700 border-slate-200 hover:border-[#0A5CD6]"
                              }`}
                            >
                              {v >= 1_000_000 ? `${v / 1_000_000}M` : `${v / 1000}K`}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">Publishing Deadline</label>
                        <input
                          type="date"
                          value={post.publishDeadline}
                          onChange={(e) => updatePost(post.localId, { publishDeadline: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">Required Hashtags</label>
                        <input
                          type="text"
                          value={post.hashtags}
                          onChange={(e) => updatePost(post.localId, { hashtags: e.target.value })}
                          placeholder="#ViewEarn #YourBrand"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">Required Caption &amp; Rules</label>
                        <textarea
                          rows={2}
                          value={post.caption}
                          onChange={(e) => updatePost(post.localId, { caption: e.target.value })}
                          placeholder="Publishers must keep this caption and auto-generated #AP tracking tag in their post..."
                          className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>
                    </div>

                    {/* Live Price Box */}
                    <div className="rounded-xl bg-blue-50/70 border border-blue-200 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div className="text-slate-700">
                        <span className="font-mono">{post.targetViews.toLocaleString("en-PK")}</span> views × Rs. 7,500 per 1M
                        <span className="block text-[11px] text-slate-500">
                          Publisher pool: Rs. {rewardPool.toLocaleString("en-PK")} · Platform &amp; verification: Rs.{" "}
                          {(pricePkr - rewardPool).toLocaleString("en-PK")}
                        </span>
                      </div>
                      <div className="text-end">
                        <span className="text-[11px] font-semibold text-slate-500 block">Pay upfront (reserved)</span>
                        <span className="text-lg font-extrabold text-[#071B4D] font-mono">
                          Rs. {pricePkr.toLocaleString("en-PK")}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              <button
                type="button"
                onClick={() => setPosts((prev) => [...prev, makeDraft(prev.length + 1)])}
                className="w-full py-3.5 rounded-2xl border-2 border-dashed border-[#0A5CD6]/40 hover:border-[#0A5CD6] bg-white text-[#0A5CD6] font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Another Ad Post
              </button>
            </div>

            {/* Right: Sticky Cart Summary */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-3xl bg-[#071B4D] text-white p-6 space-y-5 shadow-lg">
              <div>
                <h2 className="text-lg font-extrabold">Prepaid Checkout Summary</h2>
                <p className="text-xs text-slate-300 mt-0.5">
                  Reserved per Ad Post. Unused funds refunded automatically when windows close.
                </p>
              </div>

              <div className="space-y-2.5 text-xs border-y border-white/15 py-4">
                {posts.map((p, i) => (
                  <div key={p.localId} className="flex items-center justify-between gap-2">
                    <span className="truncate text-slate-200">
                      #{i + 1} {p.title || "Untitled Ad Post"}
                    </span>
                    <span className="font-mono font-bold text-amber-300 shrink-0">
                      Rs. {calculateAdPostPricePkr(p.targetViews, STANDARD_CHARGE_PER_MILLION_PKR).toLocaleString("en-PK")}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-200">Grand Total (PKR)</span>
                <span className="text-2xl font-extrabold text-amber-300 font-mono">
                  Rs. {grandTotal.toLocaleString("en-PK")}
                </span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071B4D] font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
              >
                {submitting ? "Generating Invoice..." : "Reserve & Generate Invoice"}
                <ArrowRight className="w-4 h-4 rtl:-scale-x-100" />
              </button>

              <p className="text-[11px] text-slate-300 text-center">
                No hidden fees · Auto-stop at target views ·{" "}
                <Link href="/transparency" className="text-amber-300 underline">
                  Transparency Center
                </Link>
              </p>
            </aside>
          </form>
        )}
      </main>

      <Footer />
    </div>
  );
}
