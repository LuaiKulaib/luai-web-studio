/* =========================================================
   data.js — متجر النخبة | كتالوج المنتجات والإعدادات
   ========================================================= */
'use strict';

const STORE_CONFIG = {
  whatsappNumber: '967782259937',
  storeName: 'متجر النخبة السريع',
  tagline: 'إلكترونيات · ساعات ذكية · شحن وطاقة · عطور وهدايا — تحديث لحظي للمخزون',
  // ضع رابط CSV المنشور من Google Sheets هنا لتحديث الأسعار والأصناف تلقائياً:
  // مثال: https://docs.google.com/spreadsheets/d/SHEET_ID/export?format=csv
  googleSheetCsvUrl: '',
  coupons: {
    SAVE10: 0.10,
    VIP15:  0.15,
  },
  deliveryZones: [
    { id: 'sanaa',    label: 'توصيل داخل صنعاء',         feeYer: 1000, feeSar: 12 },
    { id: 'aden',     label: 'توصيل إلى عدن والمحافظات', feeYer: 2500, feeSar: 25 },
    { id: 'gcc',      label: 'شحن سريع لدول الخليج',    feeYer: 6500, feeSar: 45 },
    { id: 'pickup',   label: 'استلام مباشر من المعرض',  feeYer: 0,    feeSar: 0  },
  ],
};

const DEFAULT_PRODUCTS = [
  {
    id: 'P-101',
    category: 'electronics',
    catLabel: 'ساعات ذكية',
    name: 'ساعة ذكية برو الترا — شاشة AMOLED',
    desc: 'هيكل معدني أسود مقاوم للماء، بطارية تدوم 10 أيام، متابعة نبضات القلب وإشعارات المكالمات.',
    priceYer: 24500,
    priceSar: 179,
    stock: 'متوفر',
    badge: 'الأكثر مبيعاً',
    image: 'assets/images/watch.jpg',
  },
  {
    id: 'P-102',
    category: 'electronics',
    catLabel: 'صوتيات',
    name: 'سماعة بلوتوث لاسلكية عازلة للضوضاء',
    desc: 'تصميم أبيض مريح فوق الأذن بصوت نقي عالي الوضوح مع 40 ساعة تشغيل وشحن سريع عبر Type-C.',
    priceYer: 16500,
    priceSar: 119,
    stock: 'متوفر',
    badge: 'خصم اليوم',
    image: 'assets/images/headphones.jpg',
  },
  {
    id: 'P-103',
    category: 'power',
    catLabel: 'الطاقة والشحن',
    name: 'بنك طاقة ذكي وشاحن لاسلكي سريع 20,000mAh',
    desc: 'قدرة شحن سريع PD 65W، شاشة LED رقمية لعرض نسبة البطارية، منفذا USB-C مزدوجان، مع حافظة حماية للسفر.',
    priceYer: 28500,
    priceSar: 210,
    stock: 'متوفر',
    badge: 'شحن PD 65W',
    image: 'assets/images/powerbank.jpg',
  },
  {
    id: 'P-104',
    category: 'electronics',
    catLabel: 'تصوير',
    name: 'كاميرا احترافية مدمجة مع عدسة 18-55 مم',
    desc: 'هيكل كلاسيكي أسود وعدسة عالية الدقة لتصوير المنتجات والمحتوى بألوان سينمائية متوازنة.',
    priceYer: 185000,
    priceSar: 1350,
    stock: 'متوفر',
    badge: 'ضمان سنة',
    image: 'assets/images/camera.jpg',
  },
  {
    id: 'P-105',
    category: 'gifts',
    catLabel: 'عطور وهدايا',
    name: 'مجموعة عطور فاخرة أصلية (4 زجاجات منتقاة)',
    desc: 'تشكيلة عطور زهرية وشرقية ثابتة طوال اليوم في عبوات زجاجية أنيقة للإهداء والاقتناء.',
    priceYer: 32000,
    priceSar: 235,
    stock: 'متوفر',
    badge: 'هدية راقية',
    image: 'assets/images/perfume.jpg',
  },
  {
    id: 'P-106',
    category: 'gifts',
    catLabel: 'تغليف هدايا',
    name: 'بوكس الهدية الفاخر الجاهز للشحن',
    desc: 'صندوق تغليف محمي بورق الحماية المبطن مع بطاقة إهداء مخصصة وتجهيز فوري للطلبات.',
    priceYer: 4500,
    priceSar: 35,
    stock: 'متوفر',
    badge: null,
    image: 'assets/images/bag.jpg',
  },
];
