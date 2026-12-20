"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Play, ShieldCheck, LayoutDashboard } from "lucide-react";

interface NavUser {
  id: string;
  fullName: string;
  role: "PROMOTER" | "ADMIN";
  promoterId: string;
}

export function Navbar({ dark = false }: { dark?: boolean }) {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<NavUser | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.user) setUser(d.user);
      })
      .catch(() => {});
  }, []);

  const navBg = dark
    ? "bg-[#081020]/90 border-white/10 text-white"
    : "bg-white/95 border-slate-200 text-slate-900";

  const linkCls = dark
    ? "text-sm font-medium text-slate-300 hover:text-white transition-colors"
    : "text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors";

  return (
    <header className={`sticky top-0 z-40 border-b backdrop-blur-md ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center shadow-sm">
            <Play className="w-4 h-4 text-white fill-white ml-0.5" />
          </span>
          <div className="leading-tight">
            <span className="font-extrabold text-lg tracking-tight block">ViewEarn</span>
            <span className={`text-[11px] font-medium block ${dark ? "text-slate-400" : "text-slate-500"}`}>
              Promote. Get Views. Earn Money.
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          <Link href="/" className={linkCls}>Home</Link>
          <Link href="/how-it-works" className={linkCls}>How It Works</Link>
          <Link href="/campaigns" className={linkCls}>Active Campaigns</Link>
          <Link href="/support" className={linkCls}>Help &amp; Support</Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                <LayoutDashboard className="w-4 h-4" />
                Member Portal
              </Link>
              {user.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Admin
                </Link>
              )}
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  dark
                    ? "text-white border border-white/20 hover:bg-white/10"
                    : "text-slate-700 border border-slate-300 hover:bg-slate-100"
                }`}
              >
                Member Login
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 shadow-sm transition-colors"
              >
                Join as a Promoter
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="md:hidden p-2 rounded-lg hover:bg-slate-500/10"
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className={`md:hidden border-t px-4 py-4 space-y-3 ${dark ? "bg-[#081020] border-white/10" : "bg-white border-slate-200"}`}>
          <div className="flex flex-col space-y-2.5">
            <Link href="/" onClick={() => setOpen(false)} className={linkCls}>Home</Link>
            <Link href="/how-it-works" onClick={() => setOpen(false)} className={linkCls}>How It Works</Link>
            <Link href="/campaigns" onClick={() => setOpen(false)} className={linkCls}>Active Campaigns</Link>
            <Link href="/support" onClick={() => setOpen(false)} className={linkCls}>Help &amp; Support</Link>
          </div>
          <div className="pt-3 border-t border-slate-700/20 flex flex-col gap-2">
            {user ? (
              <>
                <Link href="/dashboard" onClick={() => setOpen(false)} className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white">
                  Member Portal
                </Link>
                {user.role === "ADMIN" && (
                  <Link href="/admin" onClick={() => setOpen(false)} className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-emerald-600 text-white">
                    Admin Panel
                  </Link>
                )}
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setOpen(false)} className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold border border-slate-300 text-slate-800 bg-white">
                  Member Login
                </Link>
                <Link href="/register" onClick={() => setOpen(false)} className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white">
                  Join as a Promoter
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
