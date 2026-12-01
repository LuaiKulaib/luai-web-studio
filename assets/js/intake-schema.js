/* =========================================================================
   Luai Web Studio — Dynamic Intake Schema (20 Sectors × 3 Tiers)
   Add any new sector here once; order.html & editor.html adapt automatically.
   ========================================================================= */
'use strict';

window.STUDIO_WA = '967782259937';

window.STUDIO_TIERS = {
  std: { key: 'std', label: 'الفئة القياسية (Standard)', price: '$50',  short: 'انطلاقة سريعة متكاملة مع ربط واتساب' },
  pro: { key: 'pro', label: 'الفئة الفاخرة (Pro)',       price: '$120', short: 'تصميم تحريري متقدم + حاسبات وتعدد عملات' },
  vip: { key: 'vip', label: 'الفئة الملكية (VIP)',       price: '$250', short: 'منصة تنفيذية مخصصة بأعلى مستوى تصميم' },
};

window.STUDIO_SECTORS = [
  { id: 'mango',          name: 'تصدير المانجو الدولي (الحديدة)',        group: 'agri',       fields: ['targetMarkets', 'containerType'] },
  { id: 'honey',          name: 'العسل اليمني والبن الحضرمي',            group: 'retail',     fields: ['productCount', 'currencies'] },
  { id: 'real-estate',    name: 'العقارات والمشاريع الفاخرة',             group: 'realestate', fields: ['projectUnits', 'currencies'] },
  { id: 'cars',           name: 'حماية وزينة السيارات الفاخرة',          group: 'auto',       fields: ['branchCount', 'bookingNeed'] },
  { id: 'homeware',       name: 'توريد الأدوات المنزلية بالجملة B2B',    group: 'b2b',        fields: ['productCount', 'currencies'] },
  { id: 'homeware-ye',    name: 'جملة الأدوات المنزلية (السوق اليمني)',   group: 'b2b',        fields: ['productCount', 'governorates'] },
  { id: 'sweets',         name: 'الحلويات والمقاهي وتطبيقات الطلب',      group: 'fnb',        fields: ['branchCount', 'productCount'] },
  { id: 'solar',          name: 'الطاقة الشمسية والمنظومات الزراعية',    group: 'tech',       fields: ['governorates', 'calcNeed'] },
  { id: 'dental',         name: 'عيادات الأسنان والمراكز الطبية',        group: 'medical',    fields: ['doctorCount', 'bookingNeed'] },
  { id: 'trade-corp',     name: 'شركات الاستيراد والتوزيع والتبريد',      group: 'b2b',        fields: ['governorates', 'branchCount'] },
  { id: 'qr-menu',        name: 'منيو QR للمطاعم والمقاهي',              group: 'fnb',        fields: ['branchCount', 'productCount'] },
  { id: 'whatsapp-store', name: 'متاجر سلة واتساب + Google Sheets',      group: 'retail',     fields: ['productCount', 'currencies'] },
  { id: 'corporate',      name: 'مواقع الشركات القابضة والمقاولات',      group: 'corp',       fields: ['branchCount', 'languages'] },
  { id: 'academy',        name: 'الأكاديميات ومعاهد التدريب والدبلومات', group: 'edu',        fields: ['programCount', 'studyMode'] },
  { id: 'shipping',       name: 'الشحن الدولي والتخليص الجمركي',         group: 'logistics',  fields: ['targetMarkets', 'calcNeed'] },
  { id: 'travel',         name: 'وكالات السفر والسياحة والعمرة',         group: 'travel',     fields: ['currencies', 'bookingNeed'] },
  { id: 'events',         name: 'صالات الأفراح والمؤتمرات والضيافة',     group: 'events',     fields: ['hallCount', 'currencies'] },
  { id: 'exchange',       name: 'شركات الصرافة والتحويلات المالية',      group: 'finance',    fields: ['branchCount', 'currencies'] },
  { id: 'beauty',         name: 'مراكز التجميل والعناية والسبا',         group: 'beauty',     fields: ['serviceCount', 'bookingNeed'] },
  { id: 'contracting',    name: 'المقاولات العامة والتشطيبات والترميم (الرياض)', group: 'contracting', fields: ['workScope', 'calcNeed'] },
];

window.DYNAMIC_FIELD_DEFS = {
  targetMarkets: { label: 'الأسواق أو خطوط التصدير/الشحن المستهدفة', type: 'text', placeholder: 'مثال: السعودية، الإمارات، الصين، دبي' },
  containerType: { label: 'نوع الشحنات / المواصفات المطلوبة',         type: 'text', placeholder: 'مثال: حاويات مبردة 40ft أو شحن جوي' },
  productCount:  { label: 'عدد الأصناف أو المنتجات التقريبي',         type: 'select', options: ['أقل من 20 صنفاً', '20 – 60 صنفاً', '60 – 150 صنفاً', 'أكثر من 150 صنفاً'] },
  currencies:    { label: 'العملات المطلوب عرضها في الموقع',          type: 'text', placeholder: 'مثال: ر.ي + ر.س + USD' },
  projectUnits:  { label: 'عدد الوحدات أو المشاريع المعروضة',          type: 'text', placeholder: 'مثال: 3 مشاريع أو 24 فيلا' },
  branchCount:   { label: 'عدد الفروع أو المدن المشمولة',              type: 'select', options: ['فرع واحد', 'فرعان – 3 فروع', '4 فروع فأكثر'] },
  bookingNeed:   { label: 'آلية الحجز المطلوبة',                       type: 'select', options: ['حجز موعد عبر واتساب', 'جدولة بالساعة/اليوم + واتساب', 'طلب عرض سعر مباشر'] },
  governorates:  { label: 'المدن / المحافظات المغطاة',                 type: 'text', placeholder: 'مثال: صنعاء، عدن، تعز، الحديدة، حضرموت' },
  calcNeed:      { label: 'هل تحتاج حاسبة تقديرية في الموقع؟',         type: 'select', options: ['نعم، حاسبة تفاعلية كاملة', 'نعم، حاسبة مبسطة', 'لا، عرض أسعار مباشر فقط'] },
  doctorCount:   { label: 'عدد الأطباء / العيادات التخصصية',           type: 'text', placeholder: 'مثال: 4 أطباء و3 عيادات' },
  languages:     { label: 'اللغات المطلوبة',                           type: 'select', options: ['العربية فقط', 'العربية + الإنجليزية'] },
  programCount:  { label: 'عدد الدبلومات أو البرامج التدريبية',        type: 'text', placeholder: 'مثال: 8 دبلومات و12 دورة قصيرة' },
  studyMode:     { label: 'نمط التدريب',                               type: 'select', options: ['حضوري + أونلاين', 'حضوري فقط', 'أونلاين وتدريب شركات'] },
  hallCount:     { label: 'عدد القاعات أو الأجنحة والسعة',             type: 'text', placeholder: 'مثال: قاعتان (400 – 700 ضيف)' },
  serviceCount:  { label: 'عدد خدمات وباقات العناية',                  type: 'text', placeholder: 'مثال: 15 جلسة + 3 باقات عرائس' },
  workScope:     { label: 'البنود الأساسية للمقاولات',                  type: 'text', placeholder: 'مثال: دهانات، عوازل، ترميم، مجالس، مظلات' },
};
