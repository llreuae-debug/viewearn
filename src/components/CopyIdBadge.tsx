"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export function CopyIdBadge({
  id,
  prefixLabel,
  dark = false,
}: {
  id: string;
  prefixLabel?: string;
  dark?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  function handleCopy(e: React.MouseEvent) {
    e.stopPropagation();
    navigator.clipboard?.writeText(id).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={`Copy ${id}`}
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg border text-[11px] font-mono font-bold transition-colors cursor-pointer whitespace-nowrap ${
        dark
          ? "bg-white/10 border-white/20 text-amber-200 hover:bg-white/20"
          : "bg-slate-100 border-slate-200 text-[#071B4D] hover:border-[#0A5CD6] hover:bg-blue-50"
      }`}
    >
      {prefixLabel && <span className="font-sans opacity-70">{prefixLabel}</span>}
      <bdi dir="ltr">{id}</bdi>
      {copied ? (
        <Check className="w-3 h-3 text-[#1FA32A] shrink-0" />
      ) : (
        <Copy className="w-3 h-3 opacity-60 shrink-0" />
      )}
    </button>
  );
}
