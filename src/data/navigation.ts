import { Language, TRANSLATIONS } from '../i18n/translations';
import { PAGES_COPY } from '../i18n/pagesCopy';
import { OFFICIAL_CONTACT } from './pakandishanCatalog';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export function getNavItems(lang: Language = 'fa'): NavItem[] {
  const t = (TRANSLATIONS[lang] ?? TRANSLATIONS.fa).nav;
  const extra = (PAGES_COPY[lang] ?? PAGES_COPY.fa).navExtra;
  return [
    { id: 'home', label: t.home, href: '/' },
    { id: 'products', label: t.products, href: '/products' },
    { id: 'about', label: t.about, href: '/about' },
    { id: 'export', label: extra.export, href: '/export' },
    { id: 'services', label: extra.services, href: '/services' },
    { id: 'blog', label: extra.blog, href: '/blog' },
    { id: 'contact', label: t.contact, href: '/contact' },
  ];
}

export function getFooterCompanyLinks(lang: Language = 'fa'): NavItem[] {
  const extra = (PAGES_COPY[lang] ?? PAGES_COPY.fa).navExtra;
  return [
    { id: 'faq', label: extra.faq, href: '/faq' },
    { id: 'representatives', label: extra.representatives, href: '/representatives' },
    { id: 'events', label: extra.events, href: '/events' },
    { id: 'units', label: extra.units, href: '/units' },
    { id: 'founder', label: extra.founder, href: '/founder' },
    {
      id: 'certificates',
      label:
        lang === 'fa'
          ? 'گواهی‌ها و افتخارات'
          : lang === 'ar'
          ? 'الشهادات والجوائز'
          : lang === 'ku'
          ? 'بڕوانامەکان'
          : lang === 'tr'
          ? 'Sertifikalar'
          : lang === 'ru'
          ? 'Сертификаты'
          : 'Certificates',
      href: '/certificates',
    },
    { id: 'used-machinery', label: extra.usedMachinery, href: '/used-machinery' },
    { id: 'careers', label: extra.careers, href: '/careers' },
  ];
}

export const NAV_ITEMS: NavItem[] = getNavItems('fa');

export function getBrandInfo(lang: Language = 'fa') {
  const tr = TRANSLATIONS[lang] ?? TRANSLATIONS.fa;
  return {
    name: tr.common.brandName,
    shortName: tr.common.brandShortName,
    tagline: tr.common.brandTagline,
    description: tr.common.brandDescription,
    website: OFFICIAL_CONTACT.website,
    cityPlaceholder: tr.contact.plantAddressValue,
    phonePlaceholder:
      lang === 'fa'
        ? '۰۹۹۶۰۷۸۶۶۱۷'
        : OFFICIAL_CONTACT.consultationPhoneIntl,
    phoneHref: `tel:${OFFICIAL_CONTACT.consultationPhone}`,
    emailPlaceholder: OFFICIAL_CONTACT.email,
  };
}

export const BRAND_INFO = getBrandInfo('fa');
