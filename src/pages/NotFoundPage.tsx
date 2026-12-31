import { useLanguage } from '../context/LanguageContext';
import { KineticButton } from '../components/ui/KineticButton';
import { Language } from '../i18n/types';

interface NotFoundPageProps {
  onNavigate: (href: string) => void;
}

const NOT_FOUND_COPY: Record<
  Language,
  {
    code: string;
    title: string;
    desc: string;
    homeCta: string;
    productsCta: string;
  }
> = {
  fa: {
    code: '۴۰۴',
    title: 'صفحه مورد نظر یافت نشد',
    desc: 'نشانی واردشده در وب‌سایت پاک‌اندیشان وجود ندارد یا جابه‌جا شده است. می‌توانید به صفحه اصلی یا کاتالوگ ۲۰ محصول برگردید.',
    homeCta: 'بازگشت به صفحه اصلی',
    productsCta: 'مشاهده کاتالوگ محصولات',
  },
  en: {
    code: '404',
    title: 'Page Not Found',
    desc: 'The requested URL does not exist or has been moved. Return to the homepage or browse our 20-machine catalog.',
    homeCta: 'Back to Homepage',
    productsCta: 'Browse Machinery Catalog',
  },
  ar: {
    code: '٤٠٤',
    title: 'الصفحة غير موجودة',
    desc: 'الرابط المطلوب غير متوفر أو تم نقله. يمكنك العودة إلى الصفحة الرئيسية أو تصفح كتالوج المعدات.',
    homeCta: 'العودة إلى الرئيسية',
    productsCta: 'تصفح كتالوج المنتجات',
  },
  tr: {
    code: '404',
    title: 'Sayfa Bulunamadı',
    desc: 'Aradığınız sayfa mevcut değil veya taşınmış olabilir. Ana sayfaya dönebilir ya da 20 makinelik kataloğu inceleyebilirsiniz.',
    homeCta: 'Ana Sayfaya Dön',
    productsCta: 'Ürün Kataloğunu Gör',
  },
  ru: {
    code: '404',
    title: 'Страница не найдена',
    desc: 'Запрошенный адрес не существует или был перемещён. Вернитесь на главную страницу или откройте каталог оборудования.',
    homeCta: 'На главную',
    productsCta: 'Каталог оборудования',
  },
  ku: {
    code: '٤٠٤',
    title: 'ئەم پەڕەیە نەدۆزرایەوە',
    desc: 'ئەم ناونیشانە لە ماڵپەڕی پاک‌ئەندیشان بوونی نییە یان گواستراوەتەوە. دەتوانیت بگەڕێیتەوە بۆ پەڕەی سەرەکی یان کەتەلۆگی بەرهەمەکان.',
    homeCta: 'گەڕانەوە بۆ سەرەتا',
    productsCta: 'بینینی کەتەلۆگی بەرهەمەکان',
  },
};

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const { language } = useLanguage();
  const copy = NOT_FOUND_COPY[language] ?? NOT_FOUND_COPY.fa;

  return (
    <section className="page-enter section-base pt-36 pb-28 min-h-[70vh] flex items-center">
      <div className="mx-auto w-full max-w-[820px] px-5 sm:px-8 lg:px-10 text-start space-y-6">
        <p className="text-5xl sm:text-6xl font-bold text-[#ff6b70] tabular-nums">
          {copy.code}
        </p>
        <h1 className="text-2xl sm:text-4xl font-bold text-[#f5f2eb] leading-[1.3]">
          {copy.title}
        </h1>
        <p className="text-base text-[#c2bbb0] leading-[1.85] max-w-[54ch]">
          {copy.desc}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <KineticButton
            variant="primary"
            size="lg"
            showArrow
            onClick={() => onNavigate('/')}
          >
            {copy.homeCta}
          </KineticButton>
          <KineticButton
            variant="ghost"
            size="lg"
            onClick={() => onNavigate('/products')}
          >
            {copy.productsCta}
          </KineticButton>
        </div>
      </div>
    </section>
  );
}
