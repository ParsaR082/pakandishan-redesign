import test, { before } from 'node:test';
import assert from 'node:assert/strict';
import { TRANSLATIONS, Language, loadLocale } from './translations';
import { PAGES_COPY } from './pagesCopy';
import {
  AFTER_SALES_PILLARS,
  BLOG_ARTICLES,
  CERTIFICATES_AND_AWARDS,
  COMPANY_OFFICES,
  EXPORT_REGIONS,
  PAKANDISHAN_PRODUCTS,
  resolveArticleCopy,
  resolveCertCopy,
  resolveExportRegionCopy,
  resolveOfficeCopy,
  resolvePillarCopy,
  resolveProductCopy,
  resolveSpecLabel,
} from '../data/pakandishanCatalog';
import { formatLocalizedDate } from '../data/catalogTranslations';
import { buildLocalizedPath, stripLangPrefix } from '../lib/routes';

const ENABLED_LANGUAGES: Language[] = ['fa', 'en', 'ar', 'tr', 'ru'];

before(async () => {
  await Promise.all(ENABLED_LANGUAGES.map((l) => loadLocale(l)));
});

test('Every enabled language has complete UI translations and page copy', () => {
  for (const lang of ENABLED_LANGUAGES) {
    assert.ok(TRANSLATIONS[lang], `Missing TRANSLATIONS for ${lang}`);
    assert.ok(PAGES_COPY[lang], `Missing PAGES_COPY for ${lang}`);
    assert.ok(PAGES_COPY[lang].seo.home.title.length > 10);
    assert.ok(PAGES_COPY[lang].faqPage.items.length >= 5);
  }
});

test('All 20 products resolve native non-fallback copy in fa, en, ar, tr, ru', () => {
  for (const prod of PAKANDISHAN_PRODUCTS) {
    const faCopy = resolveProductCopy(prod, 'fa');
    const enCopy = resolveProductCopy(prod, 'en');
    for (const lang of ['ar', 'tr', 'ru'] as const) {
      const loc = resolveProductCopy(prod, lang);
      assert.ok(loc.name.length > 0, `Empty name for ${prod.slug} in ${lang}`);
      assert.notEqual(loc.name, faCopy.name, `Fallback to fa for ${prod.slug} in ${lang}`);
      assert.notEqual(loc.name, enCopy.name, `Fallback to en for ${prod.slug} in ${lang}`);
      assert.ok(loc.highlights.length > 0, `Empty highlights for ${prod.slug} in ${lang}`);
    }
    for (const spec of prod.specs) {
      for (const lang of ENABLED_LANGUAGES) {
        assert.ok(resolveSpecLabel(spec.label, lang).length > 0);
      }
    }
  }
});

test('All 6 blog articles resolve native copy and non-Jalali dates outside fa', () => {
  for (const art of BLOG_ARTICLES) {
    const enDate = formatLocalizedDate(art.date, art.slug, 'en');
    assert.ok(!enDate.includes('۱۴۰۴'), `Jalali digits leaked into English date: ${enDate}`);
    for (const lang of ['ar', 'tr', 'ru'] as const) {
      const loc = resolveArticleCopy(art, lang);
      assert.notEqual(loc.title, art.title.fa);
      assert.notEqual(loc.title, art.title.en);
      assert.ok(loc.paragraphs.length >= 2);
    }
  }
});

test('Certificates, after-sales pillars, offices, and export regions resolve without fallbacks', () => {
  for (const lang of ['ar', 'tr', 'ru'] as const) {
    for (const cert of CERTIFICATES_AND_AWARDS) {
      const c = resolveCertCopy(cert, lang);
      assert.notEqual(c.title, cert.title.en, `Cert ${cert.id} fell back to en in ${lang}`);
    }
    for (const pillar of AFTER_SALES_PILLARS) {
      const p = resolvePillarCopy(pillar, lang);
      assert.notEqual(p.title, pillar.title.en, `Pillar ${pillar.id} fell back to en in ${lang}`);
    }
    for (const office of COMPANY_OFFICES) {
      const o = resolveOfficeCopy(office, lang);
      assert.notEqual(o.address, office.address.en, `Office ${office.id} fell back to en in ${lang}`);
    }
    for (const region of EXPORT_REGIONS) {
      const r = resolveExportRegionCopy(region, lang);
      assert.notEqual(r.countries[0], region.countries.en[0], `Region ${region.id} fell back to en in ${lang}`);
    }
  }
});

test('Language-prefixed URL helpers round-trip cleanly', () => {
  const routes = ['/', '/products', '/about', '/faq', '/products/lavash-rotary-automatic-set'];
  for (const r of routes) {
    for (const lang of ENABLED_LANGUAGES) {
      const localized = buildLocalizedPath(r, lang);
      const parsed = stripLangPrefix(localized);
      assert.equal(parsed.basePath, r);
      assert.equal(parsed.langFromUrl ?? 'fa', lang);
    }
  }
});
