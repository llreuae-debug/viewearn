# VIEWEARN — BRANDING, HERO EXPERIENCE, MEMBERSHIP FEE & GOOGLE LOGIN MASTER PROMPT

> **Role:** Act as a senior brand designer, UI/UX designer, motion/front-end engineer, fintech payments engineer, authentication/security engineer, and compliance-aware product architect.
>
> **Mission:** Apply the **ViewEarn** brand across the entire platform, redesign the website so its colors and style match the logo, add an engaging animated hero experience, introduce a **one-time Rs. 1,000 lifetime membership fee** for new members, and add **Continue with Google** login — all while staying secure, honest, and legally safe.

> **Companion documents:** This prompt **overrides and extends** the main *Social Media Promoter & Affiliate Earning Platform* prompt and the *SEO/GEO/AEO* prompt wherever they conflict (see Section 14 "Conflicts to update").

---

## TABLE OF CONTENTS

1. Brand Identity: ViewEarn
2. Logo Assets & Where to Use Them (Everywhere)
3. Logo-Compatible Color System & Theme
4. Typography & Iconography
5. Hero Section & Engagement Effects
6. Making the Website More Engaging
7. New Member Registration Fee (Rs. 1,000 Lifetime)
8. Membership Payment Flow & Admin Controls
9. Continue with Google (OAuth Login)
10. Security for Payments & Social Login
11. Legal, Compliance & Honest Marketing
12. Database & Backend Changes
13. UI Copy (English + Urdu)
14. Conflicts to Update in Earlier Prompts
15. Testing & Acceptance Checklist

---

## 1. BRAND IDENTITY: VIEWEARN

**Brand name:** ViewEarn (written as one word, capital **V** and capital **E**)
**Tagline (EN):** *Turn social media views into income.*
**Tagline (UR):** *سوشل میڈیا ویوز کو آمدنی میں بدلیں۔*

**Logo anatomy (from the supplied logo file)**

- **Symbol:** a deep-blue 3D **play button** (video) with a **rising green arrow** wrapped by a **gold swoosh**, **blue growth bars**, and a **gold "Rs." coin stack** → *video views → growth → money (PKR)*.
- **Wordmark:** "**View**" in deep navy with a green arrow forming the "V", and "**Earn**" in vivid green.
- **Tagline bar:** dark-navy pill with a gold border, white text, and gold word "**income.**"
- **Social platform icons** (TikTok, Instagram, YouTube, Facebook, X) float beside the play button.

**Brand personality:** trustworthy, modern, energetic, transparent, Pakistani-market friendly.

> **Brand asset rule:** Use the supplied logo as the **single source of truth**. Place the original high-resolution file(s) in `/public/brand/source/` (request a transparent **SVG** or PNG ≥ 2000 px wide from the owner). Never redraw or distort the logo; do not stretch, recolor outside the approved variants, or add effects that alter its shape.

---

## 2. LOGO ASSETS & WHERE TO USE THEM (EVERYWHERE)

### 2.1 Logo variants to create from the source

| Variant | Use |
|---|---|
| **Full logo** (symbol + wordmark + tagline bar) | Hero, loading splash, about page, emails header, print/share cards |
| **Horizontal logo** (symbol + "ViewEarn" wordmark, no tagline) | Website header/navbar, footer, auth pages, invoices |
| **Symbol only** (play button + arrow + gold swoosh) | Favicon, app icon, PWA icon, avatars, small UI, notification icon |
| **Wordmark only** | Compact headers, legal pages, receipts |
| **White / one-color version** | Dark backgrounds, video overlays, watermark |
| **Dark-mode version** | Navy "View" is invisible on navy — create a variant with white/light-blue "View" + green "Earn" |

> **Important icon rule:** The **favicon and app icons must use the symbol only** (play button + arrow). **Do NOT use the TikTok, Instagram, YouTube, Facebook, or X logos inside the favicon/app icon**, and use them elsewhere only as small, unmodified "supported platforms" icons with correct trademark attribution ("All trademarks belong to their respective owners"). Third-party logos must not imply endorsement or partnership.

### 2.2 Required favicon & icon set (generate all)

```
/public
  favicon.ico              (16, 32, 48 multi-size)
  favicon.svg              (scalable symbol; supports dark mode via prefers-color-scheme)
  favicon-16x16.png
  favicon-32x32.png
  apple-touch-icon.png     (180×180, solid background, no transparency)
  android-chrome-192x192.png
  android-chrome-512x512.png
  maskable-icon-512.png    (safe-zone padded for Android adaptive icons)
  safari-pinned-tab.svg    (monochrome)
  mstile-150x150.png
  og-image-en.png          (1200×630, full logo + tagline)
  og-image-ur.png          (1200×630, Urdu tagline)
  twitter-card.png         (1200×600)
  site.webmanifest
  browserconfig.xml
```

### 2.3 Head tags (Next.js `metadata` / `<head>`)

```html
<link rel="icon" href="/favicon.ico" sizes="any" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
<link rel="mask-icon" href="/safari-pinned-tab.svg" color="#0B2A6F" />
<meta name="theme-color" content="#0B2A6F" />
<meta name="msapplication-TileColor" content="#0B2A6F" />
<meta property="og:site_name" content="ViewEarn" />
<meta property="og:image" content="/og-image-en.png" />
<meta name="twitter:card" content="summary_large_image" />
```

```json
// site.webmanifest
{
  "name": "ViewEarn",
  "short_name": "ViewEarn",
  "description": "Turn social media views into income.",
  "start_url": "/?source=pwa",
  "display": "standalone",
  "background_color": "#F6F9FF",
  "theme_color": "#0B2A6F",
  "icons": [
    { "src": "/android-chrome-192x192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/android-chrome-512x512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/maskable-icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

### 2.3 Logo placement map — "logo all over the website"

| Location | Logo version | Notes |
|---|---|---|
| **Browser tab / bookmarks / history** | Symbol favicon | Provide `.ico`, `.svg`, PNGs; dark-mode favicon variant |
| **Home screen / PWA install icon** | Symbol on solid navy background | Include maskable icon + install prompt (PWA) |
| **Header / navbar** (public + member + admin) | Horizontal logo; symbol-only on mobile < 400px | Clickable → home; sticky header keeps logo visible |
| **Hero section** | Full logo or large animated symbol | See Section 5 |
| **Loading / splash screen** | Symbol with subtle pulse + progress | Show only on first load/PWA launch |
| **Auth pages** (login, register, OTP, reset) | Horizontal logo above form | Branded background |
| **Dashboard & admin sidebar** | Symbol (collapsed) / horizontal (expanded) | Admin shows small "Admin" badge |
| **Footer** | Horizontal logo (white version) + tagline | Copyright + trademark note |
| **Watermark** (subtle, 5–8% opacity) | Symbol | Empty states, hero background, certificate/receipt backgrounds |
| **Empty states / 404 / 500 / maintenance** | Symbol illustration | Friendly branded messages |
| **Email templates** (OTP, receipts, withdrawal, welcome) | Horizontal logo header | Hosted PNG (not SVG) for email-client support |
| **PDF/CSV/Excel reports, invoices, receipts** | Wordmark/horizontal logo | Include company details |
| **Social share cards (OG/Twitter)** | Full logo + tagline (EN/UR) | Dynamic OG images for campaigns |
| **Downloadable promo videos/images** | Optional small watermark/outro | Admin toggle; never cover content |
| **Push/in-app notifications** | Symbol | 96×96 monochrome badge for Android |
| **Referral/share cards** | Logo + member's referral code | Auto-generated shareable image |
| **Browser UI color** | `theme-color` navy | Matches logo |
| **Print stylesheet** | Black & white logo | For receipts/statements |

---

## 3. LOGO-COMPATIBLE COLOR SYSTEM & THEME

Redesign the whole interface so it feels like **one family with the logo**: deep navy + royal/electric blue + vivid green + gold.

> **Sample the exact hex values from the final logo file** (color picker) and update tokens. The values below are close estimates.

### 3.1 Design tokens

```css
:root {
  /* Brand */
  --ve-navy-900: #071B4D;   /* deepest navy (wordmark "View", tagline bar) */
  --ve-navy-700: #0B2A6F;   /* primary dark / theme-color */
  --ve-blue-600: #0A5CD6;   /* royal blue (play button) */
  --ve-blue-400: #2D8CFF;   /* electric blue highlight */
  --ve-blue-100: #E6F0FF;   /* light blue tint */
  --ve-green-600: #1FA32A;  /* growth green (wordmark "Earn", arrow) */
  --ve-green-500: #2EC13A;  /* bright green accent / money */
  --ve-green-100: #E7F8E9;
  --ve-gold-500: #F5B316;   /* coin / swoosh / "income." */
  --ve-gold-400: #FFC83D;
  --ve-gold-600: #D99100;

  /* Neutrals */
  --bg: #F6F9FF;
  --surface: #FFFFFF;
  --text: #0A1633;
  --muted: #5B6B8C;
  --border: #D9E3F5;

  /* Semantic */
  --success: var(--ve-green-600);
  --warning: var(--ve-gold-500);
  --danger: #E5484D;
  --info: var(--ve-blue-600);

  /* Gradients */
  --grad-brand: linear-gradient(135deg, var(--ve-navy-900) 0%, var(--ve-blue-600) 60%, var(--ve-blue-400) 100%);
  --grad-money: linear-gradient(135deg, var(--ve-green-600), var(--ve-green-500));
  --grad-gold:  linear-gradient(135deg, var(--ve-gold-600), var(--ve-gold-400));
}
```

### 3.2 Color usage rules

| Role | Color |
|---|---|
| Primary buttons, links, active nav | Royal/electric blue |
| **Money, earnings, success, "Earn" accents, positive growth** | Green |
| **Highlights, premium badges, "Lifetime" label, coin icons, key numbers, CTA glow** | Gold |
| Headers, footers, dark sections, text on light | Deep navy |
| Backgrounds | Very light blue-white; dark mode = deep navy surfaces |

- Maintain **WCAG AA contrast** (4.5:1 text). Gold text on white fails — use gold only for large text/icons/borders or on navy backgrounds; use dark navy text on gold buttons.
- Keep the **glassmorphism** from the main prompt (`.glass-card`), but tint with logo colors: translucent white over navy→blue gradient backgrounds, with subtle green/gold glows.
- **Dark mode:** navy-900 background, glass cards with `rgba(255,255,255,0.08)`, white "View" logo variant.
- Replace any prior generic palette with these tokens everywhere (charts, badges, buttons, status pills).

### 3.3 Chart palette (logo-matched)

Blue (views) · Green (earnings) · Gold (pending/bonus) · Navy (totals) · Light blue (comparison).

---

## 4. TYPOGRAPHY & ICONOGRAPHY

- Headings: bold, slightly italic-friendly geometric sans (e.g., **Poppins**, **Plus Jakarta Sans**, or **Montserrat**) to echo the logo's bold wordmark; body: **Inter**.
- Urdu: **Noto Nastaliq Urdu** (headings/body) + **Noto Naskh Arabic** for dense UI/tables; larger line-height.
- Money numbers: bold, tabular figures, green; "Rs." prefix styled in gold where appropriate.
- Icons: Lucide/Heroicons with rounded style matching the logo's soft 3D feel; add small 3D-style coin/arrow/play illustrations (SVG/Lottie) in the brand palette.
- Use the **rising arrow + play button** motif as a recurring graphic element (dividers, section accents, loaders).

---

## 5. HERO SECTION & ENGAGEMENT EFFECTS

### 5.1 Hero layout

- **Full-width hero** with navy→blue gradient mesh background, soft glow orbs in green and gold, and a subtle grid/dot pattern.
- **Left (RTL: right):** headline, subtitle, CTAs, trust badges.
- **Right (RTL: left):** animated brand visual — the **play-button symbol** with floating social icons, rising arrow, growth bars, and coin stack (built from the logo assets or recreated as layered SVG/Lottie), plus a floating **glass earnings card**.

**Headline:** `PROMOTE CONTENT. GENERATE VIEWS. EARN REAL MONEY.`
**Highlight chip (gold):** `Earn Rs. 5,000 for every 1 Million verified views*` (with asterisk → link to "How rewards are calculated")
**Buttons:** **Join ViewEarn — Rs. 1,000 One-Time** (primary, green/gold glow) · **Continue with Google** · **Member Login** (ghost)
**Trust badges:** "Verified views only" · "One-time lifetime membership" · "JazzCash • Easypaisa • Bank Transfer" · "Urdu & English"

### 5.2 Hero effects (implement tastefully)

1. **Animated gradient mesh / aurora background** (slow, CSS or canvas, 20–30s loop).
2. **Floating social icons** (TikTok, Instagram, YouTube, Facebook, X) gently bobbing with different delays; small, unmodified, with trademark note in footer.
3. **Rising arrow draw-on animation** (SVG stroke-dashoffset) that "grows" the growth bars one by one, then the coin stack drops in with a soft bounce.
4. **Count-up numbers** (views → Rs. earnings) triggered on load/in-view; e.g., `0 → 1,000,000 views` and `Rs. 0 → Rs. 5,000`.
5. **Live earning calculator** embedded in a glass card — slider updates reward instantly with smooth number tween.
6. **Parallax / mouse-tilt** on the hero visual (3D tilt, ≤ 8°) and glass cards; disabled on touch devices and for reduced motion.
7. **Shimmer/gloss sweep** on the primary CTA and on the gold "income." highlight.
8. **Sticky header** shrinks on scroll with glass blur; logo scales down smoothly.
9. **Scroll-reveal animations** (fade/slide-up, staggered) for How It Works steps, features, FAQs.
10. **Animated "How It Works" timeline** — 5 steps lighting up as you scroll: Join → Download → Post → Submit → Earn.
11. **Marquee strip** of supported platforms and payment methods (JazzCash, Easypaisa, Bank).
12. **Confetti/coin burst** micro-interaction on successful registration/payment and first payout (short, optional).
13. **Loading splash** with the symbol pulsing and arrow drawing (≤ 1.2s, skippable, first visit only).
14. **Page transitions** and hover lifts on cards (translateY −4px + glow).

### 5.3 Performance & accessibility guardrails

- Use **CSS/SVG/Lottie**; avoid heavy video/WebGL. Hero JS < 60 KB gzip; lazy-load below-fold effects.
- Hero LCP element = optimized image/SVG (no animation blocking LCP); target **LCP < 2.5s on mid-range Android over 4G**.
- Respect `prefers-reduced-motion`: replace animations with static states.
- Limit `backdrop-filter` to few elements; provide solid fallback for low-end devices.
- All animations ≤ 300ms for UI feedback; ambient loops are slow and pausable.
- Don't rely on motion to convey meaning; keep text readable (contrast over gradients).

### 5.4 Sample hero CSS (starter)

```css
.hero {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(60% 50% at 80% 20%, rgba(45,140,255,.45), transparent 60%),
    radial-gradient(40% 40% at 15% 80%, rgba(46,193,58,.28), transparent 60%),
    radial-gradient(30% 30% at 60% 90%, rgba(245,179,22,.22), transparent 60%),
    linear-gradient(160deg, #071B4D 0%, #0B2A6F 55%, #0A5CD6 100%);
  color: #fff;
}
.cta-primary {
  background: linear-gradient(135deg, #1FA32A, #2EC13A);
  color: #fff; border-radius: 14px; padding: 14px 24px; font-weight: 700;
  box-shadow: 0 8px 24px rgba(46,193,58,.45), 0 0 0 2px rgba(245,179,22,.5) inset;
  position: relative; overflow: hidden; transition: transform .2s ease, box-shadow .2s ease;
}
.cta-primary:hover { transform: translateY(-2px); }
.cta-primary::after { /* shimmer */
  content:''; position:absolute; inset:0; transform: translateX(-120%);
  background: linear-gradient(100deg, transparent, rgba(255,255,255,.45), transparent);
  animation: shimmer 3.2s infinite;
}
@keyframes shimmer { to { transform: translateX(120%); } }
.float { animation: float 6s ease-in-out infinite; }
@keyframes float { 50% { transform: translateY(-10px) rotate(2deg); } }
@media (prefers-reduced-motion: reduce) {
  .float, .cta-primary::after { animation: none; }
}
```

(Use the `.glass-card` class from the main prompt for hero cards; tint borders with brand colors.)

---

## 6. MAKING THE WEBSITE MORE ENGAGING

- **Progress & gamification:** onboarding checklist with progress ring; badges (First Post, 100K Views, 1M Views, Top Promoter); monthly leaderboard (opt-in, show first name/ID only).
- **Milestone celebrations** with coin animation when balance crosses thresholds.
- **Personalized dashboard greeting** (Urdu/English) and next-best-action card.
- **Social proof:** live counters for *real, verified* totals only (members, views verified, payouts processed) — hidden until real data exists; never fake numbers.
- **Short tutorial videos** (EN/UR) embedded in How It Works and dashboard.
- **Smart notifications:** approved post, new campaign, payout paid, milestone reached.
- **WhatsApp share buttons** for referral links and campaigns.
- **PWA install prompt** ("Add ViewEarn to your home screen") with the app icon.
- **Micro-copy that guides:** friendly empty states, helpful tooltips, clear errors.
- **Dark/light toggle** and language switcher (EN | اردو) always visible.

---

## 7. NEW MEMBER REGISTRATION FEE (Rs. 1,000 LIFETIME)

### 7.1 Business rule (replaces "registration is free")

- Every **new member** pays a **one-time registration/membership fee of Rs. 1,000 (PKR)**, valid for the **lifetime of their ViewEarn account**, as long as the account remains in good standing and the platform operates.
- **Admin-configurable:** fee amount, currency, on/off switch, promo/discount codes, per-country pricing, and refund window — default **Rs. 1,000**.
- **No recurring/renewal fees.** Clearly state "One-time payment. No monthly fees." — only if true.
- Fee is **not** an investment, deposit, or earnings guarantee. It pays for **account activation, access to the Promotion Center, verification, support, and platform services**.
- **Existing/demo members** can be grandfathered via admin flag (`fee_waived = true`) with a reason logged.

### 7.2 What "lifetime" means (must appear in Terms)

- Valid for the account's lifetime; **non-transferable** and **non-resalable**.
- Can be **revoked without refund** for fraud, fake views, policy violations, or duplicate accounts.
- If the platform permanently shuts down, define the notice period and any pro-rata refund policy.
- Lost access recovery via verified identity.

### 7.3 Member states

`registered (unpaid)` → `fee_pending` → `fee_paid / active` → `suspended` / `banned`

- **Unpaid members** may create an account, verify email/phone, and see the public campaign overview, **but cannot download promotional assets, submit posts, earn, or withdraw** until the fee is paid and confirmed.
- Show a persistent, friendly **"Activate your account — Rs. 1,000 one-time"** banner/card (gold accent) in the dashboard.

### 7.4 Pricing display (be transparent)

- Show the fee **before** registration starts (hero, pricing section, register page, FAQ) — no hidden costs.
- Add a **"What do I get?"** list: Promotion Center access · Campaign submissions · Verified-view earnings · Wallet & withdrawals · Referral program · Urdu/English support.
- Add **"How does ViewEarn make money?"** transparency note: advertisers pay for verified promotional reach; members receive a share of campaign charge as shown in the rate table.
- Show an **honest earnings disclaimer** next to the fee (see Section 11).

---

## 8. MEMBERSHIP PAYMENT FLOW & ADMIN CONTROLS

### 8.1 Member flow

```
Sign up (Email or Google) → Verify email/phone (OTP) → Complete profile
→ "Activate Membership — Rs. 1,000" → Choose payment method
→ Pay → Confirmation (auto or admin-verified) → Account activated
→ Welcome + onboarding checklist + receipt (PDF/email)
```

### 8.2 Payment methods

Preferred: **an integrated Pakistani payment gateway** (e.g., JazzCash Merchant, Easypaisa Merchant, or an aggregator such as Safepay/PayFast, cards via the gateway) with **webhooks** for automatic confirmation.

Fallback (admin-verified): manual payment to official JazzCash / Easypaisa / Bank account → member enters **transaction ID, sender number/name, amount, date, and uploads screenshot** → status **Under Review** → admin approves/rejects.

### 8.3 Rules

- **Server-side verification only:** account activates only after the gateway webhook is verified (signature check) or an admin approves. Never trust client-side "payment success".
- **Idempotent** payment records (unique `gateway_txn_id`); prevent double activation or duplicate charges.
- Detect **reused transaction IDs/screenshots** and mismatched amounts (must equal configured fee).
- Issue a **receipt/invoice** with unique number, date, amount, method, member ID (PDF + email), including taxes if applicable.
- **Refund policy** (admin-configurable): e.g., full refund within X days **only if** the member has not downloaded assets or submitted posts; show it clearly. Refunds recorded as ledger entries.
- Support **failed/pending payment retry**, payment-timeout handling, and "I paid but not activated" support flow.
- Payment events appear in the **admin audit log** and financial reports (separate revenue stream: *Membership Fees*).
- Membership fees are **platform revenue** and are **never** mixed into member wallets or the campaign budget ledger.

### 8.4 Admin panel additions

- **Membership Fee Settings:** amount, on/off, discounts/promo codes, grandfathering, refund window.
- **Membership Payments table:** filters by status/method/date; approve/reject manual payments; view proof; mark refunded; export Excel/CSV.
- **Unpaid members list** with reminder email/WhatsApp tool.
- **Revenue report:** membership fee income vs. campaign margin income.
- **Fraud checks view:** duplicate transaction IDs, repeated failed payments, same device/phone across accounts.

### 8.5 Referral interaction (see Section 11 warning)

Referral bonuses are **admin-configurable**. Recommended safe default: referral rewards are **not paid merely for signing someone up**; they are paid as a **small share of the platform margin on the referred member's genuine, verified campaign activity**, with a **single level only** (no multi-level payouts). Any bonus tied to membership fees requires legal review before launch.

---

## 9. CONTINUE WITH GOOGLE (OAUTH LOGIN)

### 9.1 Requirements

- Add a **"Continue with Google"** button on **Login** and **Registration** pages (and hero CTA), using the official Google branding guidelines (don't alter the Google "G" logo; follow button style rules).
- Implement **OAuth 2.0 / OpenID Connect (Authorization Code flow with PKCE)** via **Supabase Auth** or **Auth.js**.
- Scopes: only `openid email profile` (minimum necessary).
- Show a clear note: *"We only receive your name, email, and profile photo."*
- Email/password login remains available; users can **link** Google to an existing account (same verified email) via a confirmed flow — never auto-merge without verifying ownership.

### 9.2 Behavior

- **First-time Google sign-in:** create the account with `email_verified` from Google, then require the **extra profile step** (mobile number with OTP, WhatsApp, city/country, payment preference, social links, referral code) and then the **Rs. 1,000 membership payment** before activation.
- **Returning user:** log straight into the dashboard (or to the payment step if unpaid).
- A Google login **does not bypass** phone OTP, fee payment, admin approval, withdrawal OTP/2FA, or fraud checks.
- Support **Google One Tap** (optional) on desktop/Android Chrome; hide gracefully when unsupported.
- Provide **"Disconnect Google"** in Profile Settings (only if a password or another login method is set).
- Handle errors clearly (cancelled consent, unverified email, blocked popups, account already linked).
- Urdu/English labels: **"Google کے ساتھ جاری رکھیں"** / **"Continue with Google"**.

### 9.3 Setup checklist

- Google Cloud project → OAuth consent screen (app name **ViewEarn**, logo, support email, privacy policy & terms URLs, authorized domains).
- OAuth Client ID (Web): authorized JavaScript origins + redirect URIs for production, staging, and local; **separate credentials per environment**.
- Store client ID/secret in environment variables; never expose the secret client-side.
- Complete Google's app verification if requesting beyond basic scopes (not required for basic profile/email).

---

## 10. SECURITY FOR PAYMENTS & SOCIAL LOGIN

- **Webhook security:** verify gateway signatures, restrict by IP where supported, log raw payloads, replay protection with timestamps/nonces.
- **Amount tamper protection:** fee amount is read from server settings, never from the client.
- **OAuth security:** use `state` + PKCE, validate ID token (`iss`, `aud`, `exp`, `email_verified`), strict redirect URI allow-list, protect against account takeover via email-claim mismatch.
- **Account-linking safety:** require re-authentication or email confirmation before linking Google to an existing account.
- **Duplicate-account prevention:** one phone number, one payout account, and one device/IP cluster limits; flag multi-account fee abuse.
- **PCI scope:** never store card data; rely on hosted gateway pages/tokens.
- **Rate limiting & CAPTCHA** on registration, OTP, payment submission, and Google callback endpoints.
- **Encrypted storage** of payment references and payout numbers; mask in UI.
- **Audit logging** for fee changes, payment approvals, refunds, and Google link/unlink events.
- All other security controls from the main prompt (RBAC, RLS, CSP, CSRF, secure uploads, ledger integrity) still apply.

---

## 11. LEGAL, COMPLIANCE & HONEST MARKETING

> **This is an important risk area.** A paid joining fee combined with earnings and referral rewards can resemble a **pyramid/Ponzi/"task scam" scheme** in regulators' eyes and in public perception. Build the product so it is clearly **not** one, and **get legal advice in Pakistan before launch** (consumer protection, SECP, FIA/NCCIA cybercrime, FBR tax, State Bank/payment-gateway rules). This prompt is not legal advice.

**Safeguards to build in**

1. **Income comes from real advertisers**, not from new members' fees. Maintain proof: advertiser contracts, invoices, campaign budgets. Member payouts must be funded by campaign charges per the rate table.
2. **No earnings guarantees.** Never say "guaranteed income", "easy money", "get rich", or imply the Rs. 1,000 fee will be recovered. Use: *"Earnings depend on verified views and available campaigns. Rewards are not guaranteed."*
3. **Show the fee and rules upfront** (Section 7.4) with a clear Terms acceptance checkbox and link to the refund policy.
4. **Referral program limits:** single-level only; no payments simply for recruiting; cap abuse; document that rewards are for genuine verified activity.
5. **Genuine proof only:** real payout proofs/testimonials with consent; **never fabricate** screenshots, counters, or reviews.
6. **Transparent calculations** and ledger so members can audit how rewards were computed.
7. **Fair refund & dispute process** and responsive support (WhatsApp/email/ticket).
8. **Taxes & invoices:** configure tax handling for membership fees as advised by an accountant; issue compliant receipts.
9. **Data protection:** privacy policy covering Google login data, payment records, and retention.
10. **Platform compliance:** don't encourage view-botting/spam; require sponsored-content disclosures where applicable; use third-party logos only as allowed.
11. **Terms of Service sections to add:** membership fee & "lifetime" definition, non-transferability, refund policy, account termination, earnings disclaimer, fraud policy, platform changes/closure.

---

## 12. DATABASE & BACKEND CHANGES

New/updated tables:

| Table | Key fields |
|---|---|
| `membership_settings` | fee_amount (NUMERIC), currency, enabled, refund_window_days, updated_by |
| `membership_payments` | id, user_id, amount, method, gateway, gateway_txn_id (UNIQUE), status (`pending/paid/rejected/refunded`), proof_url, payer_name, payer_account, verified_by, verified_at, receipt_no |
| `membership_receipts` | receipt_no, user_id, pdf_url, issued_at |
| `promo_codes` | code, discount_type/value, usage_limit, expires_at |
| `auth_identities` | user_id, provider (`password/google`), provider_user_id, email, linked_at |
| `users` (update) | `membership_status` (`unpaid/pending/active/suspended/banned`), `membership_paid_at`, `fee_waived`, `fee_waived_reason`, `auth_provider` |
| `brand_assets` (optional) | variant, file_url, format, size — admin-managed logo set |
| `audit_logs` | extend with fee/payment/OAuth events |

Backend rules:

- Gate **asset download, submission, earning, and withdrawal** APIs behind `membership_status = 'active'` (server-side + RLS).
- Activate membership inside a **DB transaction** after verified payment; insert ledger record in the *Revenue* ledger (not member wallets).
- Generate receipts and emails after activation; retry-safe background jobs.

---

## 13. UI COPY (ENGLISH + URDU)

| Key | English | اردو |
|---|---|---|
| `brand.tagline` | Turn social media views into income. | سوشل میڈیا ویوز کو آمدنی میں بدلیں۔ |
| `cta.join_fee` | Join ViewEarn — Rs. 1,000 One-Time | ویو ارن میں شامل ہوں — صرف ایک بار Rs. 1,000 |
| `cta.google` | Continue with Google | Google کے ساتھ جاری رکھیں |
| `fee.note` | One-time lifetime membership. No monthly fees. | ایک بار کی لائف ٹائم ممبرشپ۔ کوئی ماہانہ فیس نہیں۔ |
| `fee.activate` | Activate your account to start earning | کمائی شروع کرنے کے لیے اپنا اکاؤنٹ فعال کریں |
| `fee.disclaimer` | Earnings depend on verified views and available campaigns. Rewards are not guaranteed. | آمدنی تصدیق شدہ ویوز اور دستیاب مہمات پر منحصر ہے۔ انعام کی ضمانت نہیں۔ |
| `pay.pending` | Payment under review | ادائیگی زیرِ جائزہ ہے |
| `pay.success` | Membership activated! Welcome to ViewEarn. | ممبرشپ فعال ہو گئی! ویو ارن میں خوش آمدید۔ |
| `pay.id_help` | Enter the transaction ID from your JazzCash/Easypaisa/bank receipt. | اپنی جاز کیش/ایزی پیسہ/بینک رسید سے ٹرانزیکشن آئی ڈی درج کریں۔ |

Have a native Urdu speaker review all translations.

---

## 14. CONFLICTS TO UPDATE IN EARLIER PROMPTS

| Earlier statement | Update to |
|---|---|
| Main prompt §3 & §17: "Registration is free unless the administrator configures otherwise" | Registration requires a **one-time Rs. 1,000 lifetime membership fee** (admin-configurable); earning features unlock after payment |
| Main prompt §13 hero buttons | Add fee-aware CTA + **Continue with Google** |
| Main prompt §14 palette (navy/white/electric blue/emerald) | Extend with logo **green and gold**; use tokens in Section 3 |
| Main prompt §3 auth | Add Google OAuth + account linking |
| Main prompt §10 admin features | Add membership fee settings, payments, refunds, revenue reports |
| SEO prompt: "Free to join" in metadata/CTAs | Replace with **"One-time Rs. 1,000 lifetime membership"**; update FAQ/schema/OG text; never describe as "free" |
| SEO prompt: brand name placeholders | Use **ViewEarn** in Organization schema, titles, OG images, `llms.txt` |
| Main prompt: social platform icons on site | Use only as small "supported platforms" icons with trademark note; not in favicon/app icon |

---

## 15. TESTING & ACCEPTANCE CHECKLIST

**Branding**
- [ ] Logo variants (full, horizontal, symbol, wordmark, white, dark-mode) created from the supplied file without distortion
- [ ] Favicon shows in Chrome, Safari, Firefox, Edge (desktop + mobile); `.ico`, `.svg`, Apple touch, Android, maskable icons all present and correct
- [ ] PWA installs with the ViewEarn icon, name, and theme color
- [ ] Logo appears in header, hero, auth pages, dashboard, admin, footer, emails, receipts, reports, OG cards, 404/500
- [ ] All UI colors use the logo-compatible tokens; contrast passes WCAG AA; dark mode logo is legible
- [ ] Social-network logos are not used in favicon/app icons

**Hero & engagement**
- [ ] Hero animations smooth at 60fps on mid-range Android; LCP < 2.5s; reduced-motion respected
- [ ] Calculator, count-ups, scroll reveals, shimmer CTA, floating icons work in EN and UR (RTL)
- [ ] Onboarding checklist, badges, notifications, PWA prompt function correctly

**Membership fee**
- [ ] Fee displayed (EN/UR) on hero, register page, FAQ, and terms before signup
- [ ] Unpaid users are blocked server-side from downloads, submissions, earnings, and withdrawals
- [ ] Gateway webhook (signature verified) activates membership exactly once; duplicate/replayed webhooks do nothing
- [ ] Manual payment proof flow works: submit → under review → approve/reject; duplicate txn ID blocked
- [ ] Receipts generated (PDF + email); refunds recorded in ledger; revenue report correct
- [ ] Fee amount cannot be tampered with from the client

**Google login**
- [ ] "Continue with Google" works on login and registration (desktop + mobile), PKCE/state validated
- [ ] New Google users are routed through phone OTP + profile + fee payment before activation
- [ ] Account linking requires verification; unlink works only when another login method exists
- [ ] Errors (cancel, unverified email, popup blocked) show friendly EN/UR messages

**Compliance & security**
- [ ] No "free", "guaranteed income", or fake proof anywhere in UI, SEO, schema, or emails
- [ ] Terms, Privacy, Refund policy updated; legal review completed
- [ ] Referral rules enforced (single level, no pay for sign-up alone)
- [ ] Pen-test checklist from the main prompt passed (RBAC/RLS, IDOR, CSRF, XSS, SSRF, rate limits, upload abuse)

---

**OBJECTIVE:** Deliver a polished, logo-consistent **ViewEarn** platform — instantly recognizable in every tab, app icon, email, and page — with an engaging animated hero, a transparent one-time Rs. 1,000 lifetime membership, seamless Google sign-in, and honest, secure, legally careful operations that build long-term trust with Pakistani members and advertisers.
