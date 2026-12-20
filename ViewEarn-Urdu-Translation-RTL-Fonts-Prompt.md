# VIEWEARN — COMPLETE EASY-URDU CONVERSION, RTL ALIGNMENT & URDU FONTS MASTER PROMPT

> **Role:** Act as a senior localization engineer, native-level Urdu UX writer, RTL (right-to-left) front-end specialist, typography engineer, and QA lead.
>
> **Mission:** Make **every part of the ViewEarn platform** (public website, member area, admin panel, emails, notifications, PDFs, error messages, SEO tags) available in **simple, everyday (easy) Urdu** with one click, with **perfect right-to-left alignment** and **clean, readable Urdu fonts** on all devices.

> **Companion documents:** This prompt **overrides and completes** the language section (§16) of the main platform prompt and extends the Branding, SEO and Admin prompts. Where they conflict, this prompt wins.

---

## TABLE OF CONTENTS

1. Goals & Scope ("Translate Everything")
2. Language Switcher & Behavior
3. Easy-Urdu Writing Style Guide
4. Glossary of Key Terms (Easy Urdu)
5. i18n Architecture & Translation Workflow
6. RTL Layout & Alignment Rules (Fix Everything)
7. Urdu Fonts & Typography
8. Component-by-Component RTL Fixes
9. Numbers, Currency, Dates, Mixed-Direction Text
10. Brand, Logo & Hero in Urdu
11. Forms, Validation, OTP, Emails, PDFs & Notifications
12. Admin Panel in Urdu
13. SEO for Urdu Pages
14. Performance, Accessibility & Compatibility
15. Common Urdu/RTL Bugs to Prevent
16. Testing Matrix & Acceptance Checklist

---

## 1. GOALS & SCOPE ("TRANSLATE EVERYTHING")

**Goal:** A person who reads only Urdu can register, download videos, submit posts, check earnings, and withdraw without needing English.

**Everything must be translatable:**

- All public pages: Home, How It Works, Calculator, Campaigns, FAQ, About, Contact, Terms, Privacy, Refund policy, Blog.
- Member area: Dashboard, Promotion Center, Submit Post, My Submissions, Earnings, Wallet, Payouts, Referrals, Profile, Help.
- **Admin panel** (Section 12).
- Buttons, menus, tooltips, placeholders, labels, table headers, filters, empty states, toasts, modals, confirmation dialogs.
- Validation and server error messages, status names, notification texts.
- Emails (OTP, welcome, receipt, payout, password reset), PDF receipts/statements, CSV/Excel report headers.
- Campaign content (title, description, instructions) — admin enters **English + Urdu**.
- SEO: titles, meta descriptions, OG/Twitter text, alt text, schema.org text, sitemap, `llms.txt`.
- Legal pages (reviewed by a person, not machine-only).

**Rule:** **No hard-coded English strings in components.** Every visible string must come from translation files. A missing Urdu string must **fall back to English** and be logged in an admin "Missing translations" report.

---

## 2. LANGUAGE SWITCHER & BEHAVIOR

- Visible **EN | اردو** switcher in: header (desktop + mobile), mobile menu, footer, login/register pages, member dashboard top bar, admin top bar, and first-visit banner.
- Label the Urdu option in Urdu script ("**اردو**") and English as "**English**" so people find it easily.
- **One click** converts the whole page instantly (no full reload if possible; URL changes to `/ur/...`).
- **Remember the choice:** cookie + saved in the user profile; default = saved choice → browser language → English. Never force-redirect by IP; show a friendly suggestion banner instead (*"اردو میں دیکھیں؟"*).
- Switching keeps the user on the **same page** (e.g., `/en/wallet` ↔ `/ur/wallet`), preserving filters and form data where possible.
- Switcher is a crawlable `<a href>` link (SEO) with `hreflang` and `lang` attributes.
- Optional toggle: **"Urdu digits (۰۱۲۳)" vs "Normal digits (0123)"** — default **normal digits** for money/IDs (see Section 9).
- Add a **font-size control** (A− / A+) for readability, remembered per user.

---

## 3. EASY-URDU WRITING STYLE GUIDE

**Target reader:** a regular Pakistani smartphone user with basic education. Write like a **helpful friend on WhatsApp**, not like a legal notice.

**Rules**

1. **Short sentences** (10–15 words). One idea per sentence.
2. **Everyday words** over heavy/literary Persian-Arabic words.
   - Prefer: "کمائی" over "آمدنی/حاصلات" in UI; "پیسے" in friendly text; "رقم" for amounts.
   - Prefer: "شروع کریں" over "آغاز کیجیے"; "بھیجیں" over "ارسال کریں" (use whichever is simplest and consistent).
3. **Direct, polite "آپ"** form; use commands in simple form on buttons ("جمع کریں", "ڈاؤن لوڈ کریں").
4. **Keep common English tech words in Urdu script** when people already say them: ویڈیو، لنک، پاس ورڈ، او ٹی پی، ڈاؤن لوڈ، اکاؤنٹ، لاگ اِن، پروفائل، ریفرل، بیلنس — **instead of awkward literal translations**.
5. **Consistent terms:** use the glossary (Section 4) everywhere; never translate the same word two different ways.
6. **Numbers & money:** "Rs. 5,000" shown as **"5,000 روپے"** (or "Rs. 5,000" in tables) — keep consistent per context.
7. **Friendly error messages:** say what happened + what to do. ❌ "Invalid input" → ✅ "لنک درست نہیں ہے۔ پورا لنک پیسٹ کریں (https:// سے شروع ہو)۔"
8. **Avoid:** word-for-word machine translation, very formal legal Urdu in UI, mixed Hindi words, and long paragraphs. For legal pages: accurate but plain; add a short **"آسان خلاصہ"** (easy summary) box on top.
9. **Honest wording:** never translate earnings text as a guarantee. Keep the disclaimer: *"آمدنی تصدیق شدہ ویوز اور دستیاب مہمات پر منحصر ہے۔ انعام کی ضمانت نہیں۔"*
10. **Tone by area:** warm in onboarding/hero, precise in money/legal, calm in errors.
11. **Native review required:** every translation reviewed by a native Urdu speaker before launch; avoid shipping raw machine translation.

---

## 4. GLOSSARY OF KEY TERMS (EASY URDU)

> Starter glossary — the native reviewer may refine. Store as `glossary.json` and reuse in all translations.

| English | Easy Urdu |
|---|---|
| ViewEarn (brand) | ویو ارن *(brand name written "ViewEarn" in logo; Urdu text may use ویو ارن)* |
| Turn social media views into income. | سوشل میڈیا ویوز کو آمدنی میں بدلیں۔ |
| Promoter | پروموٹر |
| Member | ممبر |
| Register / Sign up | رجسٹر کریں |
| Login | لاگ اِن |
| Logout | لاگ آؤٹ |
| Continue with Google | Google کے ساتھ جاری رکھیں |
| Password | پاس ورڈ |
| Forgot password | پاس ورڈ بھول گئے؟ |
| Change password | پاس ورڈ تبدیل کریں |
| OTP code | او ٹی پی کوڈ |
| Dashboard | ڈیش بورڈ |
| Promotion Center | پروموشن سینٹر |
| Campaign | مہم |
| Active campaigns | چلتی ہوئی مہمات |
| Download video | ویڈیو ڈاؤن لوڈ کریں |
| Caption & hashtags | کیپشن اور ہیش ٹیگ |
| Copy | کاپی کریں |
| Submit your post | اپنی پوسٹ جمع کروائیں |
| Post link (URL) | پوسٹ کا لنک |
| Screenshot | اسکرین شاٹ |
| Views | ویوز |
| Verified views | تصدیق شدہ ویوز |
| Under review | زیرِ جائزہ |
| Approved | منظور شدہ |
| Rejected | مسترد |
| Need more information | مزید معلومات درکار ہیں |
| Earnings | کمائی |
| Total earnings | کل کمائی |
| Pending earnings | زیرِ التواء کمائی |
| Approved earnings | منظور شدہ کمائی |
| Wallet | والٹ |
| Available balance | دستیاب رقم |
| Payout | ادائیگی |
| Next payout date | اگلی ادائیگی کی تاریخ |
| Minimum payout amount | کم از کم ادائیگی کی رقم |
| Paid | ادا کر دیا گیا |
| Processing | کارروائی جاری ہے |
| Pending | انتظار میں |
| On hold | روکی گئی |
| Transaction ID | ٹرانزیکشن آئی ڈی |
| Payment method | ادائیگی کا طریقہ |
| JazzCash / Easypaisa / Bank transfer | جاز کیش / ایزی پیسہ / بینک ٹرانسفر |
| Account holder name | اکاؤنٹ ہولڈر کا نام |
| Account number | اکاؤنٹ نمبر |
| Referral link | ریفرل لنک |
| Invite friends | دوستوں کو دعوت دیں |
| Membership fee (one-time) | ممبرشپ فیس (ایک بار) |
| Lifetime membership | لائف ٹائم ممبرشپ |
| Activate account | اکاؤنٹ فعال کریں |
| Receipt | رسید |
| Profile settings | پروفائل کی ترتیبات |
| Help & Support | مدد اور سپورٹ |
| Terms & Conditions | شرائط و ضوابط |
| Privacy Policy | پرائیویسی پالیسی |
| Save | محفوظ کریں |
| Cancel | منسوخ کریں |
| Next / Back | آگے / پیچھے |
| Search / Filter | تلاش کریں / فلٹر |
| Download report | رپورٹ ڈاؤن لوڈ کریں |
| Admin | ایڈمن |
| Suspend / Ban | معطل کریں / پابندی لگائیں |
| Hold / Resume / Stop campaign | مہم روکیں / دوبارہ شروع کریں / بند کریں |
| Target views reached | ہدف کے ویوز مکمل ہو گئے |
| Budget finished | بجٹ ختم ہو گیا |
| Ledger | لیجر (حساب کتاب) |

---

## 5. i18N ARCHITECTURE & TRANSLATION WORKFLOW

- Library: **next-intl** (or next-i18next) with locales `en` and `ur`; routes `/en/...` and `/ur/...`.
- Files: `messages/en.json`, `messages/ur.json` organized by namespace (`common`, `nav`, `home`, `auth`, `dashboard`, `campaigns`, `submit`, `wallet`, `payouts`, `referrals`, `admin`, `errors`, `emails`, `legal`, `seo`).
- Use **ICU message format** for plurals and variables: `"{count, plural, one {# ویو} other {# ویوز}}"`, `"آپ نے {amount} روپے کمائے"`. Never concatenate strings to build sentences (Urdu word order differs).
- **Content in the database** (campaigns, FAQs, pages): `*_en` and `*_ur` fields (or translation tables); admin editor shows both side-by-side with a "Missing Urdu" warning and character counters.
- **CI checks:** (a) fail the build if any key exists in `en.json` but not in `ur.json`; (b) lint for hard-coded strings; (c) detect untranslated Latin text inside Urdu files (allow brand/URL/code exceptions).
- **Translation workflow:** draft (human or AI-assisted) → **native Urdu reviewer** edit → glossary check → screenshot review in RTL → publish. Keep a change log.
- **Admin "Translations" screen:** search keys, edit Urdu text live, see where each string appears, export/import for the reviewer.
- Store Urdu text as **UTF-8**; database collation supports Urdu; normalize Urdu characters (use Urdu **ی ک ہ ے** forms, not Arabic **ي ك ة**) in the translation linter.

---

## 6. RTL LAYOUT & ALIGNMENT RULES (FIX EVERYTHING)

**Foundation**

```html
<html lang="ur" dir="rtl">
```

- Set `lang` and `dir` on `<html>` from the locale; never rely on CSS `direction` hacks alone.
- Use **CSS logical properties** everywhere instead of left/right:

| Avoid | Use |
|---|---|
| `margin-left / right` | `margin-inline-start / end` |
| `padding-left / right` | `padding-inline-start / end` |
| `left: 0` / `right: 0` | `inset-inline-start: 0` / `inset-inline-end: 0` |
| `text-align: left` | `text-align: start` |
| `border-left` | `border-inline-start` |
| `float: left` | `float: inline-start` (or use flex/grid) |
| `border-radius: 8px 0 0 8px` | `border-start-start-radius`, `border-end-start-radius` … |

- **Tailwind:** use `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`, and the `rtl:` / `ltr:` variants for exceptions. Run a lint rule that bans `ml-/mr-/pl-/pr-/left-/right-/text-left/text-right` in components.
- **Flexbox/Grid** flip automatically with `dir`; do not use `row-reverse` to fake RTL.
- **Don't** mirror everything blindly — see "what NOT to mirror" below.

**Must be mirrored in RTL**

- Page layout (sidebar moves to the **right**), navigation order, breadcrumbs, step wizards/progress bars (progress fills right→left), timelines, tabs order, table column order, pagination arrows (← → swap), "Next/Back" icons, chevrons/arrows indicating direction, slide-in drawers, dropdown alignment, toast position, text inputs' text alignment, checkbox/radio label side, search icon position, close (×) button position, carousel direction.

**Must NOT be mirrored**

- The **ViewEarn logo** and wordmark, brand images, photos, video players/controls (play button, timeline), charts' time axis (time still runs left→right unless using Urdu chart conventions — keep axis consistent and labeled), phone numbers, URLs, email addresses, code, numbers, social-media icons, currency symbols' internal shape, clocks.

**Alignment checklist (every screen)**

- Text aligned to the **right (start)**; headings, labels, helper text, error messages aligned consistently.
- Icons sit on the correct side of labels (icon **after** text in LTR → icon **before** text visually in RTL via logical spacing).
- Form labels on the right of inputs when inline; placeholders right-aligned; **number, phone, email, URL inputs stay LTR** (`dir="ltr"` with `text-align: right` optional for consistency) so digits/links don't scramble.
- Buttons with icons: spacing via `gap` (not margins on one side).
- Cards, badges, status pills, avatars: avatar at the **start** (right) of names.
- Tables: first column on the right; sticky columns switch sides; horizontal scroll starts from the right; numeric columns align consistently (**end** side) with tabular figures.
- Absolutely positioned elements (badges, ribbons, tooltips, dropdowns) use `inset-inline-*`.
- Hero decorative visuals mirror position (text on right, visual on left) while the logo/icons themselves aren't flipped.

---

## 7. URDU FONTS & TYPOGRAPHY

### 7.1 Font choices

| Use | Font | Notes |
|---|---|---|
| **Headings & body (primary, traditional look)** | **Noto Nastaliq Urdu** | Beautiful and familiar; tall vertical shapes need extra line-height |
| **Dense UI (tables, forms, buttons, admin, small text, charts)** | **Noto Naskh Arabic** (or **Vazirmatn / Scheherazade New** as fallbacks) | Cleaner at small sizes, avoids clipping |
| **Optional display** | **Jameel Noori Nastaleeq** (if licensed) | Only if license allows web use |
| **English text inside Urdu pages** | Same as site English font (Inter / Poppins) | Set per-language `font-family` stack |

> **Practical rule:** Use **Nastaliq for headings, hero, marketing text, and long reading**; use **Naskh for UI controls, tables, numbers-heavy screens, and anything under ~15px**, because Nastaliq at small sizes becomes hard to read.

### 7.2 Loading & performance

- **Self-host** fonts (WOFF2), **subset** to Urdu + Arabic-script + Latin + digits + punctuation; preload the critical weight; `font-display: swap`.
- Provide a good **fallback stack** so there's no broken glyph/box:

```css
:root[lang="ur"] {
  --font-urdu-display: "Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", "Noto Naskh Arabic", "Segoe UI", Tahoma, serif;
  --font-urdu-ui: "Noto Naskh Arabic", "Vazirmatn", "Segoe UI", Tahoma, Arial, sans-serif;
}
```

- Limit weights (Regular 400 + Bold 700) to protect load speed on slow mobile networks.
- Use `size-adjust` / `ascent-override` on the fallback to avoid layout shift (CLS).

### 7.3 Typography rules for Urdu

```css
:root[lang="ur"] body {
  font-family: var(--font-urdu-ui);
  font-size: 1.0625rem;        /* 17px base; Urdu needs slightly larger size */
  line-height: 1.9;            /* Naskh body */
  letter-spacing: 0;           /* NEVER add letter-spacing to Urdu: it breaks letter joining */
  word-spacing: 0.05em;
  text-transform: none;        /* no uppercase/lowercase transforms */
  font-style: normal;          /* NO italic or oblique for Urdu (fake italics break shapes) */
  font-synthesis: none;        /* don't fake bold/italic */
  text-rendering: optimizeLegibility;
}
:root[lang="ur"] h1, :root[lang="ur"] h2, :root[lang="ur"] h3, .hero-title-ur {
  font-family: var(--font-urdu-display);
  line-height: 2.1;            /* Nastaliq: prevents clipping of ascenders/descenders */
  padding-block: 0.2em;        /* extra vertical room */
  overflow: visible;
}
:root[lang="ur"] h1 { font-size: clamp(2rem, 5vw, 3.5rem); }
:root[lang="ur"] .btn, :root[lang="ur"] input, :root[lang="ur"] th, :root[lang="ur"] td, :root[lang="ur"] small {
  font-family: var(--font-urdu-ui);
  line-height: 1.7;
}
```

**Specific rules**

- **No `letter-spacing`, no `text-transform: uppercase`, no italic** on Urdu (any class, e.g., Tailwind `tracking-*`, `uppercase`, `italic` must be disabled under `[lang="ur"]`).
- **No `text-overflow` clipping** of Nastaliq: avoid `overflow: hidden` with tight `height`; use `min-height` and padding; avoid `line-clamp` cutting descenders (add `padding-block`).
- Buttons/inputs/badges need **extra vertical padding** in Urdu so text isn't cut or off-center; use `min-height` instead of fixed `height`.
- Use `text-wrap: pretty/balance` for headings; avoid justified text (`text-align: justify`) in narrow columns (creates gaps).
- Minimum body size **16–17px**; small labels not below **14px**; offer the **A− / A+** control.
- Keep **tashkeel/diacritics** minimal (not needed in UI); ensure ZWNJ (U+200C) works correctly in compound words.
- Ensure the **Urdu keyboard input** works in all fields (no restrictive regex that blocks Arabic-script).
- The English wordmark/logo is never restyled by the Urdu font rules.

---

## 8. COMPONENT-BY-COMPONENT RTL FIXES

| Component | Fix |
|---|---|
| **Header/Navbar** | Logo at the right (start), menu order mirrored, language switcher + login at the left (end); mobile hamburger on the start side; drawer slides from the right |
| **Hero** | Text block right-aligned; visual mirrored to the left; CTA buttons order mirrored; floating icon animations keep natural direction; count-up numbers stay LTR digits |
| **Glass cards** | Replace `left` with `inset-inline-start` for the highlight line on `::after`; gradient direction uses `to left`/logical mirrored in RTL; check `box-shadow` offsets look balanced |
| **Sidebar (dashboard/admin)** | Docked on the right; active-item indicator on the right edge; collapse arrow flips |
| **Bottom tab bar (mobile)** | Order mirrored: Dashboard on the right → Profile on the left |
| **Forms** | Labels/placeholders right-aligned; icons inside inputs on the correct side; phone/email/URL/OTP fields `dir="ltr"`; error text under field aligned start; password show/hide icon on the left (end) |
| **OTP boxes** | Digits entered left→right visually (LTR) even in RTL pages |
| **Buttons** | Icon + text spacing via `gap`; arrows direction mirrored (→ becomes ←) |
| **Tables** | Columns mirrored; sort arrows; sticky header/column; horizontal scroll start; on mobile convert to cards |
| **Charts** | Legends/labels in Urdu with Naskh font; tooltips aligned; y-axis on the right in RTL (optional); numbers in Western digits; avoid text overlap; test exported images |
| **Step wizards/progress** | Fill from right to left; step order mirrored |
| **Timelines (status)** | Right→left or top→bottom with markers on the right |
| **Modals/Drawers/Toasts** | Close button at the left (end) of the title; toasts appear bottom-left or bottom-right consistently (choose start side) |
| **Dropdowns/Selects/Datepickers** | Menus open toward the start side; calendar week starts correctly (Pakistan: **Monday or Sunday — follow local convention/config**); month names in Urdu |
| **Breadcrumbs** | Order mirrored with ‹ separators flipped |
| **Pagination** | Prev/Next arrows swapped |
| **Badges/status pills** | Urdu text centered with enough padding; dot indicator on the start side |
| **Video player & downloads** | Player controls stay LTR; titles/descriptions RTL |
| **Calculator slider** | Slider direction: min on the right in RTL (use `dir="rtl"` on the range wrapper) and labels aligned; number input LTR |
| **Rich-text/admin editors** | RTL-capable editor with direction toggle per paragraph |
| **Footer** | Columns mirrored; logo/tagline on the right; social icons order mirrored |
| **Marquee/carousels** | Scroll direction reversed in RTL; arrows swapped |

---

## 9. NUMBERS, CURRENCY, DATES & MIXED-DIRECTION TEXT

- **Digits:** default to **Western digits (0–9)** for money, IDs, phone numbers, OTP, and tables (most Pakistani users are used to them in apps); optional user toggle for Urdu-Indic digits (۰۱۲۳۴۵۶۷۸۹). Use `Intl.NumberFormat('ur-PK-u-nu-latn')` (or `-u-nu-arabext` for Urdu digits).
- **Currency:** `Rs. 5,000` or `5,000 روپے`; keep **PKR** code in exports; wrap amounts in a `<bdi>` or `<span dir="ltr">` so the symbol/number don't reorder.
- **Large numbers:** show readable units: "10 لاکھ ویوز" / "1 ملین ویوز" — pick **one** convention consistently (recommended: **"10 لاکھ"** in Urdu UI with "1,000,000" in tooltips/tables).
- **Dates/times:** `Intl.DateTimeFormat('ur-PK')` with Gregorian calendar by default, Urdu month names (جنوری، فروری…), 12-hour time with "صبح/شام" where used; time zone **Asia/Karachi**. Payout dates example: "15 جنوری 2027".
- **Bidi safety:** wrap embedded LTR content inside Urdu sentences with `<bdi>` or `dir="ltr"`: usernames, URLs, emails, order/transaction IDs, hashtags, brand "ViewEarn", file names, code. Example: `<bdi>TXN-48392</bdi>` so punctuation doesn't jump to the wrong side.
- Use `unicode-bidi: isolate` for dynamic user text; avoid manually inserting RLM/LRM unless needed; test punctuation (full stop "۔", comma "،", question mark "؟") placement.
- Use Urdu punctuation in translations: **۔ ، ؟ ؛**.
- Percentages: "50%" displayed with LTR isolation.
- Sorting/search: Urdu-aware collation (`Intl.Collator('ur')`); search should ignore diacritics and treat ی/ي and ک/ك as equivalent.

---

## 10. BRAND, LOGO & HERO IN URDU

- **Keep the logo exactly as designed** (English wordmark "ViewEarn"); never translate or mirror it. Provide an Urdu **tagline bar** variant only if the designer approves; otherwise place the Urdu tagline as live text beside/below the logo.
- OG images/share cards: create **Urdu versions** (1200×630) with Urdu headline and the same logo.
- Hero headline in Urdu (easy): **"مواد شیئر کریں۔ ویوز حاصل کریں۔ حقیقی کمائی کریں۔"**
- Hero subtitle (easy Urdu): *"ہمارے پروموٹر نیٹ ورک میں شامل ہوں۔ کمپنی کی ویڈیوز ڈاؤن لوڈ کریں، اپنے سوشل میڈیا پر شیئر کریں، پوسٹ کا لنک جمع کروائیں، اور تصدیق شدہ ویوز پر انعام پائیں۔"*
- Highlight chip: *"ہر 10 لاکھ تصدیق شدہ ویوز پر 5,000 روپے کمائیں*"* (with link to "انعام کیسے بنتا ہے؟").
- CTA buttons: **"ویو ارن میں شامل ہوں — صرف ایک بار 1,000 روپے"** · **"Google کے ساتھ جاری رکھیں"** · **"ممبر لاگ اِن"**.
- Keep brand colors (navy, blue, green, gold) identical in Urdu; ensure Urdu text contrast over the hero gradient (add subtle text-shadow/overlay).

---

## 11. FORMS, VALIDATION, OTP, EMAILS, PDFs & NOTIFICATIONS

- **Validation messages** in easy Urdu with the fix: e.g., *"ای میل درست نہیں ہے۔ مثال: name@gmail.com"*; *"موبائل نمبر 11 ہندسوں کا ہونا چاہیے۔"*; *"پاس ورڈ کم از کم 8 حروف کا رکھیں۔"*
- Placeholders in Urdu where helpful; phone/email/URL placeholders remain LTR examples.
- **Server/API errors:** return **error codes**; the UI maps codes to translated messages (don't send raw English strings to Urdu users).
- **Emails:** send in the user's saved language; full RTL HTML email (`dir="rtl"`, right-aligned, web-safe Urdu font fallbacks such as "Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", Tahoma, Arial); test in Gmail, Outlook, Apple Mail (mobile + desktop). Include logo as hosted PNG. Subject lines in Urdu.
- **SMS/WhatsApp/OTP text** in Urdu: *"آپ کا ویو ارن او ٹی پی کوڈ {code} ہے۔ یہ 10 منٹ میں ختم ہو جائے گا۔ کسی کو نہ بتائیں۔"*
- **PDF receipts/statements/reports:** embed Urdu fonts (Noto Naskh/Nastaliq) with **proper shaping** (use a renderer that supports Arabic-script shaping and bidi, e.g., headless Chromium/Puppeteer or a PDF library with HarfBuzz); right-aligned layout; tables mirrored; verify no disconnected letters or reversed text.
- **CSV/Excel exports:** UTF-8 **with BOM** so Urdu opens correctly in Excel; Urdu column headers option; set sheet direction to RTL for Urdu exports.
- **Push/in-app notifications** in the user's language with correct RTL rendering.
- **Social share text** (WhatsApp referral message) pre-written in easy Urdu and properly URL-encoded.

---

## 12. ADMIN PANEL IN URDU

- Admin UI supports the same **EN | اردو** switcher; default English, but all admin labels, tables, buttons, status names, confirmation texts and alerts are translated (support staff may prefer Urdu).
- Money-action confirmations must be crystal clear in Urdu: *"آپ 18 پروموٹرز کو کل 12,500 روپے بھیجنے والے ہیں۔ تصدیق کریں۔"*
- Campaign/ad editor has **Urdu fields** with RTL text input and live preview in both languages.
- Reports/exports honor the selected language for headers; keep an English version option for accountants.
- Audit-log action names are stored as codes and displayed translated.
- Dense admin tables use **Naskh** at 14–15px minimum; test wide tables with horizontal scroll in RTL.

---

## 13. SEO FOR URDU PAGES

- URLs: `/ur/...` with **English transliterated slugs** (e.g., `/ur/how-it-works`); Urdu titles/H1/meta.
- `<html lang="ur" dir="rtl">`, `hreflang` pairs `en-PK` ↔ `ur-PK` + `x-default`, canonical per language, Urdu sitemap `/sitemap-ur.xml`.
- Unique Urdu title (≤ ~60 chars) and meta description (≤ ~155 chars); Urdu `og:title`, `og:description`, `og:locale = ur_PK`, `og:locale:alternate = en_PK`.
- Urdu alt text, Urdu JSON-LD (`inLanguage: "ur"`), Urdu FAQ/HowTo schema with easy-Urdu questions people actually ask (Urdu + Roman Urdu keywords from research).
- Do not auto-translate on the fly with machine plug-ins (Google Translate widget) — use real translated pages so search engines index them.
- Urdu content must be **original, human-reviewed**, not thin duplicates.

---

## 14. PERFORMANCE, ACCESSIBILITY & COMPATIBILITY

- Urdu font payload ≤ ~150–200 KB total (subset WOFF2); preload only the first-paint font; `font-display: swap`; avoid layout shift.
- Core Web Vitals targets unchanged (LCP < 2.5s, INP < 200ms, CLS < 0.1) in Urdu mode on mid-range Android.
- **Accessibility:** correct `lang`/`dir`, `lang="en"` on embedded English phrases, screen-reader tested with Urdu text where possible (TalkBack/VoiceOver); sufficient contrast; focus order follows RTL visual order; keyboard shortcuts/arrow-key navigation reversed appropriately.
- Browser/device coverage: Chrome, Safari (iOS), Samsung Internet, Firefox, Edge; Android (low-end included), iPhone, iPad, Windows, MacBook.
- **Fallback:** if the web font fails, system Urdu fonts (Noto Nastaliq Urdu/Jameel Noori on Windows, Geeza Pro on Apple, Noto on Android) must still render legibly.
- PWA: Urdu manifest `name`/`short_name`/`description` per locale (`/manifest.ur.json` optional).

---

## 15. COMMON URDU/RTL BUGS TO PREVENT

- ❌ `letter-spacing`, `uppercase`, or italic applied to Urdu → ✅ disable under `[lang="ur"]`.
- ❌ Clipped Nastaliq text (fixed heights, `overflow:hidden`, tight `line-height`) → ✅ `min-height`, generous `line-height`, vertical padding.
- ❌ Left/right CSS and Tailwind `ml-/mr-/text-left` → ✅ logical properties & `ms-/me-/text-start`.
- ❌ Icons/arrows pointing the wrong way; chevrons not mirrored → ✅ mirror directional icons only.
- ❌ Phone numbers, URLs, emails, order IDs scrambled → ✅ `<bdi>` / `dir="ltr"` isolation.
- ❌ Mixed Urdu + English punctuation jumping (e.g., "Rs." or "!" at wrong end) → ✅ bidi isolation + Urdu punctuation.
- ❌ Hard-coded English in components, alt text, tooltips, `aria-label`, placeholders, or toasts → ✅ translation keys everywhere.
- ❌ Fixed-width buttons/badges that overflow in Urdu → ✅ flexible widths, `min-width`, wrapping.
- ❌ Sidebars/drawers/animations still sliding from the left → ✅ logical transforms (`translateX` flipped via `[dir="rtl"]` variable).
- ❌ Charts/PDF/CSV showing broken or disconnected Urdu letters → ✅ proper fonts + shaping + UTF-8 BOM.
- ❌ Date pickers, sliders, carousels, progress bars still LTR → ✅ RTL props/`dir` on widgets; test thoroughly.
- ❌ Machine-translated awkward/formal text → ✅ native review + glossary.
- ❌ Arabic letters (ي ك ة) instead of Urdu (ی ک ہ) in data → ✅ normalization.
- ❌ Language lost after login/refresh or on emails → ✅ persist locale in cookie + profile.

**RTL variable helper for animations**

```css
:root { --dir: 1; }
:root[dir="rtl"] { --dir: -1; }
.slide-in { transform: translateX(calc(var(--dir) * 24px)); }
.glass-card::after { inset-inline-start: 0; inset-inline-end: auto; left: auto; } /* replaces left:0 */
```

---

## 16. TESTING MATRIX & ACCEPTANCE CHECKLIST

**Coverage**
- [ ] Every page (public, member, admin) available in Urdu; zero English leftovers except brand/URLs/codes
- [ ] "Missing translations" report shows 0 at launch; CI blocks missing keys
- [ ] All emails, OTP/SMS texts, PDFs, CSV/Excel exports, notifications, error pages translated and rendered correctly

**Easy-Urdu quality**
- [ ] Native Urdu reviewer signed off on all UI text and legal summaries
- [ ] Glossary terms used consistently; sentences short and simple
- [ ] Earnings/fee/payout wording accurate and non-misleading in Urdu

**RTL alignment**
- [ ] `lang="ur" dir="rtl"` applied; no left/right CSS violations (lint passes)
- [ ] Layouts, sidebars, tabs, tables, steppers, breadcrumbs, pagination, carousels, drawers, dropdowns mirrored correctly
- [ ] Logo, video controls, phone/email/URL/OTP, code are **not** mirrored/scrambled
- [ ] Glass cards, hero, calculator slider, charts look balanced in RTL

**Fonts & typography**
- [ ] Nastaliq for headings/reading and Naskh for UI/tables load via self-hosted subset WOFF2
- [ ] No clipped letters; no letter-spacing/uppercase/italic on Urdu; sizes ≥ 16px body, ≥ 14px small
- [ ] Fallback fonts render properly if web fonts fail; no tofu boxes (□)
- [ ] A− / A+ font-size control works and persists

**Functionality in Urdu**
- [ ] Register, Google login, OTP, membership payment, download video, submit post, view earnings, payout schedule, referral, profile — all work end-to-end in Urdu
- [ ] Admin panel actions (campaign hold/stop, promoter ledger, payouts) clear and correct in Urdu
- [ ] Language choice persists across pages, logout/login, and emails

**Devices & performance**
- [ ] Tested on Chrome/Safari/Samsung Internet/Firefox/Edge; Android (low-end), iPhone, iPad, Windows, MacBook
- [ ] Lighthouse mobile in Urdu: Performance ≥ 90, Accessibility ≥ 90, SEO ≥ 95; CLS < 0.1
- [ ] Screenshots of all key screens (EN vs UR) reviewed side by side

---

**OBJECTIVE:** Deliver a **fully bilingual ViewEarn** where one click converts the **entire platform** into **simple, friendly Urdu**, with **pixel-clean right-to-left alignment**, **readable Urdu typography**, correct numbers/currency/dates, and Urdu-ready emails, PDFs and admin tools — so every Pakistani member can understand, trust, and use the platform without any English.
