import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="rounded-2xl bg-white border border-slate-200 p-8 sm:p-10 space-y-6">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Terms &amp; Conditions</h1>
            <p className="text-xs text-slate-500 mt-1">Effective Date: December 2026 &middot; ViewEarn Pakistan</p>
          </div>
          <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
            <section>
              <h2 className="text-base font-bold text-slate-900 mb-1">1. One-Time Lifetime Membership Fee (Rs. 1,000 PKR)</h2>
              <p>New members pay a one-time, non-transferable membership fee of Rs. 1,000 (PKR), valid for the lifetime of their ViewEarn account while the account remains in good standing and the platform operates. There are no recurring monthly fees. This fee pays for account activation, Promotion Center access, verification, and support — it is not an investment, deposit, or earnings guarantee. Accounts suspended for fraud, fake views, or policy violations may be revoked without refund.</p>
            </section>
            <section>
              <h2 className="text-base font-bold text-slate-900 mb-1">2. Verified Views &amp; Reward Calculation</h2>
              <p>Promoters earn cash rewards strictly on eligible, verified, organic views on approved active campaigns. Standard campaign payout is Rs. 5,000 per 1,000,000 verified views (from a Rs. 7,500 campaign charge, retaining Rs. 2,500 platform margin), unless a campaign specifies a custom rate. Submitted view counts are estimates until verified by ViewEarn.</p>
            </section>
            <section>
              <h2 className="text-base font-bold text-slate-900 mb-1">3. Anti-Fraud &amp; Duplicate Prevention</h2>
              <p>Bot traffic, paid fake views, view manipulation, or duplicate submissions of the same published post URL are strictly prohibited. One published post will never be rewarded twice for the same views. Accounts engaged in manipulation may be suspended and fraudulent earnings reversed.</p>
            </section>
            <section>
              <h2 className="text-base font-bold text-slate-900 mb-1">4. Campaign Budgets &amp; Payouts</h2>
              <p>Campaign budgets cannot be exceeded. Campaigns pause automatically once their approved budget is exhausted. Approved withdrawable balances may be withdrawn via JazzCash, Easypaisa, or Pakistani Bank Transfer subject to minimum withdrawal thresholds and verification.</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
