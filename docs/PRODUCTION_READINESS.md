# Production Readiness & Deployment Guide

## 1. Launch Recommendation: **NO-GO (for `pakandishan.com` Production Cutover)**
Production cutover remains **NO-GO** until all mandatory IT, content, and backend dependencies are resolved.

## 2. Readiness Breakdown by Status

### Completed
- Frontend React 19 / TypeScript / Tailwind v4 application on branch `feat/production-rebuild`.
- 5-language URL routing (`/`, `/en/*`, `/ar/*`, `/tr/*`, `/ru/*`), genuine 404 (`noindex`), and dynamic `SeoHead` (`<title>`, `<meta>`, `canonical`, `hreflang`, JSON-LD).
- Restored 7 business pages (`/faq`, `/units`, `/founder`, `/events`, `/representatives`, `/used-machinery`, `/careers`).
- Localized 31 province names in `RepresentativesPage.tsx`, removed unused `ProductModal.tsx`, added dynamic locale dictionary imports (`translations.ts`), and configured `vite.config.ts` manual chunks (`index-*.js` reduced from `607.21 kB` to `239.88 kB` with 0 Vite warnings).
- `public/robots.txt`, 200-URL `public/sitemap.xml`, `docs/URL_REDIRECT_MAP.csv` (195 unique URLs, 0 loops), `docs/CONTENT_MIGRATION_MATRIX.csv` (138 rows), `docs/IT_MEETING_BRIEF.md`, `docs/INFRASTRUCTURE_DECISION_MATRIX.md`, `docs/ADMIN_PANEL_SPECIFICATION.md`, `docs/BACKEND_INTEGRATION_CHECKLIST.md`, and `docs/CONTENT_MIGRATION_EXECUTION_PLAN.md`.

### Waiting for IT (`docs/IT_MEETING_BRIEF.md`)
- Hosting target confirmation (Vercel vs Company VPS/On-Prem), PostgreSQL provisioning, S3/Blob private CV storage, SMTP/SPF/DKIM credentials, SMS/CRM decisions, and DNS/GSC access.

### Waiting for Company Confirmation (`docs/COMPANY_CONFIRMATIONS_REQUIRED.md`)
- Employee count (`150+` vs `2,000+`), customer count (`5,000+` vs `800+`), active factory (`Industrial Park #2` vs `#3`), warranty (`12–24m` vs `24m`), `mm` vs `cm` dimension units, 2 spec-less products, 4 FAQ-only machines, Kurdish (`ku`) scope, Spare Parts/WooCommerce scope, and provincial agent contacts.

### Waiting for Content Export (`docs/CONTENT_MIGRATION_EXECUTION_PLAN.md`)
- WordPress WXR/DB export for 93+ blog/event posts, original media assets, high-res certificate scans, and downloadable PDF catalogs.

### Waiting for Implementation (After IT & Company Sign-Off)
- Phase 7 backend APIs (leads persistence, CV upload, email/SMS/CRM notifications, CMS), Phase 8 Admin Panel, and activating deduplicated `301` redirects in `vercel.json`.

### Waiting for Final Production Verification
- End-to-end staging form/CV/CMS tests, DB backup & restore drill, `301` redirect verification, and explicit management GO approval before DNS cutover.
