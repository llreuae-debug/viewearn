"use client";

import { useEffect, useState } from "react";
import { Check, X, Send, BookOpen, MailOpen } from "lucide-react";

interface AdminAppRow {
  id: string;
  status: string;
  pitch: string | null;
  sampleUrl: string | null;
  createdAt: string;
  campaign: { id: string; title: string; brandName: string };
  user: { id: string; fullName: string; email: string; promoterId: string; creatorLevel: string };
}

export function AdminMarketplacePanel({
  campaigns,
  members,
  onNotice,
  onError,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  campaigns: any[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  members: any[];
  onNotice: (msg: string) => void;
  onError: (msg: string) => void;
}) {
  const [applications, setApplications] = useState<AdminAppRow[]>([]);
  const [inviteUserId, setInviteUserId] = useState("");
  const [inviteCampaignId, setInviteCampaignId] = useState("");
  const [inviteMessage, setInviteMessage] = useState("");
  const [inviteRate, setInviteRate] = useState("");
  const [busy, setBusy] = useState(false);

  const [guideTitle, setGuideTitle] = useState("");
  const [guideCategory, setGuideCategory] = useState("Tutorial");
  const [guideSummary, setGuideSummary] = useState("");
  const [guideBody, setGuideBody] = useState("");
  const [guideVideoUrl, setGuideVideoUrl] = useState("");

  async function loadApplications() {
    try {
      const res = await fetch("/api/campaigns/applications?scope=all");
      const data = await res.json();
      if (Array.isArray(data?.applications)) setApplications(data.applications);
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    loadApplications();
  }, []);

  async function reviewApp(applicationId: string, status: "APPROVED" | "REJECTED") {
    setBusy(true);
    try {
      const res = await fetch("/api/campaigns/applications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ applicationId, status }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        onError(data.error || "Failed to review application.");
      } else {
        onNotice(`Application ${status.toLowerCase()}.`);
        loadApplications();
      }
    } finally {
      setBusy(false);
    }
  }

  async function sendInvite(e: React.FormEvent) {
    e.preventDefault();
    if (!inviteUserId || !inviteCampaignId) {
      onError("Select both a creator and a campaign.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/campaigns/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: inviteUserId,
          campaignId: inviteCampaignId,
          message: inviteMessage.trim() || undefined,
          customRatePkr: inviteRate ? Number(inviteRate) : undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        onError(data.error || "Could not send invitation.");
      } else {
        onNotice("Creator invitation sent!");
        setInviteMessage("");
        setInviteRate("");
      }
    } finally {
      setBusy(false);
    }
  }

  async function publishGuide(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/coaching", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: guideTitle.trim(),
          category: guideCategory,
          summary: guideSummary.trim(),
          body: guideBody.trim(),
          videoUrl: guideVideoUrl.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        onError(data.error || "Could not publish training material.");
      } else {
        onNotice("Training material published to /coaching!");
        setGuideTitle("");
        setGuideSummary("");
        setGuideBody("");
        setGuideVideoUrl("");
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* 1. Campaign Applications Queue */}
      <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-base font-extrabold text-[#071B4D] flex items-center gap-2">
            <MailOpen className="w-5 h-5 text-[#0A5CD6]" />
            Campaign Applications ({applications.length})
          </h2>
        </div>
        {applications.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500">
            No creator campaign applications yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="py-3 px-4 font-bold">Creator</th>
                  <th className="py-3 px-4 font-bold">Campaign</th>
                  <th className="py-3 px-4 font-bold">Pitch / Sample</th>
                  <th className="py-3 px-4 font-bold">Status</th>
                  <th className="py-3 px-4 font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {applications.map((a) => (
                  <tr key={a.id}>
                    <td className="py-3 px-4">
                      <p className="font-bold text-slate-900">{a.user.fullName}</p>
                      <p className="font-mono text-[11px] text-slate-500">{a.user.promoterId} · {a.user.creatorLevel}</p>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-bold text-slate-900">{a.campaign.title}</p>
                      <p className="text-[11px] text-blue-600">{a.campaign.brandName}</p>
                    </td>
                    <td className="py-3 px-4 max-w-xs">
                      <p className="text-slate-700 line-clamp-2">{a.pitch || "—"}</p>
                      {a.sampleUrl && (
                        <a href={a.sampleUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline text-[11px]">
                          View sample
                        </a>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                        {a.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right space-x-1.5">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => reviewApp(a.id, "APPROVED")}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold cursor-pointer disabled:opacity-50"
                      >
                        <Check className="w-3 h-3" /> Approve
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => reviewApp(a.id, "REJECTED")}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-600 text-white font-bold cursor-pointer disabled:opacity-50"
                      >
                        <X className="w-3 h-3" /> Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 2. Invite Selected Creator & 3. Publish Coaching Material */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form onSubmit={sendInvite} className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
          <h3 className="text-base font-extrabold text-[#071B4D] flex items-center gap-2">
            <Send className="w-4 h-4 text-[#0A5CD6]" /> Invite Creator to Campaign
          </h3>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Creator</label>
            <select
              value={inviteUserId}
              onChange={(e) => setInviteUserId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
            >
              <option value="">Select creator...</option>
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.fullName} ({m.promoterId || m.email})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Campaign</label>
            <select
              value={inviteCampaignId}
              onChange={(e) => setInviteCampaignId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
            >
              <option value="">Select campaign...</option>
              {campaigns.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title} ({c.brandName})
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Custom Rate / 1M (optional)</label>
              <input
                type="number"
                value={inviteRate}
                onChange={(e) => setInviteRate(e.target.value)}
                placeholder="e.g. 6000"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Message</label>
              <input
                type="text"
                value={inviteMessage}
                onChange={(e) => setInviteMessage(e.target.value)}
                placeholder="Personal invite note..."
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={busy}
            className="w-full py-2.5 rounded-xl bg-[#0A5CD6] hover:bg-blue-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
          >
            Send Campaign Invitation
          </button>
        </form>

        <form onSubmit={publishGuide} className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
          <h3 className="text-base font-extrabold text-[#071B4D] flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#1FA32A]" /> Publish Coaching Training Material
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Title *</label>
              <input
                type="text"
                required
                value={guideTitle}
                onChange={(e) => setGuideTitle(e.target.value)}
                placeholder="e.g. 3-Second Hook Formula"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
              <select
                value={guideCategory}
                onChange={(e) => setGuideCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
              >
                <option value="Tutorial">Tutorial</option>
                <option value="Hooks & Scripts">Hooks &amp; Scripts</option>
                <option value="Weekly Challenge">Weekly Challenge</option>
                <option value="Platform Guide">Platform Guide</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Short Summary *</label>
            <input
              type="text"
              required
              value={guideSummary}
              onChange={(e) => setGuideSummary(e.target.value)}
              placeholder="One-line takeaway shown on the Coaching Center card"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Full Guide Content *</label>
            <textarea
              rows={3}
              required
              value={guideBody}
              onChange={(e) => setGuideBody(e.target.value)}
              placeholder="Step-by-step instructions or challenge rules..."
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Video / Resource URL (optional)</label>
            <input
              type="url"
              value={guideVideoUrl}
              onChange={(e) => setGuideVideoUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="w-full py-2.5 rounded-xl bg-[#1FA32A] hover:bg-green-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
          >
            Publish to Coaching Center
          </button>
        </form>
      </div>
    </div>
  );
}
