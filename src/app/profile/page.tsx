"use client";

import { useEffect, useState } from "react";
import { PortalShell } from "@/components/PortalShell";
import { CheckCircle2, BadgeCheck } from "lucide-react";

export default function ProfileSettingsPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    promoterId: "",
    referralCode: "",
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
    emailVerified: false,
    socialVerified: false,
  });
  const [otpInput, setOtpInput] = useState("");
  const [demoOtp, setDemoOtp] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.user) {
          const u = d.user;
          const sl = u.socialLinks || {};
          setForm({
            fullName: u.fullName || "",
            email: u.email || "",
            promoterId: u.promoterId || "",
            referralCode: u.referralCode || "",
            mobileNumber: u.mobileNumber || "",
            whatsappNumber: u.whatsappNumber || "",
            city: u.city || "",
            country: u.country || "Pakistan",
            promoterType: u.promoterType || "SOCIAL_MEDIA_PROMOTER",
            preferredPaymentMethod: u.preferredPaymentMethod || "JAZZCASH",
            paymentAccountTitle: u.paymentAccountTitle || "",
            paymentAccountNumber: u.paymentAccountNumber || "",
            bankName: u.bankName || "",
            tiktok: sl.tiktok || "",
            instagram: sl.instagram || "",
            facebook: sl.facebook || "",
            youtube: sl.youtube || "",
            emailVerified: Boolean(u.emailVerified),
            socialVerified: Boolean(u.socialVerified),
          });
        }
      });
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    setError("");
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName,
          mobileNumber: form.mobileNumber,
          whatsappNumber: form.whatsappNumber,
          city: form.city,
          country: form.country,
          promoterType: form.promoterType,
          preferredPaymentMethod: form.preferredPaymentMethod,
          paymentAccountTitle: form.paymentAccountTitle,
          paymentAccountNumber: form.paymentAccountNumber,
          bankName: form.bankName,
          socialLinks: {
            tiktok: form.tiktok,
            instagram: form.instagram,
            facebook: form.facebook,
            youtube: form.youtube,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Could not update profile.");
      else setMsg("Profile changes saved successfully.");
    } finally {
      setSaving(false);
    }
  }

  async function resendOtp() {
    const res = await fetch("/api/auth/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "resend" }),
    });
    const data = await res.json();
    if (data.demoOtpHint) setDemoOtp(data.demoOtpHint);
  }

  async function verifyOtp() {
    setError("");
    const res = await fetch("/api/auth/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ otp: otpInput }),
    });
    const data = await res.json();
    if (!res.ok) setError(data.error || "Invalid OTP.");
    else {
      setForm((f) => ({ ...f, emailVerified: true }));
      setMsg("Email verified!");
    }
  }

  return (
    <PortalShell title="Profile Settings" subtitle="Manage promoter identity, social links, and PKR payout accounts">
      <div className="max-w-4xl space-y-6">
        {/* Identity Badges */}
        <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-5 text-xs">
            <div>
              <span className="text-slate-500 block">Unique Promoter ID</span>
              <span className="font-mono font-extrabold text-sm text-slate-900">{form.promoterId}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Member Referral ID</span>
              <span className="font-mono font-extrabold text-sm text-blue-700">{form.referralCode}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <span
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                form.emailVerified ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
              }`}
            >
              <BadgeCheck className="w-3.5 h-3.5" />
              {form.emailVerified ? "Email Verified" : "Email Unverified"}
            </span>
            <span
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                form.socialVerified ? "bg-blue-100 text-blue-800" : "bg-slate-100 text-slate-600"
              }`}
            >
              <BadgeCheck className="w-3.5 h-3.5" />
              {form.socialVerified ? "Social Verified" : "Social Pending Verification"}
            </span>
          </div>
        </div>

        {!form.emailVerified && (
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 space-y-3">
            <p className="text-xs font-bold text-amber-900">Complete Email OTP Verification</p>
            {demoOtp && (
              <p className="text-xs text-amber-900">
                Demo OTP Code: <strong className="font-mono text-sm">{demoOtp}</strong>
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                maxLength={6}
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value)}
                placeholder="6-digit OTP"
                className="px-3 py-2 rounded-lg border border-amber-300 bg-white text-sm font-mono w-36"
              />
              <button
                type="button"
                onClick={verifyOtp}
                className="px-4 py-2 rounded-lg bg-amber-600 text-white text-xs font-bold hover:bg-amber-700 cursor-pointer"
              >
                Verify Email
              </button>
              <button
                type="button"
                onClick={resendOtp}
                className="px-4 py-2 rounded-lg border border-amber-300 text-amber-900 text-xs font-semibold hover:bg-amber-100 cursor-pointer"
              >
                Send New OTP
              </button>
            </div>
          </div>
        )}

        {msg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            {msg}
          </div>
        )}
        {error && <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">{error}</div>}

        <form onSubmit={handleSave} className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Full Name</label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email Address</label>
              <input
                type="email"
                disabled
                value={form.email}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Mobile Number</label>
              <input
                type="tel"
                value={form.mobileNumber}
                onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">WhatsApp Number</label>
              <input
                type="tel"
                value={form.whatsappNumber}
                onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">City</label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Country</label>
              <input
                type="text"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-4">
            <h2 className="text-sm font-bold text-slate-900">Payout Account Settings (PKR)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Preferred Method</label>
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
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Account Holder Title</label>
                <input
                  type="text"
                  value={form.paymentAccountTitle}
                  onChange={(e) => setForm({ ...form, paymentAccountTitle: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Wallet / Account Number</label>
                <input
                  type="text"
                  value={form.paymentAccountNumber}
                  onChange={(e) => setForm({ ...form, paymentAccountNumber: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Bank Name (if Bank Transfer)</label>
                <input
                  type="text"
                  value={form.bankName}
                  onChange={(e) => setForm({ ...form, bankName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-4">
            <h2 className="text-sm font-bold text-slate-900">Social Media Links</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="url"
                value={form.tiktok}
                onChange={(e) => setForm({ ...form, tiktok: e.target.value })}
                placeholder="TikTok URL"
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

          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm disabled:opacity-50 cursor-pointer"
          >
            {saving ? "Saving Changes..." : "Save Profile Changes"}
          </button>
        </form>
      </div>
    </PortalShell>
  );
}
