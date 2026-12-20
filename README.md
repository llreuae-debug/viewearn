# ViewEarn — Promote. Get Views. Earn Money.

A bilingual (**English + Urdu / RTL**), production-ready **Social Media Promoter & Affiliate Earning Platform** built with **Next.js (App Router), TypeScript, Tailwind CSS, Prisma, and PostgreSQL**.

## Key Features

- **Transparent PKR Payout Engine**: Standard rate `Rs. 5,000` promoter reward / `Rs. 7,500` campaign charge / `Rs. 2,500` platform margin per 1,000,000 verified views, with integer paisa-safe arithmetic and independently configurable campaign rates.
- **Bilingual English + Urdu (`EN | اردو`)**: Full RTL mirroring (`dir="rtl"`), Noto Nastaliq Urdu & Noto Naskh Arabic typography, persistent language switcher in Header, Mobile Menu, Portal, and Footer.
- **Glassmorphism Fintech UI**: `.glass-card` design system over navy/blue/emerald mesh gradients, optional dark mode, responsive mobile bottom tab bar, and persistent Floating Help widget.
- **Complete Member Portal**: 3-step guided registration with password strength meter & OTP verification, live KPI dashboard with guided onboarding checklist & Recharts graphs, Promotion Center with downloadable MP4/banner assets, Post Submission with duplicate URL & SSRF protection, Digital Wallet, JazzCash / Easypaisa / Bank Transfer withdrawals (confirm-twice account verification), and Affiliate Referrals.
- **Admin Control Panel**: Overview & Excel/CSV financial exports, View Verification queue with anti-double-pay & automatic budget-exhaustion campaign pausing, Campaign & Asset Management, Member & Wallet management, Withdrawal settlement & atomic rejection refunds, Platform Settings, One-Click Clear Demo Data, and append-only Audit Logs.

## Local Setup

```bash
cp .env.example .env
# Update DATABASE_URL and JWT_SECRET in .env
npm install
npx prisma db push
npx tsx prisma/seed.ts
npm run dev
```

## Running Unit Tests

```bash
npx tsx tests/calculations.test.ts
```

## Deploying to Vercel + PostgreSQL (Neon / Supabase)

1. Push to GitHub and connect the repo in Vercel.
2. Add `DATABASE_URL`, `JWT_SECRET`, and `NEXT_PUBLIC_APP_URL` in **Vercel → Settings → Environment Variables**.
3. Run `npx prisma db push` (and optionally `npx tsx prisma/seed.ts`) against your production PostgreSQL URL.

## Database Backup & Restore

```bash
# Backup
pg_dump "$DATABASE_URL" --format=custom --file="viewearn-backup-$(date +%F).dump"

# Restore
pg_restore --clean --if-exists --dbname="$DATABASE_URL" viewearn-backup-YYYY-MM-DD.dump
```
