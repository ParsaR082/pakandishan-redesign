# Backend Architecture Specification

> **Status:** Architecture Specification Only — Implementation **BLOCKED** pending database, object storage, and notification/CRM credentials (`DEP-04`, `DEP-05`).

## 1. Existing Backend Discovery
- Public inspection of `https://pakandishan.com/` shows WordPress + WooCommerce + Rank Math SEO on Apache, but **no database access, REST API documentation, WP credentials, or hosting access** were provided in this workspace.
- Therefore, no assumption is made about reusing the legacy WordPress database directly.

## 2. Recommended Target Architecture
Because the frontend is deployed on Vercel (`vercel.json`), a decoupled API + managed database + object storage architecture fits cleanly without forcing a framework rewrite:
1. **API Layer:** Vercel Serverless Functions (`/api/*`) or a dedicated Node/TypeScript backend service with strict schema validation (e.g., Zod), rate limiting, and anti-bot verification.
2. **Database:** Managed relational database (e.g., PostgreSQL) for structured multilingual catalog, leads, job applications, FAQs, representatives, and CMS content.
3. **Object Storage:** S3-compatible or Vercel Blob storage for CV uploads (PDF/DOCX, private bucket with signed URLs) and product/article media.
4. **Notifications:** Transactional email (SMTP/Resend) + optional SMS gateway (e.g., Kavenegar) for instant sales/HR alerts on new inquiries.
5. **Authentication & Admin Panel (Phase 8):** Session/JWT or OAuth/RBAC protecting `/admin/*` endpoints (`ADMIN`, `EDITOR`, `SALES`, `HR` roles).
6. **Frontend Resilience:** Frontend form services (`src/services/api.ts`) will use typed request/response contracts with graceful error handling and explicit configuration checks (`VITE_API_BASE_URL` or `/api/*`) so no silent mock success occurs in production.
