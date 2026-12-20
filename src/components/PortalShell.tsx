"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Film,
  Megaphone,
  UploadCloud,
  FileCheck2,
  TrendingUp,
  Wallet,
  ArrowDownToLine,
  Users,
  UserCog,
  LifeBuoy,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  Play,
  Globe,
} from "lucide-react";
import { formatPkr } from "@/lib/calculations";
import { useLanguage } from "@/components/LanguageProvider";

export interface PortalUser {
  id: string;
  promoterId: string;
  referralCode: string;
  role: "PROMOTER" | "ADMIN";
  status: string;
  fullName: string;
  email: string;
  emailVerified: boolean;
  socialVerified: boolean;
  wallet?: {
    withdrawableBalancePkr: number;
    totalEarningsPkr: number;
    pendingEarningsPkr: number;
  };
}

export function PortalShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, setLocale, t } = useLanguage();
  const [user, setUser] = useState<PortalUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems = [
    { href: "/dashboard", label: t("portal.dashboard"), icon: LayoutDashboard },
    { href: "/promotion-center", label: t("portal.promoCenter"), icon: Film },
    { href: "/campaigns", label: t("portal.campaigns"), icon: Megaphone },
    { href: "/submit-post", label: t("portal.submitPost"), icon: UploadCloud },
    { href: "/submissions", label: t("portal.submissions"), icon: FileCheck2 },
    { href: "/earnings", label: t("portal.earnings"), icon: TrendingUp },
    { href: "/wallet", label: t("portal.wallet"), icon: Wallet },
    { href: "/withdrawals", label: t("portal.withdrawals"), icon: ArrowDownToLine },
    { href: "/referrals", label: t("portal.referrals"), icon: Users },
    { href: "/profile", label: t("portal.profile"), icon: UserCog },
    { href: "/support", label: t("portal.support"), icon: LifeBuoy },
  ];

  const mobileTabs = [
    { href: "/dashboard", label: t("portal.dashboard"), icon: LayoutDashboard },
    { href: "/promotion-center", label: "Ads", icon: Film },
    { href: "/submit-post", label: "Submit", icon: UploadCloud },
    { href: "/wallet", label: t("portal.wallet"), icon: Wallet },
    { href: "/profile", label: "Profile", icon: UserCog },
  ];

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (!d.user) {
          router.replace(`/login?next=${encodeURIComponent(pathname)}`);
        } else {
          setUser(d.user);
        }
      })
      .catch(() => router.replace("/login"))
      .finally(() => setLoading(false));
  }, [pathname, router]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex items-center gap-3 text-slate-600 text-sm font-medium">
          <span className="w-5 h-5 rounded-full border-2 border-blue-600 border-t-transparent animate-spin" />
          Loading ViewEarn portal...
        </div>
      </div>
    );
  }

  if (!user) return null;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0B1B3A] text-slate-200">
      <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center">
            <Play className="w-3.5 h-3.5 text-white fill-white" />
          </span>
          <div>
            <span className="font-extrabold text-base text-white block leading-none">{t("brand.name")}</span>
            <span className="text-[10px] text-slate-400">{t("nav.portal")}</span>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          className="lg:hidden p-1.5 rounded-lg hover:bg-white/10 text-slate-300"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="px-4 py-4 border-b border-white/10">
        <div className="glass-card p-3.5">
          <p className="text-xs text-slate-200">{t("portal.withdrawable")}</p>
          <p className="text-lg font-extrabold text-emerald-300 font-[family-name:var(--font-mono)] tabular-nums mt-0.5">
            {formatPkr(user.wallet?.withdrawableBalancePkr ?? 0)}
          </p>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-300">
            <span>ID: {user.promoterId}</span>
            <Link href="/withdrawals" className="text-blue-300 hover:text-white font-semibold">
              {t("portal.withdraw")}
            </Link>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setDrawerOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-300 hover:bg-white/8 hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        {user.role === "ADMIN" && (
          <Link
            href="/admin"
            onClick={() => setDrawerOpen(false)}
            className={`mt-3 flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold border transition-colors ${
              pathname.startsWith("/admin")
                ? "bg-emerald-600 text-white border-emerald-500"
                : "bg-emerald-500/10 text-emerald-300 border-emerald-500/25 hover:bg-emerald-500/20"
            }`}
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{t("portal.adminPanel")}</span>
          </Link>
        )}
      </nav>

      <div className="p-3 border-t border-white/10">
        <div className="px-3 py-2 mb-1">
          <p className="text-xs font-semibold text-white truncate">{user.fullName}</p>
          <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-red-500/15 hover:text-red-300 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          {t("portal.signOut")}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F6F8FC]">
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-72 max-w-[85vw] h-full shadow-2xl">{sidebarContent}</div>
          <div className="flex-1 bg-slate-950/60 backdrop-blur-xs" onClick={() => setDrawerOpen(false)} />
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0 pb-16 lg:pb-0">
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-lg font-bold text-slate-900 truncate">{title}</h1>
              {subtitle && <p className="text-xs text-slate-500 truncate hidden sm:block">{subtitle}</p>}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLocale(locale === "en" ? "ur" : "en")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
              aria-label="Switch language"
            >
              <Globe className="w-3.5 h-3.5 text-blue-600" />
              {locale === "en" ? "اردو" : "EN"}
            </button>
            <Link
              href="/submit-post"
              className="px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              {t("portal.submitPost")}
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Tab Bar */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 grid grid-cols-5 h-16 px-1"
        aria-label="Mobile quick navigation"
      >
        {mobileTabs.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold ${
                active ? "text-blue-600" : "text-slate-500"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="truncate max-w-[64px]">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
