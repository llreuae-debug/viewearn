"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { CREATOR_LEVELS } from "@/lib/creator-marketplace";
import { formatPkr } from "@/lib/calculations";
import {
  Award,
  CheckCircle2,
  AlertTriangle,
  MailOpen,
  ArrowUpRight,
  Check,
  X,
} from "lucide-react";

interface InvitationRow {
  id: string;
  status: "PENDING" | "ACCEPTED" | "DECLINED";
  message: string | null;
  customRatePkr: number | null;
  campaign: {
    id: string;
    title: string;
    brandName: string;
    category: string;
    promoterRewardPerMillion: number;
    endDate: string;
  };
}

export default function CreatorLevelsPage() {
  const { locale } = useLanguage();
  const isUr = locale === "ur";
  const [invitations, setInvitations] = useState<InvitationRow[]>([]);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/campaigns/invitations")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.invitations)) setInvitations(d.invitations);
      })
      .catch(() => {});
  }, []);

  async function respond(invitationId: string, status: "ACCEPTED" | "DECLINED") {
    setBusyId(invitationId);
    try {
      const res = await fetch("/api/campaigns/invitations", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invitationId, status }),
      });
      if (res.ok) {
        setInvitations((prev) =>
          prev.map((inv) => (inv.id === invitationId ? { ...inv, status } : inv))
        );
      }
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9FF]">
      <Navbar dark />

      <main className="flex-1">
        <section className="ve-hero text-white py-14 px-4">
          <div className="max-w-5xl mx-auto text-center space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-400/20 border border-amber-300/40 text-amber-200">
              <Award className="w-4 h-4 text-amber-300" />
              {isUr ? "کریئیٹر لیولز اور دعوت نامے" : "Creator Levels & Campaign Invitations"}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {isUr
                ? "اپنی کارکردگی سے نئی مہمات ان لاک کریں"
                : "Progress Through 5 Transparent Creator Tiers"}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto">
              Levels are earned strictly through verified views, completed campaigns, content quality, and clean policy compliance. Higher levels unlock eligibility — never guaranteed income.
            </p>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
          {/* Disclaimer */}
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>Honest Policy:</strong> Membership level unlocks eligibility for invited campaigns and configurable bonuses. It does <strong>not</strong> guarantee earnings, views, or campaign availability.
            </span>
          </div>

          {/* 5 Level Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CREATOR_LEVELS.map((lvl, idx) => (
              <div
                key={lvl.key}
                className="rounded-3xl bg-white border border-[#D9E3F5] p-6 shadow-sm flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-extrabold text-white bg-gradient-to-r ${lvl.badgeColor}`}
                    >
                      Level {idx + 1} · {lvl.key}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold text-[#071B4D]">
                      {isUr ? lvl.nameUr : lvl.nameEn}
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">{lvl.qualityNote}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-slate-500 block text-[10px]">Verified Views</span>
                      <span className="font-mono font-extrabold text-[#071B4D]">
                        {lvl.minVerifiedViews === 0
                          ? "Any"
                          : `${lvl.minVerifiedViews.toLocaleString("en-PK")}+`}
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-slate-500 block text-[10px]">Completed Ads</span>
                      <span className="font-mono font-extrabold text-[#071B4D]">
                        {lvl.minCompletedCampaigns === 0 ? "0+" : `${lvl.minCompletedCampaigns}+`}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2 text-xs text-slate-700">
                    {lvl.unlocks.map((u) => (
                      <li key={u} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1FA32A] shrink-0 mt-0.5" />
                        <span>{u}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Live Campaign Invitations Inbox */}
          <section className="rounded-3xl bg-white border border-[#D9E3F5] p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <MailOpen className="w-6 h-6 text-[#0A5CD6]" />
                <h2 className="text-xl font-extrabold text-[#071B4D]">
                  Campaign Invitations Inbox ({invitations.length})
                </h2>
              </div>
              <Link href="/campaigns" className="text-xs font-bold text-[#0A5CD6] hover:underline">
                Browse Open Campaigns →
              </Link>
            </div>

            {invitations.length === 0 ? (
              <div className="py-8 text-center space-y-3">
                <p className="text-sm text-slate-500 max-w-md mx-auto">
                  You have no pending campaign invitations right now. When Advertisers or Admins invite you to a private campaign, you can accept or decline it here.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-1">
                  <Link href="/campaigns" className="cta-primary px-5 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5">
                    Browse Open Campaigns <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                  </Link>
                  <Link href="/coaching" className="px-5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-bold text-[#071B4D] hover:bg-slate-50">
                    Open Coaching Center
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {invitations.map((inv) => (
                  <div
                    key={inv.id}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-[#0A5CD6]">{inv.campaign.brandName} · {inv.campaign.category}</p>
                      <h3 className="text-base font-extrabold text-[#071B4D]">{inv.campaign.title}</h3>
                      <p className="text-xs text-slate-600">
                        Rate:{" "}
                        <strong className="text-[#1FA32A] font-mono">
                          {formatPkr(inv.customRatePkr ?? inv.campaign.promoterRewardPerMillion)} / 1M views
                        </strong>
                        {inv.message && ` · "${inv.message}"`}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {inv.status === "PENDING" ? (
                        <>
                          <button
                            type="button"
                            disabled={busyId === inv.id}
                            onClick={() => respond(inv.id, "ACCEPTED")}
                            className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#1FA32A] hover:bg-green-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                          >
                            <Check className="w-3.5 h-3.5" /> Accept
                          </button>
                          <button
                            type="button"
                            disabled={busyId === inv.id}
                            onClick={() => respond(inv.id, "DECLINED")}
                            className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-red-200 bg-white hover:bg-red-50 text-red-700 text-xs font-bold cursor-pointer disabled:opacity-50"
                          >
                            <X className="w-3.5 h-3.5" /> Decline
                          </button>
                        </>
                      ) : (
                        <span
                          className={`px-3 py-1.5 rounded-full text-xs font-bold border ${
                            inv.status === "ACCEPTED"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-slate-200 text-slate-700 border-slate-300"
                          }`}
                        >
                          {inv.status}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
