"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ViewEarnLogo } from "@/components/ViewEarnLogo";
import { useLanguage } from "@/components/LanguageProvider";
import {
  CheckCircle2,
  ShieldCheck,
  AlertTriangle,
  Copy,
  Upload,
  Check,
  Image as ImageIcon,
  Lock,
} from "lucide-react";

const OFFICIAL_ACCOUNTS: Array<{
  key: string;
  label: string;
  title: string;
  number: string;
  hint: string;
}> = [];

function ActivateMembershipForm() {
  const searchParams = useSearchParams();
  const { locale } = useLanguage();
  const isUr = locale === "ur";

  const initialRole =
    searchParams.get("role")?.toUpperCase() === "ADVERTISER" ? "ADVERTISER" : "PUBLISHER";
  const queryEmail = searchParams.get("email") || "";

  const [role, setRole] = useState<"PUBLISHER" | "ADVERTISER">(initialRole);
  const [registeredEmail, setRegisteredEmail] = useState(queryEmail);
  const [emailLocked, setEmailLocked] = useState(false);

  const [method, setMethod] = useState("JAZZCASH");
  const [payerName, setPayerName] = useState("");
  const [payerAccount, setPayerAccount] = useState("");
  const [txnId, setTxnId] = useState("");
  const [amountPkr, setAmountPkr] = useState("1000");
  const [paymentDate, setPaymentDate] = useState(
    () => new Date().toISOString().slice(0, 10)
  );
  const [proofUrl, setProofUrl] = useState("");
  const [proofPreview, setProofPreview] = useState("");
  const [proofFileName, setProofFileName] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [copiedKey, setCopiedKey] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [result, setResult] = useState<{
    paymentReference: string;
    message?: string;
    gatewayTxnId: string;
    role: string;
    registeredEmail: string;
  } | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d?.user?.email) {
          setRegisteredEmail(d.user.email);
          setEmailLocked(true);
        }
        if (d?.user?.role === "ADVERTISER") {
          setRole("ADVERTISER");
        }
      })
      .catch(() => {});
  }, []);

  function copyAccount(key: string, text: string) {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 1800);
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError("");

    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) {
      setUploadError("Please upload a JPG, PNG, or WebP screenshot.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Screenshot must be 5 MB or smaller.");
      return;
    }

    setProofFileName(file.name);
    const localUrl = URL.createObjectURL(file);
    setProofPreview(localUrl);
    setUploading(true);

    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      if (res.ok) {
        const data = await res.json();
        setProofUrl(data.url || localUrl);
      } else {
        // Unauthenticated or stateless fallback: keep local file name marker
        setProofUrl(`pending-upload://${encodeURIComponent(file.name)}`);
      }
    } catch {
      setProofUrl(`pending-upload://${encodeURIComponent(file.name)}`);
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError("");
    if (!registeredEmail.includes("@")) {
      setSubmitError("Please enter your registered email ID so admin can link this payment.");
      return;
    }
    if (!proofUrl && !proofFileName) {
      setSubmitError("Please attach a screenshot of your Rs. 1,000 payment receipt.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/membership/proof", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role,
          registeredEmail: registeredEmail.trim().toLowerCase(),
          method,
          gatewayTxnId: txnId.trim(),
          amountPkr: Number(amountPkr) || 1000,
          payerName: payerName.trim(),
          payerAccount: payerAccount.trim(),
          paymentDate,
          proofUrl: proofUrl || `pending-upload://${encodeURIComponent(proofFileName)}`,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(data.error || "Could not submit payment proof. Please check all fields.");
        setSubmitting(false);
        return;
      }

      setResult({
        paymentReference: data.paymentReference || data.payment?.paymentReference || "VE-REG-PENDING",
        message: data.message,
        gatewayTxnId: txnId.trim(),
        role,
        registeredEmail: registeredEmail.trim().toLowerCase(),
      });
    } catch {
      setSubmitError("Network error while submitting proof. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const returnHref = role === "ADVERTISER" ? "/advertiser/dashboard" : "/dashboard";

  return (
    <div className="rounded-3xl bg-white border border-[#D9E3F5] shadow-md p-6 sm:p-9 space-y-6">
      <div className="text-center space-y-2">
        <div className="flex justify-center mb-2">
          <ViewEarnLogo variant="full" className="max-w-[200px]" />
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-900 border border-amber-300">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
          {isUr ? "ایک بار کی لائف ٹائم رجسٹریشن · Rs. 1,000 PKR" : "One-Time Lifetime Registration · Rs. 1,000 PKR"}
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#071B4D]">
          {role === "ADVERTISER"
            ? isUr ? "ایڈورٹائزر اکاؤنٹ فعال کریں" : "Activate Your Advertiser Account"
            : isUr ? "پبلشر اکاؤنٹ فعال کریں" : "Activate Your Publisher Account"}
        </h1>
        <p className="text-sm text-[#5B6B8C]">
          {isUr
            ? "اپنا Rs. 1,000 ادائیگی کا اسکرین شاٹ اور ٹرانزیکشن ID اپنے رجسٹرڈ ای میل کے ساتھ منسلک کریں۔"
            : "Send Rs. 1,000 to an official ViewEarn account below and upload your screenshot receipt linked to your registered email ID."}
        </p>
      </div>

      {/* Role Toggle */}
      <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-slate-100 border border-slate-200">
        {(["PUBLISHER", "ADVERTISER"] as const).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRole(r)}
            className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
              role === r
                ? "bg-[#071B4D] text-white shadow-sm"
                : "text-slate-600 hover:text-[#071B4D]"
            }`}
          >
            {r === "PUBLISHER"
              ? isUr ? "پبلشر (Rs. 1,000)" : "Publisher (Rs. 1,000)"
              : isUr ? "ایڈورٹائزر (Rs. 1,000)" : "Advertiser (Rs. 1,000)"}
          </button>
        ))}
      </div>

      {/* Official Accounts (Admin-managed) */}
      <div className="space-y-2.5">
        <p className="text-xs font-extrabold text-[#071B4D] uppercase tracking-wide">
          {isUr ? "آفیشل ادائیگی اکاؤنٹس" : "Official Payment Accounts (Rs. 1,000)"}
        </p>
        {OFFICIAL_ACCOUNTS.length === 0 ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-950 space-y-1">
            <p className="font-bold">Payment receiving details are not configured yet.</p>
            <p className="text-amber-900/80">
              Please{" "}
              <Link href="/support" className="text-[#0A5CD6] font-bold underline">
                contact ViewEarn Support
              </Link>{" "}
              to receive official JazzCash, Easypaisa, or Bank Transfer details before sending funds.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2.5">
            {OFFICIAL_ACCOUNTS.map((acc) => (
              <div
                key={acc.key}
                className={`rounded-xl border p-3.5 flex items-center justify-between gap-3 transition-colors ${
                  method === acc.key
                    ? "bg-blue-50/70 border-[#0A5CD6]"
                    : "bg-slate-50 border-slate-200"
                }`}
              >
                <div className="text-xs space-y-0.5 min-w-0">
                  <p className="font-extrabold text-[#071B4D]">{acc.label}</p>
                  <p className="text-slate-600 font-mono font-semibold truncate">{acc.number}</p>
                  <p className="text-[11px] text-slate-500">{acc.hint}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMethod(acc.key);
                    copyAccount(acc.key, acc.number);
                  }}
                  className="px-3 py-2 rounded-lg bg-white border border-slate-300 hover:border-[#0A5CD6] text-[11px] font-bold text-[#071B4D] inline-flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  {copiedKey === acc.key ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1FA32A]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Honest Disclaimer */}
      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <span>
          <strong>Honest Disclaimer:</strong> The Rs. 1,000 fee is a one-time lifetime registration fee, not an investment or earnings guarantee. Publisher earnings depend strictly on verified views; Advertiser campaign budgets are funded separately.
        </span>
      </div>

      {result ? (
        <div className="p-6 rounded-2xl bg-green-50 border border-green-200 text-center space-y-4">
          <CheckCircle2 className="w-11 h-11 text-[#1FA32A] mx-auto" />
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold text-[#071B4D]">Payment Proof Under Review</h2>
            <p className="text-xs text-slate-600 max-w-md mx-auto">
              {result.message ||
                "Your Rs. 1,000 payment screenshot has been logged for administrator verification."}
            </p>
          </div>
          <div className="rounded-xl bg-white border border-green-200 p-4 text-xs text-left grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-md mx-auto">
            <div>
              <span className="text-slate-500">Payment Reference</span>
              <p className="font-mono font-extrabold text-[#071B4D]">{result.paymentReference}</p>
            </div>
            <div>
              <span className="text-slate-500">Transaction ID</span>
              <p className="font-mono font-bold text-[#071B4D]">{result.gatewayTxnId}</p>
            </div>
            <div>
              <span className="text-slate-500">Account Role</span>
              <p className="font-bold text-[#071B4D]">{result.role}</p>
            </div>
            <div>
              <span className="text-slate-500">Linked Email ID</span>
              <p className="font-bold text-[#0A5CD6] break-all">{result.registeredEmail}</p>
            </div>
          </div>
          <Link
            href={returnHref}
            className="inline-block px-6 py-3 rounded-xl bg-[#0A5CD6] hover:bg-blue-700 text-white text-xs font-extrabold transition-colors"
          >
            {role === "ADVERTISER" ? "Go to Advertiser Dashboard" : "Go to Publisher Dashboard"}
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {submitError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Linked Registered Email ID */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center justify-between">
              <span>Registered Email ID (Payment Linked) *</span>
              {emailLocked && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                  <Lock className="w-3 h-3" /> Verified session
                </span>
              )}
            </label>
            <input
              type="email"
              required
              readOnly={emailLocked}
              value={registeredEmail}
              onChange={(e) => setRegisteredEmail(e.target.value)}
              placeholder="you@example.com"
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm ${
                emailLocked
                  ? "bg-slate-100 border-slate-200 text-slate-700 font-semibold cursor-not-allowed"
                  : "bg-white border-slate-300"
              }`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Payment Method *</label>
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
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Amount Paid (PKR) *</label>
              <input
                type="number"
                required
                min={1000}
                value={amountPkr}
                onChange={(e) => setAmountPkr(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Sender Name *</label>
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
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Sender Account / Mobile *</label>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Transaction ID (TID) *</label>
              <input
                type="text"
                required
                value={txnId}
                onChange={(e) => setTxnId(e.target.value)}
                placeholder="e.g. JC9912345678"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Payment Date *</label>
              <input
                type="date"
                required
                value={paymentDate}
                onChange={(e) => setPaymentDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          {/* Payment Screenshot Upload */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">
              Payment Screenshot Proof (JPG, PNG, WebP — max 5 MB) *
            </label>
            <label className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 hover:border-[#0A5CD6] bg-slate-50 hover:bg-blue-50/40 p-5 cursor-pointer transition-colors text-center">
              {proofPreview ? (
                <div className="space-y-2 w-full">
                  <img
                    src={proofPreview}
                    alt="Payment receipt preview"
                    className="max-h-56 mx-auto rounded-xl border border-slate-200 object-contain shadow-sm"
                  />
                  <p className="text-xs font-semibold text-[#1FA32A] inline-flex items-center gap-1">
                    <ImageIcon className="w-3.5 h-3.5" />
                    {proofFileName} {uploading ? "(Uploading...)" : "— Attached"}
                  </p>
                </div>
              ) : (
                <>
                  <Upload className="w-7 h-7 text-[#0A5CD6]" />
                  <p className="text-xs font-bold text-[#071B4D]">
                    Click to upload payment screenshot
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Receipt must clearly show Rs. 1,000, date, and Transaction ID
                  </p>
                </>
              )}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
            {uploadError && (
              <p className="text-xs text-red-600 font-medium">{uploadError}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting || uploading}
            className="w-full cta-primary py-3.5 text-sm cursor-pointer disabled:opacity-60"
          >
            {submitting
              ? "Submitting Proof..."
              : `Submit Rs. 1,000 ${role === "ADVERTISER" ? "Advertiser" : "Publisher"} Payment Proof`}
          </button>
        </form>
      )}
    </div>
  );
}

export default function ActivateMembershipPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9FF]">
      <Navbar dark />
      <main className="flex-1 max-w-2xl mx-auto px-4 py-10 sm:py-12 w-full">
        <Suspense
          fallback={
            <div className="rounded-3xl bg-white border border-[#D9E3F5] p-12 text-center text-sm text-slate-500">
              Loading activation form...
            </div>
          }
        >
          <ActivateMembershipForm />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
