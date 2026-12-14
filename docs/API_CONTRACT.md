# API Contract

> **Status:** Contract Defined — Server endpoints **BLOCKED** on DB/Storage/SMTP credentials (`DEP-04`, `DEP-05`).

## Public Endpoints
- `GET /api/health` -> `{ status: 'ok', timestamp }`
- `GET /api/products?locale=fa&category=lavash&q=...` -> `{ items: Product[], total: number }`
- `GET /api/products/:slug?locale=fa` -> `{ product: Product, related: Product[] }`
- `GET /api/articles?locale=fa&type=blog` -> `{ items: Article[], total: number }`
- `GET /api/articles/:slug?locale=fa` -> `{ article: Article }`
- `GET /api/faqs?locale=fa` -> `{ items: FaqItem[] }`
- `GET /api/representatives?locale=fa&province=...` -> `{ items: Representative[] }`
- `POST /api/consultations`
  - **Body:** `{ fullName: string, phone: string, machineType: string, description?: string, locale: string, sourceUrl: string }`
  - **Responses:** `201 Created` `{ id, referenceCode, receivedAt }` | `400 Bad Request` `{ errors }` | `429 Too Many Requests` | `503 Service Unavailable`
- `POST /api/careers` (`multipart/form-data`)
  - **Fields:** `fullName`, `phone`, `roleCategory`, `gender`, `housingStatus`, `maritalStatus`, `militaryExemption`, `experience`, `cvFile` (PDF/DOCX <= 5MB)
  - **Responses:** `201 Created` `{ id, referenceCode }` | `400` / `413` / `429` / `503`

## Protected Admin Endpoints (Phase 8)
- `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`
- `CRUD /api/admin/products`, `/api/admin/articles`, `/api/admin/faqs`, `/api/admin/representatives`, `/api/admin/leads`, `/api/admin/applications`, `/api/admin/media`
