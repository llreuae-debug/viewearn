"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ViewEarnLogo } from "@/components/ViewEarnLogo";
import { useLanguage } from "@/components/LanguageProvider";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Building2,
  Megaphone,
  AlertTriangle,
  Sparkles,
} from "lucide-react";

const STEPS = [
  { id: 1, labelEn: "Understand", labelUr: "معلومات" },
  { id: 2, labelEn: "Business", labelUr: "کاروبار" },
  { id: 3, labelEn: "Contact", labelUr: "رابطہ" },
  { id: 4, labelEn: "Brand", labelUr: "برانڈ" },
  { id: 5, labelEn: "Submit", labelUr: "جمع کروائیں" },
];

const INDUSTRIES = [
  "E-Commerce & Retail",
  "Food & Beverage",
  "Fashion & Beauty",
  "Real Estate & Construction",
  "Tech, Apps & SaaS",
  "Education & Training",
  "Health & Wellness",
  "Automotive",
  "Travel & Hospitality",
  "Other",
];

const BUDGET_RANGES = [
  "Rs. 7,500 – Rs. 25,000 (1M–3M views)",
  "Rs. 25,000 – Rs. 75,000 (3M–10M views)",
  "Rs. 75,000 – Rs. 250,000 (10M–33M views)",
  "Rs. 250,000+ (Enterprise)",
];

export default function AdvertiserRegisterPage() {
  const router = useRouter();
  const { locale } = useLanguage();
  const isUr = locale === "ur";

  const [step, setStep] = useState(1);
  const [acknowledgedRules, setAcknowledgedRules] = useState(false);

  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState(INDUSTRIES[0]);
  const [businessType, setBusinessType] = useState("Private Business / Brand");
  const [website, setWebsite] = useState("");
  const [city, setCity] = useState("Lahore");
  const [country, setCountry] = useState("Pakistan");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [password, setPassword] = useState("");

  const [brandSocial, setBrandSocial] = useState("");
  const [monthlyBudget, setMonthlyBudget] = useState(BUDGET_RANGES[0]);
  const [campaignGoal, setCampaignGoal] = useState("");

  const [authorizedRep, setAuthorizedRep] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreeFee, setAgreeFee] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function canAdvance(): boolean {
    if (step === 1) return acknowledgedRules;
    if (step === 2) return businessName.trim().length >= 2 && city.trim().length >= 2;
    if (step === 3) {
      return (
        fullName.trim().length >= 2 &&
        email.includes("@") &&
        phone.trim().length >= 8 &&
        password.length >= 8
      );
    }
    if (step === 4) return campaignGoal.trim().length >= 10;
    return authorizedRep && agreeTerms && agreeFee;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canAdvance()) return;
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          whatsapp: whatsapp.trim() || phone.trim(),
          city: city.trim(),
          country: country.trim(),
          password,
          role: "ADVERTISER",
          preferredMethod: "BANK_TRANSFER",
          socialLinks: [brandSocial, website].filter(Boolean).join(" | "),
          notes: `Business: ${businessName} | Industry: ${industry} | Type: ${businessType} | Budget: ${monthlyBudget} | Goal: ${campaignGoal}`,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok && res.status !== 201) {
        setError(data.error || "Could not complete registration. Please review your details.");
        setSubmitting(false);
        return;
      }

      const params = new URLSearchParams({
        role: "ADVERTISER",
        email: email.trim().toLowerCase(),
      });
      router.push(`/activate?${params.toString()}`);
    } catch {
      setError("Network error while submitting your application. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9FF]">
      <Navbar dark />

      <main className="flex-1 max-w-3xl mx-auto px-4 py-10 sm:py-14 w-full space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-1">
            <ViewEarnLogo variant="full" className="max-w-[180px]" />
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-900 border border-amber-300">
            <Megaphone className="w-3.5 h-3.5 text-amber-600" />
            {isUr ? "ایڈورٹائزر رجسٹریشن · ایک بار Rs. 1,000" : "Advertiser Registration · One-time Rs. 1,000 Lifetime Fee"}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#071B4D]">
            {isUr ? "اپنے برانڈ کی مہم شروع کریں" : "Register Your Brand or Business"}
          </h1>
          <p className="text-sm text-[#5B6B8C]">
            {isUr
              ? "پبلشرز کے نیٹ ورک کے ذریعے تصدیق شدہ ویوز حاصل کرنے کے لیے 5 آسان مراحل مکمل کریں۔"
              : "Complete 5 short steps to set up your Advertiser account, upload ad videos, and pay strictly for verified views."}
          </p>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-between gap-2 bg-white border border-[#D9E3F5] rounded-2xl p-3 sm:p-4 shadow-sm">
          {STEPS.map((s) => {
            const done = step > s.id;
            const active = step === s.id;
            return (
              <div key={s.id} className="flex-1 flex flex-col items-center gap-1.5 text-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold transition-colors ${
                    done
                      ? "bg-[#1FA32A] text-white"
                      : active
                      ? "bg-[#0A5CD6] text-white ring-4 ring-blue-100"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {done ? <CheckCircle2 className="w-4 h-4" /> : s.id}
                </div>
                <span className={`text-[11px] font-bold hidden sm:block ${active ? "text-[#071B4D]" : "text-slate-500"}`}>
                  {isUr ? s.labelUr : s.labelEn}
                </span>
              </div>
            );
          })}
        </div>

        {/* Card */}
        <form onSubmit={handleSubmit} className="rounded-3xl bg-white border border-[#D9E3F5] shadow-md p-6 sm:p-8 space-y-6">
          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* STEP 1: Understand */}
          {step === 1 && (
            <div className="space-y-5">
              <div className="flex items-center gap-2.5 text-[#071B4D]">
                <Sparkles className="w-5 h-5 text-[#0A5CD6]" />
                <h2 className="text-lg font-extrabold">
                  {isUr ? "ویو ارن ایڈورٹائزنگ کیسے کام کرتی ہے" : "How ViewEarn Advertising Works"}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 space-y-1">
                  <p className="font-extrabold text-[#071B4D]">1. Rs. 1,000 Lifetime</p>
                  <p className="text-slate-600">
                    One-time account activation fee. Unlocks your Advertiser Dashboard and campaign submissions forever.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-1">
                  <p className="font-extrabold text-[#071B4D]">2. Rs. 7,500 / 1M Views</p>
                  <p className="text-slate-600">
                    Standard rate: Rs. 5,000 goes to verified Publishers and Rs. 2,500 covers platform verification &amp; tech.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1">
                  <p className="font-extrabold text-[#071B4D]">3. Auto-Stop Protection</p>
                  <p className="text-slate-600">
                    Campaigns pause automatically when target views or approved budget are reached.
                  </p>
                </div>
              </div>

              <label className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acknowledgedRules}
                  onChange={(e) => setAcknowledgedRules(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0A5CD6]"
                />
                <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {isUr
                    ? "میں سمجھتا ہوں کہ ایڈورٹائزر اکاؤنٹ کی ایک بار کی فیس Rs. 1,000 ہے اور مہم کا بجٹ الگ سے جمع کروایا جاتا ہے۔ صرف تصدیق شدہ ویوز چارج ہوں گے۔"
                    : "I understand that the Advertiser account has a one-time Rs. 1,000 lifetime registration fee, campaign budgets are funded separately, and only verified eligible views are billed."}
                </span>
              </label>
            </div>
          )}

          {/* STEP 2: Business */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-[#071B4D]">
                <Building2 className="w-5 h-5 text-[#0A5CD6]" />
                <h2 className="text-lg font-extrabold">
                  {isUr ? "کاروبار کی تفصیلات" : "Business Information"}
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Business / Brand Name *</label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. PakFresh Foods"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Industry *</label>
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    {INDUSTRIES.map((i) => (
                      <option key={i} value={i}>{i}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Business Type</label>
                  <select
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="Private Business / Brand">Private Business / Brand</option>
                    <option value="Marketing Agency">Marketing Agency</option>
                    <option value="E-Commerce Store">E-Commerce Store</option>
                    <option value="Creator / Personal Brand">Creator / Personal Brand</option>
                    <option value="Startup / Tech Product">Startup / Tech Product</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Website URL (optional)</label>
                  <input
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://yourbrand.pk"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Karachi / Lahore / Islamabad"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Country *</label>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Contact */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-lg font-extrabold text-[#071B4D]">
                {isUr ? "رابطہ کرنے والے کی تفصیلات" : "Authorized Representative Details"}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Business Email (Login ID) *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@brand.pk"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    Your Rs. 1,000 payment proof will be linked to this email ID.
                  </p>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03XX-XXXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">WhatsApp Number</label>
                  <input
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="Same as mobile if blank"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Create Password (min. 8 characters) *</label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>
          )}

          {/* STEP 4: Brand */}
          {step === 4 && (
            <div className="space-y-4">
              <h2 className="text-lg font-extrabold text-[#071B4D]">
                {isUr ? "برانڈ اور مہم کے اہداف" : "Brand Channels & Campaign Goals"}
              </h2>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Primary Social Page (optional)</label>
                <input
                  type="text"
                  value={brandSocial}
                  onChange={(e) => setBrandSocial(e.target.value)}
                  placeholder="Instagram / TikTok / Facebook / YouTube URL"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Estimated Monthly Ad Budget</label>
                <select
                  value={monthlyBudget}
                  onChange={(e) => setMonthlyBudget(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  {BUDGET_RANGES.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">What do you want to promote first? *</label>
                <textarea
                  rows={4}
                  required
                  value={campaignGoal}
                  onChange={(e) => setCampaignGoal(e.target.value)}
                  placeholder="Briefly describe your product, launch video, target audience in Pakistan, and preferred platforms..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>
          )}

          {/* STEP 5: Submit */}
          {step === 5 && (
            <div className="space-y-5">
              <div className="flex items-center gap-2.5 text-[#071B4D]">
                <ShieldCheck className="w-5 h-5 text-[#1FA32A]" />
                <h2 className="text-lg font-extrabold">
                  {isUr ? "تصدیق اور جمع کروائیں" : "Review & Brand Authorization"}
                </h2>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-500">Business</span>
                  <p className="font-bold text-[#071B4D]">{businessName} ({industry})</p>
                </div>
                <div>
                  <span className="text-slate-500">Representative</span>
                  <p className="font-bold text-[#071B4D]">{fullName}</p>
                </div>
                <div>
                  <span className="text-slate-500">Login Email (Payment Linked)</span>
                  <p className="font-bold text-[#0A5CD6]">{email}</p>
                </div>
                <div>
                  <span className="text-slate-500">Location</span>
                  <p className="font-bold text-[#071B4D]">{city}, {country}</p>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={authorizedRep}
                    onChange={(e) => setAuthorizedRep(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300"
                  />
                  <span>I confirm that I am authorized to advertise on behalf of <strong>{businessName || "this brand"}</strong> and own the rights to all uploaded videos.</span>
                </label>
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeFee}
                    onChange={(e) => setAgreeFee(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300"
                  />
                  <span>I understand the one-time <strong>Rs. 1,000 lifetime registration fee</strong> is required before campaign submission and is separate from campaign ad budgets.</span>
                </label>
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300"
                  />
                  <span>
                    I agree to ViewEarn&apos;s{" "}
                    <Link href="/terms" className="text-[#0A5CD6] font-semibold underline">Terms &amp; Conditions</Link>{" "}
                    and{" "}
                    <Link href="/privacy" className="text-[#0A5CD6] font-semibold underline">Privacy Policy</Link>.
                  </span>
                </label>
              </div>
            </div>
          )}

          {/* Navigation Footer */}
          <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-200">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 rtl:-scale-x-100" />
                Back
              </button>
            ) : (
              <Link href="/join" className="text-xs font-semibold text-slate-500 hover:text-[#071B4D]">
                ← Change role
              </Link>
            )}

            {step < 5 ? (
              <button
                type="button"
                disabled={!canAdvance()}
                onClick={() => setStep((s) => s + 1)}
                className="cta-primary px-6 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                Continue
                <ArrowRight className="w-4 h-4 rtl:-scale-x-100" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!canAdvance() || submitting}
                className="cta-primary px-6 py-3 text-xs sm:text-sm inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {submitting ? "Creating Account..." : "Submit & Pay Rs. 1,000 Proof"}
                <ArrowRight className="w-4 h-4 rtl:-scale-x-100" />
              </button>
            )}
          </div>
        </form>

        <p className="text-center text-xs text-slate-500">
          Already registered?{" "}
          <Link href="/login" className="text-[#0A5CD6] font-bold hover:underline">
            Log in here
          </Link>
        </p>
      </main>

      <Footer />
    </div>
  );
}
