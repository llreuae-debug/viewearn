"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PortalShell } from "@/components/PortalShell";
import { formatPkr } from "@/lib/calculations";
import { Download, ArrowDownToLine, Wallet, Clock, CheckCircle2, TrendingUp } from "lucide-react";

interface WalletResponse {
  wallet: {
    totalEarningsPkr: number;
    pendingEarningsPkr: number;
    approvedEarningsPkr: number;
    withdrawableBalancePkr: number;
    totalWithdrawalsPkr: number;
  };
  transactions: {
    id: string;
    referenceId: string;
    type: string;
    amountPkr: number;
    balanceAfterPkr: number;
    status: string;
    description: string;
    createdAt: string;
  }[];
}

export default function WalletPage() {
  const [data, setData] = useState<WalletResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/wallet")
      .then((r) => r.json())
      .then((d) => {
        if (d.wallet) setData(d);
      })
      .finally(() => setLoading(false));
  }, []);

  function exportCsv() {
    if (!data) return;
    const headers = ["Reference ID", "Type", "Description", "Amount (PKR)", "Balance After (PKR)", "Status", "Date"];
    const rows = data.transactions.map((t) => [
      t.referenceId,
      t.type,
      `"${t.description.replace(/"/g, '""')}"`,
      t.amountPkr,
      t.balanceAfterPkr,
      t.status,
      new Date(t.createdAt).toISOString(),
    ]);
    const csv = "\uFEFF" + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "viewearn-wallet-history.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <PortalShell
      title="Digital Wallet"
      subtitle="Verified PKR earnings, withdrawable balance, and downloadable payment ledger"
    >
      {loading || !data ? (
        <div className="p-10 text-center text-sm text-slate-500">Loading wallet...</div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { label: "Total Earnings", value: data.wallet.totalEarningsPkr, icon: TrendingUp, accent: "text-slate-900" },
              { label: "Pending Earnings", value: data.wallet.pendingEarningsPkr, icon: Clock, accent: "text-amber-700" },
              { label: "Approved Earnings", value: data.wallet.approvedEarningsPkr, icon: CheckCircle2, accent: "text-blue-700" },
              { label: "Withdrawable Balance", value: data.wallet.withdrawableBalancePkr, icon: Wallet, accent: "text-emerald-700" },
              { label: "Total Withdrawals", value: data.wallet.totalWithdrawalsPkr, icon: ArrowDownToLine, accent: "text-slate-700" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="rounded-2xl bg-white border border-slate-200 p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-slate-500">{item.label}</span>
                    <Icon className="w-4 h-4 text-slate-400" />
                  </div>
                  <p className={`text-xl font-extrabold font-mono tabular-nums ${item.accent}`}>
                    {formatPkr(item.value)}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200">
            <p className="text-xs sm:text-sm text-slate-600">
              Payout Formula: <strong className="font-mono text-slate-900">Verified Views &divide; 1,000,000 &times; Campaign Rate</strong>
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={exportCsv}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download Payment History (CSV)
              </button>
              <Link
                href="/withdrawals"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
              >
                <ArrowDownToLine className="w-3.5 h-3.5" />
                Request Withdrawal
              </Link>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Transaction Ledger</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                    <th className="py-3 px-6 font-semibold">Transaction ID</th>
                    <th className="py-3 px-4 font-semibold">Type</th>
                    <th className="py-3 px-4 font-semibold">Description</th>
                    <th className="py-3 px-4 font-semibold text-right">Amount</th>
                    <th className="py-3 px-4 font-semibold text-right">Balance After</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                    <th className="py-3 px-6 font-semibold text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.transactions.length === 0 ? (
                    <tr><td colSpan={7} className="py-8 text-center text-slate-400">No transactions yet.</td></tr>
                  ) : (
                    data.transactions.map((t) => (
                      <tr key={t.id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 px-6 font-mono text-xs font-semibold text-slate-700">{t.referenceId}</td>
                        <td className="py-3.5 px-4 text-xs font-semibold text-slate-600">{t.type.replace(/_/g, " ")}</td>
                        <td className="py-3.5 px-4 text-slate-700 max-w-md">{t.description}</td>
                        <td
                          className={`py-3.5 px-4 text-right font-mono font-bold tabular-nums ${
                            t.amountPkr >= 0 ? "text-emerald-700" : "text-red-600"
                          }`}
                        >
                          {t.amountPkr >= 0 ? "+" : ""}
                          {formatPkr(t.amountPkr)}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono text-slate-600 tabular-nums">
                          {formatPkr(t.balanceAfterPkr)}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                            {t.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-6 text-right text-xs text-slate-500">
                          {new Date(t.createdAt).toLocaleDateString("en-PK")}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
