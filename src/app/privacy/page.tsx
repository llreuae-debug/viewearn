import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="rounded-2xl bg-white border border-slate-200 p-8 sm:p-10 space-y-6">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
            <p className="text-xs text-slate-500 mt-1">Effective Date: December 2026 &middot; ViewEarn Pakistan</p>
          </div>
          <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
            <section>
              <h2 className="text-base font-bold text-slate-900 mb-1">1. Information We Collect</h2>
              <p>We collect registration details (full name, email, mobile and WhatsApp numbers, city, country), linked social media handles, submitted post URLs, analytics screenshots, and PKR payout details (JazzCash, Easypaisa, or Bank Account numbers) solely to verify campaign performance and disburse rewards.</p>
            </section>
            <section>
              <h2 className="text-base font-bold text-slate-900 mb-1">2. Security &amp; Data Integrity</h2>
              <p>Passwords are stored using strong cryptographic hashing (bcrypt). Sessions use HTTP-only signed tokens. All financial transactions, view verifications, and administrative actions are recorded in immutable audit logs.</p>
            </section>
            <section>
              <h2 className="text-base font-bold text-slate-900 mb-1">3. Data Sharing</h2>
              <p>We never sell promoter personal data. Aggregate campaign performance metrics (such as verified views and published post URLs) may be shared with brand advertisers to validate campaign delivery.</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
