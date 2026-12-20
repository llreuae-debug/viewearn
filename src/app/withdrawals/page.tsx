"use client";

import { useEffect, useState } from "react";
import { PortalShell } from "@/components/PortalShell";
import { formatPkr } from "@/lib/calculations";
import { ArrowDownToLine, CheckCircle2 } from "lucide-react";

interface WithdrawalItem {
  id: string;
  transactionRef: string;
  amountPkr: number;
  method: string;
  accountHolderName: string;
  accountNumber: string;
  bankName: string | null;
  status: string;
  adminNote: string | null;
  createdAt: string;
}

export default function WithdrawalsPage() {
  const [balance, setBalance] = useState(0);
  const [minWithdrawal, setMinWithdrawal] = useState(500);
  const [withdrawals, setWithdrawals] = useState<WithdrawalItem[]>([]);
  const [amountPkr, setAmountPkr] = useState("");
  const [method, setMethod] = useState("JAZZCASH");
  const [accountHolderName, setAccountHolderName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [confirmAccountNumber, setConfirmAccountNumber] = useState("");
  const [bankName, setBankName] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadWallet() {
    const res = await fetch("/api/wallet");
    const data = await res.json();
    if (data.wallet) {
      setBalance(data.wallet.withdrawableBalancePkr);
      setMinWithdrawal(data.minWithdrawalPkr ?? 500);
      setWithdrawals(data.withdrawals || []);
      setMethod((m) => m || data.defaultPaymentMethod || "JAZZCASH");
      setAccountHolderName((v) => v || data.paymentAccountTitle || "");
      setAccountNumber((v) => v || data.paymentAccountNumber || "");
      setBankName((v) => v || data.bankName || "");
    }
    setLoading(false);
  }

  useEffect(() => {
    loadWallet();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (accountNumber.trim() !== confirmAccountNumber.trim()) {
      setError("Account / wallet numbers do not match. Please confirm your account number.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/withdrawals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amountPkr: Number(amountPkr),
          method,
          accountHolderName,
          accountNumber,
          bankName,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit withdrawal request.");
      } else {
        setSuccess(data.message);
        setAmountPkr("");
        await loadWallet();
      }
    } catch {
      setError("Network error while requesting withdrawal.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <PortalShell
      title="Withdrawals"
      subtitle="Withdraw verified PKR earnings to JazzCash, Easypaisa, or Pakistani Bank Transfer"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Request Form */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-5">
            <div className="p-4 rounded-xl bg-slate-900 text-white">
              <p className="text-xs text-slate-400">Available Withdrawable Balance</p>
              <p className="text-3xl font-extrabold text-emerald-400 font-mono tabular-nums mt-1">
                {formatPkr(balance)}
              </p>
              <p className="text-[11px] text-slate-400 mt-1">
                Minimum withdrawal: {formatPkr(minWithdrawal)}
              </p>
            </div>

            {error && <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">{error}</div>}
            {success && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Amount (PKR) *</label>
                <input
                  type="number"
                  required
                  min={minWithdrawal}
                  max={Math.max(minWithdrawal, balance)}
                  value={amountPkr}
                  onChange={(e) => setAmountPkr(e.target.value)}
                  placeholder={`Min ${minWithdrawal}`}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Payment Method *</label>
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  <option value="JAZZCASH">JazzCash</option>
                  <option value="EASYPAISA">Easypaisa</option>
                  <option value="BANK_TRANSFER">Bank Transfer</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Account Holder Name *</label>
                <input
                  type="text"
                  required
                  value={accountHolderName}
                  onChange={(e) => setAccountHolderName(e.target.value)}
                  placeholder="Exact title on wallet or bank account"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {method === "BANK_TRANSFER" ? "Account Number / IBAN *" : "Mobile Wallet Number *"}
                </label>
                <input
                  type="text"
                  required
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  placeholder={method === "BANK_TRANSFER" ? "PK36MEZN..." : "03XX-XXXXXXX"}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Confirm {method === "BANK_TRANSFER" ? "Account Number / IBAN *" : "Mobile Wallet Number *"}
                </label>
                <input
                  type="text"
                  required
                  value={confirmAccountNumber}
                  onChange={(e) => setConfirmAccountNumber(e.target.value)}
                  placeholder="Re-enter account or wallet number"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                />
              </div>

              {method === "BANK_TRANSFER" && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Bank Name *</label>
                  <input
                    type="text"
                    required
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    placeholder="e.g. Meezan Bank, HBL, UBL, Alfalah"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={submitting || balance < minWithdrawal}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm disabled:opacity-50 cursor-pointer"
              >
                <ArrowDownToLine className="w-4 h-4" />
                {submitting ? "Submitting Request..." : "Submit Withdrawal Request"}
              </button>
            </form>
          </div>
        </div>

        {/* History Table */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Withdrawal History</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                    <th className="py-3 px-5 font-semibold">Ref ID</th>
                    <th className="py-3 px-4 font-semibold">Method &amp; Account</th>
                    <th className="py-3 px-4 font-semibold text-right">Amount</th>
                    <th className="py-3 px-5 font-semibold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loading ? (
                    <tr><td colSpan={4} className="py-8 text-center text-slate-400">Loading...</td></tr>
                  ) : withdrawals.length === 0 ? (
                    <tr><td colSpan={4} className="py-8 text-center text-slate-400">No withdrawal requests yet.</td></tr>
                  ) : (
                    withdrawals.map((w) => (
                      <tr key={w.id}>
                        <td className="py-3.5 px-5">
                          <span className="font-mono text-xs font-bold text-slate-800 block">{w.transactionRef}</span>
                          <span className="text-[11px] text-slate-400">
                            {new Date(w.createdAt).toLocaleDateString("en-PK")}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="text-xs font-bold text-slate-800 block">
                            {w.method.replace("_", " ")} {w.bankName ? `(${w.bankName})` : ""}
                          </span>
                          <span className="text-xs text-slate-500 font-mono">
                            {w.accountHolderName} &middot; {w.accountNumber}
                          </span>
                          {w.adminNote && (
                            <span className="block text-[11px] text-slate-500 mt-0.5">{w.adminNote}</span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-900">
                          {formatPkr(w.amountPkr)}
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                              w.status === "PAID"
                                ? "bg-emerald-100 text-emerald-800"
                                : w.status === "REJECTED"
                                ? "bg-red-100 text-red-700"
                                : w.status === "PROCESSING"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-amber-100 text-amber-900"
                            }`}
                          >
                            {w.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
