# ViewEarn Production Cleanup Changelog

**Date:** 2026-12-20  
**Scope:** Remove all demo/sample data, remove Google login completely, and audit/verify all website links and routes.

## Part A — Demo Data Removal
| File / Path | What Changed | Reason |
|---|---|---|
| `src/lib/marketplace.ts` | Removed `DEMO_AD_POSTS` and `DEMO_PUBLISHER_POSTS`; renamed interfaces to `AdPostItem` and `PublisherPostItem` without `isDemo` | No fake/demo records in runtime code |
| `src/app/api/ads/lookup/route.ts` | Removed fallback to `DEMO_AD_POSTS`; returns `[]` when DB is empty/offline | Production API returns real records only |
| `src/app/api/publisher/posts/bulk/route.ts` | Removed `DEMO_AD_POSTS` lookup fallback | Eliminates demo record coupling |
| `src/app/page.tsx` | Removed 4 hardcoded demo campaigns and demo announcement banner | Homepage shows real campaigns or hides section |
| `src/components/HomeClient.tsx` | Wrapped Campaign Previews section in `campaigns.length > 0`; removed `DEMO DATA` badge; changed `Promoter Rate` → `Publisher Rate` | Clean empty state when no live ads exist |
| `src/app/advertiser/dashboard/page.tsx` | Starts with `adPosts = []`, zeroed KPIs, clean empty state (`Create your first ad post`), removed `DEMO` badges | Real zero/empty states |
| `src/components/PublisherLivePostsPanel.tsx` | Starts with `initialPosts = []`, zeroed live-view KPIs, clean empty state (`Add your first post link`), removed `DEMO PREVIEW` badge | Real zero/empty states |
| `src/app/submit-post/page.tsx` | Removed `DEMO_AD_POSTS`; loads live ads from `/api/ads/lookup`; allows direct `AP-` / `ADV-` ID entry when none are listed | Works cleanly with zero demo data |
| `src/app/register/page.tsx` | Emptied `DEMO_CAMPAIGNS`; removed `DEMO` badge on campaign cards | No fake campaign previews during registration |
| `src/app/campaigns/page.tsx` | Removed `Demo Campaign` label | Clean category badge only |
| `src/app/promotion-center/page.tsx` | Removed `• Demo Data` badge | Clean status badge only |
| `src/app/activate/page.tsx` | Removed placeholder JazzCash/Easypaisa/Bank numbers (`0300-0000000`, `0345-0000000`, `PK00MEZN...`); shows admin-not-configured guidance linking to `/support` | Never ship placeholder payment numbers |
| `src/lib/i18n.ts` | Updated `campaigns.sub` to remove demo data reference | Accurate production copy |

## Part B — Google Login Removal
| File / Path | What Changed | Reason |
|---|---|---|
| `src/app/api/auth/google/route.ts` | Deleted | Remove Google OAuth initiation endpoint |
| `src/app/api/auth/google/callback/route.ts` | Deleted | Remove Google OAuth callback endpoint |
| `src/components/GoogleAuthButton.tsx` | Deleted | Remove "Continue with Google" UI button |
| `src/middleware.ts` | Removed Google OAuth rewrite matcher on `/` and `/login` | No OAuth callback forwarding |
| `src/app/login/page.tsx` | Removed Google login button, OAuth error handling, and **Demo Promoter / Demo Admin** quick-login buttons with hardcoded credentials; updated link to `/join` | Clean email+password login only |
| `src/app/join/page.tsx` | Removed "Continue with Google" button | Email/password role selection only |
| `src/app/register/page.tsx` | Removed `GoogleAuthButton` import and render | Email/password wizard only |
| `.env.example` | Removed `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_API_KEY`; updated `NEXT_PUBLIC_APP_URL` to `https://viewearn.store` | Clean production env template |

## Part C — Link & Button Audit
- Automated scan of `src/` verified **0 dead/placeholder hrefs** (`#`, `javascript:void`, `/coming-soon`, `/demo`, `/test`, `/undefined`, `/null`).
- Removed dead `/api/auth/google` link from `/join`.
- Updated `/login` "New to ViewEarn?" link from `/register` → `/join`.
- Verified all live routes on `https://viewearn.store` return HTTP 200.

## Allow-List
- `src/app/api/admin/clear-demo/route.ts`: Kept strictly as an authenticated Admin utility endpoint to purge legacy demo rows if a database ever contains them.
