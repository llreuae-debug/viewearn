# Google Login Removal Checklist

- [x] Deleted `src/app/api/auth/google/route.ts`
- [x] Deleted `src/app/api/auth/google/callback/route.ts`
- [x] Deleted `src/components/GoogleAuthButton.tsx`
- [x] Removed Google OAuth rewrite from `src/middleware.ts`
- [x] Removed Google login button & OAuth error handler from `src/app/login/page.tsx`
- [x] Removed Demo Promoter / Demo Admin hardcoded credential buttons from `src/app/login/page.tsx`
- [x] Removed "Continue with Google" button from `src/app/join/page.tsx`
- [x] Removed `GoogleAuthButton` import & render from `src/app/register/page.tsx`
- [x] Removed `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_API_KEY` from `.env.example`
- [x] Grep verification returned **0** remaining Google OAuth/login references in `src/` and `.env.example`
- [ ] Manual action required: Remove `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` from Hostinger Node.js environment variables in hPanel and disable/delete the Google Cloud OAuth client when ready.
