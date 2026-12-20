"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CheckCircle2, ShieldCheck, ArrowRight, ArrowLeft } from "lucide-react";
import { ViewEarnLogo } from "@/components/ViewEarnLogo";
import { GoogleAuthButton } from "@/components/GoogleAuthButton";

function getPasswordStrength(pw: string): { score: number; label: string; color: string } {
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw)) score += 1;
  if (/[0-9]/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  if (score <= 1) return { score, label: "Weak", color: "bg-red-500" };
  if (score === 2) return { score, label: "Fair", color: "bg-amber-500" };
  if (score === 3) return { score, label: "Good", color: "bg-blue-500" };
  return { score, label: "Strong", color: "bg-emerald-500" };
}

function RegisterFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRef = searchParams.get("ref") || "";

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [consent, setConsent] = useState(true);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    mobileNumber: "",
    whatsappNumber: "",
    city: "",
    country: "Pakistan",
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

  const strength = getPasswordStrength(form.password);

  function goNext() {
    setError("");
    if (step === 1) {
      if (form.fullName.trim().length < 2) return setError("Please enter your full name.");
      if (!form.email.includes("@")) return setError("Please enter a valid email address.");
      if (form.password.length < 8) return setError("Password must be at least 8 characters.");
      setStep(2);
    } else if (step === 2) {
      if (form.mobileNumber.trim().length < 7) return setError("Please enter a valid mobile number.");
      if (form.whatsappNumber.trim().length < 7) return setError("Please enter a valid WhatsApp number.");
      if (form.city.trim().length < 2) return setError("Please enter your city.");
      setStep(3);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!consent) {
      setError("Please accept the Terms & Conditions and Privacy Policy to continue.");
      return;
    }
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
    <div className="max-w-2xl mx-auto px-4 py-12">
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
              <p className="font-semibold">Demo/Local OTP Code</p>
              <p className="mt-1">
                Your 6-digit verification code for <strong>{otpStep.email}</strong> is:{" "}
                <span className="font-mono font-bold text-lg px-2 py-0.5 bg-white rounded border border-blue-200">
                  {otpStep.demoOtpHint}
                </span>
              </p>
            </div>

            {error && <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">{error}</div>}
            {otpMsg && <div className="p-3 rounded-lg bg-emerald-50 text-emerald-700 text-sm border border-emerald-200">{otpMsg}</div>}

            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Enter 6-Digit OTP Code</label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  placeholder="123456"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 font-mono text-lg tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-500"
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
            <div className="mb-6 space-y-3">
              <div className="flex justify-center mb-2">
                <ViewEarnLogo variant="full" className="max-w-[220px]" />
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-900 border border-amber-300">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                One-Time Rs. 1,000 Lifetime Membership · No Monthly Fees
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#071B4D]">
                Join ViewEarn in 3 Short Steps
              </h1>
              <p className="text-xs text-slate-500">
                Earnings depend on verified views and available campaigns. Rewards are not guaranteed.
              </p>
              <GoogleAuthButton label="Continue with Google" />
            </div>

            {/* 3-Step Progress Bar */}
            <div className="mb-7">
              <div className="grid grid-cols-3 gap-2 text-xs font-bold mb-2">
                <span className={step >= 1 ? "text-blue-600" : "text-slate-400"}>1. Account</span>
                <span className={step >= 2 ? "text-blue-600 text-center" : "text-slate-400 text-center"}>
                  2. Contact &amp; Location
                </span>
                <span className={step >= 3 ? "text-blue-600 text-end" : "text-slate-400 text-end"}>
                  3. Social &amp; Payment
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-blue-600 transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </div>

            {error && (
              <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {step === 1 && (
                <div className="space-y-4">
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
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Password (min 8 chars) *</label>
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      placeholder="Use uppercase, numbers & symbols"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {form.password.length > 0 && (
                      <div className="mt-2 space-y-1">
                        <div className="flex gap-1 h-1.5">
                          {[1, 2, 3, 4].map((i) => (
                            <div
                              key={i}
                              className={`flex-1 rounded-full ${i <= strength.score ? strength.color : "bg-slate-200"}`}
                            />
                          ))}
                        </div>
                        <p className="text-[11px] text-slate-500">
                          Password strength: <strong className="text-slate-800">{strength.label}</strong>
                        </p>
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Partner Type *</label>
                    <select
                      value={form.promoterType}
                      onChange={(e) => setForm({ ...form, promoterType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      <option value="SOCIAL_MEDIA_PROMOTER">Social Media Promoter</option>
                      <option value="AFFILIATE_MARKETER">Affiliate Marketer</option>
                      <option value="DIGITAL_MARKETING_PARTNER">Digital Marketing Partner</option>
                      <option value="CONTENT_DISTRIBUTION_PARTNER">Content Distribution Partner</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={goNext}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer"
                  >
                    Continue to Contact &amp; Location
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Mobile Number *</label>
                      <input
                        type="tel"
                        required
                        value={form.mobileNumber}
                        onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })}
                        placeholder="+92 300 1234567"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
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
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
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
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Country *</label>
                      <input
                        type="text"
                        required
                        value={form.country}
                        onChange={(e) => setForm({ ...form, country: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Referral Code (Optional)</label>
                    <input
                      type="text"
                      value={form.referralCode}
                      onChange={(e) => setForm({ ...form, referralCode: e.target.value.toUpperCase() })}
                      placeholder="e.g. PROMOTER123"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer"
                    >
                      Continue to Social &amp; Payment
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Preferred Payout Method *</label>
                      <select
                        value={form.preferredPaymentMethod}
                        onChange={(e) => setForm({ ...form, preferredPaymentMethod: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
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
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-bold text-slate-800">Social Media Account Links (at least one recommended)</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="url"
                        value={form.tiktok}
                        onChange={(e) => setForm({ ...form, tiktok: e.target.value })}
                        placeholder="TikTok URL (https://tiktok.com/@...)"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                      />
                      <input
                        type="url"
                        value={form.instagram}
                        onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                        placeholder="Instagram URL"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                      />
                      <input
                        type="url"
                        value={form.facebook}
                        onChange={(e) => setForm({ ...form, facebook: e.target.value })}
                        placeholder="Facebook URL"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                      />
                      <input
                        type="url"
                        value={form.youtube}
                        onChange={(e) => setForm({ ...form, youtube: e.target.value })}
                        placeholder="YouTube URL"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300 accent-blue-600"
                    />
                    <span>
                      I agree to the{" "}
                      <Link href="/terms" className="text-blue-600 underline">Terms &amp; Conditions</Link> and{" "}
                      <Link href="/privacy" className="text-blue-600 underline">Privacy Policy</Link>, and understand that rewards are paid strictly on eligible verified views.
                    </span>
                  </label>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm disabled:opacity-50 cursor-pointer"
                    >
                      {submitting ? "Creating Promoter Account..." : "Complete Registration"}
                    </button>
                  </div>
                </div>
              )}

              <p className="text-center text-xs text-slate-500">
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
        <Suspense fallback={<div className="p-12 text-center text-sm text-slate-500">Loading registration...</div>}>
          <RegisterFormInner />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
