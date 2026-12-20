# SEO + GEO + AEO MASTER PROMPT — SOCIAL MEDIA PROMOTER & AFFILIATE EARNING PLATFORM

> **Role:** Act as a senior technical SEO specialist, Generative Engine Optimization (GEO) strategist, Answer Engine Optimization (AEO) expert, Pakistani market keyword researcher, content strategist, and Next.js performance engineer.
>
> **Mission:** Make the complete **Social Media Promoter & Affiliate Earning Platform** (English + Urdu, Pakistan-focused) easy to find on **Google Search**, **Google trending/discover surfaces**, **AI answer engines** (Google AI Overviews, ChatGPT search, Perplexity, Gemini, Copilot, Claude), and **voice assistants** — using only honest, white-hat methods.

> **Companion document:** This prompt extends the main platform prompt. Use the same stack (Next.js App Router, TypeScript, Tailwind, Supabase, Vercel) and the same EN/UR bilingual system with RTL.

---

## TABLE OF CONTENTS

1. Goals, KPIs & Ground Rules
2. Trending & Keyword Research (Google Search / Trends)
3. Keyword Map & Search Intent
4. Technical SEO
5. On-Page SEO
6. Bilingual SEO (English + Urdu + Roman Urdu)
7. Structured Data (Schema.org)
8. AEO — Answer Engine Optimization
9. GEO — Generative Engine Optimization
10. Content Plan (Pages, Blog, Hubs)
11. Local & Pakistan SEO
12. Off-Page, Authority & Trust (E-E-A-T)
13. Performance & Core Web Vitals
14. Social, Video & Discover SEO
15. Indexing, Sitemaps & Search Console
16. Analytics, Monitoring & Reporting
17. What to Index vs. Block
18. Compliance, Ethics & Risk
19. 90-Day Execution Plan
20. Final Checklist

---

## 1. GOALS, KPIs & GROUND RULES

**Primary goals**

- Rank for promoter-intent searches in Pakistan (e.g., earning through social media promotion, affiliate/promoter programs).
- Appear as a **cited source** in AI answers and featured snippets.
- Convert organic visitors → registered promoters (free registration).
- Fully index the **complete website** (every public page) correctly in both languages.

**KPIs**

| Metric | Target (guideline) |
|---|---|
| Indexed public pages | 100% of intended pages |
| Core Web Vitals (mobile) | LCP < 2.5s, INP < 200ms, CLS < 0.1 |
| Lighthouse SEO / Accessibility | ≥ 95 / ≥ 90 |
| Organic registrations | Tracked monthly growth |
| Featured snippets / PAA appearances | Tracked monthly |
| AI citations / brand mentions | Tracked monthly (manual + tools) |
| Branded search volume | Growing |

**Ground rules**

- **No guarantees:** nobody can guarantee #1 rankings; never promise them.
- White-hat only: no keyword stuffing, cloaking, hidden text, doorway pages, link schemes, fake reviews, or auto-generated thin pages.
- Content must be **helpful, original, accurate, and written for people first**.
- Never exaggerate earnings. Every income statement must be accurate, include conditions, and link to the transparent calculation.
- Mark all demo data as demo; never index demo/test content.

---

## 2. TRENDING & KEYWORD RESEARCH (GOOGLE SEARCH / TRENDS)

Perform live research **before** writing any content, and repeat monthly.

### 2.1 Tools & sources

- **Google Trends** (region: Pakistan; categories: Business, Internet & Telecom, Arts & Entertainment; time ranges: 12 months and past 7 days; compare "Rising" vs "Top").
- **Google Search Console** (queries, pages, countries, devices).
- **Google Keyword Planner**, **Google autocomplete**, **People Also Ask (PAA)**, **Related searches**.
- **YouTube search suggest** and **TikTok/Instagram trending hashtags** for social queries.
- **Competitor/SERP analysis:** top 10 results for each target keyword (format, length, headings, schema, freshness).
- Optional: Ahrefs, Semrush, Ubersuggest, AlsoAsked, AnswerThePublic.
- **Reddit / Quora / Facebook groups / WhatsApp communities** (Pakistan) for real user language and questions.

### 2.2 Research tasks

1. Build a **seed list** in English, Urdu (اردو), and **Roman Urdu** (e.g., "online paisay kamane ka tarika").
2. Expand each seed via autocomplete, PAA, related searches, and Trends "Rising" queries.
3. Collect for every keyword: monthly volume (estimate), trend direction, difficulty, SERP features present, search intent, language, and best-fit page.
4. Identify **trending topics** (rising queries, seasonal spikes — e.g., Ramadan, Eid, exam seasons, new platform features/monetization changes) and schedule timely content.
5. Identify **content gaps** where top results are weak, outdated, or lack Urdu.
6. Output a **Keyword Research Spreadsheet** (CSV/Sheet) and a **Trend Calendar**.

### 2.3 Seed keyword themes (examples — validate with live data)

- **Earning:** earn money online Pakistan, social media promoter jobs, TikTok earning Pakistan, Instagram reels earning, YouTube Shorts earning Pakistan, affiliate marketing Pakistan, per view earning, earn Rs per 1 million views.
- **Payments:** JazzCash earning, Easypaisa earning, withdraw earnings JazzCash.
- **How-to:** how to promote videos and earn, how to get paid for sharing videos, how to join a promoter network.
- **Trust:** is promoter earning platform real or fake, legit online earning websites Pakistan.
- **Brand/Company side:** social media advertising Pakistan, influencer marketing Pakistan, video promotion service, buy genuine views vs organic reach.
- **Roman Urdu / Urdu:** ویڈیو شیئر کر کے پیسے کمائیں، آن لائن کمائی پاکستان، سوشل میڈیا سے پیسے کیسے کمائیں.

> Treat "fake/scam" queries as an opportunity: publish a transparent, honest **"How we verify views & pay members"** page.

---

## 3. KEYWORD MAP & SEARCH INTENT

Map **one primary keyword + 3–6 secondary keywords** to **one page**; avoid cannibalization.

| Intent | Example queries | Target page |
|---|---|---|
| Informational | how to earn from social media posts | Blog / How It Works |
| Commercial | best social media promoter platform | Home / Landing |
| Transactional | join promoter network free | Registration |
| Navigational | [brand] login / withdraw | Login / Wallet (noindex private) |
| Trust | is [brand] legit | About / Trust / Payment Proof |
| B2B | promote my brand videos Pakistan | "For Brands/Advertisers" page |

Deliverable: `keyword-map.csv` with columns: keyword, language, volume, difficulty, intent, target URL, status.

---

## 4. TECHNICAL SEO

- **Rendering:** Server-side rendering / static generation (Next.js App Router) for all public pages; avoid client-only content for SEO-critical text.
- **URLs:** short, lowercase, hyphenated, human-readable; language prefixes `/en/...` and `/ur/...`; stable slugs; 301 redirects for any changes.
- **Canonical tags** on every page (self-referencing; handle query-string duplicates).
- **hreflang** tags between EN and UR (plus `x-default`), reciprocal and consistent with canonicals and sitemap.
- **HTTPS**, HSTS, one canonical host (www or non-www) with 301 redirects.
- **robots.txt** (allow public pages; disallow private/app areas — see Section 17) and **meta robots / X-Robots-Tag** for noindex pages.
- **XML sitemaps** (per language, auto-generated, with `lastmod`), referenced in robots.txt and submitted in Search Console.
- **Clean internal linking** (see Section 5) and breadcrumb navigation.
- **404 page** helpful, with search and top links; correct 404/410/301 status codes; no soft-404s.
- **Pagination & filters:** canonicalize filtered campaign lists; avoid crawl traps and infinite URL combinations.
- **JavaScript SEO:** meaningful HTML before hydration; lazy-load below-the-fold media only; never lazy-load LCP image.
- **Images/Video:** descriptive file names, `alt` text (EN/UR), modern formats (AVIF/WebP), width/height set, `next/image`.
- **Open Graph & Twitter Cards** with unique 1200×630 share images per page (Urdu versions too).
- **Mobile-first**, no intrusive interstitials, accessible tap targets.
- **Security headers** (see main prompt) — also a trust signal.
- **`llms.txt`** (optional, emerging, no ranking guarantee) summarising key pages for AI crawlers (see GEO).

---

## 5. ON-PAGE SEO

For every public page:

- **Title tag** (50–60 chars): primary keyword near the start + brand. Unique.
- **Meta description** (140–160 chars): benefit + call to action; unique; Urdu version separate.
- **One H1** containing the primary topic; logical H2/H3 hierarchy.
- **First 100 words** answer the main question directly.
- **Short paragraphs, bullet lists, tables, FAQs**, and a visible "Last updated" date.
- **Internal links:** descriptive anchors; every page reachable within 3 clicks; hub → spoke and spoke → hub links; contextual links to Register, How It Works, Calculator.
- **Breadcrumbs** with `BreadcrumbList` schema.
- **Images:** alt text, captions where useful.
- **CTAs:** clear "Join as a Promoter" with no misleading claims.
- **Content depth:** match or exceed intent coverage of top results, with original value (calculators, real process explanations, screenshots, tutorials).

**Homepage SEO block**

- H1: `PROMOTE CONTENT. GENERATE VIEWS. EARN REAL MONEY.` (keep brand headline) + supporting H2s with natural keywords (e.g., "Social media promoter platform in Pakistan").
- Include accurate earning statement: *Rs. 5,000 reward per 1 million verified views, subject to campaign rules and view verification.*

**Example metadata (adapt after keyword research)**

```
Title: Social Media Promoter Program Pakistan – Earn for Verified Views
Description: Download approved videos, post them on your TikTok, Instagram, Facebook or YouTube, submit your link and earn Rs. 5,000 per 1M verified views. Free to join.
```

---

## 6. BILINGUAL SEO (ENGLISH + URDU + ROMAN URDU)

- Separate, **fully translated** URLs and content for Urdu — no machine-translated thin duplicates; have a native speaker review.
- `<html lang="ur" dir="rtl">` on Urdu pages; Urdu titles, meta, headings, alt text, schema (`inLanguage: "ur"`).
- **hreflang** pairs: `en-PK`, `ur-PK`, `x-default`.
- Target **Roman Urdu** queries inside English pages naturally (e.g., FAQ phrasing, a short "Urdu mein samjhein" section) — don't stuff.
- Urdu slugs: use **English transliterated slugs** (e.g., `/ur/how-it-works`) for reliability, with Urdu titles/H1.
- Don't auto-redirect users by IP/language; suggest via a banner and let the language switcher control it (Googlebot must reach both versions).
- Include the language switcher as crawlable `<a href>` links.
- Urdu fonts loaded with `font-display: swap` to protect LCP.

---

## 7. STRUCTURED DATA (SCHEMA.ORG — JSON-LD)

Implement valid JSON-LD (test with Rich Results Test & Schema Validator). Only mark up content that is **visible on the page** and **true**.

| Page | Schema types |
|---|---|
| Site-wide | `Organization` (name, logo, URL, contact, `sameAs` social profiles), `WebSite` (+ `SearchAction` if site search exists) |
| Home | `Organization`, `WebSite`, `FAQPage` (if FAQ visible) |
| How It Works | `HowTo` (steps), `FAQPage` |
| Blog / Guides | `Article` / `BlogPosting` (author, datePublished, dateModified, image), `BreadcrumbList` |
| FAQ / Help | `FAQPage` |
| Campaign previews | `Event`/`Offer` only if accurate; otherwise `ItemList` + `VideoObject` for public preview videos |
| Videos | `VideoObject` (name, description, thumbnail, uploadDate, duration, embed/content URL) |
| About / Contact | `AboutPage`, `ContactPage`, `Organization` + `ContactPoint` (with Pakistan phone/WhatsApp, languages `en, ur`) |
| Legal | `WebPage` |

**Rules**

- **Never** add fake `AggregateRating`/`Review` or testimonials. Use review schema only for genuine, visible, verified reviews.
- Keep Organization details (name, logo, address if any, social links) identical everywhere.
- Validate in CI; monitor Search Console "Enhancements" for errors.

---

## 8. AEO — ANSWER ENGINE OPTIMIZATION

Goal: win **featured snippets, People Also Ask, voice answers, and AI Overviews** by answering questions directly and clearly.

**Tactics**

1. **Question-led headings** (H2/H3 phrased as real queries):
   - "How do I earn money by posting promotional videos?"
   - "How much do I earn for 1 million views?"
   - "How are views verified?"
   - "How do I withdraw to JazzCash or Easypaisa?"
   - "Is registration free?"
2. **Direct answer first** (40–60 words), then detail below — ideal for snippet extraction.
3. **Formats that win snippets:** short paragraphs, numbered steps (for how-to), bullet lists, comparison **tables** (e.g., views → reward table), definition boxes.
4. **Dedicated FAQ hubs** (20–40 real questions from PAA/Search Console/support tickets) in EN and UR, grouped by topic: Earning, Verification, Payments, Account, Safety.
5. **Speakable/voice-friendly** answers: conversational, concise, natural-language phrasing (optionally `speakable` schema where applicable).
6. **Glossary page**: verified views, campaign charge, promoter reward, platform margin, eligible views, payout hold.
7. **Calculator page** with accompanying text explanation so engines can quote the formula: *Reward = (Verified Views ÷ 1,000,000) × Rs. 5,000.*
8. **Freshness:** show `dateModified`, update FAQs when rates or rules change.
9. **Consistency:** the same facts (rates, methods, rules) on every page, schema, and FAQ — conflicting numbers reduce trust.

---

## 9. GEO — GENERATIVE ENGINE OPTIMIZATION

Goal: be **understood, trusted, and cited** by AI assistants (ChatGPT, Gemini, Perplexity, Copilot, Claude, Google AI Overviews).

**Tactics**

1. **Be quotable:** clear, self-contained, fact-dense statements (definitions, rates, steps, rules, dates) that can be lifted without losing meaning.
2. **Entity clarity:** consistently describe *what the platform is, who runs it, where it operates, who it serves* (Organization schema, About page, `sameAs` links, consistent name/logo/contact across web).
3. **Authoritative, verifiable content:** cite credible sources (platform policy pages, official docs), include data/tables, show author names, credentials, and review dates.
4. **Original value AI can't get elsewhere:** transparent payout methodology, verification process, anonymized aggregate stats (if real), fraud-prevention explanation, real process screenshots.
5. **Structure for machines:** semantic HTML, headings, tables, lists, JSON-LD, clean text (avoid key facts only inside images/videos; provide transcripts/captions).
6. **Crawler access:** allow reputable AI/search crawlers in `robots.txt` (e.g., `Googlebot`, `Bingbot`, `OAI-SearchBot`, `GPTBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`) **if the business wants AI visibility**; decide deliberately, and block only private areas. Keep a documented policy.
7. **`llms.txt`** at site root: short description of the site + curated links to canonical pages (Rates, How It Works, FAQ, Verification Policy, Terms). Treat as optional/experimental; it does not guarantee citations.
8. **Brand & mention building:** earn genuine mentions on reputable Pakistani tech/business blogs, YouTube explainers, communities, directories, and PR; AI engines weigh cross-web consensus.
9. **Fresh, updated pages** with visible update dates; keep a public **Changelog** (rates, rules).
10. **Multilingual coverage:** complete Urdu content so AI answers in Urdu can cite you.
11. **Trust pages:** About, Contact, Verification Policy, Fraud Policy, Payment Proof/Process page (genuine, consented, no fabricated proof), Terms, Privacy.
12. **Monitor AI visibility:** monthly test prompts (EN/UR/Roman Urdu), record whether the brand is mentioned/cited and whether facts are accurate; fix inaccuracies by improving source pages.

**Sample test prompts**

- "Best way to earn money by posting videos on TikTok in Pakistan?"
- "How does [Brand] pay for views?"
- "Is [Brand] legit?"
- "پاکستان میں ویڈیو شیئر کر کے پیسے کیسے کمائیں؟"

---

## 10. CONTENT PLAN (PAGES, BLOG, HUBS)

### 10.1 Core indexable pages (EN + UR)

Home · How It Works · Earning Calculator · Active Campaigns (public previews) · Supported Platforms · FAQ/Help · About · Contact · Verification & Anti-Fraud Policy · Payment Methods & Withdrawal Process · For Brands/Advertisers · Terms · Privacy · Blog.

### 10.2 Topic clusters (hub → spokes)

**Hub 1: Earn with Social Media Promotion**
- How to earn from TikTok / Reels / Shorts / Facebook in Pakistan
- How views are verified and counted
- Common mistakes that cause rejected posts
- How much can you realistically earn? (honest guide)

**Hub 2: Payments & Wallet**
- JazzCash / Easypaisa / bank withdrawal guide
- Pending vs approved vs withdrawable balance
- Withdrawal times & minimums

**Hub 3: Trust & Safety**
- How we detect fake views
- How to spot fake earning websites (educational, builds trust)
- Account security tips

**Hub 4: For Brands**
- How promoter campaigns work
- Organic reach vs paid ads
- Campaign budgets and reporting

**Hub 5: Trending/Timely content** (from Trends research)
- Seasonal campaigns (Ramadan, Eid, sales seasons), new platform policy changes, trending formats.

### 10.3 Content quality standards

- 100% original; written/edited by a human expert; fact-checked.
- Clear author byline + reviewer, "Last updated" date.
- Include visuals (diagrams, tables, screenshots), checklists, and CTAs.
- Publish cadence: 2–4 quality posts/month (EN + UR), refresh top pages quarterly.
- Programmatic pages only with real unique value (no thin auto-generated pages).

---

## 11. LOCAL & PAKISTAN SEO

- Target **Pakistan** in Search Console (country targeting via hreflang `en-PK`/`ur-PK` and content).
- Mention cities/regions naturally only where relevant (Lahore, Karachi, Islamabad, Faisalabad, Rawalpindi, Peshawar, Multan, etc.) — no doorway pages.
- Use Pakistani payment brands (JazzCash, Easypaisa), PKR (`Rs.`/`PKR`), local date/number formats.
- Google Business Profile **only if** a real, staffed physical business address exists.
- NAP consistency (Name, Address, Phone) across site, schema, and directories.
- Local directories, Pakistani business/tech blogs, universities/freelance communities for legitimate mentions.

---

## 12. OFF-PAGE, AUTHORITY & TRUST (E-E-A-T)

- **Experience & Expertise:** real team bios, real company details, process screenshots, case studies from genuine members/brands (with consent).
- **Authoritativeness:** earn links via original research/data, helpful tools (calculator), guest posts on reputable sites, PR, partnerships, YouTube explainers.
- **Trust:** transparent rates, clear terms, visible contact/support, secure site, verified payouts process, honest disclaimers.
- **Reputation:** claim brand profiles (LinkedIn, Facebook, YouTube, Instagram, TikTok, X); keep consistent branding; respond to reviews.
- **Link hygiene:** no paid link schemes, PBNs, or spammy directories; disavow only if genuinely toxic and necessary.

---

## 13. PERFORMANCE & CORE WEB VITALS

- Targets (mobile, 75th percentile): **LCP < 2.5s, INP < 200ms, CLS < 0.1**.
- Use `next/image`, responsive sizes, AVIF/WebP, preload LCP image, defer non-critical JS.
- Self-host/optimize fonts (`font-display: swap`, subset Latin + Urdu glyphs).
- Code-split; avoid heavy libraries on public pages; lazy-load charts below the fold.
- Cache with CDN (Vercel Edge), ISR for content pages, compression (Brotli).
- Glassmorphism cost control: limit `backdrop-filter` to key elements (it is GPU-expensive on low-end Android); provide solid fallback.
- Reserve space for media to prevent layout shift (RTL too).
- Test on **real low-end Android + 3G/4G** conditions (primary Pakistani audience).

---

## 14. SOCIAL, VIDEO & DISCOVER SEO

- Optimize for **Google Discover**: high-quality images (≥ 1200px wide, `max-image-preview:large`), compelling but honest titles, timely evergreen content.
- **YouTube SEO:** tutorial videos ("How to submit your first post", "How withdrawals work") with keyword-rich titles, Urdu/English captions, chapters, descriptions linking to site pages; embed on relevant pages with `VideoObject` schema.
- **Short-form:** TikTok/Reels/Shorts explainers pointing to the site; use trending (but relevant) sounds/hashtags; include link in bio.
- **Social profile consistency** (name, handle, description, URL) and `sameAs` linkage.
- **Shareability:** OG images, WhatsApp-friendly link previews (very important in Pakistan), copy-link buttons.

---

## 15. INDEXING, SITEMAPS & SEARCH CONSOLE

1. Verify the domain in **Google Search Console** (DNS) and **Bing Webmaster Tools**.
2. Submit sitemap index: `/sitemap.xml` → `/sitemap-en.xml`, `/sitemap-ur.xml`, `/sitemap-blog.xml`, `/sitemap-videos.xml` (optional).
3. Inspect & request indexing for key pages after launch.
4. Monitor **Pages (indexing)** report: fix "Crawled – not indexed", "Duplicate", "Soft 404", "Alternate page with proper canonical".
5. Monitor **Performance** (queries, CTR, position), **Core Web Vitals**, **Enhancements** (FAQ, breadcrumbs, videos), **Manual actions**, **Security issues**.
6. Use **IndexNow** (Bing/Yandex etc.) for instant URL updates (optional).
7. Set up change-detection alerts for robots.txt, sitemap, and canonical regressions in CI.

---

## 16. ANALYTICS, MONITORING & REPORTING

- **GA4** (consent-aware) + Search Console linked; track events: `sign_up`, `calculator_use`, `download_click`, `submit_post`, `withdraw_request`, language switch.
- Conversion funnel: Organic landing → Register → Verified → First submission → First payout.
- Dashboards (Looker Studio): organic traffic, top queries/pages, CWV, indexing status, conversions by language and device.
- **Rank tracking** for the keyword map (EN/UR/Roman Urdu, Pakistan, mobile).
- **AI visibility log:** monthly prompt tests across ChatGPT, Gemini, Perplexity, Copilot, Claude; record mention, citation URL, accuracy.
- Monthly SEO report: wins, losses, trending opportunities, technical issues, next actions.
- Privacy: cookie consent banner, anonymize IPs, honor opt-outs.

---

## 17. WHAT TO INDEX vs. BLOCK

**Index (public):** home, how-it-works, calculator, public campaign previews, FAQ, about, contact, policies, blog, brand/advertiser page (EN + UR).

**Noindex / Disallow (private or low value):**

- `/dashboard`, `/wallet`, `/withdrawals`, `/my-submissions`, `/my-earnings`, `/profile`, `/referrals`, `/admin/*`
- `/api/*`, login/OTP/reset flows, thank-you pages
- Internal search results, filter/sort parameter URLs, staging/demo/test environments
- Any page showing personal data or demo data

> Use `noindex` (not only robots.txt disallow) for pages that must never appear in results; keep staging behind authentication.

---

## 18. COMPLIANCE, ETHICS & RISK

- **Truthful earnings claims:** always state conditions ("verified, eligible views", "subject to campaign rules"); avoid "guaranteed income", "get rich", or misleading testimonials.
- **Advertising/consumer-protection compliance** in Pakistan; clear disclosure that rewards depend on verification.
- **Platform policies:** respect TikTok, Meta, and YouTube terms; don't encourage view manipulation or spam; follow sponsored/branded content disclosure rules.
- **Google policies:** avoid scaled low-quality content, misleading structured data, link spam, and doorway pages.
- **Genuine testimonials only**, with consent; no fabricated payout screenshots.
- **Privacy:** privacy policy, consent for tracking, minimal data collection.
- **Honesty about AI/GEO:** no guaranteed AI citations; focus on being the best, clearest, most trustworthy source.

---

## 19. 90-DAY EXECUTION PLAN

**Days 1–14: Foundation**
- Keyword & trend research (EN/UR/Roman Urdu); build keyword map and trend calendar.
- Technical setup: SSR, canonicals, hreflang, robots, sitemaps, schema, OG images, analytics, Search Console/Bing.
- Performance baseline and fixes.

**Days 15–45: Core content**
- Publish/optimize all core pages in EN + UR with FAQs, calculator text, HowTo steps.
- Publish trust pages (Verification Policy, Payment Process, About, Contact).
- Create first 6–8 blog/cluster articles (4 EN + 4 UR).

**Days 46–75: Authority & AEO/GEO**
- Expand FAQ hubs from PAA/Search Console queries; add glossary.
- Launch `llms.txt`, finalize AI-crawler policy, run first AI-visibility tests.
- Start outreach/PR, YouTube tutorials, social explainers.

**Days 76–90: Optimize**
- Review Search Console; improve low-CTR titles/descriptions; fix indexing issues.
- Refresh content from trending data; add new spokes for rising queries.
- Report results; plan next quarter.

---

## 20. FINAL CHECKLIST

- [ ] Live Google Trends / Keyword Planner / Search Console research completed (EN, UR, Roman Urdu)
- [ ] Keyword map + trend calendar delivered
- [ ] SSR/SSG for all public pages; clean URLs; canonicals; hreflang (`en-PK`, `ur-PK`, `x-default`)
- [ ] robots.txt, noindex rules, XML sitemaps (per language) submitted
- [ ] Unique titles/meta/H1 for every page in both languages
- [ ] JSON-LD: Organization, WebSite, BreadcrumbList, FAQPage, HowTo, Article, VideoObject — validated
- [ ] No fake reviews/ratings or misleading earnings claims
- [ ] AEO: question headings, direct answers, FAQ hubs, tables, glossary, calculator explanation
- [ ] GEO: quotable facts, entity consistency, trust pages, crawler policy, `llms.txt`, AI-visibility log
- [ ] Core Web Vitals pass on low-end mobile
- [ ] OG/Twitter images and WhatsApp previews working
- [ ] Private/app/admin/demo pages blocked from indexing
- [ ] GA4 + Search Console + Bing connected; dashboards and monthly report set
- [ ] Content calendar for blog, video, and trending topics

---

**SEO OBJECTIVE:** Make the platform the clearest, most trustworthy, fastest, and most helpful answer in both English and Urdu for people in Pakistan searching how to earn from social media promotion — discoverable on Google, cited by AI answer engines, and converting honest visitors into verified promoters.
