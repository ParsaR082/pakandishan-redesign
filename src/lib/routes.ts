import type { Language } from '../i18n/types';

export const PREFIXED_LANGUAGES = ['en', 'ar', 'tr', 'ru', 'ku'] as const;
export const ALL_LANGUAGES: readonly Language[] = ['fa', 'en', 'ar', 'tr', 'ru', 'ku'];

export const BASE_SITE_URL = 'https://pakandishan.com';

export function normalizePathname(rawPath: string): string {
  if (!rawPath) return '/';
  const collapsed = rawPath.replace(/\/{2,}/g, '/');
  if (collapsed.length > 1 && collapsed.endsWith('/')) {
    return collapsed.slice(0, -1);
  }
  return collapsed;
}

export function stripLangPrefix(pathname: string): {
  langFromUrl: Language | null;
  basePath: string;
} {
  const norm = normalizePathname(pathname);
  const segments = norm.split('/').filter(Boolean);
  const first = segments[0]?.toLowerCase();

  if (first === 'fa') {
    const rest = '/' + segments.slice(1).join('/');
    return { langFromUrl: 'fa', basePath: normalizePathname(rest) };
  }

  if (
    first === 'en' ||
    first === 'ar' ||
    first === 'tr' ||
    first === 'ru' ||
    first === 'ku'
  ) {
    const rest = '/' + segments.slice(1).join('/');
    return { langFromUrl: first, basePath: normalizePathname(rest) };
  }

  return { langFromUrl: null, basePath: norm };
}

export function hasLangPrefix(pathname: string): boolean {
  const norm = normalizePathname(pathname);
  const first = norm.split('/').filter(Boolean)[0]?.toLowerCase();
  return (
    first === 'fa' ||
    first === 'en' ||
    first === 'ar' ||
    first === 'tr' ||
    first === 'ru' ||
    first === 'ku'
  );
}

export function buildLocalizedPath(to: string, lang: Language): string {
  if (!to.startsWith('/')) return to;
  const hashIdx = to.indexOf('#');
  const queryIdx = to.indexOf('?');
  let splitIdx = -1;
  if (queryIdx !== -1 && hashIdx !== -1) splitIdx = Math.min(queryIdx, hashIdx);
  else if (queryIdx !== -1) splitIdx = queryIdx;
  else if (hashIdx !== -1) splitIdx = hashIdx;

  const rawPath = splitIdx === -1 ? to : to.slice(0, splitIdx);
  const suffix = splitIdx === -1 ? '' : to.slice(splitIdx);

  const { basePath } = stripLangPrefix(rawPath);
  if (lang === 'fa') {
    return `${basePath}${suffix}`;
  }
  return basePath === '/' ? `/${lang}${suffix}` : `/${lang}${basePath}${suffix}`;
}
