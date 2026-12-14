# Blocked Tasks Register

| Task ID | Category | Blocked Task | Exact Missing Dependency |
|---|---|---|---|
| **BLK-01** | **Waiting for IT** | Consultation lead DB persistence & email/SMS/CRM notifications | `DATABASE_URL`, SMTP/SPF/DKIM, optional SMS/CRM credentials (`DEP-04`, `DEP-05`) |
| **BLK-02** | **Waiting for IT** | Careers CV upload & HR application persistence | Private S3/Vercel Blob storage & backend API (`DEP-04`) |
| **BLK-03** | **Waiting for Implementation** | Admin Panel implementation (`docs/ADMIN_PANEL_SPECIFICATION.md`) | Approved DB, hosting target, and auth/RBAC strategy (`DEP-04`) |
| **BLK-04** | **Waiting for Company Confirmation** | Resolving 10 company content conflicts (`150+` vs `2000+`, `5000+` vs `800+`, Park #2 vs #3, `12–24m` vs `24m`, `mm` vs `cm`, 4 FAQ machines, Spare Parts, `ku`) | Written sign-off from Pak Andishan management (`DEP-01`, `DEP-02`) |
| **BLK-05** | **Waiting for Content Export** | Migrating 93+ remaining blog/event posts, certificate scans, PDF catalogs, and provincial agent contacts | WordPress WXR/DB export & sales/marketing data (`DEP-03`) |
| **BLK-06** | **Waiting for Final Production Verification** | Activating `301` redirects in `vercel.json` & switching `pakandishan.com` DNS | Completion of `BLK-01..05`, staging E2E verification, DB restore drill, and explicit GO approval (`DEP-07`) |
