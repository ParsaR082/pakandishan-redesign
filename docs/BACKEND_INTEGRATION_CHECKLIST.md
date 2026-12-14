# Backend Integration Checklist

> **Status:** Technical Readiness Checklist — No database provisioned or backend implemented until infrastructure and company requirements are confirmed.

| Domain | Required Confirmation / Artifact | Current State | Blocking Dependency |
|---|---|---|---|
| **1. Database Type & Access** | Select managed RDBMS (e.g., PostgreSQL on Neon/Supabase/RDS); provide `DATABASE_URL` & staging/prod isolation | Not provisioned | `DEP-04` |
| **2. Existing Backend Source Code** | Confirm whether legacy WordPress/WooCommerce DB or custom APIs will be exported or retired | Inaccessible (only public HTML observed) | `DEP-04` / WP Admin |
| **3. API Documentation** | Confirm target API runtime (Vercel Serverless Functions `/api/*` vs external Node/Go/Python service) against `docs/API_CONTRACT.md` | Contract defined, server unbuilt | `DEP-04` |
| **4. Authentication** | Select Admin auth provider (JWT/HttpOnly session, Clerk, Auth0, or OAuth) and password/MFA policy | Not configured | `DEP-04` |
| **5. File & Image Storage** | Provision S3-compatible bucket or Vercel Blob for CMS product/article media + CDN domain | Local static WebPs only | `DEP-04` |
| **6. CV Uploads** | Provision **private** object storage bucket with signed download URLs, MIME/magic-byte check (`PDF`/`DOCX`), max 5 MB limit, and AV scan policy | Careers form UI only; no upload endpoint | `DEP-04` |
| **7. SMTP & Email Delivery** | Provide verified sender domain (`noreply@pakandishan.com`), SPF/DKIM records, and SMTP/Resend/SES credentials + recipient sales/HR emails | Not configured | `DEP-05` |
| **8. SMS Delivery** | Confirm whether Iranian SMS gateway (e.g., Kavenegar/Melipayamak) is required for instant lead/applicant alerts and provide API key + line number | Not configured | `DEP-05` |
| **9. CRM Integration** | Confirm whether leads must push to an external CRM webhook (e.g., Didar, PayamGostar, HubSpot) or remain in Admin Inbox | Not configured | `DEP-05` |
| **10. Hosting & Deployment** | Confirm Vercel team/plan limits (serverless timeout, bandwidth, edge redirects) or alternative VPS/Docker hosting | Frontend hosted on Vercel | `DEP-07` |
| **11. Backups & Restoration** | Configure automated daily DB snapshots + PITR + object storage versioning, and run a documented restore drill before launch | Not applicable until DB exists | `DEP-04` |
