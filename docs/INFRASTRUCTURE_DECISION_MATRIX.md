# Infrastructure Decision Matrix

> **Note:** No final backend architecture is selected yet. Final selection depends on IT responses to `docs/IT_MEETING_BRIEF.md`.

| Dimension | Option A: Vercel + Managed Postgres + S3/Blob | Option B: Company VPS / On-Prem Docker (Node + Postgres + MinIO) | Option C: Headless WordPress/WooCommerce + Vercel Frontend | Option D: Managed BaaS (Supabase + Vercel) |
|---|---|---|---|---|
| **Existing Infra Fit** | Best if Pak Andishan adopts cloud SaaS hosting | Best if company requires data residency inside Iran / own servers | Reuses existing Apache/WP/WooCommerce server | Best for rapid startup if international cloud is permitted |
| **Frontend Compatibility** | Native (zero CORS issues via `/api/*`) | High (REST API via `api.pakandishan.com`) | Medium (requires WP REST/GraphQL + WooCommerce API adapters) | High (REST/SDK + Vercel) |
| **Database Availability** | Managed PostgreSQL (Neon/RDS) | Self-managed PostgreSQL in Docker | Existing MySQL/MariaDB (WordPress schema) | Managed PostgreSQL |
| **Auth & RBAC** | Custom JWT/HttpOnly sessions or Clerk/Auth0 | Custom JWT/HttpOnly sessions or Keycloak | WordPress Roles / JWT plugin | Built-in Supabase Auth + RLS |
| **File & CV Storage** | Vercel Blob or S3-compatible private bucket | Local MinIO S3 or ArvanCloud S3 | `wp-content/uploads` (needs private CV protection) | Supabase Storage (private bucket) |
| **Email & SMS** | Resend/SMTP + Iranian SMS API via Serverless | Direct SMTP + Iranian SMS API (no geo-blocks) | WP SMTP plugin + SMS plugin | Edge Functions + SMTP/SMS |
| **Deployment & Maintenance** | Very low ops (Git push deploys) | Medium–High ops (OS, SSL, Docker, backups) | Medium ops (WP core/plugin security patching) | Low ops |
| **Security & Backups** | Provider-managed TLS & PITR backups | IT-managed firewall, TLS, cron `pg_dump` | Requires strict WP hardening & WAF | Provider-managed TLS & daily backups |
| **Operational Cost** | Predictable SaaS tiering (bandwidth/DB) | Fixed VPS/server cost; no per-seat fees | Existing server cost + maintenance | Predictable SaaS tiering |
