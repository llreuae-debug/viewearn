# Security Policy — ViewEarn

## Implemented Security Controls

1. **Authentication & Sessions**
   - Passwords hashed with `bcryptjs` (salted); never logged or returned in API responses.
   - HTTP-only, `SameSite=Lax`, signed JWT session cookies (`jose`).
   - 6-digit expiring Email OTP verification and single-use password reset codes.
2. **Role-Based Access Control (RBAC)**
   - Every protected API route enforces `requireAuth()` or `requireAdmin()` server-side.
   - Promoters can never credit their own wallets or access admin endpoints (`403 Forbidden`).
3. **HTTP Security Headers**
   - Configured in `next.config.ts`: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and `Content-Security-Policy`.
4. **Input, Upload & SSRF Hardening**
   - Server-side `zod` schema validation on all write endpoints.
   - Magic-byte file signature validation + SHA-256 hashing + role-based upload limits on `/api/upload`.
   - SSRF URL validation blocking localhost, link-local (`169.254.x.x`), and RFC1918 private IPs.
   - Sliding-window rate limiting on auth, submissions, and withdrawal endpoints.
5. **Financial Integrity**
   - Integer paisa-safe arithmetic in `src/lib/calculations.ts`.
   - Atomic `prisma.$transaction` updates for view verification, wallet crediting, withdrawal debits, and rejection refunds.
   - Duplicate normalized URL blocking (`UNIQUE` constraint) and incremental `paidViews` tracking so no post is ever rewarded twice for the same views.
   - Append-only `AuditLog` recording all administrative and financial actions.

## Reporting a Vulnerability

Please email **security@viewearn.pk** with reproduction steps. Do not publicly disclose vulnerabilities before remediation.
