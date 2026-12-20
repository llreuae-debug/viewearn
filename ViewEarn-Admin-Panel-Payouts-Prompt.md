# VIEWEARN — ADMIN PANEL, CAMPAIGN CONTROL, PROMOTER LEDGERS & SCHEDULED PAYOUTS MASTER PROMPT

> **Role:** Act as a senior full-stack engineer, fintech/ledger architect, admin-dashboard UX designer, and application security engineer.
>
> **Mission:** Build the complete **ViewEarn Admin Panel** with a secure admin account, change-password flow, full campaign/advertisement control (add, remove, hold, auto-stop when the target is reached), promoter-wise account control with individual ledgers, manual amount sending, and a **scheduled payout system that pays verified earnings on the 1st and 15th of every month, subject to a minimum payout amount**.

> **Companion documents:** This prompt extends the main *Social Media Promoter & Affiliate Earning Platform* prompt, the *SEO/GEO/AEO* prompt, and the *Branding/Hero/Membership/Google-login* prompt. Where they conflict, **this prompt wins** (see Section 15).

---

## TABLE OF CONTENTS

1. Admin Account & Access
2. Change Password, Forgot Password & Admin Security
3. Admin Roles & Permissions
4. Admin Dashboard (Overview)
5. Advertisement & Campaign Management (Add / Remove / Hold / Auto-Stop)
6. Promoter-Wise Account Control
7. Promoter Ledger (Per-Promoter Statements)
8. Sending Amounts to Promoters (Manual Credit/Payment)
9. Scheduled Payout System (1st & 15th, Minimum Amount)
10. Verified Views → Earnings Pipeline
11. Membership Fee, Reports & Exports
12. Admin Settings
13. Audit Logs, Notifications & Monitoring
14. Database & Backend Changes
15. Conflicts to Update in Earlier Prompts
16. UX/UI & Branding for Admin
17. Testing & Acceptance Checklist

---

## 1. ADMIN ACCOUNT & ACCESS

**Primary (Super Admin) account email:** `llre.uae@gmail.com`

**Bootstrap rules**

- Seed the Super Admin account from environment variables: `ADMIN_EMAIL=llre.uae@gmail.com` and a one-time `ADMIN_BOOTSTRAP_PASSWORD` (set at deploy time only).
- **Never hard-code a password in source code, the repository, seed files, prompts, or documentation.**
- On first login, **force a password change** and require **2FA enrollment** before any admin page loads.
- The bootstrap password becomes invalid immediately after first use; delete it from the environment afterward.
- Admin login is on a **separate protected route/subdomain** (e.g., `/admin/login` or `admin.yourdomain.com`), noindex, not linked from the public site. Optional **IP allow-list**.
- The Super Admin can create additional admin users (by invitation email with expiring setup link) and assign roles. Admin accounts cannot be created by public registration or by "Continue with Google".
- A Super Admin account cannot be deleted or demoted by another admin; at least one active Super Admin must always exist.
- Provide a documented **emergency recovery procedure** (offline recovery codes + database-level reset by the infrastructure owner) in the deployment guide.

---

## 2. CHANGE PASSWORD, FORGOT PASSWORD & ADMIN SECURITY

### 2.1 Change Password (Admin → Profile & Security)

Form fields: **Current password · New password · Confirm new password** (with show/hide toggle and strength meter).

Rules:

- Require **re-authentication** (current password + 2FA code) before changing.
- New password: minimum 12 characters, mix of upper/lower/number/symbol, **not** in breached-password lists (HIBP k-anonymity), not equal to the last 5 passwords, not containing the email/name.
- Hash with **Argon2id**; never store or log plain text.
- On success: **revoke all other sessions and refresh tokens**, keep the current session (re-issued), send a **"Your password was changed"** email to the admin email with time/IP/device and a "Wasn't me? Lock account" link, and write an **audit log** entry.
- Rate-limit attempts; lock after repeated failures.
- Optional policy: force password rotation every 90 days (admin-configurable).

### 2.2 Forgot password (admin)

- Email reset link to the registered admin email: **signed, single-use, expires in 15 minutes**; requires 2FA or recovery code to complete; generic responses (no user enumeration); full audit log.

### 2.3 Admin security controls

- **Mandatory 2FA** (authenticator app TOTP; backup recovery codes shown once).
- **Session management page:** list active sessions (device, IP, last seen), **sign out all**, idle timeout (e.g., 20 min), absolute timeout (e.g., 8 hours).
- **Re-authentication (step-up)** required for sensitive actions: sending money, approving payouts, changing rates/fees, changing admin roles, exporting financial data, deleting anything.
- **Login alerts** email for new device/location; **failed-login lockout** with progressive delays; optional CAPTCHA.
- Cookies: HttpOnly, Secure, SameSite=Strict; strict CSP; CSRF tokens on all admin POST/PUT/DELETE.
- Admin API routes verify role **server-side on every request**; PostgreSQL RLS as a second layer.
- **Maker–checker (two-person approval)** for payouts above a configurable threshold and for manual wallet adjustments (requires a second admin with Finance role).

---

## 3. ADMIN ROLES & PERMISSIONS

| Role | Can do |
|---|---|
| **Super Admin** (`llre.uae@gmail.com`) | Everything; manage admins & roles; settings; approve large payouts; view audit logs |
| **Finance Admin** | Payout batches, send amounts, ledger, withdrawals, membership payments, financial reports |
| **Campaign Manager** | Create/edit/hold/stop campaigns & ads, upload assets, budgets, rates |
| **Verification Reviewer** | Review submissions, verify views, flag fraud, approve/reject posts |
| **Support Agent** | View member profiles (masked data), tickets, send messages; no money actions |

- Permissions are granular (e.g., `campaign.hold`, `payout.approve`, `wallet.adjust`, `member.suspend`) and editable by Super Admin.
- Money-moving permissions are separate from verification permissions (separation of duties).

---

## 4. ADMIN DASHBOARD (OVERVIEW)

Top KPI cards (live, with date-range filter):

- Total members · New members (today/7/30 days) · Active promoters · Unpaid/pending-fee members
- Membership fee revenue · Platform margin earned
- Active / On-hold / Completed campaigns
- Total verified views (today / month / all-time)
- Total promoter earnings: **Pending · Approved · Payable in next cycle · Paid**
- **Next payout date countdown** (1st or 15th) with estimated payout total and number of promoters
- Pending submissions to review · Fraud flags open · Pending manual payments · Open support tickets

Charts: views over time, earnings vs. margin, campaign budget utilization, top campaigns, top promoters, payout history, fraud rate.

**Action queue widget:** "Needs your attention" list (submissions awaiting review, campaigns near target/budget, payout batch ready for approval, failed payouts).

---

## 5. ADVERTISEMENT & CAMPAIGN MANAGEMENT (ADD / REMOVE / HOLD / AUTO-STOP)

### 5.1 Add / create campaign

Fields: campaign name (EN + UR) · brand/company · description (EN + UR) · uploaded videos/images/banners (9:16, 1:1, MP4, images) · captions & hashtags · allowed platforms · **target verified views** · **campaign budget (PKR)** · **campaign charge per 1M views** · **promoter reward per 1M views** · **platform margin (auto = charge − reward, but independently overridable)** · max payable views per post · max payable views per promoter (optional) · start date/time · end date/time · approval mode (manual / auto / hybrid) · eligibility (all members / selected members / countries).

Workflow: **Draft → Scheduled → Active** with a **preview** and validation (reward ≤ charge, budget > 0, dates valid).

### 5.2 Campaign statuses & controls

| Status | Meaning | Promoter-side effect |
|---|---|---|
| **Draft** | Not visible | Hidden |
| **Scheduled** | Starts at set date | Visible as "Coming soon", no downloads |
| **Active** | Live | Downloads & submissions open |
| **On Hold** *(manual)* | Temporarily paused by admin | Downloads/new submissions blocked; existing verified views stay safe; resumable |
| **Auto-Paused (Budget)** | Budget exhausted | Same as On Hold until budget is topped up |
| **Auto-Stopped (Target Reached)** | Target views achieved | Closed to new submissions; remaining tracking window rules apply |
| **Ended (Date)** | End date passed | Closed |
| **Completed** | Fully verified & settled | Archived read-only |
| **Stopped / Cancelled** *(manual)* | Terminated by admin with reason | Closed; verified earnings still honored |
| **Removed (Archived)** | Soft-deleted | Hidden from members; data retained for ledger/audit |

Admin actions on each campaign: **Add · Edit · Duplicate · Hold · Resume · Stop · Extend (date/target/budget) · Replace/Remove assets · Archive/Remove**, each with a **mandatory reason** and audit log entry. Hard delete is **not allowed** once a campaign has any submission or transaction (soft-delete only).

### 5.3 Auto-stop rules (must be automatic and reliable)

Configure per campaign (all enabled by default, admin can toggle):

1. **Target views achieved:** when `total_verified_views >= target_views` → status becomes **Auto-Stopped (Target Reached)**; stop new downloads/submissions; notify admin and (optionally) promoters.
2. **Budget exhausted:** when `committed_promoter_rewards + margin_reserved >= budget` → **Auto-Paused (Budget)**.
3. **End date/time reached** → **Ended**.
4. **Per-post cap:** views beyond *max payable views per post* are recorded but **not payable**.
5. **Warning thresholds:** notify admin at **80% and 95%** of target/budget.
6. **Fraud kill-switch:** admin can place a campaign **On Hold** immediately; optional auto-hold if fraud flags exceed a threshold.
7. **Grace window (optional):** allow already-published posts to keep accruing verified views for X days after stop, **only up to the remaining target/budget**.

**Integrity requirements**

- Evaluate rules **inside a database transaction with row locks** every time views are verified/approved, so **concurrent approvals can never overshoot** the budget or target.
- **Overshoot policy (admin-configurable):** (a) *Strict cap* — only pay views up to the remaining target/budget, prorating the last approval; or (b) *Allow completion of in-flight posts* up to a defined tolerance. Default: **Strict cap**.
- Scheduled job (every 5–15 min) re-checks all active campaigns as a safety net.
- Show a **campaign progress panel**: verified views vs. target, budget used vs. remaining, number of promoters/posts, estimated finish date.

### 5.4 Asset management

Upload (secure, validated MP4/JPG/PNG/WebP with malware scan), **replace** (keeps version history), **remove** (soft), set primary video, thumbnails, durations, per-asset download counts, and optional logo watermark/outro toggle.

---

## 6. PROMOTER-WISE ACCOUNT CONTROL

**Promoters list** — searchable/filterable table (name, Promoter ID, email, phone, city, status, membership status, verified views, earnings, balance, risk score, joined date, last active) with bulk actions and CSV/Excel export.

**Promoter profile page (admin view)** with tabs:

1. **Overview:** details (sensitive fields masked, reveal with audit log), social accounts, membership status, risk score, notes.
2. **Submissions:** all posts, statuses, verified views, rewards.
3. **Earnings:** per-campaign breakdown with the calculation shown.
4. **Ledger:** full per-promoter ledger (Section 7).
5. **Payouts:** past/upcoming payouts, payout details, hold flags.
6. **Referrals.**
7. **Activity & security:** logins, devices, IPs, fraud flags.
8. **Admin notes & messages.**

**Per-promoter admin actions** (each requires reason + audit log):

- **Approve / Activate · Suspend · Ban · Reinstate**
- **Hold payouts** (all or specific campaign) / **Release hold**
- **Hold specific submissions**
- **Set custom reward rate / bonus** for a promoter or promoter group (overrides campaign default, with start/end date)
- **Set per-promoter limits** (daily submissions, max payable views)
- **Verify/unverify payout account**, change preferred payment method (with identity re-check)
- **Reset password link / force logout / reset 2FA** (admin-initiated with audit)
- **Manual wallet adjustment** (credit/debit) with reason — maker–checker applies
- **Waive/refund membership fee** (Finance role)
- **Send message / notification** (email, in-app, WhatsApp link)
- **Merge/flag duplicate accounts**
- **Impersonate (view-as, read-only)** — optional, strictly logged, never allows money actions.

**Groups/segments:** tag promoters (e.g., "Top performers", "Under review", "VIP") for bulk messaging, rates, and campaign eligibility.

---

## 7. PROMOTER LEDGER (PER-PROMOTER STATEMENTS)

### 7.1 Ledger principles

- **Immutable, append-only double-entry ledger.** Never update or delete entries; corrections are **reversing entries**.
- Every entry has: `entry_id`, `promoter_id`, `campaign_id` (nullable), `submission_id` (nullable), `type`, `amount (NUMERIC)`, `direction (credit/debit)`, `balance_after`, `status`, `reference/txn_id`, `created_by (system/admin)`, `reason/notes`, `created_at`.
- Entry types: `EARNING_PENDING`, `EARNING_APPROVED`, `EARNING_REVERSAL`, `HOLD`, `HOLD_RELEASE`, `PAYOUT_SCHEDULED`, `PAYOUT_PAID`, `PAYOUT_FAILED_REVERSAL`, `MANUAL_CREDIT`, `MANUAL_DEBIT`, `REFERRAL_BONUS`, `BONUS`, `PENALTY_FRAUD`, `ADJUSTMENT`.
- Balances: **Pending · Approved · On-Hold · Payable (eligible for next cycle) · Paid-to-date** computed from ledger, cached in `wallets`, and **reconciled daily** (ledger sum = wallet balance; alert on mismatch).

### 7.2 Admin ledger views

- **Per-promoter ledger** with filters (date, type, campaign, status), running balance, and **"How calculated"** drill-down to submission → verification snapshots → rate → amount.
- **Global ledger** across all promoters with filters and totals.
- **Campaign ledger** (budget used, rewards committed, margin, payouts).
- **Platform ledger** (membership fees, campaign charges, margin, payouts, adjustments).
- **Export:** CSV/Excel/PDF statement per promoter and per period; branded with the ViewEarn logo.
- Promoters see their own ledger (read-only) with the same transparency.

---

## 8. SENDING AMOUNTS TO PROMOTERS (MANUAL CREDIT / PAYMENT)

Two separate actions — keep them clearly distinct:

### 8.1 Manual credit to promoter wallet (bonus/adjustment)

- Admin selects a promoter (or multiple), enters **amount, type (Bonus / Correction / Goodwill / Referral), campaign (optional), mandatory reason**, and optional attachment.
- Requires **step-up auth + maker–checker approval** above a configurable amount; capped by per-admin daily limits.
- Creates a ledger entry (`MANUAL_CREDIT`) with a transaction ID; the credit follows the same payout rules (minimum amount, schedule) unless marked "payable now".
- Bulk credit via **CSV upload** with preview, validation, and rollback before commit.

### 8.2 Send payment now (out-of-cycle payout)

- Allowed only to Finance Admin with approval; used for exceptions/emergencies.
- Admin selects promoter + amount (≤ payable balance), payment method (JazzCash / Easypaisa / Bank), account details (pulled from the verified payout account), enters **transaction/reference ID** after sending (or API response), optional proof upload.
- Flow: **Initiate → Approve (second admin if above threshold) → Mark Paid (with txn ID + proof)** → ledger `PAYOUT_PAID`, promoter notified, receipt generated.
- If the transfer fails: mark **Failed** → automatic reversal entry returns the amount to the payable balance → retry or contact promoter.
- **Never allow sending more than the promoter's payable balance** (except via a separate, logged, approved manual credit first).
- Idempotency keys prevent double-sending.

---

## 9. SCHEDULED PAYOUT SYSTEM (1st & 15th, MINIMUM AMOUNT)

### 9.1 Payout calendar

- Payouts are processed **twice a month: on the 1st and the 15th**.
- Time zone: **Asia/Karachi (PKT, UTC+5)**.
- If the 1st or 15th falls on a **weekend or bank holiday**, process on the **next business day** (admin-configurable rule: *next business day* or *previous business day*). Maintain a **holiday calendar** in settings.
- The payout schedule (days of month) and cutoff rules are **admin-configurable** (default: 1 and 15).

### 9.2 Cut-off & eligibility

- **Cutoff:** earnings included in the payout on the **15th** = views verified and approved up to the **end of the 10th (configurable cutoff, e.g., 5 days before payout)**; for the **1st** payout = verified up to the **25th–end of previous month (configurable)**. Show the exact cutoff date/time to promoters ("Next payout: 15 Jan 2027 — includes earnings verified until 10 Jan 2027").
- An earning becomes **payable** only when **all** are true:
  1. Views are **verified and approved** (not just submitted).
  2. The **verification/hold period** has passed (default **7 days**, configurable) to allow fraud checks.
  3. The submission is **not flagged**, disputed, or on hold.
  4. The promoter's **membership is active** and the account is **not suspended/banned**.
  5. The promoter has a **verified payout account** (JazzCash / Easypaisa / bank) with matching account-holder name.
  6. The campaign budget/target rules were respected at approval time.
  7. **Payable balance ≥ minimum payout amount.**

### 9.3 Minimum payout amount

- **Admin-configurable minimum payout** (global default placeholder: **Rs. 1,000** — confirm business value) with optional per-payment-method minimums.
- If the payable balance is **below the minimum**, it **rolls over automatically** to the next cycle (nothing is lost); show the promoter: *"Rs. 640 earned — Rs. 360 more needed to reach the Rs. 1,000 minimum."*
- Optional: maximum payout per cycle per promoter (risk control) and per-transaction limit.

### 9.4 Payout batch workflow (admin)

```
Cutoff reached → System generates DRAFT payout batch (auto)
→ Admin reviews list (per promoter: payable amount, flags, payout account, risk score)
→ Exclude / hold / adjust individual lines (with reason)
→ Submit for approval → Approve (maker–checker if above threshold)
→ Send payments (API disbursement OR export bulk file) 
→ Enter/import transaction IDs → Mark PAID (per line or bulk)
→ Ledger entries created, receipts & notifications sent
→ Failed lines → reversal → retry next day or next cycle
```

- **Payout Batch page:** batch ID, cycle date, cutoff, number of promoters, total amount, breakdown by method, status (`Draft → Pending Approval → Approved → Processing → Completed / Partially Failed`).
- **Line-item controls:** include/exclude, hold, change method (if verified), note.
- **Bulk export:** CSV/Excel formatted for **bank bulk-payment upload**, **JazzCash/Easypaisa merchant disbursement files** (where supported); **bulk import** of transaction results to mark lines Paid/Failed.
- **Automatic disbursement** via official merchant/disbursement APIs where available (JazzCash/Easypaisa business, bank APIs, or aggregators); otherwise **manual processing with proof** — do not assume consumer wallets offer free public payout APIs.
- **Reconciliation:** compare batch total vs. sum of ledger entries vs. actual bank/wallet statement; flag differences.
- **Reminders:** admin notification **3 days before, 1 day before, and on** each payout date; overdue-batch alerts.
- **Promoter notifications:** "Your payout of Rs. X is scheduled for 15 Jan", "Paid — Txn ID …", "On hold — reason".

### 9.5 Promoter-side payout experience

- Wallet shows: **Total earned · Pending verification · Approved · On hold · Payable at next payout · Paid**.
- **Payout schedule card:** next payout date, cutoff date, minimum amount, countdown.
- **Payout history** with transaction IDs and downloadable receipts/statements (PDF/CSV).
- Setting: choose payout method/account (changes trigger a security **cooling period**, e.g., 48–72 hours, + OTP).
- **Withdrawal requests** are replaced by this **scheduled payout** model; optional "Request early payout" can be enabled by admin (manual review, fee/limits configurable).

---

## 10. VERIFIED VIEWS → EARNINGS PIPELINE

```
Submission → Admin/auto verification → Verified eligible views (delta only)
→ Reward = (Verified Views ÷ 1,000,000) × Promoter Rate  (capped by per-post/campaign limits)
→ EARNING_PENDING (hold period) → EARNING_APPROVED → PAYABLE (cutoff + min amount) → PAID
```

- **Only verified eligible views** generate rewards; a post's views are **never rewarded twice** (`rewarded_views` tracked).
- Rate precedence: **promoter-specific override → campaign rate → global default**.
- Reward breakdown stored per entry (views submitted, views verified, removed views, rate, caps applied, final amount).
- Campaign budget and target are checked **atomically** at approval time (Section 5.3).
- Reversals when views are later found fraudulent/removed (clawback): create `EARNING_REVERSAL` / `PENALTY_FRAUD` entries; negative balances carry forward and offset future earnings.

---

## 11. MEMBERSHIP FEE, REPORTS & EXPORTS

- Keep the **Rs. 1,000 lifetime membership** module (settings, payments, approvals, refunds) from the previous prompt inside the admin panel; membership revenue is **separate** from promoter wallets and campaign budgets.
- **Reports (with date range, filters, charts):**
  - Financial summary: membership revenue, campaign charges, promoter rewards, platform margin, payouts, outstanding liabilities
  - Payout batch reports & per-promoter payout statements
  - Campaign performance & budget utilization
  - Promoter performance & leaderboard
  - Verification & fraud reports
  - Referral reports
  - Reconciliation report (ledger vs. wallets vs. payments)
- **Export:** Excel (.xlsx), CSV, and PDF with ViewEarn branding; large exports run as background jobs with a download link (signed, expiring); every export is audit-logged and requires step-up auth for financial data.

---

## 12. ADMIN SETTINGS

- **General:** site name, logo (ViewEarn), support email/WhatsApp, languages (EN/UR), time zone (Asia/Karachi), currency (PKR).
- **Rates & rewards:** default charge/reward/margin per 1M views, reward tiers, bonuses, caps.
- **Campaign defaults:** auto-stop toggles, thresholds (80%/95%), overshoot policy, grace window, tracking window.
- **Payout settings:** payout days (1, 15), cutoff offsets, hold period, **minimum payout amount**, per-method minimums, max per cycle, business-day rule, holiday calendar, early-payout toggle, approval thresholds.
- **Membership:** fee amount, promo codes, refund window.
- **Referral:** reward rules (single-level), caps.
- **Verification & fraud:** thresholds, risk rules, auto-flag settings.
- **Security:** password policy, 2FA enforcement, session timeouts, IP allow-list, rate limits.
- **Notifications/templates:** email/WhatsApp templates in EN/UR.
- **Content management:** homepage text, FAQs, legal pages (EN/UR).
- All settings changes are **versioned and audit-logged** (old value → new value, who, when, IP).

---

## 13. AUDIT LOGS, NOTIFICATIONS & MONITORING

- **Append-only audit log** for every admin action: actor, role, action, target (promoter/campaign/payout), before/after values, reason, IP, device, timestamp. Filter/search/export; **cannot be edited or deleted from the UI**.
- **Alerts** (email + in-app): campaign at 80%/95%/auto-stopped, payout batch ready/overdue, large manual credit, failed payouts, ledger reconciliation mismatch, repeated failed admin logins, new admin created, role changes.
- **Daily jobs:** ledger reconciliation, auto-stop safety check, view-snapshot updates, backup verification.
- **Backups:** automated daily encrypted database backups + point-in-time recovery; tested restore procedure.

---

## 14. DATABASE & BACKEND CHANGES

| Table | Purpose / key fields |
|---|---|
| `admin_users` | id, email (unique), role, status, 2fa_secret (encrypted), password_hash, password_changed_at, must_change_password, last_login |
| `admin_sessions` | session id, admin_id, device, ip, created_at, last_seen, revoked_at |
| `admin_password_history` | admin_id, password_hash, changed_at |
| `roles` / `permissions` / `role_permissions` | granular RBAC |
| `campaigns` (update) | status enum (draft, scheduled, active, on_hold, auto_paused_budget, auto_stopped_target, ended, completed, stopped, archived), target_views, verified_views_total, budget, budget_committed, hold_reason, stopped_reason, auto_stop flags, overshoot_policy |
| `campaign_status_history` | campaign_id, from, to, actor/system, reason, at |
| `promoter_rate_overrides` | promoter_id, campaign_id (nullable), reward_rate, valid_from/to |
| `promoter_flags` | holds, suspensions, notes, risk_score |
| `ledger_entries` | immutable; fields in Section 7.1; indexes on promoter_id, campaign_id, created_at |
| `wallets` | per-promoter cached balances (pending, approved, on_hold, payable, paid) |
| `manual_credits` | admin_id, approver_id, promoter_id, amount, type, reason, status |
| `payout_cycles` | cycle_date, cutoff_at, status |
| `payout_batches` | cycle_id, total_amount, promoters_count, status, created/approved/processed by |
| `payout_items` | batch_id, promoter_id, amount, method, account (encrypted), status, txn_id, proof_url, failure_reason |
| `payout_settings_versions` | versioned settings |
| `holiday_calendar` | date, name |
| `admin_audit_logs` | append-only |
| `exports` | requested_by, type, filters, file_url (signed), expires_at |

Backend rules:

- Ledger/wallet/budget updates run in **DB transactions with row locks**; **idempotency keys** on approvals, credits, and payouts.
- Use `NUMERIC(14,2)` (or integer paisa) — never floating point.
- DB constraints: non-negative budgets, `CHECK(verified_views_total <= target_views OR overshoot_allowed)`, unique `txn_id` per payout item.
- Cron jobs (Vercel Cron / Supabase cron / queue): auto-stop checks, cutoff snapshot, payout batch generation (1st & 15th), reminders, reconciliation.

---

## 15. CONFLICTS TO UPDATE IN EARLIER PROMPTS

| Earlier statement | Update to |
|---|---|
| Main prompt §8: members request withdrawals any time (Pending → Processing → Paid) | **Scheduled payouts on the 1st & 15th** with a minimum amount; optional early-payout request (admin-enabled) |
| Main prompt §11: "Automatically pause campaigns when budget exhausted" | Also **auto-stop on target views reached, end date**, plus manual **Hold/Resume/Stop/Remove** |
| Main prompt §10: Admin features list | Replace with the full admin scope in this prompt (roles, ledgers, payout batches, change password, 2FA) |
| Branding prompt §8 withdrawals/fees | Membership fees remain separate; payouts follow Section 9 here |
| SEO prompt FAQ/answers about withdrawals | Update to "Payouts are processed on the 1st and 15th of each month for verified earnings above the minimum payout amount" |
| Any earlier mention of instant/on-demand withdrawals | Remove unless the admin enables early payout |

---

## 16. UX/UI & BRANDING FOR ADMIN

- Use the **ViewEarn logo** (horizontal in expanded sidebar, symbol when collapsed) with an **"Admin"** badge; logo-compatible palette (navy, royal blue, green for money, gold for highlights); keep the glass-card style for KPI tiles and use solid white cards for dense tables.
- **Left sidebar sections:** Dashboard · Campaigns & Ads · Submissions & Verification · Promoters · Ledger · Payouts · Withdrawals/Early Requests · Membership Payments · Referrals · Reports · Content · Settings · Audit Logs · Admin Users · Profile & Security.
- **Admin UX:** global search (promoter ID/email/phone/txn ID/campaign), saved filters, bulk actions, keyboard-friendly tables, inline status chips, confirmation modals showing exact money impact ("You are about to send Rs. 12,500 to 18 promoters"), undo window where safe, and clear empty/error states.
- Responsive for tablet/mobile admin use; accessible (WCAG AA); English UI by default with an optional Urdu toggle for support staff.
- Make the admin area **noindex**, excluded from sitemaps and AI crawlers.

---

## 17. TESTING & ACCEPTANCE CHECKLIST

**Admin access & security**
- [ ] Super Admin `llre.uae@gmail.com` is created via environment bootstrap; no password exists in code/repo/docs
- [ ] First login forces password change + 2FA setup
- [ ] Change Password works with re-auth, strength/breach checks, history check, session revocation, email notification, and audit log
- [ ] Forgot-password link is single-use, expires, requires 2FA/recovery code
- [ ] Non-admins and lower roles cannot access admin routes/APIs (RBAC + RLS tested, IDOR attempts fail)
- [ ] Step-up auth and maker–checker enforced for sensitive money actions

**Campaign control**
- [ ] Add/edit/duplicate/hold/resume/stop/remove (soft) campaigns with reasons and status history
- [ ] **Auto-stop on target views** triggers exactly at the target; strict-cap proration works; no overshoot under concurrent approvals (load/concurrency test)
- [ ] Auto-pause on budget exhaustion and auto-end on date work; 80%/95% alerts fire
- [ ] Held/stopped campaigns block downloads/new submissions but preserve verified earnings

**Promoter control & ledger**
- [ ] Per-promoter profile: suspend/ban/hold payouts/custom rates/notes/messages all function and are audited
- [ ] Per-promoter ledger is append-only; balances reconcile with wallets; exports (CSV/Excel/PDF) correct
- [ ] Reversal and clawback entries work; negative balances offset future earnings

**Sending amounts**
- [ ] Manual credit requires reason + approval; cannot exceed limits; bulk CSV preview/rollback works
- [ ] Out-of-cycle payment cannot exceed payable balance; failed transfer reverses correctly; idempotency prevents double-send

**Scheduled payouts**
- [ ] Batches auto-generate on the **1st and 15th (PKT)** with weekend/holiday shift rule
- [ ] Only verified, approved, post-hold-period, unflagged, membership-active earnings with verified payout accounts are included
- [ ] **Minimum payout** enforced; below-minimum balances roll over and show "amount needed" message
- [ ] Batch review → approve → export/disburse → import txn IDs → mark paid/failed → ledger/receipts/notifications correct
- [ ] Reconciliation report matches ledger, wallets, and payment records

**General**
- [ ] All financial math verified with unit tests (rates, tiers, caps, rounding, proration)
- [ ] Audit log captures every admin action and cannot be altered
- [ ] Backups & restore tested; reconciliation cron alerts on mismatch
- [ ] Admin area responsive, branded, noindex, no broken links or placeholder buttons

---

**OBJECTIVE:** Deliver a secure, auditable **ViewEarn Admin Panel** — owned by `llre.uae@gmail.com` — that gives complete control over campaigns (add, hold, remove, auto-stop on target/budget), every promoter's account and ledger, manual credits and payments, and a reliable **twice-monthly (1st & 15th) payout system** that pays only verified earnings above the configured minimum, with full transparency, traceability, and fraud protection.
