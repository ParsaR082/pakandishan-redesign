# Content Migration Execution Plan

All source items, target routes, languages, and current statuses are tracked in `docs/CONTENT_MIGRATION_MATRIX.csv` (138 rows) and `docs/URL_REDIRECT_MAP.csv` (195 unique original URLs).

## 1. WordPress Export Requirements
- Request a full **WordPress WXR (XML)** export (Posts, Pages, Products, Media attachments, Rank Math SEO meta) or read-only REST/DB access from IT.
- Do **not** rely on scraped HTML snippets for the remaining 93+ blog/event posts.

## 2. Article & Media Migration (`102` Original Posts)
- **Completed:** 6 core articles (`article-10772`, `article-2247`, `article-1648`, `article-9690`, `article-1116`, `article-8542`) migrated with 5-language copy and WebP thumbnails.
- **Pending Export (`93` non-Kurdish + `3` Kurdish posts):** Once exported, import clean HTML/Markdown bodies into the Phase 7 CMS, convert featured images to WebP, preserve original publish dates (correcting the bulk-imported May 2025 event dates), and assign `alt` text.

## 3. Product Data Verification (`20` Models + `4` FAQ-Only Machines)
- Engineering must confirm whether dimension values on the 18 existing spec tables (e.g., `6500 × 1800 × 1900`) are **millimeters (`mm`)** rather than `سانتیمتر`.
- Engineering must provide verified specs for `sesame-sprinkler` and `dough-cutting-system` (both had 0 spec tables on `pakandishan.com`).
- Management must confirm whether the 4 FAQ-only machines (Conical Rounder, Dough Divider, 40kg Spiral Mixer, Deck Oven) should be added with verified photos and specs.

## 4. Translation & Confirmation Requirements
- Resolve all 10 company conflicts in `docs/COMPANY_CONFIRMATIONS_REQUIRED.md` (`150+` vs `2,000+` staff, `5,000+` vs `800+` clients, Industrial Park #2 vs #3, `12–24m` vs `24m` warranty).
- Confirm whether Kurdish (`ku`) is required (currently `3` blog posts and `12` total sitemap URLs on original).

## 5. Representatives, Offices & Historical Assets
- Obtain verified provincial agent names, cities, and phone numbers for `/representatives` (original site has a broken map placeholder).
- Obtain confirmation on named sales/after-sales staff extensions from `/تماس-با-ما/`.
- Collect high-resolution scans of active certificates (ISO 9001, CE, Iran National Standard) and any downloadable PDF machine catalogs.

## 6. SEO Metadata & Redirect Validation
- Map every migrated article's original slug (`URL_REDIRECT_MAP.csv`) to its final CMS slug so `301` redirects point directly to the exact article rather than `/blog`.
- Activate deduplicated `301` rules in `vercel.json` only after staging validation and explicit cutover approval.
