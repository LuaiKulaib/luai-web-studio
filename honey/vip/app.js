/* =========================================================
   app.js — دار السدر | سجل المقتنيات والمونوجراف التراثي
   ========================================================= */
'use strict';

const STORE_CONFIG = {
  whatsappNumber: '967782259937',
  storeName: 'دار السدر',
  seasonYear: '2026',
};

const CURRENCIES = {
  SAR: { code: 'SAR', label: 'ر.س', rate: 1, decimals: 0 },
  AED: { code: 'AED', label: 'د.إ', rate: 0.98, decimals: 0 },
  KWD: { code: 'KWD', label: 'د.ك', rate: 0.082, decimals: 2 },
  USD: { code: 'USD', label: '$', rate: 0.266, decimals: 0 },
};

const GCC_COURIERS = {
  SA: {
    country: 'المملكة العربية السعودية',
    shortName: 'السعودية',
    hubs: 'المكلا — الرياض / جدة',
    eta: '2 - 3 أيام عمل',
    feeSAR: 65,
    freeOverSAR: 1200,
    steps: [
      { title: 'ختم الدفعة والتغليف', desc: 'إغلاق محكم للعبوة مع إرفاق شهادة الفحص الخاصة بالدفعة.' },
      { title: 'شحن جوي مبرد', desc: 'ضبط الحرارة بين 18–22 مئوية لحماية الإنزيمات والزيوت العطرية.' },
      { title: 'تخليص جمركي سريع', desc: 'معالجة أولوية للشحنات الغذائية الموثقة.' },
      { title: 'تسليم مباشر للمستلم', desc: 'توصيل لباب المنزل أو المكتب في الرياض وجدة والدمام.' },
    ],
  },
  AE: {
    country: 'الإمارات العربية المتحدة',
    shortName: 'الإمارات',
    hubs: 'المكلا — دبي / أبوظبي',
    eta: '2 - 4 أيام عمل',
    feeSAR: 75,
    freeOverSAR: 1400,
    steps: [
      { title: 'تجهيز الصندوق التراثي', desc: 'تبطين مزدوج ضد الصدمات مع بطاقة الإهداء العربية.' },
      { title: 'نقل جوي مباشر', desc: 'شحنة مخصصة إلى مطار دبي الدولي.' },
      { title: 'إفراج جمركي ميسّر', desc: 'استيفاء مستندات المنشأ والمختبر مسبقاً.' },
      { title: 'توصيل في كافة الإمارات', desc: 'تسليم منسق في دبي وأبوظبي والشارقة.' },
    ],
  },
  KW: {
    country: 'دولة الكويت',
    shortName: 'الكويت',
    hubs: 'المكلا — مدينة الكويت',
    eta: '3 - 4 أيام عمل',
    feeSAR: 85,
    freeOverSAR: 1500,
    steps: [
      { title: 'توثيق الدفعة', desc: 'إرفاق بطاقة التحليل المخبري أو سجل المحمصة.' },
      { title: 'عبور جوي معزول', desc: 'عبوات عازلة للحرارة طوال رحلة الشحن.' },
      { title: 'تخليص مطار الكويت', desc: 'إجراءات جمركية سريعة للشحنات الخاصة والهدايا.' },
      { title: 'تسليم في جميع المحافظات', desc: 'توصيل مجدول بالتنسيق مع المستلم.' },
    ],
  },
  QA: {
    country: 'دولة قطر',
    shortName: 'قطر',
    hubs: 'المكلا — الدوحة',
    eta: '3 - 4 أيام عمل',
    feeSAR: 85,
    freeOverSAR: 1500,
    steps: [
      { title: 'الاعتماد المخبري', desc: 'إدراج شهادة الجودة المعتمدة داخل الطرد.' },
      { title: 'شحن جوي مبرد', desc: 'مراقبة مستمرة لدرجة الحرارة في عنبر الشحن.' },
      { title: 'تخليص الدوحة السريع', desc: 'فسح جمركي فوري لشحنات دار السدر.' },
      { title: 'تسليم شخصي بالدوحة', desc: 'تسليم مباشر مع إشعار مسبق.' },
    ],
  },
  BH: {
    country: 'مملكة البحرين',
    shortName: 'البحرين',
    hubs: 'المكلا — المنامة',
    eta: '3 - 4 أيام عمل',
    feeSAR: 75,
    freeOverSAR: 1400,
    steps: [
      { title: 'فحص التغليف والختم', desc: 'التأكد من إحكام الأغطية وسلامة الصندوق الخشبي.' },
      { title: 'مسار شحن جوي', desc: 'وصول مباشر إلى مطار البحرين الدولي.' },
      { title: 'تخليص إلكتروني مسبق', desc: 'اعتماد الأوراق قبل هبوط الرحلة.' },
      { title: 'توصيل للمنامة والمحرق', desc: 'توصيل سريع إلى باب العنوان.' },
    ],
  },
  OM: {
    country: 'سلطنة عُمان',
    shortName: 'عُمان',
    hubs: 'المكلا — مسقط / صلالة',
    eta: '2 - 4 أيام عمل',
    feeSAR: 70,
    freeOverSAR: 1300,
    steps: [
      { title: 'تجهيز الشحنة', desc: 'ختم الدفعة وإرفاق وثيقة الأصالة.' },
      { title: 'نقل إقليمي مبرد', desc: 'مسار بري وجوي آمن ومراقب حرارياً.' },
      { title: 'تخليص حدودي منسق', desc: 'بيان شحن مكتمل لتفادي أي تأخير.' },
      { title: 'تسليم في مسقط وصلالة', desc: 'تنسيق موعد الاستلام مباشرة.' },
    ],
  },
};

const MONOGRAPH_DATA = {
  stats: [
    { value: '+5,000', label: 'طلب موصّل للخليج' },
    { value: '6', label: 'منتجات أصلية مختارة' },
    { value: '6', label: 'دول خليجية' },
    { value: '2026', label: 'موسم الجني والحصاد' },
  ],

  features: [
    {
      icon: 'leaf',
      title: 'أصالة موثّقة بالمختبر والمحمصة',
      desc: 'لكل دفعة سجلها الحقيقي: فحوصات الدياستاز وحبوب اللقاح للعسل، وسجل الارتفاع والمعالجة والتحميص للبن.',
    },
    {
      icon: 'ship',
      title: 'شحن جوي مبرد لدول الخليج',
      desc: 'تغطية مباشرة للسعودية والإمارات والكويت وقطر والبحرين وعُمان خلال أيام معدودة بحرارة مضبوطة.',
    },
    {
      icon: 'gift',
      title: 'إهداء عربي مصمم حسب الطلب',
      desc: 'صناديق خشب الأرز والكتان المبطّن مع بطاقة إهداء عربية مخصّصة باسم المستلم ومناسبته.',
    },
  ],

  products: [
    {
      id: 'sidr-hadhramaut',
      category: 'honey',
      tag: 'الأكثر طلباً',
      provenanceBadge: 'فرز بارد يدوي',
      batchCode: 'HAD-2026-089',
      name: 'عسل السدر الحضرمي البكر',
      origin: 'وادي حضرموت — اليمن',
      image: '../assets/images/sidr-jar.jpg',
      imgPos: 'center center',
      desc: 'عسل سدر بكر من أشجار السدر البرية في أودية حضرموت، بقوام كريمي وأرومة دافئة.',
      variants: [
        { label: '250 جم', priceSAR: 195 },
        { label: '500 جم', priceSAR: 370 },
        { label: '1 كجم', priceSAR: 690 },
      ],
    },
    {
      id: 'sidr-do-ani',
      category: 'honey',
      tag: 'قطفة الخريف',
      provenanceBadge: 'لقاح سدر 88.4%',
      batchCode: 'DOA-2026-014',
      name: 'عسل سدر دوعني',
      origin: 'وادي دوعن — حضرموت',
      image: '../assets/images/honeycomb.jpg',
      imgPos: 'center center',
      desc: 'من أندر قطفات العسل اليمني؛ يُجنى مرة واحدة في السنة من أزهار السدر في وادي دوعن.',
      variants: [
        { label: '250 جم', priceSAR: 260 },
        { label: '500 جم', priceSAR: 490 },
        { label: '1 كجم', priceSAR: 940 },
      ],
    },
    {
      id: 'sidr-highlands',
      category: 'honey',
      tag: 'قطفة جبلية',
      provenanceBadge: 'غني بالمعادن',
      batchCode: 'SUM-2026-031',
      name: 'عسل السمرة الجبلي',
      origin: 'المرتفعات اليمنية',
      image: '../assets/images/hero.jpg',
      imgPos: 'center center',
      desc: 'عسل بري داكن من أزهار السمرة والغاب الجبلية، بنكهة عميقة وكثافة طبيعية غنية.',
      variants: [
        { label: '250 جم', priceSAR: 145 },
        { label: '500 جم', priceSAR: 275 },
      ],
    },
    {
      id: 'coffee-green',
      category: 'coffee',
      tag: 'حصاد 2026',
      provenanceBadge: 'ارتفاع 2,100 م',
      batchCode: 'COF-GRN-2026-07',
      name: 'بن يمني أخضر (أرابيكا)',
      origin: 'تعز وإب — اليمن',
      image: '../assets/images/coffee.jpg',
      imgPos: 'center center',
      desc: 'حبوب أرابيكا يمنية خضراء غير محمّصة، مجففة طبيعياً وجاهزة للتحميص حسب ذوقك.',
      variants: [
        { label: '250 جم', priceSAR: 65 },
        { label: '500 جم', priceSAR: 120 },
        { label: '1 كجم', priceSAR: 225 },
      ],
    },
    {
      id: 'coffee-roasted',
      category: 'coffee',
      tag: 'تحميص حجري',
      provenanceBadge: 'إيحاءات موكا',
      batchCode: 'COF-RST-2026-19',
      name: 'بن يمني محمّص (بن الجبل)',
      origin: 'تعز وريمة — اليمن',
      image: '../assets/images/coffee.jpg',
      imgPos: 'center 78%',
      desc: 'محمّص ببطء على الحجر التقليدي لإبراز إيحاءات الكاكاو والتين المجفف والموكا الأصيلة.',
      variants: [
        { label: '250 جم', priceSAR: 80 },
        { label: '500 جم', priceSAR: 150 },
      ],
    },
    {
      id: 'gift-box',
      category: 'gifts',
      tag: 'صندوق إهداء',
      provenanceBadge: 'عسل وبن في الأرز',
      batchCode: 'GFT-2026-004',
      name: 'صندوق الضيافة التراثي',
      origin: 'وادي دوعن وتعز — تشكيلة مختارة',
      image: '../assets/images/gift-hamper.jpg',
      imgPos: 'center center',
      desc: 'صندوق خشب أرز مبطّن يجمع عسل السدر الدوعني مع البن اليماني المحمّص وبطاقة إهداء.',
      variants: [
        { label: 'صغير', priceSAR: 340 },
        { label: 'متوسط', priceSAR: 580 },
        { label: 'كبير', priceSAR: 890 },
      ],
    },
  ],

  batches: {
    'DOA-2026-014': {
      code: 'DOA-2026-014',
      kindLabel: 'شهادة تحليل مخبري — عسل سدر دوعني',
      badgeText: 'معتمد مخبرياً · ISO-17025',
      productName: 'عسل سدر دوعني — قطفة خريف 2026',
      origin: 'وادي دوعن الأيمن — حضرموت (ارتفاع 1,150 م)',
      sourceMaster: 'مناحل آل باحشوان — وادي دوعن',
      labRef: 'ISO/IEC 17025 · GSO-147',
      metrics: [
        { label: 'إنزيم الدياستاز (Diastase)', val: '24.6 DN' },
        { label: 'نسبة الرطوبة (Moisture)', val: '15.2%' },
        { label: 'مركب HMF', val: '4.1 mg/kg' },
        { label: 'نقاء لقاح السدر (Ziziphus)', val: '88.4%' },
        { label: 'التوصيل الكهربائي', val: '0.68 mS/cm' },
        { label: 'السكروز المتبقي', val: '0.9%' },
      ],
      verdict: 'نقاء أحادي الزهرة موثق — خالٍ من التغذية السكرية أو المعالجة الحرارية.',
    },
    'HAD-2026-089': {
      code: 'HAD-2026-089',
      kindLabel: 'شهادة تحليل مخبري — عسل سدر حضرمي',
      badgeText: 'معتمد مخبرياً · ISO-17025',
      productName: 'عسل السدر الحضرمي البكر — موسم 2026',
      origin: 'وادي حضرموت — جردان وعمد',
      sourceMaster: 'مناحل وادي حضرموت المعتمدة',
      labRef: 'ISO/IEC 17025 · GSO-147',
      metrics: [
        { label: 'إنزيم الدياستاز (Diastase)', val: '21.8 DN' },
        { label: 'نسبة الرطوبة (Moisture)', val: '15.8%' },
        { label: 'مركب HMF', val: '5.3 mg/kg' },
        { label: 'نقاء لقاح السدر (Ziziphus)', val: '84.0%' },
        { label: 'التوصيل الكهربائي', val: '0.64 mS/cm' },
        { label: 'السكروز المتبقي', val: '1.1%' },
      ],
      verdict: 'مطابق للمواصفات القياسية الخليجية للعسل الطبيعي الصافي.',
    },
    'SUM-2026-031': {
      code: 'SUM-2026-031',
      kindLabel: 'شهادة تحليل مخبري — عسل السمرة الجبلي',
      badgeText: 'معتمد مخبرياً · ISO-17025',
      productName: 'عسل السمرة الجبلي البري — موسم 2026',
      origin: 'المرتفعات الجبلية — اليمن',
      sourceMaster: 'مناحل المرتفعات البرية',
      labRef: 'ISO/IEC 17025 · GSO-147',
      metrics: [
        { label: 'إنزيم الدياستاز (Diastase)', val: '19.4 DN' },
        { label: 'نسبة الرطوبة (Moisture)', val: '16.1%' },
        { label: 'مركب HMF', val: '6.0 mg/kg' },
        { label: 'نقاء لقاح السمرة والغاب', val: '79.5%' },
        { label: 'التوصيل الكهربائي', val: '0.79 mS/cm' },
        { label: 'السكروز المتبقي', val: '1.4%' },
      ],
      verdict: 'عسل جبلي داكن غني بالمعادن والإنزيمات الطبيعية الحية.',
    },
    'COF-GRN-2026-07': {
      code: 'COF-GRN-2026-07',
      kindLabel: 'سجل المحصول والأصل — بن يمني أخضر',
      badgeText: 'حصاد 2026 · درجة مختصة',
      productName: 'بن يمني أخضر (أرابيكا مدرّجات تعز وإب)',
      origin: 'مدرّجات تعز وإب — اليمن',
      sourceMaster: 'تعاونية مزارعي البن اليماني',
      labRef: 'SCA Green Grading · Harvest 2026',
      metrics: [
        { label: 'درجة التحميص (Roast)', val: 'أخضر خام (Unroasted)' },
        { label: 'الارتفاع (Elevation)', val: '2,100 م فوق سطح البحر' },
        { label: 'المعالجة (Processing)', val: 'تجفيف طبيعي (Natural Dry-Process)' },
        { label: 'إيحاءات الموكا (Tasting Notes)', val: 'كاكاو خام، زبيب، تين مجفف' },
        { label: 'نسبة الرطوبة الخضراء', val: '10.6%' },
        { label: 'السلالة النباتية', val: 'Yemeni Arabica (Jaadi / Udaini)' },
      ],
      verdict: 'محصول موسمي طازج منقّى يدوياً؛ مثالي للتحميص المنزلي أو المحامص المختصة.',
    },
    'COF-RST-2026-19': {
      code: 'COF-RST-2026-19',
      kindLabel: 'بطاقة المحمصة والتذوق — بن الجبل المحمّص',
      badgeText: 'محمص 2026 · تحميص حجري',
      productName: 'بن يمني محمّص (بن الجبل — تعز وريمة)',
      origin: 'مرتفعات تعز وريمة — اليمن',
      sourceMaster: 'محمصة دار السدر التقليدية',
      labRef: 'Roast Profile · Batch 2026',
      metrics: [
        { label: 'درجة التحميص (Roast)', val: 'متوسط تقليدي على الحجر' },
        { label: 'الارتفاع (Elevation)', val: '2,100 م فوق سطح البحر' },
        { label: 'المعالجة (Processing)', val: 'تجفيف طبيعي (Natural Dry-Process)' },
        { label: 'إيحاءات الموكا (Tasting Notes)', val: 'شوكولاتة داكنة، تمر، هيل دافئ' },
        { label: 'الطحن والتعبئة', val: 'حبوب كاملة أو مطحونة عند الطلب' },
        { label: 'الحموضة والقوام', val: 'قوام مخملي وحموضة متوازنة' },
      ],
      verdict: 'تحميص أسبوعي طازج في عبوات بصمام أحادي الاتجاه لحفظ العطرية.',
    },
    'GFT-2026-004': {
      code: 'GFT-2026-004',
      kindLabel: 'بطاقة توثيق الطقم التراثي المزدوج',
      badgeText: 'عسل دوعني + بن يماني',
      productName: 'صندوق الضيافة التراثي — سدر دوعني وبن الجبل',
      origin: 'وادي دوعن (حضرموت) + مرتفعات تعز',
      sourceMaster: 'تجهيز دار السدر — موسم 2026',
      labRef: 'DOA-2026-014 + COF-RST-2026-19',
      metrics: [
        { label: 'مكوّن العسل', val: 'سدر دوعني (لقاح 88.4%)' },
        { label: 'دياستاز العسل', val: '24.6 DN · فرز بارد' },
        { label: 'مكوّن القهوة', val: 'بن يماني محمّص (ارتفاع 2,100 م)' },
        { label: 'معالجة القهوة', val: 'تجفيف طبيعي (Natural Dry-Process)' },
        { label: 'إيحاءات القهوة', val: 'موكا داكنة وتين مجفف' },
        { label: 'الصندوق والتغليف', val: 'خشب أرز مبطّن + بطاقة إهداء' },
      ],
      verdict: 'توأمة متكاملة تجمع ندرة وادي دوعن بأصالة القهوة اليمانية.',
    },
  },

  studio: {
    jars: [
      { id: 'doani-1kg', label: 'عسل سدر دوعني (1 كجم)', priceSAR: 940 },
      { id: 'doani-500', label: 'عسل سدر دوعني (500 جم)', priceSAR: 490 },
      { id: 'hadrami-1kg', label: 'عسل السدر الحضرمي (1 كجم)', priceSAR: 690 },
      { id: 'hadrami-500', label: 'عسل السدر الحضرمي (500 جم)', priceSAR: 370 },
    ],
    pairings: [
      { id: 'yazani-roast', label: 'بن يزاني / موكا محمّص (500 جم)', priceSAR: 150 },
      { id: 'mocha-green', label: 'بن موكا يمني أخضر (500 جم)', priceSAR: 120 },
      { id: 'sumra-500', label: 'عسل السمرة الجبلي (500 جم)', priceSAR: 275 },
      { id: 'none', label: 'بدون إضافة مرافقة', priceSAR: 0 },
    ],
    chests: [
      { id: 'cedar', label: 'صندوق خشب الأرز المحفور بختم نحاسي', priceSAR: 140 },
      { id: 'linen-box', label: 'صندوق كتان وجلد تراثي مبطّن', priceSAR: 95 },
    ],
  },

  faqs: [
    {
      q: 'كيف تضمنون أصالة العسل وجودة البن اليماني؟',
      a: 'كل دفعة عسل تُرفق بنتائج فحص مخبري معتمدة (ISO/IEC 17025) لقياس الدياستاز والرطوبة وHMF وحبوب لقاح السدر. أما دفعات البن فموثّقة بالارتفاع (2,100 م) وطريقة التجفيف الطبيعي وتاريخ التحميص.',
    },
    {
      q: 'ما هي الدول المشمولة بالشحن الجوي المبرد؟',
      a: 'نشحن إلى جميع دول مجلس التعاون الخليجي الست: السعودية والإمارات والكويت وقطر والبحرين وعُمان عبر شحن جوي مضبوط الحرارة (18–22 مئوية).',
    },
    {
      q: 'كم يستغرق التوصيل إلى مدن الخليج؟',
      a: 'تصل الشحنات عادةً خلال 2 إلى 4 أيام عمل تبعاً للوجهة، مع إرسال رقم التتبع فور انطلاق الشحنة.',
    },
    {
      q: 'هل يمكن تخصيص بطاقة الإهداء لطلبات الشركات والمناسبات؟',
      a: 'نعم، يوفر استوديو الهدايا تخصيص نص البطاقة العربية واسم المستلم والمناسبة، مع خصم تلقائي 5% عند طلب 5 صناديق فأكثر و10% عند طلب 10 صناديق فأكثر.',
    },
    {
      q: 'ما الفرق بين عسل السدر الدوعني والحضرمي؟',
      a: 'يُجنى الدوعني من جروف وادي دوعن الكلسية مرة واحدة في السنة ويتميز بقوام أكثر كثافة ونسبة لقاح سدر مرتفعة، بينما يجمع السدر الحضرمي بين النعومة الكريمية والرائحة الزهرية المتوازنة.',
    },
  ],
};

const SVG = {
  leaf: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  ship: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`,
  gift: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,
  pin: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  seal: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
  chevron: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`,
};

const appState = {
  currency: 'SAR',
  category: 'all',
  selectedVariant: {},
  activeBatch: 'DOA-2026-014',
  activeGCC: 'SA',
  studio: {
    jarId: 'doani-1kg',
    pairingId: 'yazani-roast',
    chestId: 'cedar',
    recipient: '',
    occasion: 'إهداء خاص وتقدير',
    dedication: 'مع أطيب التحايا وأصدق الأمنيات بالصحة والبركة',
    courier: 'SA',
    qty: 1,
  },
  cart: [],
};

MONOGRAPH_DATA.products.forEach(p => {
  appState.selectedVariant[p.id] = 0;
});

function formatMoney(amountSAR) {
  const curr = CURRENCIES[appState.currency] || CURRENCIES.SAR;
  const val = amountSAR * curr.rate;
  const num = curr.decimals > 0 ? val.toFixed(curr.decimals) : Math.round(val).toLocaleString('en-US');
  return curr.code === 'USD' ? `$${num}` : `${num} ${curr.label}`;
}

function showToast(msg) {
  const toastEl = document.getElementById('monograph-toast');
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.remove('show'), 2700);
}

function renderStatsAndPillars() {
  const statsEl = document.getElementById('monograph-stats-grid');
  if (statsEl) {
    statsEl.innerHTML = MONOGRAPH_DATA.stats.map(s => `
      <div>
        <div class="m-stat-val">${s.value}</div>
        <div class="m-stat-lbl">${s.label}</div>
      </div>
    `).join('');
  }

  const featEl = document.getElementById('monograph-feat-grid');
  if (featEl) {
    featEl.innerHTML = MONOGRAPH_DATA.features.map(f => `
      <article class="pillar-card">
        <div class="pillar-icon">${SVG[f.icon] || ''}</div>
        <h3>${f.title}</h3>
        <p>${f.desc}</p>
      </article>
    `).join('');
  }
}

function renderCollectorGallery() {
  const grid = document.getElementById('collector-prod-grid');
  if (!grid) return;

  const list = appState.category === 'all'
    ? MONOGRAPH_DATA.products
    : MONOGRAPH_DATA.products.filter(p => p.category === appState.category);

  grid.innerHTML = list.map(p => {
    const vIdx = appState.selectedVariant[p.id] || 0;
    const activeVar = p.variants[vIdx];
    const sizesHTML = p.variants.map((v, idx) => `
      <button type="button" class="size-pill ${idx === vIdx ? 'active' : ''}" data-prod-id="${p.id}" data-var-idx="${idx}">${v.label}</button>
    `).join('');

    return `
      <article class="collector-card">
        <div class="collector-media">
          <img src="${p.image}" alt="${p.name}" style="object-position:${p.imgPos};" loading="lazy">
          ${p.tag ? `<span class="card-tag-top">${p.tag}</span>` : ''}
          <span class="card-provenance-pill">${p.provenanceBadge}</span>
        </div>
        <div class="collector-body">
          <div class="collector-origin">${SVG.pin} <span>${p.origin}</span></div>
          <h3>${p.name}</h3>
          <p class="collector-desc">${p.desc}</p>
          <div class="size-row">${sizesHTML}</div>
          <div class="collector-foot">
            <span class="price-tag">${formatMoney(activeVar.priceSAR)}</span>
            <div class="card-btn-row">
              <button type="button" class="btn-inspect" data-open-batch="${p.batchCode}">فحص الدفعة</button>
              <button type="button" class="btn-add-order" data-add-prod="${p.id}">أضف للطلب</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function buildDossierHTML(batch) {
  return `
    <div class="dossier-head">
      <div>
        <small>${batch.kindLabel} · ${batch.code}</small>
        <h3>${batch.productName}</h3>
      </div>
      <span class="dossier-badge">${SVG.seal} <span>${batch.badgeText}</span></span>
    </div>
    <div class="dossier-grid">
      ${batch.metrics.map(m => `
        <div class="dossier-metric">
          <span>${m.label}</span>
          <strong>${m.val}</strong>
        </div>
      `).join('')}
    </div>
    <div class="dossier-foot">
      <span>المنشأ: ${batch.origin}</span>
      <span>الجهة الموثّقة: ${batch.sourceMaster} (${batch.labRef})</span>
      <span>الخلاصة: ${batch.verdict}</span>
    </div>
  `;
}

function renderBatchInspector() {
  const container = document.getElementById('inspector-dossier');
  if (!container) return;
  const batch = MONOGRAPH_DATA.batches[appState.activeBatch] || MONOGRAPH_DATA.batches['DOA-2026-014'];
  container.innerHTML = buildDossierHTML(batch);

  document.querySelectorAll('.batch-pill').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.batch === batch.code);
  });
}

function openBatchModal(batchCode) {
  const batch = MONOGRAPH_DATA.batches[batchCode] || MONOGRAPH_DATA.batches['DOA-2026-014'];
  const codeEl = document.getElementById('modal-batch-code');
  const titleEl = document.getElementById('modal-batch-title');
  const bodyEl = document.getElementById('modal-batch-body');

  if (codeEl) codeEl.textContent = `${batch.code} · ${batch.labRef}`;
  if (titleEl) titleEl.textContent = batch.productName;
  if (bodyEl) bodyEl.innerHTML = buildDossierHTML(batch);

  document.getElementById('batch-modal-backdrop')?.classList.add('open');
  document.getElementById('batch-modal')?.classList.add('open');
  document.getElementById('batch-modal')?.setAttribute('aria-hidden', 'false');
}

function closeBatchModal() {
  document.getElementById('batch-modal-backdrop')?.classList.remove('open');
  document.getElementById('batch-modal')?.classList.remove('open');
  document.getElementById('batch-modal')?.setAttribute('aria-hidden', 'true');
}

function calcStudioTotals() {
  const jar = MONOGRAPH_DATA.studio.jars.find(x => x.id === appState.studio.jarId) || MONOGRAPH_DATA.studio.jars[0];
  const pairing = MONOGRAPH_DATA.studio.pairings.find(x => x.id === appState.studio.pairingId) || MONOGRAPH_DATA.studio.pairings[0];
  const chest = MONOGRAPH_DATA.studio.chests.find(x => x.id === appState.studio.chestId) || MONOGRAPH_DATA.studio.chests[0];
  const courier = GCC_COURIERS[appState.studio.courier] || GCC_COURIERS.SA;

  const unitSAR = jar.priceSAR + pairing.priceSAR + chest.priceSAR;
  const qty = appState.studio.qty;
  const rawBoxesSAR = unitSAR * qty;

  let discountRate = 0;
  if (qty >= 10) discountRate = 0.10;
  else if (qty >= 5) discountRate = 0.05;

  const discountSAR = rawBoxesSAR * discountRate;
  const boxesNetSAR = rawBoxesSAR - discountSAR;
  const isFreeShip = boxesNetSAR >= courier.freeOverSAR;
  const shippingSAR = isFreeShip ? 0 : courier.feeSAR;
  const grandTotalSAR = boxesNetSAR + shippingSAR;

  return { jar, pairing, chest, courier, unitSAR, qty, discountRate, discountSAR, boxesNetSAR, isFreeShip, shippingSAR, grandTotalSAR };
}

function renderHamperStudio() {
  const jarBox = document.getElementById('cfg-jar-options');
  const pairBox = document.getElementById('cfg-pairing-options');
  const chestBox = document.getElementById('cfg-chest-options');

  if (jarBox) {
    jarBox.innerHTML = MONOGRAPH_DATA.studio.jars.map(opt => `
      <button type="button" class="cfg-option-card ${opt.id === appState.studio.jarId ? 'active' : ''}" data-cfg-group="jar" data-cfg-id="${opt.id}">
        <strong>${opt.label}</strong>
        <span>${formatMoney(opt.priceSAR)}</span>
      </button>
    `).join('');
  }

  if (pairBox) {
    pairBox.innerHTML = MONOGRAPH_DATA.studio.pairings.map(opt => `
      <button type="button" class="cfg-option-card ${opt.id === appState.studio.pairingId ? 'active' : ''}" data-cfg-group="pairing" data-cfg-id="${opt.id}">
        <strong>${opt.label}</strong>
        <span>${opt.priceSAR === 0 ? 'بدون إضافة' : `+ ${formatMoney(opt.priceSAR)}`}</span>
      </button>
    `).join('');
  }

  if (chestBox) {
    chestBox.innerHTML = MONOGRAPH_DATA.studio.chests.map(opt => `
      <button type="button" class="cfg-option-card ${opt.id === appState.studio.chestId ? 'active' : ''}" data-cfg-group="chest" data-cfg-id="${opt.id}">
        <strong>${opt.label}</strong>
        <span>+ ${formatMoney(opt.priceSAR)}</span>
      </button>
    `).join('');
  }

  const calc = calcStudioTotals();

  const occEl = document.getElementById('preview-occasion');
  const recEl = document.getElementById('preview-recipient');
  const dedEl = document.getElementById('preview-dedication');
  if (occEl) occEl.textContent = appState.studio.occasion;
  if (recEl) {
    recEl.textContent = appState.studio.recipient.trim()
      ? `إهداء إلى: ${appState.studio.recipient.trim()}`
      : 'إلى مقامكم الكريم';
  }
  if (dedEl) {
    dedEl.textContent = appState.studio.dedication.trim()
      || 'مع أطيب التحايا وأصدق الأمنيات بالصحة والبركة';
  }

  const specBox = document.getElementById('cfg-spec-breakdown');
  if (specBox) {
    specBox.innerHTML = `
      <div class="spec-row"><span>عبوة السدر</span><strong>${calc.jar.label}</strong></div>
      <div class="spec-row"><span>التوأمة المرافقة</span><strong>${calc.pairing.label}</strong></div>
      <div class="spec-row"><span>صندوق التقديم</span><strong>${calc.chest.label}</strong></div>
    `;
  }

  const qtyValEl = document.getElementById('cfg-qty-val');
  const qtySumEl = document.getElementById('cfg-qty-summary');
  const unitEl = document.getElementById('cfg-unit-price');
  const discRow = document.getElementById('cfg-discount-row');
  const discVal = document.getElementById('cfg-discount-val');
  const courierLbl = document.getElementById('cfg-courier-label');
  const shipEl = document.getElementById('cfg-shipping-price');
  const totEl = document.getElementById('cfg-total-price');

  if (qtyValEl) qtyValEl.textContent = String(calc.qty);
  if (qtySumEl) qtySumEl.textContent = `${calc.qty} صندوق`;
  if (unitEl) unitEl.textContent = formatMoney(calc.unitSAR);
  if (discRow && discVal) {
    discRow.hidden = calc.discountRate === 0;
    discVal.textContent = `- ${formatMoney(calc.discountSAR)} (${Math.round(calc.discountRate * 100)}%)`;
  }
  if (courierLbl) courierLbl.textContent = calc.courier.shortName;
  if (shipEl) shipEl.textContent = calc.isFreeShip ? 'مجاني (شحن مؤهّل)' : formatMoney(calc.shippingSAR);
  if (totEl) totEl.textContent = formatMoney(calc.grandTotalSAR);

  document.getElementById('tier-5-pill')?.classList.toggle('active', calc.qty >= 5 && calc.qty < 10);
  document.getElementById('tier-10-pill')?.classList.toggle('active', calc.qty >= 10);
}

function renderCourierTracker() {
  const board = document.getElementById('gcc-tracker-board');
  if (!board) return;
  const route = GCC_COURIERS[appState.activeGCC] || GCC_COURIERS.SA;

  board.innerHTML = `
    <div class="tracker-head">
      <h3>${route.country} (${route.hubs})</h3>
      <div class="tracker-badges">
        <span class="t-badge">مدة التوصيل: ${route.eta}</span>
        <span class="t-badge">رسوم الشحن: ${formatMoney(route.feeSAR)} (مجاني فوق ${formatMoney(route.freeOverSAR)})</span>
      </div>
    </div>
    <div class="tracker-steps">
      ${route.steps.map((st, idx) => `
        <div class="t-step">
          <div class="t-step-num">STAGE 0${idx + 1}</div>
          <h4>${st.title}</h4>
          <p>${st.desc}</p>
        </div>
      `).join('')}
    </div>
  `;
}

function renderFAQ() {
  const list = document.getElementById('monograph-faq-list');
  if (!list) return;
  list.innerHTML = MONOGRAPH_DATA.faqs.map((f, idx) => `
    <div class="m-faq-item ${idx === 0 ? 'open' : ''}">
      <button type="button" class="m-faq-q" aria-expanded="${idx === 0 ? 'true' : 'false'}">
        <span>${f.q}</span>
        ${SVG.chevron}
      </button>
      <div class="m-faq-a">${f.a}</div>
    </div>
  `).join('');
}

function renderOrderDrawer() {
  const itemsEl = document.getElementById('order-cart-items');
  const countEl = document.getElementById('order-count');
  const subEl = document.getElementById('order-sum-sub');
  const shipEl = document.getElementById('order-sum-ship');
  const totEl = document.getElementById('order-sum-total');
  const checkoutBtn = document.getElementById('order-checkout-wa');

  if (!itemsEl) return;

  const totalQty = appState.cart.reduce((sum, item) => sum + item.qty, 0);
  if (countEl) countEl.textContent = String(totalQty);

  if (appState.cart.length === 0) {
    itemsEl.innerHTML = `
      <div class="cart-empty-box">
        <p>سلة الطلبات فارغة حالياً.</p>
        <small>اختر من معرض المقتنيات أو صمّم صندوق هدية من الاستوديو.</small>
      </div>
    `;
    if (subEl) subEl.textContent = formatMoney(0);
    if (shipEl) shipEl.textContent = formatMoney(0);
    if (totEl) totEl.textContent = formatMoney(0);
    if (checkoutBtn) checkoutBtn.disabled = true;
    return;
  }

  let subSAR = 0;
  itemsEl.innerHTML = appState.cart.map((item, idx) => {
    const lineSAR = item.unitSAR * item.qty;
    subSAR += lineSAR;
    return `
      <div class="order-item-card">
        <div class="order-item-top">
          <h4>${item.title}</h4>
          <strong>${formatMoney(lineSAR)}</strong>
        </div>
        <div class="order-item-meta">${item.meta}</div>
        <div class="order-item-actions">
          <div class="qty-stepper">
            <button type="button" data-qty-delta="-1" data-idx="${idx}" aria-label="إنقاص الكمية">-</button>
            <span>${item.qty}</span>
            <button type="button" data-qty-delta="1" data-idx="${idx}" aria-label="زيادة الكمية">+</button>
          </div>
          <button type="button" class="remove-item-btn" data-remove-idx="${idx}">إزالة</button>
        </div>
      </div>
    `;
  }).join('');

  const countryCode = document.getElementById('order-country-select')?.value || appState.studio.courier;
  const route = GCC_COURIERS[countryCode] || GCC_COURIERS.SA;
  const isFree = subSAR >= route.freeOverSAR;
  const shipSAR = isFree ? 0 : route.feeSAR;
  const grandSAR = subSAR + shipSAR;

  if (subEl) subEl.textContent = formatMoney(subSAR);
  if (shipEl) shipEl.textContent = isFree ? 'مجاني (تجاوز حد الشحن المجاني)' : formatMoney(shipSAR);
  if (totEl) totEl.textContent = formatMoney(grandSAR);
  if (checkoutBtn) checkoutBtn.disabled = false;
}

function openOrderDrawer() {
  document.getElementById('order-drawer-backdrop')?.classList.add('open');
  document.getElementById('order-drawer')?.classList.add('open');
  document.getElementById('order-drawer')?.setAttribute('aria-hidden', 'false');
}

function closeOrderDrawer() {
  document.getElementById('order-drawer-backdrop')?.classList.remove('open');
  document.getElementById('order-drawer')?.classList.remove('open');
  document.getElementById('order-drawer')?.setAttribute('aria-hidden', 'true');
}

function sendStudioDirectWhatsApp() {
  const calc = calcStudioTotals();
  const recipient = appState.studio.recipient.trim() || 'غير محدد';
  const dedication = appState.studio.dedication.trim() || 'بدون نص إضافي';

  const lines = [
    `طلب صندوق إهداء مخصص — ${STORE_CONFIG.storeName} (موسم ${STORE_CONFIG.seasonYear})`,
    `العملة المختارة: ${appState.currency}`,
    `--- مكونات الصندوق ---`,
    `عبوة السدر: ${calc.jar.label}`,
    `التوأمة المرافقة: ${calc.pairing.label}`,
    `صندوق التقديم: ${calc.chest.label}`,
    `المناسبة: ${appState.studio.occasion}`,
    `اسم المُهدى إليه: ${recipient}`,
    `نص بطاقة الإهداء: ${dedication}`,
    `الكمية: ${calc.qty} صندوق`,
    calc.discountRate > 0 ? `خصم الكمية (${Math.round(calc.discountRate * 100)}%): -${formatMoney(calc.discountSAR)}` : null,
    `وجهة الشحن الجوي: ${calc.courier.country} (${calc.courier.eta})`,
    `رسوم الشحن: ${calc.isFreeShip ? 'مجاني' : formatMoney(calc.shippingSAR)}`,
    `الإجمالي النهائي: ${formatMoney(calc.grandTotalSAR)}`,
  ].filter(Boolean);

  window.open(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
}

function submitOrderWhatsApp() {
  if (appState.cart.length === 0) return;

  const countryCode = document.getElementById('order-country-select')?.value || 'SA';
  const route = GCC_COURIERS[countryCode] || GCC_COURIERS.SA;
  const name = document.getElementById('order-client-name')?.value.trim();
  const city = document.getElementById('order-client-city')?.value.trim();
  const notes = document.getElementById('order-client-notes')?.value.trim();

  let subSAR = 0;
  const itemLines = appState.cart.map((item, i) => {
    const lineSAR = item.unitSAR * item.qty;
    subSAR += lineSAR;
    return `${i + 1}. ${item.title} (${item.meta}) × ${item.qty} = ${formatMoney(lineSAR)}`;
  });

  const isFree = subSAR >= route.freeOverSAR;
  const shipSAR = isFree ? 0 : route.feeSAR;
  const grandSAR = subSAR + shipSAR;

  const lines = [
    `طلب جديد من ${STORE_CONFIG.storeName} — موسم ${STORE_CONFIG.seasonYear}`,
    `العملة: ${appState.currency}`,
    `--- تفاصيل الطلب ---`,
    ...itemLines,
    `--- الشحن والتوصيل ---`,
    `الوجهة: ${route.country}${city ? ` - ${city}` : ''} (${route.eta})`,
    `الشحن الجوي المبرد: ${isFree ? 'مجاني' : formatMoney(shipSAR)}`,
    `الإجمالي النهائي: ${formatMoney(grandSAR)}`,
    name ? `العميل / الجهة: ${name}` : null,
    notes ? `ملاحظات إضافية: ${notes}` : null,
  ].filter(Boolean);

  window.open(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
}

function bindEvents() {
  window.addEventListener('scroll', () => {
    document.getElementById('monograph-header')?.classList.toggle('scrolled', window.scrollY > 24);
  });

  document.getElementById('currency-switcher')?.addEventListener('click', e => {
    const btn = e.target.closest('.curr-btn');
    if (!btn) return;
    appState.currency = btn.dataset.curr;
    document.querySelectorAll('.curr-btn').forEach(b => b.classList.toggle('active', b === btn));
    renderCollectorGallery();
    renderHamperStudio();
    renderCourierTracker();
    renderOrderDrawer();
  });

  document.getElementById('gallery-filters')?.addEventListener('click', e => {
    const btn = e.target.closest('.filter-chip');
    if (!btn) return;
    appState.category = btn.dataset.cat;
    document.querySelectorAll('.filter-chip').forEach(c => {
      const act = c === btn;
      c.classList.toggle('active', act);
      c.setAttribute('aria-selected', String(act));
    });
    renderCollectorGallery();
  });

  document.getElementById('collector-prod-grid')?.addEventListener('click', e => {
    const sizeBtn = e.target.closest('.size-pill');
    if (sizeBtn) {
      appState.selectedVariant[sizeBtn.dataset.prodId] = Number(sizeBtn.dataset.varIdx);
      renderCollectorGallery();
      return;
    }

    const batchBtn = e.target.closest('[data-open-batch]');
    if (batchBtn) {
      openBatchModal(batchBtn.dataset.openBatch);
      return;
    }

    const addBtn = e.target.closest('[data-add-prod]');
    if (addBtn) {
      const prod = MONOGRAPH_DATA.products.find(p => p.id === addBtn.dataset.addProd);
      if (!prod) return;
      const vIdx = appState.selectedVariant[prod.id] || 0;
      const variant = prod.variants[vIdx];
      const meta = `${variant.label} · دفعة ${prod.batchCode}`;
      const existing = appState.cart.find(c => c.type === 'product' && c.title === prod.name && c.meta === meta);
      if (existing) {
        existing.qty += 1;
      } else {
        appState.cart.push({
          type: 'product',
          title: prod.name,
          meta,
          unitSAR: variant.priceSAR,
          qty: 1,
        });
      }
      renderOrderDrawer();
      openOrderDrawer();
      showToast(`تمت إضافة ${prod.name} (${variant.label}) إلى سلة الطلب`);
    }
  });

  document.getElementById('quick-batch-pills')?.addEventListener('click', e => {
    const pill = e.target.closest('.batch-pill');
    if (!pill) return;
    appState.activeBatch = pill.dataset.batch;
    renderBatchInspector();
  });

  document.getElementById('batch-search-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const raw = document.getElementById('batch-code-input')?.value.trim().toUpperCase();
    if (!raw) return;
    if (MONOGRAPH_DATA.batches[raw]) {
      appState.activeBatch = raw;
      renderBatchInspector();
      openBatchModal(raw);
    } else {
      showToast('رمز الدفعة غير مسجّل — جرّب DOA-2026-014 أو COF-RST-2026-19');
    }
  });

  document.getElementById('close-batch-modal')?.addEventListener('click', closeBatchModal);
  document.getElementById('batch-modal-backdrop')?.addEventListener('click', closeBatchModal);

  document.getElementById('hamper-studio')?.addEventListener('click', e => {
    const card = e.target.closest('.cfg-option-card');
    if (!card) return;
    const grp = card.dataset.cfgGroup;
    const id = card.dataset.cfgId;
    if (grp === 'jar') appState.studio.jarId = id;
    if (grp === 'pairing') appState.studio.pairingId = id;
    if (grp === 'chest') appState.studio.chestId = id;
    renderHamperStudio();
  });

  document.getElementById('cfg-recipient-name')?.addEventListener('input', e => {
    appState.studio.recipient = e.target.value;
    renderHamperStudio();
  });

  document.getElementById('cfg-occasion')?.addEventListener('change', e => {
    appState.studio.occasion = e.target.value;
    renderHamperStudio();
  });

  document.getElementById('cfg-dedication')?.addEventListener('input', e => {
    appState.studio.dedication = e.target.value;
    renderHamperStudio();
  });

  document.getElementById('cfg-courier-select')?.addEventListener('change', e => {
    appState.studio.courier = e.target.value;
    appState.activeGCC = e.target.value;
    const drawerSel = document.getElementById('order-country-select');
    if (drawerSel) drawerSel.value = e.target.value;
    document.querySelectorAll('.gcc-tab').forEach(t => t.classList.toggle('active', t.dataset.gcc === e.target.value));
    renderHamperStudio();
    renderCourierTracker();
    renderOrderDrawer();
  });

  document.getElementById('cfg-qty-minus')?.addEventListener('click', () => {
    if (appState.studio.qty > 1) {
      appState.studio.qty -= 1;
      renderHamperStudio();
    }
  });

  document.getElementById('cfg-qty-plus')?.addEventListener('click', () => {
    appState.studio.qty += 1;
    renderHamperStudio();
  });

  document.getElementById('cfg-add-to-order-btn')?.addEventListener('click', () => {
    const calc = calcStudioTotals();
    const effectiveUnitSAR = calc.boxesNetSAR / calc.qty;
    const recipient = appState.studio.recipient.trim() || 'إهداء خاص';
    appState.cart.push({
      type: 'hamper',
      title: `صندوق إهداء مخصص (${appState.studio.occasion})`,
      meta: `${calc.jar.label} + ${calc.pairing.label} | ${calc.chest.label} | إلى: ${recipient}`,
      unitSAR: effectiveUnitSAR,
      qty: calc.qty,
    });
    renderOrderDrawer();
    openOrderDrawer();
    showToast('تمت إضافة الصندوق المخصص إلى سلة الطلب');
  });

  document.getElementById('cfg-direct-wa-btn')?.addEventListener('click', sendStudioDirectWhatsApp);

  document.getElementById('gcc-country-tabs')?.addEventListener('click', e => {
    const tab = e.target.closest('.gcc-tab');
    if (!tab) return;
    appState.activeGCC = tab.dataset.gcc;
    appState.studio.courier = tab.dataset.gcc;
    document.querySelectorAll('.gcc-tab').forEach(t => t.classList.toggle('active', t === tab));
    const studioSel = document.getElementById('cfg-courier-select');
    const drawerSel = document.getElementById('order-country-select');
    if (studioSel) studioSel.value = appState.activeGCC;
    if (drawerSel) drawerSel.value = appState.activeGCC;
    renderCourierTracker();
    renderHamperStudio();
    renderOrderDrawer();
  });

  document.getElementById('monograph-faq-list')?.addEventListener('click', e => {
    const btn = e.target.closest('.m-faq-q');
    if (!btn) return;
    const item = btn.closest('.m-faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('#monograph-faq-list .m-faq-item').forEach(el => {
      el.classList.remove('open');
      el.querySelector('.m-faq-q')?.setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });

  document.getElementById('open-order-drawer')?.addEventListener('click', openOrderDrawer);
  document.getElementById('close-order-drawer')?.addEventListener('click', closeOrderDrawer);
  document.getElementById('order-drawer-backdrop')?.addEventListener('click', closeOrderDrawer);

  document.getElementById('order-cart-items')?.addEventListener('click', e => {
    const qtyBtn = e.target.closest('[data-qty-delta]');
    if (qtyBtn) {
      const idx = Number(qtyBtn.dataset.idx);
      const delta = Number(qtyBtn.dataset.qtyDelta);
      const item = appState.cart[idx];
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) appState.cart.splice(idx, 1);
      renderOrderDrawer();
      return;
    }

    const remBtn = e.target.closest('[data-remove-idx]');
    if (remBtn) {
      appState.cart.splice(Number(remBtn.dataset.removeIdx), 1);
      renderOrderDrawer();
    }
  });

  document.getElementById('order-country-select')?.addEventListener('change', e => {
    appState.studio.courier = e.target.value;
    appState.activeGCC = e.target.value;
    const studioSel = document.getElementById('cfg-courier-select');
    if (studioSel) studioSel.value = e.target.value;
    document.querySelectorAll('.gcc-tab').forEach(t => t.classList.toggle('active', t.dataset.gcc === e.target.value));
    renderOrderDrawer();
    renderHamperStudio();
    renderCourierTracker();
  });

  document.getElementById('order-checkout-wa')?.addEventListener('click', submitOrderWhatsApp);
}

document.addEventListener('DOMContentLoaded', () => {
  renderStatsAndPillars();
  renderCollectorGallery();
  renderBatchInspector();
  renderHamperStudio();
  renderCourierTracker();
  renderFAQ();
  renderOrderDrawer();
  bindEvents();
});
