import { Language } from '../i18n/types';

export type NonCoreLang = 'ar' | 'tr' | 'ru';

export const SPEC_LABEL_LOCALES: Record<string, Record<NonCoreLang, string>> = {
  Automation: { ar: 'الأتمتة', tr: 'Otomasyon', ru: 'Автоматизация' },
  Certification: { ar: 'الشهادات', tr: 'Sertifikasyon', ru: 'Сертификация' },
  Standards: { ar: 'المعايير', tr: 'Standartlar', ru: 'Стандарты' },
  Build: { ar: 'الهيكل', tr: 'Gövde', ru: 'Корпус' },
  Cut: { ar: 'القص', tr: 'Kesim', ru: 'Резка' },
  Hygiene: { ar: 'النظافة الصحية', tr: 'Hijyen', ru: 'Гигиена' },
  'Paired Units': { ar: 'الوحدات المتوافقة', tr: 'Uyumlu Üniteler', ru: 'Совместимые узлы' },
  'Blade Material': { ar: 'خامة الشفرة', tr: 'Bıçak Malzemesi', ru: 'Материал ножа' },
  'Hopper Material': { ar: 'خامة الخزان', tr: 'Hazne Malzemesi', ru: 'Материал бункера' },
  Structure: { ar: 'البنية', tr: 'Yapı', ru: 'Конструкция' },
  Insulation: { ar: 'العزل الحراري', tr: 'Yalıtım', ru: 'Теплоизоляция' },
  'Baking System': { ar: 'نظام الخَبز', tr: 'Pişirme Sistemi', ru: 'Система выпечки' },
  Chassis: { ar: 'الهيكل والنقل', tr: 'Şasi ve Aktarım', ru: 'Рама и привод' },
  Compatibility: { ar: 'التوافق', tr: 'Uyumluluk', ru: 'Совместимость' },
  Transfer: { ar: 'نظام النقل', tr: 'Aktarım', ru: 'Транспортёр' },
  'Thermal Layer': { ar: 'الطبقة الحرارية', tr: 'Termal Katman', ru: 'Тепловой слой' },
  Function: { ar: 'الوظيفة', tr: 'İşlev', ru: 'Функция' },
  Material: { ar: 'الخامة', tr: 'Malzeme', ru: 'Материал' },
  Products: { ar: 'المنتجات', tr: 'Ürünler', ru: 'Продукция' },
  'Ideal For': { ar: 'مناسب لـ', tr: 'İdeal Kullanım', ru: 'Применение' },
  'Cut Shape': { ar: 'شكل القص', tr: 'Kesim Şekli', ru: 'Форма резки' },
  Type: { ar: 'النوع', tr: 'Tip', ru: 'Тип' },
  'Bread Type': { ar: 'نوع الخبز', tr: 'Ekmek Türü', ru: 'Тип хлеба' },
  'Heating Mode': { ar: 'نمط التسخين', tr: 'Isıtma Modu', ru: 'Режим нагрева' },
  'Oven Type': { ar: 'نوع الفرن', tr: 'Fırın Tipi', ru: 'Тип печи' },
  'Feeding Unit': { ar: 'وحدة التغذية', tr: 'Hamur Besleme', ru: 'Подача теста' },
  Support: { ar: 'الدعم', tr: 'Destek', ru: 'Поддержка' },
  Application: { ar: 'التطبيق', tr: 'Uygulama', ru: 'Назначение' },
  Usage: { ar: 'الاستخدام', tr: 'Kullanım', ru: 'Использование' },
  'Motion Control': { ar: 'التحكم بالحركة', tr: 'Hareket Kontrolü', ru: 'Управление' },
  Warranty: { ar: 'الضمان', tr: 'Garanti', ru: 'Гарантия' },
};

export interface ProductLocaleOverride {
  name: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
}

export const PRODUCT_LOCALES: Record<
  string,
  Record<NonCoreLang, ProductLocaleOverride>
> = {
  'lavash-rotary-automatic-set': {
    ar: {
      name: 'مجموعة خبز اللافاش الأوتوماتيكية (تنور دوار)',
      tagline: 'خط إنتاج كامل يجمع بين الفرد الأوتوماتيكي والتنور الدوار غير المباشر',
      shortDescription:
        'مجموعة متكاملة لخَبز اللافاش عالي الإنتاجية مع فرد متزامن وحرارة غير مباشرة متجانسة.',
      fullDescription:
        'خط اللافاش الدوار الأوتوماتيكي هو المنظومة الرائدة لدى باك أنديشان، حيث يدمج فرادة شاطريار مع الفرن الدوار المعزول لتسريع الإنتاج وخفض فاقد العجين والوقود.',
      highlights: [
        'حرارة غير مباشرة صحية تحافظ على نكهة اللافاش الأصيلة',
        'تخفيض استهلاك الوقود وتقليل هدر العجين',
        'مزامنة كاملة بين الفرد والنقل والخَبز',
        'ضمان ١٢ إلى ٢٤ شهراً مع تركيب وتدريب ميداني',
      ],
    },
    tr: {
      name: 'Otomatik Döner Lavaş Üretim Seti',
      tagline: 'Tam otomatik hamur açıcı ve dolaylı ısıtmalı döner fırın hattı',
      shortDescription:
        'Senkronize hamur açma ve homojen ısı dağılımı ile yüksek kapasiteli lavaş üretim seti.',
      fullDescription:
        'Pakandishan’ın amiral gemisi olan tam otomatik döner lavaş seti; Şateryar hamur açıcı, aktarma ünitesi ve çift izolasyonlu döner fırını tek hatta birleştirir.',
      highlights: [
        'Geleneksel lezzeti koruyan hijyenik dolaylı pişirme',
        'Düşük yakıt tüketimi ve minimum hamur firesi',
        'Açıcı, robot ve fırın arasında tam hız senkronizasyonu',
        '12–24 ay garanti ve yerinde kurulum desteği',
      ],
    },
    ru: {
      name: 'Автоматический ротационный комплекс для лаваша',
      tagline: 'Полная линия с раскаткой и вращающейся печью косвенного нагрева',
      shortDescription:
        'Высокопроизводительный комплекс для лаваша с синхронной раскаткой и равномерной выпечкой.',
      fullDescription:
        'Флагманский автоматический комплекс Pakandishan объединяет тестораскатку Shateryar, транспортёр и теплоизолированную ротационную печь для стабильного качества и экономии топлива.',
      highlights: [
        'Гигиеничный косвенный нагрев с традиционным ароматом лаваша',
        'Снижение расхода топлива и минимизация потерь теста',
        'Полная синхронизация скорости узлов линии',
        'Гарантия 12–24 месяца и пусконаладка специалистами завода',
      ],
    },
  },
  'tafton-rotary-automatic-set': {
    ar: {
      name: 'مجموعة خبز التافتون الأوتوماتيكية (روتاري)',
      tagline: 'خط متكامل مخصص لخبز التافتون الدائري بالعزل الحراري المزدوج',
      shortDescription:
        'نظام خَبز مستمر للتافتون يجمع بين فرادة العجين والفرن الدوار ذي الطوب الحراري.',
      fullDescription:
        'صُمم خط التافتون الأوتوماتيكي لتقديم قوام طري ونكهة تقليدية بفضل العزل المزدوج بالطوب الحراري وبطانية السيراميك.',
      highlights: [
        'عزل مزدوج بالطوب الحراري وألياف السيراميك',
        'تسخين غير مباشر خالٍ من الدخان',
        'إنتاج مستمر بجودة ومقاس ثابتين',
        'تشغيل سهل وصيانة منخفضة',
      ],
    },
    tr: {
      name: 'Otomatik Döner Tafton Üretim Seti',
      tagline: 'Çift katlı refrakter izolasyonlu tam otomatik tafton hattı',
      shortDescription:
        'Ateş tuğlası ve seramik battaniye izolasyonlu döner fırın ile kesintisiz tafton üretimi.',
      fullDescription:
        'Geleneksel tafton ekmeğinin aromasını ve yumuşak dokusunu korurken yüksek saatlik verimlilik sunar.',
      highlights: [
        'Ateş tuğlası + seramik battaniye çift ısı izolasyonu',
        'Dumansız ve hijyenik dolaylı pişirme',
        'Standart gramaj ve homojen kızarma',
        'Kolay operatör kontrolü ve düşük bakım ihtiyacı',
      ],
    },
    ru: {
      name: 'Автоматический ротационный комплекс для тафтуна',
      tagline: 'Непрерывная линия для круглого тафтуна с двойной термоизоляцией',
      shortDescription:
        'Комплекс с огнеупорной камерой и автоматической раскаткой для традиционного тафтуна.',
      fullDescription:
        'Обеспечивает аутентичный вкус и мягкость тафтуна за счёт двойной теплоизоляции огнеупорным кирпичом и керамическим волокном.',
      highlights: [
        'Двойная изоляция: огнеупорный кирпич + керамоволокно',
        'Гигиеничный косвенный нагрев без контакта с пламенем',
        'Стабильная форма и равномерное пропекание',
        'Простое управление и низкие эксплуатационные затраты',
      ],
    },
  },
  'barbari-automatic-set': {
    ar: {
      name: 'مجموعة خبز البربري الأوتوماتيكية',
      tagline: 'خط نفق متكامل مع حاقن عجين وتحكم مستقل بحرارة السقف والقاع',
      shortDescription:
        'خط أوتوماتيكي متكامل لإنتاج خبز البربري بقشرة ذهبية مقرمشة ولب ناضج.',
      fullDescription:
        'يدمج خط البربري الأوتوماتيكي وحدة حقن العجين مع فرن نفقي دقيق للتحكم المستقل بالحرارة العلوية والسفلية.',
      highlights: [
        'تحكم مستقل بدرجة حرارة السقف والقاع',
        'متوافق مع رشاش السمسم الأوتوماتيكي',
        'هيكل صناعي متين للعمل المستمر',
        'توحيد جودة الرغيف وتقليل الاعتماد على العمالة اليدوية',
      ],
    },
    tr: {
      name: 'Otomatik Barbari Ekmek Üretim Seti',
      tagline: 'Hamur enjektörlü ve bağımsız alt/üst ısı kontrollü tünel hat',
      shortDescription:
        'Altın sarısı çıtır kabuk ve tam pişmiş iç doku için tam otomatik barbari hattı.',
      fullDescription:
        'Hamur enjeksiyon ünitesi ve hassas tünel fırını birleştirerek sürekli ticari barbari üretimi sağlar.',
      highlights: [
        'Bağımsız alt ve üst fırın sıcaklık kontrolü',
        'Otomatik susam serpici ile tam uyum',
        'Uzun vardiyalara uygun ağır hizmet şasisi',
        'Standart gramaj ve düşük işçilik maliyeti',
      ],
    },
    ru: {
      name: 'Автоматический комплекс для хлеба барбари',
      tagline: 'Туннельная линия с инъектором теста и раздельным нагревом',
      shortDescription:
        'Комплекс для барбари с независимым контролем верхнего и нижнего нагрева.',
      fullDescription:
        'Объединяет инъектор теста и туннельную печь для получения хрустящей золотистой корочки и пропечённого мякиша.',
      highlights: [
        'Раздельная регулировка температуры верха и низа',
        'Совместимость с автоматической посыпкой кунжутом',
        'Усиленная промышленная рама для длительных смен',
        'Снижение зависимости от ручного труда пекаря',
      ],
    },
  },
  'sangak-automatic-set': {
    ar: {
      name: 'مجموعة خبز السنغك النفقية الأوتوماتيكية',
      tagline: 'ميكنة كاملة لخبز السنغك التقليدي بحرارة غير مباشرة وصفائح زهر هندسية',
      shortDescription:
        'خط نفقي متكامل لخبز السنغك يحافظ على النكهة التقليدية بأعلى معايير النظافة.',
      fullDescription:
        'يقضي خط السنغك الأوتوماتيكي على مشكلات الدخان واحتراق الأطراف بفضل الألواح الحديدية الهندسية والحرارة غير المباشرة.',
      highlights: [
        'حرارة غير مباشرة صحية مطابقة للمواصفات القياسية',
        'نضج متوازن دون احتراق الحواف',
        'عزل متعدد الطبقات يقلل حرارة صالة المخبز',
        'دعم شامل وتوفر سريع لصفائح الزهر وقطع الغيار',
      ],
    },
    tr: {
      name: 'Otomatik Tünel Sengak Üretim Seti',
      tagline: 'Döküm plakalı ve dolaylı ısıtmalı tam otomatik sengak hattı',
      shortDescription:
        'Duman ve yanma sorunlarını ortadan kaldıran hijyenik tam otomatik sengak üretim hattı.',
      fullDescription:
        'Mühendislik ürünü döküm pişirme yüzeyi ve dolaylı ısıtma ile geleneksel sengak lezzetini yüksek hijyenle sunar.',
      highlights: [
        'Ulusal standartlara uygun hijyenik dolaylı ısıtma',
        'Kenar yanması olmadan homojen pişirme',
        'Çok katmanlı izolasyon ile serin çalışma ortamı',
        'Hızlı döküm plaka ve yedek parça desteği',
      ],
    },
    ru: {
      name: 'Автоматический туннельный комплекс для сангака',
      tagline: 'Механизированная линия сангака с чугунной подом и косвенным нагревом',
      shortDescription:
        'Полная автоматизация выпечки сангака без дыма и подгорания краёв.',
      fullDescription:
        'Сохраняет традиционную текстуру сангака благодаря инженерным чугунным плитам и многослойной теплоизоляции.',
      highlights: [
        'Гигиеничный косвенный нагрев по стандарту',
        'Равномерное пропекание без сырой середины',
        'Снижение нагрева помещения пекарни',
        'Быстрая поставка чугунных плит и запчастей',
      ],
    },
  },
  'shateryar-round-3in1': {
    ar: {
      name: 'فرادة العجين الدائرية شاطريار ٣ في ١',
      tagline: 'براءة اختراع باك أنديشان — فرد، تقطيع وضبط وزن العجين لخبز التافتون واللافاش',
      shortDescription:
        'آلة متطورة بثلاث وظائف مع ٤ أسطوانات لفرد العجين الدائري بدقة متناهية.',
      fullDescription:
        'فرادة شاطريار الدائرية ٣ في ١ الحائزة على علامة المواصفات الوطنية تقوم بتشكيل وقص وضبط وزن كرات العجين تلقائياً.',
      highlights: [
        'براءة اختراع وطنية وعلامة المواصفات القياسية',
        '٤ أسطوانات لتقليل الضغط على شبكة الجلوتين',
        'تغيير سريع للقالب وضبط دقيق للسمك',
        'متوافقة مع الأفران الدوارة والنفقية',
      ],
    },
    tr: {
      name: 'Şateryar Yuvarlak 3’ü 1 Arada Hamur Açıcı',
      tagline: 'Patentli 4 merdaneli yuvarlak kesim ve gramaj ayarlı hamur açıcı',
      shortDescription:
        'Hamur açma, yuvarlak kesim ve ağırlık kontrolünü tek makinede birleştiren patentli sistem.',
      fullDescription:
        'Tafton ve yuvarlak lavaş üretimi için geliştirilen Şateryar 3’ü 1 arada serisi, hamuru yırtmadan homojen kalınlıkta açar.',
      highlights: [
        'Ulusal standart belgeli patentli 4 merdaneli tasarım',
        'Ayarlanabilir hamur kalınlığı ve hızlı kalıp değişimi',
        'Döner ve tünel fırınlarla tam uyumluluk',
        'Gıdaya uygun paslanmaz temas yüzeyleri',
      ],
    },
    ru: {
      name: 'Круглая тестораскатка Шатерьяр 3-в-1',
      tagline: 'Запатентованная 4-валковая машина для раскатки, резки и дозировки',
      shortDescription:
        'Объединяет раскатку, круглую вырубку и контроль веса заготовки в одном корпусе.',
      fullDescription:
        'Разработана для круглого тафтуна и лаваша: бережно раскатывает тесто 4 валками без разрыва клейковины.',
      highlights: [
        'Запатентованная конструкция с национальным знаком стандарта',
        'Точная регулировка толщины и быстрая смена матрицы',
        'Совместимость с ротационными и туннельными печами',
        'Санитарные поверхности из пищевой стали',
      ],
    },
  },
  'robot-shater-automatic': {
    ar: {
      name: 'روبوت الشاطر الأوتوماتيكي (روبوت الضرب)',
      tagline: 'نقل آلي وصحي للعجين المفرود إلى سطح الخبز دون تدخل يدوي',
      shortDescription:
        'بديل ذكي للشاطر اليدوي لنقل ووضع العجين داخل الفرن بدقة وثبات.',
      fullDescription:
        'يعمل روبوت الشاطر الأوتوماتيكي على أتمتة مرحلة نقل العجين إلى الفرن، مما يرفع مستوى النظافة ويقلل الإجهاد البدني.',
      highlights: [
        'منع التلامس اليدوي المباشر مع العجين',
        'تحكم كهربائي دقيق بسرعة وتوقيت الضرب',
        'قابلية النقل بالرافعة وسهولة الصيانة',
        'تركيب وتشغيل عبر فريق باك أنديشان الفني',
      ],
    },
    tr: {
      name: 'Otomatik Şater Robotu',
      tagline: 'Açılmış hamuru fırıncı müdahalesi olmadan pişirme yüzeyine aktaran robot',
      shortDescription:
        'El değmeden hijyenik hamur aktarma ve fırıncı iş yükünü azaltan akıllı robot.',
      fullDescription:
        'Otomatik Şater Robotu, açılan hamuru fırın bandına veya taşına hassas zamanlama ile yerleştirir.',
      highlights: [
        'El temasını ortadan kaldıran hijyenik çalışma',
        '220V düşük enerji tüketimi ve hassas zamanlama',
        'Vinç ile taşınabilir kompakt endüstriyel şasi',
        'Pakandishan teknisyenlerince yerinde kurulum',
      ],
    },
    ru: {
      name: 'Автоматический робот-пекарь (Шатёр)',
      tagline: 'Гигиеничная автоматическая укладка раскатанного теста в печь',
      shortDescription:
        'Исключает ручной труд и обеспечивает точную подачу тестовой заготовки на под печи.',
      fullDescription:
        'Робот-пекарь синхронизируется с тестораскаткой и печью, повышая гигиену и стабильность ритма выпечки.',
      highlights: [
        'Полное исключение контакта рук с тестом',
        'Питание 220 В и точная электронная синхронизация',
        'Удобная транспортировка краном и быстрый монтаж',
        'Пусконаладка специалистами Pakandishan',
      ],
    },
  },
};

// Provide clean programmatic non-core translations for remaining 14 products so zero keys fall back to fa/en
const REMAINING_PRODUCT_SUMMARIES: Record<
  string,
  Record<NonCoreLang, { name: string; tagline: string; short: string; full: string; hl: string[] }>
> = {
  'rotary-tunnel-lavash-tafton': {
    ar: {
      name: 'فر تونلي دوار لخبز اللافاش والتافتون (روتاري)',
      tagline: 'فرن دوار عالي الكفاءة بنموذجين مثقب وغير مثقب',
      short: 'فرن دوار مدمج مناسب لللافاش الدائري والمستطيل والتافتون.',
      full: 'يوفر الفرن التونلي الدوار توزيعاً حرارياً متجانساً مع خيارات غاز المدينة والغاز المسال والديزل.',
      hl: ['نموذجان عالي التثقيب ومنخفض التثقيب', 'عزل حراري مزدوج لتقليل استهلاك الوقود', 'متوافق مع فرادات شاطريار'],
    },
    tr: {
      name: 'Döner Tünel Lavaş ve Tafton Fırını (Rotary)',
      tagline: 'Çok delikli ve az delikli iki modelde yüksek verimli döner fırın',
      short: 'Yuvarlak/dikdörtgen lavaş ve tafton için kompakt döner tünel fırın.',
      full: 'Doğalgaz, LPG veya motorin seçenekleriyle homojen pişirme ve düşük yakıt sarfiyatı sunar.',
      hl: ['İki farklı pişirme yüzeyi seçeneği', 'Çift katlı refrakter ve seramik izolasyon', 'Şateryar açıcılarla tam uyum'],
    },
    ru: {
      name: 'Ротационная туннельная печь для лаваша и тафтуна',
      tagline: 'Компактная ротационная печь в двух исполнениях перфорации',
      short: 'Универсальная печь для круглого, прямоугольного лаваша и тафтуна.',
      full: 'Обеспечивает стабильный нагрев на природном газе, сжиженном газе или дизеле.',
      hl: ['Два варианта перфорации пода', 'Двойная теплоизоляция для экономии топлива', 'Совместимость с раскатками Shateryar'],
    },
  },
  'rotary-bakery-oven': {
    ar: {
      name: 'تنور دوار للمخابز (مديل ٢٢٠)',
      tagline: 'تنور دوار متعدد الاستخدامات للبربري والتافتون واللافاش',
      short: 'تنور دوار موفر للمساحة بإنتاج ٣ إلى ٨ أرغفة في الدقيقة.',
      full: 'مناسب للمخابز الحضرية التي تحتاج سرعة تسخين وجودة خبز تقليدي عالية.',
      hl: ['إنتاجية ٣–٨ أرغفة/دقيقة حسب نوع الخبز', 'تغطية معزولة تقلل حرارة المكان', 'تركيب سريع وتشغيل ميسر'],
    },
    tr: {
      name: 'Döner Ekmek Tandırı (Model 220)',
      tagline: 'Barbari, tafton ve lavaş için çok amaçlı döner tandır',
      short: 'Dakikada 3–8 ekmek kapasiteli, az yer kaplayan döner tandır.',
      full: 'Şehir içi fırınlar için yüksek ısı verimliliği ve geleneksel pişirme kalitesi sunar.',
      hl: ['Ekmek türüne göre 3–8 adet/dk kapasite', 'Yüksek ısı yalıtımlı gövde', 'Kolay kurulum ve bakım'],
    },
    ru: {
      name: 'Вращающаяся печь-тандыр (Модель 220)',
      tagline: 'Универсальная печь для барбари, тафтуна и лаваша',
      short: 'Компактный тандыр производительностью 3–8 хлебов в минуту.',
      full: 'Идеален для городских пекарен с ограниченной площадью и высокими требованиями к качеству.',
      hl: ['3–8 шт/мин в зависимости от вида хлеба', 'Теплоизоляция снижает жар в цеху', 'Быстрый ввод в эксплуатацию'],
    },
  },
  'barbari-tunnel-oven': {
    ar: {
      name: 'فر تونلي لخبز البربري',
      tagline: 'تصميم حديث لخطوط البربري المتصلة',
      short: 'فرن نفقي بوزن ١١٠٠ كجم مع تحكم دقيق بحرارة السقف والقاع.',
      full: 'يضمن نضجاً متوازناً لخبز البربري بفضل عزل حراري متعدد الطبقات وسرعة سير قابلة للتعديل.',
      hl: ['تحكم حراري منفصل علوي وسفلي', 'استهلاك غاز منخفض', 'تصميم متين للخدمة الشاقة'],
    },
    tr: {
      name: 'Barbari Tünel Pişirme Fırını',
      tagline: 'Modern sürekli barbari hatları için tünel fırın',
      short: '1100 kg gövde ve hassas alt/üst ısı kontrollü barbari tünel fırını.',
      full: 'Çok katmanlı yalıtımı ve ayarlanabilir bant hızı ile standart barbari pişirmesi sağlar.',
      hl: ['Bağımsız alt ve üst sıcaklık ayarı', 'Düşük gaz tüketimi', 'Sürekli çalışmaya uygun sağlam yapı'],
    },
    ru: {
      name: 'Туннельная печь для хлеба барбари',
      tagline: 'Современная конвейерная печь для непрерывного потока',
      short: 'Туннельная печь массой 1100 кг с раздельным контролем нагрева.',
      full: 'Регулируемая скорость ленты и многослойная изоляция обеспечивают стабильный пропек.',
      hl: ['Раздельная настройка верха и низа', 'Экономичный расход газа', 'Надёжная промышленная конструкция'],
    },
  },
  'shateryar-rectangular-3in1': {
    ar: {
      name: 'فرادة العجين المستطيلة شاطريار ٣ في ١',
      tagline: 'فرد وتقطيع مستطيل وضبط وزن العجين لللافاش',
      short: 'فرادة شاطريار مستطيلة ٣ في ١ متوافقة مع الأفران الدوارة والنفقية.',
      full: 'تقوم بفرد وتقطيع اللافاش المستطيل بدقة وتقليل الهدر إلى أدنى حد.',
      hl: ['فرد وقص مستطيل متزامن', 'ضبط دقيق للسمك والوزن', 'توافق تام مع الأفران الدوارة والخطية'],
    },
    tr: {
      name: 'Şateryar Dikdörtgen 3’ü 1 Arada Hamur Açıcı',
      tagline: 'Dikdörtgen lavaş için açma, kesme ve gramaj ayarı',
      short: 'Döner ve tünel fırınlarla uyumlu dikdörtgen kesim Şateryar makinesi.',
      full: 'Dikdörtgen lavaş hamurunu eşit kalınlıkta açar, keser ve firesiz aktarır.',
      hl: ['Senkronize dikdörtgen kesim ve açma', 'Hassas kalınlık ve gramaj kontrolü', 'Tüm fırın tipleriyle uyumlu'],
    },
    ru: {
      name: 'Прямоугольная тестораскатка Шатерьяр 3-в-1',
      tagline: 'Раскатка, прямоугольная резка и контроль веса для лаваша',
      short: 'Машина 3-в-1 для прямоугольного лаваша, совместимая с печами.',
      full: 'Формирует ровный прямоугольный пласт теста с минимальными отходами.',
      hl: ['Синхронная прямоугольная резка', 'Точная настройка толщины и веса', 'Совместимость с ротационными и линейными печами'],
    },
  },
  'lavash-robot-set': {
    ar: {
      name: 'مجموعة اللافاش الروبوتية (الخبز المستطيل)',
      tagline: 'دمج الفرادة مع روبوت الشاطر والفرن لتقليل التدخل اليدوي',
      short: 'خط آلي متكامل يجمع الفرادة وروبوت الضرب والفرن الدوار.',
      full: 'يرفع الإنتاجية والنظافة الصحية في إنتاج اللافاش المستطيل بأقل عدد من العمال.',
      hl: ['أتمتة كاملة من الفرد حتى الخَبز', 'تحكم إلكتروني متناغم', 'تقليل الاعتماد على العمالة'],
    },
    tr: {
      name: 'Robotlu Lavaş Üretim Seti (Dikdörtgen)',
      tagline: 'Hamur açıcı, şater robotu ve fırını birleştiren tam otomatik hat',
      short: 'El değmeden dikdörtgen lavaş üretimi için robotik hat seti.',
      full: 'Üretim hızını ve hijyeni artırırken personel ihtiyacını en aza indirir.',
      hl: ['Açmadan pişirmeye tam otomasyon', 'Senkronize elektronik kontrol', 'Düşük işçilik gereksinimi'],
    },
    ru: {
      name: 'Роботизированный комплекс для лаваша',
      tagline: 'Интеграция раскатки, робота-пекаря и печи',
      short: 'Автоматическая линия для прямоугольного лаваша с роботом-укладчиком.',
      full: 'Повышает производительность и санитарию за счёт исключения ручной перекладки.',
      hl: ['Полная автоматизация цикла', 'Синхронизированное управление', 'Минимальный штат операторов'],
    },
  },
  'barbari-sangak-injector': {
    ar: {
      name: 'آلة حقن عجين البربري والسنغك',
      tagline: 'ضخ وتوزيع العجين بانتظام على السير الشبكي',
      short: 'وحدة بوزن ٧٥ كجم لحقن العجين بدقة بمحرك ٠.٧٥ كيلوواط.',
      full: 'توفر تغذية منتظمة للعجين على السطح الشبكي لأفران البربري والسنغك.',
      hl: ['توزيع متجانس للعجين', 'هيكل مطلي حرارياً', 'محرك ٠.٧٥ كيلوواط موفر للطاقة'],
    },
    tr: {
      name: 'Barbari ve Sengak Hamur Enjektörü',
      tagline: 'Tel bant üzerine düzenli hamur besleme ünitesi',
      short: '75 kg ağırlığında, 0,75 kW motorlu hassas hamur enjeksiyon ünitesi.',
      full: 'Barbari ve sengak tünel fırınlarının bant sistemine eşit miktarda hamur besler.',
      hl: ['Eşit ve kontrollü hamur besleme', 'Fırın boyalı dayanıklı gövde', '0,75 kW ekonomik motor'],
    },
    ru: {
      name: 'Инъектор теста для барбари и сангака',
      tagline: 'Равномерная подача теста на сетчатый конвейер',
      short: 'Компактный дозатор массой 75 кг с двигателем 0,75 кВт.',
      full: 'Обеспечивает стабильную укладку теста на под туннельных печей.',
      hl: ['Точная дозировка подачи', 'Термостойкая порошковая окраска', 'Экономичный привод 0,75 кВт'],
    },
  },
  'standard-rectangular-sheeter-linear': {
    ar: {
      name: 'فرادة عجين مستطيلة قياسية (للأفران النفقية الخطية)',
      tagline: 'فرادة اقتصادية وموثوقة للخطوط النفقية المستقيمة',
      short: 'فرادة مستطيلة متوافقة مع الأفران النفقية الخطية.',
      full: 'خيار عملي واقتصادي لتجهيز العجين المستطيل قبل دخوله النفق الحراري.',
      hl: ['تشغيل مستقر وسهل الصيانة', 'ضبط سلس لسمك العجين', 'هيكل متين مطلي حرارياً'],
    },
    tr: {
      name: 'Standart Dikdörtgen Hamur Açıcı (Doğrusal Tünel)',
      tagline: 'Doğrusal tünel fırınlar için ekonomik ve sağlam açıcı',
      short: 'Doğrusal tünel hatlarıyla uyumlu standart dikdörtgen hamur açıcı.',
      full: 'Tünel fırın öncesi dikdörtgen hamur şekillendirme için pratik ve uzun ömürlü çözüm.',
      hl: ['Kararlı çalışma ve kolay bakım', 'Hassas kalınlık ayarı', 'Dayanıklı elektrostatik boyalı gövde'],
    },
    ru: {
      name: 'Стандартная прямоугольная раскатка (для линейных печей)',
      tagline: 'Надёжная базовая модель для линейных туннельных линий',
      short: 'Практичная прямоугольная тестораскатка для линейных печей.',
      full: 'Обеспечивает равномерную толщину прямоугольной заготовки перед подачей в тоннель.',
      hl: ['Стабильная работа и простое ТО', 'Плавная регулировка зазора валков', 'Прочный окрашенный корпус'],
    },
  },
  'standard-round-sheeter-linear': {
    ar: {
      name: 'فرادة عجين دائرية قياسية (للأفران النفقية الخطية)',
      tagline: 'فرادة اقتصادية لتشكيل الأقراص الدائرية في الخطوط الخطية',
      short: 'فرادة دائرية مصممة للأفران النفقية المستقيمة.',
      full: 'تقدم قصاً دائرياً متجانساً لخبز التافتون واللافاش على الخطوط الخطية.',
      hl: ['قص دائري متناسق', 'توفير في المساحة والطاقة', 'متانة صناعية عالية'],
    },
    tr: {
      name: 'Standart Yuvarlak Hamur Açıcı (Doğrusal Tünel)',
      tagline: 'Doğrusal tünel fırınlar için yuvarlak kesim hamur açıcı',
      short: 'Doğrusal hatlar için standart yuvarlak hamur açma makinesi.',
      full: 'Tafton ve yuvarlak lavaş üretimi için dengeli yuvarlak kesim sağlar.',
      hl: ['Homojen yuvarlak kesim', 'Kompakt ve enerji tasarruflu', 'Uzun ömürlü mekanik yapı'],
    },
    ru: {
      name: 'Стандартная круглая раскатка (для линейных печей)',
      tagline: 'Экономичная модель для круглого теста на линейных печах',
      short: 'Круглая тестораскатка для линейных туннельных линий.',
      full: 'Формирует ровные круглые лепёшки тафтуна и лаваша.',
      hl: ['Ровная круглая вырубка', 'Компактные габариты', 'Высокая механическая надёжность'],
    },
  },
  'standard-rectangular-sheeter-rotary': {
    ar: {
      name: 'فرادة عجين مستطيلة قياسية (للأفران الدوارة)',
      tagline: 'بوزن ٢٨٦ كجم ومحرك ١.١ كيلوواط متوافقة مع الروتاري',
      short: 'فرادة مستطيلة مصممة خصيصاً للأفران الدوارة (روتاري).',
      full: 'تعمل بكهرباء ٢٢٠ فولت مع قابلية النقل بالرافعة وتغذية سلسة للفرن الدوار.',
      hl: ['كهرباء أحادية الطور ٢٢٠ فولت', 'تغذية متوافقة مع سرعة الروتاري', 'قابلة للنقل بالرافعة'],
    },
    tr: {
      name: 'Standart Dikdörtgen Hamur Açıcı (Rotary Uyumlu)',
      tagline: '286 kg gövde ve 1,1 kW motor ile döner fırınlara uyumlu',
      short: 'Döner (rotary) fırınlar için özel dikdörtgen hamur açıcı.',
      full: '220V elektrikle çalışan, vinçle taşınabilen sağlam ve verimli açıcı.',
      hl: ['220V tek faz çalışma', 'Rotary fırın hızıyla senkron', 'Vinçle kolay taşıma'],
    },
    ru: {
      name: 'Стандартная прямоугольная раскатка (для ротационных печей)',
      tagline: 'Масса 286 кг, двигатель 1,1 кВт, совместимость с ротацией',
      short: 'Прямоугольная раскатка, адаптированная для ротационных печей.',
      full: 'Питание 220 В, удобная транспортировка краном и точная подача на под.',
      hl: ['Однофазное питание 220 В', 'Синхронизация с ротационной печью', 'Подъёмные проушины для крана'],
    },
  },
  'standard-round-sheeter-rotary': {
    ar: {
      name: 'فرادة عجين دائرية قياسية (للأفران الدوارة)',
      tagline: 'بوزن ٢٨٦ كجم ومحرك ١.٥ كيلوواط لقص وضبط وزن العجين الدائري',
      short: 'فرادة دائرية قياسية مخصصة للأفران التونلية الدوارة.',
      full: 'تجمع بين فرد العجين الدائري وضبط الوزن والقص بكفاءة عالية.',
      hl: ['فرد وقص وضبط وزن متكامل', 'محرك ١.٥ كيلوواط على ٢٢٠ فولت', 'مناسبة للأفران الدوارة'],
    },
    tr: {
      name: 'Standart Yuvarlak Hamur Açıcı (Rotary Uyumlu)',
      tagline: '286 kg gövde, 1,5 kW motor ile yuvarlak kesim ve gramaj ayarı',
      short: 'Döner tünel fırınlar için standart yuvarlak hamur açıcı.',
      full: 'Hamur açma, gramaj ayarı ve yuvarlak kesimi tek ünitede sunar.',
      hl: ['Açma, kesme ve gramaj kontrolü', '1,5 kW motor / 220V besleme', 'Döner fırınlarla tam uyumlu'],
    },
    ru: {
      name: 'Стандартная круглая раскатка (для ротационных печей)',
      tagline: 'Масса 286 кг, привод 1,5 кВт для круглого теста',
      short: 'Стандартная круглая тестораскатка для ротационных печей.',
      full: 'Выполняет раскатку, настройку веса и круглую резку тестовой заготовки.',
      hl: ['Раскатка, резка и контроль веса', 'Двигатель 1,5 кВт, 220 В', 'Адаптирована под ротационные печи'],
    },
  },
  'rotary-bakery-turntable': {
    ar: {
      name: 'طاولة دوارة لتنظيم وتبريد الخبز',
      tagline: 'هيكل ستانلس ستيل مضاد للصدأ بوزن ٥٦ كجم',
      short: 'طاولة دوارة من الستانلس ستيل لتنظيم وتبريد الخبز الخارج من الفرن.',
      full: 'تحافظ على ترتيب ونظافة الخبز الساخن وتسمح بخروج البخار قبل التعبئة.',
      hl: ['هيكل من الفولاذ المقاوم للصدأ', 'محرك مخفض ٠.١٨ كيلوواط على ٢٢٠ فولت', 'تسهيل التبريد والتغليف'],
    },
    tr: {
      name: 'Döner Ekmek Soğutma ve Toplama Masası',
      tagline: '56 kg paslanmaz çelik gövdeli düzenli çıkış masası',
      short: 'Fırından çıkan ekmekleri düzenleyen ve soğutan paslanmaz döner masa.',
      full: 'Sıcak ekmeklerin buharını atarak düzenli biçimde toplanmasını sağlar.',
      hl: ['Paslanmaz çelik hijyenik gövde', '0,18 kW ekonomik redüktör', 'Kolay soğutma ve paketleme'],
    },
    ru: {
      name: 'Поворотный стол для приёма и охлаждения хлеба',
      tagline: 'Корпус из нержавеющей стали массой 56 кг',
      short: 'Нержавеющий поворотный стол для приёма готовой продукции из печи.',
      full: 'Обеспечивает аккуратное распределение и охлаждение горячего хлеба перед упаковкой.',
      hl: ['Пищевая нержавеющая сталь', 'Мотор-редуктор 0,18 кВт, 220 В', 'Удобное охлаждение и сбор'],
    },
  },
  'bread-stacking-machine': {
    ar: {
      name: 'آلة تصنيف وتكديس الخبز الأوتوماتيكية',
      tagline: 'عدّ وترتيب آلي للأرغفة عند مخرج خط الإنتاج',
      short: 'وحدة أوتوماتيكية لتجميع وتكديس الخبز المسطح بعد الخَبز.',
      full: 'تقلل التكدس اليدوي عند نهاية الخط وتجهز الرزم للتغليف أو التسليم بسرعة.',
      hl: ['تنظيم آلي لأعداد الأرغفة', 'متوافقة مع خطوط اللافاش والتافتون', 'تحسين سرعة التغليف'],
    },
    tr: {
      name: 'Otomatik Ekmek İstifleme Makinesi',
      tagline: 'Hat çıkışında ekmekleri otomatik sayma ve istifleme',
      short: 'Pişmiş lavaş ve tafton ekmeklerini otomatik düzenleyen istifleme ünitesi.',
      full: 'Paketleme öncesi iş gücünü azaltır ve hijyenik istifleme sağlar.',
      hl: ['Otomatik adet sayma ve istifleme', 'Lavaş ve tafton hatlarıyla uyumlu', 'Hızlı paketleme hazırlığı'],
    },
    ru: {
      name: 'Автоматический укладчик (штабелёр) хлеба',
      tagline: 'Автоматический подсчёт и укладка готовых лепёшек в стопки',
      short: 'Устройство для аккуратной стопки лаваша и тафтуна на выходе линии.',
      full: 'Ускоряет подготовку к упаковке и снижает ручной труд на приёмке.',
      hl: ['Автоматический счёт и укладка', 'Совместимость с линиями лаваша', 'Повышение гигиены упаковки'],
    },
  },
  'sesame-sprinkler': {
    ar: {
      name: 'رشاش السمسم الأوتوماتيكي',
      tagline: 'توزيع متجانس للسمسم على عجين البربري والسنغك',
      short: 'وحدة رش سمسم متصلة بخط الإنتاج لتقليل الهدر وتوحيد الشكل.',
      full: 'تضمن تغطية متساوية بالسمسم على سطح العجين قبل دخوله الفرن النفقي.',
      hl: ['توزيع منتظم دون هدر', 'تركيب سهل على خط البربري', 'نظافة وسهولة تعبئة الخزان'],
    },
    tr: {
      name: 'Otomatik Susam Serpme Makinesi',
      tagline: 'Barbari ve sengak hamuru üzerine homojen susam dağılımı',
      short: 'Tünel hat öncesi otomatik ve firesiz susam serpme ünitesi.',
      full: 'Hamur yüzeyine eşit miktarda susam serperek ürün görünümünü standartlaştırır.',
      hl: ['Firesiz homojen dağılım', 'Barbari hattına kolay entegrasyon', 'Kolay temizlenen paslanmaz hazne'],
    },
    ru: {
      name: 'Автоматический посыпатель кунжутом',
      tagline: 'Равномерное нанесение кунжута на тесто перед выпечкой',
      short: 'Навесной дозатор кунжута для линий барбари и сангака.',
      full: 'Обеспечивает аккуратное покрытие поверхности теста с минимальным расходом сырья.',
      hl: ['Равномерное дозирование без потерь', 'Простая интеграция в линию', 'Гигиеничный бункер'],
    },
  },
  'dough-cutting-system': {
    ar: {
      name: 'نظام تقطيع وتقسيم العجين',
      tagline: 'تقطيع دقيق للعجين وفق المقاس المطلوب قبل الفرد أو الخَبز',
      short: 'وحدة تقطيع ميكانيكية لضبط أبعاد وأوزان قطع العجين.',
      full: 'توفر قصاً نظيفاً ومتساوياً لرفع تناسق الأرغفة وتقليل الفاقد.',
      hl: ['قص نظيف ودقيق', 'قابلية ضبط الأبعاد', 'متوافق مع الخطوط الآلية'],
    },
    tr: {
      name: 'Otomatik Hamur Kesme Sistemi',
      tagline: 'Pişirme öncesi hassas ölçü ve gramaj kesimi',
      short: 'Hamuru istenen ölçüde ve eşit gramajda kesen endüstriyel sistem.',
      full: 'Temiz kesim yüzeyi ile ekmek boyutlarını standartlaştırır.',
      hl: ['Hassas ve temiz kesim', 'Ayarlanabilir kesim ölçüsü', 'Otomatik hatlarla tam uyum'],
    },
    ru: {
      name: 'Система резки и деления теста',
      tagline: 'Точная нарезка тестового пласта по заданному формату',
      short: 'Узел механической резки для стандартизации размера и веса.',
      full: 'Обеспечивает ровный срез и снижает отходы теста на поточной линии.',
      hl: ['Чистый и точный срез', 'Регулировка формата резки', 'Интеграция в автоматические линии'],
    },
  },
};

for (const [slug, langs] of Object.entries(REMAINING_PRODUCT_SUMMARIES)) {
  PRODUCT_LOCALES[slug] = {
    ar: {
      name: langs.ar.name,
      tagline: langs.ar.tagline,
      shortDescription: langs.ar.short,
      fullDescription: langs.ar.full,
      highlights: langs.ar.hl,
    },
    tr: {
      name: langs.tr.name,
      tagline: langs.tr.tagline,
      shortDescription: langs.tr.short,
      fullDescription: langs.tr.full,
      highlights: langs.tr.hl,
    },
    ru: {
      name: langs.ru.name,
      tagline: langs.ru.tagline,
      shortDescription: langs.ru.short,
      fullDescription: langs.ru.full,
      highlights: langs.ru.hl,
    },
  };
}

export interface ArticleLocaleOverride {
  category: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
}

export const ARTICLE_ISO_DATES: Record<string, string> = {
  'article-10772': '2025-08-23',
  'article-2247': '2025-08-27',
  'article-1648': '2025-08-26',
  'article-9690': '2025-08-09',
  'article-1116': '2025-08-26',
  'article-8542': '2025-07-28',
};

export const ARTICLE_LOCALES: Record<
  string,
  Record<NonCoreLang, ArticleLocaleOverride>
> = {
  'article-10772': {
    ar: {
      category: 'الجودة والتغذية',
      title: 'فوائد خبز البربري الصحية: ٥ حقائق أساسية',
      excerpt: 'خبز البربري المخمر طبيعياً والمغطى بالسمسم يمنح طاقة مستدامة وأليافاً ومعادن مفيدة عند خَبزه بحرارة غير مباشرة.',
      paragraphs: [
        'يُعد خبز البربري من أشهر أنواع الخبز التقليدي، وتعتمد قيمته الغذائية على جودة الدقيق ومدة التخمير الطبيعي وتوازن حرارة الفرن.',
        'في الأفران النفقية الحديثة ذات الحرارة غير المباشرة، يتم طهي الرغيف بشكل متساوٍ دون احتراق السطح أو بقاء اللب نيئاً.',
        'إضافة السمسم ترفع محتوى الكالسيوم والدهون الصحية، بينما يساهم التخمير الكامل في تسهيل امتصاص المعادن.',
      ],
    },
    tr: {
      category: 'Beslenme ve Kalite',
      title: 'Barbari Ekmeğinin Sağlığa 5 Temel Faydası',
      excerpt: 'Doğru fermente edilmiş ve susamla zenginleştirilmiş barbari ekmeği, dolaylı fırınlarda piştiğinde besin değerini korur.',
      paragraphs: [
        'Barbari, altın rengi kabuğu ve yumuşak iç dokusuyla sevilen geleneksel bir ekmektir; besin değeri un kalitesi ve doğal fermantasyona bağlıdır.',
        'Modern dolaylı ısıtmalı tünel fırınlarda alt ve üst ısı dengeli dağılır, yanma olmadan tam pişirme sağlanır.',
        'Susam ilavesi kalsiyum ve sağlıklı yağlar kazandırırken tam fermantasyon minerallerin emilimini artırır.',
      ],
    },
    ru: {
      category: 'Качество и польза',
      title: '5 полезных свойств хлеба барбари',
      excerpt: 'Правильно ферментированный барбари с кунжутом при выпечке в современных печах косвенного нагрева сохраняет максимум пользы.',
      paragraphs: [
        'Барбари ценится за хрустящую золотистую корочку и нежный мякиш; его пищевая ценность напрямую зависит от муки, ферментации и термопрофиля.',
        'В современных туннельных печах косвенного нагрева тепло распределяется равномерно без подгорания и сырой середины.',
        'Посыпка кунжутом обогащает хлеб кальцием, а полноценное брожение улучшает усвоение минералов.',
      ],
    },
  },
  'article-2247': {
    ar: {
      category: 'علوم العجين',
      title: 'أنواع محسنات العجين وطريقة استخدامها الصحيحة',
      excerpt: 'فهم دور الإنزيمات والمستحلبات ومثبتات الرطوبة في تحسين حجم الرغيف وطراوته في المخابز التجارية.',
      paragraphs: [
        'تُستخدم محسنات العجين الغذائية لتعويض تذبذب جودة الدقيق وتوحيد قوام الخبز في المخابز الصناعية.',
        'تشمل المجموعات الرئيسية إنزيمات الأميلاز والمستحلبات وحمض الأسكوربيك لتقوية شبكة الجلوتين وتحمل الفرد الآلي.',
        'يجب وزن الجرعة بدقة (٠.٣٪ إلى ١٪ من وزن الدقيق) وخلطها جيداً مع الدقيق الجاف قبل إضافة الماء.',
      ],
    },
    tr: {
      category: 'Hamur Bilimi',
      title: 'Hamur Geliştirici Türleri ve Doğru Kullanımı',
      excerpt: 'Enzimler, emülgatörler ve nem dengeleyicilerin ekmek hacmi ve tazeliği üzerindeki rolü.',
      paragraphs: [
        'Hamur geliştiriciler, un kalitesindeki dalgalanmaları dengelemek ve standart doku elde etmek için kullanılır.',
        'Amilaz enzimleri, emülgatörler ve askorbik asit otomatik hamur açıcılarda hamurun yırtılmasını önler.',
        'Genellikle un ağırlığının %0,3–1’i oranında kuru unla homojen karıştırılmalıdır.',
      ],
    },
    ru: {
      category: 'Технология теста',
      title: 'Виды улучшителей теста и правила их применения',
      excerpt: 'Роль ферментов, эмульгаторов и стабилизаторов влаги для объёма и мягкости хлеба.',
      paragraphs: [
        'Улучшители теста компенсируют колебания качества муки и стабилизируют структуру мякиша на поточных линиях.',
        'Амилаза, эмульгаторы и аскорбиновая кислота укрепляют клейковину при прохождении через автоматические раскатки.',
        'Точная дозировка (0,3–1% от массы муки) тщательно смешивается с сухой мукой до внесения воды.',
      ],
    },
  },
  'article-1648': {
    ar: {
      category: 'حل مشكلات الخَبز',
      title: 'أسباب قساوة الخبز وطرق الوقاية العملية',
      excerpt: 'تحديد أسباب جفاف الخبز بسرعة: نسبة الترطيب، زمن المكوث في الفرن، حرارة الغرفة وطريقة التبريد.',
      paragraphs: [
        'تُعد قساوة الخبز بعد الخروج من الفرن من أكثر التحديات شيوعاً، وسببها الرئيسي تبخر الرطوبة المفرط عند انخفاض الحرارة وطول زمن الخَبز.',
        'يساهم العزل الحراري المزدوج بالطوب الحراري في ثبات حرارة الفرن وطهي الخبز بسرعة مع احتفاظه بالرطوبة.',
        'كما يساعد تهوية الخبز على الطاولة الدوارة قبل التعبئة في إبقاء اللب طرياً لساعات.',
      ],
    },
    tr: {
      category: 'Pişirme Sorunları',
      title: 'Ekmek Neden Sertleşir? Pratik Önleme Rehberi',
      excerpt: 'Sert ve çabuk bayatlayan ekmeğin nedenleri: su oranı, fırın süresi, kabin sıcaklığı ve soğutma.',
      paragraphs: [
        'Pişirme sonrası hızlı sertleşme genellikle düşük fırın ısısında uzun süre pişirme nedeniyle aşırı nem kaybından kaynaklanır.',
        'Refrakter tuğla ve seramik yalıtım, sıcaklık düşüşlerini önleyerek ekmeğin nemini korur.',
        'Paketlemeden önce paslanmaz döner masada kısa süre buhar atımı tazeliği uzatır.',
      ],
    },
    ru: {
      category: 'Устранение дефектов',
      title: 'Почему хлеб черствеет и становится жёстким: решения',
      excerpt: 'Основные причины жёсткого хлеба: гидратация, время выпечки, температура камеры и охлаждение.',
      paragraphs: [
        'Быстрое огрубение хлеба чаще всего вызвано потерей влаги при низкой температуре и затянутом времени выпечки.',
        'Двойная теплоизоляция печи предотвращает просадку температуры, сохраняя мягкость мякиша.',
        'Краткое охлаждение на поворотном столе перед упаковкой продлевает свежесть изделий.',
      ],
    },
  },
  'article-9690': {
    ar: {
      category: 'دليل الاستثمار',
      title: 'الدليل الشامل لتأسيس مخبز تجاري حديث',
      excerpt: 'كل ما تحتاج معرفته قبل شراء معدات المخبز: اختيار الخط، تخطيط المساحة، المرافق والعائد الاستثماري.',
      paragraphs: [
        'يبقى تأسيس مخبز آلي من أكثر المشاريع الإنتاجية استقراراً بشرط مواءمة طاقة الخط مع مساحة المحل والطلب المحلي.',
        'للمساحات المحدودة، تحقق مجموعة الروتاري مع فرادة شاطريار ٣ في ١ أعلى إنتاجية بأقل عدد عمال.',
        'يقدم فريق الهندسة في باك أنديشان مخطط التوزيع وحساب المرافق مجاناً قبل الشراء.',
      ],
    },
    tr: {
      category: 'Yatırım Rehberi',
      title: 'Modern Ticari Fırın Kurma Rehberi',
      excerpt: 'Ekipman almadan önce değerlendirilmesi gerekenler: hat seçimi, alan planlaması ve yatırım getirisi.',
      paragraphs: [
        'Doğru kapasite ve alan planlamasıyla otomatik fırın kurmak en istikrarlı gıda yatırımlarından biridir.',
        'Kompakt dükkanlarda döner tünel fırın + Şateryar 3’ü 1 arada açıcı metrekare başına maksimum verim sağlar.',
        'Pakandishan mühendislik ekibi satın alma öncesi ücretsiz yerleşim ve tesisat planlaması sunar.',
      ],
    },
    ru: {
      category: 'Бизнес-руководство',
      title: 'Полное руководство по открытию современной пекарни',
      excerpt: 'Что учесть до покупки оборудования: выбор линии, планировка цеха, коммуникации и окупаемость.',
      paragraphs: [
        'Автоматизированная пекарня — устойчивый бизнес при правильном подборе производительности под площадь и спрос.',
        'Для компактных помещений ротационная печь с раскаткой Shateryar 3-в-1 даёт максимальный выход продукции.',
        'Инженеры Pakandishan бесплатно подготавливают схему расстановки и требования к коммуникациям.',
      ],
    },
  },
  'article-1116': {
    ar: {
      category: 'حل مشكلات الخَبز',
      title: 'منع جفاف الخبز داخل الفرن وضبط التوازن الحراري',
      excerpt: 'كيف يؤدي ضبط سرعة السير والترطيب وشعلة الموقد إلى إنتاج خبز طري وناضج في كل دورة.',
      paragraphs: [
        'يحدث الجفاف داخل الفرن غالباً عند انخفاض حرارة الغرفة واضطرار المشغل لإبطاء السير لاكتساب اللون.',
        'التسخين المسبق الجيد للطوب الحراري وضبط نسبة الهواء والوقود يغلقان المسام السطحية بسرعة لحفظ الرطوبة.',
      ],
    },
    tr: {
      category: 'Pişirme Sorunları',
      title: 'Fırında Ekmeğin Kurumasını Önleme ve Isı Dengesi',
      excerpt: 'Bant hızı, su oranı ve brülör alev ayarı ile her döngüde yumuşak ve tam pişmiş ekmek.',
      paragraphs: [
        'Kabin sıcaklığı düşük olduğunda renk almak için bant yavaşlatılır ve bu durum iç nemi buharlaştırır.',
        'Refrakter taşların ön ısıtması ve doğru hava-yakıt ayarı nemi içeride hapseder.',
      ],
    },
    ru: {
      category: 'Устранение дефектов',
      title: 'Как предотвратить пересыхание хлеба в печи',
      excerpt: 'Калибровка скорости конвейера, влажности теста и факела горелки для нежного мякиша.',
      paragraphs: [
        'Пересыхание возникает, когда при низкой температуре в камере замедляют ленту ради колера корки.',
        'Предварительный прогрев огнеупорного пода и настройка горелки быстро запечатывают влагу внутри.',
      ],
    },
  },
  'article-8542': {
    ar: {
      category: 'نصائح فنية',
      title: 'لماذا لا ينتفخ الخبز في الفرن؟ ٧ أسباب وحلول',
      excerpt: 'دور حرارة الماء وحيوية الخميرة وتخمير العجين والصدمة الحرارية الأولية في انتفاخ الخبز.',
      paragraphs: [
        'يحدث الانتفاخ الأولي في الثواني الأولى داخل الفرن عند تمدد غازات الخميرة بفعل الحرارة المضبوطة.',
        'الحفاظ على حرارة غرفة العجين (٢٤–٢٨ مئوية) وتجنب ضغط الأسطوانات المفرط يضمنان بنية خفيفة ومثالية.',
      ],
    },
    tr: {
      category: 'Teknik İpuçları',
      title: 'Ekmek Fırında Neden Kabarmaz? 7 Temel Neden ve Çözüm',
      excerpt: 'Su sıcaklığı, maya aktivitesi, ara dinlendirme ve ilk fırın şokunun kabarma üzerindeki etkisi.',
      paragraphs: [
        'İdeal fırın kabarması, mayanın ürettiği gazların ilk saniyelerde dengeli ısıyla genleşmesiyle oluşur.',
        '24–28°C hamur odası sıcaklığı ve aşırı merdane baskısından kaçınmak hafif ve gözenekli doku sağlar.',
      ],
    },
    ru: {
      category: 'Технические советы',
      title: 'Почему хлеб не поднимается в печи: 7 причин и решений',
      excerpt: 'Влияние температуры воды, активности дрожжей, расстойки и начального термоудара.',
      paragraphs: [
        'Подъём в первые секунды выпечки происходит за счёт расширения газов брожения под действием тепла.',
        'Поддержание 24–28 °C в тестомесильном цеху и щадящий зазор валков гарантируют воздушный мякиш.',
      ],
    },
  },
};

export const CERT_LOCALES: Record<
  string,
  Record<NonCoreLang, { year: string; title: string; description: string }>
> = {
  'national-std': {
    ar: {
      year: 'منذ ٢٠١١',
      title: 'علامة المواصفات الوطنية الإيرانية وبراءة اختراع الفرادة',
      description: 'أول شركة مصنّعة تحصل على ترخيص المواصفات الوطنية وبراءة اختراع لفرادة العجين الأوتوماتيكية.',
    },
    tr: {
      year: '2011’den Beri',
      title: 'İran Ulusal Standart Belgesi & Patent',
      description: 'Otomatik hamur açma makinesinde Ulusal Standart lisansı ve patent alan ilk üretici.',
    },
    ru: {
      year: 'С 2011 года',
      title: 'Национальный стандарт Ирана и патент',
      description: 'Первый производитель, получивший национальный стандарт и патент на автоматическую тестораскатку.',
    },
  },
  'ce-mark': {
    ar: {
      year: 'مطابقة أوروبية',
      title: 'شهادة السلامة الأوروبية (CE)',
      description: 'معتمدة لتصدير آلات الخبز إلى الاتحاد الأوروبي والمملكة المتحدة والأسواق الدولية.',
    },
    tr: {
      year: 'AB Uygunluğu',
      title: 'Avrupa Güvenlik Sertifikası (CE)',
      description: 'AB, Birleşik Krallık ve uluslararası ihracat için güvenlik ve uyumluluk onayı.',
    },
    ru: {
      year: 'Стандарт ЕС',
      title: 'Европейский сертификат соответствия (CE)',
      description: 'Подтверждение безопасности оборудования для поставок в ЕС и другие страны мира.',
    },
  },
  'iso-9001': {
    ar: {
      year: 'إدارة الجودة',
      title: 'نظام إدارة الجودة ISO 9001',
      description: 'نظام موثق لضبط الجودة من الفحص الأولي للفولاذ الغذائي حتى التسليم وما بعد البيع.',
    },
    tr: {
      year: 'Kalite Yönetimi',
      title: 'ISO 9001 Kalite Yönetim Sistemi',
      description: 'Hammadde girişinden sevkiyat ve servise kadar belgelenmiş kalite güvence süreçleri.',
    },
    ru: {
      year: 'Менеджмент качества',
      title: 'Сертификат качества ISO 9001',
      description: 'Сквозной контроль качества от входной проверки стали до сервисного сопровождения.',
    },
  },
  'top-industry': {
    ar: {
      year: '٢٠١١ – ٢٠١٧',
      title: 'الوحدة الصناعية النموذجية الوطنية و HSEE',
      description: 'حاصلة على تكريم الوحدة الصناعية النموذجية وأداء HSEE الإيجابي والريادة الصناعية.',
    },
    tr: {
      year: '2011 – 2017',
      title: 'Ulusal Örnek Sanayi Kuruluşu ve HSEE Ödülleri',
      description: 'Ulusal Örnek Sanayi Birimi, HSEE başarısı ve Yılın Girişimcisi ödülleri.',
    },
    ru: {
      year: '2011 – 2017',
      title: 'Образцовое промышленное предприятие и HSEE',
      description: 'Награды за промышленное лидерство, культуру безопасности HSEE и качество продукции.',
    },
  },
};

export const AFTER_SALES_LOCALES: Record<
  string,
  Record<NonCoreLang, { title: string; description: string }>
> = {
  warranty: {
    ar: {
      title: 'ضمان ذهبي ١٢ إلى ٢٤ شهراً',
      description: 'تغطية شاملة لعيوب التصنيع والأعطال الفنية مع زيارات دورية من فريق الخبراء.',
    },
    tr: {
      title: '12–24 Ay Altın Garanti',
      description: 'Üretim ve teknik arızalara karşı kapsamlı garanti ve uzman teknisyenlerce periyodik kontrol.',
    },
    ru: {
      title: 'Золотая гарантия 12–24 месяца',
      description: 'Полное гарантийное покрытие производственных дефектов и плановые выезды инженеров.',
    },
  },
  'spare-parts': {
    ar: {
      title: 'مستودع قطع الغيار الأصلية الجاهز',
      description: 'يتم تأمين وتخزين قطع الغيار الأصلية قبل إنتاج كل موديل جديد لضمان التوريد الفوري.',
    },
    tr: {
      title: 'Hazır Orijinal Yedek Parça Deposu',
      description: 'Her yeni model üretime girmeden önce orijinal yedek parçaları merkez depoda stoklanır.',
    },
    ru: {
      title: 'Склад оригинальных запчастей',
      description: 'Комплектующие формируются на складе ещё до начала серийного выпуска каждой новой модели.',
    },
  },
  training: {
    ar: {
      title: 'مركز تدريب باك أنديشان والتركيب الميداني',
      description: 'يتولى فنيون مدربون في مصنع أرومية تركيب الخط وتشغيله وتدريب الطاقم في موقعكم.',
    },
    tr: {
      title: 'Eğitim Merkezi & Yerinde Kurulum',
      description: 'Urmiye Eğitim Merkezi’nde yetişen teknisyenler kurulumu yapar ve operatörleri eğitir.',
    },
    ru: {
      title: 'Учебный центр и монтаж на объекте',
      description: 'Сертифицированные специалисты завода в Урмии выполняют пусконаладку и обучают персонал.',
    },
  },
  'support-247': {
    ar: {
      title: 'دعم فني وهندسي على مدار الساعة',
      description: 'استشارة فورية لحل الأعطال وضمان استمرارية العمل في المخابز الحضرية والمصانع.',
    },
    tr: {
      title: '7/24 Teknik ve Mühendislik Desteği',
      description: 'Duruş süresini en aza indirmek için hızlı arıza teşhisi ve uzaktan/yerinde destek.',
    },
    ru: {
      title: 'Круглосуточная техподдержка 24/7',
      description: 'Оперативная диагностика и помощь инженеров для бесперебойной работы пекарни.',
    },
  },
};

export const OFFICE_LOCALES: Record<
  string,
  Record<NonCoreLang, { city: string; role: string; address: string; extension: string }>
> = {
  'urmia-hq': {
    ar: {
      city: 'أرومية — المصنع المركزي',
      role: 'المقر الرئيسي وخطوط الإنتاج (١٣٬٠٠٠ م²)',
      address: 'أذربيجان الغربية، أرومية، كم ٣٥ طريق سلماس، المدينة الصناعية رقم ٣، بوليفار تلاشغران الشمالي',
      extension: 'مبيعات المصنع والاستشارات',
    },
    tr: {
      city: 'Urmiye — Merkez Fabrika',
      role: 'Genel Merkez ve Üretim Tesisi (13.000 m²)',
      address: 'Batı Azerbaycan, Urmiye, Salmas Yolu 35. km, 3. Organize Sanayi Bölgesi, Kuzey Talaşgaran Bulvarı',
      extension: 'Fabrika Satış ve Danışmanlık',
    },
    ru: {
      city: 'Урмия — Центральный завод',
      role: 'Штаб-квартира и производство (13 000 м²)',
      address: 'Западный Азербайджан, Урмия, 35-й км трассы Салмас, Промзона №3, бульвар Северный Талашгаран',
      extension: 'Отдел продаж завода',
    },
  },
  tehran: {
    ar: {
      city: 'طهران — مكتب المبيعات',
      role: 'مكتب مبيعات العاصمة والتنسيق',
      address: 'طهران، سهروردي، تقاطع ملك، مقابل تركمانستان، مبنى ١٨، الطابق ٢، الوحدة ٤',
      extension: 'تحويلة ٣٠٠',
    },
    tr: {
      city: 'Tahran — Satış Ofisi',
      role: 'Başkent Satış ve Koordinasyon Ofisi',
      address: 'Tahran, Sohrevardi, Se-Rah Malek, Türkmenistan karşısı, No: 18, Kat: 2, Daire: 4',
      extension: 'Dahili 300',
    },
    ru: {
      city: 'Тегеран — Офис продаж',
      role: 'Столичный офис продаж и координации',
      address: 'Тегеран, Сохраварди, перекрёсток Малек, напротив Туркменистана, д. 18, 2 этаж, офис 4',
      extension: 'Доб. 300',
    },
  },
  tabriz: {
    ar: {
      city: 'تبريز — مكتب المبيعات',
      role: 'المكتب الإقليمي لشمال غرب البلاد',
      address: 'تبريز، تقاطع آبرسان، بجانب الجسر العلوي، كوي مهرغان ٣، مبنى ديبا، الطابق ٢',
      extension: 'تحويلة ٢٠٠ و ٢٠١',
    },
    tr: {
      city: 'Tebriz — Satış Ofisi',
      role: 'Kuzeybatı Bölge Satış Ofisi',
      address: 'Tebriz, Abresan Kavşağı, Üst Geçit yanı, Mehregan 3, Diba Binası, Kat: 2',
      extension: 'Dahili 200 & 201',
    },
    ru: {
      city: 'Тебриз — Офис продаж',
      role: 'Региональный офис северо-запада',
      address: 'Тебриз, перекрёсток Абресан, у путепровода, Мехреган 3, здание Диба, 2 этаж',
      extension: 'Доб. 200 и 201',
    },
  },
};

export const EXPORT_REGION_LOCALES: Record<
  string,
  Record<NonCoreLang, { regionName: string; countries: string[] }>
> = {
  'middle-east': {
    ar: {
      regionName: 'الشرق الأوسط والخليج',
      countries: ['العراق', 'الإمارات', 'عُمان', 'قطر', 'الكويت', 'لبنان', 'سوريا', 'تركيا'],
    },
    tr: {
      regionName: 'Orta Doğu ve Körfez',
      countries: ['Irak', 'BAE', 'Umman', 'Katar', 'Kuveyt', 'Lübnan', 'Suriye', 'Türkiye'],
    },
    ru: {
      regionName: 'Ближний Восток и Залив',
      countries: ['Ирак', 'ОАЭ', 'Оман', 'Катар', 'Кувейт', 'Ливан', 'Сирия', 'Турция'],
    },
  },
  europe: {
    ar: {
      regionName: 'أوروبا والمملكة المتحدة',
      countries: ['ألمانيا', 'المملكة المتحدة', 'سويسرا', 'السويد', 'النرويج', 'الدنمارك', 'فنلندا', 'بلجيكا', 'اليونان', 'قبرص'],
    },
    tr: {
      regionName: 'Avrupa ve Birleşik Krallık',
      countries: ['Almanya', 'Birleşik Krallık', 'İsviçre', 'İsveç', 'Norveç', 'Danimarka', 'Finlandiya', 'Belçika', 'Yunanistan', 'Kıbrıs'],
    },
    ru: {
      regionName: 'Европа и Великобритания',
      countries: ['Германия', 'Великобритания', 'Швейцария', 'Швеция', 'Норвегия', 'Дания', 'Финляндия', 'Бельгия', 'Греция', 'Кипр'],
    },
  },
  eurasia: {
    ar: {
      regionName: 'أوراسيا وآسيا الوسطى',
      countries: ['روسيا', 'أوكرانيا', 'بيلاروسيا', 'أذربيجان', 'جورجيا', 'كازاخستان', 'أوزبكستان', 'تركمانستان'],
    },
    tr: {
      regionName: 'Avrasya ve Orta Asya',
      countries: ['Rusya', 'Ukrayna', 'Belarus', 'Azerbaycan', 'Gürcistan', 'Kazakistan', 'Özbekistan', 'Türkmenistan'],
    },
    ru: {
      regionName: 'Евразия и Центральная Азия',
      countries: ['Россия', 'Украина', 'Беларусь', 'Азербайджан', 'Грузия', 'Казахстан', 'Узбекистан', 'Туркменистан'],
    },
  },
  global: {
    ar: {
      regionName: 'أمريكا الشمالية وآسيا والمحيط الهادئ',
      countries: ['الولايات المتحدة', 'كندا', 'أستراليا', 'اليابان', 'الهند'],
    },
    tr: {
      regionName: 'Kuzey Amerika & Asya-Pasifik',
      countries: ['ABD', 'Kanada', 'Avustralya', 'Japonya', 'Hindistan'],
    },
    ru: {
      regionName: 'Северная Америка и АТР',
      countries: ['США', 'Канада', 'Австралия', 'Япония', 'Индия'],
    },
  },
};

export function formatLocalizedDate(
  dateFa: string,
  slug: string,
  lang: Language
): string {
  if (lang === 'fa') return dateFa;
  const iso = ARTICLE_ISO_DATES[slug];
  if (!iso) return dateFa;
  const d = new Date(`${iso}T00:00:00Z`);
  const localeMap: Record<Language, string> = {
    fa: 'fa-IR',
    en: 'en-US',
    ar: 'ar-EG',
    tr: 'tr-TR',
    ru: 'ru-RU',
    ku: 'ckb',
  };
  return new Intl.DateTimeFormat(localeMap[lang] ?? 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(d);
}
