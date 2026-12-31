import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { PAGES_COPY } from '../i18n/pagesCopy';
import {
  COMPANY_OFFICES,
  OFFICIAL_CONTACT,
  resolveOfficeCopy,
} from '../data/pakandishanCatalog';
import { ContactSection } from '../components/sections/Contact';

const SALES_REPS = [
  { nameFa: 'آقای قزلباش', nameEn: 'Mr. Ghezalbash', phone: '09145750892', ext: '15' },
  { nameFa: 'خانم حیدری', nameEn: 'Ms. Heydari', phone: '09145750691', ext: '12' },
  { nameFa: 'خانم منصورفر', nameEn: 'Ms. Mansourfar', phone: '09144459972', ext: '17' },
  { nameFa: 'خانم گودرزی', nameEn: 'Ms. Goodarzi', phone: '09937605035', ext: '11' },
  { nameFa: 'خانم کاظمی', nameEn: 'Ms. Kazemi', phone: '09145759322', ext: '14' },
];

const AFTER_SALES_REPS = [
  { nameFa: 'آقای عباسی', nameEn: 'Mr. Abbasi', phone: '09142110199', ext: '33' },
  { nameFa: 'آقای غفاری', nameEn: 'Mr. Ghaffari', phone: '09146259907', ext: '39' },
  { nameFa: 'آقای صمدزاده', nameEn: 'Mr. Samadzadeh', phone: '09146259904', ext: '32' },
];

export function ContactPage() {
  const { language, formatNumber } = useLanguage();
  const { query } = useRouter();
  const preselectedMachine = query.get('machine') ?? '';
  const copy = (PAGES_COPY[language] ?? PAGES_COPY.fa).contactPage;

  return (
    <div className="page-enter">
      {/* Official Offices Band: Urmia HQ, Tehran Office, Tabriz Office */}
      <section className="section-alt pt-32 sm:pt-36 pb-16 sm:pb-20">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 text-start">
          <div className="max-w-2xl mb-12">
            <h1 className="heading-enter text-3xl sm:text-4xl font-bold text-[#f5f2eb] leading-[1.25] mb-4">
              {copy.title}
            </h1>
            <p className="subtitle-enter text-[15px] sm:text-base text-[#c2bbb0] leading-[1.85]">
              {copy.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMPANY_OFFICES.map((office) => {
              const resolved = resolveOfficeCopy(office, language);
              return (
                <article
                  key={office.id}
                  className="surface-panel panel-kinetic rounded-lg p-6 sm:p-7 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-2.5">
                    <p className="text-sm font-semibold text-[#ff7a80]">
                      {resolved.role}
                    </p>
                    <h2 className="text-lg font-bold text-[#f5f2eb]">
                      {resolved.city}
                    </h2>
                    <p className="text-sm text-[#c2bbb0] leading-[1.85]">
                      {resolved.address}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="text-[#c2bbb0]">{resolved.extension}</span>
                    <a
                      href={`tel:${office.phone}`}
                      dir="ltr"
                      className="inline-flex items-center min-h-[44px] font-semibold text-[#ff7a80] hover:text-[#f5f2eb] transition-colors tabular-nums"
                    >
                      {language === 'fa'
                        ? formatNumber(office.phone)
                        : OFFICIAL_CONTACT.consultationPhoneIntl}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Verified Factory Direct Desks */}
          <div className="mt-8 surface-panel rounded-lg p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-sm">
            <div>
              <span className="text-[#ff7a80] font-semibold block mb-1">
                {copy.hoursLabel}
              </span>
              <span className="text-[#f5f2eb]">{copy.hoursValue}</span>
            </div>
            <div>
              <span className="text-[#ff7a80] font-semibold block mb-1">
                {copy.postalLabel}
              </span>
              <span className="text-[#f5f2eb] tabular-nums" dir="ltr">
                {formatNumber(OFFICIAL_CONTACT.postalCode)}
              </span>
            </div>
            <div>
              <span className="text-[#ff7a80] font-semibold block mb-1">
                {copy.afterSalesLabel}
              </span>
              <a
                href={`tel:${OFFICIAL_CONTACT.afterSalesPhone}`}
                dir="ltr"
                className="inline-flex items-center min-h-[44px] text-[#f5f2eb] hover:text-[#ff6b70] tabular-nums"
              >
                {language === 'fa'
                  ? formatNumber(OFFICIAL_CONTACT.afterSalesPhone)
                  : OFFICIAL_CONTACT.afterSalesPhoneIntl}
              </a>
            </div>
            <div>
              <span className="text-[#ff7a80] font-semibold block mb-1">
                {copy.landlineLabel}
              </span>
              <a
                href={`tel:${OFFICIAL_CONTACT.factoryLandline}`}
                dir="ltr"
                className="inline-flex items-center min-h-[44px] text-[#f5f2eb] hover:text-[#ff6b70] tabular-nums"
              >
                {language === 'fa'
                  ? formatNumber(OFFICIAL_CONTACT.factoryLandline)
                  : OFFICIAL_CONTACT.factoryLandlineIntl}
              </a>
            </div>
          </div>

          {/* Verified Sales & After-Sales Specialists Directory */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="surface-panel rounded-lg p-6 space-y-4">
              <h2 className="text-base font-bold text-[#f5f2eb]">
                {copy.salesRepsTitle}
              </h2>
              <ul className="divide-y divide-white/10 text-sm">
                {SALES_REPS.map((rep) => (
                  <li key={rep.ext} className="py-2.5 flex items-center justify-between gap-3">
                    <span className="text-[#f5f2eb]">
                      {language === 'fa' || language === 'ar' ? rep.nameFa : rep.nameEn}
                    </span>
                    <a
                      href={`tel:${rep.phone}`}
                      dir="ltr"
                      className="inline-flex items-center min-h-[44px] text-[#ff7a80] hover:text-[#f5f2eb] tabular-nums"
                    >
                      {formatNumber(rep.phone)} · #{formatNumber(rep.ext)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-panel rounded-lg p-6 space-y-4">
              <h2 className="text-base font-bold text-[#f5f2eb]">
                {copy.afterSalesRepsTitle}
              </h2>
              <ul className="divide-y divide-white/10 text-sm">
                {AFTER_SALES_REPS.map((rep) => (
                  <li key={rep.ext} className="py-2.5 flex items-center justify-between gap-3">
                    <span className="text-[#f5f2eb]">
                      {language === 'fa' || language === 'ar' ? rep.nameFa : rep.nameEn}
                    </span>
                    <a
                      href={`tel:${rep.phone}`}
                      dir="ltr"
                      className="inline-flex items-center min-h-[44px] text-[#ff7a80] hover:text-[#f5f2eb] tabular-nums"
                    >
                      {formatNumber(rep.phone)} · #{formatNumber(rep.ext)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Urmia Plant Google Map Band */}
      <section className="section-base py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 text-start">
          <div className="surface-panel rounded-lg overflow-hidden">
            <div className="p-5 sm:p-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-[#f5f2eb]">
                  {language === 'fa'
                    ? 'موقعیت کارخانه مرکزی پاک‌اندیشان روی نقشه'
                    : 'Pakandishan Central Factory Location'}
                </h2>
                <p className="text-sm text-[#c2bbb0] mt-1">
                  {language === 'fa'
                    ? 'آذربایجان غربی، ارومیه، ۳۵ کیلومتری جاده سلماس، شهرک صنعتی شماره ۳'
                    : 'Industrial Park No. 3, Km 35 Salmas Road, Urmia, West Azerbaijan, Iran'}
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=R2MW%2B936,+West+Azerbaijan+Province,+Iran"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center min-h-[44px] px-4 rounded-md border border-white/15 bg-[#141311] text-sm font-medium text-[#ff7a80] hover:text-[#f5f2eb] hover:border-[#e01b22]/50 transition-colors"
              >
                {language === 'fa' ? 'مسیریابی در گوگل مپ' : 'Open in Google Maps'}
              </a>
            </div>
            <div className="w-full h-[300px] sm:h-[360px] bg-[#0b0a09]">
              <iframe
                title={
                  language === 'fa'
                    ? 'نقشه کارخانه پاک‌اندیشان'
                    : 'Pakandishan Factory Map'
                }
                src="https://maps.google.com/maps?q=R2MW%2B936,%20West%20Azerbaijan%20Province,%20Iran&t=&z=14&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 grayscale-[20%] contrast-[1.05]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Validated Consultation Form Band */}
      <ContactSection
        preselectedMachine={preselectedMachine}
        compactTopPadding
      />
    </div>
  );
}
