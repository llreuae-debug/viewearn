"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { CONTENT_FORMATS } from "@/lib/creator-marketplace";
import {
  BookOpen,
  Sparkles,
  Hash,
  FileText,
  Video,
  CheckCircle2,
  ArrowUpRight,
  Trophy,
} from "lucide-react";

const HOOK_TEMPLATES = [
  "Stop scrolling if you are in Pakistan and want to save time on...",
  "I tested this app for 7 days — here is the one result nobody expected.",
  "3 mistakes everyone makes before trying [product/service].",
  "POV: You just found a faster way to finish [task] in 60 seconds.",
];

const PLATFORM_GUIDES = [
  {
    name: "TikTok (9:16)",
    tips: [
      "Put the visual hook in the first 1.5 seconds with bold captions.",
      "Keep videos 15–35s for strong completion rate.",
      "Include the required #AP tracking tag inside the caption.",
    ],
  },
  {
    name: "Instagram Reels (9:16)",
    tips: [
      "Avoid watermarks from other apps so reach stays healthy.",
      "Place key text inside the center safe zone away from buttons.",
      "Pin a clear, honest comment guiding viewers on the next step.",
    ],
  },
  {
    name: "YouTube Shorts & Long-form",
    tips: [
      "Front-load the promise in the title and first line of description.",
      "Use crisp audio and readable Urdu/English subtitles.",
      "Keep the post public for the full 30-day tracking window.",
    ],
  },
  {
    name: "Facebook Reels & Feed",
    tips: [
      "Use natural, conversational hooks tailored for Pakistani audiences.",
      "Upload native vertical video rather than external links.",
      "Respond politely to real viewer comments to boost retention.",
    ],
  },
];

interface PublishedGuide {
  id: string;
  title: string;
  category: string;
  summary: string;
  body: string;
  videoUrl?: string | null;
  createdAt: string;
}

export default function CoachingCenterPage() {
  const { locale } = useLanguage();
  const isUr = locale === "ur";
  const [guides, setGuides] = useState<PublishedGuide[]>([]);

  useEffect(() => {
    fetch("/api/coaching")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.materials)) setGuides(d.materials);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9FF]">
      <Navbar dark />

      <main className="flex-1">
        {/* Hero */}
        <section className="ve-hero text-white py-14 px-4">
          <div className="max-w-5xl mx-auto text-center space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-400/20 border border-amber-300/40 text-amber-200">
              <BookOpen className="w-4 h-4 text-amber-300" />
              {isUr ? "کریئیٹر کوچنگ سینٹر" : "ViewEarn Creator Coaching Center"}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {isUr
                ? "بہتر شارٹ ویڈیوز بنائیں اور حقیقی ویوز حاصل کریں"
                : "Create High-Retention Videos That Earn"}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto">
              Practical tutorials, proven hook structures, caption rules, hashtag strategy, and format playbooks for all 7 ViewEarn campaign formats.
            </p>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
          {/* Admin-Published Live Training Guides */}
          {guides.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-2xl font-extrabold text-[#071B4D]">
                Latest Admin-Published Training &amp; Briefs
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {guides.map((g) => (
                  <div key={g.id} className="rounded-2xl bg-white border border-[#D9E3F5] p-6 shadow-sm space-y-2.5">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-[#0A5CD6] border border-blue-200">
                      {g.category}
                    </span>
                    <h3 className="text-lg font-extrabold text-[#071B4D]">{g.title}</h3>
                    <p className="text-xs font-semibold text-slate-600">{g.summary}</p>
                    <p className="text-xs text-slate-600 whitespace-pre-line leading-relaxed">{g.body}</p>
                    {g.videoUrl && (
                      <a
                        href={g.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#0A5CD6] hover:underline pt-1"
                      >
                        Watch training resource <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 7 Content Formats */}
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl font-extrabold text-[#071B4D] flex items-center gap-2">
                  <Video className="w-6 h-6 text-[#0A5CD6]" />
                  {isUr ? "7 منظور شدہ ویڈیو فارمیٹس" : "7 Approved Content Formats"}
                </h2>
                <p className="text-sm text-[#5B6B8C] mt-1">
                  New creators can start with Faceless or Approved Repost formats — no large following required.
                </p>
              </div>
              <Link href="/promotion-center" className="text-xs font-bold text-[#0A5CD6] hover:underline whitespace-nowrap">
                Open Promotion Center →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CONTENT_FORMATS.map((f) => (
                <div
                  key={f.id}
                  className="rounded-2xl bg-white border border-[#D9E3F5] p-5 shadow-sm hover:-translate-y-0.5 transition-transform space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#071B4D] text-amber-300">
                      0{f.id}
                    </span>
                    <span className="text-[11px] font-semibold text-[#1FA32A]">{f.bestFor}</span>
                  </div>
                  <h3 className="text-base font-extrabold text-[#071B4D]">
                    {isUr ? f.titleUr : f.titleEn}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{f.summary}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Hooks, Captions & Hashtag Strategy */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-3xl bg-[#071B4D] text-white p-6 space-y-4 shadow-md lg:col-span-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-300" />
                <h2 className="text-lg font-extrabold">High-Retention Video Hook Templates</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {HOOK_TEMPLATES.map((hook, idx) => (
                  <div key={idx} className="rounded-xl bg-white/10 border border-white/15 p-3.5 text-xs text-slate-100 leading-relaxed">
                    <span className="block font-mono text-[10px] text-amber-300 font-bold mb-1">
                      HOOK 0{idx + 1}
                    </span>
                    &ldquo;{hook}&rdquo;
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-[#D9E3F5] p-6 space-y-4 shadow-sm">
              <div className="flex items-center gap-2 text-[#071B4D]">
                <Hash className="w-5 h-5 text-[#1FA32A]" />
                <h2 className="text-lg font-extrabold">Caption &amp; Hashtag Rules</h2>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1FA32A] shrink-0 mt-0.5" />
                  Always include the Ad Post&apos;s exact <code className="font-mono font-bold">#AP</code> tracking tag.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1FA32A] shrink-0 mt-0.5" />
                  Keep captions short (1–2 lines) with 3–5 relevant niche hashtags.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1FA32A] shrink-0 mt-0.5" />
                  Avoid misleading claims or spammy unrelated hashtags.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1FA32A] shrink-0 mt-0.5" />
                  Keep the post public for the full 30-day earning window.
                </li>
              </ul>
            </div>
          </section>

          {/* Platform Guidelines */}
          <section className="space-y-5">
            <h2 className="text-2xl font-extrabold text-[#071B4D] flex items-center gap-2">
              <FileText className="w-6 h-6 text-[#0A5CD6]" />
              Platform-Specific Guidelines
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PLATFORM_GUIDES.map((pl) => (
                <div key={pl.name} className="rounded-2xl bg-white border border-[#D9E3F5] p-5 space-y-3 shadow-sm">
                  <h3 className="text-sm font-extrabold text-[#071B4D] pb-2 border-b border-slate-100">
                    {pl.name}
                  </h3>
                  <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
                    {pl.tips.map((tip) => (
                      <li key={tip}>• {tip}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Weekly Challenge Empty State */}
          <section className="rounded-2xl bg-amber-50 border border-amber-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Trophy className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-amber-950">
                <p className="font-extrabold">Weekly Creator Challenges</p>
                <p className="text-amber-900/80 mt-0.5">
                  No active weekly challenge is published right now. Administrators publish new training briefs and challenges directly from the Admin Command Center.
                </p>
              </div>
            </div>
            <Link
              href="/levels"
              className="px-4 py-2.5 rounded-xl bg-[#071B4D] text-white text-xs font-bold whitespace-nowrap inline-flex items-center gap-1.5"
            >
              View Creator Levels <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
            </Link>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
