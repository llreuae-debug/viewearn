# MASTER PROMPT — SOCIAL MEDIA PROMOTER & AFFILIATE EARNING PLATFORM

> **Role:** Act as a world-class SaaS architect, UI/UX designer, full-stack developer, fintech dashboard specialist, application security engineer, and affiliate-marketing platform developer.
>
> **Mission:** Build a complete, secure, production-ready, bilingual (English + Urdu) **Social Media Promoter & Affiliate Earning Web Application** where registered members download approved promotional videos and ads, publish them on their own social accounts, submit post links, and earn money for **verified, genuine views**.

---

## TABLE OF CONTENTS

1. Platform Concept
2. Payment Structure & Earning Calculator
3. Registration, Login & Profiles
4. Member Dashboard
5. Promotion Center (Download Center)
6. Submit Promotional Post
7. View Verification Workflow
8. Wallet, Earnings & Withdrawals
9. Referral & Affiliate System
10. Admin Control Panel
11. Campaign Management
12. Website Pages
13. Homepage Content
14. **Website Design System (UI)**
15. **UX & Ease-of-Use Principles**
16. **Urdu / English Language System**
17. **Security & Fraud Prevention (Detailed)**
18. Technology & Architecture
19. Database Structure
20. Business Rules
21. Demo Data
22. Testing & Production Readiness
23. Final Deliverables Checklist

---

## 1. PLATFORM CONCEPT

A centralized member portal where individuals register as:

- Social Media Promoters
- Affiliate Marketers
- Digital Marketing Partners
- Content Distribution Partners

Members promote **approved company advertisements** on:

- TikTok
- Instagram Reels
- Facebook
- YouTube Shorts
- YouTube
- Other admin-approved platforms

Members earn cash rewards based on **verified campaign performance and approved views**.

**Core flow (must be obvious on every screen):**

```
Register → Pick a Campaign → Download Video → Post on Your Account
        → Submit Your Link → Admin/Auto Verification → Earn → Withdraw
```

---

## 2. PAYMENT STRUCTURE & EARNING CALCULATOR

All amounts are in **Pakistani Rupees (PKR)**.

**Standard rate**

- 1,000,000 verified views = Rs. 7,500 campaign charge (paid by the company/advertiser)
- Promoter receives **Rs. 5,000**
- Platform retains **Rs. 2,500** (service/platform margin)

| Verified Views | Campaign Charge | Promoter Reward |
|---|---:|---:|
| 100,000 | Rs. 750 | Rs. 500 |
| 250,000 | Rs. 1,875 | Rs. 1,250 |
| 500,000 | Rs. 3,750 | Rs. 2,500 |
| 1 Million | Rs. 7,500 | Rs. 5,000 |
| 2 Million | Rs. 15,000 | Rs. 10,000 |
| 5 Million | Rs. 37,500 | Rs. 25,000 |
| 10 Million | Rs. 75,000 | Rs. 50,000 |

**Formula:** `Reward = (Verified Eligible Views ÷ 1,000,000) × Promoter Rate per Million`

**Requirements**

- Build an automated earning calculator (public on the homepage and inside the dashboard) with a simple slider/number input: *"How many views do you expect?"* → shows reward instantly.
- Admin can configure per campaign: campaign charge rate, promoter reward rate, platform margin, view-based reward tiers, and bonuses. **Promoter reward and platform margin are independently configurable.**
- Each earning line must show a **"How was this calculated?"** breakdown (views submitted → views verified → ineligible views removed → rate → final reward).
- **Payment is based only on eligible, verified, genuine views — never on the number the member typed in.**
- Use integer/decimal-safe money handling (store paisa as integers or use `NUMERIC(14,2)`); never floating-point math for money.

---

## 3. REGISTRATION, LOGIN & PROFILES

**Registration fields**

- Full name
- Email address
- Mobile number
- WhatsApp number
- City and country
- Password (with strength meter)
- Preferred payment method (JazzCash / Easypaisa / Bank Transfer)
- Social media account links
- Referral code (optional, auto-filled from `?ref=` link)

**Features**

- Secure registration and login.
- Email verification + OTP (mobile or email).
- Forgot / reset password with expiring one-time token.
- Profile management (photo, contact details, payment details).
- Social media account ownership verification (e.g., member places a unique code in their bio, or admin reviews proof).
- Unique **Promoter ID** and **Referral ID** generated per member.
- Account states: *Pending → Active → Suspended → Banned*.
- Registration is **free** unless the admin explicitly configures a fee.

**Simplicity rule:** Use a **multi-step form (3 short steps)** with a progress bar — Step 1: Account · Step 2: Contact & Location · Step 3: Social & Payment. Show helpful inline hints in the selected language.

---

## 4. MEMBER DASHBOARD

Attractive dashboard with **live statistics** shown in large glass cards:

- Total earnings
- Available (withdrawable) balance
- Pending earnings
- Approved earnings
- Total submitted campaigns
- Approved posts
- Rejected posts
- Total verified views
- Active campaigns
- Total withdrawals

Include:

- Interactive earnings chart (daily / weekly / monthly toggle).
- Campaign performance graph (views per campaign).
- "Next steps" card (e.g., *"You have 2 videos ready to post"*).
- Recent activity feed and notifications bell.
- Quick-action buttons: **Download Video**, **Submit Post**, **Withdraw**.

---

## 5. PROMOTION CENTER (DOWNLOAD CENTER)

A dedicated section where members access company-provided materials.

**Each advertisement card shows**

- Thumbnail
- Campaign title and description
- Preview player + video duration
- **Download** button (with format choice)
- Campaign instructions (simple numbered steps)
- Required hashtags + one-click **Copy Caption & Hashtags** button
- Allowed social platforms (icons)
- Start and end dates + countdown
- Promotional rate (Rs. per million views)
- Status badge (Active / Paused / Ended / Budget Full)

**Supported downloads:** MP4 videos · vertical 9:16 reels · square 1:1 videos · promotional images · banners · captions & hashtags text.

**Admin** can upload, edit, replace, archive, and remove materials. Downloads are served via **short-lived signed URLs**, and download events are logged per member.

---

## 6. SUBMIT PROMOTIONAL POST

A short, simple form (max one screen on mobile):

- Select campaign
- Select social platform
- Published post URL (validated per platform pattern)
- Social media username
- Screenshot of the published post (secure upload)
- Initial view count
- Publication date
- Additional information (optional)

After submit, show a clear status timeline:

**`Under Review` → `Verifying Views` → `Approved` / `Rejected` / `More Info Needed`**

Admin can approve, reject (with reason), or request additional information. Members get notifications (in-app, email, and optionally WhatsApp) at each status change.

---

## 7. VIEW VERIFICATION WORKFLOW

- Validate submitted URLs (format, platform, reachable, public).
- Pull analytics through **authorized/official API integrations only** where available.
- Track view counts periodically (scheduled jobs) and store snapshots.
- Compare initial vs. updated views; only the verified delta counts.
- Detect duplicate URLs, duplicate screenshots (image hash), and duplicate posts across accounts.
- Flag suspicious engagement (sudden spikes, abnormal view-to-like ratio, bot-like patterns, repeated IPs/devices).
- Allow manual administrator verification with evidence (screenshots, analytics exports).
- Maintain a **complete verification history** (who verified, when, what changed).

> **Important:** Do **not** assume every platform offers unrestricted public view-count APIs. Where official integrations are unavailable, use manual evidence + administrator review. Never scrape in ways that violate a platform's terms.

Only **verified eligible views** generate rewards. Provide a "Maximum payable views per post" cap per campaign.

---

## 8. WALLET, EARNINGS & WITHDRAWALS

**Wallet sections:** Total Earnings · Pending Earnings · Approved Earnings · Withdrawable Balance · Total Withdrawals.

**Withdrawal methods:** JazzCash · Easypaisa · Bank Transfer.

**Withdrawal form:** Amount · Payment method · Account holder name · Account/wallet number (confirm-twice field).

**Statuses:** Pending → Processing → Paid / Rejected.

**Also provide**

- Transaction IDs for every entry.
- Downloadable payment history (PDF + CSV).
- Configurable minimum withdrawal amount and cooling period.
- Withdrawal re-verification (OTP) before submit.
- **Members can never manually credit their own wallets.** Wallet changes happen only through server-side, audited, double-entry ledger transactions.

---

## 9. REFERRAL & AFFILIATE SYSTEM

- Unique referral link per member: `https://yourdomain.com/register?ref=PROMOTER123`
- Invite friends (copy link, WhatsApp share, social share buttons).
- Track registrations, approved referrals, and referral earnings.
- Referral dashboard + earnings history.
- Admin-configurable bonuses (fixed amount, percentage, one-time or recurring, qualifying conditions).
- Self-referral and fake-account referral abuse detection.

---

## 10. ADMIN CONTROL PANEL

A powerful admin dashboard with complete control:

1. Manage all registered members
2. Approve or suspend promoters
3. Upload promotional videos and advertisements
4. Create and manage campaigns
5. Set campaign budgets
6. Set promotional charges
7. Set promoter payment rates
8. Configure view-based reward tiers
9. Review submitted social media links
10. Verify views
11. Approve or reject submissions
12. Manage member wallets (via audited adjustment entries only)
13. Approve or reject withdrawals
14. Manage payment records
15. Configure affiliate referrals
16. Manage website content (including Urdu/English text)
17. Generate financial reports
18. Export reports in Excel and CSV
19. Manage platform settings
20. View complete audit logs

Admin roles: **Super Admin, Finance Admin, Content/Campaign Manager, Verification Reviewer, Support Agent** — each with limited permissions (see Security).

---

## 11. CAMPAIGN MANAGEMENT

Admin creates campaigns with:

- Campaign name
- Brand/company name
- Promotional description (English + Urdu)
- Uploaded video(s)/assets
- Campaign budget
- Target views
- Campaign duration (start/end)
- Participating social platforms
- Promoter reward per million views
- Platform margin
- Maximum payable views per post
- Approval requirements (manual / auto / hybrid)

**Also**

- Show **budget utilization** and **remaining budget** with a progress bar.
- **Automatically pause** a campaign when its approved budget is exhausted (enforced server-side, atomically, so the budget can never be exceeded even with simultaneous approvals).

---

## 12. WEBSITE PAGES

1. Home
2. How It Works
3. Promoter Registration
4. Member Login
5. Member Dashboard
6. Promotion Center
7. Active Campaigns
8. Submit Your Post
9. My Submissions
10. My Earnings
11. Wallet
12. Withdrawals
13. Affiliate Referrals
14. Profile Settings
15. Help & Support (FAQ + ticket form + WhatsApp contact)
16. Terms & Conditions
17. Privacy Policy
18. Admin Dashboard

No broken links, no dead buttons, no placeholder pages.

---

## 13. HOMEPAGE CONTENT

**Headline:** PROMOTE CONTENT. GENERATE VIEWS. EARN REAL MONEY.

**Subtitle:** Join our social media promoter network. Download promotional videos, share them across your social media platforms, submit your post links, and earn rewards for verified views.

**Highlight banner:** **Earn Rs. 5,000 for Every 1 Million Verified Views.**

**Sections**

- Hero with **Join as a Promoter** and **Member Login** buttons + language switcher
- How It Works (4–5 illustrated steps)
- Live earning calculator
- Promotional campaign previews (clearly labelled demo where applicable)
- Supported social platforms (logo strip)
- Member success stories — **genuine, verified testimonials only** (hidden until real ones exist)
- Frequently asked questions (accordion)
- Professional footer (links, contact, legal, language switcher)

---

## 14. WEBSITE DESIGN SYSTEM (UI)

### 14.1 Visual direction

- Premium **fintech / SaaS** look; clean, modern, uncluttered.
- Base theme: **clean white** with **deep navy / charcoal** for text, nav, and dark sections.
- Accents: **electric blue** (primary actions, links) and **emerald green** (money, success, earnings).
- Warning = amber, Error = soft red. Never rely on color alone (add icons/labels).
- Optional **dark mode** toggle (navy/charcoal surfaces with the same glass style).

### 14.2 Design tokens (suggested)

```css
:root {
  --navy-900: #0B1B3A;
  --navy-700: #14284F;
  --charcoal: #1F2937;
  --blue-500: #2563EB;     /* electric blue */
  --blue-400: #3B82F6;
  --emerald-500: #10B981;  /* money / success */
  --amber-500: #F59E0B;
  --red-500: #EF4444;
  --bg: #F6F8FC;
  --surface: #FFFFFF;
  --text: #0F172A;
  --muted: #64748B;
  --radius-lg: 20px;
  --radius-md: 14px;
  --radius-sm: 10px;
}
```

### 14.3 Glassmorphism card (required base style)

Use this exact class as the **base glass card** for stat cards, campaign cards, calculator, wallet, and modals. Make `width`/`height` flexible (use as `min-width`, `aspect-ratio`, or responsive grid sizes) so it works on all screens; the 240×360 sizing is the reference size.

```css
.glass-card {
  width: 240px;
  height: 360px;
  background: rgba(255, 255, 255, 0.19);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.5),
    inset 0 -1px 0 rgba(255, 255, 255, 0.1),
    inset 0 0 22px 11px rgba(255, 255, 255, 1.1);
  position: relative;
  overflow: hidden;
}

.glass-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.8),
    transparent
  );
}

.glass-card::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 1px;
  height: 100%;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.8),
    transparent,
    rgba(255, 255, 255, 0.3)
  );
}
```

**Glass implementation notes**

- Glass only looks right on a **colorful/gradient background** — place cards over soft navy→blue gradient blobs or a subtle mesh gradient, not a flat white page.
- Alpha values above 1 (e.g., `rgba(…, 1.1)`) are clamped to 1 by browsers; keep as provided or tune to `0.6–0.9` if the inner glow looks too heavy.
- Provide a **fallback** for browsers without `backdrop-filter` (`@supports not (backdrop-filter: blur(1px))` → solid `rgba(255,255,255,0.85)` background).
- Add hover animation: `transform: translateY(-4px)` + slightly stronger shadow, `transition: 200–300ms ease`.
- Respect `prefers-reduced-motion` (disable lifts/parallax/animations).
- Use glass sparingly for **key** surfaces (stats, hero calculator, campaign cards). Use solid white cards for dense tables/forms to keep text readable (contrast ≥ 4.5:1).

### 14.4 Typography

- English: **Inter** or **Plus Jakarta Sans** (400/500/600/700).
- Urdu: **Noto Nastaliq Urdu** for headings/body (or **Jameel Noori Nastaleeq**); use **Noto Naskh Arabic** for dense UI text/tables where Nastaliq is too tall.
- Base font size 16px (never below 14px); generous line-height (Urdu needs ~1.9–2.2).
- Money figures in a bold, tabular-number style, emerald for earnings.

### 14.5 Components

- Buttons (primary blue, success emerald, ghost, danger) with clear loading + disabled states.
- Cards, stat tiles, badges/status pills, tabs, accordions, modals, drawers, toasts.
- Data tables with search, filter, sort, pagination, and **card view on mobile**.
- Forms with floating or top labels, inline validation, helper text.
- Charts: interactive line/area/bar/donut (Recharts, Chart.js, or similar) with tooltips and accessible text alternatives.
- Professional icon set (Lucide or Heroicons) — no emoji as functional icons.
- Skeleton loaders, empty states with illustrations and a clear "next action" button.

### 14.6 Layout & responsiveness

- **Mobile-first**; breakpoints: 360 / 640 / 768 / 1024 / 1280 / 1536.
- Member area: left sidebar on desktop, **bottom tab bar** on mobile (Dashboard · Campaigns · Submit · Wallet · Profile).
- Admin area: collapsible sidebar, dense tables, bulk actions.
- Tested on: Desktop, MacBook, Tablets, Android, iPhone (including Safari quirks).
- Touch targets ≥ 44×44px; no horizontal scroll.

### 14.7 Motion

- Subtle, purposeful: hover lifts, count-up numbers on stats, smooth page/section transitions, animated chart draw-in.
- Keep animations ≤ 300ms for UI feedback; respect reduced-motion.

### 14.8 Accessibility (WCAG 2.1 AA)

- Keyboard-navigable, visible focus rings, semantic HTML + ARIA where needed.
- Sufficient contrast (especially on glass over gradients).
- Alt text, form labels, error messages linked to fields.
- Works with screen zoom to 200%.

---

## 15. UX & EASE-OF-USE PRINCIPLES

**Goal: a first-time user with basic phone skills should be able to register, post, and get paid without help.**

- **Simple language** everywhere; short sentences; avoid jargon (say "Your Earnings" not "Remuneration ledger"). Every label available in English and Urdu.
- **One main action per screen**, one clear primary button.
- **Guided onboarding checklist** for new members: ① Verify email ② Add social account ③ Download first video ④ Post it ⑤ Submit link ⑥ Add payment method.
- **Step-by-step "How to earn" wizard** with screenshots/icons and optional short tutorial video.
- **Visual status timelines** for submissions and withdrawals (no ambiguity about what's happening).
- **"How is this calculated?"** tooltip/modal on every earning amount.
- **Tooltips and info icons** for unfamiliar terms (verified views, pending vs. approved).
- Inline validation with friendly error messages ("Please paste the full link, starting with https://").
- **Copy buttons** for captions, hashtags, referral link.
- Large numbers, large buttons, minimal typing on mobile (use pickers, auto-fill, paste-from-clipboard for URLs).
- Confirmation screens for money actions (withdrawal summary before submit).
- Persistent **Help button** (WhatsApp + FAQ + ticket) on every page.
- Fast: target Lighthouse ≥ 90 performance on mobile; lazy-load videos/images; compress thumbnails.
- Works on slow networks (skeletons, retry, resumable large uploads/downloads).
- Never lose user input (autosave drafts for submission form).

---

## 16. URDU / ENGLISH LANGUAGE SYSTEM

**Add a visible language switcher (EN | اردو) in the header on every page, in the mobile menu, and in the footer.**

**Requirements**

- Full i18n using `next-intl` / `next-i18next` (or equivalent) with translation files `en.json` and `ur.json` — **no hard-coded strings** in components.
- **Translate everything:** navigation, buttons, forms, validation errors, dashboard labels, statuses, emails/OTP messages, FAQs, legal pages, campaign titles/descriptions (admin enters both languages), notifications.
- **RTL support:** when Urdu is selected, set `<html lang="ur" dir="rtl">`; use CSS logical properties (`margin-inline-start`, `padding-inline-end`, `text-align: start`) so layouts mirror correctly; mirror icons that imply direction (arrows, chevrons).
- Keep numbers, currency, and dates properly formatted: `Rs. 5,000`, with optional Urdu-Indic digit toggle; use `Intl.NumberFormat('ur-PK')` / `Intl.DateTimeFormat`.
- Load **Urdu fonts** with `font-display: swap`; adjust line-height and sizes for Nastaliq.
- Remember the user's choice (cookie + profile setting); default to browser language, fallback English.
- Language-specific URLs (`/en/...`, `/ur/...`) for SEO with `hreflang` tags.
- Charts, tables, and glass cards must be tested in RTL (axis labels, legends, pagination).
- Admin panel can manage translations of website content and campaign text; missing Urdu text falls back to English with a flag for admin.
- Have Urdu copy reviewed by a native speaker; use simple, everyday Urdu (not overly formal).

**Example translation keys**

| Key | English | اردو |
|---|---|---|
| `hero.title` | Promote Content. Generate Views. Earn Real Money. | مواد شیئر کریں۔ ویوز حاصل کریں۔ حقیقی کمائی کریں۔ |
| `cta.join` | Join as a Promoter | پروموٹر کے طور پر شامل ہوں |
| `cta.login` | Member Login | ممبر لاگ اِن |
| `wallet.available` | Available Balance | دستیاب رقم |
| `status.under_review` | Under Review | زیرِ جائزہ |

---

## 17. SECURITY & FRAUD PREVENTION (DETAILED)

### 17.1 Authentication & sessions

- Passwords hashed with **Argon2id** (or bcrypt cost ≥ 12) + unique salt; never store or log plain text.
- Enforce strong passwords + breached-password check (HIBP k-anonymity) where possible.
- Email verification + OTP; OTP expires in ≤ 10 min, single-use, attempt-limited.
- Secure sessions: **HttpOnly, Secure, SameSite=Lax/Strict cookies**, short-lived access tokens + rotating refresh tokens, session revocation on password change.
- **2FA (TOTP/SMS/email OTP)** — mandatory for all admins and required for withdrawals above a configurable threshold.
- Account lockout / progressive delays after repeated failed logins; "new device/location" alerts.
- Password reset via signed, single-use, expiring token; no user-enumeration in responses.

### 17.2 Authorization (RBAC)

- Roles: `member`, `support`, `verifier`, `campaign_manager`, `finance_admin`, `super_admin`.
- Enforce permissions **server-side on every API route and DB query** (never trust the UI).
- Use **Row Level Security (RLS)** in PostgreSQL/Supabase so members can only read/write their own rows.
- Principle of least privilege: finance actions separated from content/verification; **maker–checker** (two-person approval) for large withdrawals and manual wallet adjustments.
- Admin panel on a protected route (optionally IP allow-list / separate subdomain).

### 17.3 Application security

- Validate and sanitize **all inputs** server-side (Zod/Joi schemas); reject unknown fields.
- Parameterized queries/ORM only — prevent SQL injection.
- Output encoding + strict **Content-Security-Policy** — prevent XSS.
- **CSRF** protection on state-changing requests.
- Security headers: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options`/`frame-ancestors`, `Referrer-Policy`, `Permissions-Policy`.
- **HTTPS everywhere**, HSTS, TLS 1.2+.
- **Rate limiting** per IP + per account on login, OTP, registration, submission, withdrawal, and API endpoints; CAPTCHA (Turnstile/hCaptcha) on signup/login after suspicious activity.
- SSRF protection when validating submitted URLs (block internal IPs, allow-list domains of supported platforms, timeouts, no redirects to private ranges).
- Secrets only in environment variables/secret manager; never in client code or Git; rotate regularly.
- Dependency scanning (npm audit/Dependabot), lockfiles, minimal dependencies.
- Generic error messages to users; detailed errors only in secured server logs.

### 17.4 Secure file uploads & downloads

- Allow-list MIME types and extensions (images: jpg/png/webp; videos: mp4); verify **magic bytes**, not just extension.
- Max size limits; re-encode/strip EXIF from images; virus/malware scanning (e.g., ClamAV or storage-provider scanning).
- Randomized file names; store in **private buckets**; serve via **short-lived signed URLs**.
- Never execute uploaded files; separate domain/bucket for user content.
- Perceptual/SHA-256 hashing of screenshots to detect reuse.

### 17.5 Financial integrity

- **Double-entry ledger**: every money movement is an immutable transaction record (no UPDATE/DELETE on ledger rows; corrections are new reversing entries).
- All wallet/budget changes run inside **database transactions** with row locks (`SELECT … FOR UPDATE`) to prevent race conditions and double-spend.
- **Idempotency keys** on withdrawals and approvals to prevent duplicate processing.
- Server-side calculation only; the client can never send reward amounts.
- Withdrawals: OTP re-verification, minimum amount, cooling period after changing payout details, manual admin approval, daily limits, duplicate-account-number checks.
- A post's views can be rewarded **once** — track `rewarded_views` per submission; only the new verified delta is payable.
- Campaign budget check + decrement is atomic; auto-pause at exhaustion.
- Daily reconciliation job: sum of ledger = sum of wallet balances; alert on mismatch.

### 17.6 Fraud detection

- Duplicate URL / duplicate screenshot / duplicate account detection (device fingerprint, IP, phone, payout account).
- View anomaly rules: sudden spikes, low engagement vs. views, impossible growth rate, traffic from suspicious sources.
- Fake/bot views are **excluded**, and repeat offenders get warnings → payout hold → suspension.
- Risk score per member and per submission; high-risk items routed to manual review.
- Block self-referrals and circular referral rings.
- Hold period before earnings become withdrawable (configurable, e.g., 7 days) to allow fraud checks.

### 17.7 Privacy & data protection

- Collect only needed data; encrypt sensitive fields (payout account numbers, phone) at rest (AES-256 / column-level encryption) and mask in UI (`03•• ••• 1234`).
- Encryption in transit (TLS); encrypted database and storage.
- Clear **Privacy Policy** and **Terms**, consent checkbox at registration, data export/deletion request flow.
- Redact personal data from logs.

### 17.8 Audit, monitoring & backups

- **Audit log** for every admin and financial action: who, what, before/after values, IP, timestamp — append-only and viewable in admin.
- Error and uptime monitoring (Sentry + uptime checks), alerts for failed logins spikes, large withdrawals, ledger mismatches.
- **Automated daily database backups**, point-in-time recovery, encrypted offsite copy, and a documented/tested restore procedure.
- Incident-response checklist in the repo (`SECURITY.md`) and a responsible-disclosure contact.

---

## 18. TECHNOLOGY & ARCHITECTURE

**Preferred stack**

- **Frontend:** Next.js (App Router) + React + TypeScript + Tailwind CSS
- **Backend:** Next.js API routes / server actions (Node.js), validation with Zod
- **Database:** PostgreSQL (Supabase) with RLS
- **Auth:** Supabase Auth or Auth.js with secure sessions
- **Storage:** Supabase Storage (private buckets + signed URLs) or S3-compatible
- **Charts:** Recharts / Chart.js
- **i18n:** next-intl (EN/UR with RTL)
- **Jobs/Cron:** Supabase cron / Vercel Cron / queue for view-tracking snapshots
- **Email/SMS:** Resend/SendGrid + local SMS/WhatsApp provider for OTP
- **Hosting:** Vercel (+ Supabase)
- **Payments:** Admin-controlled manual payout processing (JazzCash / Easypaisa / bank) with full ledger records

**Architecture notes**

- Clear separation: `/app` (UI), `/lib` (services, calculations), `/db` (migrations, seeds), `/i18n` (translations), `/tests`.
- Reward calculation in one tested, centralized server module.
- Environment-based config; `.env.example` provided; no secrets committed.

---

## 19. DATABASE STRUCTURE

Production-ready schema with migrations, indexes, constraints, and RLS policies:

| Table | Purpose |
|---|---|
| `users` | account, role, status, language, verification flags |
| `profiles` | personal info, city, country, payout preferences |
| `social_accounts` | member social links + verification status |
| `campaigns` | name, brand, budget, rates, margins, dates, status |
| `campaign_translations` | English/Urdu title, description, instructions |
| `promotional_assets` | videos, images, banners, captions, formats |
| `asset_downloads` | who downloaded what, when |
| `submissions` | post URL, platform, screenshot, initial views, status |
| `view_snapshots` | periodic view counts per submission |
| `view_verifications` | verification decisions, reviewer, evidence, history |
| `fraud_flags` | rule hits, risk scores, resolution |
| `wallets` | per-user balances (derived/locked by ledger) |
| `transactions` (ledger) | immutable double-entry money records |
| `withdrawals` | request, method, account, status, transaction ID |
| `referrals` | referrer, referee, status, bonus |
| `reward_tiers` | configurable tiers and bonus rules |
| `settings` | platform-wide configuration |
| `notifications` | in-app/email notification records |
| `support_tickets` | help & support |
| `content_pages` | editable website content (EN/UR) |
| `audit_logs` | append-only admin/finance activity |

Use UUID primary keys, `created_at/updated_at`, foreign keys, `CHECK` constraints (non-negative balances), and unique constraints (post URL, referral code, payout account per member).

---

## 20. BUSINESS RULES

- Registration is free unless the admin explicitly configures otherwise.
- Members earn only from **approved** campaigns.
- Only **eligible, verified** views count.
- No payment for duplicate posts or fraudulent views.
- One published post must **never** be rewarded twice for the same views.
- Campaign budgets must **never** be exceeded.
- All financial transactions are recorded and immutable.
- Promoter rewards and platform margins are independently configurable.
- Members must always see **exactly how rewards are calculated**.
- Members cannot credit their own wallets under any circumstances.
- Testimonials shown publicly must be real and consented.

---

## 21. DEMO DATA

Populate the app with realistic **demo campaigns, members, submissions, and dashboard stats**, clearly labelled **"DEMO DATA"** (badge in UI + `is_demo` flag in DB) and removable with one admin action before production launch. Include Urdu + English text for all demo content.

---

## 22. TESTING & PRODUCTION READINESS

Do **not** deliver a static demo or frontend-only template. Before completion:

- Test every major workflow end-to-end: register → verify → login → download asset → submit post → admin verify → wallet credit → withdrawal → admin payout → referral bonus.
- Unit-test all **financial calculations** (the table in Section 2, tier/bonus logic, caps, rounding, budget exhaustion).
- Test concurrency (simultaneous approvals/withdrawals can't overspend).
- Security tests: RBAC/RLS bypass attempts, IDOR, XSS, CSRF, SQL injection, rate-limit, file-upload abuse, SSRF.
- Test English + Urdu + RTL on desktop, MacBook, tablet, Android, iPhone.
- Accessibility check (axe/Lighthouse) and performance check (Core Web Vitals).
- Remove broken links, dead buttons, and placeholders.
- Provide `README.md`, `.env.example`, migrations, seed script, deployment guide for Vercel + Supabase, backup/restore guide.

---

## 23. FINAL DELIVERABLES CHECKLIST

- [ ] Working registration, login, OTP, password reset
- [ ] Member dashboard with live stats and charts
- [ ] Promotion Center with video/image upload & signed downloads
- [ ] Post submission form + status tracking
- [ ] View verification workflow + fraud flags + history
- [ ] Automatic earning calculation with transparent breakdown
- [ ] Wallet, ledger, and withdrawal management
- [ ] Referral tracking and bonuses
- [ ] Full admin panel (all 20 functions) with RBAC and audit logs
- [ ] Glassmorphism fintech UI (navy/charcoal, white, electric blue, emerald)
- [ ] Simple, guided UX with help on every page
- [ ] **Urdu/English language switcher with full RTL support**
- [ ] Security hardening per Section 17
- [ ] Demo data clearly labelled
- [ ] Tests passing, production-ready deployment

---

**PLATFORM OBJECTIVE:** Create a trusted, scalable, easy-to-use Pakistani social media promoter network — available in English and Urdu — where companies pay for genuine promotional reach and members earn transparent rewards for delivering verified views.
