import { useEffect } from 'react';
import { Language } from '../../i18n/types';
import {
  ALL_LANGUAGES,
  BASE_SITE_URL,
  buildLocalizedPath,
} from '../../lib/routes';

export interface SeoHeadProps {
  language: Language;
  basePath: string;
  title: string;
  description: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({
  language,
  basePath,
  title,
  description,
  noindex = false,
  jsonLd,
}: SeoHeadProps) {
  useEffect(() => {
    if (typeof document === 'undefined') return;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta(
      'name',
      'robots',
      noindex ? 'noindex, nofollow' : 'index, follow'
    );

    const canonicalPath = buildLocalizedPath(basePath, language);
    const canonicalUrl = `${BASE_SITE_URL}${canonicalPath}`;
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertLink('canonical', canonicalUrl);

    if (!noindex) {
      for (const lang of ALL_LANGUAGES) {
        const altPath = buildLocalizedPath(basePath, lang);
        upsertLink('alternate', `${BASE_SITE_URL}${altPath}`, lang);
      }
      upsertLink(
        'alternate',
        `${BASE_SITE_URL}${buildLocalizedPath(basePath, 'fa')}`,
        'x-default'
      );
    }

    const scriptId = 'pakandishan-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (jsonLd) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = scriptId;
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(jsonLd);
    } else if (scriptEl) {
      scriptEl.remove();
    }
  }, [language, basePath, title, description, noindex, jsonLd]);

  return null;
}
