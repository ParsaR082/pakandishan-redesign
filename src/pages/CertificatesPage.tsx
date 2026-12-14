import { Award, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CERTIFICATES_AND_AWARDS, pickLocale } from '../data/pakandishanCatalog';
import { KineticButton } from '../components/ui/KineticButton';

interface CertificatesPageProps {
  onNavigate: (href: string) => void;
}

export function CertificatesPage({ onNavigate }: CertificatesPageProps) {
  const { language } = useLanguage();

  return (
    <div className="page-enter">
      <section className="section-base pt-32 sm:pt-36 pb-16">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 text-start">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#ff7a80]">
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>
                {language === 'fa'
                  ? 'استانداردها، ثبت اختراع و تندیس‌های ملی'
                  : 'Standards, Patents & National Trophies'}
              </span>
            </span>
            <h1 className="heading-enter text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#f5f2eb] leading-[1.25]">
              {language === 'fa'
                ? 'گواهی‌ها و افتخارات پاک‌اندیشان'
                : 'Pakandishan Certificates & Awards'}
            </h1>
            <p className="text-[15px] sm:text-base text-[#c2bbb0] leading-[1.85]">
              {language === 'fa'
                ? 'ثبت اختراع اولین دستگاه خمیر پهن‌کن استاندارد ملی ایران (۱۳۹۰)، گواهینامه‌های بین‌المللی ISO 9001 و CE اروپا، و تندیس‌های واحد نمونه صنعتی و کارآفرینی.'
                : 'Iran’s first National Standard certified automatic dough sheeter patent (2011), international ISO 9001 and CE certifications, and national industrial excellence trophies.'}
            </p>
          </div>
        </div>
      </section>

      <section className="section-alt py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 text-start">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CERTIFICATES_AND_AWARDS.map((cert) => (
              <article
                key={cert.id}
                className="surface-panel panel-kinetic rounded-lg p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ff7a80]">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>{cert.code}</span>
                  </span>
                  <span className="text-xs text-[#c2bbb0] tabular-nums">
                    {pickLocale(cert.year, language)}
                  </span>
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-semibold text-[#f5f2eb] mb-2">
                    {pickLocale(cert.title, language)}
                  </h2>
                  <p className="text-sm text-[#c2bbb0] leading-[1.75]">
                    {pickLocale(cert.description, language)}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-3">
            <KineticButton
              variant="primary"
              size="md"
              showArrow
              onClick={() => onNavigate('/contact')}
              className="w-full sm:w-auto"
            >
              {language === 'fa' ? 'درخواست مشاوره و استعلام' : 'Request Consultation'}
            </KineticButton>
            <KineticButton
              variant="ghost"
              size="md"
              onClick={() => onNavigate('/about')}
              className="w-full sm:w-auto"
            >
              {language === 'fa' ? 'درباره کارخانه پاک‌اندیشان' : 'About Factory'}
            </KineticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
