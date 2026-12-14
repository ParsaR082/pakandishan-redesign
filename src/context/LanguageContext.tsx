import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from 'react';
import {
  Direction,
  Language,
  TRANSLATIONS,
  Translations,
  isLocaleLoaded,
  loadLocale,
} from '../i18n/translations';
import { toPersianDigits } from '../lib/dashboardLogic';
import { useRouter } from './RouterContext';
import { buildLocalizedPath } from '../lib/routes';

export interface LanguageOption {
  code: Language;
  label: string;
  nativeLabel: string;
  shortLabel: string;
  dir: Direction;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'fa', label: 'Persian', nativeLabel: 'فارسی', shortLabel: 'FA', dir: 'rtl' },
  { code: 'en', label: 'English', nativeLabel: 'English', shortLabel: 'EN', dir: 'ltr' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', shortLabel: 'AR', dir: 'rtl' },
  { code: 'tr', label: 'Turkish', nativeLabel: 'Türkçe', shortLabel: 'TR', dir: 'ltr' },
  { code: 'ru', label: 'Russian', nativeLabel: 'Русский', shortLabel: 'RU', dir: 'ltr' },
  { code: 'ku', label: 'Kurdish', nativeLabel: 'کوردی', shortLabel: 'KU', dir: 'rtl' },
];

interface LanguageContextValue {
  language: Language;
  direction: Direction;
  isRTL: boolean;
  supportedLanguages: LanguageOption[];
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
  formatNumber: (value: number | string) => string;
}

const STORAGE_KEY = 'pakandishan_language';

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isValidLang(val: string | null | undefined): val is Language {
  return val === 'fa' || val === 'en' || val === 'ar' || val === 'tr' || val === 'ru' || val === 'ku';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { urlLanguage, basePath, search, hash, navigate } = useRouter();
  const [language, setLanguageState] = useState<Language>(() => {
    if (urlLanguage) return urlLanguage;
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (isValidLang(saved)) return saved;
      } catch {
        // Ignore storage errors
      }
    }
    return 'fa';
  });

  // Keep state synced with URL language prefix on direct navigation / popstate
  useEffect(() => {
    const resolved: Language = urlLanguage ?? 'fa';
    if (urlLanguage && urlLanguage !== language) {
      setLanguageState(resolved);
    } else if (!urlLanguage && language !== 'fa') {
      // Root URL without prefix represents Persian ('fa')
      setLanguageState('fa');
    }
  }, [urlLanguage]);

  const [localeVersion, setLocaleVersion] = useState(0);

  useEffect(() => {
    if (isLocaleLoaded(language)) return;
    let cancelled = false;
    loadLocale(language).then(() => {
      if (!cancelled) {
        setLocaleVersion((v) => v + 1);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [language]);

  const direction: Direction =
    language === 'fa' || language === 'ar' || language === 'ku' ? 'rtl' : 'ltr';
  const isRTL = direction === 'rtl';

  const setLanguage = useCallback(
    (newLang: Language) => {
      setLanguageState(newLang);
      try {
        localStorage.setItem(STORAGE_KEY, newLang);
      } catch {
        // Ignore storage errors
      }
      const nextHref = buildLocalizedPath(`${basePath}${search}${hash}`, newLang);
      navigate(nextHref, { preserveLanguage: false });
    },
    [basePath, search, hash, navigate]
  );

  const toggleLanguage = useCallback(() => {
    const idx = SUPPORTED_LANGUAGES.findIndex((l) => l.code === language);
    const nextIdx = (idx + 1) % SUPPORTED_LANGUAGES.length;
    setLanguage(SUPPORTED_LANGUAGES[nextIdx].code);
  }, [language, setLanguage]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      root.lang = language;
      root.dir = direction;
      if (direction === 'ltr') {
        root.classList.add('ltr');
        root.classList.remove('rtl');
      } else {
        root.classList.add('rtl');
        root.classList.remove('ltr');
      }
    }
  }, [language, direction]);

  const t = useMemo(() => TRANSLATIONS[language] ?? TRANSLATIONS.fa, [language, localeVersion]);

  const formatNumber = useCallback(
    (value: number | string): string => {
      if (language === 'fa') {
        return toPersianDigits(value);
      }
      return String(value);
    },
    [language]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      direction,
      isRTL,
      supportedLanguages: SUPPORTED_LANGUAGES,
      setLanguage,
      toggleLanguage,
      t,
      formatNumber,
    }),
    [language, direction, isRTL, setLanguage, toggleLanguage, t, formatNumber]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}
