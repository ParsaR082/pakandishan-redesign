import React from 'react';
import { Instagram, Linkedin, MessageCircle } from 'lucide-react';
import { getBrandInfo, getFooterCompanyLinks, getNavItems } from '../../data/navigation';
import { CATALOG_CATEGORIES, pickLocale } from '../../data/pakandishanCatalog';
import { BrandMark } from '../ui/BrandMark';
import { useLanguage } from '../../context/LanguageContext';
import { buildLocalizedPath } from '../../lib/routes';
import { usePublicSiteSettings } from '../../lib/siteSettings';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { language, t } = useLanguage();
  const siteSettings = usePublicSiteSettings();
  const brandInfo = getBrandInfo(language);
  const navItems = getNavItems(language);
  const companyLinks = getFooterCompanyLinks(language);

  const instagramUrl =
    siteSettings?.social?.instagram ||
    'https://www.instagram.com/pakandishan.co?igsh=dnZtZm16MGFqam9h';
  const linkedinUrl =
    siteSettings?.social?.linkedin ||
    'https://www.linkedin.com/company/pakandishan/';
  const waDigits = siteSettings?.contact?.whatsapp?.replace(/[^\d]/g, '') || '';
  const whatsappUrl = waDigits
    ? `https://api.whatsapp.com/send?phone=${waDigits}`
    : 'https://api.whatsapp.com/send?phone=989960786617';
  const phoneDisplay = siteSettings?.contact?.phone || brandInfo.phonePlaceholder;
  const phoneHref = siteSettings?.contact?.phone
    ? `tel:${siteSettings.contact.phone.replace(/[^\d+]/g, '')}`
    : brandInfo.phoneHref;
  const emailDisplay = siteSettings?.contact?.email || brandInfo.emailPlaceholder;
  const addressDisplay =
    siteSettings?.contact?.address_fa ||
    t.contact.plantAddressValue ||
    brandInfo.cityPlaceholder;
  const enamadHtml = siteSettings?.scripts?.enamad_html || '';

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer
      role="contentinfo"
      className="bg-[#090908]/52 border-t border-white/10 pt-20 pb-12"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16">
          {/* Brand Summary */}
          <div className="lg:col-span-3 space-y-5 text-start">
            <a
              href={buildLocalizedPath('/', language)}
              onClick={(e) => handleLinkClick(e, '/')}
              aria-label={brandInfo.name}
              className="inline-flex items-center group"
            >
              <BrandMark
                alt={brandInfo.name}
                className="h-11 sm:h-12 w-auto transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </a>
            <p className="text-sm sm:text-[15px] text-[#c2bbb0] leading-[1.85] max-w-sm">
              {t.footer.tagline}
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-11 h-11 inline-flex items-center justify-center rounded-md border border-white/15 bg-[#141311] text-[#c2bbb0] hover:text-[#ff7a80] hover:border-[#e01b22]/50 transition-colors"
              >
                <Instagram className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 inline-flex items-center justify-center rounded-md border border-white/15 bg-[#141311] text-[#c2bbb0] hover:text-[#ff7a80] hover:border-[#e01b22]/50 transition-colors"
              >
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-11 h-11 inline-flex items-center justify-center rounded-md border border-white/15 bg-[#141311] text-[#c2bbb0] hover:text-[#34d399] hover:border-[#128c4b]/60 transition-colors"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
            {enamadHtml && (
              <div
                className="pt-2"
                dangerouslySetInnerHTML={{ __html: enamadHtml }}
              />
            )}
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 text-start">
            <h3 className="text-sm font-semibold text-[#f5f2eb] mb-5">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={buildLocalizedPath(item.href, language)}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="link-kinetic inline-flex items-center min-h-[36px] text-[#c2bbb0] hover:text-[#ff7a80] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Extra Pages */}
          <div className="lg:col-span-2 text-start">
            <h3 className="text-sm font-semibold text-[#f5f2eb] mb-5">
              {language === 'fa'
                ? 'پورتال شرکت'
                : language === 'ku'
                ? 'پۆرتاڵی کۆمپانیا'
                : language === 'ar'
                ? 'بوابة الشركة'
                : language === 'tr'
                ? 'Kurumsal'
                : language === 'ru'
                ? 'О компании'
                : 'Company Portal'}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {companyLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={buildLocalizedPath(item.href, language)}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="link-kinetic inline-flex items-center min-h-[36px] text-[#c2bbb0] hover:text-[#ff7a80] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Real Pakandishan Product Categories */}
          <div className="lg:col-span-3 text-start">
            <h3 className="text-sm font-semibold text-[#f5f2eb] mb-5">
              {t.footer.categories}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {CATALOG_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={buildLocalizedPath(`/products?category=${cat.id}`, language)}
                    onClick={(e) => handleLinkClick(e, `/products?category=${cat.id}`)}
                    className="link-kinetic inline-flex items-center min-h-[36px] text-[#c2bbb0] hover:text-[#ff7a80] transition-colors"
                  >
                    {pickLocale(cat.title, language)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Contact Details */}
          <div className="lg:col-span-2 text-start">
            <h3 className="text-sm font-semibold text-[#f5f2eb] mb-5">
              {t.nav.contact}
            </h3>
            <ul className="space-y-3 text-sm text-[#c2bbb0]">
              <li className="leading-relaxed">
                {addressDisplay}
              </li>
              <li className="tabular-nums">
                <a
                  href={phoneHref}
                  dir="ltr"
                  className="inline-flex items-center min-h-[44px] text-[#ff7a80] hover:text-[#f5f2eb] font-medium transition-colors"
                >
                  {phoneDisplay}
                </a>
              </li>
              <li>{emailDisplay}</li>
              <li>
                <a
                  href={`https://${brandInfo.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#ff7a80] hover:text-[#ff6b70] underline-offset-4 hover:underline transition-colors"
                >
                  {brandInfo.website}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="h-px w-full bg-white/10 mb-8" aria-hidden="true" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#c2bbb0]">
          <p>{t.footer.rights}</p>
          <p>{t.footer.subRights}</p>
        </div>
      </div>
    </footer>
  );
}
