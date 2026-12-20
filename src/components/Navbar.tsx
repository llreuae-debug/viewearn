"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ShieldCheck, LayoutDashboard, Globe, Moon, Sun } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { ViewEarnLogo } from "@/components/ViewEarnLogo";

interface NavUser {
  id: string;
  fullName: string;
  role: "PROMOTER" | "ADMIN";
  promoterId: string;
}

export function Navbar({ dark = false }: { dark?: boolean }) {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<NavUser | null>(null);
  const { locale, setLocale, t, darkMode, toggleDarkMode, increaseFont, decreaseFont } = useLanguage();

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.user) setUser(d.user);
      })
      .catch(() => {});
  }, []);

  const navBg = dark
    ? "bg-[#071B4D]/92 border-white/10 text-white"
    : "bg-white/95 border-[#D9E3F5] text-[#0A1633]";

  const linkCls = dark
    ? "text-sm font-medium text-slate-200 hover:text-amber-300 transition-colors"
    : "text-sm font-medium text-[#5B6B8C] hover:text-[#071B4D] transition-colors";

  return (
    <header className={`sticky top-0 z-40 border-b backdrop-blur-md ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0">
          <ViewEarnLogo variant="horizontal" dark={dark} />
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          <Link href="/" className={linkCls}>{t("nav.home")}</Link>
          <Link href="/how-it-works" className={linkCls}>{t("nav.howItWorks")}</Link>
          <Link href="/calculator" className={linkCls}>Calculator</Link>
          <Link href="/campaigns" className={linkCls}>{t("nav.campaigns")}</Link>
          <Link href="/coaching" className={linkCls}>Coaching</Link>
          <Link href="/support" className={linkCls}>{t("nav.support")}</Link>
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <div
            className={`inline-flex items-center rounded-lg border p-0.5 text-xs font-bold ${
              dark ? "border-white/20 bg-white/10" : "border-slate-200 bg-slate-100"
            }`}
            role="group"
            aria-label="Font size"
          >
            <button
              type="button"
              onClick={decreaseFont}
              className={`px-2 py-1 rounded-md cursor-pointer ${dark ? "text-slate-200 hover:bg-white/10" : "text-slate-700 hover:bg-white"}`}
              aria-label="Decrease font size"
            >
              A−
            </button>
            <button
              type="button"
              onClick={increaseFont}
              className={`px-2 py-1 rounded-md cursor-pointer ${dark ? "text-slate-200 hover:bg-white/10" : "text-slate-700 hover:bg-white"}`}
              aria-label="Increase font size"
            >
              A+
            </button>
          </div>

          <div
            className={`inline-flex items-center rounded-lg border p-0.5 text-xs font-bold ${
              dark ? "border-white/20 bg-white/10" : "border-slate-200 bg-slate-100"
            }`}
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              lang="en"
              onClick={() => setLocale("en")}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                locale === "en" ? "bg-[#0A5CD6] text-white" : dark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              English
            </button>
            <button
              type="button"
              lang="ur"
              onClick={() => setLocale("ur")}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                locale === "ur" ? "bg-[#0A5CD6] text-white" : dark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              اردو
            </button>
          </div>

          <button
            type="button"
            onClick={toggleDarkMode}
            className={`p-2 rounded-lg border transition-colors cursor-pointer ${
              dark
                ? "border-white/15 hover:bg-white/10 text-slate-200"
                : "border-slate-200 hover:bg-slate-100 text-slate-600"
            }`}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {user ? (
            <>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#0A5CD6] text-white hover:bg-blue-700 transition-colors"
              >
                <LayoutDashboard className="w-4 h-4" />
                {t("nav.portal")}
              </Link>
              {user.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold bg-[#1FA32A] text-white hover:bg-green-700 transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" />
                  {t("nav.admin")}
                </Link>
              )}
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  dark
                    ? "text-white border border-white/25 hover:bg-white/10"
                    : "text-[#071B4D] border border-[#D9E3F5] hover:bg-[#E6F0FF]"
                }`}
              >
                {t("nav.login")}
              </Link>
              <Link
                href="/join"
                className="cta-primary px-4 py-2 text-sm inline-flex items-center justify-center"
              >
                {t("nav.join")}
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setLocale(locale === "en" ? "ur" : "en")}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border ${
              dark ? "border-white/20 text-white" : "border-slate-300 text-slate-800"
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            {locale === "en" ? "اردو" : "EN"}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="p-2 rounded-lg hover:bg-slate-500/10 min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          className={`md:hidden border-t px-4 py-4 space-y-3 ${
            dark ? "bg-[#071B4D] border-white/10" : "bg-white border-slate-200"
          }`}
        >
          <div className="flex flex-col space-y-2.5">
            <Link href="/" onClick={() => setOpen(false)} className={linkCls}>{t("nav.home")}</Link>
            <Link href="/how-it-works" onClick={() => setOpen(false)} className={linkCls}>{t("nav.howItWorks")}</Link>
            <Link href="/calculator" onClick={() => setOpen(false)} className={linkCls}>Calculator</Link>
            <Link href="/campaigns" onClick={() => setOpen(false)} className={linkCls}>{t("nav.campaigns")}</Link>
            <Link href="/coaching" onClick={() => setOpen(false)} className={linkCls}>Coaching</Link>
            <Link href="/support" onClick={() => setOpen(false)} className={linkCls}>{t("nav.support")}</Link>
          </div>
          <div className="pt-3 border-t border-slate-700/20 flex flex-col gap-2">
            {user ? (
              <Link href="/dashboard" onClick={() => setOpen(false)} className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#0A5CD6] text-white">
                {t("nav.portal")}
              </Link>
            ) : (
              <>
                <Link href="/login" onClick={() => setOpen(false)} className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold border border-slate-300 text-slate-800 bg-white">
                  {t("nav.login")}
                </Link>
                <Link href="/join" onClick={() => setOpen(false)} className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold cta-primary">
                  {t("nav.join")} — Rs. 1,000
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
