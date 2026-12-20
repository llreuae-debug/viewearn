"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CheckCircle2, Mail, MessageSquare, LifeBuoy } from "lucide-react";

export default function SupportPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Could not submit ticket.");
      else {
        setSuccess("Your support ticket has been logged. Our promoter support desk will respond shortly.");
        setSubject("");
        setMessage("");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <section className="bg-[#081020] text-white py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 text-emerald-400 text-xs font-bold mb-2">
            <LifeBuoy className="w-4 h-4" /> Promoter Support Desk
          </div>
          <h1 className="text-3xl font-extrabold">Help &amp; Support</h1>
          <p className="text-slate-300 text-sm mt-2 max-w-xl">
            Need help with view verification, campaign guidelines, or JazzCash / Easypaisa payouts? Submit a ticket below.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
            <h2 className="text-base font-bold text-slate-900">Direct Contact</h2>
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <Mail className="w-4 h-4 text-blue-600 shrink-0" />
              <a
                href="mailto:info@viewearn.store"
                className="hover:text-blue-600 font-medium transition-colors"
              >
                <bdi dir="ltr">info@viewearn.store</bdi>
              </a>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <MessageSquare className="w-4 h-4 text-emerald-600 shrink-0" />
              <a
                href="https://wa.me/923138654411"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-700 font-medium transition-colors"
              >
                WhatsApp Desk: <bdi dir="ltr">+92 313 8654411</bdi>
              </a>
            </div>
            <p className="text-xs text-slate-500 pt-2">
              Support hours: Monday – Saturday, 9:00 AM – 8:00 PM PKT.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
            <h2 className="text-lg font-extrabold text-slate-900">Submit a Support Ticket</h2>
            {error && <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">{error}</div>}
            {success && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" /> {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Subject *</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Verification question for SUB-DEMO-1003"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Message *</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Include your Promoter ID, submission code, or withdrawal reference..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer disabled:opacity-50"
              >
                {submitting ? "Sending..." : "Send Support Request"}
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
