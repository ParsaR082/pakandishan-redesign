import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';
import { useReducedMotion } from './hooks/useReducedMotion';
import { Navbar } from './components/layout/Navbar';
import {
  PersistentVideoBackground,
  PersistentVideoHandle,
} from './components/video/PersistentVideoBackground';
import { ScrollSectionBackground } from './components/video/ScrollSectionBackground';
import { VideoHeroSection } from './components/hero/VideoHeroSection';
import {
  INTRO_ENABLED,
  INTRO_STORAGE_KEY,
  LogoIntro,
} from './components/intro/LogoIntro';
import { ScrollProgressBar } from './components/ui/ScrollProgressBar';
import { NeonCursorTrail } from './components/ui/NeonCursorTrail';
import { FloatingWhatsApp } from './components/ui/FloatingWhatsApp';
import { QuickSearchModal } from './components/ui/QuickSearchModal';
import { useLanguage } from './context/LanguageContext';
import { useRouter } from './context/RouterContext';
import { getBlogBySlug, getProductBySlug, pickLocale } from './data/pakandishanCatalog';
import { PAGES_COPY } from './i18n/pagesCopy';
import { loadAndApplyPublicSettings } from './lib/siteSettings';

// Lazy-load below-the-fold home sections & mobile menu
const MobileMenu = lazy(() =>
  import('./components/layout/MobileMenu').then((m) => ({ default: m.MobileMenu }))
);
const DashboardSection = lazy(() =>
  import('./components/dashboard/DashboardSection').then((m) => ({
    default: m.DashboardSection,
  }))
);
const TechnologySection = lazy(() =>
  import('./components/sections/Technology').then((m) => ({
    default: m.TechnologySection,
  }))
);
const ProductShowcase = lazy(() =>
  import('./components/products/ProductShowcase').then((m) => ({
    default: m.ProductShowcase,
  }))
);
const CategoryGrid = lazy(() =>
  import('./components/products/CategoryGrid').then((m) => ({
    default: m.CategoryGrid,
  }))
);
const AdvantagesSection = lazy(() =>
  import('./components/sections/Advantages').then((m) => ({
    default: m.AdvantagesSection,
  }))
);
const ShowcaseSection = lazy(() =>
  import('./components/sections/Showcase').then((m) => ({
    default: m.ShowcaseSection,
  }))
);
const LatestBlogPreview = lazy(() =>
  import('./components/sections/LatestBlogPreview').then((m) => ({
    default: m.LatestBlogPreview,
  }))
);
const ContactSection = lazy(() =>
  import('./components/sections/Contact').then((m) => ({
    default: m.ContactSection,
  }))
);
const Footer = lazy(() =>
  import('./components/layout/Footer').then((m) => ({ default: m.Footer }))
);

// Lazy-load dedicated multi-page routes
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({
    default: m.ProductDetailPage,
  }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ExportPage = lazy(() =>
  import('./pages/ExportPage').then((m) => ({ default: m.ExportPage }))
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const BlogPage = lazy(() =>
  import('./pages/BlogPage').then((m) => ({ default: m.BlogPage }))
);
const BlogPostPage = lazy(() =>
  import('./pages/BlogPostPage').then((m) => ({ default: m.BlogPostPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const FaqPage = lazy(() =>
  import('./pages/FaqPage').then((m) => ({ default: m.FaqPage }))
);
const RepresentativesPage = lazy(() =>
  import('./pages/RepresentativesPage').then((m) => ({
    default: m.RepresentativesPage,
  }))
);
const EventsPage = lazy(() =>
  import('./pages/EventsPage').then((m) => ({ default: m.EventsPage }))
);
const UnitsPage = lazy(() =>
  import('./pages/UnitsPage').then((m) => ({ default: m.UnitsPage }))
);
const FounderPage = lazy(() =>
  import('./pages/FounderPage').then((m) => ({ default: m.FounderPage }))
);
const UsedMachineryPage = lazy(() =>
  import('./pages/UsedMachineryPage').then((m) => ({
    default: m.UsedMachineryPage,
  }))
);
const CareersPage = lazy(() =>
  import('./pages/CareersPage').then((m) => ({ default: m.CareersPage }))
);
const CertificatesPage = lazy(() =>
  import('./pages/CertificatesPage').then((m) => ({
    default: m.CertificatesPage,
  }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);
const AdminApp = lazy(() =>
  import('./admin/AdminApp').then((m) => ({ default: m.AdminApp }))
);

gsap.registerPlugin(ScrollTrigger);

interface HomeBelowFoldProps {
  onNavigate: (href: string) => void;
  reducedMotion: boolean;
  onReady: () => void;
}

function HomeBelowFoldContent({
  onNavigate,
  reducedMotion,
  onReady,
}: HomeBelowFoldProps) {
  useEffect(() => {
    onReady();
  }, [onReady]);

  return (
    <>
      <ScrollSectionBackground
        imageSrc="/assets/pakandishan/section-bg-1.webp"
        mobileImageSrc="/assets/pakandishan/section-bg-1-mobile.webp"
        overlayOpacity={0.48}
      >
        <DashboardSection />
        <TechnologySection onNavigate={onNavigate} />
        <ProductShowcase onNavigate={onNavigate} />
        <CategoryGrid onNavigate={onNavigate} />
      </ScrollSectionBackground>

      <ScrollSectionBackground
        imageSrc="/assets/pakandishan/section-bg-2.webp"
        mobileImageSrc="/assets/pakandishan/section-bg-2-mobile.webp"
        overlayOpacity={0.48}
      >
        <AdvantagesSection onNavigate={onNavigate} />
        <ShowcaseSection onNavigate={onNavigate} reducedMotion={reducedMotion} />
        <LatestBlogPreview onNavigate={onNavigate} />
        <ContactSection onNavigate={onNavigate} />
        <Footer onNavigate={onNavigate} />
      </ScrollSectionBackground>
    </>
  );
}

export default function App() {
  const { direction, isRTL, language, t } = useLanguage();
  const { basePath: pathname, navigate } = useRouter();
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const appRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<PersistentVideoHandle | null>(null);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [belowFoldReady, setBelowFoldReady] = useState(false);
  const [showIntro, setShowIntro] = useState(() => {
    if (!INTRO_ENABLED || typeof window === 'undefined') return false;
    if (window.location.pathname !== '/') return false;
    try {
      return sessionStorage.getItem(INTRO_STORAGE_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const isHome = pathname === '/';
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');

  // Compute active nav tab ID directly from route pathname
  const activeNavId = useMemo(() => {
    if (pathname === '/') return 'home';
    if (pathname.startsWith('/products')) return 'products';
    if (pathname.startsWith('/about')) return 'about';
    if (pathname.startsWith('/export')) return 'export';
    if (pathname.startsWith('/services')) return 'services';
    if (pathname.startsWith('/blog')) return 'blog';
    if (pathname.startsWith('/contact')) return 'contact';
    return '';
  }, [pathname]);

  // Load public site settings (Raychat / GTM scripts) when backend API is enabled
  useEffect(() => {
    if (isAdmin) return;
    loadAndApplyPublicSettings();
  }, [isAdmin]);

  // Keep document title synchronized with active route & language
  useEffect(() => {
    if (isAdmin) return;
    const brand = t.common.brandName;
    if (pathname === '/') {
      document.title = `${brand} | ${t.common.brandTagline}`;
    } else if (pathname === '/products') {
      document.title =
        language === 'fa' ? `محصولات و خطوط پخت | ${brand}` : `Machinery Catalog | ${brand}`;
    } else if (pathname.startsWith('/products/')) {
      const slug = pathname.replace('/products/', '');
      const prod = getProductBySlug(slug);
      document.title = prod ? `${pickLocale(prod.name, language)} | ${brand}` : `${brand}`;
    } else if (pathname === '/about') {
      document.title =
        language === 'fa' ? `درباره کارخانه پاک‌اندیشان | ${brand}` : `About Us | ${brand}`;
    } else if (pathname === '/export') {
      document.title =
        language === 'fa' ? `صادرات به +۳۰ کشور | ${brand}` : `Global Exports | ${brand}`;
    } else if (pathname === '/services') {
      document.title =
        language === 'fa' ? `خدمات پس از فروش و گارانتی | ${brand}` : `After-Sales Services | ${brand}`;
    } else if (pathname === '/blog') {
      document.title =
        language === 'fa' ? `بلاگ و مقالات تخصصی | ${brand}` : `Blog | ${brand}`;
    } else if (pathname.startsWith('/blog/')) {
      const slug = pathname.replace('/blog/', '');
      const post = getBlogBySlug(slug);
      document.title = post ? `${pickLocale(post.title, language)} | ${brand}` : `${brand}`;
    } else if (pathname === '/contact') {
      document.title =
        language === 'fa' ? `دفاتر فروش و تماس با ما | ${brand}` : `Contact & Offices | ${brand}`;
    } else {
      const extra = (PAGES_COPY[language] ?? PAGES_COPY.fa).navExtra;
      if (pathname === '/faq') document.title = `${extra.faq} | ${brand}`;
      else if (pathname === '/representatives') document.title = `${extra.representatives} | ${brand}`;
      else if (pathname === '/events') document.title = `${extra.events} | ${brand}`;
      else if (pathname === '/units') document.title = `${extra.units} | ${brand}`;
      else if (pathname === '/founder') document.title = `${extra.founder} | ${brand}`;
      else if (pathname === '/used-machinery') document.title = `${extra.usedMachinery} | ${brand}`;
      else if (pathname === '/careers') document.title = `${extra.careers} | ${brand}`;
      else if (pathname === '/certificates')
        document.title =
          language === 'fa'
            ? `گواهی‌ها و افتخارات | ${brand}`
            : `Certificates & Awards | ${brand}`;
      else document.title = `404 | ${brand}`;
    }
  }, [pathname, language, t]);

  // Dynamic Lenis smooth scroll ONLY on desktop fine-pointer devices
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      lenisRef.current = null;
      return;
    }

    const isFineDesktop =
      window.innerWidth >= 1024 &&
      window.matchMedia('(pointer: fine)').matches;

    if (!isFineDesktop) {
      lenisRef.current = null;
      return;
    }

    let cancelled = false;
    let onTick: ((time: number) => void) | null = null;

    import('lenis').then(({ default: LenisCtor }) => {
      if (cancelled) return;
      const lenis = new LenisCtor({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', ScrollTrigger.update);
      onTick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
    });

    return () => {
      cancelled = true;
      if (onTick) gsap.ticker.remove(onTick);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Dynamic background dimming: light black veil in Hero on Home, normal dark veil below Hero and on sub-pages
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const updateVeilMode = () => {
      if (!isHome) {
        videoRef.current?.setPostHeroMode(true);
        return;
      }
      const threshold = Math.max(220, window.innerHeight * 0.45);
      videoRef.current?.setPostHeroMode(window.scrollY > threshold);
    };

    updateVeilMode();
    window.addEventListener('scroll', updateVeilMode, { passive: true });
    window.addEventListener('resize', updateVeilMode, { passive: true });

    let refreshTimer = 0;
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        window.clearTimeout(refreshTimer);
        refreshTimer = window.setTimeout(() => {
          ScrollTrigger.refresh();
        }, 140);
      });
      ro.observe(document.body);
    }

    return () => {
      window.removeEventListener('scroll', updateVeilMode);
      window.removeEventListener('resize', updateVeilMode);
      window.clearTimeout(refreshTimer);
      ro?.disconnect();
    };
  }, [isHome, pathname, belowFoldReady]);

  // Choreographed one-shot scroll reveals on Home (Lead masked heading -> Support copy -> Organic wave grid)
  useEffect(() => {
    if (!isHome || reducedMotion || !appRef.current || !belowFoldReady) return;

    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((el) => {
        const leadHeading = el.querySelector<HTMLElement>('h2, h1');
        if (leadHeading && !isMobile) {
          gsap.fromTo(
            leadHeading,
            {
              opacity: 0,
              y: 24,
              clipPath: 'inset(0 0 100% 0)',
            },
            {
              opacity: 1,
              y: 0,
              clipPath: 'inset(0 0 0% 0)',
              duration: 0.68,
              ease: 'power4.out',
              clearProps: 'transform,clipPath',
              scrollTrigger: {
                trigger: el,
                start: 'top 89%',
                once: true,
              },
            }
          );
          gsap.fromTo(
            el,
            { opacity: 0.01, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.56,
              delay: 0.06,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: el,
                start: 'top 89%',
                once: true,
              },
            }
          );
        } else {
          gsap.fromTo(
            el,
            { opacity: 0, y: isMobile ? 16 : 22 },
            {
              opacity: 1,
              y: 0,
              duration: isMobile ? 0.45 : 0.6,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true,
              },
            }
          );
        }
      });

      gsap.utils.toArray<HTMLElement>('.reveal-stagger-grid').forEach((grid) => {
        const cards = grid.querySelectorAll<HTMLElement>('.reveal-card');
        if (!cards.length) return;
        gsap.fromTo(
          cards,
          {
            opacity: 0,
            y: isMobile ? 16 : 24,
            scale: 0.96,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: isMobile ? 0.46 : 0.62,
            // Non-uniform organic wave stagger (gaps shrink naturally instead of metronome)
            stagger: {
              amount: isMobile ? 0.16 : 0.24,
              ease: 'power2.out',
            },
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: grid,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, appRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [isHome, reducedMotion, belowFoldReady]);

  const handleBelowFoldReady = useCallback(() => {
    setBelowFoldReady(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleNavigate = useCallback(
    (href: string) => {
      // Route path navigation (starts with '/')
      if (href.startsWith('/')) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { immediate: true });
        }
        navigate(href);
        return;
      }

      // Hash anchor scroll navigation on Home
      const targetId = href.replace(/^#/, '');
      if (targetId === 'hero') {
        if (!isHome) {
          navigate('/');
          return;
        }
        if (lenisRef.current && !reducedMotion) {
          lenisRef.current.scrollTo(0, {
            duration: 1.4,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          });
        } else {
          window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        }
        return;
      }

      const el = document.getElementById(targetId);
      if (!el) {
        navigate('/');
        return;
      }

      const targetTop = Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - 76
      );

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(targetTop, {
          duration: 1.4,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      } else {
        window.scrollTo({
          top: targetTop,
          behavior: reducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [isHome, navigate, reducedMotion]
  );

  // Route view resolver
  const renderPageContent = () => {
    if (pathname === '/products') {
      return <ProductsPage onNavigate={handleNavigate} />;
    }
    if (pathname.startsWith('/products/')) {
      const slug = decodeURIComponent(pathname.slice('/products/'.length));
      return <ProductDetailPage slug={slug} onNavigate={handleNavigate} />;
    }
    if (pathname === '/about') {
      return <AboutPage onNavigate={handleNavigate} />;
    }
    if (pathname === '/export') {
      return <ExportPage onNavigate={handleNavigate} />;
    }
    if (pathname === '/services') {
      return <ServicesPage onNavigate={handleNavigate} />;
    }
    if (pathname === '/blog') {
      return <BlogPage onNavigate={handleNavigate} />;
    }
    if (pathname.startsWith('/blog/')) {
      const slug = decodeURIComponent(pathname.slice('/blog/'.length));
      return <BlogPostPage slug={slug} onNavigate={handleNavigate} />;
    }
    if (pathname === '/contact') {
      return <ContactPage />;
    }
    if (pathname === '/faq') {
      return <FaqPage onNavigate={handleNavigate} />;
    }
    if (pathname === '/representatives') {
      return <RepresentativesPage />;
    }
    if (pathname === '/events') {
      return <EventsPage />;
    }
    if (pathname === '/units') {
      return <UnitsPage />;
    }
    if (pathname === '/founder') {
      return <FounderPage />;
    }
    if (pathname === '/used-machinery') {
      return <UsedMachineryPage onNavigate={handleNavigate} />;
    }
    if (pathname === '/careers') {
      return <CareersPage />;
    }
    if (pathname === '/certificates') {
      return <CertificatesPage onNavigate={handleNavigate} />;
    }

    if (pathname === '/') {
      // Home page with live factory tour background + authentic Pakandishan sections
      return (
        <>
          <VideoHeroSection
            onNavigate={handleNavigate}
            reducedMotion={reducedMotion}
          />
          <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
            <HomeBelowFoldContent
              onNavigate={handleNavigate}
              reducedMotion={reducedMotion}
              onReady={handleBelowFoldReady}
            />
          </Suspense>
        </>
      );
    }

    return <NotFoundPage onNavigate={handleNavigate} />;
  };

  if (isAdmin) {
    return (
      <Suspense
        fallback={
          <div
            dir="rtl"
            className="min-h-screen bg-[#0c0b0a] text-[#f5f2eb] flex items-center justify-center text-sm"
          >
            در حال بارگذاری پنل مدیریت...
          </div>
        }
      >
        <AdminApp
          activePath={pathname}
          onNavigate={(to) => navigate(to, { preserveLanguage: false })}
        />
      </Suspense>
    );
  }

  return (
    <div ref={appRef} className="relative min-h-screen text-[#f4f0e8]" dir={direction}>
      {showIntro && isHome && (
        <LogoIntro
          reducedMotion={reducedMotion}
          onComplete={handleIntroComplete}
        />
      )}
      <ScrollProgressBar />
      <NeonCursorTrail reducedMotion={reducedMotion} />
      {/* Persistent Full-Screen Fixed Factory Background (lives from Hero through Footer and across sub-pages) */}
      <PersistentVideoBackground ref={videoRef} />

      <a
        href="#main-content"
        className={`sr-only focus:not-sr-only focus:fixed focus:top-4 ${isRTL ? 'focus:right-4' : 'focus:left-4'} focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#e01b22] focus:text-white focus:rounded-md focus:font-semibold`}
      >
        {language === 'en'
          ? 'Skip to main content'
          : language === 'ar'
          ? 'الانتقال إلى المحتوى الرئيسي'
          : language === 'tr'
          ? 'Ana içeriğe geç'
          : language === 'ru'
          ? 'Перейти к основному содержимому'
          : 'پرش به محتوای اصلی'}
      </a>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar
          activeSection={activeNavId}
          onNavigate={handleNavigate}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          mobileMenuOpen={mobileMenuOpen}
          forceVisible={!isHome}
        />

        <QuickSearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onNavigate={handleNavigate}
        />

        <FloatingWhatsApp />

        {mobileMenuOpen && (
          <Suspense fallback={null}>
            <MobileMenu
              isOpen={mobileMenuOpen}
              activeSection={activeNavId}
              onClose={() => setMobileMenuOpen(false)}
              onNavigate={handleNavigate}
              reducedMotion={reducedMotion}
            />
          </Suspense>
        )}

        <main id="main-content" className="flex-1">
          <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
            {renderPageContent()}
          </Suspense>
        </main>

        {!isHome && (
          <Suspense fallback={null}>
            <Footer onNavigate={handleNavigate} />
          </Suspense>
        )}
      </div>
    </div>
  );
}
