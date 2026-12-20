"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ViewEarnLogo } from "@/components/ViewEarnLogo";
import { GoogleAuthButton } from "@/components/GoogleAuthButton";
import { useLanguage } from "@/components/LanguageProvider";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Send,
  X,
  Link2,
  CheckCircle2,
  ShieldCheck,
  ExternalLink,
  Eye,
  EyeOff,
} from "lucide-react";

interface CampaignOption {
  id: string;
  title: string;
  brandName: string;
  thumbnailUrl: string;
  promoterRewardPerMillion: number;
  allowedPlatforms: string[];
  isDemo?: boolean;
}

const DEMO_CAMPAIGNS: CampaignOption[] = [
  {
    id: "demo-1",
    title: "PayFast Pakistan — Zero-Fee Digital Wallet Launch",
    brandName: "PayFast Pakistan",
    thumbnailUrl: "/assets/demo/payfast-thumb.svg",
    promoterRewardPerMillion: 5000,
    allowedPlatforms: ["TIKTOK", "INSTAGRAM_REELS", "YOUTUBE_SHORTS", "FACEBOOK"],
    isDemo: true,
  },
  {
    id: "demo-2",
    title: "Khaadi Winter Pret — 48-Hour Flash Collection",
    brandName: "Khaadi Apparel",
    thumbnailUrl: "/assets/demo/khaadi-thumb.svg",
    promoterRewardPerMillion: 5000,
    allowedPlatforms: ["INSTAGRAM_REELS", "TIKTOK", "FACEBOOK"],
    isDemo: true,
  },
  {
    id: "demo-3",
    title: "Foodpanda Pro — Free Delivery Across Pakistan",
    brandName: "Foodpanda Pakistan",
    thumbnailUrl: "/assets/demo/foodpanda-thumb.svg",
    promoterRewardPerMillion: 5500,
    allowedPlatforms: ["TIKTOK", "INSTAGRAM_REELS", "YOUTUBE_SHORTS"],
    isDemo: true,
  },
  {
    id: "demo-4",
    title: "Daraz Tech Clearance — Mega Electronics Sale",
    brandName: "Daraz Pakistan",
    thumbnailUrl: "/assets/demo/daraz-thumb.svg",
    promoterRewardPerMillion: 5000,
    allowedPlatforms: ["YOUTUBE", "FACEBOOK", "YOUTUBE_SHORTS"],
    isDemo: true,
  },
];

const PK_CITIES = [
  "Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad",
  "Multan", "Peshawar", "Quetta", "Sialkot", "Gujranwala", "Hyderabad", "Bahawalpur",
];

function getPasswordStrength(pw: string) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 1) return { score, label: "Weak", color: "bg-red-500" };
  if (score === 2) return { score, label: "Fair", color: "bg-amber-500" };
  if (score === 3) return { score, label: "Good", color: "bg-blue-500" };
  return { score, label: "Strong", color: "bg-[#1FA32A]" };
}

function extractHandle(url: string, platform: string): string | null {
  try {
    const clean = url.trim().startsWith("http") ? url.trim() : `https://${url.trim()}`;
    const u = new URL(clean);
    const host = u.hostname.replace(/^(www\.|m\.)/, "").toLowerCase();
    const path = u.pathname.replace(/\/+$/, "");
    if (platform === "instagram" && host.includes("instagram.com")) {
      if (/^\/(p|reel|reels|stories|tv)\//i.test(path)) return null;
      const h = path.split("/").filter(Boolean)[0];
      return h ? `@${h}` : null;
    }
    if (platform === "youtube" && (host.includes("youtube.com") || host.includes("youtu.be"))) {
      if (/^\/(watch|shorts)\//i.test(path) || u.searchParams.has("v")) return null;
      const h = path.split("/").filter(Boolean)[0];
      return h ? (h.startsWith("@") ? h : `@${h}`) : null;
    }
    if (platform === "facebook" && (host.includes("facebook.com") || host.includes("fb.com"))) {
      if (/^\/(watch|reel|videos|share)\//i.test(path)) return null;
      if (u.searchParams.has("id")) return `ID:${u.searchParams.get("id")}`;
      const h = path.split("/").filter(Boolean)[0];
      return h ? `@${h}` : null;
    }
    if (platform === "tiktok" && host.includes("tiktok.com")) {
      if (path.includes("/video/")) return null;
      const h = path.split("/").filter(Boolean)[0];
      return h ? (h.startsWith("@") ? h : `@${h}`) : null;
    }
    return null;
  } catch {
    return null;
  }
}

const DRAFT_KEY = "viewearn_application_draft_v1";

function ApplicationWizardInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { locale } = useLanguage();
  const isUr = locale === "ur";
  const initialRef = searchParams.get("ref") || "";

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [maxReached, setMaxReached] = useState<1 | 2 | 3 | 4>(1);
  const [campaigns, setCampaigns] = useState<CampaignOption[]>(DEMO_CAMPAIGNS);

  // Step 1: Watched
  const [videoProgress, setVideoProgress] = useState(0);
  const [readRulesMode, setReadRulesMode] = useState(false);
  const [rulesConfirmed, setRulesConfirmed] = useState(false);

  // Step 2: Campaigns
  const [selectedCampaigns, setSelectedCampaigns] = useState<string[]>(["demo-1"]);
  const [campaignSearch, setCampaignSearch] = useState("");

  // Step 3: Details
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsappSame, setWhatsappSame] = useState(true);
  const [whatsapp, setWhatsapp] = useState("");
  const [gender, setGender] = useState<"female" | "male" | "unspecified">("male");
  const [country, setCountry] = useState("Pakistan");
  const [city, setCity] = useState("Lahore");
  const [referralCode, setReferralCode] = useState(initialRef);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptDisclaimer, setAcceptDisclaimer] = useState(false);
  const [optUpdates, setOptUpdates] = useState(true);

  // Step 4: Accounts
  const [instagram, setInstagram] = useState("");
  const [youtube, setYoutube] = useState("");
  const [facebook, setFacebook] = useState("");
  const [tiktok, setTiktok] = useState("");

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<{ promoterId: string; email: string; otpHint?: string } | null>(null);

  // Load live campaigns if DB is connected
  useEffect(() => {
    fetch("/api/campaigns")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.campaigns) && d.campaigns.length > 0) {
          setCampaigns(d.campaigns);
          setSelectedCampaigns((prev) => (prev.length > 0 ? prev : [d.campaigns[0].id]));
        }
      })
      .catch(() => {});
  }, []);

  // Load saved draft
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const d = JSON.parse(raw);
        if (d.firstName) setFirstName(d.firstName);
        if (d.lastName) setLastName(d.lastName);
        if (d.email) setEmail(d.email);
        if (d.phone) setPhone(d.phone);
        if (d.city) setCity(d.city);
        if (d.instagram) setInstagram(d.instagram);
        if (d.youtube) setYoutube(d.youtube);
        if (d.facebook) setFacebook(d.facebook);
        if (d.tiktok) setTiktok(d.tiktok);
        if (!initialRef && d.referralCode) setReferralCode(d.referralCode);
      }
    } catch {
      // ignore
    }
  }, [initialRef]);

  // Autosave draft
  useEffect(() => {
    try {
      localStorage.setItem(
        DRAFT_KEY,
        JSON.stringify({ firstName, lastName, email, phone, city, referralCode, instagram, youtube, facebook, tiktok })
      );
    } catch {
      // ignore
    }
  }, [firstName, lastName, email, phone, city, referralCode, instagram, youtube, facebook, tiktok]);

  const steps = [
    { id: 1 as const, label: isUr ? "ویڈیو دیکھی" : "Watched" },
    { id: 2 as const, label: isUr ? "مہمات" : "Campaigns" },
    { id: 3 as const, label: isUr ? "تفصیلات" : "Details" },
    { id: 4 as const, label: isUr ? "اکاؤنٹس" : "Accounts" },
  ];

  const filteredCampaigns = campaigns.filter(
    (c) =>
      c.title.toLowerCase().includes(campaignSearch.toLowerCase()) ||
      c.brandName.toLowerCase().includes(campaignSearch.toLowerCase())
  );

  function toggleCampaign(id: string) {
    setSelectedCampaigns((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function handleNext() {
    setError("");
    if (step === 1) {
      if (!rulesConfirmed || (videoProgress < 80 && !readRulesMode)) {
        setError(
          isUr
            ? "آگے بڑھنے کے لیے ویڈیو دیکھیں (یا اصول پڑھیں) اور تصدیقی باکس پر ٹک لگائیں۔"
            : "Please watch the intro video (or click 'Read the rules instead') and tick the confirmation checkbox."
        );
        return;
      }
      setStep(2);
      setMaxReached((m) => (m < 2 ? 2 : m));
    } else if (step === 2) {
      if (selectedCampaigns.length < 1) {
        setError(isUr ? "کم از کم ایک مہم منتخب کریں۔" : "Please select at least 1 campaign to continue.");
        return;
      }
      setStep(3);
      setMaxReached((m) => (m < 3 ? 3 : m));
    } else if (step === 3) {
      if (firstName.trim().length < 2) return setError(isUr ? "پہلا نام ضروری ہے۔" : "Legal first name is required.");
      if (lastName.trim().length < 2) return setError(isUr ? "آخری نام ضروری ہے۔" : "Legal last name is required.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return setError(isUr ? "ای میل درست نہیں ہے۔ مثال: name@gmail.com" : "Invalid email. Example: name@gmail.com");
      }
      if (phone.replace(/\D/g, "").length < 10) {
        return setError(isUr ? "موبائل نمبر درست درج کریں۔ مثال: 0300 1234567" : "Enter a valid mobile number, e.g. 0300 1234567.");
      }
      if (city.trim().length < 2) return setError(isUr ? "اپنا شہر درج کریں۔" : "Please enter your city.");
      if (password.length < 8) return setError(isUr ? "پاس ورڈ کم از کم 8 حروف کا رکھیں۔" : "Use at least 8 characters for your password.");
      if (password !== confirmPassword) return setError(isUr ? "دونوں پاس ورڈ ایک جیسے نہیں ہیں۔" : "Passwords do not match.");
      if (!acceptTerms || !acceptDisclaimer) {
        return setError(
          isUr
            ? "آگے بڑھنے کے لیے شرائط و ضوابط اور وضاحت سے اتفاق کریں۔"
            : "Please accept the Terms & Privacy Policy and earnings disclaimer to continue."
        );
      }
      setStep(4);
      setMaxReached(4);
    }
  }

  async function handleSubmit() {
    setError("");
    const igHandle = extractHandle(instagram, "instagram");
    const ytHandle = extractHandle(youtube, "youtube");
    const fbHandle = extractHandle(facebook, "facebook");
    const ttHandle = tiktok.trim() ? extractHandle(tiktok, "tiktok") : "ok";

    if (!igHandle) {
      return setError(
        isUr
          ? "براہ کرم اپنا انسٹاگرام پروفائل لنک درج کریں (پوسٹ کا لنک نہیں)۔"
          : "Paste your Instagram profile link (not a post or reel link)."
      );
    }
    if (!ytHandle) {
      return setError(
        isUr
          ? "براہ کرم اپنا یوٹیوب چینل لنک درج کریں۔"
          : "Paste your YouTube channel link (e.g. https://www.youtube.com/@handle)."
      );
    }
    if (!fbHandle) {
      return setError(
        isUr
          ? "براہ کرم اپنا فیس بک پیج لنک درج کریں۔"
          : "Use a valid Facebook Page link (not a video or reel link)."
      );
    }
    if (!ttHandle) {
      return setError(
        isUr
          ? "ٹک ٹاک پروفائل لنک درست نہیں ہے۔"
          : "TikTok link must be a profile URL (not a video link), or leave it blank."
      );
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: `${firstName.trim()} ${lastName.trim()}`,
          email: email.trim().toLowerCase(),
          mobileNumber: phone.trim(),
          whatsappNumber: (whatsappSame ? phone : whatsapp).trim(),
          city: city.trim(),
          country,
          password,
          promoterType: "SOCIAL_MEDIA_PROMOTER",
          preferredPaymentMethod: "JAZZCASH",
          referralCode: referralCode.trim(),
          gender,
          selectedCampaignIds: selectedCampaigns,
          optUpdates,
          socialLinks: {
            instagram: instagram.trim(),
            youtube: youtube.trim(),
            facebook: facebook.trim(),
            tiktok: tiktok.trim(),
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit your application. Please try again.");
      } else {
        try {
          localStorage.removeItem(DRAFT_KEY);
        } catch {
          // ignore
        }
        setDone({
          promoterId: data.user?.promoterId || "VE-NEW",
          email: email.trim().toLowerCase(),
          otpHint: data.demoOtpHint,
        });
      }
    } catch {
      setError("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const strength = getPasswordStrength(password);

  if (done) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="rounded-3xl bg-white border border-[#D9E3F5] shadow-xl p-8 sm:p-10 text-center space-y-6">
          <div className="flex justify-center">
            <ViewEarnLogo variant="full" className="max-w-[210px]" />
          </div>
          <div className="w-16 h-16 rounded-full bg-[#E7F8E9] text-[#1FA32A] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#071B4D]">
              {isUr ? "آپ کی درخواست جمع ہو گئی!" : "Application Submitted!"}
            </h1>
            <p className="text-sm text-[#5B6B8C]">
              Promoter ID: <strong className="font-mono text-[#071B4D]">{done.promoterId}</strong> &middot;{" "}
              <bdi dir="ltr">{done.email}</bdi>
            </p>
            {done.otpHint && (
              <div className="mt-3 p-3 rounded-xl bg-[#E6F0FF] border border-blue-200 text-xs text-[#071B4D]">
                Email Verification OTP (Demo): <strong className="font-mono text-base">{done.otpHint}</strong>
              </div>
            )}
          </div>
          <div className="rounded-2xl bg-[#071B4D] text-white p-5 text-start space-y-2 text-xs">
            <p className="font-bold text-amber-300">
              {isUr ? "اگلے مراحل:" : "Next Steps to Start Earning:"}
            </p>
            <p>1. {isUr ? "ای میل اور فون او ٹی پی کی تصدیق کریں" : "Verify your email & phone contact"}</p>
            <p>2. {isUr ? "ایک بار Rs. 1,000 لائف ٹائم ممبرشپ فعال کریں" : "Activate your one-time Rs. 1,000 lifetime membership"}</p>
            <p>3. {isUr ? "پہلی ویڈیو ڈاؤن لوڈ کریں اور پوسٹ کریں" : "Download your first campaign video & start promoting"}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/activate" className="cta-primary px-6 py-3 text-sm">
              {isUr ? "ابھی Rs. 1,000 ممبرشپ فعال کریں" : "Activate Membership — Rs. 1,000"}
            </Link>
            <Link
              href="/dashboard"
              className="px-6 py-3 rounded-full border border-[#D9E3F5] text-[#071B4D] text-sm font-bold hover:bg-slate-50"
            >
              {isUr ? "ممبر ڈیش بورڈ کھولیں" : "Open Dashboard"}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-6 py-8 sm:py-12">
      <div className="rounded-3xl bg-white border border-[#D9E3F5] shadow-2xl overflow-hidden flex flex-col">
        {/* Modal-Style Wizard Header */}
        <div className="px-6 sm:px-8 py-5 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ViewEarnLogo variant="symbol" className="w-9 h-9" />
            <div>
              <h1 className="text-xl font-extrabold text-[#071B4D] leading-tight">
                {isUr ? "ویو ارن میں شامل ہوں" : "Join ViewEarn"}
              </h1>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full mt-0.5">
                <ShieldCheck className="w-3 h-3 text-amber-600" />
                {isUr ? "ایک بار Rs. 1,000 لائف ٹائم ممبرشپ" : "One-time Rs. 1,000 lifetime membership"}
              </span>
            </div>
          </div>
          <Link
            href="/"
            aria-label="Close application wizard"
            className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500"
          >
            <X className="w-5 h-5" />
          </Link>
        </div>

        {/* 4-Step Stepper */}
        <ol
          className="px-4 sm:px-10 py-5 border-b border-slate-100 grid grid-cols-4 gap-2 bg-[#F6F9FF]"
          aria-label="Application steps"
        >
          {steps.map((s) => {
            const completed = s.id < step;
            const current = s.id === step;
            const canClick = s.id <= maxReached && s.id !== step;
            return (
              <li key={s.id} className="flex flex-col items-center gap-1.5" aria-current={current ? "step" : undefined}>
                <button
                  type="button"
                  disabled={!canClick}
                  onClick={() => canClick && setStep(s.id)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                    completed
                      ? "bg-[#E7F8E9] text-[#1FA32A] cursor-pointer"
                      : current
                      ? "bg-[#0A5CD6] text-white shadow-md shadow-blue-500/30"
                      : "bg-slate-200 text-slate-500 cursor-not-allowed"
                  }`}
                >
                  {completed ? <Check className="w-5 h-5" /> : s.id}
                </button>
                <span
                  className={`text-xs font-bold truncate max-w-full ${
                    completed ? "text-[#1FA32A]" : current ? "text-[#071B4D]" : "text-slate-400"
                  }`}
                >
                  {s.label}
                </span>
              </li>
            );
          })}
        </ol>

        {/* Step Body */}
        <div className="p-6 sm:p-9 space-y-6">
          {error && (
            <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700 font-medium">
              {error}
            </div>
          )}

          {/* STEP 1: WATCHED */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#071B4D]">
                  {isUr ? "دیکھیں ویو ارن کیسے کام کرتا ہے" : "Watch how ViewEarn works"}
                </h2>
                <GoogleAuthButton label={isUr ? "Google کے ساتھ جاری رکھیں" : "Continue with Google"} />
              </div>

              <div className="rounded-2xl overflow-hidden bg-[#071B4D] border border-[#D9E3F5] shadow-md">
                <video
                  src="/brand/viewearn-hero.mp4"
                  poster="/brand/viewearn-logo.png"
                  controls
                  playsInline
                  onTimeUpdate={(e) => {
                    const el = e.currentTarget;
                    if (el.duration > 0) {
                      setVideoProgress((prev) => Math.max(prev, Math.round((el.currentTime / el.duration) * 100)));
                    }
                  }}
                  onEnded={() => setVideoProgress(100)}
                  className="w-full aspect-video object-cover block"
                />
                <div className="px-4 py-2 bg-[#071B4D] flex items-center justify-between text-xs text-slate-200">
                  <span>{isUr ? "ویڈیو پیشرفت:" : "Video progress:"} {videoProgress}%</span>
                  <button
                    type="button"
                    onClick={() => setReadRulesMode(true)}
                    className="text-amber-300 underline font-semibold cursor-pointer"
                  >
                    {isUr ? "بجائے اس کے اصول پڑھیں" : "Read the rules instead"}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-[#E6F0FF] border border-blue-200 p-5 space-y-2.5 text-sm text-[#071B4D]">
                <p className="font-extrabold">{isUr ? "اہم اصول:" : "Quick rules:"}</p>
                <ul className="space-y-1.5 text-xs sm:text-sm list-disc ps-5 text-slate-800">
                  <li>{isUr ? "صرف تصدیق شدہ اور حقیقی ویوز پر کمائی ہوتی ہے۔" : "Only verified, real views earn money — no fake or bought views."}</li>
                  <li>{isUr ? "صرف اپنے ذاتی سوشل میڈیا اکاؤنٹس استعمال کریں۔" : "Post on accounts you own and follow each platform's rules."}</li>
                  <li>{isUr ? "ہر 10 لاکھ تصدیق شدہ ویوز پر 5,000 روپے۔" : "Standard rate: Rs. 5,000 per 1 million verified views."}</li>
                  <li>{isUr ? "ہر مہینے کی 1 اور 15 تاریخ کو ادائیگی۔" : "Payouts on the 1st and 15th of each month above minimum amount."}</li>
                  <li>{isUr ? "ایک بار Rs. 1,000 لائف ٹائم ممبرشپ فیس۔" : "One-time Rs. 1,000 lifetime membership (no monthly fees)."}</li>
                  <li>{isUr ? "کمائی کی کوئی ضمانت نہیں؛ یہ مہمات اور ویوز پر منحصر ہے۔" : "Earnings depend on available campaigns and verified views — not guaranteed."}</li>
                </ul>
              </div>

              <label className="flex items-start gap-3 p-4 rounded-xl border border-[#D9E3F5] cursor-pointer hover:bg-slate-50">
                <input
                  type="checkbox"
                  checked={rulesConfirmed}
                  onChange={(e) => setRulesConfirmed(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-[#1FA32A]"
                />
                <span className="text-sm font-semibold text-[#071B4D]">
                  {isUr ? "میں نے ویڈیو دیکھ لی ہے اور تمام اصول سمجھ لیے ہیں۔" : "I watched the video and understand the rules."}
                </span>
              </label>
            </div>
          )}

          {/* STEP 2: CAMPAIGNS */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#071B4D]">
                    {isUr ? "وہ مہمات منتخب کریں جنہیں آپ پروموٹ کرنا چاہتے ہیں" : "Choose the campaigns you want to promote"}
                  </h2>
                  <p className="text-xs text-[#5B6B8C] mt-1">
                    {isUr
                      ? "کم از کم 1 مہم منتخب کریں۔ اکاؤنٹ فعال ہونے کے بعد آپ کسی بھی فعال مہم پر کام کر سکتے ہیں۔"
                      : "Select at least 1 campaign. You can promote any active campaign after account activation."}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#E7F8E9] text-[#1FA32A] text-xs font-extrabold">
                  {selectedCampaigns.length} {isUr ? "منتخب" : "selected"}
                </span>
              </div>

              <input
                type="text"
                value={campaignSearch}
                onChange={(e) => setCampaignSearch(e.target.value)}
                placeholder={isUr ? "مہم تلاش کریں..." : "Search campaigns..."}
                className="w-full h-12 px-4 rounded-xl border border-[#D9E3F5] text-sm focus:outline-none focus:ring-2 focus:ring-[#0A5CD6]"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredCampaigns.map((c) => {
                  const picked = selectedCampaigns.includes(c.id);
                  return (
                    <button
                      type="button"
                      key={c.id}
                      onClick={() => toggleCampaign(c.id)}
                      className={`text-start rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                        picked
                          ? "border-[#1FA32A] bg-[#E7F8E9]/40 shadow-md"
                          : "border-[#D9E3F5] bg-white hover:border-[#0A5CD6]"
                      }`}
                    >
                      <div className="relative aspect-video bg-slate-900">
                        <img src={c.thumbnailUrl} alt={c.title} className="w-full h-full object-cover" />
                        {c.isDemo && (
                          <span className="absolute top-2.5 start-2.5 px-2 py-0.5 rounded bg-slate-950/80 text-white text-[10px] font-bold">
                            DEMO
                          </span>
                        )}
                        <span
                          className={`absolute top-2.5 end-2.5 w-7 h-7 rounded-full flex items-center justify-center border ${
                            picked ? "bg-[#1FA32A] border-[#1FA32A] text-white" : "bg-white/90 border-slate-300 text-transparent"
                          }`}
                        >
                          <Check className="w-4 h-4" />
                        </span>
                      </div>
                      <div className="p-4 space-y-1">
                        <p className="text-[11px] font-bold text-[#0A5CD6]">{c.brandName}</p>
                        <p className="text-sm font-bold text-[#071B4D] line-clamp-2">{c.title}</p>
                        <p className="text-xs font-mono font-bold text-[#1FA32A]">
                          <bdi dir="ltr">Rs. {c.promoterRewardPerMillion.toLocaleString("en-PK")} / 1M</bdi>
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: DETAILS */}
          {step === 3 && (
            <div className="space-y-5">
              <p className="text-sm text-[#5B6B8C]">
                {isUr ? (
                  <>یہ معلومات رابطے اور ادائیگی کے لیے استعمال ہوتی ہیں۔ براہ کرم <strong>درست</strong> معلومات درج کریں۔</>
                ) : (
                  <>We use these for communication, contracts and payments. Make sure you enter <strong>correct</strong> information.</>
                )}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-[#071B4D] mb-1.5">
                    {isUr ? "قانونی پہلا نام" : "Legal first name"} <span className="text-[#E5484D]">*</span>
                  </label>
                  <input
                    type="text"
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder={isUr ? "پہلا نام" : "First name"}
                    className="w-full h-12 px-4 rounded-xl border border-[#D9E3F5] text-sm focus:outline-none focus:ring-2 focus:ring-[#0A5CD6]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#071B4D] mb-1.5">
                    {isUr ? "قانونی آخری نام" : "Legal last name"} <span className="text-[#E5484D]">*</span>
                  </label>
                  <input
                    type="text"
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder={isUr ? "آخری نام" : "Last name"}
                    className="w-full h-12 px-4 rounded-xl border border-[#D9E3F5] text-sm focus:outline-none focus:ring-2 focus:ring-[#0A5CD6]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#071B4D] mb-1.5">
                    {isUr ? "ای میل" : "Email"} <span className="text-[#E5484D]">*</span>
                  </label>
                  <input
                    type="email"
                    dir="ltr"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-12 px-4 rounded-xl border border-[#D9E3F5] text-sm focus:outline-none focus:ring-2 focus:ring-[#0A5CD6]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#071B4D] mb-1.5">
                    {isUr ? "فون نمبر" : "Phone number"} <span className="text-[#E5484D]">*</span>
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 300 1234567"
                    className="w-full h-12 px-4 rounded-xl border border-[#D9E3F5] text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#0A5CD6]"
                  />
                  <label className="inline-flex items-center gap-2 mt-1.5 text-xs text-slate-600 cursor-pointer">
                    <input type="checkbox" checked={whatsappSame} onChange={(e) => setWhatsappSame(e.target.checked)} className="accent-[#0A5CD6]" />
                    <span>{isUr ? "واٹس ایپ نمبر یہی ہے" : "WhatsApp same as phone number"}</span>
                  </label>
                </div>

                {!whatsappSame && (
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-[#071B4D] mb-1.5">{isUr ? "واٹس ایپ نمبر" : "WhatsApp number"}</label>
                    <input
                      type="tel"
                      dir="ltr"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="+92 300 1234567"
                      className="w-full h-12 px-4 rounded-xl border border-[#D9E3F5] text-sm font-mono"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-semibold text-[#071B4D] mb-1.5">{isUr ? "جنس (اختیاری)" : "Gender (optional)"}</label>
                  <div className="grid grid-cols-3 bg-slate-100 p-1 rounded-xl gap-1" role="radiogroup">
                    {[
                      { id: "female", label: isUr ? "خاتون" : "Female" },
                      { id: "male", label: isUr ? "مرد" : "Male" },
                      { id: "unspecified", label: isUr ? "کوئی نہیں" : "Prefer not" },
                    ].map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        role="radio"
                        aria-checked={gender === g.id}
                        onClick={() => setGender(g.id as "female" | "male" | "unspecified")}
                        className={`h-10 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          gender === g.id ? "bg-white text-[#071B4D] shadow-sm" : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#071B4D] mb-1.5">
                    {isUr ? "ملک" : "Country"} <span className="text-[#E5484D]">*</span>
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full h-12 px-4 rounded-xl border border-[#D9E3F5] text-sm bg-white"
                  >
                    <option value="Pakistan">Pakistan (PK)</option>
                    <option value="United Arab Emirates">United Arab Emirates (AE)</option>
                    <option value="Saudi Arabia">Saudi Arabia (SA)</option>
                    <option value="United Kingdom">United Kingdom (GB)</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#071B4D] mb-1.5">
                    {isUr ? "شہر" : "City"} <span className="text-[#E5484D]">*</span>
                  </label>
                  <input
                    list="pk-cities"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Lahore, Karachi..."
                    className="w-full h-12 px-4 rounded-xl border border-[#D9E3F5] text-sm"
                  />
                  <datalist id="pk-cities">
                    {PK_CITIES.map((c) => <option key={c} value={c} />)}
                  </datalist>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#071B4D] mb-1.5">{isUr ? "ریفرل کوڈ (اختیاری)" : "Referral code"}</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={referralCode}
                    onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
                    placeholder={isUr ? "ریفرل کوڈ درج کریں (اختیاری)" : "Enter a referral code (optional)"}
                    className="w-full h-12 px-4 rounded-xl border border-[#D9E3F5] text-sm font-mono"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#071B4D] mb-1.5">
                    {isUr ? "پاس ورڈ" : "Password"} <span className="text-[#E5484D]">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPw ? "text" : "password"}
                      dir="ltr"
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min 8 characters"
                      className="w-full h-12 px-4 pe-11 rounded-xl border border-[#D9E3F5] text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw((v) => !v)}
                      className="absolute inset-y-0 end-3 flex items-center text-slate-400 cursor-pointer"
                    >
                      {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {password.length > 0 && (
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="flex-1 flex gap-1 h-1.5">
                        {[1, 2, 3, 4].map((i) => (
                          <div key={i} className={`flex-1 rounded-full ${i <= strength.score ? strength.color : "bg-slate-200"}`} />
                        ))}
                      </div>
                      <span className="text-[11px] font-bold text-slate-600">{strength.label}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#071B4D] mb-1.5">
                    {isUr ? "پاس ورڈ کی تصدیق کریں" : "Confirm password"} <span className="text-[#E5484D]">*</span>
                  </label>
                  <input
                    type={showPw ? "text" : "password"}
                    dir="ltr"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full h-12 px-4 rounded-xl border border-[#D9E3F5] text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-slate-100 text-xs text-slate-700">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} className="mt-0.5 accent-[#0A5CD6]" />
                  <span>
                    I agree to the <Link href="/terms" target="_blank" className="text-[#0A5CD6] underline">Terms &amp; Conditions</Link> and{" "}
                    <Link href="/privacy" target="_blank" className="text-[#0A5CD6] underline">Privacy Policy</Link>. *
                  </span>
                </label>
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input type="checkbox" checked={acceptDisclaimer} onChange={(e) => setAcceptDisclaimer(e.target.checked)} className="mt-0.5 accent-[#0A5CD6]" />
                  <span>
                    {isUr
                      ? "میں سمجھتا ہوں کہ کمائی تصدیق شدہ ویوز پر منحصر ہے اور اس کی ضمانت نہیں۔ *"
                      : "I understand that earnings depend on verified views and are not guaranteed. *"}
                  </span>
                </label>
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input type="checkbox" checked={optUpdates} onChange={(e) => setOptUpdates(e.target.checked)} className="mt-0.5 accent-[#0A5CD6]" />
                  <span>{isUr ? "نئی مہمات کی اپڈیٹس بھیجیں (اختیاری)" : "Send me updates about new campaigns (optional)."}</span>
                </label>
              </div>
            </div>
          )}

          {/* STEP 4: ACCOUNTS */}
          {step === 4 && (
            <div className="space-y-5">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#071B4D]">
                {isUr ? "وہ اکاؤنٹس شامل کریں جن پر آپ پوسٹ کریں گے" : "Add the accounts you will post on"}
              </h2>

              <div className="rounded-2xl bg-[#E6F0FF] border border-blue-200 p-5 space-y-2 text-sm text-[#071B4D]">
                <p className="text-xs sm:text-sm leading-relaxed">
                  {isUr
                    ? "صرف اپنے ذاتی اور فعال اکاؤنٹس سے پوسٹ کریں۔ جعلی اکاؤنٹس یا بوٹ ویوز سے پوسٹ مسترد کر دی جاتی ہے۔"
                    : "Post only from accounts you own and control. Follow each platform's rules, and never use bots, bought views, or fake accounts — these lead to rejected posts and removal."}
                </p>
                <Link
                  href="/verification-policy"
                  target="_blank"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0A5CD6] underline"
                >
                  {isUr ? "پروفائل سیٹ اپ ٹپس" : "Profile setup tips"}
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>

              {[
                { key: "instagram", label: isUr ? "انسٹاگرام پروفائل لنک" : "Instagram profile link", req: true, val: instagram, set: setInstagram, ph: "https://www.instagram.com/handle", help: "" },
                { key: "youtube", label: isUr ? "یوٹیوب چینل لنک" : "YouTube profile link", req: true, val: youtube, set: setYoutube, ph: "https://www.youtube.com/@handle", help: "" },
                { key: "facebook", label: isUr ? "فیس بک پیج لنک" : "Facebook profile link", req: true, val: facebook, set: setFacebook, ph: "https://www.facebook.com/profile.php?id=1234567890", help: isUr ? "فیس بک پیج استعمال کریں، ذاتی پروفائل نہیں۔" : "Use Facebook Page, not personal profile." },
                { key: "tiktok", label: isUr ? "ٹک ٹاک پروفائل لنک" : "TikTok profile link", req: false, val: tiktok, set: setTiktok, ph: "https://www.tiktok.com/@handle", help: "" },
              ].map((field) => {
                const handle = field.val.trim() ? extractHandle(field.val, field.key) : null;
                return (
                  <div key={field.key}>
                    <label className="block text-sm font-semibold text-[#071B4D] mb-1.5">
                      {field.label}{" "}
                      {field.req ? (
                        <span className="text-[#E5484D]">* <span className="text-xs font-normal text-slate-500">(required)</span></span>
                      ) : (
                        <span className="text-xs font-normal text-slate-400">(optional)</span>
                      )}
                    </label>
                    <div className="relative">
                      <Link2 className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="url"
                        dir="ltr"
                        value={field.val}
                        onChange={(e) => field.set(e.target.value)}
                        placeholder={field.ph}
                        className="w-full h-12 ps-10 pe-4 rounded-xl border border-[#D9E3F5] text-sm focus:outline-none focus:ring-2 focus:ring-[#0A5CD6]"
                      />
                    </div>
                    <div className="mt-1 flex items-center justify-between text-xs">
                      <span className="text-slate-500">{field.help}</span>
                      {handle && <span className="font-mono font-bold text-[#1FA32A]">{handle} ✓</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Sticky Wizard Footer */}
        <div className="px-6 sm:px-9 py-5 border-t border-slate-200 bg-white grid grid-cols-2 gap-4">
          <button
            type="button"
            disabled={step === 1 || submitting}
            onClick={() => {
              setError("");
              setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3 | 4) : 1));
            }}
            className="h-13 rounded-full border-[1.5px] border-slate-300 bg-white text-[#071B4D] font-bold text-sm inline-flex items-center justify-center gap-2 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            <span>{isUr ? "پیچھے" : "BACK"}</span>
          </button>

          {step < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="h-13 rounded-full bg-gradient-to-r from-[#0B2A6F] to-[#0A5CD6] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 hover:opacity-95 cursor-pointer"
            >
              <span>{isUr ? "آگے" : "NEXT"}</span>
              <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          ) : (
            <button
              type="button"
              disabled={submitting}
              onClick={handleSubmit}
              className="h-13 rounded-full bg-gradient-to-r from-[#1FA32A] to-[#2EC13A] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-green-600/30 disabled:opacity-60 cursor-pointer"
            >
              <span>{submitting ? (isUr ? "جمع ہو رہا ہے..." : "SUBMITTING...") : isUr ? "جمع کریں" : "SUBMIT"}</span>
              <Send className="w-4 h-4 rtl:-scale-x-100" />
            </button>
          )}
        </div>
      </div>

      <p className="text-center text-xs text-slate-500 mt-4">
        {isUr ? "پہلے سے اکاؤنٹ ہے؟" : "Already have an account?"}{" "}
        <Link href="/login" className="text-[#0A5CD6] font-bold hover:underline">
          {isUr ? "ممبر لاگ اِن" : "Member Login"}
        </Link>
      </p>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9FF]">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<div className="p-12 text-center text-sm text-slate-500">Loading application wizard...</div>}>
          <ApplicationWizardInner />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
