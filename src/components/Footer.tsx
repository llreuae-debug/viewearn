import Link from "next/link";
import { Play } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#081020] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center">
                <Play className="w-4 h-4 text-white fill-white ml-0.5" />
              </span>
              <div>
                <span className="font-extrabold text-lg text-white block leading-none">ViewEarn</span>
                <span className="text-[11px] text-slate-400">Promote. Get Views. Earn Money.</span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Pakistan&apos;s transparent social media promoter &amp; affiliate distribution network.
              Companies pay for genuine reach; promoters earn Rs. 5,000 per 1 Million verified views.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Platform</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
              <li><Link href="/campaigns" className="hover:text-white transition-colors">Active Campaigns</Link></li>
              <li><Link href="/register" className="hover:text-white transition-colors">Promoter Registration</Link></li>
              <li><Link href="/login" className="hover:text-white transition-colors">Member Login</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Promoter Portal</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/dashboard" className="hover:text-white transition-colors">Member Dashboard</Link></li>
              <li><Link href="/promotion-center" className="hover:text-white transition-colors">Promotion Center</Link></li>
              <li><Link href="/submit-post" className="hover:text-white transition-colors">Submit Your Post</Link></li>
              <li><Link href="/wallet" className="hover:text-white transition-colors">Wallet &amp; Payouts</Link></li>
              <li><Link href="/referrals" className="hover:text-white transition-colors">Affiliate Referrals</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Support &amp; Legal</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/support" className="hover:text-white transition-colors">Help &amp; Support</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li className="pt-2 text-xs text-slate-400">Payouts: JazzCash, Easypaisa, Bank Transfer (PKR)</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} ViewEarn Pakistan. All rights reserved.</p>
          <p>Rewards are paid strictly on eligible, verified, genuine views.</p>
        </div>
      </div>
    </footer>
  );
}
