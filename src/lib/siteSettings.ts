import { useEffect, useState } from 'react';
import { getApiBaseUrl, isBackendApiEnabled } from '../services/api';

export interface PublicSiteSettings {
  contact: Record<string, string>;
  social: Record<string, string>;
  stats: Record<string, string>;
  scripts: Record<string, string>;
}

let cachedPromise: Promise<PublicSiteSettings | null> | null = null;
let cachedValue: PublicSiteSettings | null = null;
let scriptsInjected = false;

function injectHtmlFragment(html: string, target: HTMLElement, id: string) {
  if (!html.trim() || document.getElementById(id)) return;
  const marker = document.createElement('meta');
  marker.id = id;
  marker.setAttribute('data-injected', 'site-settings');
  target.appendChild(marker);

  const wrapper = document.createElement('div');
  wrapper.innerHTML = html;
  Array.from(wrapper.childNodes).forEach((node) => {
    if (node.nodeName === 'SCRIPT') {
      const srcEl = node as HTMLScriptElement;
      const script = document.createElement('script');
      Array.from(srcEl.attributes).forEach((attr) => script.setAttribute(attr.name, attr.value));
      script.text = srcEl.textContent || '';
      target.appendChild(script);
    } else {
      target.appendChild(node.cloneNode(true));
    }
  });
}

export function fetchPublicSiteSettings(): Promise<PublicSiteSettings | null> {
  if (!isBackendApiEnabled() || typeof window === 'undefined') {
    return Promise.resolve(null);
  }
  if (cachedPromise) return cachedPromise;
  cachedPromise = fetch(`${getApiBaseUrl()}/api/settings/public`)
    .then(async (res) => {
      if (!res.ok) return null;
      const data = (await res.json()) as PublicSiteSettings;
      cachedValue = data;
      return data;
    })
    .catch(() => null);
  return cachedPromise;
}

export function resolveStatOverride(
  statId: string,
  fallbackValue: string,
  stats: Record<string, string> | undefined
): string {
  if (!stats) return fallbackValue;
  const map: Record<string, string> = {
    staff: stats.staff_count || '',
    clients: stats.customers_count || '',
    exports: stats.export_countries || '',
  };
  const val = map[statId]?.trim();
  return val || fallbackValue;
}

export async function loadAndApplyPublicSettings(): Promise<PublicSiteSettings | null> {
  const settings = await fetchPublicSiteSettings();
  if (!settings || scriptsInjected || typeof document === 'undefined') return settings;
  scriptsInjected = true;
  const s = settings.scripts || {};
  if (s.gtm_head) injectHtmlFragment(s.gtm_head, document.head, 'pa-gtm-head');
  if (s.gtm_body) injectHtmlFragment(s.gtm_body, document.body, 'pa-gtm-body');
  if (s.raychat_code) injectHtmlFragment(s.raychat_code, document.body, 'pa-raychat');
  return settings;
}

export function usePublicSiteSettings(): PublicSiteSettings | null {
  const [settings, setSettings] = useState<PublicSiteSettings | null>(cachedValue);

  useEffect(() => {
    let active = true;
    fetchPublicSiteSettings().then((res) => {
      if (active && res) setSettings(res);
    });
    return () => {
      active = false;
    };
  }, []);

  return settings;
}
