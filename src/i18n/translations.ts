import { fa } from './locales/fa';
import { Language, Translations } from './types';

export * from './types';

/**
 * Only Persian (`fa`) is bundled eagerly; `en`, `ar`, `tr`, and `ru` are
 * dynamically imported on demand via `loadLocale()` to keep initial JS lean.
 */
export const TRANSLATIONS: Record<Language, Translations> = {
  fa,
  en: fa,
  ar: fa,
  tr: fa,
  ru: fa,
  ku: fa,
};

const LOADED = new Set<Language>(['fa']);

export function isLocaleLoaded(lang: Language): boolean {
  return LOADED.has(lang);
}

export async function loadLocale(lang: Language): Promise<Translations> {
  if (LOADED.has(lang)) {
    return TRANSLATIONS[lang];
  }
  let mod: Translations;
  if (lang === 'en') {
    mod = (await import('./locales/en')).en;
  } else if (lang === 'ar') {
    mod = (await import('./locales/ar')).ar;
  } else if (lang === 'tr') {
    mod = (await import('./locales/tr')).tr;
  } else if (lang === 'ru') {
    mod = (await import('./locales/ru')).ru;
  } else if (lang === 'ku') {
    mod = (await import('./locales/ku')).ku;
  } else {
    mod = fa;
  }
  TRANSLATIONS[lang] = mod;
  LOADED.add(lang);
  return mod;
}
