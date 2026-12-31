import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { usePublicSiteSettings } from '../../lib/siteSettings';

const DEFAULT_WHATSAPP_URL = 'https://api.whatsapp.com/send?phone=989960786617';

export function FloatingWhatsApp() {
  const { language } = useLanguage();
  const settings = usePublicSiteSettings();
  const waRaw = settings?.contact?.whatsapp?.replace(/[^\d]/g, '') || '';
  const whatsappUrl = waRaw
    ? `https://api.whatsapp.com/send?phone=${waRaw}`
    : DEFAULT_WHATSAPP_URL;

  const label =
    language === 'fa'
      ? 'گفتگو در واتس‌اپ'
      : language === 'ar'
      ? 'واتساب'
      : language === 'ku'
      ? 'واتساپ'
      : language === 'tr'
      ? 'WhatsApp Destek'
      : language === 'ru'
      ? 'WhatsApp'
      : 'WhatsApp';

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2.5 min-h-[48px] px-4 rounded-full bg-[#128c4b] hover:bg-[#15a357] text-white text-sm font-semibold shadow-[0_10px_28px_rgba(0,0,0,0.45)] border border-white/15 transition-transform duration-200 hover:-translate-y-0.5"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}
