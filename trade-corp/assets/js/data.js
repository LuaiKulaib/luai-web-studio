/* =========================================================
   data.js — مجموعة السعيد للتجارة والتبريد (B2B Trade & Cold Chain)
   ========================================================= */
'use strict';

const TRADE_CONFIG = {
  whatsappNumber: '967782259937',
  email: 'sales@alsaeed-group.ye',
  agenciesEmail: 'agencies@alsaeed-group.ye',
  tendersEmail: 'tenders@alsaeed-group.ye',
  companyNameAr: 'السعيد',
  companyFullAr: 'مجموعة السعيد للتجارة والتبريد',
  companyNameEn: 'Al-Saeed',
  companyFullEn: 'Al-Saeed Trade & Cold Chain Corp.',
  foundedYear: '1979',
  phone: '0782259937',
  headOfficePhone: '01-442810',
  regionalOffices: [
    {
      city: 'صنعاء',
      title: 'المركز الرئيسي والإدارة العامة',
      address: 'المنطقة الصناعية — شارع تعز، صنعاء',
      phone: '01-442810',
      email: 'sales@alsaeed-group.ye',
    },
    {
      city: 'عدن',
      title: 'بوابة الاستيراد الجنوبية',
      address: 'المنطقة الحرة — المنصورة، عدن',
      phone: '02-345920',
      email: 'aden@alsaeed-group.ye',
    },
    {
      city: 'الحديدة',
      title: 'محطة الميناء الغربي والتبريد',
      address: 'طريق الميناء التجاري، الحديدة',
      phone: '03-218740',
      email: 'hodeidah@alsaeed-group.ye',
    },
    {
      city: 'تعز',
      title: 'مركز التوزيع للقطاع الأوسط',
      address: 'الحوبان — الطريق التجاري، تعز',
      phone: '04-261530',
      email: 'taiz@alsaeed-group.ye',
    },
    {
      city: 'المكلا',
      title: 'الفرع الشرقي — حضرموت',
      address: 'منطقة خلف التجارية، المكلا',
      phone: '05-308410',
      email: 'mukalla@alsaeed-group.ye',
    },
    {
      city: 'إب',
      title: 'مركز المنطقة الوسطى',
      address: 'الدائري الغربي — المنطقة التجارية، إب',
      phone: '04-409280',
      email: 'ibb@alsaeed-group.ye',
    },
  ],
};

const TRADE_DATA = {
  heroSlides: [
    {
      image: 'assets/images/warehouse.jpg',
      alt: 'مخازن استيراد المواد الغذائية المجمدة والسلع الاستهلاكية',
      badge: 'منذ 1979 · استيراد وتوزيع',
      title: 'نستورد الأطعمة المجمدة والسلع الاستهلاكية',
      desc: 'نوفّر للسوق اليمني تشكيلة متكاملة من الدواجن واللحوم المجمدة، الألبان، الزيوت، الأرز، السكر، والمعكرونة من كبرى المصانع العالمية.',
      ctaText: 'تعرّف علينا',
      ctaHref: '#about',
    },
    {
      image: 'assets/images/truck.jpg',
      alt: 'أسطول شاحنات التوزيع المبرّدة',
      badge: 'تغطية 70% من السوق اليمني',
      title: 'سلسلة تبريد متكاملة من الميناء إلى المستهلك',
      desc: 'أكثر من 270 قاطرة وشاحنة مبرّدة ومستودعات بقدرة 20,650 طن متري لضمان وصول البضائع بأعلى معايير الجودة.',
      ctaText: 'شبكة تغطيتنا',
      ctaHref: '#network',
    },
    {
      image: 'assets/images/logistics.jpg',
      alt: 'خدمة تجار الجملة والوكلاء في جميع المحافظات',
      badge: 'توزيع مباشر ووكلاء معتمدون',
      title: 'شريكك الموثوق في الجملة والتوريد المؤسسي',
      desc: 'ندعم 3,038 منفذاً مباشراً تشمل 26 منفذ فئة (أ)، 230 منفذ فئة (ب)، 432 تاجر جملة، و2,350 تاجر تجزئة، إلى جانب 302 وكيل رئيسي وفرعي في صنعاء وعدن وتعز والحديدة والمكلا وإب.',
      ctaText: 'اطلب وكالة أو توريد',
      ctaHref: '#agency',
    },
  ],

  brands: [
    { name: 'الأصالة للدواجن', en: 'AL-ASALA', cat: 'دواجن ولحوم مجمدة', color: '#8B1A2B' },
    { name: 'المراعي الخضراء', en: 'GREEN MEADOW', cat: 'أجبان وزبدة طبيعية', color: '#1E3A8A' },
    { name: 'نخلة التموين', en: 'PALM OIL', cat: 'زيوت طبخ ونباتية', color: '#B45309' },
    { name: 'سنابل السعيد', en: 'SANABEL', cat: 'أرز وسكر ومعكرونة', color: '#0F766E' },
    { name: 'قطوف المجمدة', en: 'QUTOUF', cat: 'خضروات وفواكه مجمدة', color: '#15803D' },
    { name: 'دلتا البحرية', en: 'DELTA SEA', cat: 'أسماك ومأكولات بحرية', color: '#1D4ED8' },
  ],

  cities: ['صنعاء', 'عدن', 'تعز', 'الحديدة', 'المكلا', 'إب'],

  networkTotals: {
    marketCoverage: '70%',
    directShare: '40%',
    indirectShare: '30%',
    directOutletsTotal: '3,038',
    indirectAgentsTotal: '302',
  },

  directNetwork: [
    { icon: 'supermarket', value: '26', label: 'عدد منافذ الفئة (أ)' },
    { icon: 'shop', value: '230', label: 'عدد منافذ الفئة (ب)' },
    { icon: 'warehouseTruck', value: '432', label: 'عدد تجار الجملة' },
    { icon: 'retailer', value: '2,350', label: 'عدد تجار التجزئة' },
  ],

  indirectNetwork: [
    { icon: 'handshakeCheck', value: '170', label: 'عدد الوكلاء الرئيسيين' },
    { icon: 'handshake', value: '132', label: 'عدد الوكلاء الفرعيين' },
  ],

  infrastructure: [
    {
      icon: 'truck',
      title: 'شاحنات النقل المبرّدة',
      desc: 'أسطول مكون من أكثر من 270 قاطرة وشاحنة وعربة توزيع مجهّزة بأنظمة تبريد حديثة.',
    },
    {
      icon: 'cold',
      title: 'وحدات التخزين والتبريد',
      desc: 'قدرة استيعابية تقدر بـ 20,650 طن متري مع مراقبة حرارية دقيقة على مدار الساعة (-18°C / +4°C).',
    },
    {
      icon: 'depot',
      title: 'المخازن المركزية',
      desc: 'مخازننا تمتد على مساحة 31,000 متر مربع موزعة استراتيجياً على 6 مدن رئيسية.',
    },
  ],

  news: {
    title: 'توقيع أكبر اتفاقية توريد مواد غذائية مجمدة للعام الحالي',
    summary: 'تم توقيع شراكة استراتيجية لتعزيز المخزون الاستراتيجي من الدواجن والأجبان والسلع الأساسية وضمان استقرار الإمدادات في كافة الفروع.',
    image: 'assets/images/deal.jpg',
    waText: 'أهلاً، أرغب بالاطلاع على تفاصيل اتفاقيات التوريد وقائمة الأصناف المتوفرة لديكم.',
  },

  retailShare: {
    icon: 'retailGrowth',
    title: 'مشاركة التجزئة',
    desc: 'حتى عام 2018، تركزت 80% من مبيعاتنا من خلال تجار الجملة، ومنذ عام 2020 فصاعداً قمنا بتوسيع مشاركاتنا المباشرة في قطاع التجزئة والسوبرماركت لتتجاوز اليوم 50% من إجمالي المبيعات.',
    image: 'assets/images/supermarket.jpg',
  },
};
