import { Language } from './types';

export interface PageSeoMeta {
  title: string;
  description: string;
}

export interface PagesCopy {
  seo: {
    home: PageSeoMeta;
    products: PageSeoMeta;
    about: PageSeoMeta;
    export: PageSeoMeta;
    services: PageSeoMeta;
    blog: PageSeoMeta;
    contact: PageSeoMeta;
    faq: PageSeoMeta;
    units: PageSeoMeta;
    founder: PageSeoMeta;
    events: PageSeoMeta;
    representatives: PageSeoMeta;
    usedMachinery: PageSeoMeta;
    careers: PageSeoMeta;
    notFound: PageSeoMeta;
  };
  navExtra: {
    export: string;
    services: string;
    blog: string;
    faq: string;
    representatives: string;
    events: string;
    units: string;
    founder: string;
    usedMachinery: string;
    careers: string;
  };
  productsPage: {
    title: string;
    subtitle: (countFormatted: string) => string;
    searchPlaceholder: string;
    searchAria: string;
    clearSearchAria: string;
    allTabLabel: (countFormatted: string) => string;
    emptyTitle: string;
    emptyDesc: string;
    resetFilterBtn: string;
    viewSpecsCta: string;
    modelSuffix: string;
  };
  productShowcase: {
    viewAllBtn: (countFormatted: string) => string;
  };
  productDetail: {
    notFoundTitle: string;
    notFoundDesc: string;
    backToCatalog: string;
    allMachines: string;
    inquireCta: string;
    callLabel: (phone: string) => string;
    highlightsTitle: string;
    specsTitle: string;
    relatedTitle: string;
  };
  aboutPage: {
    title: string;
    p1: (areaFormatted: string) => string;
    p2: string;
    exploreMachinery: string;
    exportMarkets: string;
    certsTitle: string;
    certsSubtitle: string;
    founderLink: string;
    unitsLink: string;
  };
  servicesPage: {
    title: string;
    intro: string;
    supportDeskBtn: (phone: string) => string;
    requestServiceBtn: string;
    commitmentsTitle: string;
    commitmentsSubtitle: string;
  };
  exportPage: {
    title: string;
    intro: string;
    requestQuoteBtn: string;
    turnkeyOption: string;
    regionsTitle: string;
    regionsSubtitle: string;
    pillarsTitle: string;
    pillars: Array<{ num: string; title: string; desc: string }>;
  };
  blogPage: {
    title: string;
    subtitle: string;
    minRead: (minsFormatted: string) => string;
    readArticle: string;
  };
  blogPost: {
    notFoundTitle: string;
    backToBlog: string;
    readTimeLabel: (minsFormatted: string) => string;
    moreArticlesTitle: string;
  };
  contactPage: {
    title: string;
    subtitle: string;
    callDirectBtn: (phone: string) => string;
    turnkeyOption: string;
    hoursLabel: string;
    hoursValue: string;
    postalLabel: string;
    afterSalesLabel: string;
    landlineLabel: string;
    salesRepsTitle: string;
    afterSalesRepsTitle: string;
  };
  faqPage: {
    title: string;
    subtitle: string;
    items: Array<{ q: string; a: string }>;
    ctaTitle: string;
    ctaBtn: string;
  };
  unitsPage: {
    title: string;
    subtitle: string;
    units: Array<{ code: string; name: string; desc: string }>;
  };
  founderPage: {
    title: string;
    role: string;
    bio1: string;
    bio2: string;
    achievementsTitle: string;
    achievements: string[];
    visionTitle: string;
    vision: string;
  };
  eventsPage: {
    title: string;
    subtitle: string;
    items: Array<{ year: string; title: string; summary: string }>;
  };
  representativesPage: {
    title: string;
    subtitle: string;
    selectProvinceLabel: string;
    allProvincesOption: string;
    noticeText: string;
    callSalesBtn: (phone: string) => string;
  };
  usedMachineryPage: {
    title: string;
    subtitle: string;
    benefitsTitle: string;
    benefits: string[];
    ctaBtn: string;
    landlineNote: (phone: string) => string;
  };
  careersPage: {
    title: string;
    subtitle: string;
    fullNameLabel: string;
    phoneLabel: string;
    roleLabel: string;
    roles: string[];
    cvNote: string;
    submitBtn: string;
    unavailableNotice: string;
    successNotice: string;
  };
}

export const PAGES_COPY: Partial<Record<Language, PagesCopy>> &
  Record<'fa' | 'en' | 'ar' | 'tr' | 'ru', PagesCopy> = {
  fa: {
    seo: {
      home: {
        title: 'شرکت ماشین‌سازی پاک‌اندیشان | تحولی در صنعت نان و ماشین‌آلات نانوایی',
        description:
          'شرکت ماشین‌سازی پاک‌اندیشان — از سال ۱۳۸۲ بزرگ‌ترین تولیدکننده خطوط تمام‌اتوماتیک نان لواش، تافتون، بربری، سنگک و پهن‌کن شاطریار با صادرات به بیش از ۳۰ کشور.',
      },
      products: {
        title: 'کاتالوگ کامل ماشین‌آلات نانوایی پاک‌اندیشان | ۲۰ مدل دستگاه و خط پخت',
        description:
          'مشاهده کاتالوگ کامل ماشین‌آلات نانوایی پاک‌اندیشان: ست‌های اتوماتیک لواش، تافتون، بربری، سنگک، پهن‌کن‌های سه‌کاره شاطریار و ربات شاطر.',
      },
      about: {
        title: 'درباره شرکت ماشین‌سازی پاک‌اندیشان | کارخانه ۱۳٬۰۰۰ متری ارومیه',
        description:
          'آشنایی با تاریخچه شرکت ماشین‌سازی پاک‌اندیشان از سال ۱۳۸۲، واحد R&D، استاندارد ملی ایران، ISO 9001 و گواهینامه CE اروپا.',
      },
      export: {
        title: 'صادرات ماشین‌آلات نانوایی پاک‌اندیشان به بیش از ۳۰ کشور جهان',
        description:
          'صادرات خطوط تمام‌اتوماتیک نان سنتی و صنعتی پاک‌اندیشان با استاندارد CE اروپا و بسته‌بندی کانتینری به خاورمیانه، اروپا، آسیای میانه و آمریکای شمالی.',
      },
      services: {
        title: 'خدمات پس از فروش، گارانتی و مرکز آموزش پاک‌اندیشان',
        description:
          'نصب و راه‌اندازی سراسری، مرکز آموزش تخصصی اپراتورها، انبار قطعات یدکی آماده و پشتیبانی فنی ۲۴ ساعته پاک‌اندیشان.',
      },
      blog: {
        title: 'مجله تخصصی و بلاگ فنی صنعت نان | پاک‌اندیشان',
        description:
          'مقالات کاربردی درباره عیب‌یابی پخت نان، بهبوددهنده‌های خمیر، راهنمای راه‌اندازی نانوایی مدرن و شناخت ماشین‌آلات استاندارد.',
      },
      contact: {
        title: 'تماس با ما و دفاتر فروش پاک‌اندیشان | ارومیه، تهران، تبریز',
        description:
          'ارتباط با کارخانه مرکزی پاک‌اندیشان در ارومیه، دفاتر فروش تهران و تبریز، واحد خدمات پس از فروش و فرم مشاوره رایگان.',
      },
      faq: {
        title: 'سوالات متداول درباره دستگاه‌های نانوایی پاک‌اندیشان',
        description:
          'پاسخ به پرسش‌های متداول درباره محصولات، استانداردهای ملی و CE، بازدید از کارخانه ارومیه و شرایط نصب رایگان.',
      },
      units: {
        title: 'واحدهای تخصصی شرکت ماشین‌سازی پاک‌اندیشان (R&D، مهندسی، QC، خدمات)',
        description:
          'معرفی واحد تحقیق و توسعه، واحد فنی و مهندسی، واحد کنترل کیفی و واحد خدمات پس از فروش کارخانه پاک‌اندیشان.',
      },
      founder: {
        title: 'مهندس حمید پاشایی | بنیانگذار و مدیرعامل شرکت پاک‌اندیشان',
        description:
          'زندگی‌نامه حرفه‌ای و دستاوردهای مهندس حمید پاشایی، مخترع دستگاه پهن‌کن خمیر و کارآفرین نمونه استان آذربایجان غربی.',
      },
      events: {
        title: 'اخبار، نمایشگاه‌ها و رویدادهای شرکت پاک‌اندیشان',
        description:
          'گزارش حضور شرکت ماشین‌سازی پاک‌اندیشان در نمایشگاه‌های تخصصی آرد و نان، همایش‌های ملی و افتخارات صنعتی.',
      },
      representatives: {
        title: 'نمایندگان مجاز پاک‌اندیشان در سراسر ایران',
        description:
          'استعلام و معرفی نزدیک‌ترین نماینده رسمی فروش و خدمات شرکت ماشین‌سازی پاک‌اندیشان در استان‌های کشور.',
      },
      usedMachinery: {
        title: 'فروش دستگاه نانوایی دست دوم و کارکرده بازسازی‌شده | پاک‌اندیشان',
        description:
          'خرید دستگاه‌های نانوایی کارکرده بازرسی‌شده با بازسازی فنی و گارانتی محدود کارخانه پاک‌اندیشان.',
      },
      careers: {
        title: 'استخدام نیروی کار و فرصت‌های شغلی | شرکت پاک‌اندیشان',
        description:
          'دعوت به همکاری نیروهای متخصص در واحدهای فنی و مهندسی، کنترل کیفی، تراشکاری، جوشکاری، فروش و خدمات پس از فروش.',
      },
      notFound: {
        title: 'صفحه مورد نظر یافت نشد (۴۰۴) | پاک‌اندیشان',
        description: 'صفحه درخواستی یافت نشد.',
      },
    },
    navExtra: {
      export: 'صادرات',
      services: 'خدمات پس از فروش',
      blog: 'بلاگ',
      faq: 'سوالات متداول',
      representatives: 'نمایندگان',
      events: 'رویدادها',
      units: 'واحدها',
      founder: 'بنیانگذار',
      usedMachinery: 'دستگاه کارکرده',
      careers: 'استخدام',
    },
    productsPage: {
      title: 'کاتالوگ کامل ماشین‌آلات و خطوط پخت پاک‌اندیشان',
      subtitle: (c) =>
        `مجموعه ${c} دستگاه و خط کامل نان لواش، تافتون، بربری، سنگک، پهن‌کن‌های شاطریار و تجهیزات رباتیک ساخت کارخانه ارومیه.`,
      searchPlaceholder: 'جستجوی دستگاه (مثلاً لواش، شاطریار...)',
      searchAria: 'جستجوی محصول',
      clearSearchAria: 'پاک کردن جستجو',
      allTabLabel: (c) => `همه محصولات (${c})`,
      emptyTitle: 'محصولی با این مشخصات یافت نشد',
      emptyDesc: 'لطفاً عبارت جستجو را تغییر دهید یا فیلتر دسته‌بندی را بازنشانی کنید.',
      resetFilterBtn: 'نمایش همه محصولات',
      viewSpecsCta: 'مشاهده مشخصات فنی',
      modelSuffix: 'مدل',
    },
    productShowcase: {
      viewAllBtn: (c) => `مشاهده هر ${c} محصول`,
    },
    productDetail: {
      notFoundTitle: 'دستگاه مورد نظر یافت نشد',
      notFoundDesc:
        'لینک واردشده در کاتالوگ محصولات موجود نیست. می‌توانید تمام ۲۰ محصول را در صفحه محصولات مشاهده کنید.',
      backToCatalog: 'بازگشت به کاتالوگ محصولات',
      allMachines: 'کاتالوگ محصولات',
      inquireCta: 'استعلام قیمت و مشاوره این دستگاه',
      callLabel: (phone) => `تماس: ${phone}`,
      highlightsTitle: 'مزایا و ویژگی‌های مهندسی',
      specsTitle: 'مشخصات فنی دستگاه',
      relatedTitle: 'سایر ماشین‌آلات مرتبط',
    },
    aboutPage: {
      title: 'درباره شرکت ماشین‌سازی پاک‌اندیشان (از سال ۱۳۸۲)',
      p1: (area) =>
        `شرکت ماشین‌سازی پاک‌اندیشان (پاک‌اندیشان شهر آذر) در سال ۱۳۸۲ به همت مهندس حمید پاشایی با هدف تحول در صنعت نان و مکانیزاسیون استاندارد نانوایی‌های سنتی بنیان‌گذاری شد. امروز این مجموعه به‌عنوان بزرگ‌ترین تولیدکننده ماشین‌آلات پخت نان ایران در کارخانه‌ای به مساحت ${area} مترمربع (زیربنای ۶٬۰۰۰ مترمربع) فعالیت می‌کند.`,
      p2: 'واحد تحقیق و توسعه (R&D) پاک‌اندیشان به‌عنوان نخستین واحد تولیدی دارنده پروانه علامت استاندارد ملی و ثبت اختراع پهن‌کن اتوماتیک خمیر در سال ۱۳۹۰، توانسته است خطوط کامل نان لواش، تافتون، بربری، سنگک و ربات شاطر هوشمند را به مشتریان داخلی و بیش از ۳۰ کشور جهان عرضه کند.',
      exploreMachinery: 'مشاهده محصولات کارخانه',
      exportMarkets: 'صادرات به +۳۰ کشور',
      certsTitle: 'گواهینامه‌های بین‌المللی، ثبت اختراع و افتخارات ملی',
      certsSubtitle:
        'تعهد به کیفیت مهندسی، ایمنی بهداشتی و رضایت مشتری که با معتبرترین نهادهای استاندارد داخلی و اروپایی تأیید شده است.',
      founderLink: 'معرفی بنیانگذار و مدیرعامل',
      unitsLink: 'واحدهای تخصصی کارخانه',
    },
    servicesPage: {
      title: 'خدمات پس از فروش، گارانتی و مرکز آموزش پاک‌اندیشان',
      intro:
        'در شرکت ماشین‌سازی پاک‌اندیشان، تحویل دستگاه آغاز همراهی ما با نانوایی شماست. پیش از عرضه هر دستگاه جدید، قطعات یدکی اورجینال آن در انبار خدمات ذخیره می‌شود و تیم نصابان آموزش‌دیده در مرکز آموزش کارخانه، راه‌اندازی و آموزش اپراتورها را در محل انجام می‌دهند.',
      supportDeskBtn: (phone) => `تماس با واحد خدمات: ${phone}`,
      requestServiceBtn: 'ثبت درخواست خدمات یا قطعه',
      commitmentsTitle: 'چهار تعهد کلیدی پشتیبانی و نگهداری پاک‌اندیشان',
      commitmentsSubtitle:
        'اطمینان از تداوم پخت بدون توقف در نانوایی‌های شهری و خطوط صنعتی سراسر ایران و خارج از کشور.',
    },
    exportPage: {
      title: 'صادرات ماشین‌آلات پاک‌اندیشان به بیش از ۳۰ کشور جهان',
      intro:
        'کیفیت ساخت مهندسی، مصرف انرژی بهینه و نشان CE اروپا موجب شده است خطوط تمام‌اتوماتیک نان لواش، تافتون، بربری، سنگک و پهن‌کن‌های شاطریار پاک‌اندیشان در نانوایی‌های معتبر پنج قاره جهان مشغول به کار باشند.',
      requestQuoteBtn: 'درخواست پیش‌فاکتور صادراتی',
      turnkeyOption: 'مشاوره کامل راه‌اندازی خط نانوایی',
      regionsTitle: 'مقاصد فعال صادراتی در چهار حوزه جغرافیایی',
      regionsSubtitle: 'فهرست کشورهای مقصد صادرات خطوط نانوایی و تجهیزات پخت شرکت ماشین‌سازی پاک‌اندیشان:',
      pillarsTitle: 'استانداردهای صادرات و لجستیک بین‌المللی',
      pillars: [
        {
          num: '۰۱',
          title: 'انطباق با استاندارد CE اروپا و ISO 9001',
          desc: 'طراحی تابلو برق، ایمنی مشعل و سطوح استیل خوراکی منطبق بر مقررات واردات اروپا، آمریکای شمالی و استرالیا.',
        },
        {
          num: '۰۲',
          title: 'بسته‌بندی صادراتی و سازه پرتابل کانتینری',
          desc: 'مهندسی ابعاد و وزن دستگاه‌ها برای بارگیری ایمن در کانتینر دریایی و زمینی با حداقل هزینه نصب در کشور مقصد.',
        },
        {
          num: '۰۳',
          title: 'مشاوره، راه‌اندازی و تأمین قطعات بین‌المللی',
          desc: 'ارسال پک کامل قطعات مصرفی همراه دستگاه، پشتیبانی آنلاین مهندسی و امکان اعزام کارشناس برای نصب خطوط کارخانه‌ای.',
        },
      ],
    },
    blogPage: {
      title: 'مجله تخصصی و بلاگ فنی پاک‌اندیشان',
      subtitle:
        'مقالات کاربردی درباره عیب‌یابی پخت نان، کاهش ضایعات، راهنمای راه‌اندازی نانوایی مدرن و شناخت ماشین‌آلات استاندارد.',
      minRead: (m) => `${m} دقیقه`,
      readArticle: 'مطالعه کامل مقاله',
    },
    blogPost: {
      notFoundTitle: 'مقاله مورد نظر یافت نشد',
      backToBlog: 'بازگشت به بلاگ پاک‌اندیشان',
      readTimeLabel: (m) => `زمان مطالعه: ${m} دقیقه`,
      moreArticlesTitle: 'سایر مقالات فنی پاک‌اندیشان',
    },
    contactPage: {
      title: 'کارخانه مرکزی، دفاتر فروش و ارتباط با پاک‌اندیشان',
      subtitle:
        'پاسخگویی مستقیم از کارخانه ۱۳٬۰۰۰ متری ارومیه، دفاتر رسمی فروش در تهران و تبریز، و شبکه نمایندگی‌های فعال در سراسر ایران.',
      callDirectBtn: (phone) => `تماس مستقیم: ${phone}`,
      turnkeyOption: 'مشاوره کامل راه‌اندازی خط نانوایی',
      hoursLabel: 'ساعات کاری:',
      hoursValue: 'شنبه تا چهارشنبه ۰۹:۰۰ تا ۱۷:۰۰',
      postalLabel: 'کد پستی:',
      afterSalesLabel: 'خدمات پس از فروش:',
      landlineLabel: 'تلفن ثابت:',
      salesRepsTitle: 'کارشناسان واحد فروش',
      afterSalesRepsTitle: 'کارشناسان خدمات پس از فروش',
    },
    faqPage: {
      title: 'سوالات متداول (FAQ)',
      subtitle: 'پاسخ به پرسش‌های رایج درباره ماشین‌آلات، استانداردها، بازدید کارخانه و نصب دستگاه‌های پاک‌اندیشان.',
      items: [
        {
          q: 'شرکت پاک‌اندیشان چه نوع ماشین‌آلاتی تولید می‌کند؟',
          a: 'خطوط تمام‌اتوماتیک و نیمه‌اتوماتیک پخت نان لواش، تافتون، بربری و سنگک، تنور دوار ۲۲۰، فرهای تونلی خطی و گردان، پهن‌کن‌های سه‌کاره شاطریار و معمولی، ربات ضربه‌زن (شاطر اتوماتیک)، تزریق‌کن خمیر، کنجدپاش، میز گردان و سیستم برش و دسته‌بندی نان.',
        },
        {
          q: 'دستگاه‌های پاک‌اندیشان دارای چه استانداردهایی هستند؟',
          a: 'ماشین‌آلات پاک‌اندیشان دارای پروانه نشان ملی استاندارد ایران، گواهینامه استاندارد ایمنی اروپا (CE) و گواهینامه سیستم مدیریت کیفیت ISO 9001 هستند.',
        },
        {
          q: 'شرایط مراجعه حضوری و بازدید از کارخانه چگونه است؟',
          a: 'میزبان نانوایان عزیز بودن افتخار ماست. برای هماهنگی بازدید از کارخانه مرکزی در ارومیه، لطفاً پیش از مراجعه با واحد فروش به شماره ۰۹۹۶۰۷۸۶۶۱۷ تماس بگیرید.',
        },
        {
          q: 'شرایط نصب، راه‌اندازی و آموزش اپراتورها چیست؟',
          a: 'نصب و راه‌اندازی ماشین‌آلات پاک‌اندیشان در سراسر کشور توسط کارشناسان فنی آموزش‌دیده شرکت انجام می‌شود و آموزش کامل کار با دستگاه به اپراتورها ارائه می‌گردد.',
        },
        {
          q: 'تأمین قطعات یدکی پس از خرید چگونه انجام می‌شود؟',
          a: 'انبار قطعات مرکز خدمات مشتریان پیش از تولید هر مدل جدید، نسبت به تأمین و ذخیره‌سازی قطعات یدکی آن اقدام می‌کند تا در کمترین زمان به سراسر کشور ارسال شود.',
        },
      ],
      ctaTitle: 'سوال دیگری دارید یا نیاز به مشاوره فنی خط پخت دارید؟',
      ctaBtn: 'گفتگو با کارشناسان فروش',
    },
    unitsPage: {
      title: 'واحدهای تخصصی کارخانه پاک‌اندیشان',
      subtitle:
        'ساختار مهندسی و تولیدی پاک‌اندیشان بر پایه چهار واحد تخصصی هماهنگ برای تضمین نوآوری، کیفیت و پشتیبانی بلندمدت بنا شده است.',
      units: [
        {
          code: '۰۱',
          name: 'واحد تحقیق و توسعه (R&D)',
          desc: 'قلب تپنده نوآوری در پاک‌اندیشان؛ بررسی فناوری‌های روز، بهینه‌سازی خطوط پخت و طراحی مکانیسم‌های جدید مانند پهن‌کن‌های چهارغلطکی و ربات شاطر.',
        },
        {
          code: '۰۲',
          name: 'واحد فنی و مهندسی',
          desc: 'طراحی، برنامه‌ریزی و پیاده‌سازی سیستم‌های مکانیکی، حرارتی و تابلوهای کنترل الکترونیکی با تمرکز بر بهره‌وری انرژی و دوام صنعتی.',
        },
        {
          code: '۰۳',
          name: 'واحد کنترل کیفی (QC)',
          desc: 'نظارت دقیق بر متریال استیل خوراکی، فرآیند برش، جوشکاری و آزمون‌های سخت‌گیرانه پیش از ارسال مطابق استاندارد ملی، ISO 9001 و CE.',
        },
        {
          code: '۰۴',
          name: 'واحد خدمات پس از فروش',
          desc: 'ارائه پشتیبانی فنی، اعزام نصابان آموزش‌دیده در مرکز آموزش کارخانه، تأمین سریع قطعات یدکی از انبار اختصاصی و سرویس‌های دوره‌ای.',
        },
      ],
    },
    founderPage: {
      title: 'مهندس حمید پاشایی',
      role: 'بنیانگذار و مدیرعامل شرکت ماشین‌سازی پاک‌اندیشان',
      bio1: 'مهندس حمید پاشایی (متولد ۲۰ فروردین ۱۳۵۲) کارآفرین، مخترع و بنیانگذار شرکت ماشین‌سازی پاک‌اندیشان شهر آذر است که از سال ۱۳۸۲ مسیر مکانیزاسیون استاندارد نانوایی‌های سنتی ایران را پایه‌گذاری کرد.',
      bio2: 'ایشان با الهام از تجربیات پدر صنعتگر خود و تمرکز بر حذف سختی کار شاطری سنتی و ارتقای بهداشت پخت نان، نخستین دستگاه پهن‌کن خمیر چهارغلطکی کشور را طراحی و ثبت اختراع نمودند.',
      achievementsTitle: 'دستاوردهای شاخص',
      achievements: [
        'اختراع دستگاه پهن‌کن اتوماتیک خمیر نان با دریافت نخستین پروانه استاندارد ملی در این حوزه (۱۳۹۰)',
        'تأسیس کارخانه مدرن ۱۳٬۰۰۰ متری و ایجاد اشتغال مستقیم برای بیش از ۱۵۰ متخصص و مهندس',
        'انتخاب به‌عنوان کارآفرین نمونه استان آذربایجان غربی در سال‌های ۱۳۹۵ و ۱۳۹۶',
        'توسعه صادرات ماشین‌آلات ایرانی پخت نان سنتی به بیش از ۳۰ کشور جهان',
      ],
      visionTitle: 'چشم‌انداز و تعهد صنعتی',
      vision:
        'تولید ملی، مهندسی بومی و احترام به سلامت مصرف‌کنندگان نان، پایه‌های اصلی توسعه پایدار در مجموعه پاک‌اندیشان است.',
    },
    eventsPage: {
      title: 'اخبار، نمایشگاه‌ها و رویدادهای پاک‌اندیشان',
      subtitle:
        'گزیده حضورهای نمایشگاهی، افتخارات صنعتی و رویدادهای آموزشی شرکت ماشین‌سازی پاک‌اندیشان (بازبینی تاریخی مستند از وب‌سایت رسمی).',
      items: [
        {
          year: '۱۴۰۳',
          title: 'نمایشگاه تخصصی آرد، نان و شیرینی رشت ۱۴۰۳',
          summary: 'معرفی جدیدترین نسل خطوط تمام‌اتوماتیک لواش، تافتون و پهن‌کن‌های شاطریار به فعالان صنعت نان شمال کشور.',
        },
        {
          year: '۱۴۰۳',
          title: 'بیست و یکمین نمایشگاه تخصصی صنایع غذایی، نان و شیرینی اصفهان ۱۴۰۳',
          summary: 'ارائه خطوط مکانیزه پخت نان سنتی با مصرف انرژی بهینه و مشاوره تخصصی راه‌اندازی نانوایی.',
        },
        {
          year: '۱۴۰۳',
          title: 'همایش آموزش، آشنایی و تقدیر از نمایندگان پاک‌اندیشان (اردیبهشت ۱۴۰۳)',
          summary: 'برگزاری کارگاه‌های تخصصی استانداردهای نصب و هماهنگی شبکه نمایندگان فروش و خدمات سراسر کشور.',
        },
        {
          year: '۱۴۰۱',
          title: 'نمایشگاه‌های تخصصی نان و صنایع غذایی اصفهان و آیفود شیراز ۱۴۰۱',
          summary: 'نمایش زنده عملکرد ربات ضربه‌زن شاطر و تنورهای دوار و تونلی پاک‌اندیشان.',
        },
        {
          year: '۱۳۹۶–۱۳۹۸',
          title: 'ساخت اولین خمیرگیر اسپیرال شمال‌غرب و تجلیل از صادرکنندگان نمونه',
          summary: 'توسعه سبد تجهیزات آماده‌سازی خمیر، رکورد افزایش ظرفیت تولید ۱۳۹۸ و گرامیداشت صادرکنندگان نمونه آذربایجان غربی.',
        },
        {
          year: '۱۳۹۰–۱۳۹۵',
          title: 'واحد نمونه صنعتی کشور، HSEE و نخستین نشان استاندارد ملی پهن‌کن',
          summary: 'دریافت لوح واحد نمونه صنعتی و کیفی، برگزیده عملکرد مثبت HSEE و تندیس پاسخگویی به مشتری.',
        },
      ],
    },
    representativesPage: {
      title: 'نمایندگان مجاز پاک‌اندیشان در سراسر ایران',
      subtitle:
        'شبکه پشتیبانی و معرفی نمایندگان مجاز شرکت ماشین‌سازی پاک‌اندیشان در ۳۱ استان کشور برای مشاوره حضوری، فروش و خدمات.',
      selectProvinceLabel: 'انتخاب استان',
      allProvincesOption: 'همه استان‌های کشور',
      noticeText:
        'جهت دریافت مشخصات تماس مستقیم و معرفی نزدیک‌ترین نماینده رسمی فروش یا خدمات در شهر و استان خود، با دفتر مرکزی فروش پاک‌اندیشان تماس بگیرید.',
      callSalesBtn: (phone) => `استعلام نماینده استان: ${phone}`,
    },
    usedMachineryPage: {
      title: 'دستگاه‌های نانوایی دست دوم و بازسازی‌شده',
      subtitle:
        'عرضه محدود دستگاه‌های کارکرده پاک‌اندیشان پس از بازرسی فنی کامل، تعمیر تخصصی در کارخانه و ارائه ضمانت محدود جهت راه‌اندازی اقتصادی نانوایی.',
      benefitsTitle: 'مزایای خرید دستگاه کارکرده تاییدشده از کارخانه',
      benefits: [
        'بازرسی کامل سیستم حرارتی، مشعل، تابلو برق و قطعات مکانیکی توسط کارشناسان کارخانه',
        'بازسازی و تعویض قطعات فرسوده با قطعات اورجینال موجود در انبار خدمات',
        'صرفه‌جویی اقتصادی برای نانوایی‌های نوپا همراه با مشاوره نصب و راه‌اندازی',
      ],
      ctaBtn: 'استعلام موجودی و قیمت دستگاه کارکرده',
      landlineNote: (phone) => `تلفن مستقیم کارخانه جهت استعلام موجودی: ${phone}`,
    },
    careersPage: {
      title: 'استخدام نیروی کار و دعوت به همکاری',
      subtitle:
        'شرکت ماشین‌سازی پاک‌اندیشان از نیروهای متخصص، متعهد و علاقه‌مند به صنعت ماشین‌سازی در شهر ارومیه دعوت به همکاری می‌نماید.',
      fullNameLabel: 'نام و نام خانوادگی',
      phoneLabel: 'شماره تماس',
      roleLabel: 'حوزه شغلی مورد تقاضا',
      roles: [
        'کنترل کیفی (QC)',
        'تراشکار و CNC',
        'مونتاژکار صنعتی',
        'جوشکار آرگون و CO2',
        'فنی و مهندسی مکانیک/برق',
        'فروش و بازاریابی',
        'خدمات پس از فروش و نصب',
        'انبارداری و اداری',
      ],
      cvNote: 'امکان ارسال آنلاین رزومه پس از اتصال سرویس ذخیره‌سازی بک‌اند فعال خواهد شد.',
      submitBtn: 'ثبت درخواست همکاری',
      unavailableNotice:
        'سرویس ثبت آنلاین فرم استخدام در حال راه‌اندازی بک‌اند است. لطفاً رزومه خود را به ایمیل info@pakandishan.com ارسال یا با واحد اداری کارخانه تماس بگیرید.',
      successNotice: 'درخواست شما آماده ثبت شد.',
    },
  },

  en: {
    seo: {
      home: {
        title: 'Pakandishan Machinery Co. | Automated Flatbread & Bakery Equipment',
        description:
          'Founded in 2003, Pakandishan Machinery manufactures automated Lavash, Taftoon, Barbari, and Sangak bread lines and patented Shateryar dough sheeters, exported to 30+ countries.',
      },
      products: {
        title: 'Complete Bakery Machinery Catalog (20 Models) | Pakandishan',
        description:
          'Browse all 20 Pakandishan bakery machines: Lavash, Taftoon, Barbari, and Sangak production lines, Shateryar 3-in-1 sheeters, and robotic shater systems.',
      },
      about: {
        title: 'About Pakandishan Machinery Co. | 13,000 m² Urmia Plant Since 2003',
        description:
          'Learn about Pakandishan’s engineering heritage since 2003, dedicated R&D unit, Iran National Standard, ISO 9001, and European CE certifications.',
      },
      export: {
        title: 'Global Bakery Machinery Exports to 30+ Countries | Pakandishan',
        description:
          'CE-certified, container-ready automated flatbread lines exported across the Middle East, Europe, CIS, North America, and Asia-Pacific.',
      },
      services: {
        title: 'After-Sales Support, Warranty & Training Center | Pakandishan',
        description:
          'Nationwide commissioning, operator training center, genuine spare parts warehouse, and 24/7 engineering support.',
      },
      blog: {
        title: 'Bakery Engineering & Troubleshooting Blog | Pakandishan',
        description:
          'Technical guides on bread baking troubleshooting, dough improvers, thermal calibration, and launching a modern commercial bakery.',
      },
      contact: {
        title: 'Contact Pakandishan | Urmia Factory, Tehran & Tabriz Offices',
        description:
          'Reach Pakandishan’s 13,000 m² Urmia headquarters, Tehran and Tabriz sales offices, after-sales desk, or request a free line quote.',
      },
      faq: {
        title: 'Frequently Asked Questions | Pakandishan Machinery',
        description:
          'Answers to common questions on Pakandishan bread machines, ISO/CE standards, factory visits, and installation.',
      },
      units: {
        title: 'Engineering & Manufacturing Departments | Pakandishan',
        description:
          'Explore Pakandishan’s R&D, Technical Engineering, Quality Control (QC), and After-Sales departments.',
      },
      founder: {
        title: 'Eng. Hamid Pashaei | Founder & CEO of Pakandishan',
        description:
          'Biography and industrial achievements of Eng. Hamid Pashaei, inventor of the 4-roller automatic dough sheeter and CEO of Pakandishan.',
      },
      events: {
        title: 'News, Exhibitions & Industrial Honors | Pakandishan',
        description:
          'Pakandishan’s participation in national and international bakery exhibitions, workshops, and industrial awards.',
      },
      representatives: {
        title: 'Authorized Provincial Representatives | Pakandishan',
        description:
          'Locate authorized Pakandishan sales and service representatives across 31 Iranian provinces.',
      },
      usedMachinery: {
        title: 'Refurbished & Used Bakery Machinery | Pakandishan',
        description:
          'Factory-inspected, refurbished second-hand flatbread machines with limited warranty for budget-conscious bakeries.',
      },
      careers: {
        title: 'Careers & Technical Recruitment | Pakandishan Urmia',
        description:
          'Join Pakandishan’s engineering, CNC machining, welding, quality control, sales, and after-sales teams in Urmia.',
      },
      notFound: {
        title: '404 — Page Not Found | Pakandishan',
        description: 'The requested page could not be found.',
      },
    },
    navExtra: {
      export: 'Exports',
      services: 'After-Sales',
      blog: 'Blog',
      faq: 'FAQ',
      representatives: 'Agents',
      events: 'Events',
      units: 'Departments',
      founder: 'Founder',
      usedMachinery: 'Used Machines',
      careers: 'Careers',
    },
    productsPage: {
      title: 'Complete Pakandishan Bakery Machinery Catalog',
      subtitle: (c) =>
        `Explore all ${c} Lavash, Taftoon, Barbari, and Sangak lines, patented Shateryar sheeters, and robotic bakery systems manufactured in Urmia.`,
      searchPlaceholder: 'Search machines (Lavash, Shateryar...)',
      searchAria: 'Search products',
      clearSearchAria: 'Clear search',
      allTabLabel: (c) => `All Machines (${c})`,
      emptyTitle: 'No matching machines found',
      emptyDesc: 'Try a different keyword or reset the category filter.',
      resetFilterBtn: 'Show All Machines',
      viewSpecsCta: 'View Technical Specs',
      modelSuffix: 'models',
    },
    productShowcase: {
      viewAllBtn: (c) => `View All ${c} Machines`,
    },
    productDetail: {
      notFoundTitle: 'Machine Not Found',
      notFoundDesc:
        'The requested machine slug was not found. Browse our complete 20-machine catalog below.',
      backToCatalog: 'Back to Catalog',
      allMachines: 'All Machines',
      inquireCta: 'Request Quote & Engineering Specs',
      callLabel: (phone) => `Call: ${phone}`,
      highlightsTitle: 'Engineering Highlights',
      specsTitle: 'Technical Specifications',
      relatedTitle: 'Related Machinery',
    },
    aboutPage: {
      title: 'About Pakandishan Machinery Co. (Since 2003)',
      p1: (area) =>
        `Founded in 2003 by Eng. Hamid Pashaei, Pakandishan Machinery Co. set out to transform traditional flatbread baking through sanitary, indirect-heat automation. Today, we operate from a ${area} m² manufacturing plant (6,000 m² built-up area) with over 150 engineers and specialists.`,
      p2: 'Backed by a dedicated R&D division — the first in Iran to patent and certify an automatic dough sheeter under the National Standard mark (2011) — Pakandishan has delivered Lavash, Taftoon, Barbari, Sangak, and Robotic Shater systems to bakeries across Iran and 30+ countries worldwide.',
      exploreMachinery: 'Explore Machinery',
      exportMarkets: '30+ Export Markets',
      certsTitle: 'International Certifications, Patents & National Honors',
      certsSubtitle:
        'Verified quality management, hygienic safety, and engineering innovation audited by domestic and European standards bodies.',
      founderLink: 'Founder & CEO Profile',
      unitsLink: 'Manufacturing Departments',
    },
    servicesPage: {
      title: 'After-Sales Services, Golden Warranty & Training Center',
      intro:
        'At Pakandishan, delivery is the start of our partnership. Before every machine model enters production, its genuine spare parts are stocked in our dedicated warehouse, and technicians trained at our Urmia Training Center commission the line on site.',
      supportDeskBtn: (phone) => `Support Desk: ${phone}`,
      requestServiceBtn: 'Request Service or Spare Part',
      commitmentsTitle: 'Four Commitments of Pakandishan Lifecycle Support',
      commitmentsSubtitle:
        'Engineered to keep urban bakeries and industrial plants running shift after shift with minimal downtime.',
    },
    exportPage: {
      title: 'Pakandishan Machinery Exported to 30+ Countries Worldwide',
      intro:
        'Backed by European CE conformity, ISO 9001 quality assurance, and container-ready modular builds, Pakandishan’s Lavash, Taftoon, Barbari, Sangak, and Shateryar machines operate daily across five continents.',
      requestQuoteBtn: 'Request Export Proforma & Quote',
      turnkeyOption: 'Turnkey Bakery Line Consultation',
      regionsTitle: 'Active Export Destinations Across Four Regions',
      regionsSubtitle: 'Primary international markets operating Pakandishan flatbread lines and dough sheeters:',
      pillarsTitle: 'Export Engineering & Global Logistics Standards',
      pillars: [
        {
          num: '01',
          title: 'European CE & ISO 9001 Compliance',
          desc: 'Electrical panels, burner safety interlocks, and food-grade stainless steel engineered for EU, North American, and Australian import compliance.',
        },
        {
          num: '02',
          title: 'Container-Ready Portable Packaging',
          desc: 'Modular frame dimensions engineered for sea and overland container freight with rapid site assembly at destination.',
        },
        {
          num: '03',
          title: 'Global Commissioning & Spare Parts',
          desc: 'Every export shipment includes essential spare parts, remote engineering diagnostics, and optional on-site commissioning.',
        },
      ],
    },
    blogPage: {
      title: 'Pakandishan Bakery Engineering Blog',
      subtitle:
        'Technical articles covering bread baking troubleshooting, reducing dough waste, launching a modern bakery, and equipment selection.',
      minRead: (m) => `${m} min read`,
      readArticle: 'Read Article',
    },
    blogPost: {
      notFoundTitle: 'Article Not Found',
      backToBlog: 'Back to Blog',
      readTimeLabel: (m) => `${m} min read`,
      moreArticlesTitle: 'More Technical Articles',
    },
    contactPage: {
      title: 'Factory Headquarters, Regional Sales Offices & Contact',
      subtitle:
        'Direct engineering sales from our 13,000 m² Urmia manufacturing plant, Tehran & Tabriz offices, and authorized nationwide agents.',
      callDirectBtn: (phone) => `Call ${phone}`,
      turnkeyOption: 'Turnkey Bakery Line Consultation',
      hoursLabel: 'Working Hours:',
      hoursValue: 'Saturday – Wednesday, 09:00 – 17:00',
      postalLabel: 'Postal Code:',
      afterSalesLabel: 'After-Sales Desk:',
      landlineLabel: 'Factory Landline:',
      salesRepsTitle: 'Sales Desk Specialists',
      afterSalesRepsTitle: 'After-Sales Specialists',
    },
    faqPage: {
      title: 'Frequently Asked Questions (FAQ)',
      subtitle: 'Common questions about Pakandishan bakery machinery, standards, factory visits, and commissioning.',
      items: [
        {
          q: 'What machinery does Pakandishan manufacture?',
          a: 'Automated Lavash, Taftoon, Barbari, and Sangak production lines, 220 rotary ovens, linear and rotary tunnel ovens, Shateryar 3-in-1 and standard dough sheeters, robotic shater strikers, dough injectors, sesame sprinklers, turntables, and bread stackers.',
        },
        {
          q: 'Which quality and safety certifications do the machines hold?',
          a: 'Pakandishan holds the Iran National Standard license, European CE conformity, and ISO 9001 quality management certification.',
        },
        {
          q: 'Can customers visit the Urmia manufacturing plant in person?',
          a: 'Yes. We welcome bakers and investors to inspect our production lines. Please contact our sales desk at +98 996 078 6617 beforehand to schedule a guided visit.',
        },
        {
          q: 'How are installation and operator training handled?',
          a: 'Trained technicians from the Pakandishan Training Center commission every line on site and provide complete operator training.',
        },
        {
          q: 'How is spare parts availability guaranteed?',
          a: 'Our dedicated spare parts warehouse stocks genuine components for every machine model before it enters series production.',
        },
      ],
      ctaTitle: 'Have a technical question about your bakery layout?',
      ctaBtn: 'Contact Engineering Sales',
    },
    unitsPage: {
      title: 'Specialized Factory Departments',
      subtitle:
        'Four integrated engineering and quality units power Pakandishan’s 13,000 m² manufacturing plant.',
      units: [
        {
          code: '01',
          name: 'Research & Development (R&D)',
          desc: 'Drives core innovation including patented 4-roller automatic dough sheeters, robotic shaters, and fuel-efficient indirect heat chambers.',
        },
        {
          code: '02',
          name: 'Technical & Mechanical Engineering',
          desc: 'Designs mechanical assemblies, thermal insulation profiles, and industrial electrical control panels.',
        },
        {
          code: '03',
          name: 'Quality Control (QC)',
          desc: 'Audits food-grade stainless steel metallurgy, laser cutting, welding precision, and pre-delivery testing under ISO 9001 and CE.',
        },
        {
          code: '04',
          name: 'After-Sales & Training Center',
          desc: 'Manages on-site commissioning, operator certification, genuine spare parts dispatch, and preventive maintenance.',
        },
      ],
    },
    founderPage: {
      title: 'Eng. Hamid Pashaei',
      role: 'Founder & CEO, Pakandishan Machinery Co.',
      bio1: 'Born in 1973 (20 Farvardin 1352), Eng. Hamid Pashaei founded Pakandishan Machinery in 2003 to modernize traditional flatbread baking with hygienic, automated engineering.',
      bio2: 'Inspired by his craftsman father, he invented and patented Iran’s first 4-roller automatic dough sheeter, eliminating heavy manual labor while raising bakery hygiene.',
      achievementsTitle: 'Key Milestones',
      achievements: [
        'Inventor of the 4-roller automatic dough sheeter and first recipient of the Iran National Standard mark in this category (2011)',
        'Built a 13,000 m² modern factory employing 150+ specialists and engineers',
        'Named Exemplary Provincial Entrepreneur in West Azerbaijan (2016 & 2017)',
        'Expanded Iranian flatbread machinery exports to 30+ countries worldwide',
      ],
      visionTitle: 'Industrial Vision',
      vision:
        'Domestic engineering excellence, food safety, and empowering bakeries with reliable automation remain the pillars of Pakandishan.',
    },
    eventsPage: {
      title: 'News, Exhibitions & Industrial Milestones',
      subtitle: 'Verified highlights from Pakandishan’s national and international exhibitions, workshops, and awards.',
      items: [
        {
          year: '2024',
          title: 'Rasht Specialized Flour, Bread & Pastry Exhibition (1403)',
          summary: 'Showcased next-generation automated Lavash, Taftoon, and Shateryar lines for northern Iran bakeries.',
        },
        {
          year: '2024',
          title: '21st Isfahan Food, Bread & Machinery Exhibition (1403)',
          summary: 'Presented energy-efficient indirect-heat flatbread lines and turnkey consultation.',
        },
        {
          year: '2024',
          title: 'Pakandishan Authorized Agents Training & Recognition Summit',
          summary: 'Standardized commissioning protocols and after-sales service coordination across provinces.',
        },
        {
          year: '2022–2023',
          title: 'Isfahan & Shiraz iFood Exhibitions (1401)',
          summary: 'Live demonstrations of the automatic robotic shater and rotary tunnel ovens.',
        },
        {
          year: '2017–2019',
          title: 'First Spiral Dough Mixer in NW Iran & Exemplary Exporter Honor',
          summary: 'Expanded dough preparation machinery and achieved provincial export recognition.',
        },
        {
          year: '2011–2016',
          title: 'National Exemplary Industrial Unit, HSEE & Quality Awards',
          summary: 'Honored for HSEE performance, customer responsiveness, and first National Standard sheeter license.',
        },
      ],
    },
    representativesPage: {
      title: 'Authorized Provincial Representatives',
      subtitle: 'Nationwide coverage across all 31 Iranian provinces for local consultation, sales coordination, and after-sales support.',
      selectProvinceLabel: 'Select Province',
      allProvincesOption: 'All Provinces',
      noticeText:
        'To be connected directly with the nearest authorized Pakandishan representative in your city or province, please contact our central sales desk.',
      callSalesBtn: (phone) => `Locate Provincial Agent: ${phone}`,
    },
    usedMachineryPage: {
      title: 'Factory-Refurbished Used Bakery Machinery',
      subtitle:
        'Budget-friendly second-hand flatbread machines inspected, overhauled, and backed by a limited factory warranty.',
      benefitsTitle: 'Why Choose Factory-Inspected Used Equipment',
      benefits: [
        'Complete mechanical, burner, and electrical panel inspection by Pakandishan technicians',
        'Worn components replaced with genuine OEM spare parts from our factory warehouse',
        'Lower initial investment for startup bakeries with commissioning guidance',
      ],
      ctaBtn: 'Inquire About Used Inventory',
      landlineNote: (phone) => `Direct factory landline for used stock: ${phone}`,
    },
    careersPage: {
      title: 'Careers & Technical Recruitment',
      subtitle: 'Join Pakandishan’s engineering, manufacturing, quality control, and support teams in Urmia.',
      fullNameLabel: 'Full Name',
      phoneLabel: 'Phone Number',
      roleLabel: 'Target Department / Role',
      roles: [
        'Quality Control (QC)',
        'CNC & Lathe Machining',
        'Industrial Assembly',
        'Argon & CO2 Welding',
        'Mechanical / Electrical Engineering',
        'Sales & Marketing',
        'After-Sales & Commissioning',
        'Warehouse & Administration',
      ],
      cvNote: 'Online CV file upload will be enabled once backend object storage is connected.',
      submitBtn: 'Submit Application',
      unavailableNotice:
        'Online recruitment submission is awaiting backend storage integration. Please send your CV to info@pakandishan.com or contact our Urmia HR desk.',
      successNotice: 'Application ready.',
    },
  },

  ar: {
    seo: {
      home: {
        title: 'شركة باك أنديشان لصناعة الآلات | خطوط إنتاج الخبز الأوتوماتيكية',
        description:
          'منذ عام ٢٠٠٣، أكبر مصنّع لخطوط الخبز الأوتوماتيكية (لافاش، تافتون، بربري، سنغك) وفرادات العجين شاطريار مع التصدير إلى أكثر من ٣٠ دولة.',
      },
      products: {
        title: 'كتالوج آلات المخابز الكامل (٢٠ موديلاً) | باك أنديشان',
        description:
          'تصفح كتالوج آلات المخابز من باك أنديشان: خطوط اللافاش والتافتون والبربري والسنغك، فرادات شاطريار وروبوت الشاطر.',
      },
      about: {
        title: 'عن شركة باك أنديشان لصناعة الآلات | مصنع أرومية ١٣٬٠٠٠ م²',
        description:
          'تعرف على تاريخ باك أنديشان منذ ٢٠٠٣ وقسم البحث والتطوير وشهادات ISO 9001 و CE الأوروبية.',
      },
      export: {
        title: 'تصدير معدات المخابز إلى أكثر من ٣٠ دولة | باك أنديشان',
        description:
          'خطوط خبز معتمدة بشهادة CE الأوروبية ومجهزة للشحن بالحاويات إلى الشرق الأوسط وأوروبا وآسيا الوسطى وأمريكا الشمالية.',
      },
      services: {
        title: 'خدمات ما بعد البيع والضمان ومركز التدريب | باك أنديشان',
        description:
          'التركيب والتشغيل، مركز تدريب المشغلين، مستودع قطع الغيار الأصلية والدعم الفني على مدار الساعة.',
      },
      blog: {
        title: 'المدونة الهندسية والفنية لصناعة الخبز | باك أنديشان',
        description:
          'مقالات تقنية حول حل مشكلات الخَبز، محسنات العجين، ضبط الحرارة وتأسيس المخابز الحديثة.',
      },
      contact: {
        title: 'اتصل بنا ومكاتب المبيعات | باك أنديشان أرومية وطهران وتبريز',
        description:
          'تواصل مع مصنع باك أنديشان المركزي في أرومية ومكاتب طهران وتبريز وقسم خدمات ما بعد البيع.',
      },
      faq: {
        title: 'الأسئلة الشائعة | شركة باك أنديشان',
        description: 'إجابات عن الأسئلة الشائعة حول الآلات والشهادات وزيارة المصنع والتركيب.',
      },
      units: {
        title: 'الأقسام الهندسية والإنتاجية | باك أنديشان',
        description: 'تعرف على أقسام البحث والتطوير، الهندسة الفنية، ضبط الجودة وخدمات ما بعد البيع.',
      },
      founder: {
        title: 'المهندس حميد باشائي | المؤسس والمدير التنفيذي لباك أنديشان',
        description: 'السيرة المهنية وإنجازات المهندس حميد باشائي، مخترع فرادة العجين الأوتوماتيكية.',
      },
      events: {
        title: 'الأخبار والمعارض والفعاليات | باك أنديشان',
        description: 'مشاركات باك أنديشان في المعارض الدولية لصناعة الخبز والجوائز الصناعية.',
      },
      representatives: {
        title: 'الوكلاء والممثلون المعتمدون | باك أنديشان',
        description: 'تواصل مع أقرب ممثل مبيعات وخدمات معتمد لشركة باك أنديشان.',
      },
      usedMachinery: {
        title: 'معدات المخابز المستعملة والمجددة | باك أنديشان',
        description: 'معدات مخابز مستعملة مفحوصة ومجددة في المصنع مع ضمان محدود.',
      },
      careers: {
        title: 'الوظائف والتوظيف الفني | باك أنديشان',
        description: 'انضم إلى فرق الهندسة والتصنيع وضبط الجودة والمبيعات في مصنع أرومية.',
      },
      notFound: {
        title: '٤٠٤ — الصفحة غير موجودة | باك أنديشان',
        description: 'الصفحة المطلوبة غير موجودة.',
      },
    },
    navExtra: {
      export: 'التصدير',
      services: 'خدمات ما بعد البيع',
      blog: 'المدونة',
      faq: 'الأسئلة الشائعة',
      representatives: 'الوكلاء',
      events: 'الفعاليات',
      units: 'الأقسام',
      founder: 'المؤسس',
      usedMachinery: 'آلات مستعملة',
      careers: 'التوظيف',
    },
    productsPage: {
      title: 'الكتالوج الكامل لآلات وخطوط الخَبز من باك أنديشان',
      subtitle: (c) =>
        `مجموعة تضم ${c} آلة وخط إنتاج متكامل لخبز اللافاش والتافتون والبربري والسنغك وفرادات شاطريار والأنظمة الروبوتية.`,
      searchPlaceholder: 'ابحث عن آلة (لافاش، شاطريار...)',
      searchAria: 'البحث في المنتجات',
      clearSearchAria: 'مسح البحث',
      allTabLabel: (c) => `جميع المنتجات (${c})`,
      emptyTitle: 'لم يتم العثور على آلات مطابقة',
      emptyDesc: 'يرجى تغيير كلمة البحث أو إعادة ضبط فلتر التصنيف.',
      resetFilterBtn: 'عرض جميع المنتجات',
      viewSpecsCta: 'عرض المواصفات الفنية',
      modelSuffix: 'موديل',
    },
    productShowcase: {
      viewAllBtn: (c) => `عرض جميع المنتجات (${c})`,
    },
    productDetail: {
      notFoundTitle: 'الآلة المطلوبة غير موجودة',
      notFoundDesc: 'الرابط غير متوفر في الكتالوج. يمكنك استعراض جميع الآلات العشرين في صفحة المنتجات.',
      backToCatalog: 'العودة إلى الكتالوج',
      allMachines: 'كتالوج المنتجات',
      inquireCta: 'طلب عرض سعر واستشارة فنية',
      callLabel: (phone) => `اتصال: ${phone}`,
      highlightsTitle: 'المزايا الهندسية والفنية',
      specsTitle: 'المواصفات الفنية',
      relatedTitle: 'معدات أخرى ذات صلة',
    },
    aboutPage: {
      title: 'عن شركة باك أنديشان لصناعة الآلات (منذ ٢٠٠٣)',
      p1: (area) =>
        `تأسست شركة باك أنديشان عام ٢٠٠٣ على يد المهندس حميد باشائي لتحديث صناعة الخبز التقليدي عبر الأتمتة الصحية. يعمل المصنع اليوم على مساحة ${area} متر مربع (مساحة بناء ٦٬٠٠٠ م²) بأكثر من ١٥٠ مهندساً ومتخصصاً.`,
      p2: 'بدعم من قسم البحث والتطوير — أول من سجل براءة اختراع لفرادة العجين الأوتوماتيكية وحصل على علامة المواصفات الوطنية عام ٢٠١١ — قدمت الشركة خطوط اللافاش والتافتون والبربري والسنغك وروبوت الشاطر إلى أكثر من ٣٠ دولة.',
      exploreMachinery: 'استعراض الآلات',
      exportMarkets: 'التصدير إلى +٣٠ دولة',
      certsTitle: 'الشهادات الدولية وبراءات الاختراع والأوسمة الوطنية',
      certsSubtitle: 'جودة هندسية وسلامة غذائية موثقة من هيئات المواصفات الوطنية والأوروبية.',
      founderLink: 'ملف المؤسس والمدير التنفيذي',
      unitsLink: 'الأقسام الهندسية بالمصنع',
    },
    servicesPage: {
      title: 'خدمات ما بعد البيع والضمان الذهبي ومركز التدريب',
      intro:
        'في باك أنديشان، تسليم الآلة هو بداية شراكتنا مع مخبزك. يتم تخزين قطع الغيار الأصلية قبل طرح أي موديل جديد، ويتولى فريقنا المدرب في مركز تدريب أرومية التركيب وتدريب المشغلين.',
      supportDeskBtn: (phone) => `مكتب الدعم الفني: ${phone}`,
      requestServiceBtn: 'طلب صيانة أو قطعة غيار',
      commitmentsTitle: 'أربعة التزامات أساسية لدعم ما بعد البيع',
      commitmentsSubtitle: 'مصممة لضمان استمرارية الإنتاج دون توقف في المخابز الحضرية والمصانع.',
    },
    exportPage: {
      title: 'تصدير معدات باك أنديشان إلى أكثر من ٣٠ دولة',
      intro:
        'بفضل المطابقة الأوروبية CE وشهادة ISO 9001 والتصميم القابل للشحن بالحاويات، تعمل خطوط اللافاش والتافتون والبربري والسنغك وشاطريار في خمس قارات.',
      requestQuoteBtn: 'طلب فاتورة مبدئية للتصدير',
      turnkeyOption: 'استشارة شاملة لتأسيس خط مخبز',
      regionsTitle: 'وجهات التصدير النشطة في أربع مناطق جغرافية',
      regionsSubtitle: 'الأسواق الدولية الرئيسية التي تعمل فيها خطوط باك أنديشان:',
      pillarsTitle: 'معايير التصدير واللوجستيات الدولية',
      pillars: [
        {
          num: '٠١',
          title: 'المطابقة الأوروبية CE و ISO 9001',
          desc: 'لوحات كهربائية وأنظمة أمان للمواقد وفولاذ غذائي مطابق للوائح الاستيراد في أوروبا وأمريكا الشمالية وأستراليا.',
        },
        {
          num: '٠٢',
          title: 'تغليف تصديري وهياكل مناسبة للحاويات',
          desc: 'أبعاد مدروسة للشحن البحري والبري بالحاويات مع سرعة التركيب في بلد المقصد.',
        },
        {
          num: '٠٣',
          title: 'التركيب وتوفير قطع الغيار دولياً',
          desc: 'تتضمن كل شحنة تصدير حزمة قطع غيار أساسية مع دعم هندسي عن بُعد وإمكانية إيفاد فنيين.',
        },
      ],
    },
    blogPage: {
      title: 'المدونة الهندسية والفنية لباك أنديشان',
      subtitle: 'مقالات متخصصة حول حل مشكلات الخَبز، تقليل فاقد العجين، تأسيس المخابز الحديثة واختيار المعدات.',
      minRead: (m) => `${m} دقائق`,
      readArticle: 'قراءة المقال كاملاً',
    },
    blogPost: {
      notFoundTitle: 'المقال غير موجود',
      backToBlog: 'العودة إلى المدونة',
      readTimeLabel: (m) => `وقت القراءة: ${m} دقائق`,
      moreArticlesTitle: 'مقالات فنية أخرى',
    },
    contactPage: {
      title: 'المصنع المركزي ومكاتب المبيعات والتواصل',
      subtitle: 'مبيعات مباشرة من مصنع أرومية بمساحة ١٣٬٠٠٠ م² ومكاتب طهران وتبريز وشبكة الوكلاء المعتمدين.',
      callDirectBtn: (phone) => `اتصال مباشر: ${phone}`,
      turnkeyOption: 'استشارة شاملة لتأسيس خط مخبز',
      hoursLabel: 'ساعات العمل:',
      hoursValue: 'السبت إلى الأربعاء ٠٩:٠٠ – ١٧:٠٠',
      postalLabel: 'الرمز البريدي:',
      afterSalesLabel: 'خدمات ما بعد البيع:',
      landlineLabel: 'هاتف المصنع:',
      salesRepsTitle: 'فريق المبيعات',
      afterSalesRepsTitle: 'فريق خدمات ما بعد البيع',
    },
    faqPage: {
      title: 'الأسئلة الشائعة',
      subtitle: 'إجابات على الأسئلة الأكثر تكراراً حول آلات باك أنديشان والشهادات وزيارة المصنع.',
      items: [
        {
          q: 'ما هي المعدات التي تصنعها شركة باك أنديشان؟',
          a: 'خطوط إنتاج اللافاش والتافتون والبربري والسنغك الأوتوماتيكية، الأفران الدوارة والنفقية، فرادات العجين شاطريار، روبوت الشاطر، حاقنات العجين ورشاشات السمسم.',
        },
        {
          q: 'ما هي الشهادات المعتمدة للمعدات؟',
          a: 'تمتلك المعدات علامة المواصفات الوطنية الإيرانية، شهادة المطابقة الأوروبية CE، وشهادة إدارة الجودة ISO 9001.',
        },
        {
          q: 'هل يمكن زيارة مصنع أرومية شخصياً؟',
          a: 'نعم، نرحب بزيارتكم بعد التنسيق المسبق مع قسم المبيعات على الرقم 989960786617+.',
        },
        {
          q: 'كيف يتم التركيب وتدريب المشغلين؟',
          a: 'يتولى فنيو مركز تدريب باك أنديشان تركيب الخط وتشغيله وتدريب الطاقم في موقع المخبز.',
        },
        {
          q: 'كيف يتم توفير قطع الغيار؟',
          a: 'يوفر مستودع قطع الغيار المركزي جميع القطع الأصلية قبل إنتاج أي موديل جديد.',
        },
      ],
      ctaTitle: 'هل لديك استفسار فني حول تجهيز مخبزك؟',
      ctaBtn: 'تواصل مع مهندسي المبيعات',
    },
    unitsPage: {
      title: 'الأقسام التخصصية في مصنع باك أنديشان',
      subtitle: 'أربعة أقسام هندسية متكاملة تضمن الابتكار والجودة والدعم المستمر.',
      units: [
        {
          code: '٠١',
          name: 'قسم البحث والتطوير (R&D)',
          desc: 'تطوير الفرادات الأوتوماتيكية المسجلة ببراءة اختراع وروبوت الشاطر وتحسين كفاءة الاحتراق.',
        },
        {
          code: '٠٢',
          name: 'القسم الفني والهندسي',
          desc: 'تصميم الأنظمة الميكانيكية والعزل الحراري ولوحات التحكم الكهربائية الصناعية.',
        },
        {
          code: '٠٣',
          name: 'قسم ضبط الجودة (QC)',
          desc: 'فحص الفولاذ الغذائي واللحام والاختبارات الصارمة وفق ISO 9001 و CE.',
        },
        {
          code: '٠٤',
          name: 'قسم خدمات ما بعد البيع',
          desc: 'التركيب الميداني، مركز تدريب الفنيين، وتوريد قطع الغيار الأصلية.',
        },
      ],
    },
    founderPage: {
      title: 'المهندس حميد باشائي',
      role: 'المؤسس والمدير التنفيذي لشركة باك أنديشان',
      bio1: 'ولد المهندس حميد باشائي عام ١٩٧٣، وأسس شركة باك أنديشان عام ٢٠٠٣ لتحديث صناعة الخبز التقليدي.',
      bio2: 'استلهاماً من خبرة والده الصناعي، اخترع وسجل أول فرادة عجين أوتوماتيكية بأربع أسطوانات في البلاد.',
      achievementsTitle: 'الإنجازات الرئيسية',
      achievements: [
        'اختراع فرادة العجين الأوتوماتيكية والحصول على أول ترخيص مواصفات وطنية عام ٢٠١١',
        'تأسيس مصنع حديث بمساحة ١٣٬٠٠٠ م² وتوظيف أكثر من ١٥٠ مهندساً وفنياً',
        'اختياره رائد الأعمال النموذجي في محافظة أذربيجان الغربية (٢٠١٦ و٢٠١٧)',
        'توسيع الصادرات إلى أكثر من ٣٠ دولة حول العالم',
      ],
      visionTitle: 'الرؤية الصناعية',
      vision: 'الابتكار الهندسي المحلي وسلامة الغذاء وتمكين المخابز بأتمتة موثوقة.',
    },
    eventsPage: {
      title: 'الأخبار والمعارض والفعاليات',
      subtitle: 'أبرز مشاركات باك أنديشان في المعارض المتخصصة وورش العمل والجوائز الصناعية.',
      items: [
        { year: '٢٠٢٤', title: 'معرض رشت التخصصي للدقيق والخبز والحلويات', summary: 'عرض أحدث خطوط اللافاش والتافتون وفرادات شاطريار.' },
        { year: '٢٠٢٤', title: 'معرض أصفهان الحادي والعشرون للصناعات الغذائية', summary: 'تقديم خطوط الخبز الموفرة للطاقة والاستشارات الهندسية.' },
        { year: '٢٠٢٤', title: 'ملتقى تدريب وتكريم وكلاء باك أنديشان', summary: 'توحيد معايير التركيب وخدمة العملاء في المحافظات.' },
        { year: '٢٠١٧–٢٠٢٣', title: 'معارض شيراز وأصفهان وأول عجانة لولبية', summary: 'توسيع خطوط تحضير العجين وحصد جوائز التصدير النموذجي.' },
      ],
    },
    representativesPage: {
      title: 'الوكلاء والممثلون المعتمدون',
      subtitle: 'تغطية شاملة لـ ٣١ محافظة إيرانية للاستشارة الميدانية والمبيعات والخدمات.',
      selectProvinceLabel: 'اختر المحافظة',
      allProvincesOption: 'جميع المحافظات',
      noticeText: 'للحصول على بيانات الاتصال بأقرب وكيل معتمد في مدينتك، يرجى التواصل مع مكتب المبيعات المركزي.',
      callSalesBtn: (phone) => `الاستعلام عن وكيل المحافظة: ${phone}`,
    },
    usedMachineryPage: {
      title: 'معدات المخابز المستعملة والمجددة',
      subtitle: 'معدات مستعملة مفحوصة ومجددة في مصنع باك أنديشان مع ضمان محدود.',
      benefitsTitle: 'مزايا شراء المعدات المجددة من المصنع',
      benefits: [
        'فحص شامل للأنظمة الحرارية والمواقد ولوحات الكهرباء',
        'استبدال القطع المستهلكة بقطع غيار أصلية من مستودع المصنع',
        'تكلفة اقتصادية للمخابز الناشئة مع إرشادات التشغيل',
      ],
      ctaBtn: 'الاستعلام عن توفر وأسعار المعدات المستعملة',
      landlineNote: (phone) => `هاتف المصنع المباشر للاستعلام: ${phone}`,
    },
    careersPage: {
      title: 'الوظائف والانضمام إلى فريق باك أنديشان',
      subtitle: 'ندعو الكفاءات الهندسية والفنية للعمل في مصنعنا بمدينة أرومية.',
      fullNameLabel: 'الاسم الكامل',
      phoneLabel: 'رقم الهاتف',
      roleLabel: 'التخصص الوظيفي المطلوب',
      roles: ['ضبط الجودة (QC)', 'الخراطة و CNC', 'التجميع الصناعي', 'اللحام', 'الهندسة الميكانيكية والكهربائية', 'المبيعات', 'خدمات ما بعد البيع', 'المستودع والإدارة'],
      cvNote: 'سيتم تفعيل رفع السيرة الذاتية عند ربط خدمة التخزين الخلفية.',
      submitBtn: 'إرسال طلب التوظيف',
      unavailableNotice: 'نظام التوظيف الإلكتروني قيد الربط بالخادم. يرجى إرسال السيرة الذاتية إلى info@pakandishan.com.',
      successNotice: 'الطلب جاهز.',
    },
  },

  tr: {
    seo: {
      home: {
        title: 'Pakandishan Makine Sanayi | Otomatik Lavaş, Tandır ve Ekmek Hatları',
        description:
          '2003’ten beri ISO 9001 ve CE belgeli otomatik Lavaş, Tafton, Barbari, Sangak ekmek hatları ve patentli Şateryar hamur açma makineleri üreticisi.',
      },
      products: {
        title: 'Tüm Fırın Makineleri Kataloğu (20 Model) | Pakandishan',
        description:
          '20 model Pakandishan makinesini inceleyin: Lavaş, Tafton, Barbari, Sangak hatları, Şateryar 3’ü 1 arada açıcılar ve robotik şater sistemleri.',
      },
      about: {
        title: 'Hakkımızda | Pakandishan 13.000 m² Urmiye Fabrikası',
        description:
          '2003’ten bu yana Pakandishan’ın Ar-Ge geçmişi, İran Ulusal Standardı, ISO 9001 ve Avrupa CE belgeleri hakkında bilgi alın.',
      },
      export: {
        title: '30+ Ülkeye Fırın Makineleri İhracatı | Pakandishan',
        description:
          'CE belgeli, konteyner taşımacılığına uygun otomatik ekmek üretim hatları Orta Doğu, Avrupa, BDT ve Kuzey Amerika’ya ihraç edilmektedir.',
      },
      services: {
        title: 'Satış Sonrası Hizmetler, Garanti ve Eğitim Merkezi | Pakandishan',
        description:
          'Yerinde kurulum, operatör eğitimi, orijinal yedek parça deposu ve 7/24 teknik destek.',
      },
      blog: {
        title: 'Fırın Mühendisliği ve Teknik Blog | Pakandishan',
        description:
          'Ekmek pişirme sorunları, hamur geliştiriciler, ısı ayarı ve modern fırın kurulumu hakkında teknik makaleler.',
      },
      contact: {
        title: 'İletişim ve Satış Ofisleri | Urmiye, Tahran, Tebriz',
        description:
          'Urmiye merkez fabrikası, Tahran ve Tebriz satış ofisleri ve satış sonrası destek hattı ile iletişime geçin.',
      },
      faq: {
        title: 'Sıkça Sorulan Sorular (SSS) | Pakandishan',
        description: 'Pakandishan makineleri, CE/ISO belgeleri, fabrika ziyareti ve kurulum hakkında sıkça sorulan sorular.',
      },
      units: {
        title: 'Fabrika Mühendislik ve Üretim Birimleri | Pakandishan',
        description: 'Ar-Ge, Teknik Mühendislik, Kalite Kontrol (QC) ve Satış Sonrası birimlerimizi tanıyın.',
      },
      founder: {
        title: 'Müh. Hamid Pashaei | Pakandishan Kurucusu ve CEO',
        description: '4 merdaneli otomatik hamur açma makinesinin mucidi ve Pakandishan CEO’su Müh. Hamid Pashaei hakkında.',
      },
      events: {
        title: 'Haberler, Fuarlar ve Ödüller | Pakandishan',
        description: 'Pakandishan’ın ulusal ve uluslararası fırın fuarları ve sanayi ödülleri.',
      },
      representatives: {
        title: 'Yetkili Bayiler ve Temsilciler | Pakandishan',
        description: 'Size en yakın yetkili Pakandishan satış ve servis temsilcisine ulaşın.',
      },
      usedMachinery: {
        title: 'Fabrika Yenilemeli İkinci El Fırın Makineleri | Pakandishan',
        description: 'Fabrikada teknik kontrolden geçirilmiş, yenilenmiş ve sınırlı garantili ikinci el makineler.',
      },
      careers: {
        title: 'Kariyer ve İş Başvurusu | Pakandishan Urmiye',
        description: 'Urmiye fabrikamızdaki mühendislik, CNC, kaynak, kalite kontrol ve satış ekiplerimize katılın.',
      },
      notFound: {
        title: '404 — Sayfa Bulunamadı | Pakandishan',
        description: 'Aradığınız sayfa bulunamadı.',
      },
    },
    navExtra: {
      export: 'İhracat',
      services: 'Satış Sonrası',
      blog: 'Blog',
      faq: 'SSS',
      representatives: 'Bayiler',
      events: 'Etkinlikler',
      units: 'Birimler',
      founder: 'Kurucu',
      usedMachinery: '2. El Makineler',
      careers: 'Kariyer',
    },
    productsPage: {
      title: 'Komple Pakandishan Fırın Makineleri Kataloğu',
      subtitle: (c) =>
        `Urmiye fabrikasında üretilen ${c} adet Lavaş, Tafton, Barbari, Sangak hattı, Şateryar hamur açıcı ve robotik sistemleri keşfedin.`,
      searchPlaceholder: 'Makine ara (Lavaş, Şateryar...)',
      searchAria: 'Ürün ara',
      clearSearchAria: 'Aramayı temizle',
      allTabLabel: (c) => `Tüm Makineler (${c})`,
      emptyTitle: 'Eşleşen makine bulunamadı',
      emptyDesc: 'Farklı bir arama kelimesi deneyin veya kategori filtresini sıfırlayın.',
      resetFilterBtn: 'Tüm Makineleri Göster',
      viewSpecsCta: 'Teknik Özellikler',
      modelSuffix: 'model',
    },
    productShowcase: {
      viewAllBtn: (c) => `Tüm ${c} Makineyi Gör`,
    },
    productDetail: {
      notFoundTitle: 'Makine Bulunamadı',
      notFoundDesc: 'Aranan makine bulunamadı. 20 ürünlük kataloğumuza göz atabilirsiniz.',
      backToCatalog: 'Kataloğa Dön',
      allMachines: 'Tüm Makineler',
      inquireCta: 'Teklif ve Teknik Bilgi Al',
      callLabel: (phone) => `Ara: ${phone}`,
      highlightsTitle: 'Mühendislik Özellikleri',
      specsTitle: 'Teknik Özellikler',
      relatedTitle: 'İlgili Makineler',
    },
    aboutPage: {
      title: 'Pakandishan Makine Sanayi Hakkında (2003’ten Beri)',
      p1: (area) =>
        `2003 yılında Müh. Hamid Pashaei tarafından kurulan Pakandishan, geleneksel ekmek üretimini hijyenik ve dolaylı ısıtmalı otomasyonla dönüştürmektedir. Bugün 150+ uzman mühendis ve personelle ${area} m² alanda (6.000 m² kapalı alan) üretim yapmaktadır.`,
      p2: '2011’de otomatik hamur açma makinesinin patentini ve Ulusal Standart belgesini alan Ar-Ge birimimizle Lavaş, Tafton, Barbari, Sangak ve Robotik Şater hatlarını 30+ ülkeye ulaştırıyoruz.',
      exploreMachinery: 'Makineleri İncele',
      exportMarkets: '30+ İhracat Pazarı',
      certsTitle: 'Uluslararası Belgeler, Patentler ve Ulusal Ödüller',
      certsSubtitle: 'Ulusal ve Avrupa standart kurumları tarafından onaylanmış kalite ve gıda güvenliği.',
      founderLink: 'Kurucu ve CEO Profili',
      unitsLink: 'Üretim Birimleri',
    },
    servicesPage: {
      title: 'Satış Sonrası Hizmetler, Garanti ve Eğitim Merkezi',
      intro:
        'Pakandishan’da teslimat, uzun vadeli iş ortaklığımızın başlangıcıdır. Her model için orijinal yedek parçalar stoklanır ve Urmiye Eğitim Merkezi teknisyenlerimiz yerinde kurulum ve operatör eğitimi verir.',
      supportDeskBtn: (phone) => `Destek Hattı: ${phone}`,
      requestServiceBtn: 'Servis veya Yedek Parça Talebi',
      commitmentsTitle: 'Satış Sonrası Dört Temel Taahhüdümüz',
      commitmentsSubtitle: 'Şehir fırınları ve endüstriyel tesislerde kesintisiz üretim için tasarlandı.',
    },
    exportPage: {
      title: '30+ Ülkeye Pakandishan Makine İhracatı',
      intro:
        'Avrupa CE uygunluğu, ISO 9001 kalite güvencesi ve konteynere uygun modüler yapısıyla Lavaş, Tafton, Barbari, Sangak ve Şateryar makineleri beş kıtada çalışmaktadır.',
      requestQuoteBtn: 'İhracat Proforma Teklifi Al',
      turnkeyOption: 'Anahtar Teslim Fırın Hattı Danışmanlığı',
      regionsTitle: 'Dört Coğrafi Bölgedeki İhracat Pazarları',
      regionsSubtitle: 'Pakandishan ekmek hatlarının aktif olarak kullanıldığı başlıca ülkeler:',
      pillarsTitle: 'İhracat Mühendisliği ve Lojistik Standartları',
      pillars: [
        {
          num: '01',
          title: 'Avrupa CE ve ISO 9001 Uygunluğu',
          desc: 'AB, Kuzey Amerika ve Avustralya ithalat standartlarına uygun elektrik panoları, brülör güvenliği ve gıda paslanmaz çeliği.',
        },
        {
          num: '02',
          title: 'Konteynere Uygun Modüler Paketleme',
          desc: 'Deniz ve kara konteyner taşımacılığı için optimize edilmiş boyutlar ve sahada hızlı montaj.',
        },
        {
          num: '03',
          title: 'Küresel Kurulum ve Yedek Parça',
          desc: 'Her ihracat sevkiyatına temel yedek parça paketi ve uzaktan mühendislik desteği dahildir.',
        },
      ],
    },
    blogPage: {
      title: 'Pakandishan Fırın Mühendisliği Blogu',
      subtitle: 'Pişirme sorunları, hamur firesini azaltma, modern fırın kurulumu ve ekipman seçimi üzerine teknik yazılar.',
      minRead: (m) => `${m} dk okuma`,
      readArticle: 'Makaleyi Oku',
    },
    blogPost: {
      notFoundTitle: 'Makale Bulunamadı',
      backToBlog: 'Bloga Dön',
      readTimeLabel: (m) => `${m} dk okuma`,
      moreArticlesTitle: 'Diğer Teknik Makaleler',
    },
    contactPage: {
      title: 'Merkez Fabrika, Bölge Satış Ofisleri ve İletişim',
      subtitle: '13.000 m² Urmiye merkez fabrikamız, Tahran ve Tebriz ofislerimiz ve yetkili bayilerimizle doğrudan iletişim.',
      callDirectBtn: (phone) => `Ara: ${phone}`,
      turnkeyOption: 'Anahtar Teslim Fırın Hattı Danışmanlığı',
      hoursLabel: 'Çalışma Saatleri:',
      hoursValue: 'Cumartesi – Çarşamba, 09:00 – 17:00',
      postalLabel: 'Posta Kodu:',
      afterSalesLabel: 'Satış Sonrası:',
      landlineLabel: 'Fabrika Sabit Hat:',
      salesRepsTitle: 'Satış Uzmanları',
      afterSalesRepsTitle: 'Satış Sonrası Uzmanları',
    },
    faqPage: {
      title: 'Sıkça Sorulan Sorular (SSS)',
      subtitle: 'Makineler, sertifikalar, fabrika ziyareti ve kurulum hakkında merak edilenler.',
      items: [
        { q: 'Pakandishan hangi makineleri üretiyor?', a: 'Otomatik Lavaş, Tafton, Barbari, Sangak hatları, döner ve tünel fırınlar, Şateryar hamur açıcılar ve robotik şater sistemleri.' },
        { q: 'Hangi kalite belgelerine sahipsiniz?', a: 'İran Ulusal Standart belgesi, Avrupa CE uygunluk belgesi ve ISO 9001 kalite yönetim sertifikası.' },
        { q: 'Urmiye fabrikasını ziyaret edebilir miyiz?', a: 'Evet, ziyaret öncesi +98 996 078 6617 numaralı satış hattımızdan randevu alabilirsiniz.' },
        { q: 'Kurulum ve eğitim nasıl sağlanıyor?', a: 'Eğitim merkezimizden teknisyenler kurulumu yapar ve operatörlere kapsamlı eğitim verir.' },
        { q: 'Yedek parça temini nasıl yapılıyor?', a: 'Her yeni model üretimden önce yedek parça stoğu depomuzda hazırlanır.' },
      ],
      ctaTitle: 'Fırın projeniz için teknik danışmanlık ister misiniz?',
      ctaBtn: 'Satış Ekibiyle Görüşün',
    },
    unitsPage: {
      title: 'Fabrika Uzmanlık Birimleri',
      subtitle: 'İnovasyon ve kaliteyi güvence altına alan dört entegre mühendislik birimi.',
      units: [
        { code: '01', name: 'Araştırma ve Geliştirme (Ar-Ge)', desc: 'Patentli 4 merdaneli hamur açıcılar ve robotik şater sistemlerinin geliştirilmesi.' },
        { code: '02', name: 'Teknik ve Mekanik Mühendislik', desc: 'Mekanik tasarım, ısı yalıtımı ve endüstriyel kontrol panoları.' },
        { code: '03', name: 'Kalite Kontrol (QC)', desc: 'ISO 9001 ve CE standartlarına göre gıda çeliği ve sevkiyat öncesi testler.' },
        { code: '04', name: 'Satış Sonrası Hizmetler', desc: 'Yerinde kurulum, teknisyen eğitimi ve orijinal yedek parça tedariki.' },
      ],
    },
    founderPage: {
      title: 'Müh. Hamid Pashaei',
      role: 'Pakandishan Kurucusu ve CEO',
      bio1: '1973 doğumlu Müh. Hamid Pashaei, 2003 yılında geleneksel ekmek üretimini modernize etmek amacıyla Pakandishan’ı kurmuştur.',
      bio2: '4 merdaneli otomatik hamur açma makinesinin mucidi olarak sektörde hijyen ve verimlilik dönüşümüne öncülük etmiştir.',
      achievementsTitle: 'Başlıca Başarılar',
      achievements: [
        '2011’de otomatik hamur açma makinesi patenti ve ilk Ulusal Standart lisansı',
        '13.000 m² modern fabrika ve 150+ uzman istihdamı',
        'Batı Azerbaycan Yılın Örnek Girişimcisi ödülü (2016 & 2017)',
        '30+ ülkeye makine ihracatı',
      ],
      visionTitle: 'Endüstriyel Vizyon',
      vision: 'Yerli mühendislik gücü, gıda güvenliği ve güvenilir otomasyon.',
    },
    eventsPage: {
      title: 'Haberler, Fuarlar ve Etkinlikler',
      subtitle: 'Pakandishan’ın fuar katılımları, eğitim seminerleri ve sanayi ödülleri.',
      items: [
        { year: '2024', title: 'Reşt Un, Ekmek ve Pastacılık Fuarı (1403)', summary: 'Yeni nesil otomatik Lavaş, Tafton ve Şateryar hatlarının tanıtımı.' },
        { year: '2024', title: '21. İsfahan Gıda ve Fırın Makineleri Fuarı (1403)', summary: 'Enerji tasarruflu hatlar ve anahtar teslim danışmanlık.' },
        { year: '2024', title: 'Yetkili Bayiler Eğitim ve Takdir Zirvesi', summary: 'Kurulum standartları ve servis koordinasyonu toplantısı.' },
        { year: '2011–2023', title: 'Ulusal Sanayi Ödülleri ve Bölgesel Fuarlar', summary: 'HSEE, kalite ve ihracat başarı belgeleri.' },
      ],
    },
    representativesPage: {
      title: 'Yetkili İl Temsilcileri',
      subtitle: '31 ilde yerinde danışmanlık, satış ve servis koordinasyonu.',
      selectProvinceLabel: 'İl Seçin',
      allProvincesOption: 'Tüm İller',
      noticeText: 'Bölgenizdeki en yakın yetkili temsilciye yönlendirilmek için merkez satış ofisimizle iletişime geçin.',
      callSalesBtn: (phone) => `Bölge Temsilcisi Sor: ${phone}`,
    },
    usedMachineryPage: {
      title: 'Fabrika Yenilemeli İkinci El Makineler',
      subtitle: 'Fabrikamızda teknik kontrolden geçirilmiş, yenilenmiş ve sınırlı garantili ekonomik makineler.',
      benefitsTitle: 'Fabrika Onaylı İkinci El Avantajları',
      benefits: [
        'Brülör, ısı sistemi ve elektrik panosunun uzman teknisyenlerce tam kontrolü',
        'Aşınmış parçaların orijinal yedek parçalarla değiştirilmesi',
        'Yeni işletmeler için düşük yatırım maliyeti ve kurulum desteği',
      ],
      ctaBtn: 'İkinci El Stok ve Fiyat Sor',
      landlineNote: (phone) => `Doğrudan fabrika hattı: ${phone}`,
    },
    careersPage: {
      title: 'Kariyer ve İş Başvurusu',
      subtitle: 'Urmiye fabrikamızdaki mühendislik ve üretim ekiplerimize katılın.',
      fullNameLabel: 'Ad Soyad',
      phoneLabel: 'Telefon',
      roleLabel: 'Başvurulan Pozisyon',
      roles: ['Kalite Kontrol (QC)', 'CNC & Torna', 'Endüstriyel Montaj', 'Kaynak', 'Mekanik/Elektrik Mühendisliği', 'Satış', 'Satış Sonrası', 'Depo ve İdari İşler'],
      cvNote: 'Online CV yükleme özelliği backend depolama bağlantısı sonrası aktif olacaktır.',
      submitBtn: 'Başvuruyu Gönder',
      unavailableNotice: 'Online başvuru sistemi backend entegrasyonu bekliyor. Özgeçmişinizi info@pakandishan.com adresine gönderebilirsiniz.',
      successNotice: 'Başvuru hazır.',
    },
  },

  ru: {
    seo: {
      home: {
        title: 'Машиностроительная компания Pakandishan | Автоматические линии для выпечки',
        description:
          'С 2003 года крупнейший производитель автоматических линий для лаваша, тафтуна, барбари, сангака и тестораскаток Shateryar с экспортом в 30+ стран.',
      },
      products: {
        title: 'Полный каталог хлебопекарного оборудования (20 моделей) | Pakandishan',
        description:
          'Все 20 моделей оборудования Pakandishan: линии лаваша, тафтуна, барбари, сангака, тестораскатки Shateryar и роботы-пекари.',
      },
      about: {
        title: 'О компании Pakandishan | Завод 13 000 м² в Урмии с 2003 года',
        description:
          'История компании Pakandishan с 2003 года, отдел НИОКР, национальный стандарт Ирана, сертификаты ISO 9001 и CE.',
      },
      export: {
        title: 'Экспорт хлебопекарных линий в 30+ стран | Pakandishan',
        description:
          'Сертифицированные по стандарту CE модульные линии для контейнерной доставки на Ближний Восток, в Европу, СНГ и Северную Америку.',
      },
      services: {
        title: 'Сервис, гарантия и учебный центр | Pakandishan',
        description:
          'Пусконаладка, обучение операторов, склад оригинальных запчастей и круглосуточная техническая поддержка.',
      },
      blog: {
        title: 'Технический блог о хлебопечении | Pakandishan',
        description:
          'Инженерные статьи по устранению дефектов выпечки, улучшителям теста, терморегулированию и открытию пекарни.',
      },
      contact: {
        title: 'Контакты и офисы продаж | Урмия, Тегеран, Тебриз',
        description:
          'Свяжитесь с заводом Pakandishan в Урмии, офисами в Тегеране и Тебризе или отправьте запрос на расчёт линии.',
      },
      faq: {
        title: 'Часто задаваемые вопросы (FAQ) | Pakandishan',
        description: 'Ответы на частые вопросы об оборудовании, сертификатах ISO/CE, визите на завод и монтаже.',
      },
      units: {
        title: 'Инженерные и производственные подразделения | Pakandishan',
        description: 'Отделы НИОКР, технического проектирования, контроля качества (QC) и сервиса.',
      },
      founder: {
        title: 'Инж. Хамид Пашаи | Основатель и генеральный директор Pakandishan',
        description: 'Биография и достижения инж. Хамида Пашаи, изобретателя 4-валковой автоматической тестораскатки.',
      },
      events: {
        title: 'Новости, выставки и награды | Pakandishan',
        description: 'Участие Pakandishan в профильных хлебопекарных выставках, семинарах и промышленных премиях.',
      },
      representatives: {
        title: 'Официальные представители | Pakandishan',
        description: 'Поиск ближайшего официального представителя по продажам и сервису Pakandishan.',
      },
      usedMachinery: {
        title: 'Восстановленное б/у хлебопекарное оборудование | Pakandishan',
        description: 'Проверенные и восстановленные на заводе б/у машины с ограниченной гарантией.',
      },
      careers: {
        title: 'Карьера и вакансии | Завод Pakandishan в Урмии',
        description: 'Присоединяйтесь к командам инженеров, сварщиков, операторов ЧПУ, контроля качества и продаж.',
      },
      notFound: {
        title: '404 — Страница не найдена | Pakandishan',
        description: 'Запрашиваемая страница не найдена.',
      },
    },
    navExtra: {
      export: 'Экспорт',
      services: 'Сервис',
      blog: 'Блог',
      faq: 'FAQ',
      representatives: 'Дилеры',
      events: 'События',
      units: 'Отделы',
      founder: 'Основатель',
      usedMachinery: 'Б/У техника',
      careers: 'Карьера',
    },
    productsPage: {
      title: 'Полный каталог хлебопекарного оборудования Pakandishan',
      subtitle: (c) =>
        `Все ${c} моделей оборудования для лаваша, тафтуна, барбари и сангака, тестораскатки Shateryar и роботы-пекари завода в Урмии.`,
      searchPlaceholder: 'Поиск оборудования (лаваш, Shateryar...)',
      searchAria: 'Поиск продукции',
      clearSearchAria: 'Очистить поиск',
      allTabLabel: (c) => `Все модели (${c})`,
      emptyTitle: 'Подходящие модели не найдены',
      emptyDesc: 'Попробуйте изменить запрос или сбросить фильтр категорий.',
      resetFilterBtn: 'Показать все модели',
      viewSpecsCta: 'Технические характеристики',
      modelSuffix: 'мод.',
    },
    productShowcase: {
      viewAllBtn: (c) => `Смотреть все ${c} моделей`,
    },
    productDetail: {
      notFoundTitle: 'Модель не найдена',
      notFoundDesc: 'Запрашиваемая модель не найдена. Ознакомьтесь со всеми 20 моделями в каталоге.',
      backToCatalog: 'Вернуться в каталог',
      allMachines: 'Все модели',
      inquireCta: 'Запросить цену и консультацию',
      callLabel: (phone) => `Тел.: ${phone}`,
      highlightsTitle: 'Инженерные преимущества',
      specsTitle: 'Технические характеристики',
      relatedTitle: 'Похожее оборудование',
    },
    aboutPage: {
      title: 'О компании Pakandishan Machinery (с 2003 года)',
      p1: (area) =>
        `Основанная в 2003 году инж. Хамидом Пашаи, компания Pakandishan автоматизирует традиционное хлебопечение с помощью гигиеничного косвенного нагрева. Сегодня на заводе площадью ${area} м² (6 000 м² производственных цехов) работают более 150 инженеров и специалистов.`,
      p2: 'Опираясь на собственный отдел НИОКР — первый в стране получивший патент и национальный стандарт на автоматическую тестораскатку (2011) — мы поставляем линии лаваша, тафтуна, барбари, сангака и роботов-пекарей в 30+ стран мира.',
      exploreMachinery: 'Открыть каталог',
      exportMarkets: 'Экспорт в 30+ стран',
      certsTitle: 'Международные сертификаты, патенты и награды',
      certsSubtitle: 'Качество и пищевая безопасность подтверждены национальными и европейскими стандартами.',
      founderLink: 'Профиль основателя и CEO',
      unitsLink: 'Подразделения завода',
    },
    servicesPage: {
      title: 'Сервисное обслуживание, гарантия и учебный центр',
      intro:
        'В Pakandishan поставка оборудования — это начало долгосрочного партнёрства. Оригинальные запчасти формируются на складе до запуска новой модели, а специалисты учебного центра в Урмии выполняют монтаж и обучение персонала на месте.',
      supportDeskBtn: (phone) => `Сервисная служба: ${phone}`,
      requestServiceBtn: 'Заказать сервис или запчасть',
      commitmentsTitle: 'Четыре ключевых обязательства поддержки Pakandishan',
      commitmentsSubtitle: 'Для бесперебойной работы городских пекарен и промышленных комплексов.',
    },
    exportPage: {
      title: 'Экспорт оборудования Pakandishan в 30+ стран мира',
      intro:
        'Соответствие европейским нормам CE, система качества ISO 9001 и модульная конструкция для контейнерной перевозки обеспечивают работу линий Pakandishan на пяти континентах.',
      requestQuoteBtn: 'Запросить экспортный инвойс',
      turnkeyOption: 'Консультация по линии под ключ',
      regionsTitle: 'География активного экспорта',
      regionsSubtitle: 'Основные международные рынки эксплуатации линий Pakandishan:',
      pillarsTitle: 'Стандарты экспорта и международной логистики',
      pillars: [
        {
          num: '01',
          title: 'Соответствие CE и ISO 9001',
          desc: 'Электрощиты, защита горелок и пищевая нержавеющая сталь согласно требованиям ЕС, Северной Америки и Австралии.',
        },
        {
          num: '02',
          title: 'Модульная упаковка для контейнеров',
          desc: 'Габариты рассчитаны под морские и наземные контейнеры с быстрой сборкой на объекте.',
        },
        {
          num: '03',
          title: 'Пусконаладка и запчасти по всему миру',
          desc: 'Каждая поставка включает комплект расходников, удалённую диагностику и возможность выезда инженера.',
        },
      ],
    },
    blogPage: {
      title: 'Технический блог Pakandishan',
      subtitle: 'Практические материалы по устранению дефектов выпечки, снижению потерь теста и выбору оборудования.',
      minRead: (m) => `${m} мин`,
      readArticle: 'Читать статью',
    },
    blogPost: {
      notFoundTitle: 'Статья не найдена',
      backToBlog: 'Назад в блог',
      readTimeLabel: (m) => `Время чтения: ${m} мин`,
      moreArticlesTitle: 'Другие технические статьи',
    },
    contactPage: {
      title: 'Центральный завод, офисы продаж и контакты',
      subtitle: 'Прямые продажи с завода в Урмии (13 000 м²), офисы в Тегеране и Тебризе и сеть дилеров.',
      callDirectBtn: (phone) => `Позвонить: ${phone}`,
      turnkeyOption: 'Консультация по линии под ключ',
      hoursLabel: 'Часы работы:',
      hoursValue: 'Суббота – среда, 09:00 – 17:00',
      postalLabel: 'Почтовый индекс:',
      afterSalesLabel: 'Сервисная служба:',
      landlineLabel: 'Городской телефон:',
      salesRepsTitle: 'Специалисты отдела продаж',
      afterSalesRepsTitle: 'Специалисты сервиса',
    },
    faqPage: {
      title: 'Часто задаваемые вопросы (FAQ)',
      subtitle: 'Ответы на популярные вопросы о машинах, сертификатах, визите на завод и монтаже.',
      items: [
        { q: 'Какое оборудование производит Pakandishan?', a: 'Автоматические линии для лаваша, тафтуна, барбари и сангака, ротационные и туннельные печи, тестораскатки Shateryar и роботы-пекари.' },
        { q: 'Какие сертификаты имеет оборудование?', a: 'Национальный стандарт Ирана, европейский сертификат CE и ISO 9001.' },
        { q: 'Можно ли посетить завод в Урмии?', a: 'Да, для согласования визита свяжитесь с отделом продаж по номеру +98 996 078 6617.' },
        { q: 'Как организованы монтаж и обучение?', a: 'Специалисты учебного центра проводят пусконаладку на месте и обучают операторов.' },
        { q: 'Как обеспечивается поставка запчастей?', a: 'Оригинальные запчасти хранятся на складе до начала серийного выпуска каждой модели.' },
      ],
      ctaTitle: 'Нужна техническая консультация по планировке пекарни?',
      ctaBtn: 'Связаться с отделом продаж',
    },
    unitsPage: {
      title: 'Специализированные подразделения завода',
      subtitle: 'Четыре инженерных и производственных отдела обеспечивают качество и инновации.',
      units: [
        { code: '01', name: 'Отдел исследований и разработок (R&D)', desc: 'Создание запатентованных тестораскаток и роботов-пекарей.' },
        { code: '02', name: 'Технический и инженерный отдел', desc: 'Проектирование механики, теплоизоляции и шкафов управления.' },
        { code: '03', name: 'Отдел контроля качества (QC)', desc: 'Контроль пищевой стали и испытания перед отгрузкой по ISO 9001 и CE.' },
        { code: '04', name: 'Отдел сервиса и запчастей', desc: 'Монтаж, обучение операторов и поставка оригинальных комплектующих.' },
      ],
    },
    founderPage: {
      title: 'Инж. Хамид Пашаи',
      role: 'Основатель и генеральный директор Pakandishan',
      bio1: 'Инженер Хамид Пашаи (род. 1973) основал компанию Pakandishan в 2003 году для автоматизации традиционного хлебопечения.',
      bio2: 'Изобретатель первой в стране 4-валковой автоматической тестораскатки, облегчившей труд пекарей и повысившей гигиену.',
      achievementsTitle: 'Ключевые достижения',
      achievements: [
        'Патент на автоматическую тестораскатку и первый национальный стандарт (2011)',
        'Создание современного завода 13 000 м² со штатом 150+ специалистов',
        'Звание образцового предпринимателя провинции Западный Азербайджан (2016 и 2017)',
        'Развитие экспорта в более чем 30 стран мира',
      ],
      visionTitle: 'Промышленная миссия',
      vision: 'Собственная инженерная школа, пищевая безопасность и надёжная автоматизация.',
    },
    eventsPage: {
      title: 'Новости, выставки и достижения',
      subtitle: 'Участие Pakandishan в профильных выставках, семинарах и отраслевых наградах.',
      items: [
        { year: '2024', title: 'Выставка муки и хлебопечения в Реште (1403)', summary: 'Презентация нового поколения автоматических линий лаваша и тафтуна.' },
        { year: '2024', title: '21-я продовольственная выставка в Исфахане (1403)', summary: 'Демонстрация энергоэффективных печей и консультации.' },
        { year: '2024', title: 'Съезд официальных дилеров Pakandishan', summary: 'Стандартизация монтажа и сервисного сопровождения.' },
        { year: '2011–2023', title: 'Промышленные премии и региональные выставки', summary: 'Награды HSEE, качества и образцового экспортёра.' },
      ],
    },
    representativesPage: {
      title: 'Официальные региональные представители',
      subtitle: 'Консультации, продажи и сервис во всех 31 провинции Ирана.',
      selectProvinceLabel: 'Выберите провинцию',
      allProvincesOption: 'Все провинции',
      noticeText: 'Для связи с ближайшим официальным дилером обратитесь в центральный отдел продаж.',
      callSalesBtn: (phone) => `Уточнить контакты дилера: ${phone}`,
    },
    usedMachineryPage: {
      title: 'Восстановленное б/у оборудование',
      subtitle: 'Проверенные и восстановленные на заводе машины с ограниченной гарантией.',
      benefitsTitle: 'Преимущества заводского б/у оборудования',
      benefits: [
        'Полная диагностика горелок, теплоизоляции и электрики специалистами завода',
        'Замена изношенных узлов на оригинальные запчасти со склада',
        'Доступный старт для новых пекарен с поддержкой по запуску',
      ],
      ctaBtn: 'Узнать наличие и стоимость',
      landlineNote: (phone) => `Прямой телефон завода: ${phone}`,
    },
    careersPage: {
      title: 'Карьера и вакансии',
      subtitle: 'Приглашаем квалифицированных специалистов на завод в Урмии.',
      fullNameLabel: 'ФИО',
      phoneLabel: 'Телефон',
      roleLabel: 'Желаемая должность',
      roles: ['Контроль качества (QC)', 'Токарь / оператор ЧПУ', 'Промышленная сборка', 'Сварка', 'Инженер-механик / электрик', 'Продажи', 'Сервис и монтаж', 'Склад и офис'],
      cvNote: 'Загрузка резюме будет доступна после подключения серверного хранилища.',
      submitBtn: 'Отправить заявку',
      unavailableNotice: 'Онлайн-отправка резюме ожидает настройки сервера. Отправьте резюме на info@pakandishan.com.',
      successNotice: 'Заявка готова.',
    },
  },
};
