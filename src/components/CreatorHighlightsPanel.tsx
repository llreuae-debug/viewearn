"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatViews } from "@/lib/calculations";
import { Award, MailOpen, Trophy, BookOpen, ArrowUpRight } from "lucide-react";

interface LeaderboardEntry {
  rank: number;
  promoterId: string;
  city: string;
  creatorLevel: string;
  verifiedViews: number;
  approvedPosts: number;
}

interface InvitationPreview {
  id: string;
  status: string;
  campaign: {
    title: string;
    brandName: string;
  };
}

export function CreatorHighlightsPanel() {
  const [leaders, setLeaders] = useState<LeaderboardEntry[]>([]);
  const [invitations, setInvitations] = useState<InvitationPreview[]>([]);

  useEffect(() => {
    fetch("/api/leaderboard")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.entries)) setLeaders(d.entries);
      })
      .catch(() => {});

    fetch("/api/campaigns/invitations")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.invitations)) setInvitations(d.invitations.slice(0, 4));
      })
      .catch(() => {});
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Campaign Invitations Card */}
      <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MailOpen className="w-5 h-5 text-[#0A5CD6]" />
            <h3 className="text-base font-extrabold text-[#071B4D]">Campaign Invitations</h3>
          </div>
          <Link href="/levels" className="text-xs font-bold text-[#0A5CD6] hover:underline">
            Manage all →
          </Link>
        </div>

        {invitations.length === 0 ? (
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-5 text-center space-y-2">
            <p className="text-xs font-bold text-[#071B4D]">No invitations yet</p>
            <p className="text-xs text-slate-500">
              Complete verified campaigns to progress your Creator Level and unlock direct brand invitations.
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-1">
              <Link
                href="/campaigns"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0A5CD6] text-white text-xs font-bold"
              >
                Browse Marketplace <ArrowUpRight className="w-3 h-3" />
              </Link>
              <Link
                href="/coaching"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-white"
              >
                <BookOpen className="w-3 h-3" /> Coaching Center
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-2.5">
            {invitations.map((inv) => (
              <div
                key={inv.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#0A5CD6]">{inv.campaign.brandName}</p>
                  <p className="text-sm font-bold text-[#071B4D] truncate">{inv.campaign.title}</p>
                </div>
                <Link
                  href="/levels"
                  className="px-3 py-1.5 rounded-lg bg-[#071B4D] text-white text-xs font-bold shrink-0"
                >
                  {inv.status === "PENDING" ? "Respond" : inv.status}
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Monthly Verified-Views Leaderboard */}
      <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <h3 className="text-base font-extrabold text-[#071B4D]">Monthly Leaderboard</h3>
          </div>
          <Link href="/levels" className="text-xs font-bold text-[#0A5CD6] hover:underline inline-flex items-center gap-1">
            <Award className="w-3.5 h-3.5" /> Creator Levels
          </Link>
        </div>

        {leaders.length === 0 ? (
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-5 text-center space-y-1.5">
            <p className="text-xs font-bold text-[#071B4D]">No verified leaderboard entries this month yet</p>
            <p className="text-xs text-slate-500">
              Rankings update automatically from administrator-verified organic views. No demo or estimated stats are shown.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {leaders.map((row) => (
              <div
                key={row.promoterId}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#071B4D] text-amber-300 font-mono font-extrabold flex items-center justify-center">
                    {row.rank}
                  </span>
                  <div>
                    <p className="font-mono font-bold text-[#071B4D]">{row.promoterId}</p>
                    <p className="text-[11px] text-slate-500">{row.city} · {row.creatorLevel}</p>
                  </div>
                </div>
                <div className="text-end">
                  <p className="font-mono font-extrabold text-[#1FA32A]">{formatViews(row.verifiedViews)}</p>
                  <p className="text-[10px] text-slate-500">{row.approvedPosts} approved</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
