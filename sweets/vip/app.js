/* =========================================================
   app.js — صالون البطريق للكيك المخصّص والجيلاتو الطبيعي
   Sunlit Creamery & Bespoke Celebration Salon
   ========================================================= */
'use strict';

const SALON_CONFIG = {
  whatsappNumber: '967782259937',
  brandName: 'حلويات وآيسكريم البطريق',
  salonTitle: 'صالون الاحتفالات والجيلاتو الطبيعي',
};

const SALON_CURRENCIES = {
  USD: { code: 'USD', symbol: '$', rate: 1, prefix: true, roundTo: 1 },
  SAR: { code: 'SAR', symbol: 'ر.س', rate: 3.75, prefix: false, roundTo: 1 },
  YER: { code: 'YER', symbol: 'ر.ي', rate: 535, prefix: false, roundTo: 50 },
};

const SALON_DATA = {
  highlights: [
    { value: '+1,850', label: 'طلب منفذ وتقييم موثق' },
    { value: '100%', label: 'جيلاتو حليب وفواكه طازجة' },
    { value: '4.9 / 5', label: 'معدل رضا ضيوف البطريق' },
  ],

  galleryCategories: [
    { id: 'all', name: 'جميع المختارات' },
    { id: 'cakes', name: 'كيكات الاحتفال' },
    { id: 'gelato', name: 'الجيلاتو والمنعشات' },
    { id: 'hospitality', name: 'أطباق الضيافة' },
  ],

  creations: [
    {
      id: 'belgian-ganache-cake',
      category: 'cakes',
      tag: 'الأكثر طلباً',
      ready: 'تجهيز مسبق: ساعتان',
      title: 'كيكة الشوكولاتة البلجيكية والجاناش',
      desc: 'طبقات إسفنج كاكاو داكن 70% مغلفة بكريمة الشوكولاتة البلجيكية ووردات الجاناش المخملي.',
      img: '../assets/images/dessert-1.jpg',
      variants: [
        { label: '1 كجم (8-10 أشخاص)', priceUSD: 32 },
        { label: '2 كجم (18-22 شخصاً)', priceUSD: 56 },
      ],
    },
    {
      id: 'pistachio-berry-cake',
      category: 'cakes',
      tag: 'اختيار الصالون',
      ready: 'تجهيز مسبق: 3 ساعات',
      title: 'كيكة الفستق الحلبي والتوت البري',
      desc: 'إسفنج فستق حلبي طري محشو بكريمة الماسكاربوني وحبات التوت الأحمر الطازجة.',
      img: '../assets/images/dessert-3.jpg',
      variants: [
        { label: '1 كجم (8-10 أشخاص)', priceUSD: 36 },
        { label: '2 كجم (18-22 شخصاً)', priceUSD: 64 },
      ],
    },
    {
      id: 'cookies-gelato-parfait',
      category: 'gelato',
      tag: 'جيلاتو المعمل',
      ready: 'استلام فوري مبرد',
      title: 'بارفيه جيلاتو الشوكولاتة والكوكيز',
      desc: 'كأس جيلاتو فانيليا وشوكولاتة طبيعية بطبقات الكوكيز المقرمش وصوص الشوكولاتة الغني.',
      img: '../assets/images/dessert-2.jpg',
      variants: [
        { label: 'كأس فاخر مفرد', priceUSD: 6 },
        { label: 'بوكس عائلي (4 كؤوس)', priceUSD: 21 },
      ],
    },
    {
      id: 'raspberry-cream-bars',
      category: 'gelato',
      tag: 'طبيعي 100%',
      ready: 'استلام فوري من الثلاجة',
      title: 'أعواد جيلاتو الرازبيري والكريمة الطبيعية',
      desc: 'أعواد آيسكريم محضرة يومياً من التوت الأحمر الطازج وحليب المزارع دون نكهات صناعية.',
      img: '../assets/images/dessert-4.jpg',
      variants: [
        { label: 'عبوة 6 أعواد', priceUSD: 12 },
        { label: 'عبوة 12 عوداً', priceUSD: 22 },
      ],
    },
    {
      id: 'french-berry-crepes',
      category: 'hospitality',
      tag: 'ضيافة فاخرة',
      ready: 'تجهيز خلال 30 دقيقة',
      title: 'لفائف الكريب الفرنسي بالشانتيي والفراولة',
      desc: 'لفائف كريب ذهبية محشوة بكريمة الشانتيي المخفوقة والفراولة والتوت الطازج.',
      img: '../assets/images/dessert-5.jpg',
      variants: [
        { label: 'طبق 8 لفائف', priceUSD: 17 },
        { label: 'صينية 16 لفافة', priceUSD: 31 },
      ],
    },
    {
      id: 'tropical-sorbet-coolers',
      category: 'gelato',
      tag: 'سوربيه منعش',
      ready: 'تحضير فوري',
      title: 'مشروبات السوربيه والفواكه الاستوائية',
      desc: 'ثلاثية طبيعية باردة من سوربيه المانجو والليمون بالنعناع وفاكهة التنين بالتوت.',
      img: '../assets/images/dessert-6.jpg',
      variants: [
        { label: 'طقم 3 أكواب', priceUSD: 9 },
        { label: 'بوكس 6 أكواب', priceUSD: 16 },
      ],
    },
  ],

  cakeStudio: {
    sizes: [
      { id: '1kg', label: '1 كجم', servings: '8 - 10 أشخاص', tiers: 1, tierText: 'طبقة واحدة', leadTime: 'تجهيز خلال 4 ساعات', priceUSD: 32 },
      { id: '2kg', label: '2 كجم', servings: '18 - 22 شخصاً', tiers: 2, tierText: 'طابقان', leadTime: 'تجهيز خلال 6 ساعات', priceUSD: 58 },
      { id: '3.5kg', label: '3.5 كجم', servings: '35 - 40 شخصاً', tiers: 3, tierText: '3 طوابق احتفالية', leadTime: 'حجز مسبق 24 ساعة', priceUSD: 92 },
    ],
    sponges: [
      { id: 'vanilla', label: 'فانيليا مدغشقر الطبيعية', extraUSD: 0 },
      { id: 'chocolate', label: 'شوكولاتة بلجيكية داكنة', extraUSD: 3 },
      { id: 'redvelvet', label: 'ريد فيلفيت مخملي', extraUSD: 4 },
      { id: 'pistachio', label: 'فستق حلبي محمّص', extraUSD: 6 },
    ],
    fillings: [
      { id: 'hazelnut', label: 'كرانشي البندق والبرالين', color: '#8A522C', extraUSD: 0 },
      { id: 'berry', label: 'كومبوت التوت والفراولة', color: '#9E2A4B', extraUSD: 2 },
      { id: 'caramel', label: 'كراميل مملح وبسكويت مقرمش', color: '#C6813E', extraUSD: 2 },
      { id: 'pistachio-mousse', label: 'موس الفستق والشوكولاتة البيضاء', color: '#4B6B53', extraUSD: 4 },
    ],
    frostings: [
      { id: 'vanilla-cream', label: 'فانيليا كريمية دافئة', bg: '#FFF3E3', ribbon: '#C6813E' },
      { id: 'pistachio-sage', label: 'بستاشيو سيج ناعم', bg: '#DCE8DF', ribbon: '#4B6B53' },
      { id: 'raspberry-blush', label: 'رازبيري باستيل وردي', bg: '#F9DCE4', ribbon: '#9E2A4B' },
      { id: 'cacao-ganache', label: 'جاناش كاكاو داكن', bg: '#4A2A1B', ribbon: '#E6B88A' },
    ],
    extras: [
      { id: 'topper', label: 'تاج عبارة أكريليك + شموع احتفالية', priceUSD: 4 },
      { id: 'ribbon-gift', label: 'تغليف هدايا وشريطة حريرية فاخرة', priceUSD: 3 },
      { id: 'gelato-pair', label: 'إضافة عبوة 6 كرات جيلاتو مبردة مرافقة', priceUSD: 10 },
    ],
  },

  boxPresets: [
    {
      id: 'family',
      label: 'جمعة عائلية',
      guests: '10 - 15 ضيفاً',
      quantities: { 'gelato-family': 1, 'crepe-box': 1, 'pannacotta-set': 1, 'parfait-box': 0, 'sorbet-pack': 0, 'celebration-cake': 0 },
    },
    {
      id: 'graduation',
      label: 'تخرج ونجاح',
      guests: '20 - 30 ضيفاً',
      quantities: { 'gelato-family': 1, 'crepe-box': 1, 'pannacotta-set': 1, 'parfait-box': 1, 'sorbet-pack': 1, 'celebration-cake': 1 },
    },
    {
      id: 'engagement',
      label: 'خطوبة واستقبال',
      guests: '40 - 60 ضيفاً',
      quantities: { 'gelato-family': 2, 'crepe-box': 2, 'pannacotta-set': 2, 'parfait-box': 2, 'sorbet-pack': 1, 'celebration-cake': 1 },
    },
    {
      id: 'custom',
      label: 'تكوين حر',
      guests: 'اختر بنفسك',
      quantities: null,
    },
  ],

  boxItems: [
    {
      id: 'gelato-family',
      title: 'عبوة جيلاتو البطريق العائلية',
      meta: 'أعواد وكرات جيلاتو طبيعي بنكهات التوت والفانيليا (يكفي 8 أشخاص)',
      img: '../assets/images/dessert-4.jpg',
      servings: 8,
      priceUSD: 18,
    },
    {
      id: 'crepe-box',
      title: 'بوكس لفائف الكريب الفرنسي بالتوت',
      meta: '12 لفافة كريب محشوة بالشانتيي والفراولة الطازجة (يكفي 10 أشخاص)',
      img: '../assets/images/dessert-5.jpg',
      servings: 10,
      priceUSD: 24,
    },
    {
      id: 'pannacotta-set',
      title: 'طقم جارات البانا كوتا بالفراولة',
      meta: '8 جارات زجاجية من كريمة الفانيليا والفراولة الطازجة (يكفي 8 أشخاص)',
      img: '../assets/images/dessert-hero.jpg',
      servings: 8,
      priceUSD: 26,
    },
    {
      id: 'parfait-box',
      title: 'بوكس بارفيه الجيلاتو والكوكيز',
      meta: '6 كؤوس جيلاتو شوكولاتة وكوكيز مقرمش مع صوص بلجيكي (يكفي 6 أشخاص)',
      img: '../assets/images/dessert-2.jpg',
      servings: 6,
      priceUSD: 25,
    },
    {
      id: 'sorbet-pack',
      title: 'تشكيلة مشروبات السوربيه الاستوائية',
      meta: '6 أكواب مبردة بنكهات المانجو والليمون بالنعناع والتنين (يكفي 6 أشخاص)',
      img: '../assets/images/dessert-6.jpg',
      servings: 6,
      priceUSD: 16,
    },
    {
      id: 'celebration-cake',
      title: 'كيكة احتفال كاملة مرافقة للباقة',
      meta: 'كيكة 1 كجم بنكهة الفستق والتوت أو الشوكولاتة البلجيكية (يكفي 10 أشخاص)',
      img: '../assets/images/dessert-3.jpg',
      servings: 10,
      priceUSD: 34,
    },
  ],

  boxExtras: [
    { id: 'thermal-bag', label: 'حقيبة حفظ البرودة العازلة (3 ساعات) — مجاناً عند 3+ بوكسات', priceUSD: 3, freeAtBoxes: 3 },
    { id: 'greeting-card', label: 'بطاقة تهنئة مطبوعة بشعار البطريق وعبارتك الخاصة', priceUSD: 2, freeAtBoxes: 0 },
    { id: 'wooden-cutlery', label: 'طقم ملاعق وصحون ضيافة خشبية صديقة للبيئة', priceUSD: 4, freeAtBoxes: 0 },
  ],

  branches: [
    {
      id: 'hadda',
      name: 'الفرع الرئيسي — شارع حدة',
      address: 'شارع حدة، بجوار مركز الكميم التجاري',
      hours: 'يومياً: 10:00 صباحاً – 1:30 فجراً',
    },
    {
      id: 'asbahi',
      name: 'فرع الأصبحي — حي الأصبحي',
      address: 'شارع الأصبحي العام، تقاطع شارع 24',
      hours: 'يومياً: 11:00 صباحاً – 1:00 فجراً',
    },
  ],

  timeSlots: [
    'الصباح 11:00 - 1:00',
    'العصر 4:00 - 6:30',
    'المساء 7:00 - 9:30',
    'ليلاً 10:00 - 12:30',
  ],

  reviews: [
    {
      name: 'سارة المهيدب',
      meta: 'كيكة تخرج مخصّصة 2 كجم',
      text: 'صمّمت كيكة تخرج أختي بنكهة الفستق والتوت مع عبارة الإهداء، واستلمتها مبردة من فرع حدة في موعدها تماماً دون أي انتظار.',
    },
    {
      name: 'عبدالله الحاشدي',
      meta: 'باقة جمعة عائلية + جيلاتو',
      text: 'منسّق البوكسات سهل جداً! اخترنا جمعة عائلية مع جارات البانا كوتا والكريب وحقيبة التبريد، وصلت كل الأصناف طازجة ومرتبة.',
    },
    {
      name: 'ريم القحطاني',
      meta: 'استوديو الكيك المخصّص',
      text: 'المعاينة المباشرة للألوان والحشوات ساعدتني أختار التغليف المناسب لحفلة عيد الميلاد، والطعم طبيعي ومتوازن.',
    },
    {
      name: 'محمد الصنعاني',
      meta: 'عميل دائم — فرع الأصبحي',
      text: 'جيلاتو الرازبيري والكوكيز بارفيه في قمة الانتعاش. جدولة الاستلام عبر الموقع والواتساب تختصر علينا الزحمة دائماً.',
    },
  ],

  faqs: [
    {
      q: 'كم يستغرق تجهيز الكيكة المصمّمة في استوديو الكيك؟',
      a: 'كيكات 1 كجم تُجهز خلال 4 ساعات من تأكيد الطلب، وأحجام 2 كجم خلال 6 ساعات، بينما يُفضّل حجز كيكات الـ 3 طوابق (3.5 كجم) قبل 24 ساعة لإتقان التزيين والتبريد.',
    },
    {
      q: 'كيف تحفظون برودة الجيلاتو وبوكسات الضيافة عند الاستلام؟',
      a: 'نحفظ جميع الطلبيات في ثلاجات الاستلام السريع بدرجة حرارة مثالية، كما نمنح حقيبة حفظ البرودة العازلة مجاناً عند تنسيق 3 بوكسات أو أكثر في باقة الضيافة.',
    },
    {
      q: 'ما قيمة خصم التجميع التلقائي في منسّق بوكسات الضيافة؟',
      a: 'عند اختيار 3 أو 4 بوكسات تحصل تلقائياً على خصم 10% مع حقيبة تبريد مجانية، وعند اختيار 5 بوكسات فأكثر يرتفع الخصم تلقائياً إلى 15%.',
    },
    {
      q: 'هل يمكنني تغيير العملة ومشاهدة الأسعار بالريال اليمني أو السعودي أو الدولار؟',
      a: 'نعم، يمكنك التبديل في أي لحظة من أعلى الصفحة بين USD و SAR و YER لتُحدّث كل الأسعار وحاسبة الكيك والبوكسات والسلة فوراً.',
    },
  ],
};

/* ── Application State ───────────────────────────────────── */
const salonState = {
  currency: 'USD',
  activeCategory: 'all',
  selectedVariants: {},
  cake: {
    sizeId: '1kg',
    spongeId: 'vanilla',
    fillingId: 'hazelnut',
    frostingId: 'vanilla-cream',
    occasion: 'عيد ميلاد سعيد',
    message: 'أجمل التهاني وأحلى اللحظات',
    extras: new Set(),
  },
  boxes: {
    presetId: 'family',
    quantities: {
      'gelato-family': 1,
      'crepe-box': 1,
      'pannacotta-set': 1,
      'parfait-box': 0,
      'sorbet-pack': 0,
      'celebration-cake': 0,
    },
    extras: new Set(['thermal-bag']),
    giftNote: '',
  },
  pickup: {
    branchId: 'hadda',
    date: getTodayISO(),
    slot: 'العصر 4:00 - 6:30',
    fulfillment: 'استلام مباشر من ثلاجة الحجز السريع',
  },
  cart: [],
};

function getTodayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatSalonMoney(usdAmount) {
  const cfg = SALON_CURRENCIES[salonState.currency];
  let converted = usdAmount * cfg.rate;
  if (cfg.roundTo > 1) {
    converted = Math.round(converted / cfg.roundTo) * cfg.roundTo;
  } else {
    converted = Math.round(converted);
  }
  const formatted = converted.toLocaleString('en-US');
  return cfg.prefix ? `${cfg.symbol}${formatted}` : `${formatted} ${cfg.symbol}`;
}

/* ── Init Lifecycle ──────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  SALON_DATA.creations.forEach((item) => {
    salonState.selectedVariants[item.id] = 0;
  });

  initHeaderScroll();
  initCurrencySwitcher();
  initMobileNav();
  initCartDrawer();

  renderHighlights();
  renderGalleryTabs();
  renderCreationsGrid();

  initCakeStudio();
  initBoxesBuilder();
  initPickupScheduler();
  initAppTabs();
  renderReviews();
  renderFaqs();
  renderCart();
});

function initHeaderScroll() {
  const header = document.getElementById('salon-header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });
}

function initCurrencySwitcher() {
  const wrap = document.getElementById('salon-currency-switcher');
  if (!wrap) return;
  wrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.curr-btn');
    if (!btn) return;
    salonState.currency = btn.dataset.curr;
    wrap.querySelectorAll('.curr-btn').forEach((el) => {
      el.classList.toggle('active', el.dataset.curr === salonState.currency);
    });
    renderCreationsGrid();
    renderCakeSizes();
    renderCakeExtras();
    updateCakePreview();
    renderBoxItems();
    renderBoxExtras();
    updateBoxesSummary();
    renderCart();
  });
}

function initMobileNav() {
  const openBtn = document.getElementById('open-mobile-nav');
  const closeBtn = document.getElementById('close-mobile-nav');
  const drawer = document.getElementById('mobile-nav-drawer');
  const backdrop = document.getElementById('mobile-nav-backdrop');
  if (!openBtn || !drawer || !backdrop) return;

  const toggle = (open) => {
    drawer.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
  };

  openBtn.addEventListener('click', () => toggle(true));
  if (closeBtn) closeBtn.addEventListener('click', () => toggle(false));
  backdrop.addEventListener('click', () => toggle(false));
  drawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => toggle(false));
  });
}

/* ── Hero Highlights & Sunlit Gallery ────────────────────── */
function renderHighlights() {
  const grid = document.getElementById('salon-highlights-grid');
  if (!grid) return;
  grid.innerHTML = SALON_DATA.highlights.map((h) => `
    <div class="highlight-cell">
      <strong>${h.value}</strong>
      <span>${h.label}</span>
    </div>
  `).join('');
}

function renderGalleryTabs() {
  const wrap = document.getElementById('gallery-filter-tabs');
  if (!wrap) return;
  wrap.innerHTML = SALON_DATA.galleryCategories.map((cat) => `
    <button type="button"
      class="filter-tab-btn ${cat.id === salonState.activeCategory ? 'active' : ''}"
      data-cat="${cat.id}"
      role="tab"
      aria-selected="${cat.id === salonState.activeCategory}">
      ${cat.name}
    </button>
  `).join('');

  wrap.onclick = (e) => {
    const btn = e.target.closest('.filter-tab-btn');
    if (!btn) return;
    salonState.activeCategory = btn.dataset.cat;
    renderGalleryTabs();
    renderCreationsGrid();
  };
}

function renderCreationsGrid() {
  const grid = document.getElementById('creations-grid');
  if (!grid) return;

  const list = salonState.activeCategory === 'all'
    ? SALON_DATA.creations
    : SALON_DATA.creations.filter((item) => item.category === salonState.activeCategory);

  grid.innerHTML = list.map((item) => {
    const vIdx = salonState.selectedVariants[item.id] || 0;
    const activeVariant = item.variants[vIdx];
    const variantsHtml = item.variants.map((v, idx) => `
      <button type="button"
        class="variant-pill ${idx === vIdx ? 'active' : ''}"
        data-item-id="${item.id}"
        data-v-idx="${idx}">
        ${v.label}
      </button>
    `).join('');

    return `
      <article class="creation-card">
        <div class="creation-media">
          <img src="${item.img}" alt="${item.title}" loading="lazy">
          <span class="creation-tag">${item.tag}</span>
          <span class="creation-ready">${item.ready}</span>
        </div>
        <div class="creation-body">
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
          <div class="variant-pills">${variantsHtml}</div>
          <div class="creation-foot">
            <span class="creation-price">${formatSalonMoney(activeVariant.priceUSD)}</span>
            <button type="button" class="btn-add-chip" data-add-creation="${item.id}">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              <span>أضف للسلة</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.onclick = (e) => {
    const vBtn = e.target.closest('.variant-pill');
    if (vBtn) {
      salonState.selectedVariants[vBtn.dataset.itemId] = Number(vBtn.dataset.vIdx);
      renderCreationsGrid();
      return;
    }
    const addBtn = e.target.closest('[data-add-creation]');
    if (addBtn) {
      addCreationToCart(addBtn.dataset.addCreation);
    }
  };
}

function addCreationToCart(itemId) {
  const item = SALON_DATA.creations.find((x) => x.id === itemId);
  if (!item) return;
  const vIdx = salonState.selectedVariants[item.id] || 0;
  const variant = item.variants[vIdx];
  const key = `creation:${item.id}:${vIdx}`;

  const existing = salonState.cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    salonState.cart.push({
      key,
      title: item.title,
      meta: variant.label,
      unitPriceUSD: variant.priceUSD,
      qty: 1,
    });
  }
  renderCart();
  showToast(`تمت إضافة "${item.title}" إلى السلة`);
}

/* ── Signature Custom Celebration Cake Configurator ──────── */
function initCakeStudio() {
  renderCakeSizes();
  renderCakeSponges();
  renderCakeFillings();
  renderCakeFrostings();
  renderCakeExtras();

  const occSelect = document.getElementById('cake-occasion-select');
  const msgInput = document.getElementById('cake-message-input');
  const addBtn = document.getElementById('add-custom-cake-btn');

  if (occSelect) {
    occSelect.addEventListener('change', (e) => {
      salonState.cake.occasion = e.target.value;
      updateCakePreview();
    });
  }

  if (msgInput) {
    msgInput.addEventListener('input', (e) => {
      salonState.cake.message = e.target.value.trim() || 'أجمل التهاني مع البطريق';
      updateCakePreview();
    });
  }

  if (addBtn) {
    addBtn.addEventListener('click', addCustomCakeToCart);
  }

  updateCakePreview();
}

function renderCakeSizes() {
  const wrap = document.getElementById('cake-size-options');
  if (!wrap) return;
  wrap.innerHTML = SALON_DATA.cakeStudio.sizes.map((s) => `
    <button type="button" class="size-btn ${salonState.cake.sizeId === s.id ? 'active' : ''}" data-size-id="${s.id}">
      <strong>${s.label}</strong>
      <span>${s.servings}</span>
      <div class="size-price">${formatSalonMoney(s.priceUSD)}</div>
    </button>
  `).join('');

  wrap.onclick = (e) => {
    const btn = e.target.closest('[data-size-id]');
    if (!btn) return;
    salonState.cake.sizeId = btn.dataset.sizeId;
    renderCakeSizes();
    updateCakePreview();
  };
}

function renderCakeSponges() {
  const wrap = document.getElementById('cake-sponge-options');
  if (!wrap) return;
  wrap.innerHTML = SALON_DATA.cakeStudio.sponges.map((sp) => `
    <button type="button" class="opt-pill-btn ${salonState.cake.spongeId === sp.id ? 'active' : ''}" data-sponge-id="${sp.id}">
      <span>${sp.label}</span>
      <small>${sp.extraUSD > 0 ? `+${sp.extraUSD}$` : 'مشمول'}</small>
    </button>
  `).join('');

  wrap.onclick = (e) => {
    const btn = e.target.closest('[data-sponge-id]');
    if (!btn) return;
    salonState.cake.spongeId = btn.dataset.spongeId;
    renderCakeSponges();
    updateCakePreview();
  };
}

function renderCakeFillings() {
  const wrap = document.getElementById('cake-filling-options');
  if (!wrap) return;
  wrap.innerHTML = SALON_DATA.cakeStudio.fillings.map((fl) => `
    <button type="button" class="opt-pill-btn ${salonState.cake.fillingId === fl.id ? 'active' : ''}" data-filling-id="${fl.id}">
      <span>${fl.label}</span>
      <small>${fl.extraUSD > 0 ? `+${fl.extraUSD}$` : 'مشمول'}</small>
    </button>
  `).join('');

  wrap.onclick = (e) => {
    const btn = e.target.closest('[data-filling-id]');
    if (!btn) return;
    salonState.cake.fillingId = btn.dataset.fillingId;
    renderCakeFillings();
    updateCakePreview();
  };
}

function renderCakeFrostings() {
  const wrap = document.getElementById('cake-frosting-options');
  if (!wrap) return;
  wrap.innerHTML = SALON_DATA.cakeStudio.frostings.map((fr) => `
    <button type="button" class="frosting-btn ${salonState.cake.frostingId === fr.id ? 'active' : ''}" data-frosting-id="${fr.id}">
      <span class="frosting-swatch" style="background:${fr.bg};"></span>
      <span>${fr.label}</span>
    </button>
  `).join('');

  wrap.onclick = (e) => {
    const btn = e.target.closest('[data-frosting-id]');
    if (!btn) return;
    salonState.cake.frostingId = btn.dataset.frostingId;
    renderCakeFrostings();
    updateCakePreview();
  };
}

function renderCakeExtras() {
  const wrap = document.getElementById('cake-extras-list');
  if (!wrap) return;
  wrap.innerHTML = SALON_DATA.cakeStudio.extras.map((ex) => {
    const checked = salonState.cake.extras.has(ex.id);
    return `
      <label class="extra-check-row">
        <span class="extra-check-left">
          <input type="checkbox" data-cake-extra="${ex.id}" ${checked ? 'checked' : ''}>
          <span>${ex.label}</span>
        </span>
        <span class="extra-check-price">+${formatSalonMoney(ex.priceUSD)}</span>
      </label>
    `;
  }).join('');

  wrap.onchange = (e) => {
    const cb = e.target.closest('[data-cake-extra]');
    if (!cb) return;
    if (cb.checked) salonState.cake.extras.add(cb.dataset.cakeExtra);
    else salonState.cake.extras.delete(cb.dataset.cakeExtra);
    updateCakePreview();
  };
}

function getCakeComputed() {
  const size = SALON_DATA.cakeStudio.sizes.find((s) => s.id === salonState.cake.sizeId);
  const sponge = SALON_DATA.cakeStudio.sponges.find((s) => s.id === salonState.cake.spongeId);
  const filling = SALON_DATA.cakeStudio.fillings.find((f) => f.id === salonState.cake.fillingId);
  const frosting = SALON_DATA.cakeStudio.frostings.find((f) => f.id === salonState.cake.frostingId);
  const extrasList = SALON_DATA.cakeStudio.extras.filter((ex) => salonState.cake.extras.has(ex.id));
  const extrasUSD = extrasList.reduce((sum, ex) => sum + ex.priceUSD, 0);
  const totalUSD = size.priceUSD + sponge.extraUSD + filling.extraUSD + extrasUSD;
  return { size, sponge, filling, frosting, extrasList, totalUSD };
}

function updateCakePreview() {
  const { size, sponge, filling, frosting, extrasList, totalUSD } = getCakeComputed();

  const tierBadge = document.getElementById('preview-tier-badge');
  const leadtimeEl = document.getElementById('preview-leadtime');
  const occLabel = document.getElementById('preview-occasion-label');
  const msgEl = document.getElementById('preview-message-text');
  const sizeSum = document.getElementById('preview-size-summary');
  const spongeSum = document.getElementById('preview-sponge-summary');
  const fillingSum = document.getElementById('preview-filling-summary');
  const frostingSum = document.getElementById('preview-frosting-summary');
  const extrasRow = document.getElementById('preview-extras-row');
  const extrasSum = document.getElementById('preview-extras-summary');
  const totalEl = document.getElementById('cake-studio-total');
  const tiersWrap = document.getElementById('cake-tiers-render');

  if (tierBadge) tierBadge.textContent = `${size.label} · ${size.tierText}`;
  if (leadtimeEl) leadtimeEl.textContent = size.leadTime;
  if (occLabel) occLabel.textContent = salonState.cake.occasion;
  if (msgEl) msgEl.textContent = salonState.cake.message;
  if (sizeSum) sizeSum.textContent = `${size.label} (${size.servings})`;
  if (spongeSum) spongeSum.textContent = sponge.label;
  if (fillingSum) fillingSum.textContent = filling.label;
  if (frostingSum) frostingSum.textContent = frosting.label;
  if (extrasRow && extrasSum) {
    if (extrasList.length > 0) {
      extrasRow.style.display = 'flex';
      extrasSum.textContent = extrasList.map((e) => e.label).join(' + ');
    } else {
      extrasRow.style.display = 'none';
    }
  }
  if (totalEl) totalEl.textContent = formatSalonMoney(totalUSD);

  if (tiersWrap) {
    const classes = size.tiers === 3
      ? ['cake-tier--top', 'cake-tier--mid', 'cake-tier--base']
      : size.tiers === 2
        ? ['cake-tier--mid', 'cake-tier--base']
        : ['cake-tier--base'];

    const topperHtml = salonState.cake.extras.has('topper') ? '<div class="cake-topper-arch"></div>' : '';
    const tiersHtml = classes.map((cls) => `
      <div class="cake-tier ${cls}" style="background:${frosting.bg};">
        <span class="cake-tier-filling" style="background:${filling.color};"></span>
        <span class="cake-tier-ribbon" style="background:${frosting.ribbon};"></span>
      </div>
    `).join('');

    tiersWrap.innerHTML = `${topperHtml}${tiersHtml}<div class="cake-stand"></div>`;
  }
}

function addCustomCakeToCart() {
  const { size, sponge, filling, frosting, extrasList, totalUSD } = getCakeComputed();
  const extrasText = extrasList.length ? ` | إضافات: ${extrasList.map((e) => e.label).join('، ')}` : '';
  const meta = `${size.label} (${size.tierText}) | إسفنج: ${sponge.label} | حشوة: ${filling.label} | تغليف: ${frosting.label}${extrasText} | عبارة: "${salonState.cake.message}" (${salonState.cake.occasion})`;

  salonState.cart.push({
    key: `cake:${Date.now()}`,
    title: `كيكة احتفال مخصّصة (${size.label})`,
    meta,
    unitPriceUSD: totalUSD,
    qty: 1,
  });

  renderCart();
  openCartDrawer();
  showToast('تمت إضافة الكيكة المخصّصة إلى السلة');
}

/* ── Occasion & Hospitality Boxes Builder ────────────────── */
function initBoxesBuilder() {
  renderBoxPresets();
  renderBoxItems();
  renderBoxExtras();
  updateBoxesSummary();

  const noteInput = document.getElementById('box-gift-note');
  if (noteInput) {
    noteInput.addEventListener('input', (e) => {
      salonState.boxes.giftNote = e.target.value.trim();
    });
  }

  const addBundleBtn = document.getElementById('add-box-bundle-btn');
  const sendWaBtn = document.getElementById('send-box-wa-btn');
  if (addBundleBtn) addBundleBtn.addEventListener('click', addBoxBundleToCart);
  if (sendWaBtn) sendWaBtn.addEventListener('click', sendBoxBundleWhatsApp);
}

function renderBoxPresets() {
  const row = document.getElementById('box-presets-row');
  if (!row) return;
  row.innerHTML = SALON_DATA.boxPresets.map((p) => `
    <button type="button" class="preset-btn ${salonState.boxes.presetId === p.id ? 'active' : ''}" data-preset-id="${p.id}">
      <strong>${p.label}</strong>
      <small>${p.guests}</small>
    </button>
  `).join('');

  row.onclick = (e) => {
    const btn = e.target.closest('[data-preset-id]');
    if (!btn) return;
    const preset = SALON_DATA.boxPresets.find((p) => p.id === btn.dataset.presetId);
    if (!preset) return;
    salonState.boxes.presetId = preset.id;
    if (preset.quantities) {
      salonState.boxes.quantities = { ...preset.quantities };
    }
    renderBoxPresets();
    renderBoxItems();
    renderBoxExtras();
    updateBoxesSummary();
    showToast(`تم تطبيق باقة: ${preset.label}`);
  };
}

function renderBoxItems() {
  const grid = document.getElementById('boxes-items-grid');
  if (!grid) return;

  grid.innerHTML = SALON_DATA.boxItems.map((item) => {
    const qty = salonState.boxes.quantities[item.id] || 0;
    return `
      <div class="box-item-card ${qty > 0 ? 'has-qty' : ''}">
        <div class="box-item-thumb">
          <img src="${item.img}" alt="${item.title}" loading="lazy">
        </div>
        <div class="box-item-body">
          <strong>${item.title}</strong>
          <span>${item.meta}</span>
          <div class="box-item-controls">
            <span class="box-unit-price">${formatSalonMoney(item.priceUSD)}</span>
            <div class="qty-stepper">
              <button type="button" class="qty-btn" data-box-qty="dec" data-box-id="${item.id}" aria-label="إنقاص الكمية">-</button>
              <span class="qty-val">${qty}</span>
              <button type="button" class="qty-btn" data-box-qty="inc" data-box-id="${item.id}" aria-label="زيادة الكمية">+</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  grid.onclick = (e) => {
    const btn = e.target.closest('[data-box-qty]');
    if (!btn) return;
    const id = btn.dataset.boxId;
    const cur = salonState.boxes.quantities[id] || 0;
    salonState.boxes.quantities[id] = btn.dataset.boxQty === 'inc'
      ? Math.min(10, cur + 1)
      : Math.max(0, cur - 1);
    salonState.boxes.presetId = 'custom';
    renderBoxPresets();
    renderBoxItems();
    renderBoxExtras();
    updateBoxesSummary();
  };
}

function renderBoxExtras() {
  const wrap = document.getElementById('box-extras-grid');
  if (!wrap) return;
  const totalBoxes = Object.values(salonState.boxes.quantities).reduce((a, b) => a + b, 0);

  wrap.innerHTML = SALON_DATA.boxExtras.map((ex) => {
    const checked = salonState.boxes.extras.has(ex.id);
    const isFree = ex.freeAtBoxes > 0 && totalBoxes >= ex.freeAtBoxes;
    return `
      <label class="extra-check-row">
        <span class="extra-check-left">
          <input type="checkbox" data-box-extra="${ex.id}" ${checked ? 'checked' : ''}>
          <span>${ex.label}</span>
        </span>
        <span class="extra-check-price">${isFree ? 'مجاني' : `+${formatSalonMoney(ex.priceUSD)}`}</span>
      </label>
    `;
  }).join('');

  wrap.onchange = (e) => {
    const cb = e.target.closest('[data-box-extra]');
    if (!cb) return;
    if (cb.checked) salonState.boxes.extras.add(cb.dataset.boxExtra);
    else salonState.boxes.extras.delete(cb.dataset.boxExtra);
    updateBoxesSummary();
  };
}

function getBoxesComputed() {
  let totalBoxes = 0;
  let totalServings = 0;
  let itemsGrossUSD = 0;
  const lines = [];

  SALON_DATA.boxItems.forEach((item) => {
    const qty = salonState.boxes.quantities[item.id] || 0;
    if (qty > 0) {
      totalBoxes += qty;
      totalServings += qty * item.servings;
      const lineUSD = qty * item.priceUSD;
      itemsGrossUSD += lineUSD;
      lines.push({ label: `${item.title} × ${qty}`, totalUSD: lineUSD });
    }
  });

  let extrasUSD = 0;
  SALON_DATA.boxExtras.forEach((ex) => {
    if (salonState.boxes.extras.has(ex.id)) {
      const isFree = ex.freeAtBoxes > 0 && totalBoxes >= ex.freeAtBoxes;
      const cost = isFree ? 0 : ex.priceUSD;
      extrasUSD += cost;
      lines.push({ label: ex.label.split(' — ')[0], totalUSD: cost, isFree });
    }
  });

  const discountPct = totalBoxes >= 5 ? 15 : totalBoxes >= 3 ? 10 : 0;
  const grossUSD = itemsGrossUSD + extrasUSD;
  const discountUSD = Math.round(itemsGrossUSD * (discountPct / 100));
  const netUSD = Math.max(0, grossUSD - discountUSD);

  return { totalBoxes, totalServings, lines, discountPct, grossUSD, discountUSD, netUSD };
}

function updateBoxesSummary() {
  const { totalBoxes, totalServings, lines, discountPct, grossUSD, discountUSD, netUSD } = getBoxesComputed();

  const countEl = document.getElementById('boxes-count-summary');
  const servingsEl = document.getElementById('boxes-servings-summary');
  const barEl = document.getElementById('boxes-bundle-bar');
  const hintEl = document.getElementById('boxes-discount-hint');
  const linesEl = document.getElementById('boxes-summary-lines');
  const grossEl = document.getElementById('boxes-gross-total');
  const discRow = document.getElementById('boxes-discount-row');
  const discLabel = document.getElementById('boxes-discount-label');
  const discVal = document.getElementById('boxes-discount-val');
  const netEl = document.getElementById('boxes-net-total');

  if (countEl) countEl.textContent = `${totalBoxes} بوكس`;
  if (servingsEl) servingsEl.textContent = `${totalServings} شخص تقريباً`;

  if (barEl) {
    const pct = Math.min(100, Math.round((totalBoxes / 5) * 100));
    barEl.style.width = `${pct}%`;
  }

  if (hintEl) {
    if (totalBoxes >= 5) {
      hintEl.textContent = 'حصلت على أعلى خصم تجميع (15%) + حقيبة تبريد مجانية';
    } else if (totalBoxes >= 3) {
      hintEl.textContent = 'خصم 10% مفعّل مع حقيبة تبريد مجانية — أضف بوكسين إضافيين لخصم 15%';
    } else {
      const rem = 3 - totalBoxes;
      hintEl.textContent = `أضف ${rem} بوكسات أخرى للحصول على خصم 10% + حقيبة تبريد مجانية`;
    }
  }

  if (linesEl) {
    if (lines.length === 0) {
      linesEl.innerHTML = '<div class="summary-empty">اختر بوكس واحد على الأقل للبدء بتكوين باقتك.</div>';
    } else {
      linesEl.innerHTML = lines.map((l) => `
        <div class="summary-item-row">
          <span>${l.label}</span>
          <strong>${l.isFree ? 'مجاني' : formatSalonMoney(l.totalUSD)}</strong>
        </div>
      `).join('');
    }
  }

  if (grossEl) grossEl.textContent = formatSalonMoney(grossUSD);
  if (discRow && discLabel && discVal) {
    discRow.style.display = discountPct > 0 ? 'flex' : 'none';
    discLabel.textContent = `خصم التجميع (${discountPct}%)`;
    discVal.textContent = `-${formatSalonMoney(discountUSD)}`;
  }
  if (netEl) netEl.textContent = formatSalonMoney(netUSD);
}

function addBoxBundleToCart() {
  const { totalBoxes, totalServings, lines, netUSD } = getBoxesComputed();
  if (totalBoxes === 0) {
    showToast('الرجاء اختيار بوكس واحد على الأقل');
    return;
  }

  const preset = SALON_DATA.boxPresets.find((p) => p.id === salonState.boxes.presetId);
  const note = salonState.boxes.giftNote ? ` | ملاحظة: "${salonState.boxes.giftNote}"` : '';
  const summaryMeta = `${lines.map((l) => l.label).join(' + ')} (يكفي قرابة ${totalServings} شخصاً)${note}`;

  salonState.cart.push({
    key: `boxes:${Date.now()}`,
    title: `باقة ضيافة البطريق (${preset ? preset.label : 'مخصّصة'} · ${totalBoxes} بوكسات)`,
    meta: summaryMeta,
    unitPriceUSD: netUSD,
    qty: 1,
  });

  renderCart();
  openCartDrawer();
  showToast('تمت إضافة باقة الضيافة إلى السلة');
}

function sendBoxBundleWhatsApp() {
  const { totalBoxes, totalServings, lines, discountPct, netUSD } = getBoxesComputed();
  if (totalBoxes === 0) {
    showToast('الرجاء اختيار بوكس واحد على الأقل قبل الإرسال');
    return;
  }

  const branch = SALON_DATA.branches.find((b) => b.id === salonState.pickup.branchId);
  const textLines = [
    `طلب باقة ضيافة من ${SALON_CONFIG.brandName}`,
    `--------------------------------`,
    `الفرع: ${branch ? branch.name : ''}`,
    `الموعد: ${salonState.pickup.date} | ${salonState.pickup.slot}`,
    `طريقة الاستلام: ${salonState.pickup.fulfillment}`,
    `عدد البوكسات: ${totalBoxes} (تكفي قرابة ${totalServings} شخصاً)`,
    `العملة: ${salonState.currency}`,
    `--------------------------------`,
    ...lines.map((l) => `- ${l.label}: ${l.isFree ? 'مجاني' : formatSalonMoney(l.totalUSD)}`),
  ];

  if (discountPct > 0) textLines.push(`خصم التجميع: ${discountPct}%`);
  if (salonState.boxes.giftNote) textLines.push(`بطاقة الإهداء: ${salonState.boxes.giftNote}`);
  textLines.push(`--------------------------------`);
  textLines.push(`الإجمالي النهائي: ${formatSalonMoney(netUSD)}`);

  const url = `https://wa.me/${SALON_CONFIG.whatsappNumber}?text=${encodeURIComponent(textLines.join('\n'))}`;
  window.open(url, '_blank', 'noopener');
}

/* ── Branch Pickup Scheduler & App Companion ─────────────── */
function initPickupScheduler() {
  const dateInput = document.getElementById('salon-pickup-date');
  const fulfillSelect = document.getElementById('salon-fulfillment-select');

  if (dateInput) {
    dateInput.min = getTodayISO();
    dateInput.value = salonState.pickup.date;
    dateInput.addEventListener('change', (e) => {
      salonState.pickup.date = e.target.value || getTodayISO();
      updatePickupSummary();
    });
  }

  if (fulfillSelect) {
    fulfillSelect.addEventListener('change', (e) => {
      salonState.pickup.fulfillment = e.target.value;
      updatePickupSummary();
    });
  }

  renderBranches();
  renderTimeSlots();
  updatePickupSummary();
}

function renderBranches() {
  const wrap = document.getElementById('salon-branches-list');
  if (!wrap) return;
  wrap.innerHTML = SALON_DATA.branches.map((br) => `
    <button type="button" class="branch-btn ${salonState.pickup.branchId === br.id ? 'active' : ''}" data-branch-id="${br.id}">
      <strong>${br.name}</strong>
      <span>${br.address}</span>
      <span>${br.hours}</span>
    </button>
  `).join('');

  wrap.onclick = (e) => {
    const btn = e.target.closest('[data-branch-id]');
    if (!btn) return;
    salonState.pickup.branchId = btn.dataset.branchId;
    renderBranches();
    updatePickupSummary();
  };
}

function renderTimeSlots() {
  const wrap = document.getElementById('salon-time-slots');
  if (!wrap) return;
  wrap.innerHTML = SALON_DATA.timeSlots.map((slot) => `
    <button type="button" class="slot-btn ${salonState.pickup.slot === slot ? 'active' : ''}" data-slot="${slot}">
      ${slot}
    </button>
  `).join('');

  wrap.onclick = (e) => {
    const btn = e.target.closest('[data-slot]');
    if (!btn) return;
    salonState.pickup.slot = btn.dataset.slot;
    renderTimeSlots();
    updatePickupSummary();
  };
}

function updatePickupSummary() {
  const branch = SALON_DATA.branches.find((b) => b.id === salonState.pickup.branchId);
  const summaryEl = document.getElementById('salon-pickup-summary');
  const cartBranchEl = document.getElementById('cart-branch-label');
  const cartTimeEl = document.getElementById('cart-time-label');

  if (summaryEl && branch) {
    summaryEl.textContent = `${salonState.pickup.fulfillment} — ${branch.name} (${salonState.pickup.date} | ${salonState.pickup.slot})`;
  }
  if (cartBranchEl && branch) cartBranchEl.textContent = branch.name;
  if (cartTimeEl) cartTimeEl.textContent = `${salonState.pickup.date} · ${salonState.pickup.slot}`;
}

function initAppTabs() {
  const tabsWrap = document.getElementById('salon-app-tabs');
  const imgEl = document.getElementById('salon-app-screen-img');
  if (!tabsWrap || !imgEl) return;

  const screens = {
    splash: '../assets/images/app-screen-splash.png',
    login: '../assets/images/app-screen-login.png',
  };

  tabsWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.app-tab-btn');
    if (!btn || !screens[btn.dataset.screen]) return;
    imgEl.src = screens[btn.dataset.screen];
    tabsWrap.querySelectorAll('.app-tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.screen === btn.dataset.screen);
    });
  });
}

/* ── Reviews & FAQ ───────────────────────────────────────── */
function renderReviews() {
  const grid = document.getElementById('salon-reviews-grid');
  if (!grid) return;

  const starSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;

  grid.innerHTML = SALON_DATA.reviews.map((r) => `
    <article class="review-card">
      <div class="review-stars" aria-label="تقييم 5 من 5">${starSvg.repeat(5)}</div>
      <p>"${r.text}"</p>
      <div class="review-author">
        <strong>${r.name}</strong>
        <span>${r.meta}</span>
      </div>
    </article>
  `).join('');
}

function renderFaqs() {
  const list = document.getElementById('salon-faq-list');
  if (!list) return;

  list.innerHTML = SALON_DATA.faqs.map((faq, idx) => `
    <div class="faq-item ${idx === 0 ? 'open' : ''}">
      <button type="button" class="faq-trigger" aria-expanded="${idx === 0}">
        <span>${faq.q}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>
      <div class="faq-answer">
        <p>${faq.a}</p>
      </div>
    </div>
  `).join('');

  list.onclick = (e) => {
    const trigger = e.target.closest('.faq-trigger');
    if (!trigger) return;
    const item = trigger.parentElement;
    const wasOpen = item.classList.contains('open');
    list.querySelectorAll('.faq-item').forEach((el) => {
      el.classList.remove('open');
      el.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
    });
    if (!wasOpen) {
      item.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  };
}

/* ── 100dvh Slide-Over Cart Drawer & WhatsApp Checkout ───── */
function initCartDrawer() {
  const openBtn = document.getElementById('open-salon-cart');
  const closeBtn = document.getElementById('close-salon-cart');
  const backdrop = document.getElementById('salon-cart-backdrop');
  const waBtn = document.getElementById('salon-wa-checkout-btn');

  if (openBtn) openBtn.addEventListener('click', openCartDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeCartDrawer);
  if (backdrop) backdrop.addEventListener('click', closeCartDrawer);
  if (waBtn) waBtn.addEventListener('click', checkoutCartWhatsApp);
}

function openCartDrawer() {
  const drawer = document.getElementById('salon-cart-drawer');
  const backdrop = document.getElementById('salon-cart-backdrop');
  if (drawer) drawer.classList.add('open');
  if (backdrop) backdrop.classList.add('open');
}

function closeCartDrawer() {
  const drawer = document.getElementById('salon-cart-drawer');
  const backdrop = document.getElementById('salon-cart-backdrop');
  if (drawer) drawer.classList.remove('open');
  if (backdrop) backdrop.classList.remove('open');
}

function renderCart() {
  const countEl = document.getElementById('salon-cart-count');
  const container = document.getElementById('salon-cart-items');
  const totalEl = document.getElementById('salon-cart-total');

  const count = salonState.cart.reduce((sum, item) => sum + item.qty, 0);
  const totalUSD = salonState.cart.reduce((sum, item) => sum + (item.unitPriceUSD * item.qty), 0);

  if (countEl) countEl.textContent = String(count);
  if (totalEl) totalEl.textContent = formatSalonMoney(totalUSD);
  if (!container) return;

  if (salonState.cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        <p>سلتك فارغة حالياً.</p>
        <p>أضف جيلاتو طازجاً أو صمّم كيكتك وبوكسات ضيافتك.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = salonState.cart.map((item) => `
    <div class="cart-item">
      <div class="cart-item-top">
        <strong>${item.title}</strong>
        <strong>${formatSalonMoney(item.unitPriceUSD * item.qty)}</strong>
      </div>
      <div class="cart-item-meta">${item.meta}</div>
      <div class="cart-item-foot">
        <div class="qty-stepper">
          <button type="button" class="qty-btn" data-cart-qty="dec" data-cart-key="${item.key}" aria-label="إنقاص">-</button>
          <span class="qty-val">${item.qty}</span>
          <button type="button" class="qty-btn" data-cart-qty="inc" data-cart-key="${item.key}" aria-label="زيادة">+</button>
        </div>
        <button type="button" class="remove-btn" data-cart-remove="${item.key}">إزالة</button>
      </div>
    </div>
  `).join('');

  container.onclick = (e) => {
    const qtyBtn = e.target.closest('[data-cart-qty]');
    if (qtyBtn) {
      const key = qtyBtn.dataset.cartKey;
      const item = salonState.cart.find((c) => c.key === key);
      if (!item) return;
      if (qtyBtn.dataset.cartQty === 'inc') item.qty += 1;
      else {
        item.qty -= 1;
        if (item.qty <= 0) salonState.cart = salonState.cart.filter((c) => c.key !== key);
      }
      renderCart();
      return;
    }

    const remBtn = e.target.closest('[data-cart-remove]');
    if (remBtn) {
      salonState.cart = salonState.cart.filter((c) => c.key !== remBtn.dataset.cartRemove);
      renderCart();
    }
  };
}

function checkoutCartWhatsApp() {
  if (salonState.cart.length === 0) {
    showToast('الرجاء إضافة صنف واحد على الأقل قبل إرسال الطلب');
    return;
  }

  const nameInput = document.getElementById('salon-customer-name');
  const phoneInput = document.getElementById('salon-customer-phone');
  const customerName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'ضيف البطريق';
  const customerPhone = phoneInput && phoneInput.value.trim() ? phoneInput.value.trim() : 'غير محدد';

  const branch = SALON_DATA.branches.find((b) => b.id === salonState.pickup.branchId);
  const totalUSD = salonState.cart.reduce((sum, item) => sum + (item.unitPriceUSD * item.qty), 0);

  const lines = [
    `طلب جديد من ${SALON_CONFIG.brandName} — ${SALON_CONFIG.salonTitle}`,
    `--------------------------------`,
    `الاسم: ${customerName}`,
    `الجوال: ${customerPhone}`,
    `طريقة الاستلام: ${salonState.pickup.fulfillment}`,
    `الفرع: ${branch ? branch.name : ''}`,
    `الموعد: ${salonState.pickup.date} | ${salonState.pickup.slot}`,
    `العملة: ${salonState.currency}`,
    `--------------------------------`,
    `الأصناف المطلوبة:`,
  ];

  salonState.cart.forEach((item, idx) => {
    lines.push(`${idx + 1}. ${item.title} × ${item.qty} = ${formatSalonMoney(item.unitPriceUSD * item.qty)}`);
    lines.push(`   التفاصيل: ${item.meta}`);
  });

  lines.push(`--------------------------------`);
  lines.push(`الإجمالي الكلي: ${formatSalonMoney(totalUSD)}`);

  const url = `https://wa.me/${SALON_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(url, '_blank', 'noopener');
}

/* ── Toast Notification ──────────────────────────────────── */
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('salon-toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}
