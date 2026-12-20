"use client";

import Link from "next/link";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ViewEarnLogo } from "@/components/ViewEarnLogo";
import { CheckCircle2, ShieldCheck, AlertTriangle } from "lucide-react";

export default function ActivateMembershipPage() {
  const [method, setMethod] = useState("JAZZCASH");
  const [payerName, setPayerName] = useState("");
  const [payerAccount, setPayerAccount] = useState("");
  const [txnId, setTxnId] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9FF]">
      <Navbar />
      <main className="flex-1 max-w-2xl mx-auto px-4 py-12 w-full space-y-6">
        <div className="rounded-2xl bg-white border border-[#D9E3F5] shadow-sm p-6 sm:p-9 space-y-6">
          <div className="text-center space-y-2">
            <div className="flex justify-center mb-2">
              <ViewEarnLogo variant="full" className="max-w-[220px]" />
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-900 border border-amber-300">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
              One-Time Lifetime Membership · Rs. 1,000 PKR
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#071B4D]">
              Activate Your ViewEarn Account
            </h1>
            <p className="text-sm text-[#5B6B8C]">
              One-time payment. No monthly renewal fees. Unlocks Promotion Center, post submissions, verified-view earnings, wallet withdrawals, and referrals.
            </p>
          </div>

          <div className="rounded-xl bg-[#071B4D] text-white p-5 space-y-2 text-xs">
            <p className="font-bold text-amber-300">What do I get with Rs. 1,000 Lifetime Membership?</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-slate-200">
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#2EC13A]" /> Full Promotion Center access</li>
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#2EC13A]" /> Campaign post submissions</li>
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#2EC13A]" /> Verified-view PKR earnings</li>
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#2EC13A]" /> JazzCash / Easypaisa / Bank payouts</li>
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#2EC13A]" /> Single-level referral link</li>
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#2EC13A]" /> English &amp; Urdu support</li>
            </ul>
          </div>

          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>Honest Disclaimer:</strong> The Rs. 1,000 fee is a one-time platform membership fee, not an investment or earnings guarantee. Earnings depend strictly on verified views and available campaigns.
            </span>
          </div>

          {submitted ? (
            <div className="p-5 rounded-xl bg-green-50 border border-green-200 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#1FA32A] mx-auto" />
              <h2 className="text-lg font-extrabold text-[#071B4D]">Payment Under Review</h2>
              <p className="text-xs text-slate-600">
                Transaction ID <strong className="font-mono">{txnId}</strong> ({method}) has been logged for verification. Once approved by an administrator, your lifetime membership activates automatically.
              </p>
              <Link href="/dashboard" className="inline-block px-5 py-2.5 rounded-xl bg-[#0A5CD6] text-white text-xs font-bold">
                Return to Member Dashboard
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Payment Method *</label>
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  <option value="JAZZCASH">JazzCash</option>
                  <option value="EASYPAISA">Easypaisa</option>
                  <option value="BANK_TRANSFER">Bank Transfer (PKR)</option>
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Sender Name *</label>
                  <input
                    type="text"
                    required
                    value={payerName}
                    onChange={(e) => setPayerName(e.target.value)}
                    placeholder="Account holder name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Sender Account / Mobile *</label>
                  <input
                    type="text"
                    required
                    value={payerAccount}
                    onChange={(e) => setPayerAccount(e.target.value)}
                    placeholder="03XX-XXXXXXX or IBAN"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Transaction ID (from your JazzCash / Easypaisa / bank receipt) *
                </label>
                <input
                  type="text"
                  required
                  value={txnId}
                  onChange={(e) => setTxnId(e.target.value)}
                  placeholder="e.g. JC9912345678"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                />
              </div>
              <button
                type="submit"
                className="w-full cta-primary py-3.5 text-sm cursor-pointer"
              >
                Submit Rs. 1,000 Payment Proof for Verification
              </button>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
