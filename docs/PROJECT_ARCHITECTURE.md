# Project Architecture

## Current Stack
- **Framework:** React 19 + TypeScript + Vite 8 (`vite.config.ts`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + `src/index.css` + `src/components/intro/intro.module.css`
- **Motion & Scroll:** GSAP 3.15 (`ScrollTrigger`), Lenis (`lenis`), CSS transitions
- **Charts:** Recharts 3.11 (`DashboardSection.tsx`, `ProductionChart.tsx`)
- **Icons:** `lucide-react`
- **Hosting:** Vercel (`vercel.json` static SPA + rewrites)

## Routing & State
- Custom client-side router in `src/context/RouterContext.tsx` using `window.history.pushState` and `popstate`.
- Language state in `src/context/LanguageContext.tsx` using React state + `localStorage` (`pakandishan_language`).
- **Gap being fixed in Phase 3–4:** Language-prefixed URL routing (`/`, `/en/*`, `/ar/*`, `/tr/*`, `/ru/*`), genuine 404 route handling, dynamic per-route `<title>`, `<meta>`, `canonical`, `hreflang`, and JSON-LD.

## Directory Structure
- `src/pages/`: Route views (`ProductsPage`, `ProductDetailPage`, `AboutPage`, `ExportPage`, `ServicesPage`, `BlogPage`, `BlogPostPage`, `ContactPage`, plus new Phase 6 business pages & `NotFoundPage`).
- `src/components/`: Layout (`Navbar`, `Footer`, `MobileMenu`), Hero (`VideoHeroSection`), Intro (`LogoIntro`), Dashboard (`DashboardSection`, `Gauge`, `ProductionChart`), Products (`ProductShowcase`, `CategoryGrid`), Sections (`Technology`, `Advantages`, `Showcase`, `LatestBlogPreview`, `Contact`), UI (`KineticButton`, `SafeImage`, `AnimatedStatValue`, `BrandMark`, `NeonCursorTrail`, `ScrollProgressBar`).
- `src/data/`: `pakandishanCatalog.ts` (20 machines, 6 categories, 6 blog articles, 3 offices, 4 export regions, 4 certifications, 4 after-sales pillars), `navigation.ts`. (Legacy `products.ts` / `assets.ts` / `ProductModal.tsx` audited for dead-code cleanup).
- `src/i18n/`: `types.ts`, `translations.ts`, `locales/{fa,en,ar,tr,ru}.ts`.
- `public/`: Static fonts (`IRANYekanX`), WebP images, `robots.txt`, `sitemap.xml`.
