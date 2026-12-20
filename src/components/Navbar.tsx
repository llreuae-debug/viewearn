"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Play, ShieldCheck, LayoutDashboard, Globe, Moon, Sun } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

interface NavUser {
  id: string;
  fullName: string;
  role: "PROMOTER" | "ADMIN";
  promoterId: string;
}

export function Navbar({ dark = false }: { dark?: boolean }) {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<NavUser | null>(null);
  const { locale, setLocale, t, darkMode, toggleDarkMode } = useLanguage();

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.user) setUser(d.user);
      })
      .catch(() => {});
  }, []);

  const navBg = dark
    ? "bg-[#0B1B3A]/90 border-white/10 text-white"
    : "bg-white/95 border-slate-200 text-slate-900";

  const linkCls = dark
    ? "text-sm font-medium text-slate-300 hover:text-white transition-colors"
    : "text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors";

  return (
    <header className={`sticky top-0 z-40 border-b backdrop-blur-md ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center shadow-sm">
            <Play className="w-4 h-4 text-white fill-white" />
          </span>
          <div className="leading-tight">
            <span className="font-extrabold text-lg tracking-tight block">{t("brand.name")}</span>
            <span className={`text-[11px] font-medium block ${dark ? "text-slate-400" : "text-slate-500"}`}>
              {t("brand.tagline")}
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          <Link href="/" className={linkCls}>{t("nav.home")}</Link>
          <Link href="/how-it-works" className={linkCls}>{t("nav.howItWorks")}</Link>
          <Link href="/campaigns" className={linkCls}>{t("nav.campaigns")}</Link>
          <Link href="/support" className={linkCls}>{t("nav.support")}</Link>
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          {/* Language Switcher EN | اردو */}
          <div
            className={`inline-flex items-center rounded-lg border p-0.5 text-xs font-bold ${
              dark ? "border-white/20 bg-white/10" : "border-slate-200 bg-slate-100"
            }`}
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                locale === "en"
                  ? "bg-blue-600 text-white"
                  : dark
                  ? "text-slate-300 hover:text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("ur")}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                locale === "ur"
                  ? "bg-blue-600 text-white"
                  : dark
                  ? "text-slate-300 hover:text-white"
                  : "text-slate-600 hover:text-slate-900"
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
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                <LayoutDashboard className="w-4 h-4" />
                {t("nav.portal")}
              </Link>
              {user.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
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
                    ? "text-white border border-white/20 hover:bg-white/10"
                    : "text-slate-700 border border-slate-300 hover:bg-slate-100"
                }`}
              >
                {t("nav.login")}
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 shadow-sm transition-colors"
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
            dark ? "bg-[#0B1B3A] border-white/10" : "bg-white border-slate-200"
          }`}
        >
          <div className="flex flex-col space-y-2.5">
            <Link href="/" onClick={() => setOpen(false)} className={linkCls}>{t("nav.home")}</Link>
            <Link href="/how-it-works" onClick={() => setOpen(false)} className={linkCls}>{t("nav.howItWorks")}</Link>
            <Link href="/campaigns" onClick={() => setOpen(false)} className={linkCls}>{t("nav.campaigns")}</Link>
            <Link href="/support" onClick={() => setOpen(false)} className={linkCls}>{t("nav.support")}</Link>
          </div>
          <div className="pt-3 border-t border-slate-700/20 flex flex-col gap-2">
            {user ? (
              <>
                <Link href="/dashboard" onClick={() => setOpen(false)} className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white">
                  {t("nav.portal")}
                </Link>
                {user.role === "ADMIN" && (
                  <Link href="/admin" onClick={() => setOpen(false)} className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-emerald-600 text-white">
                    {t("portal.adminPanel")}
                  </Link>
                )}
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setOpen(false)} className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold border border-slate-300 text-slate-800 bg-white">
                  {t("nav.login")}
                </Link>
                <Link href="/register" onClick={() => setOpen(false)} className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white">
                  {t("nav.join")}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
