"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CheckCircle2, ShieldCheck } from "lucide-react";

function RegisterFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRef = searchParams.get("ref") || "";

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobileNumber: "",
    whatsappNumber: "",
    city: "",
    country: "Pakistan",
    password: "",
    promoterType: "SOCIAL_MEDIA_PROMOTER",
    preferredPaymentMethod: "JAZZCASH",
    paymentAccountTitle: "",
    paymentAccountNumber: "",
    bankName: "",
    tiktok: "",
    instagram: "",
    facebook: "",
    youtube: "",
    referralCode: initialRef,
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [otpStep, setOtpStep] = useState<{ email: string; demoOtpHint: string; promoterId: string } | null>(null);
  const [otpInput, setOtpInput] = useState("");
  const [otpMsg, setOtpMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName,
          email: form.email,
          mobileNumber: form.mobileNumber,
          whatsappNumber: form.whatsappNumber,
          city: form.city,
          country: form.country,
          password: form.password,
          promoterType: form.promoterType,
          preferredPaymentMethod: form.preferredPaymentMethod,
          paymentAccountTitle: form.paymentAccountTitle || form.fullName,
          paymentAccountNumber: form.paymentAccountNumber,
          bankName: form.bankName,
          referralCode: form.referralCode,
          socialLinks: {
            tiktok: form.tiktok,
            instagram: form.instagram,
            facebook: form.facebook,
            youtube: form.youtube,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Registration failed.");
      } else {
        setOtpStep({
          email: data.user.email,
          demoOtpHint: data.demoOtpHint,
          promoterId: data.user.promoterId,
        });
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ otp: otpInput }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid OTP code.");
      } else {
        setOtpMsg("Email verified! Redirecting to your Member Dashboard...");
        setTimeout(() => router.push("/dashboard"), 700);
      }
    } catch {
      setError("Could not verify OTP.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-6 sm:p-10">
        {otpStep ? (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </span>
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">Verify Your Email (OTP)</h1>
                <p className="text-sm text-slate-500">
                  Promoter ID assigned: <strong className="text-slate-900">{otpStep.promoterId}</strong>
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-sm text-blue-900">
              <p className="font-semibold">Local/Demo OTP Delivery</p>
              <p className="mt-1">
                Your 6-digit verification code for <strong>{otpStep.email}</strong> is:{" "}
                <span className="font-[family-name:var(--font-mono)] font-bold text-lg px-2 py-0.5 bg-white rounded border border-blue-200">
                  {otpStep.demoOtpHint}
                </span>
              </p>
            </div>

            {error && <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">{error}</div>}
            {otpMsg && <div className="p-3 rounded-lg bg-emerald-50 text-emerald-700 text-sm border border-emerald-200">{otpMsg}</div>}

            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Enter 6-Digit OTP Code
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  placeholder="123456"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 font-[family-name:var(--font-mono)] text-lg tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? "Verifying..." : "Verify & Enter Dashboard"}
                </button>
                <button
                  type="button"
                  onClick={() => router.push("/dashboard")}
                  className="px-5 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 cursor-pointer"
                >
                  Verify Later in Profile
                </button>
              </div>
            </form>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                <ShieldCheck className="w-3.5 h-3.5" />
                Free Registration &middot; Rs. 5,000 / 1M Verified Views
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
                Join ViewEarn as a Promoter
              </h1>
              <p className="text-sm text-slate-600 mt-1.5">
                Register your promoter profile, link your social media channels, and start earning on verified views.
              </p>
            </div>

            {error && (
              <div className="mb-6 p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="e.g. Usman Tariq"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    value={form.mobileNumber}
                    onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })}
                    placeholder="+92 300 1234567"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">WhatsApp Number *</label>
                  <input
                    type="tel"
                    required
                    value={form.whatsappNumber}
                    onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                    placeholder="+92 300 1234567"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">City *</label>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Lahore, Karachi, Islamabad..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Country *</label>
                  <input
                    type="text"
                    required
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Password (min 8 chars) *</label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Create a strong password"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Partner Role *</label>
                  <select
                    value={form.promoterType}
                    onChange={(e) => setForm({ ...form, promoterType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="SOCIAL_MEDIA_PROMOTER">Social Media Promoter</option>
                    <option value="AFFILIATE_MARKETER">Affiliate Marketer</option>
                    <option value="DIGITAL_MARKETING_PARTNER">Digital Marketing Partner</option>
                    <option value="CONTENT_DISTRIBUTION_PARTNER">Content Distribution Partner</option>
                  </select>
                </div>
              </div>

              {/* Payment Method */}
              <div className="pt-4 border-t border-slate-200 space-y-4">
                <h2 className="text-sm font-bold text-slate-900">Preferred PKR Payout Method</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Payment Method *</label>
                    <select
                      value={form.preferredPaymentMethod}
                      onChange={(e) => setForm({ ...form, preferredPaymentMethod: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="JAZZCASH">JazzCash</option>
                      <option value="EASYPAISA">Easypaisa</option>
                      <option value="BANK_TRANSFER">Bank Transfer</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Account / Wallet Number</label>
                    <input
                      type="text"
                      value={form.paymentAccountNumber}
                      onChange={(e) => setForm({ ...form, paymentAccountNumber: e.target.value })}
                      placeholder="03XX-XXXXXXX or IBAN"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Referral Code (Optional)</label>
                    <input
                      type="text"
                      value={form.referralCode}
                      onChange={(e) => setForm({ ...form, referralCode: e.target.value.toUpperCase() })}
                      placeholder="e.g. PROMOTER123"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-[family-name:var(--font-mono)] focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="pt-4 border-t border-slate-200 space-y-4">
                <h2 className="text-sm font-bold text-slate-900">Social Media Account Links</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="url"
                    value={form.tiktok}
                    onChange={(e) => setForm({ ...form, tiktok: e.target.value })}
                    placeholder="TikTok Profile URL (https://tiktok.com/@...)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="url"
                    value={form.instagram}
                    onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                    placeholder="Instagram Profile URL"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="url"
                    value={form.facebook}
                    onChange={(e) => setForm({ ...form, facebook: e.target.value })}
                    placeholder="Facebook Page / Profile URL"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="url"
                    value={form.youtube}
                    onChange={(e) => setForm({ ...form, youtube: e.target.value })}
                    placeholder="YouTube Channel URL"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm transition-colors disabled:opacity-50 cursor-pointer"
              >
                {submitting ? "Creating Promoter Account..." : "Create Promoter Account"}
              </button>

              <p className="text-center text-xs text-slate-500">
                By registering, you agree to our{" "}
                <Link href="/terms" className="text-blue-600 hover:underline">Terms &amp; Conditions</Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link>.
                Already registered?{" "}
                <Link href="/login" className="text-blue-600 font-semibold hover:underline">Member Login</Link>
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<div className="p-12 text-center text-sm text-slate-500">Loading registration form...</div>}>
          <RegisterFormInner />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
