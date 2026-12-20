# ViewEarn Intro Logo Animation & Scroll-Driven Landing Page

## Encoded Video Assets (`public/brand/intro/`)
Reproducible via `/scripts/encode-intro.sh` from `Create_ViewEarn_logo_animation_46bbfa51.mp4`:
- `viewearn-intro-720.mp4` (`1.0 MB`, 1280×720 H.264, muted, `+faststart`) — desktop/tablet intro
- `viewearn-intro-480.mp4` (`453 KB`, 854×480 H.264, muted, `+faststart`) — mobile intro
- `viewearn-intro-poster.jpg` (`71 KB`, final hold frame at `7.8s`) — LCP-safe poster

## Intro Rules (`IntroSplash.tsx` + inline head script in `layout.tsx`)
- Plays **only** on the homepage (`/`), first visit or after `7` days (`data-intro-days="7"`).
- Automatically **skips** for:
  - Logged-in users (`ve_session=` cookie)
  - Search engine referrers (Google, Bing, Yahoo, DuckDuckGo, Yandex)
  - `prefers-reduced-motion: reduce`
  - Save-Data or `slow-2g` / `2g` connections
  - `?nointro` query param (QA / Lighthouse)
- **Skip intro** button fades in at `0.8s` (≥44×44 px, EN + Urdu). Also skippable via click/tap, `Esc`, or mouse wheel.
- Fail-safe timeouts: `2.5s` start guard, `6.6s` handoff trigger, `8.5s` hard removal cap.

## Disable Without Redeploying
Set `data-intro-enabled="false"` on `<html>` in `src/app/layout.tsx` or append `?nointro` to test URLs.

## Scroll-Driven Chapters
1. Hero (Publisher | Advertiser toggle, ambient cyan/gold particles, Pause animations toggle, intro video card)
2. How ViewEarn Works (frosted `.glass-card-step` cards with gradient icon badges)
3. Two Sides, One Marketplace (Publisher vs Advertiser)
4. Where the Money Flows & 30-Day Window
5. Interactive Earning Calculator (published rates only)
6. Supported Social Platforms (frosted glass cards)
7. Payout Calendar (1st & 15th PKT) & Honest Rs. 1,000 Fee Policy
8. FAQ Accordion (EN + Easy Urdu)
9. Final CTA + Frosted Glass Footer
