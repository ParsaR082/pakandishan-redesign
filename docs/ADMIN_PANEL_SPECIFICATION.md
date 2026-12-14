# Admin Panel Specification

> **Status:** Specification Only — Implementation **BLOCKED** until Phase 7 backend database and authentication strategy are approved.

## 1. User Roles & Permissions (RBAC)

| Role | Dashboard | Products / Specs / Categories | Articles & Events | Reps / Offices / FAQs | Translations & SEO | Media | Leads (`Contact`) | Recruitment (`Careers`) | Users |
|---|---|---|---|---|---|---|---|---|---|
| **Super Admin** | Full | CRUD + Publish | CRUD + Publish | CRUD | CRUD | CRUD | Read / Export / Status | Read / Download CV / Status | Full |
| **Content Editor** | View | CRUD (Draft/Publish) | CRUD + Publish | CRUD | CRUD | Upload / Delete | None | None | None |
| **Sales Manager** | Leads KPI | Read | Read | Read | None | Read | Read / Assign / Export | None | None |
| **HR Manager** | HR KPI | None | None | None | None | None | None | Read / Download CV / Status | None |

## 2. Module Specifications

| Module | Route | Required Fields & Structure | Validation Rules | API Endpoints |
|---|---|---|---|---|
| **Dashboard** | `/admin` | New leads count, pending CVs, published products/articles, recent activity log | Read-only aggregated metrics | `GET /api/admin/stats` |
| **Products** | `/admin/products` | `slug`, `category_id`, `featured`, `is_used`, `status` (`draft`/`published`), `image_url`, localized `name`, `tagline`, `short_desc`, `full_desc`, `highlights[]`, `related_slugs[]` | Unique lowercase slug; required `fa` & `en` titles; valid WebP/PNG media | `GET/POST /api/admin/products`, `PATCH/DELETE /api/admin/products/:id` |
| **Categories** | `/admin/categories` | `slug`, `sort_order`, `image_url`, localized `title`, `subtitle`, `description` | Unique slug; non-negative integer `sort_order` | `GET/POST/PATCH/DELETE /api/admin/categories` |
| **Product Specs** | `/admin/products/:id/specs` | Ordered rows: `sort_order`, localized `label`, localized `value` (with explicit unit `mm`, `kg`, `kW`, `V/A`) | Unit required for dimensional/electrical rows (prevents `cm`/`mm` typos) | `PUT /api/admin/products/:id/specs` |
| **Articles (Blog)** | `/admin/articles` | `slug`, `published_at` (ISO), `read_time_min`, `image_url`, `status`, localized `category`, `title`, `excerpt`, `paragraphs[]` | Unique slug; valid ISO date; `read_time_min >= 1` | `GET/POST/PATCH/DELETE /api/admin/articles` |
| **News & Events** | `/admin/events` | `event_year`, `event_date_iso`, `location`, `image_url`, localized `title`, `summary`, `body` | Explicit historical event date (no bulk-import date distortion) | `GET/POST/PATCH/DELETE /api/admin/events` |
| **Representatives** | `/admin/representatives` | `province_code`, localized `province_name`, `agent_name`, `phone`, `mobile`, localized `address`, `is_active` | Valid Iranian phone format; valid province code (01–31) | `GET/POST/PATCH/DELETE /api/admin/representatives` |
| **Offices** | `/admin/offices` | `slug`, `phone`, `landline`, `extension`, `postal_code`, `working_hours`, localized `city`, `role`, `address` | Valid 10-digit postal code; valid phone/extension | `GET/PATCH /api/admin/offices` |
| **FAQs** | `/admin/faqs` | `category`, `sort_order`, `is_published`, localized `question`, `answer` | Non-empty `fa` & enabled locale Q&A | `GET/POST/PATCH/DELETE /api/admin/faqs` |
| **Translations** | `/admin/translations` | Key-value UI dictionary per enabled locale (`fa`, `en`, `ar`, `tr`, `ru`, optional `ku`) with missing-key filter | Warn/block publish if required locale string is empty | `GET/PATCH /api/admin/translations/:locale` |
| **Media Library** | `/admin/media` | `file_key`, `url`, `mime_type`, `width`, `height`, `size_bytes`, localized `alt_text` | Enforce WebP/AVIF/JPG/PNG <= 2 MB for images; require `alt_text` | `POST /api/admin/media`, `DELETE /api/admin/media/:id` |
| **Contact Requests** | `/admin/leads` | Read-only customer submission (`full_name`, `phone`, `machine_slug`, `description`, `locale`, `source_url`, `created_at`) + editable `status` (`new`, `contacted`, `quoted`, `closed`), `internal_notes` | Status enum validation; CSV export restricted to `Sales`/`Admin` | `GET /api/admin/leads`, `PATCH /api/admin/leads/:id` |
| **Recruitment** | `/admin/careers` | `full_name`, `phone`, `role_category`, `created_at`, `status` (`new`, `reviewed`, `interview`, `rejected`), signed CV download link | Signed short-lived URL (60s TTL) for private CV bucket; HR/Admin only | `GET /api/admin/applications`, `GET /api/admin/applications/:id/cv` |
| **SEO Metadata** | `/admin/seo` | Per-route/entity `seo_title`, `seo_description`, `canonical_override`, `noindex`, `redirect_rules` | Title <= 65 chars; Description <= 160 chars; redirect loop check | `GET/PUT /api/admin/seo` |
