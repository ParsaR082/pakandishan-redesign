# IT Meeting Brief — Pak Andishan Website Replacement

**Branch:** `feat/production-rebuild`  
**Current Status:** Frontend, 5-language routing/UI (`fa`, `en`, `ar`, `tr`, `ru`), restored business pages, technical SEO foundations, and bundle code-splitting are complete and verified (`tsc --noEmit` 0 errors, 28/28 unit tests, `vite build` 0 warnings). **Production cutover is NO-GO** pending IT infrastructure provisioning, legacy content export, and management confirmations.

## 1. Existing Architecture & Technologies
- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, GSAP 3.15, Lenis, Recharts.
- **Hosting (Current Preview):** Vercel (`vercel.json` static SPA + `robots.txt`/`sitemap.xml` exclusions).
- **Legacy Production (`pakandishan.com`):** WordPress + WooCommerce + Rank Math SEO on Apache.

## 2. Mandatory Questions IT Must Answer (With Rationale)

| # | Question for IT | Why the Answer Matters |
|---|---|---|
| **M-01** | **Hosting Target:** Will production run on Vercel, or on Pak Andishan's own VPS / on-premise server (e.g., Iran-hosted Docker/Node)? | Determines whether backend APIs use Vercel Serverless Functions (`/api/*`) or a standalone Node/Docker service, and how `301` redirects are served. |
| **M-02** | **Database Provisioning:** Can IT provision a managed PostgreSQL instance (`DATABASE_URL`) for both staging and production? | Required to persist consultation leads, career applications, CMS products/articles, FAQs, and representatives. |
| **M-03** | **Legacy WordPress & WooCommerce Access:** Can IT provide a WordPress XML/WXR export (or read-only DB/WP-Admin access) for `pakandishan.com`? | Needed to migrate the remaining 93+ blog/event posts and their original media assets without manual copy-paste. |
| **M-04** | **E-Commerce & Spare Parts Scope:** Is WooCommerce (`/my-account/`, Cart, `فروش قطعات`) being retired in favor of quote-based forms, or must online checkout remain? | Determines whether payment gateways, customer auth, and order tables are required in Phase 7–8. |
| **M-05** | **File & CV Object Storage:** Will IT provide an S3-compatible bucket (e.g., AWS S3, ArvanCloud S3, MinIO) or Vercel Blob for **private** CV uploads and public CMS media? | CV uploads contain personal applicant data (PII) and must live in a private bucket with short-lived signed URLs. |
| **M-06** | **SMTP / Email Delivery:** Which SMTP server or transactional email API (`noreply@pakandishan.com`) is authorized, and what are the recipient sales/HR addresses? | Without verified SPF/DKIM and SMTP credentials, consultation and career alerts cannot be delivered reliably. |
| **M-07** | **DNS & Cutover Window:** Who controls `pakandishan.com` DNS (NS/A/CNAME records), and what is the approved rollback SLA? | Required to plan zero-downtime SSL issuance and preserve legacy WordPress on a fallback IP during cutover. |

## 3. Optional Questions (Confirm if In-Scope)

| # | Question for IT | Why the Answer Matters |
|---|---|---|
| **O-01** | **SMS Gateway:** Does sales/HR require instant SMS alerts (e.g., Kavenegar / Melipayamak) on form submission? | Requires SMS API key, dedicated sender line, and approved message templates. |
| **O-02** | **CRM Integration:** Should consultation leads push to an existing CRM (webhook/REST API) in addition to the Admin Inbox? | Avoids duplicate manual data entry for the sales team. |
| **O-03** | **Google Search Console & Analytics:** Can IT grant view/admin access to GSC and GA4 for `pakandishan.com`? | Allows baseline traffic measurement and post-cutover `sitemap.xml` / 404 monitoring. |

## 4. Required Credentials & Access (Deliver via Secure Vault — Never in Git)
- **Mandatory:** `DATABASE_URL` (staging & prod), Object Storage keys (`S3_BUCKET`, `S3_ACCESS_KEY`, `S3_SECRET_KEY`, `S3_ENDPOINT` or `BLOB_READ_WRITE_TOKEN`), `SMTP_HOST`/`PORT`/`USER`/`PASS` (or `RESEND_API_KEY`), WordPress export / read-only access, DNS panel access.
- **Optional:** `SMS_API_KEY`, `CRM_WEBHOOK_URL`/`CRM_API_KEY`, Google Search Console access.

## 5. Backup & Disaster Recovery Requirements
- **Database:** Automated daily snapshots + Point-In-Time Recovery (PITR) with ≥ 14-day retention; mandatory restore drill before launch.
- **Object Storage:** Bucket versioning enabled for CMS media and private CV uploads.
- **Cutover Rollback:** Keep legacy Apache/WordPress origin live on an internal IP/subdomain during DNS switch so DNS can revert in < 5 minutes if needed.
