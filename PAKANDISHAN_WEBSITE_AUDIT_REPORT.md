# Comprehensive Website Audit & Redesign Gap Analysis
## Pak Andishan (`pakandishan.com` vs `pakandishan-redesign.vercel.app`)

**Audit Date:** December 12, 2026  
**Original Production Website:** `https://pakandishan.com/`  
**New Redesign (Frontend Only):** `https://pakandishan-redesign.vercel.app/`  
**Audit Scope:** Content Extraction & Conflict Analysis, Live Browser QA, Source Code Inspection (Read-Only), Technical SEO & Migration Readiness, Frontend-to-Backend Dependency Analysis  

---

## 1. Executive Summary

**Launch Readiness Verdict: NOT READY FOR PRODUCTION LAUNCH.**

The redesigned Pak Andishan website (`https://pakandishan-redesign.vercel.app/`) delivers a modern, dark-themed industrial aesthetic, a well-structured 20-product catalog with technical specification tables, interactive thermal/KPI dashboards, and zero console/hydration errors or horizontal overflow across tested desktop (`1440px`), tablet (`768px`), and mobile (`360px`) viewports.

However, **replacing `https://pakandishan.com/` with the current redesign in its present state would cause severe business, UX, multilingual, and SEO damage**:

1. **Critical UI Defect on Primary Conversion CTA:** The contact form submit button (`button[type="submit"]`) on both `/` and `/contact` is severely squeezed and visually clipped across all 5 languages on desktop (`1440px`) and tablet (`768px`) (e.g., `"ارسال درخواست مشاوره رایگان"` clips to `"رخواست مشاور"`).
2. **Severe Multilingual & Localization Gaps:** The original site supports **6 languages** (`fa`, `en`, `ar`, `tr`, `ru`, `ku`). The redesign drops Kurdish (`ku`) completely, and leaves Arabic (`ar`), Turkish (`tr`), and Russian (`ru`) subpages (`/about`, `/services`, `/export`, `/contact`, `/blog`, `/products` headers) largely untranslated—falling back to English headings and Persian body lists/dates.
3. **Critical Technical SEO & Migration Blockers:** The redesign is a client-side React SPA with `vercel.json` rewriting all non-asset routes to `/index.html`. Consequently:
   - `/robots.txt` and `/sitemap.xml` return `index.html` instead of valid crawler directives/sitemaps.
   - Every route (`/products`, `/about`, `/blog`, etc.) serves the identical static `<title>` and `<meta name="description">`.
   - Non-existent URLs return HTTP `200` (soft 404) and render the homepage.
   - All **197+ indexed URLs** on `pakandishan.com` (including 102 blog posts, 56 pages, 39+ product URLs, and `/en/`, `/ar/`, `/tr/`, `/ru/`, `/ku/` language trees) have **no 301 redirect mapping** and **no `hreflang` or `canonical` tags**.
4. **Missing Core Business Pages & Features:** Key production pages—including **Authorized Representatives (`/نمایندگان-پاک-اندیشان/`)**, **Company Units (`/واحد-ها/`)**, **News & Events (`/اخبار-رویداد/`)**, **FAQ (`/سوالات-متداول/`)**, **Careers (`/استخدام-نیروی-کار/`)**, **Used Machinery (`/دستگاه-نانوایی-دست-دوم/`)**, **Founder Bio (`/حمید-پاشایی/`)**, **Individual Sales/After-Sales Extensions**, and **Spare Parts / WooCommerce E-Commerce flows**—are absent.
5. **Visual Legibility & Asset Issues:** Hero `<h1>` and eyebrow text collide directly with bright factory signage in the background photo; welding sparks reduce text contrast in lower homepage sections; and `/products` exhibits a sharp horizontal background seam.
6. **Frontend-Only Architecture:** All forms, search, and catalog data are static/simulated client-side with zero backend persistence or CMS integration.

---

## 2. Audit Scope and Methodology

### Inspection Methods Used
1. **Original Website Automated & Structural Extraction (`https://pakandishan.com/`):**
   - Parsed `robots.txt`, `sitemap_index.xml`, `page-sitemap.xml` (56 URLs), `product-sitemap.xml` (39 URLs), and `post-sitemap.xml` (102 URLs).
   - Extracted and analyzed full HTML/text, headings, metadata, forms, phone numbers, images, and specification tables across all **23 Persian pages** and **16 Persian product pages**, plus navigation links.
2. **Redesign Live Browser QA (`https://pakandishan-redesign.vercel.app/`):**
   - Live browser inspection across Desktop (`1440×900`), Tablet (`768×1024`), and Mobile (`390×844` and `360×800`).
   - Tested all routes (`/`, `/products`, `/products/<slug>`, `/about`, `/export`, `/services`, `/blog`, `/blog/<slug>`, `/contact`), all 5 languages (`fa`, `en`, `ar`, `tr`, `ru`), interactive filters, dashboard tabs, mobile menu, and form submission/validation.
   - Monitored HTTP status codes, network requests, image loading, and console/runtime errors.
3. **Read-Only Source Code & Build Inspection (`d:\Projects\UrumSima\packandishan`):**
   - Reviewed `index.html`, `vercel.json`, `package.json`, `src/App.tsx`, `src/context/RouterContext.tsx`, `src/data/pakandishanCatalog.ts`, `src/data/products.ts`, `src/data/navigation.ts`, page components, UI components, and `dist/assets/` bundle sizes without modifying any file.

---

## 3. Original Website Content Inventory

`https://pakandishan.com/` runs on WordPress + WooCommerce + Rank Math SEO (Apache server). Its XML sitemaps list **197 URLs** across **6 languages** (`fa`, `en`, `ar`, `tr`, `ru`, `ku`), plus WooCommerce category/account pages.

### 3.1 Sitemap & Language Distribution

| Sitemap | Total URLs | `fa` | `en` | `ar` | `tr` | `ru` | `ku` |
|---|---:|---:|---:|---:|---:|---:|---:|
| `page-sitemap.xml` | 56 | 23 | 9 | 6 | 6 | 6 | 6 |
| `product-sitemap.xml` | 39 | 16 | 5 | 7 | 4 | 4 | 3 |
| `post-sitemap.xml` | 102 | 86 | 4 | 3 | 3 | 3 | 3 |
| **Total Sitemap URLs** | **197** | **125** | **18** | **16** | **13** | **13** | **12** |

### 3.2 Core Persian Pages Inventory (`pakandishan.com`)

| Page / Purpose | Exact URL | Page Title | Key Content / Functionality |
|---|---|---|---|
| **Homepage** | `https://pakandishan.com/` | شرکت ماشین سازی پاک اندیشان | Hero ("تحولی در صنعت نان"), About summary, KPI counters, 4-pillar structure, product showcase, consultation form (`2` forms on page), `31` images (`8` missing alt). |
| **About Us** | `https://pakandishan.com/درباره-ما/` | درباره ما - پاک اندیشان | Founded `1382`, Urmia Industrial Park No. 2 (`1389`), new factory `1393` (`13,000 m²` area, `6,000 m²` built), `150+` staff, ISO 9001, CE, National Standard, R&D cert, links to CEO, Certificates, Units, Careers. |
| **CEO / Founder** | `https://pakandishan.com/حمید-پاشایی/` | حمید پاشایی - شرکت ماشین سازی پاک اندیشان | Bio of Eng. Hamid Pashaei (born 20 Farvardin 1352), 4-roller dough sheeter invention, Entrepreneur of the Year (`1395`, `1396`), national/provincial media presence. |
| **Contact Us** | `https://pakandishan.com/تماس-با-ما/` | تماس با ما - شرکت ماشین سازی پاک اندیشان | Factory address (35 km Salmas Rd, Industrial Park No. 3, North Talashgaran Blvd, Postal Code `5755143336`, PO Box `57157686`), hours (Sat–Wed `09:00–17:00`), Sales `09960786617` + 5 named sales reps with extensions (`11, 12, 14, 15, 17`), After-sales `09146259904` + 3 named reps (`32, 33, 39`), `2` forms. |
| **Company Offices** | `https://pakandishan.com/دفاتر-شرکت/` | دفاتر شرکت - شرکت ماشین سازی پاک اندیشان | **Tabriz:** Abresan Crossroad, Kooy-e Mehregan 3, Diba Bldg, Floor 2 (ext `200, 201`). **Tehran:** Sohrevardi, Se-Rah Malek, opposite Turkmenistan, No. 18, Floor 2, Unit 4 (ext `300`). |
| **Representatives** | `https://pakandishan.com/نمایندگان-پاک-اندیشان/` | نمایندگان پاک اندیشان | Province dropdown list (31 provinces + Persian Gulf islands) + phone `09960786617`. Contains broken placeholder text (see Section 4). |
| **Certifications & Awards** | `https://pakandishan.com/گواهی-ها/` | گواهی ها - شرکت ماشین سازی پاک اندیشان | ISO 9001, CE Europe, Iran National Standard; 8 historical awards/plaques from `1390` to `1396` (R&D plaque `1390`, Exemplary Industrial Unit `1390`/`1395`, Quality `1390`, Customer Satisfaction `1391`, HSEE `1395`, Entrepreneur `1395`, Top Economic Activist `1396`). |
| **Company Units** | `https://pakandishan.com/واحد-ها/` | واحد ها - شرکت ماشین سازی پاک اندیشان | 4 departments: R&D, After-Sales, Technical & Engineering, Quality Control (QC) + production line photo gallery. |
| **Exports** | `https://pakandishan.com/صادرات-دستگاه/` | صادرات دستگاه نانوایی - شرکت ماشین سازی پاک اندیشان | Exports to `30+` countries; explicitly lists **31 countries** (Russia, Australia, UAE, Ukraine, Canada, USA, Germany, Finland, Azerbaijan, Kazakhstan, Sweden, Uzbekistan, Norway, Belarus, Japan, Denmark, UK, Switzerland, Belgium, Turkmenistan, Georgia, Turkey, Iraq, Oman, Lebanon, Syria, Greece, Qatar, India, Kuwait, Cyprus). |
| **After-Sales List** | `https://pakandishan.com/لیست-خدمات-پس-از-فروش/` | لیست خدمات پس از فروش | 24-hour technical support, spare parts supply, periodic visits, warranty terms (conflicting 24m vs 12–24m). |
| **After-Sales Details** | `https://pakandishan.com/خدمات-پس-از-فروش-شرکت-پاک-اندیشان/` | خدمات پس از فروش شرکت پاک اندیشان | Pak Andishan Training Center for technicians/installers; spare parts stocked before model production. |
| **FAQ** | `https://pakandishan.com/سوالات-متداول/` | سوالات متداول | Product list, standards, factory visit coordination, free nationwide installation & operator training. |
| **Careers** | `https://pakandishan.com/استخدام-نیروی-کار/` | استخدام نیروی کار | Recruitment form with CV upload + fields (QC, CNC/Lathe, Assembly, Welding, Digital Marketing, Warehouse, Engineering, Sales, Admin, Accounting, After-Sales; gender, housing, marital status, military service). |
| **Used Machinery** | `https://pakandishan.com/دستگاه-نانوایی-دست-دوم/` | دستگاه نانوایی دست دوم | Refurbished/inspected second-hand bakery machines with limited warranty; mentions landline `04433746097` and `09960786617`. |
| **News & Events** | `https://pakandishan.com/اخبار-رویداد/` | اخبار و رویداد ها - پاک اندیشان | 20+ exhibition, award, and workshop posts (from `1396` through `1403`). |
| **Blog** | `https://pakandishan.com/بلاگ/` | بلاگ - شرکت ماشین سازی پاک اندیشان | 86 Persian articles on baking science, dough troubleshooting, flour quality, equipment guides. |
| **Category / Landing Pages** | `/دستگاه-نانوایی/`, `/دستگاه-نانوایی-3/`, `/دستگاه-نانوایی-نان-لواش/`, `/دستگاه-نانوایی-نان-تافتون/`, `/دستگاه-نانوایی-نان-بربری/`, `/خمیر-پهن-کن-نانوایی/`, `/پهن-کن-شاطریار-دستگاه-سه-کاره/` | Category-specific SEO titles | Long-form buying guides, installment purchase info, video embeds, and related product grids. |
| **WooCommerce & Parts** | `/my-account/`, `/product-category/spreader/`, `/product-category/دستگاه-نانوایی/دستگاه-نانوایی-سنگک/` | Account & WooCommerce categories | Login/Register, Shopping Cart (`﷼ 0`), Spare Parts (`فروش قطعات`), Sangak category. |

### 3.3 Original Product Pages (`product-sitemap.xml` + Category Links)
`product-sitemap.xml` lists 16 Persian `/product/` URLs with technical specification tables (city gas, LPG, diesel consumption, weight, dimensions, motor power, electrical requirements, body material, crane transportability):
1. `ست-اتوماتیک-نان-لواش` (Automatic Rotary Lavash Set)
2. `دستگاه-اتوماتیک-سنگک` (Automatic Tunnel Sangak Set)
3. `دستگاه-تونلی-پخت-نان-بربری` (Barbari Tunnel Oven)
4. `کنجد-پاش` (Sesame Sprinkler — no spec table)
5. `دستگاه-اتوماتیک-بربری` (Automatic Barbari Set)
6. `دستگاه-تزریق-بربری` (Barbari & Sangak Dough Injector)
7. `تنور-دوار-نانوایی` (Rotary Bakery Oven)
8. `ست-اتوماتیک-نان-تافتون` (Automatic Taftoon Set)
9. `دستگاه-دسته-بندی-نان` (Bread Stacking Machine)
10. `ست-ربات-نان-لواش-و-تافتون` (Lavash & Taftoon Robot Set)
11. `پهن-کن-معمولی-گردبر-روتاری` (Standard Round Sheeter – Rotary)
12. `پهن-کن-معمولی-مستطیل-بر-روتاری` (Standard Rectangular Sheeter – Rotary)
13. `دستگاه-تونلی-گردان-روتاری` (Rotary Tunnel Oven for Lavash/Taftoon)
14. `میزگردان-نانوایی` (Rotary Bakery Turntable)
15. `سیستم-برش` (Dough Cutting System — no spec table)
16. `ربات-ضربه-زن-نانوایی-شاطر-اتوماتیک-نان` (Automatic Shater Striker Robot)

*(Plus 4 additional product URLs linked from category pages: `سه-کاره-مستطیل-بر-شاطریار`, `سه-کاره-گردبر-شاطریار`, and linear-tunnel sheeters.)*

---

## 4. Original Website Content Conflicts

**CRITICAL:** The original website contains multiple internal contradictions and quality defects that must be confirmed by Pak Andishan before finalizing redesign copy:

| Conflict ID | Topic | Conflicting Statement A (Source URL) | Conflicting Statement B (Source URL) | Status |
|---|---|---|---|---|
| **CONF-01** | **Employee Count** | `+2000 پرسنل متخصص` (2,000+ specialist staff) — `/` (Homepage responsive counter block 1) | `+150 پرسنل متخصص` / `بیش از ۱۵۰ نیروی متخصص` — `/` (blocks 2 & 3) and `/درباره-ما/` | **ORIGINAL WEBSITE CONTENT CONFLICT** |
| **CONF-02** | **Loyal Customer Count** | `+800 مشتریان وفادار` (800+ loyal customers) — `/` (Homepage counter block 1) | `+5000 مشتریان وفادار` (5,000+ loyal customers) — `/` (blocks 2 & 3) | **ORIGINAL WEBSITE CONTENT CONFLICT** |
| **CONF-03** | **Factory Industrial Park** | `شهرک صنعتی شماره ۳` (Industrial Park No. 3, 35 km Salmas Rd) — `/` header & `/تماس-با-ما/` | `از سال ۱۳۸۹ در شهرک صنعتی شماره ۲ ارومیه مستقر است` (Industrial Park No. 2) — `/درباره-ما/` | **ORIGINAL WEBSITE CONTENT CONFLICT** |
| **CONF-04** | **Warranty Duration** | `گارانتی طلایی 24 ماهه` (24-month Golden Warranty) — `/لیست-خدمات-پس-از-فروش/` (body paragraph) | `گارانتی ۱۲ تا ۲۴ ماهه` (12 to 24-month warranty) — `/لیست-خدمات-پس-از-فروش/` (bullet list on same page) | **ORIGINAL WEBSITE CONTENT CONFLICT** |
| **CONF-05** | **Product Catalog vs FAQ** | FAQ (`/سوالات-متداول/`) lists `چانه گرد کن صنعتی`, `تقسیم کن خمیر (دیوایدر)`, `خمیرگیر اسپیرال ۴۰ کیلو`, `فر طبقاتی` | None of these 4 machines appear in `product-sitemap.xml` or the 20-product catalog | **ORIGINAL WEBSITE CONTENT CONFLICT** |
| **CONF-06** | **Dimension Units** | Product spec tables list dimensions such as `6500 × 1800 × 1900 سانتیمتر` (`65m × 18m × 19m`) across `/product/*` | Physically impossible in centimeters; values are clearly millimeters (`mm`) mislabeled as `سانتیمتر` | **ORIGINAL WEBSITE CONTENT CONFLICT** |
| **CONF-07** | **Duplicate Catalog Pages** | `https://pakandishan.com/دستگاه-نانوایی/` | `https://pakandishan.com/دستگاه-نانوایی-3/` (near-identical duplicate page) | **ORIGINAL WEBSITE CONTENT CONFLICT** |
| **CONF-08** | **Broken Placeholder Map** | `/نمایندگان-پاک-اندیشان/` renders raw placeholder text: `get select انتخاب ... متن پیش فرض نقشه در این محل قرار می گیرد` | — | **ORIGINAL WEBSITE DEFECT** |
| **CONF-09** | **Bulk-Imported Event Dates** | `/اخبار-رویداد/` assigns WordPress dates `May 7, 2025`, `May 5, 2025`, `April 30, 2025` to historical events from `1396–1403` | — | **ORIGINAL WEBSITE DEFECT** |

---

## 5. New Website Overall Assessment

The redesign (`https://pakandishan-redesign.vercel.app/`) is built with **React 19, TypeScript, Vite 8, Tailwind CSS v4, GSAP 3.15, Lenis, and Recharts**, hosted on Vercel.

**Strengths:**
- Strong dark industrial aesthetic (`#090908` / `#0b0a09` surfaces, `#e01b22` crimson accents, `IRANYekanX` typography) that feels modern and engineered.
- Clean 20-product catalog (`pakandishanCatalog.ts`) with category filtering, live search, technical spec tables, and pre-filled inquiry routing (`/contact?machine=...`).
- Zero console errors, zero hydration errors, zero broken product/blog images, and zero horizontal overflow at `1440px`, `768px`, and `360px`.
- Thoughtful `prefers-reduced-motion` support (`useReducedMotion`) and skip-to-content accessibility link.

**Critical Weaknesses:**
- **Broken submit button layout** on desktop/tablet contact forms (text clipped).
- **Incomplete localization** (`ar`, `tr`, `ru` pages fall back to English/Persian; `ku` removed).
- **Zero Technical SEO readiness** (no `robots.txt`, no `sitemap.xml`, no dynamic `<title>`/meta, no `canonical`/`hreflang`, soft 404s, no URL-based locale routing).
- **Missing key company pages** (Representatives, Company Units, News/Events, FAQ, Careers, Used Machinery, Founder Bio, Spare Parts).
- **Hero text/background photo collision** and contrast issues in spark-heavy sections.

---

## 6. Page-by-Page Visual and UX Audit

| Route | Visual & Layout Assessment | UX & Functional Findings |
|---|---|---|
| **`/` (Homepage)** | Dark industrial theme with `LogoIntro` splash, Hero, KPI strip + Recharts Thermal Dashboard, Technology, 6 Featured Products, 6 Categories, Advantages, Export Showcase, Latest Blog, Contact Form, Footer. | **Issues:** (1) Hero `<h1>` and kicker overlap bright `"PAK ANDISHAN / ماشین سازی پاک اندیشان"` wall signage in `hero-bg-desktop.webp`/`hero-bg-mobile.webp` across all languages. (2) Welding sparks behind Sections 2, 3, 4 & Footer reduce muted text (`#c2bbb0`) contrast. (3) Contact submit button text clips on `1440px` & `768px`. (4) In `ar`, product descriptions fall back to Persian. |
| **`/products`** | Clean 3-column grid, 7 category tabs (`All (20)`, `Lavash (3)`, `Taftoon (2)`, `Barbari (3)`, `Sangak (1)`, `Sheeters (6)`, `Robotics (5)`), live search input. | **Issues:** (1) Sharp horizontal background seam visible below category tabs on `1440×900`. (2) `<h1>`, subtitle, search placeholder, and `"All Machines (20)"` tab remain in English for `ar`, `tr`, and `ru`. |
| **`/products/<slug>`** | Breadcrumb, machine cutout, highlights, spec table, related machines, CTA. | CTA `"استعلام قیمت و مشاوره این دستگاه"` routes to `/contact?machine=...` and pre-selects the machine. Spec rows/highlights in `ar` fall back to Persian (`pickList` bug). |
| **`/about`** | Company story, machine image, 5 animated KPI counters, 4 certification/award cards. | **Issues:** (1) `<h1>`, story copy, and CTAs only check `language === 'fa' ? ... : ...`, showing English to `ar`, `tr`, `ru`. (2) Entrance opacity/counter animations start visibly mid-transition right after load. |
| **`/export`** | Export overview, 4 regional destination cards, 3 export pillars. | **Issues:** (1) `<h1>` and pillars fall back to English in `ar`, `tr`, `ru`. (2) Country lists in `ar` fall back to Persian (`pickList`). (3) Lists 20+ countries vs original's 31 countries. |
| **`/services`** | Support desk CTA, 4 numbered after-sales pillars. | **Issues:** `<h1>`, intro copy, and CTAs fall back to English in `ar`, `tr`, `ru`; pillar descriptions in `ar` fall back to Persian. |
| **`/blog`** | 3-column grid of 6 technical articles with 16:9 thumbnails, read time, and Jalali dates. | **Issues:** (1) Only 6 articles vs 86+ on original. (2) In `en`, dates remain in Persian Jalali format (`۱۴۰۴/۰۶/۰۱`). (3) In `ar`, `<h1>` is English while article titles/excerpts are Persian. |
| **`/blog/<slug>`** | Clean 780px editorial reader with breadcrumb, image, paragraphs, and 3 related articles. | `paragraphs` in `ar` fall back to Persian (`pickList`); `tr`/`ru` receive English paragraphs. |
| **`/contact`** | 3 office cards (Urmia, Tehran, Tabriz) + Contact Form. | **Issues:** (1) Submit button clips on `1440px` & `768px`. (2) All 3 offices display the same mobile number (`09960786617`) instead of distinct extensions/landlines. (3) `<h1>` falls back to English in `ar`, `tr`, `ru`. (4) Submission is simulated client-side only. |

---

## 7. Original Website vs Redesign Content Comparison

| Original Content / Feature | Original Website (`pakandishan.com`) | New Website (`pakandishan-redesign.vercel.app`) | Difference | Required Action |
|---|---|---|---|---|
| **Languages Supported** | 6 languages (`fa`, `en`, `ar`, `tr`, `ru`, `ku`) | 5 languages (`fa`, `en`, `ar`, `tr`, `ru`) | Kurdish (`ku`) removed; `ar`/`tr`/`ru` subpages incomplete | **INCONSISTENT / MISSING** — Restore `ku` if required by business; complete `ar`/`tr`/`ru` translations |
| **Core Machinery Catalog (20 Models)** | 16 in `product-sitemap.xml` + 4 in category pages | All 20 models in `pakandishanCatalog.ts` | Redesign consolidates all 20 models cleanly | **PRESERVED** (verify spec units `mm` vs `cm` with company) |
| **Homepage Brand & Tagline** | "پاک اندیشان — تحولی در صنعت نان" | "شرکت ماشین‌سازی پاک‌اندیشان — تحولی در صنعت نان و ماشین‌آلات نانوایی" | Core brand identity preserved | **PRESERVED** |
| **Company Founding & Factory Area** | Founded `1382`, `13,000 m²` factory, `6,000 m²` built | Founded `1382` (`2003`), `13,000 m²` factory | Built area (`6,000 m²`) omitted; Park No. 2 vs No. 3 conflict unresolved | **MODIFIED** — Confirm Industrial Park #2 vs #3 |
| **Company Statistics** | Conflicting: `+800`/`+5000` customers, `+2000`/`+150` staff | Standardized to `+500` sales, `+20` yrs, `+5000` clients, `+150` staff, `+30` exports | Redesign picks one side of original's internal conflict | **INCONSISTENT** — Obtain written confirmation from company |
| **Certifications & Awards** | ISO 9001, CE, National Standard + 8 dated awards (`1390–1396`) | 4 cards (ISO 9001, CE, National Standard + R&D/Exemplary Unit) | 5 historical awards (`1391–1396`) condensed/omitted; no certificate scan images | **MODIFIED** — Confirm which awards/scans to keep |
| **Offices & Extensions** | Urmia HQ + Tabriz (ext `200,201`) + Tehran (ext `300`) + 8 named reps | 3 office cards, all using single phone `09960786617` | Named sales/after-sales reps, landline `04433746097`, postal code, hours (`09:00–17:00`) missing | **INCONSISTENT / MODIFIED** — Add distinct extensions, hours, postal code |
| **Authorized Representatives** | `/نمایندگان-پاک-اندیشان/` (31 provinces list, broken map placeholder) | Absent | Entire page/directory missing | **MISSING** — Build clean provincial directory once data is provided |
| **Company Units (R&D, QC, Eng, Service)** | `/واحد-ها/` | Absent as dedicated page (briefly referenced in `/about`) | Department details & production gallery missing | **MISSING** |
| **Founder / CEO Bio** | `/حمید-پاشایی/` | Name mentioned in `/about` only | Dedicated bio & career story missing | **MISSING** |
| **News & Events** | `/اخبار-رویداد/` (20+ exhibition/award posts) | Absent | Entire events archive missing | **MISSING** |
| **FAQ** | `/سوالات-متداول/` | Absent | Entire FAQ page missing | **MISSING** |
| **Careers / Recruitment** | `/استخدام-نیروی-کار/` (form + CV upload) | Absent | Recruitment page & form missing | **MISSING** |
| **Used / Second-Hand Machinery** | `/دستگاه-نانوایی-دست-دوم/` | Absent | Used equipment page & landline missing | **MISSING** |
| **Spare Parts & WooCommerce** | `/product-category/spreader/`, `/my-account/`, Cart | Absent | Spare parts catalog & customer account/cart missing | **MISSING** — Confirm if e-commerce is still needed |
| **Blog Articles** | 86 Persian articles (+16 in other langs) | 6 articles | 80+ Persian articles not migrated; `en` shows Jalali dates | **MODIFIED / MISSING** |
| **Interactive Thermal/KPI Dashboard** | Not present | Interactive 3-line Recharts dashboard & gauges on `/` | Purely illustrative/static frontend simulation | **NEW** — Label clearly as sample/indicative or connect real data |

---

## 8. Missing Pages and Features

The following pages and user-facing features from `pakandishan.com` do not exist in the redesign:
1. **Representatives Directory** (`/نمایندگان-پاک-اندیشان/`)
2. **Careers / Job Application with CV Upload** (`/استخدام-نیروی-کار/`)
3. **Used / Refurbished Machinery** (`/دستگاه-نانوایی-دست-دوم/`)
4. **News & Exhibitions Archive** (`/اخبار-رویداد/`)
5. **Frequently Asked Questions (FAQ)** (`/سوالات-متداول/`)
6. **Company Units & Production Gallery** (`/واحد-ها/`)
7. **Founder / CEO Profile** (`/حمید-پاشایی/`)
8. **Spare Parts Sales & WooCommerce Account/Cart** (`/product-category/spreader/`, `/my-account/`)
9. **Kurdish (`ku`) Language Version** (`/ku/*`)
10. **Sales & After-Sales Staff Directory** (named representatives and direct extensions on `/تماس-با-ما/`)

---

## 9. Design and Responsive Issues

1. **Contact Form Submit Button Clipping (`Contact.tsx` + `KineticButton.tsx`):**
   - **Evidence:** On `1440×900` (`fa`, `en`, `ar`, `tr`, `ru`) and `768×1024` (`fa`), the flex container in `Contact.tsx:385` (`flex flex-col sm:flex-row sm:items-center justify-between gap-4`) lacks `shrink-0` on `KineticButton`. Combined with `.btn-kinetic`'s `overflow: hidden`, the button shrinks to `169.65px` (`fa`) / `186.23px` (`en`), clipping `"ارسال درخواست مشاوره رایگان"` to `"رخواست مشاور"` and `"Submit Consultation Request"` to `"it Consultation Re"`.
2. **Hero Text Colliding with Background Signage (`VideoHeroSection.tsx`):**
   - **Evidence:** `hero-bg-desktop.webp` and `hero-bg-mobile.webp` contain bright factory wall signage (`"PAK ANDISHAN / ماشین سازی پاک اندیشان"`). The hero scrim (`rgba(6,6,6,0.42)` to `0.30`) is too light, causing the white `<h1>` and `#f2545b` kicker to overlap bright background text at `1440×900` and `390×844` across `fa`, `en`, `tr`, and `ru`.
3. **Low Contrast Over Bright Welding Sparks (`section-bg-1.webp`, `section-bg-2.webp`):**
   - **Evidence:** In Sections 2, 3, 4, and Footer on `/`, bright orange welding sparks and white highlights sit behind `#c2bbb0` body text and `#f2545b` labels without dark card backdrops.
4. **Sharp Horizontal Background Seam on `/products`:**
   - **Evidence:** At `1440×900`, the top factory background image terminates abruptly below the category filter tabs, creating a visible horizontal seam.
5. **Persian ZWNJ (نیم‌فاصله) Omissions:**
   - **Evidence:** Minor spacing omissions in rendered text (e.g., `ماشینسازی`, `ماشینآلات`, `تماماتوماتیک` in some headings/titles).

---

## 10. Animation and Interaction Issues

1. **Entrance Animation Visibility Delay on Subpages (`/about`, `/contact`):**
   - **Evidence:** On `/about` and `/contact`, `.heading-enter`, `.subtitle-enter`, and `AnimatedStatValue` counters start visibly mid-fade or mid-count-up (`+102` -> `+500`, `+1022` -> `+5000`) immediately after navigation, settling after ~1–1.5s.
2. **Always-On Full-Screen Canvas Cursor Trail (`NeonCursorTrail.tsx`):**
   - **Evidence:** Renders a full-viewport `<canvas>` on desktop with `ctx.shadowBlur = 14` per segment on pointer movement. While it idles when stationary, `shadowBlur` on a high-DPR canvas is GPU/CPU-expensive on lower-end laptops.
3. **Scroll Event Listener with `getBoundingClientRect()` (`ScrollSectionBackground.tsx`):**
   - **Evidence:** Attaches a `window` `scroll` listener calling `wrapper.getBoundingClientRect()` on every animation frame, which can cause layout thrashing when combined with GSAP `ScrollTrigger` and `Lenis`.
4. **Misleading Component Name (`PersistentVideoBackground.tsx`):**
   - **Evidence:** Named `PersistentVideoBackground` with a `setProgress` stub, but renders a static `<img>` (`factory-bg-desktop.webp`), while `VideoHeroSection` renders a second full-screen image (`hero-bg-desktop.webp`) on top of it.

---

## 11. Frontend Technical Issues

1. **Dead / Unused Code & Unreachable Asset Paths:**
   - `src/components/products/ProductModal.tsx` has **0 imports** anywhere in `src/`.
   - `src/data/products.ts` (`FEATURED_PRODUCTS`, `PRODUCT_CATEGORIES`) and `src/data/assets.ts` (referencing `/src/assets/images/...` which do not exist in `dist/`) and all 12 files in `src/assets/images/` are unused legacy artifacts.
2. **Hardcoded Bilingual Ternaries Breaking `ar`, `tr`, `ru`:**
   - `AboutPage.tsx`, `ServicesPage.tsx`, `ExportPage.tsx`, `ContactPage.tsx`, `ProductsPage.tsx`, `ProductDetailPage.tsx`, `BlogPage.tsx`, `BlogPostPage.tsx`, and `Contact.tsx` use `language === 'fa' ? ... : ...` for headings, buttons, and placeholders, forcing English onto Arabic, Turkish, and Russian users.
   - `pakandishanCatalog.ts:83` (`pickList`) returns `list.fa` for `ar` and `list.en` for `tr`/`ru`, causing Arabic users to see Persian bullet lists, blog paragraphs, and export country names.
3. **Simulated Form & No Error/Network Handling (`Contact.tsx`):**
   - `handleSubmit` only sets local React state (`setSubmittedPayload`); 0 network requests are sent.
4. **Large Initial JS Bundle & Eager Locale Loading (`dist/assets/`):**
   - `index-*.js` is **439 KB** and `LanguageContext-*.js` is **109.6 KB** (all 5 locale dictionaries bundled together upfront rather than lazy-loaded per active language).

---

## 12. SEO Audit

| SEO Dimension | Original (`pakandishan.com`) | Redesign (`pakandishan-redesign.vercel.app`) | Severity |
|---|---|---|---|
| **`robots.txt`** | Valid (`Sitemap: https://pakandishan.com/sitemap_index.xml`) | **Broken:** Returns HTTP `200` with `index.html` (SPA rewrite) | **P0 – Critical** |
| **XML Sitemap** | Valid (`sitemap_index.xml` -> 197 URLs) | **Missing:** `/sitemap.xml` returns HTTP `200` with `index.html` | **P0 – Critical** |
| **Dynamic `<title>` & Meta Description** | Unique per page/product/post via Rank Math | **Static:** Identical `<title>` and `<meta name="description">` on every route | **P0 – Critical** |
| **404 Status Handling** | Proper 404 handling | **Soft 404:** Unknown URLs return HTTP `200` and render Homepage | **P0 – Critical** |
| **Canonical URLs & `hreflang`** | Present (`hreflang` across `fa/en/ar/tr/ru/ku`) | **Absent:** Zero `<link rel="canonical">` or `hreflang` tags | **P0 – Critical** |
| **Multilingual URL Structure** | Distinct indexable paths (`/en/`, `/ar/`, `/tr/`, `/ru/`, `/ku/`) | Client-side state only (`/` for all languages); non-Persian pages unindexable | **P0 – Critical** |
| **Structured Data (JSON-LD)** | Present via Rank Math / WooCommerce | **Absent:** No `Organization`, `Product`, `Article`, or `BreadcrumbList` schema | **P1 – High** |
| **Heading Hierarchy** | Issue on `/دستگاه-نانوایی-نان-بربری/` (`3` H1 tags) | Clean single `<h1>` per page | **Fixed in Redesign** |
| **Image `alt` Attributes** | Multiple missing `alt` attributes (`8` on `/`, `4–5` on subpages) | Meaningful `alt` attributes on product/blog images; decorative backgrounds use `alt=""` | **Improved in Redesign** |

---

## 13. Website Migration Risks

1. **Loss of 197+ Indexed URLs Without 301 Redirects:**
   - Every Persian URL on `pakandishan.com` uses Persian slugs (e.g., `/درباره-ما/`, `/تماس-با-ما/`, `/product/ست-اتوماتیک-نان-لواش/`, `/دستگاه-نانوایی-نان-بربری/`), whereas the redesign uses English slugs (`/about`, `/contact`, `/products/lavash-rotary-automatic-set`, `/products?category=barbari`). Without a comprehensive `301` redirect map in `vercel.json` or middleware, all existing backlinks and search equity will break.
2. **Loss of 80+ Blog Articles & Long-Form Category Landing Pages:**
   - `pakandishan.com` has 86 Persian blog posts and dedicated SEO landing pages (`/دستگاه-نانوایی-نان-بربری/`, `/دستگاه-نانوایی-نان-لواش/`, `/دستگاه-نانوایی-نان-تافتون/`, `/خمیر-پهن-کن-نانوایی/`, `/پهن-کن-شاطریار-دستگاه-سه-کاره/`). Dropping these without redirects or content migration risks severe organic visibility loss.
3. **Loss of Multilingual Indexed Subfolders:**
   - `/en/*`, `/ar/*`, `/tr/*`, `/ru/*`, and `/ku/*` URLs will cease to exist unless URL-prefixed routing and redirects are implemented.
4. **Traffic & Ranking Impact Limitation:**
   - Google Search Console and analytics data were not available for this audit; therefore, exact organic traffic and keyword ranking impact **cannot be measured** and is marked **NOT VERIFIED**.

---

## 14. Backend Dependency Analysis

Because the redesign is currently **frontend-only**, features are classified below to guide future backend/CMS design (without assuming the original site's database or CMS stack):

### 1. Can Remain Static Frontend Content
- Company overview, heritage story, and static certifications (once verified by management).
- Core UI chrome, navigation structure, and static brand assets.

### 2. Requires Dynamic Content / CMS / Backend Support
- **Product Catalog & Technical Specs:** 20+ machines, spec tables, highlights, related products, and spare parts.
- **Blog, News & Events:** Migrating 86+ blog articles and 20+ event posts with proper Jalali/Gregorian date localization.
- **Representatives & Offices Directory:** 31-province agent lookup, office extensions, and contact numbers.
- **FAQ & Used Machinery Listings:** Dynamic inventory for refurbished machines and expandable Q&A.
- **Multilingual Content Management:** Managing `fa`, `en`, `ar`, `tr`, `ru` (and `ku`) translations cleanly.

### 3. Features Requiring Backend Architectural Decisions

| Feature | Current Frontend Behavior | Expected Future Functionality | Required Data & Backend Responsibilities | Admin Panel Needed? | Works Without DB? |
|---|---|---|---|---|---|
| **Consultation / Contact Form** | Client-side validation + simulated success state (`0` POSTs) | Persist lead, notify sales team via email/SMS/CRM, return ticket ID | Name, phone, machine type, description; rate-limiting, CAPTCHA/anti-bot, notification webhook | Yes (lead inbox) or CRM integration | Only via third-party form/email API |
| **Careers / Recruitment Form** | Missing in redesign | Submit applicant details + upload CV file | Applicant fields + PDF/DOCX file storage, virus/size validation | Yes (HR review) | No (file upload needs storage) |
| **Product & Parts Catalog** | Hardcoded in `pakandishanCatalog.ts` | Editable specs, prices/availability (if shown), images, categories | Structured product schema, localized strings, media CDN | Yes (CMS) | Possible via headless CMS / JSON build, not ideal for frequent edits |
| **Blog & News/Events** | Hardcoded 6 articles | Publish/edit articles, categories, localized dates, SEO meta | Article body, slug, publish date, author, OG image | Yes (CMS) | Possible via Markdown/Git CMS |
| **SSR / Dynamic SEO Meta** | Static `index.html` SPA | Per-route `<title>`, `<meta>`, `canonical`, `hreflang`, JSON-LD, `sitemap.xml` | Route metadata + catalog/blog slugs | No (framework/build/SSR layer) | Yes (SSG/SSR at build or edge) |
| **Customer Account / Cart** | Missing in redesign (exists on original) | Login, order/parts checkout, order tracking | Auth, sessions, cart, payment gateway | Yes | No |

---

## 15. Prioritized Issue Register

| ID | Page / Section | Problem Description | Evidence | Why It Matters | Recommended Change | Priority | Complexity |
|---|---|---|---|---|---|---|---|
| **ISS-01** | `/`, `/contact` (Form) | Submit button text severely clipped on desktop (`1440px`) and tablet (`768px`) across all 5 languages | `Contact.tsx:385` flex row shrinks `KineticButton` (`169.65px` in `fa`, `"رخواست مشاور"`) | Breaks primary conversion CTA legibility at launch | Add `shrink-0` to `KineticButton` in `Contact.tsx` and allow flex wrap cleanly | **P0** | Low |
| **ISS-02** | Global SEO (`vercel.json`, `robots.txt`, `sitemap.xml`) | `/robots.txt`, `/sitemap.xml`, and 404 URLs return `index.html` with HTTP `200` | Live curl check & `vercel.json:2-6` catch-all rewrite | Prevents search indexing, causes soft 404s, breaks Googlebot crawling | Exclude `robots.txt` and `sitemap.xml` from rewrite; serve real files; implement 404 status | **P0** | Low |
| **ISS-03** | Global SEO (Routing & Meta) | Static `<title>`/`<meta>`, no `canonical`, no `hreflang`, no URL-based locale routes, no 301 redirects for 197+ original URLs | `index.html` & `Select-String` across `src/` found 0 dynamic meta updates | Guaranteed organic search ranking & traffic collapse upon domain switch | Add SSR/SSG or per-route meta + `canonical` + `hreflang`, URL locale prefixes, and 301 redirect map | **P0** | High |
| **ISS-04** | Multilingual (`ar`, `tr`, `ru`, `ku`) | `ar`, `tr`, `ru` subpages fall back to English headings & Persian lists/dates; `ku` removed | Live QA on `/about`, `/export`, `/services`, `/blog`, `/products`, `/contact`; `pakandishanCatalog.ts:83` | Non-Persian international visitors see broken mixed-language pages | Replace `language === 'fa'` ternaries with full i18n keys; translate `pickList` arrays; confirm `ku` scope | **P0** | Medium |
| **ISS-05** | Contact Form Backend | Form submission is simulated client-side (`0` network requests) | `Contact.tsx:62-78` sets local state only | Customer inquiries submitted on launch will be silently lost | Connect form to backend API/CRM/email service before production cutover | **P0** | Medium |
| **ISS-06** | Missing Core Pages | Representatives, FAQ, Careers, Used Machinery, News/Events, Units, CEO Bio, Spare Parts absent | Comparison of `page-sitemap.xml` vs `App.tsx` routes | Loss of key business information, HR intake, and B2B trust signals | Prioritize Representatives, FAQ, Units, and News/Events before launch; confirm Used/Parts/Careers | **P1** | High |
| **ISS-07** | Hero (`/`) Visual Contrast | White `<h1>` and red kicker overlap bright `"PAK ANDISHAN"` wall signage in background photo | Live QA at `1440×900` & `390×844` across `fa`, `en`, `tr`, `ru` | Reduces first-impression readability of main headline | Darken hero gradient scrim behind text column or reposition/crop hero background | **P1** | Low |
| **ISS-08** | `/contact` & Footer | All 3 offices show identical mobile `09960786617`; named reps, extensions, hours, postal code missing | `ContactPage.tsx:51-57` vs `/تماس-با-ما/` & `/دفاتر-شرکت/` | Customers cannot reach Tabriz/Tehran extensions or after-sales desk directly | Add distinct extensions (`200/201`, `300`), after-sales number (`09146259904`), hours, postal code | **P1** | Low |
| **ISS-09** | Homepage Sections 2–4 & Footer | Welding sparks reduce contrast behind `#c2bbb0` body copy and `#f2545b` labels | Live QA on `/` (`section-bg-1.webp`, `section-bg-2.webp`) | Hurts readability of technical descriptions | Increase dark overlay opacity or add subtle dark surface panels behind text blocks | **P2** | Low |
| **ISS-10** | `/products` Background | Sharp horizontal seam where top background image ends below filter tabs | Live QA at `1440×900` on `/products` | Visual polish defect | Add bottom fade-out gradient mask to `/products` top background | **P2** | Low |
| **ISS-11** | Performance & Dead Code | Unused `ProductModal.tsx`, `products.ts` legacy data, `src/assets/images/*`; 439KB main JS + 109KB eager i18n | `dist/assets/` & `Select-String` | Unnecessary bundle weight & maintenance confusion | Remove dead files; lazy-load locale dictionaries per language | **P2** | Medium |
| **ISS-12** | Scroll / Canvas Performance | `ScrollSectionBackground` runs `getBoundingClientRect()` on scroll; `NeonCursorTrail` uses `shadowBlur` | `ScrollSectionBackground.tsx:63`, `NeonCursorTrail.tsx:97` | Potential frame drops on mid/low-end devices | Replace scroll listener with GSAP `ScrollTrigger` or IntersectionObserver; optimize canvas glow | **P2** | Medium |
| **ISS-13** | `/blog` Dates & ZWNJ | `/blog` shows Jalali dates in `en` (`۱۴۰۴/۰۶/۰۱`); minor ZWNJ omissions in Persian copy | Live QA on `/blog` in `en` | Unnatural date formatting for English readers | Format dates per active locale (Gregorian for `en`/`tr`/`ru`); normalize ZWNJ | **P3** | Low |

---

## 16. Recommended Changes Before Launch

1. **Fix `Contact.tsx` submit button (`ISS-01`)** and connect the consultation form to a real submission endpoint (`ISS-05`).
2. **Implement Technical SEO foundations (`ISS-02`, `ISS-03`):** real `robots.txt`, `sitemap.xml`, per-route `<title>`/`<meta>`, `canonical`, `hreflang`, proper 404 handling, and a complete `301` redirect table mapping all 197+ `pakandishan.com` URLs.
3. **Complete Multilingual Localization (`ISS-04`):** eliminate English/Persian fallbacks in `ar`, `tr`, and `ru`, and decide on `ku` (Kurdish) inclusion.
4. **Fix Hero & Section Contrast (`ISS-07`, `ISS-09`, `ISS-10`):** darken scrims behind hero and spark-heavy sections, and blend the `/products` background seam.
5. **Restore Critical Missing Business Content (`ISS-06`, `ISS-08`):** add Representatives, FAQ, News/Events, and complete office extensions/after-sales contact details.

---

## 17. Items Requiring Company Confirmation

Pak Andishan management must confirm the following items before final copy and launch:
1. **Employee Count (`CONF-01`):** Is the accurate figure `150+` or `2,000+`?
2. **Customer Count (`CONF-02`):** Is the accurate figure `5,000+` or `800+`?
3. **Factory Address (`CONF-03`):** Is the active factory in **Industrial Park No. 2** or **Industrial Park No. 3** (35 km Salmas Rd)?
4. **Warranty Terms (`CONF-04`):** Is the official warranty **24 months** or **12–24 months** depending on machine?
5. **Product Scope (`CONF-05` & `CONF-06`):** Should the 4 machines mentioned in the original FAQ (Conical Rounder, Dough Divider, 40kg Spiral Mixer, Deck Oven) be included, and are all product dimension tables in **millimeters (`mm`)** rather than centimeters?
6. **Kurdish (`ku`) & E-Commerce Scope:** Should Kurdish (`ku`), Spare Parts WooCommerce, Used Machinery, and Careers/CV upload be included in the replacement site?
7. **Historical Awards & Certificates:** Which of the `1390–1396` awards should remain, and can high-resolution certificate scans be provided?

---

## 18. Unverified Items and Audit Limitations

- **Organic Traffic & Search Rankings (NOT VERIFIED):** Google Search Console, Google Analytics, and server access logs for `pakandishan.com` were not accessible during this audit.
- **Original Backend & Database Schema (NOT VERIFIED):** Beyond observing WordPress/WooCommerce/Rank Math indicators in public HTML and `robots.txt`, the original hosting, database schema, and CRM integrations were not inspected.
- **Core Web Vitals Field Data & Lighthouse Scores (NOT VERIFIED):** Real-user CrUX metrics for `pakandishan.com` and `pakandishan-redesign.vercel.app` were not collected.
- **Kurdish (`ku`), Turkish (`tr`), Russian (`ru`), and Arabic (`ar`) Blog Post Translations on Original Site (NOT VERIFIED):** Full body text of all 102 blog posts on `pakandishan.com` was not individually audited beyond sitemap URL verification.
- **Email/Form Delivery on Original Site (NOT VERIFIED):** Form submission endpoints on `pakandishan.com` were not triggered to avoid sending test spam to production sales teams.
