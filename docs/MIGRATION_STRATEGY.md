# Migration Strategy (`pakandishan.com` -> Redesign)

## 1. URL & SEO Preservation
- Original site has **197 indexed sitemap URLs** (`fa` at root `/...`, plus `/en/`, `/ar/`, `/tr/`, `/ru/`, `/ku/`).
- New frontend implements **language-prefixed routing**:
  - `fa` (default): `/`, `/products`, `/about`, `/export`, `/services`, `/blog`, `/contact`, `/faq`, `/units`, `/founder`, `/events`, `/representatives`, `/used-machinery`, `/careers`
  - `en`, `ar`, `tr`, `ru`: `/:lang/...` (e.g., `/en/products`, `/ar/about`, `/tr/contact`, `/ru/blog`).
- Every original URL in `docs/URL_REDIRECT_MAP.csv` maps to its closest semantic equivalent via `301` redirects in `vercel.json`.

## 2. Content & Blog Migration
- 20 core machines are already migrated in `src/data/pakandishanCatalog.ts`.
- 6 blog articles are migrated; the remaining **80+ Persian blog articles** and **20+ news/event posts** should be exported from WordPress XML/REST (once WP export or admin access is provided) and imported into the Phase 7 CMS/DB after editorial review.

## 3. Cutover Sequence (Only After Explicit Approval)
1. Provision DB, object storage, and SMTP/CRM secrets (`DEP-04`, `DEP-05`).
2. Resolve all 10 company confirmations (`docs/COMPANY_CONFIRMATIONS_REQUIRED.md`).
3. Verify staging preview against all Phase 11 QA journeys.
4. Configure DNS / SSL on Vercel, verify `301` redirects, submit updated `sitemap.xml` in Google Search Console, and monitor 404 logs.
