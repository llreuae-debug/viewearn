"use client";

import { useState } from "react";
import { Info, X, ShieldCheck } from "lucide-react";

export interface CalcBreakdownProps {
  title: string;
  role: "PUBLISHER" | "ADVERTISER";
  displayId: string;
  verifiedViews: number;
  excludedViews?: number;
  excludedReason?: string;
  ratePerMillion: number;
  resultPkr: number;
  statusLabel: string;
  note?: string;
}

export function CalcInfoButton(props: CalcBreakdownProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0A5CD6] hover:underline cursor-pointer"
        aria-label="How is this calculated?"
      >
        <Info className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">How?</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white border border-[#D9E3F5] shadow-2xl p-6 space-y-4 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1FA32A]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Transparent Formula
                </span>
                <h3 className="text-base font-extrabold text-[#071B4D] mt-0.5">{props.title}</h3>
                <p className="text-xs font-mono text-slate-500">
                  <bdi dir="ltr">{props.displayId}</bdi> · {props.statusLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">
                  {props.role === "PUBLISHER" ? "Verified eligible views" : "Target / verified views"}
                </span>
                <span className="font-mono font-bold text-[#071B4D]">
                  {props.verifiedViews.toLocaleString("en-PK")}
                </span>
              </div>
              {Boolean(props.excludedViews && props.excludedViews > 0) && (
                <div className="flex items-start justify-between gap-2 text-red-700 bg-red-50 border border-red-100 rounded-lg px-2.5 py-1.5">
                  <span>Not counted ({props.excludedReason || "ineligible traffic"})</span>
                  <span className="font-mono font-bold shrink-0">
                    -{props.excludedViews?.toLocaleString("en-PK")}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Rate per 1,000,000 views</span>
                <span className="font-mono font-bold text-[#071B4D]">
                  Rs. {props.ratePerMillion.toLocaleString("en-PK")}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-200 text-[11px] font-mono text-slate-600">
                ({props.verifiedViews.toLocaleString("en-PK")} ÷ 1,000,000) × Rs.{" "}
                {props.ratePerMillion.toLocaleString("en-PK")}
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-sm font-extrabold text-[#071B4D]">
                <span>{props.role === "PUBLISHER" ? "Resulting Reward" : "Resulting Amount"}</span>
                <span className="text-[#1FA32A] font-mono">
                  Rs. {props.resultPkr.toLocaleString("en-PK")}
                </span>
              </div>
            </div>

            {props.note && <p className="text-xs text-slate-600 leading-relaxed">{props.note}</p>}

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-full py-2.5 rounded-xl bg-[#071B4D] text-white text-xs font-bold hover:bg-[#0B2A6F] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
