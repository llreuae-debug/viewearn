"use client";

import Link from "next/link";
import { useState } from "react";
import { LifeBuoy, X, MessageCircle, HelpCircle, Ticket } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export function FloatingHelpWidget() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <div className="fixed bottom-20 lg:bottom-6 end-4 sm:end-6 z-40">
      {open && (
        <div className="mb-3 w-72 rounded-2xl bg-white border border-slate-200 shadow-2xl p-4 space-y-2.5 text-slate-900">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="text-sm font-extrabold">{t("help.title")}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
              aria-label="Close help menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <a
            href="https://wa.me/923138654411"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-bold transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{t("help.whatsapp")}</span>
          </a>
          <Link
            href="/support"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 text-xs font-bold transition-colors"
          >
            <Ticket className="w-4 h-4 text-blue-600 shrink-0" />
            <span>{t("help.ticket")}</span>
          </Link>
          <Link
            href="/how-it-works"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold transition-colors"
          >
            <HelpCircle className="w-4 h-4 text-slate-600 shrink-0" />
            <span>{t("help.faq")}</span>
          </Link>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#0B1B3A] hover:bg-blue-600 text-white text-xs font-bold shadow-lg shadow-slate-900/25 border border-white/15 transition-colors cursor-pointer min-h-[44px]"
        aria-label={t("help.button")}
      >
        <LifeBuoy className="w-4 h-4 text-emerald-400" />
        <span className="hidden sm:inline">{t("help.button")}</span>
      </button>
    </div>
  );
}
