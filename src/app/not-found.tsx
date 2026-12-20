import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-lg text-center space-y-5 bg-white border border-slate-200 rounded-2xl p-10 shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <SearchX className="w-7 h-7" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900">Page Not Found (404)</h1>
          <p className="text-sm text-slate-600">
            The page you are looking for may have moved or does not exist. Explore our popular sections below.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 pt-2">
            <Link href="/" className="px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700">
              Back to Home
            </Link>
            <Link href="/calculator" className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-800 text-xs font-bold hover:bg-slate-50">
              Earning Calculator
            </Link>
            <Link href="/campaigns" className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-800 text-xs font-bold hover:bg-slate-50">
              Active Campaigns
            </Link>
            <Link href="/faq" className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-800 text-xs font-bold hover:bg-slate-50">
              FAQ Hub
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
