import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PAGES_COPY } from '../i18n/pagesCopy';
import { getBrandInfo } from '../data/navigation';
import { KineticButton } from '../components/ui/KineticButton';
import { Language } from '../i18n/types';

interface ProvinceItem {
  code: string;
  fa: string;
  en: string;
  ar: string;
  tr: string;
  ru: string;
  ku?: string;
}

const IRAN_PROVINCES: ProvinceItem[] = [
  { code: 'east-azerbaijan', fa: 'آذربایجان شرقی', en: 'East Azerbaijan', ar: 'أذربيجان الشرقية', tr: 'Doğu Azerbaycan', ru: 'Восточный Азербайджан' },
  { code: 'west-azerbaijan', fa: 'آذربایجان غربی', en: 'West Azerbaijan', ar: 'أذربيجان الغربية', tr: 'Batı Azerbaycan', ru: 'Западный Азербайджан' },
  { code: 'ardabil', fa: 'اردبیل', en: 'Ardabil', ar: 'أردبيل', tr: 'Erdebil', ru: 'Ардебиль' },
  { code: 'isfahan', fa: 'اصفهان', en: 'Isfahan', ar: 'أصفهان', tr: 'İsfahan', ru: 'Исфахан' },
  { code: 'alborz', fa: 'البرز', en: 'Alborz', ar: 'ألبرز', tr: 'Elburz', ru: 'Альборз' },
  { code: 'ilam', fa: 'ایلام', en: 'Ilam', ar: 'إيلام', tr: 'İlam', ru: 'Илам' },
  { code: 'bushehr', fa: 'بوشهر', en: 'Bushehr', ar: 'بوشهر', tr: 'Buşehr', ru: 'Бушер' },
  { code: 'tehran', fa: 'تهران', en: 'Tehran', ar: 'طهران', tr: 'Tahran', ru: 'Тегеран' },
  { code: 'chaharmahal', fa: 'چهارمحال و بختیاری', en: 'Chaharmahal & Bakhtiari', ar: 'جهارمحال وبختياري', tr: 'Çaharmahal ve Bahtiyari', ru: 'Чехармехаль и Бахтиария' },
  { code: 'south-khorasan', fa: 'خراسان جنوبی', en: 'South Khorasan', ar: 'خراسان الجنوبية', tr: 'Güney Horasan', ru: 'Южный Хорасан' },
  { code: 'razavi-khorasan', fa: 'خراسان رضوی', en: 'Razavi Khorasan', ar: 'خراسان الرضوية', tr: 'Razavi Horasan', ru: 'Хорасан-Резави' },
  { code: 'north-khorasan', fa: 'خراسان شمالی', en: 'North Khorasan', ar: 'خراسان الشمالية', tr: 'Kuzey Horasan', ru: 'Северный Хорасан' },
  { code: 'khuzestan', fa: 'خوزستان', en: 'Khuzestan', ar: 'خوزستان', tr: 'Huzistan', ru: 'Хузестан' },
  { code: 'zanjan', fa: 'زنجان', en: 'Zanjan', ar: 'زنجان', tr: 'Zencan', ru: 'Зенджан' },
  { code: 'semnan', fa: 'سمنان', en: 'Semnan', ar: 'سمنان', tr: 'Simnan', ru: 'Семнан' },
  { code: 'sistan', fa: 'سیستان و بلوچستان', en: 'Sistan & Baluchestan', ar: 'سيستان وبلوشستان', tr: 'Sistan ve Beluçistan', ru: 'Систан и Белуджистан' },
  { code: 'fars', fa: 'فارس', en: 'Fars', ar: 'فارس', tr: 'Fars', ru: 'Фарс' },
  { code: 'qazvin', fa: 'قزوین', en: 'Qazvin', ar: 'قزوين', tr: 'Kazvin', ru: 'Казвин' },
  { code: 'qom', fa: 'قم', en: 'Qom', ar: 'قم', tr: 'Kum', ru: 'Кум' },
  { code: 'kurdistan', fa: 'کردستان', en: 'Kurdistan', ar: 'كردستان', tr: 'Kürdistan', ru: 'Курдистан' },
  { code: 'kerman', fa: 'کرمان', en: 'Kerman', ar: 'كرمان', tr: 'Kirman', ru: 'Керман' },
  { code: 'kermanshah', fa: 'کرمانشاه', en: 'Kermanshah', ar: 'كرمانشاه', tr: 'Kirmanşah', ru: 'Керманшах' },
  { code: 'kohgiluyeh', fa: 'کهگیلویه و بویراحمد', en: 'Kohgiluyeh & Boyer-Ahmad', ar: 'كهكيلويه وبوير أحمد', tr: 'Kohgiluye ve Buyer-Ahmed', ru: 'Кохгилуйе и Бойерахмед' },
  { code: 'golestan', fa: 'گلستان', en: 'Golestan', ar: 'غلستان', tr: 'Gülistan', ru: 'Голестан' },
  { code: 'gilan', fa: 'گیلان', en: 'Gilan', ar: 'غيلان', tr: 'Gilan', ru: 'Гилян' },
  { code: 'lorestan', fa: 'لرستان', en: 'Lorestan', ar: 'لرستان', tr: 'Luristan', ru: 'Лурестан' },
  { code: 'mazandaran', fa: 'مازندران', en: 'Mazandaran', ar: 'مازندران', tr: 'Mazenderan', ru: 'Мазендеран' },
  { code: 'markazi', fa: 'مرکزی', en: 'Markazi', ar: 'مركزي', tr: 'Merkezi', ru: 'Меркези' },
  { code: 'hormozgan', fa: 'هرمزگان', en: 'Hormozgan', ar: 'هرمزغان', tr: 'Hürmüzgan', ru: 'Хормозган' },
  { code: 'hamedan', fa: 'همدان', en: 'Hamadan', ar: 'همدان', tr: 'Hemedan', ru: 'Хамадан' },
  { code: 'yazd', fa: 'یزد', en: 'Yazd', ar: 'يزد', tr: 'Yezd', ru: 'Йезд' },
];

export function getProvinceLabel(item: ProvinceItem, lang: Language): string {
  return item[lang] ?? (lang === 'ku' ? item.fa : item.en);
}

export function RepresentativesPage() {
  const { language } = useLanguage();
  const brandInfo = getBrandInfo(language);
  const copy = (PAGES_COPY[language] ?? PAGES_COPY.fa).representativesPage;
  const [selectedProvince, setSelectedProvince] = useState('');

  return (
    <div className="page-enter">
      <section className="section-base pt-32 sm:pt-36 pb-14">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 text-start">
          <div className="max-w-2xl">
            <h1 className="heading-enter text-3xl sm:text-4xl font-bold text-[#f5f2eb] leading-[1.25] mb-4">
              {copy.title}
            </h1>
            <p className="subtitle-enter text-[15px] sm:text-base text-[#c2bbb0] leading-[1.85]">
              {copy.subtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="section-alt py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[960px] px-5 sm:px-8 lg:px-10 text-start space-y-8">
          <div className="surface-panel rounded-lg p-6 sm:p-8 space-y-5">
            <label
              htmlFor="province-select"
              className="block text-sm font-medium text-[#f5f2eb]"
            >
              {copy.selectProvinceLabel}
            </label>
            <select
              id="province-select"
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
              className="w-full sm:w-80 h-12 px-4 rounded-md bg-[#0b0a09] border border-white/15 text-sm text-[#f5f2eb] focus:border-[#e01b22]"
            >
              <option value="">{copy.allProvincesOption}</option>
              {IRAN_PROVINCES.map((prov) => (
                <option key={prov.code} value={prov.code} className="bg-[#0b0a09]">
                  {getProvinceLabel(prov, language)}
                </option>
              ))}
            </select>

            <p className="text-sm sm:text-[15px] text-[#c2bbb0] leading-[1.85]">
              {copy.noticeText}
            </p>

            <div className="pt-2">
              <KineticButton
                href={brandInfo.phoneHref}
                variant="primary"
                size="lg"
                className="tabular-nums"
              >
                {copy.callSalesBtn(brandInfo.phonePlaceholder)}
              </KineticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
