# Implementation Roadmap

| Phase | Scope | Execution Status | Dependencies / Blockers |
|---|---|---|---|
| **Phase 0** | Discovery, Git branch (`feat/production-rebuild`), baseline build/tests | **Completed** | None |
| **Phase 1** | Content inventory, conflict register, product data requirements | **Completed** | Company confirmation required on flagged conflicts |
| **Phase 2** | Backend architecture, data model, API contract, migration strategy | **Completed** | Backend hosting/DB/CRM/SMTP decisions |
| **Phase 3** | Technical foundation: URL locale prefixes, genuine 404s, dynamic meta/canonical/hreflang/JSON-LD | **In Progress** | None (architecture-independent frontend) |
| **Phase 4** | Complete i18n (`fa`, `en`, `ar`, `tr`, `ru`) + localization completeness test | **In Progress** | `ku` (Kurdish) awaiting company confirmation |
| **Phase 5** | Design & UX repair (submit button clip, hero scrim, spark contrast, `/products` seam, scroll/canvas perf) | **In Progress** | None |
| **Phase 6** | Restore missing business pages (FAQ, Units, CEO Bio, Events, Representatives, Used Machinery, Careers UI) | **In Progress** | Full agent list, 80+ blog migration, spare parts e-commerce decision |
| **Phase 7** | Real backend endpoints (leads, CV upload, CMS) | **Blocked** | DB, object storage, SMTP/SMS/CRM credentials & hosting choice |
| **Phase 8** | Admin Panel | **Blocked** | Auth strategy & Phase 7 backend approval |
| **Phase 9** | SEO & URL migration (`robots.txt`, `sitemap.xml`, `URL_REDIRECT_MAP.csv`, `vercel.json` redirects) | **In Progress** | Final approval of domain cutover |
| **Phase 10–11** | Security, performance, accessibility, dead-code removal, full QA | **Pending** | Follows Phases 3–6 & 9 |
| **Phase 12** | Production readiness, env/backup/rollback docs | **Pending** | Explicit approval before production domain switch |
