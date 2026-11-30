/* =========================================================
   app.js — معرض النخبة | Modern Editorial D2C Flagship Gallery
   - 6 Curated Collections: Watches, Audio, Power, Photography, Fragrance, Leather
   - Quick-Inspect & Variant Configurator (Finish + Gift Wrap + Engraving)
   - Smart Bundle Savings Builder (Compatible Accessory Combos)
   - Slide-Over Bag & 7-City Express Courier Checkout -> WhatsApp
   ========================================================= */

(() => {
  'use strict';

  const WHATSAPP_NUMBER =
    (typeof STORE_CONFIG !== 'undefined' && STORE_CONFIG.whatsappNumber) || '967782259937';

  const STORE_NAME = 'معرض النخبة';

  const COUPONS =
    (typeof STORE_CONFIG !== 'undefined' && STORE_CONFIG.coupons) || {
      SAVE10: 0.10,
      VIP15: 0.15,
    };

  const IMAGE_PREFIX = '../assets/images/';
  const FREE_SHIPPING_THRESHOLD = { yer: 40000, sar: 300, usd: 80 };
  const GIFT_WRAP_FEE = { yer: 1500, sar: 12, usd: 3.2 };

  const STORAGE_KEYS = {
    bag: 'elite_flagship_bag_v2',
    bundles: 'elite_flagship_bundles_v2',
    wishlist: 'elite_flagship_wish_v2',
    currency: 'elite_flagship_curr_v2',
  };

  const DELIVERY_CITIES = [
    { id: 'sanaa',     label: 'صنعاء',     sla: 'توصيل سريع خلال 24 ساعة',       feeYer: 1000, feeSar: 10 },
    { id: 'aden',      label: 'عدن',       sla: 'توصيل خلال 24 – 48 ساعة',        feeYer: 2500, feeSar: 20 },
    { id: 'taiz',      label: 'تعز',       sla: 'توصيل خلال 48 ساعة',             feeYer: 2500, feeSar: 20 },
    { id: 'hodeidah',  label: 'الحديدة',   sla: 'توصيل خلال 48 ساعة',             feeYer: 2800, feeSar: 22 },
    { id: 'hadramout', label: 'حضرموت',    sla: 'توصيل خلال 2 – 3 أيام عمل',      feeYer: 3200, feeSar: 25 },
    { id: 'riyadh',    label: 'الرياض',    sla: 'شحن دولي سريع 3 – 4 أيام عمل',  feeYer: 6500, feeSar: 45 },
    { id: 'dubai',     label: 'دبي',       sla: 'شحن دولي سريع 3 – 5 أيام عمل',  feeYer: 7500, feeSar: 55 },
  ];

  const VIP_CATALOG = [
    {
      id: 'P-101',
      category: 'watches',
      catLabel: 'الساعات الذكية',
      name: 'ساعة ذكية برو الترا — شاشة AMOLED',
      desc: 'هيكل معدني أسود مقاوم للماء بمعيار IP68، بطارية تدوم 10 أيام، ومراقبة صحية متقدمة وإشعارات فورية.',
      priceYer: 24500,
      priceSar: 179,
      stock: 'متوفر',
      badge: 'الأكثر مبيعاً',
      image: 'watch.jpg',
      variants: [
        { id: 'blk-49', label: 'أسود تيتانيوم · 49mm', color: '#0F172A' },
        { id: 'slv-45', label: 'فضي ستيل · 45mm', color: '#94A3B8' },
        { id: 'emr-49', label: 'زمردي غامق · 49mm', color: '#059669' },
      ],
      specs: [
        'شاشة AMOLED فائقة السطوع مقاس 2.04 بوصة بزجاج مقاوم للخدش',
        'بطارية عالية الكفاءة تدوم حتى 10 أيام مع شاحن مغناطيسي سريع',
        'مقاومة للماء IP68 مع دعم المكالمات والنبض والنوم',
        'ضمان رسمي شامل لمدة سنة كاملة',
      ],
    },
    {
      id: 'P-102',
      category: 'audio',
      catLabel: 'الصوتيات',
      name: 'سماعة بلوتوث لاسلكية عازلة للضوضاء',
      desc: 'تصميم أبيض مريح فوق الأذن بعزل ضوضاء نشط ANC وصوت نقي مع 40 ساعة تشغيل وشحن سريع USB-C.',
      priceYer: 16500,
      priceSar: 119,
      stock: 'متوفر',
      badge: 'صوت استوديو',
      image: 'headphones.jpg',
      variants: [
        { id: 'wht-anc', label: 'أبيض لؤلؤي · ANC', color: '#F1F5F9' },
        { id: 'slt-anc', label: 'رمادي صخري · ANC', color: '#64748B' },
        { id: 'ink-anc', label: 'أسود مطفي · ANC', color: '#0F172A' },
      ],
      specs: [
        'عزل ضوضاء نشط ANC مع وضع شفافية للاستماع المحيطي',
        'تشغيل متواصل حتى 40 ساعة وشحن سريع عبر منفذ USB-C',
        'اتصال Bluetooth 5.3 ثابت مع إمكانية الاقتران بجهازين',
        'وسائد أذن مريحة للسفر والعمل لساعات طويلة',
      ],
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
      badge: 'PD 65W',
      image: 'powerbank.jpg',
      variants: [
        { id: '20k-grp', label: '20,000mAh · رمادي معدني', color: '#334155' },
        { id: '20k-ink', label: '20,000mAh · أسود مطفي', color: '#0F172A' },
        { id: '20k-pro', label: '20,000mAh + كابل PD 100W', color: '#059669' },
      ],
      specs: [
        'قدرة إخراج PD 65W للشحن السريع للهواتف والأجهزة اللوحية والحواسيب',
        'شاشة LED رقمية تعرض نسبة البطارية المتبقية والقدرة لحظياً',
        'منفذا USB-C مزدوجان + لوح شحن لاسلكي مغناطيسي سريع',
        'مرفق بحافظة حماية مخصصة للسفر وحماية ذكية من الحرارة الزائدة',
      ],
    },
    {
      id: 'P-104',
      category: 'photography',
      catLabel: 'التصوير',
      name: 'كاميرا احترافية مدمجة مع عدسة 18-55 مم',
      desc: 'هيكل كلاسيكي أسود وعدسة عالية الدقة لتصوير المنتجات والمحتوى الاحترافي بألوان سينمائية متوازنة.',
      priceYer: 185000,
      priceSar: 1350,
      stock: 'متوفر',
      badge: 'ضمان سنة',
      image: 'camera.jpg',
      variants: [
        { id: 'kit-1855', label: 'عدسة 18-55 مم قياسية', color: '#0F172A' },
        { id: 'kit-bat', label: 'طقم التصوير + بطارية إضافية', color: '#334155' },
        { id: 'kit-crt', label: 'حزمة صناع المحتوى الكاملة', color: '#059669' },
      ],
      specs: [
        'عدسة XF 18-55mm عالية الوضوح مع تثبيت بصري مدمج',
        'أقراص تحكم يدوية دقيقة للغالق وحساسية الضوء والتعريض',
        'مثالية لتصوير المنتجات التجارية والمحتوى المرئي بدقة عالية',
        'تشمل بطارية أصلية وشاحن وضمان الوكيل لمدة عام',
      ],
    },
    {
      id: 'P-105',
      category: 'fragrance',
      catLabel: 'العطور الفاخرة',
      name: 'مجموعة عطور فاخرة أصلية (4 زجاجات منتقاة)',
      desc: 'تشكيلة عطور زهرية وشرقية ثابتة طوال اليوم في عبوات زجاجية راقية مناسبة للإهداء والاقتناء الشخصي.',
      priceYer: 32000,
      priceSar: 235,
      stock: 'متوفر',
      badge: 'هدية راقية',
      image: 'perfume.jpg',
      variants: [
        { id: 'set-4', label: 'المجموعة الكاملة (4 زجاجات)', color: '#D97706' },
        { id: 'flr-ed', label: 'باقة النفحات الزهرية', color: '#F472B6' },
        { id: 'oud-ed', label: 'باقة العنبر والنفحات الدافئة', color: '#78350F' },
      ],
      specs: [
        'مجموعة متكاملة من 4 زجاجات عطرية أصلية بتركيز Eau de Parfum',
        'توازن عطري يجمع بين الزهور البيضاء والفواكه والعنبر الدافئ',
        'ثبات عالٍ يدوم طوال اليوم في عبوات زجاجية فاخرة',
        'مغلفة بعناية فائقة للشحن الآمن داخل اليمن والخليج',
      ],
    },
    {
      id: 'P-106',
      category: 'packaging',
      catLabel: 'تغليف الهدايا',
      name: 'بوكس الهدية الفاخر والتغليف الآمن',
      desc: 'صندوق إهداء متين مبطن بورق الحماية الهندسي المخصص مع بطاقة إهداء أنيقة وشريط تقديم جاهز للشحن الفوري.',
      priceYer: 4500,
      priceSar: 35,
      stock: 'متوفر',
      badge: 'جاهز للإهداء',
      image: 'bag.jpg',
      variants: [
        { id: 'box-wht', label: 'صندوق أبيض + ورق كرافت طبيعي', color: '#E5D3B3' },
        { id: 'box-emr', label: 'إصدار التغليف الزمردي الفاخر', color: '#059669' },
        { id: 'box-ink', label: 'الإصدار الكلاسيكي الداكن', color: '#0F172A' },
      ],
      specs: [
        'صندوق تقديم مقوّى مبطن بورق حماية خلوي مضاد للصدمات',
        'تجهيز احترافي يضمن وصول الساعات والعطور والأجهزة بأمان تام',
        'يشمل بطاقة إهداء مخصصة بخط واضح وشريط تغليف حريري',
        'ملائم لإرفاقه مع أي طلب أو باقة إهداء داخل اليمن والخليج',
      ],
    },
  ];

  const BUNDLE_PRESETS = {
    commute: { title: 'باقة التنقل اليومي', ids: ['P-101', 'P-102', 'P-103'] },
    creator: { title: 'باقة صناع المحتوى', ids: ['P-104', 'P-103', 'P-106'] },
    signature: { title: 'مجموعة الإهداء الشاملة', ids: ['P-101', 'P-102', 'P-103', 'P-105'] },
  };

  const SVG = {
    plus: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    heart: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    eye: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    trash: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',
    check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
  };

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage quota errors
    }
  }

  const products = VIP_CATALOG.map((p) => ({
    ...p,
    imageSrc: IMAGE_PREFIX + p.image,
  }));

  const state = {
    activeCategory: 'all',
    searchTerm: '',
    sortBy: 'default',
    currency: localStorage.getItem(STORAGE_KEYS.currency) || 'yer',
    appliedCoupon: null,
    selectedVariants: {},
    bundleSelection: new Set(BUNDLE_PRESETS.commute.ids),
    bundleVariants: {},
    activePreset: 'commute',
    bag: readStorage(STORAGE_KEYS.bag, []),
    bundles: readStorage(STORAGE_KEYS.bundles, []),
    wishlist: readStorage(STORAGE_KEYS.wishlist, []),
    inspect: {
      productId: null,
      qty: 1,
      giftWrap: false,
      engraving: '',
    },
  };

  if (!['yer', 'sar', 'usd'].includes(state.currency)) {
    state.currency = 'yer';
  }

  products.forEach((p) => {
    state.selectedVariants[p.id] = p.variants[0].id;
    state.bundleVariants[p.id] = p.variants[0].id;
  });

  const els = {
    topShippingAnnounce: document.getElementById('topShippingAnnounce'),
    openWishlistBtn: document.getElementById('openWishlistBtn'),
    headWishlistCount: document.getElementById('headWishlistCount'),
    openBagBtn: document.getElementById('openBagBtn'),
    headBagCount: document.getElementById('headBagCount'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileNav: document.getElementById('mobileNav'),
    heroFeaturedBtn: document.getElementById('heroFeaturedBtn'),
    heroWatchPrice: document.getElementById('heroWatchPrice'),
    heroAudioPrice: document.getElementById('heroAudioPrice'),
    heroPowerPrice: document.getElementById('heroPowerPrice'),
    catsRow: document.getElementById('catsRow'),
    storeSearch: document.getElementById('storeSearch'),
    storeSort: document.getElementById('storeSort'),
    catalogCount: document.getElementById('catalogCount'),
    prodGrid: document.getElementById('prodGrid'),
    bundleTierBar: document.getElementById('bundleTierBar'),
    bundleSlotsGrid: document.getElementById('bundleSlotsGrid'),
    bundleTierTitle: document.getElementById('bundleTierTitle'),
    bundleDiscountBadge: document.getElementById('bundleDiscountBadge'),
    bundleSelectedList: document.getElementById('bundleSelectedList'),
    bundleTotalsBox: document.getElementById('bundleTotalsBox'),
    addBundleBtn: document.getElementById('addBundleBtn'),
    bundleWaBtn: document.getElementById('bundleWaBtn'),
    faqList: document.getElementById('faqList'),
    backdrop: document.getElementById('backdrop'),
    inspectModal: document.getElementById('inspectModal'),
    closeInspectBtn: document.getElementById('closeInspectBtn'),
    inspectImg: document.getElementById('inspectImg'),
    inspectStock: document.getElementById('inspectStock'),
    inspectCat: document.getElementById('inspectCat'),
    inspectSku: document.getElementById('inspectSku'),
    inspectTitle: document.getElementById('inspectTitle'),
    inspectPrice: document.getElementById('inspectPrice'),
    inspectDesc: document.getElementById('inspectDesc'),
    inspectSpecs: document.getElementById('inspectSpecs'),
    inspectSelectedVarName: document.getElementById('inspectSelectedVarName'),
    inspectVariants: document.getElementById('inspectVariants'),
    inspectGiftWrap: document.getElementById('inspectGiftWrap'),
    inspectGiftWrapPrice: document.getElementById('inspectGiftWrapPrice'),
    inspectEngraving: document.getElementById('inspectEngraving'),
    inspectQtyMinus: document.getElementById('inspectQtyMinus'),
    inspectQtyVal: document.getElementById('inspectQtyVal'),
    inspectQtyPlus: document.getElementById('inspectQtyPlus'),
    inspectAddBtn: document.getElementById('inspectAddBtn'),
    inspectWishBtn: document.getElementById('inspectWishBtn'),
    inspectWaBtn: document.getElementById('inspectWaBtn'),
    wishlistDrawer: document.getElementById('wishlistDrawer'),
    closeWishlistBtn: document.getElementById('closeWishlistBtn'),
    wishlistItems: document.getElementById('wishlistItems'),
    wishAddAllBtn: document.getElementById('wishAddAllBtn'),
    bagDrawer: document.getElementById('bagDrawer'),
    closeBagBtn: document.getElementById('closeBagBtn'),
    drawerShippingBox: document.getElementById('drawerShippingBox'),
    drawerShippingText: document.getElementById('drawerShippingText'),
    drawerShippingPct: document.getElementById('drawerShippingPct'),
    drawerShippingFill: document.getElementById('drawerShippingFill'),
    bagItems: document.getElementById('bagItems'),
    checkoutCity: document.getElementById('checkoutCity'),
    citySlaNote: document.getElementById('citySlaNote'),
    checkoutName: document.getElementById('checkoutName'),
    checkoutPhone: document.getElementById('checkoutPhone'),
    checkoutAddress: document.getElementById('checkoutAddress'),
    checkoutNotes: document.getElementById('checkoutNotes'),
    couponInput: document.getElementById('couponInput'),
    applyCouponBtn: document.getElementById('applyCouponBtn'),
    couponMsg: document.getElementById('couponMsg'),
    bagTotals: document.getElementById('bagTotals'),
    waCheckoutBtn: document.getElementById('waCheckoutBtn'),
    vipToast: document.getElementById('vipToast'),
  };

  let toastTimer = null;

  function showToast(msg) {
    if (!els.vipToast) return;
    els.vipToast.textContent = msg;
    els.vipToast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.vipToast.hidden = true;
    }, 2800);
  }

  function roundMoney(value) {
    const num = Number(value) || 0;
    return state.currency === 'usd' ? Number(num.toFixed(2)) : Math.round(num);
  }

  function getAmount(yer, sar, usdOverride) {
    if (state.currency === 'sar') return Number(sar) || 0;
    if (state.currency === 'usd') {
      if (usdOverride != null) return Number(usdOverride);
      return Number(((Number(sar) || 0) / 3.75).toFixed(2));
    }
    return Number(yer) || 0;
  }

  function getPrice(item) {
    return getAmount(item.priceYer, item.priceSar);
  }

  function getGiftWrapFee() {
    return getAmount(GIFT_WRAP_FEE.yer, GIFT_WRAP_FEE.sar, GIFT_WRAP_FEE.usd);
  }

  function getCityFee(city) {
    if (!city) return 0;
    return getAmount(city.feeYer, city.feeSar);
  }

  function formatMoney(amount) {
    const val = Number(amount) || 0;
    if (state.currency === 'usd') {
      return `$${val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    if (state.currency === 'sar') {
      return `${Math.round(val).toLocaleString('en-US')} ر.س`;
    }
    return `${Math.round(val).toLocaleString('en-US')} ر.ي`;
  }

  function stockBadgeClass(stock) {
    if (stock === 'نفدت الكمية') return 'stock-out';
    if (stock === 'كمية محدودة') return 'stock-low';
    return 'stock-ok';
  }

  function getSelectedVariant(product, map = state.selectedVariants) {
    const varId = map[product.id];
    return product.variants.find((v) => v.id === varId) || product.variants[0];
  }

  function makeBagItemId(productId, variantId, giftWrap, engraving) {
    const cleanEng = String(engraving || '').trim();
    return `${productId}::${variantId}::${giftWrap ? 'gift' : 'std'}::${cleanEng}`;
  }

  function addBagEntry(productId, variantId, qty, giftWrap = false, engraving = '') {
    const cleanEng = String(engraving || '').trim();
    const key = makeBagItemId(productId, variantId, giftWrap, cleanEng);
    const existing = state.bag.find((item) => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      state.bag.push({
        key,
        productId,
        variantId,
        qty,
        giftWrap: Boolean(giftWrap),
        engraving: cleanEng,
      });
    }
    writeStorage(STORAGE_KEYS.bag, state.bag);
  }

  function adjustBagEntry(key, delta) {
    const idx = state.bag.findIndex((item) => item.key === key);
    if (idx < 0) return;
    state.bag[idx].qty += delta;
    if (state.bag[idx].qty <= 0) {
      state.bag.splice(idx, 1);
    }
    writeStorage(STORAGE_KEYS.bag, state.bag);
    refreshCartViews();
  }

  function adjustSimpleProduct(productId, variantId, delta) {
    const key = makeBagItemId(productId, variantId, false, '');
    const existing = state.bag.find((item) => item.key === key);
    if (!existing && delta > 0) {
      addBagEntry(productId, variantId, delta, false, '');
      refreshCartViews();
      return;
    }
    adjustBagEntry(key, delta);
  }

  function getSimpleQty(productId, variantId) {
    const key = makeBagItemId(productId, variantId, false, '');
    const found = state.bag.find((item) => item.key === key);
    return found ? found.qty : 0;
  }

  function getBundleDiscountMeta(count) {
    if (count >= 4) {
      return { rate: 0.15, pct: 15, title: 'مجموعة الإهداء الشاملة', tierCount: 4 };
    }
    if (count === 3) {
      return { rate: 0.12, pct: 12, title: 'الباقة الثلاثية الذكية', tierCount: 3 };
    }
    if (count === 2) {
      return { rate: 0.08, pct: 8, title: 'الباقة الثنائية المتوافقة', tierCount: 2 };
    }
    return { rate: 0, pct: 0, title: 'اختر قطعتين على الأقل للخصم', tierCount: 0 };
  }

  function computeActiveBundleTotals() {
    const selectedItems = products.filter(
      (p) => state.bundleSelection.has(p.id) && p.stock !== 'نفدت الكمية'
    );
    const rawTotal = roundMoney(selectedItems.reduce((sum, p) => sum + getPrice(p), 0));
    const meta = getBundleDiscountMeta(selectedItems.length);
    const discountAmt = roundMoney(rawTotal * meta.rate);
    const netTotal = Math.max(0, roundMoney(rawTotal - discountAmt));
    return { selectedItems, rawTotal, meta, discountAmt, netTotal };
  }

  function computeSavedBundlePricing(bundle) {
    let rawUnit = 0;
    const resolvedItems = (bundle.items || []).map((entry) => {
      const prod = products.find((p) => p.id === entry.id);
      const variant = prod ? prod.variants.find((v) => v.id === entry.variantId) || prod.variants[0] : null;
      const unitPrice = prod ? getPrice(prod) : 0;
      rawUnit += unitPrice;
      return {
        id: entry.id,
        name: prod ? prod.name : entry.name || entry.id,
        variantLabel: variant ? variant.label : entry.variantLabel || '',
        unitPrice,
      };
    });

    rawUnit = roundMoney(rawUnit);
    const meta = getBundleDiscountMeta(resolvedItems.length);
    const discountUnit = roundMoney(rawUnit * meta.rate);
    const netUnit = Math.max(0, roundMoney(rawUnit - discountUnit));
    const qty = Math.max(1, Number(bundle.qty) || 1);

    return {
      resolvedItems,
      meta,
      rawLine: roundMoney(rawUnit * qty),
      discountLine: roundMoney(discountUnit * qty),
      netUnit,
      netLine: roundMoney(netUnit * qty),
      qty,
    };
  }

  function computeBagFinancials() {
    let itemsSubtotal = 0;
    let giftWrapTotal = 0;
    let bundleNetTotal = 0;
    let bundleSavings = 0;
    let totalCount = 0;
    const wrapUnit = getGiftWrapFee();

    state.bag.forEach((entry) => {
      const prod = products.find((p) => p.id === entry.productId);
      if (!prod || entry.qty <= 0) return;
      itemsSubtotal += getPrice(prod) * entry.qty;
      if (entry.giftWrap) giftWrapTotal += wrapUnit * entry.qty;
      totalCount += entry.qty;
    });

    state.bundles.forEach((bnd) => {
      const pricing = computeSavedBundlePricing(bnd);
      bundleNetTotal += pricing.netLine;
      bundleSavings += pricing.discountLine;
      totalCount += pricing.qty;
    });

    itemsSubtotal = roundMoney(itemsSubtotal);
    giftWrapTotal = roundMoney(giftWrapTotal);
    bundleNetTotal = roundMoney(bundleNetTotal);
    bundleSavings = roundMoney(bundleSavings);

    const subtotal = roundMoney(itemsSubtotal + giftWrapTotal + bundleNetTotal);
    const discRate = state.appliedCoupon ? COUPONS[state.appliedCoupon] || 0 : 0;
    const couponDiscount = roundMoney(subtotal * discRate);
    const afterDiscount = Math.max(0, roundMoney(subtotal - couponDiscount));

    const cityId = els.checkoutCity?.value || DELIVERY_CITIES[0].id;
    const city = DELIVERY_CITIES.find((c) => c.id === cityId) || DELIVERY_CITIES[0];
    const threshold = FREE_SHIPPING_THRESHOLD[state.currency];
    const freeShippingUnlocked = subtotal >= threshold && subtotal > 0;
    const rawCityFee = getCityFee(city);
    const deliveryFee = subtotal === 0 || freeShippingUnlocked ? 0 : rawCityFee;
    const grandTotal = roundMoney(afterDiscount + deliveryFee);

    return {
      totalCount,
      itemsSubtotal,
      giftWrapTotal,
      bundleNetTotal,
      bundleSavings,
      subtotal,
      couponDiscount,
      city,
      rawCityFee,
      freeShippingUnlocked,
      deliveryFee,
      grandTotal,
    };
  }

  function updateHeaderAndHero() {
    const fin = computeBagFinancials();
    if (els.headBagCount) els.headBagCount.textContent = String(fin.totalCount);
    if (els.headWishlistCount) els.headWishlistCount.textContent = String(state.wishlist.length);

    const threshold = FREE_SHIPPING_THRESHOLD[state.currency];
    if (els.topShippingAnnounce) {
      els.topShippingAnnounce.textContent = `شحن مؤمّن وسريع إلى 7 مدن — توصيل مجاني للطلبات فوق ${formatMoney(threshold)}`;
    }

    const pWatch = products.find((p) => p.id === 'P-101');
    const pAudio = products.find((p) => p.id === 'P-102');
    const pPower = products.find((p) => p.id === 'P-103');
    if (pWatch && els.heroWatchPrice) els.heroWatchPrice.textContent = formatMoney(getPrice(pWatch));
    if (pAudio && els.heroAudioPrice) els.heroAudioPrice.textContent = formatMoney(getPrice(pAudio));
    if (pPower && els.heroPowerPrice) els.heroPowerPrice.textContent = formatMoney(getPrice(pPower));
  }

  function updateShippingProgress() {
    const fin = computeBagFinancials();
    const threshold = FREE_SHIPPING_THRESHOLD[state.currency];
    const pct = Math.min(100, Math.round((fin.subtotal / threshold) * 100));
    const remaining = Math.max(0, roundMoney(threshold - fin.subtotal));

    const msg = fin.freeShippingUnlocked
      ? 'تهانينا! تأهلت للشحن المجاني السريع لطلبك بالكامل'
      : `أضف مقتنيات بقيمة ${formatMoney(remaining)} لتفعيل الشحن المجاني`;

    if (els.drawerShippingText) els.drawerShippingText.textContent = msg;
    if (els.drawerShippingPct) els.drawerShippingPct.textContent = `${pct}%`;
    if (els.drawerShippingFill) els.drawerShippingFill.style.width = `${pct}%`;
    if (els.drawerShippingBox) els.drawerShippingBox.classList.toggle('unlocked', fin.freeShippingUnlocked);
  }

  function renderCatalog() {
    if (!els.prodGrid) return;

    const q = state.searchTerm.trim().toLowerCase();
    const filtered = products.filter((p) => {
      const okCat = state.activeCategory === 'all' || p.category === state.activeCategory;
      const okQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.catLabel.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q);
      return okCat && okQ;
    });

    if (state.sortBy === 'price-asc') {
      filtered.sort((a, b) => getPrice(a) - getPrice(b));
    } else if (state.sortBy === 'price-desc') {
      filtered.sort((a, b) => getPrice(b) - getPrice(a));
    }

    if (els.catalogCount) {
      els.catalogCount.textContent =
        filtered.length === 0
          ? 'لا توجد قطع مطابقة'
          : `يعرض ${filtered.length} ${filtered.length === 1 ? 'قطعة مختارة' : 'قطع مختارة'}`;
    }

    if (!filtered.length) {
      els.prodGrid.innerHTML =
        '<div class="empty-box" style="grid-column:1/-1;">لم يتم العثور على مقتنيات مطابقة لبحثك. جرّب اختيار تصنيف آخر أو مسح نص البحث.</div>';
      return;
    }

    els.prodGrid.innerHTML = filtered
      .map((p) => {
        const activeVar = getSelectedVariant(p);
        const qty = getSimpleQty(p.id, activeVar.id);
        const out = p.stock === 'نفدت الكمية';
        const wished = state.wishlist.includes(p.id);

        const variantsHtml = p.variants
          .map(
            (v) => `
            <button
              type="button"
              class="var-pill ${v.id === activeVar.id ? 'active' : ''}"
              data-var-prod="${p.id}"
              data-var-id="${v.id}"
            >
              <span class="var-swatch" style="background:${v.color};" aria-hidden="true"></span>
              <span>${escapeHtml(v.label)}</span>
            </button>
          `
          )
          .join('');

        const ctrlHtml = out
          ? '<button type="button" class="btn-add" disabled>نفدت الكمية</button>'
          : qty === 0
            ? `<button type="button" class="btn-add" data-prod-act="inc" data-prod-id="${p.id}">${SVG.plus}<span>أضف للحقيبة</span></button>`
            : `<div class="qty-ctrl">
                 <button type="button" class="qty-btn" data-prod-act="dec" data-prod-id="${p.id}" aria-label="إنقاص">-</button>
                 <span class="qty-val num-font">${qty}</span>
                 <button type="button" class="qty-btn" data-prod-act="inc" data-prod-id="${p.id}" aria-label="زيادة">+</button>
               </div>`;

        return `
          <article class="prod-card">
            <div class="prod-media">
              <img src="${p.imageSrc}" alt="${escapeHtml(p.name)}" loading="lazy" data-inspect-open="${p.id}" />
              ${p.badge ? `<span class="prod-badge">${escapeHtml(p.badge)}</span>` : ''}
              <span class="stock-pill ${stockBadgeClass(p.stock)}">${escapeHtml(p.stock)}</span>
              <div class="prod-media-actions">
                <button type="button" class="media-action-btn ${wished ? 'wish-active' : ''}" data-wish-toggle="${p.id}" aria-label="حفظ في المفضلة">${SVG.heart}</button>
                <button type="button" class="media-action-btn" data-inspect-open="${p.id}" aria-label="معاينة وتخصيص">${SVG.eye}</button>
              </div>
            </div>

            <div class="prod-body">
              <div class="prod-top-meta">
                <span class="prod-cat">${escapeHtml(p.catLabel)}</span>
                <span class="prod-sku num-font">${escapeHtml(p.id)}</span>
              </div>
              <button type="button" class="prod-title-btn" data-inspect-open="${p.id}">${escapeHtml(p.name)}</button>
              <p class="prod-desc">${escapeHtml(p.desc)}</p>

              <div class="variant-section">
                <span class="variant-label">الإصدار المختار: <strong>${escapeHtml(activeVar.label)}</strong></span>
                <div class="variant-pills">${variantsHtml}</div>
              </div>

              <div class="prod-footer">
                <div class="prod-price-col">
                  <small>السعر الحالي</small>
                  <span class="prod-price num-font">${formatMoney(getPrice(p))}</span>
                </div>
                <div class="prod-actions-pair">
                  <button type="button" class="btn-inspect-sm" data-inspect-open="${p.id}">تخصيص</button>
                  ${ctrlHtml}
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderBundleBuilder() {
    if (!els.bundleSlotsGrid) return;

    els.bundleSlotsGrid.innerHTML = products
      .map((p) => {
        const out = p.stock === 'نفدت الكمية';
        const selected = state.bundleSelection.has(p.id) && !out;
        const activeVar = getSelectedVariant(p, state.bundleVariants);

        const optionsHtml = p.variants
          .map(
            (v) =>
              `<option value="${v.id}" ${v.id === activeVar.id ? 'selected' : ''}>${escapeHtml(v.label)}</option>`
          )
          .join('');

        return `
          <article class="bundle-slot-card ${selected ? 'selected' : ''}">
            <div class="slot-thumb">
              <img src="${p.imageSrc}" alt="${escapeHtml(p.name)}" loading="lazy" />
            </div>
            <div class="slot-content">
              <div class="slot-head">
                <h3>${escapeHtml(p.name)}</h3>
                <span class="slot-price num-font">${formatMoney(getPrice(p))}</span>
              </div>
              <div class="slot-meta">${escapeHtml(p.catLabel)} · <span class="num-font">${p.id}</span></div>
              <div class="slot-bottom-row">
                <select class="slot-select" data-bundle-var-prod="${p.id}" aria-label="إصدار ${escapeHtml(p.name)}">
                  ${optionsHtml}
                </select>
                <button type="button" class="slot-toggle-btn" data-bundle-toggle="${p.id}" ${out ? 'disabled' : ''}>
                  ${out ? 'غير متوفر' : selected ? 'ضمن الباقة' : 'أضف للباقة'}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    const { selectedItems, rawTotal, meta, discountAmt, netTotal } = computeActiveBundleTotals();

    if (els.bundleTierBar) {
      els.bundleTierBar.querySelectorAll('.tier-step').forEach((step) => {
        const count = Number(step.dataset.tierCount);
        step.classList.toggle('active', meta.tierCount === count);
      });
    }

    document.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.bundlePreset === state.activePreset);
    });

    const presetObj = state.activePreset ? BUNDLE_PRESETS[state.activePreset] : null;
    if (els.bundleTierTitle) {
      els.bundleTierTitle.textContent = presetObj && meta.tierCount > 0 ? presetObj.title : meta.title;
    }
    if (els.bundleDiscountBadge) {
      els.bundleDiscountBadge.textContent = meta.pct > 0 ? `-${meta.pct}%` : '0%';
    }

    if (els.bundleSelectedList) {
      els.bundleSelectedList.innerHTML = selectedItems.length
        ? selectedItems
            .map((p) => {
              const v = getSelectedVariant(p, state.bundleVariants);
              return `
                <li>
                  <div>
                    <strong>${escapeHtml(p.name)}</strong>
                    <small>${escapeHtml(v.label)}</small>
                  </div>
                  <span class="num-font">${formatMoney(getPrice(p))}</span>
                </li>
              `;
            })
            .join('')
        : '<li><span>اختر قطعتين على الأقل لتكوين باقتك التوفيرية.</span></li>';
    }

    if (els.bundleTotalsBox) {
      els.bundleTotalsBox.innerHTML = `
        <div class="bt-row"><span>قيمة القطع منفردة</span><span class="num-font" style="text-decoration:line-through;">${formatMoney(rawTotal)}</span></div>
        <div class="bt-row discount"><span>توفير الباقة (${meta.pct}%)</span><span class="num-font">-${formatMoney(discountAmt)}</span></div>
        <div class="bt-row grand"><span>سعر الباقة النهائي</span><span class="num-font">${formatMoney(netTotal)}</span></div>
      `;
    }

    const disableActions = selectedItems.length < 2;
    if (els.addBundleBtn) els.addBundleBtn.disabled = disableActions;
    if (els.bundleWaBtn) els.bundleWaBtn.disabled = disableActions;
  }

  function renderCitiesSelect() {
    if (!els.checkoutCity) return;
    const prev = els.checkoutCity.value;
    els.checkoutCity.innerHTML = DELIVERY_CITIES.map((city) => {
      const fee = getCityFee(city);
      return `<option value="${city.id}">${city.label} — ${city.sla} (${formatMoney(fee)})</option>`;
    }).join('');
    if (prev && DELIVERY_CITIES.some((c) => c.id === prev)) {
      els.checkoutCity.value = prev;
    }
    updateCitySlaNote();
  }

  function updateCitySlaNote() {
    if (!els.citySlaNote) return;
    const cityId = els.checkoutCity?.value || DELIVERY_CITIES[0].id;
    const city = DELIVERY_CITIES.find((c) => c.id === cityId) || DELIVERY_CITIES[0];
    const fin = computeBagFinancials();
    const feeText = fin.freeShippingUnlocked
      ? 'مجاني (تجاوزت حد الشحن المجاني)'
      : formatMoney(getCityFee(city));
    els.citySlaNote.textContent = `${city.label}: ${city.sla} · رسوم التوصيل: ${feeText}`;
  }

  function renderBagDrawer() {
    if (!els.bagItems || !els.bagTotals) return;

    const rows = [];
    const wrapUnit = getGiftWrapFee();

    state.bundles.forEach((bnd) => {
      const pricing = computeSavedBundlePricing(bnd);
      const summaryNames = pricing.resolvedItems.map((i) => i.name).join(' + ');
      rows.push(`
        <div class="bag-item">
          <img src="${IMAGE_PREFIX}bag.jpg" alt="${escapeHtml(bnd.title)}" />
          <div class="bag-item-info">
            <strong>${escapeHtml(bnd.title)}</strong>
            <span class="bag-meta-tag gift">خصم باقة ${pricing.meta.pct}%</span>
            <small style="display:block;font-size:0.74rem;color:var(--muted);margin-bottom:0.2rem;">${escapeHtml(summaryNames)}</small>
            <span class="bag-item-price num-font">${formatMoney(pricing.netLine)}</span>
          </div>
          <div class="qty-ctrl">
            <button type="button" class="qty-btn" data-bnd-act="dec" data-bnd-id="${bnd.uid}" aria-label="إنقاص">-</button>
            <span class="qty-val num-font">${pricing.qty}</span>
            <button type="button" class="qty-btn" data-bnd-act="inc" data-bnd-id="${bnd.uid}" aria-label="زيادة">+</button>
          </div>
          <button type="button" class="btn-remove-mini" data-bnd-act="del" data-bnd-id="${bnd.uid}" aria-label="حذف الباقة">${SVG.trash}</button>
        </div>
      `);
    });

    state.bag.forEach((entry) => {
      const prod = products.find((p) => p.id === entry.productId);
      if (!prod || entry.qty <= 0) return;
      const variant = prod.variants.find((v) => v.id === entry.variantId) || prod.variants[0];
      const unitTotal = getPrice(prod) + (entry.giftWrap ? wrapUnit : 0);
      const lineSub = roundMoney(unitTotal * entry.qty);

      rows.push(`
        <div class="bag-item">
          <img src="${prod.imageSrc}" alt="${escapeHtml(prod.name)}" />
          <div class="bag-item-info">
            <strong>${escapeHtml(prod.name)}</strong>
            <div>
              <span class="bag-meta-tag">${escapeHtml(variant.label)}</span>
              ${entry.giftWrap ? '<span class="bag-meta-tag gift">تغليف هدايا</span>' : ''}
            </div>
            ${entry.engraving ? `<small style="display:block;font-size:0.74rem;color:var(--muted);margin-bottom:0.2rem;">النقش / الإهداء: ${escapeHtml(entry.engraving)}</small>` : ''}
            <span class="bag-item-price num-font">${formatMoney(lineSub)}</span>
          </div>
          <div class="qty-ctrl">
            <button type="button" class="qty-btn" data-bag-act="dec" data-bag-key="${escapeHtml(entry.key)}" aria-label="إنقاص">-</button>
            <span class="qty-val num-font">${entry.qty}</span>
            <button type="button" class="qty-btn" data-bag-act="inc" data-bag-key="${escapeHtml(entry.key)}" aria-label="زيادة">+</button>
          </div>
          <button type="button" class="btn-remove-mini" data-bag-act="del" data-bag-key="${escapeHtml(entry.key)}" aria-label="حذف">${SVG.trash}</button>
        </div>
      `);
    });

    els.bagItems.innerHTML = rows.length
      ? rows.join('')
      : '<div class="empty-box">حقيبة التسوق فارغة — أضف قطعاً من المعرض أو كوّن باقة توفيرية للبدء.</div>';

    const fin = computeBagFinancials();
    const shippingLabel =
      fin.subtotal === 0
        ? formatMoney(0)
        : fin.freeShippingUnlocked
          ? 'مجاني (تجاوز حد الشحن المجاني)'
          : formatMoney(fin.deliveryFee);

    els.bagTotals.innerHTML = `
      <div class="totals-line"><span>إجمالي المقتنيات</span><strong class="num-font">${formatMoney(fin.subtotal)}</strong></div>
      ${
        fin.bundleSavings > 0
          ? `<div class="totals-line discount"><span>توفير الباقات التلقائي</span><strong class="num-font">-${formatMoney(fin.bundleSavings)}</strong></div>`
          : ''
      }
      ${
        fin.couponDiscount > 0
          ? `<div class="totals-line discount"><span>خصم الكود (<span class="num-font">${escapeHtml(state.appliedCoupon)}</span>)</span><strong class="num-font">-${formatMoney(fin.couponDiscount)}</strong></div>`
          : ''
      }
      <div class="totals-line"><span>التوصيل إلى ${escapeHtml(fin.city.label)}</span><strong>${shippingLabel}</strong></div>
      <div class="totals-line grand"><span>الإجمالي النهائي</span><span class="num-font">${formatMoney(fin.grandTotal)}</span></div>
    `;

    updateShippingProgress();
    updateCitySlaNote();
  }

  function renderWishlistDrawer() {
    if (!els.wishlistItems) return;
    const validIds = state.wishlist.filter((id) => products.some((p) => p.id === id));
    if (validIds.length !== state.wishlist.length) {
      state.wishlist = validIds;
      writeStorage(STORAGE_KEYS.wishlist, state.wishlist);
    }

    if (!validIds.length) {
      els.wishlistItems.innerHTML =
        '<div class="empty-box">قائمة المفضلة فارغة — اضغط على أيقونة القلب لحفظ القطع المفضلة لاحقاً.</div>';
      if (els.wishAddAllBtn) els.wishAddAllBtn.disabled = true;
      return;
    }

    if (els.wishAddAllBtn) els.wishAddAllBtn.disabled = false;

    els.wishlistItems.innerHTML = validIds
      .map((id) => {
        const prod = products.find((p) => p.id === id);
        if (!prod) return '';
        const activeVar = getSelectedVariant(prod);
        const out = prod.stock === 'نفدت الكمية';
        return `
          <div class="wish-item">
            <img src="${prod.imageSrc}" alt="${escapeHtml(prod.name)}" />
            <div class="wish-item-info">
              <strong>${escapeHtml(prod.name)}</strong>
              <span class="bag-meta-tag">${escapeHtml(activeVar.label)}</span>
              <span class="wish-item-price num-font">${formatMoney(getPrice(prod))}</span>
            </div>
            <button type="button" class="btn-primary-sm" style="padding:0.42rem 0.72rem;" data-wish-move="${prod.id}" ${out ? 'disabled' : ''}>
              ${out ? 'نفدت' : 'للحقيبة'}
            </button>
            <button type="button" class="btn-remove-mini" data-wish-toggle="${prod.id}" aria-label="إزالة من المفضلة">${SVG.trash}</button>
          </div>
        `;
      })
      .join('');
  }

  function renderInspectModal(productId) {
    const prod = products.find((p) => p.id === productId);
    if (!prod || !els.inspectModal) return;

    state.inspect.productId = prod.id;
    const activeVar = getSelectedVariant(prod);
    const out = prod.stock === 'نفدت الكمية';
    const wished = state.wishlist.includes(prod.id);
    const wrapCost = state.inspect.giftWrap ? getGiftWrapFee() : 0;
    const displayPrice = roundMoney(getPrice(prod) + wrapCost);

    els.inspectImg.src = prod.imageSrc;
    els.inspectImg.alt = prod.name;
    els.inspectStock.textContent = prod.stock;
    els.inspectStock.className = `inspect-stock-pill ${stockBadgeClass(prod.stock)}`;
    els.inspectCat.textContent = prod.catLabel;
    els.inspectSku.textContent = prod.id;
    els.inspectTitle.textContent = prod.name;
    els.inspectPrice.textContent = formatMoney(displayPrice);
    els.inspectDesc.textContent = prod.desc;
    els.inspectSelectedVarName.textContent = activeVar.label;
    els.inspectQtyVal.textContent = String(state.inspect.qty);
    els.inspectGiftWrapPrice.textContent = `+${formatMoney(getGiftWrapFee())}`;
    els.inspectGiftWrap.checked = state.inspect.giftWrap;
    els.inspectEngraving.value = state.inspect.engraving;

    els.inspectSpecs.innerHTML = prod.specs
      .map((s) => `<li>${SVG.check}<span>${escapeHtml(s)}</span></li>`)
      .join('');

    els.inspectVariants.innerHTML = prod.variants
      .map(
        (v) => `
        <button
          type="button"
          class="var-pill ${v.id === activeVar.id ? 'active' : ''}"
          data-inspect-var="${v.id}"
        >
          <span class="var-swatch" style="background:${v.color};" aria-hidden="true"></span>
          <span>${escapeHtml(v.label)}</span>
        </button>
      `
      )
      .join('');

    els.inspectAddBtn.disabled = out;
    els.inspectWaBtn.disabled = out;
    els.inspectWishBtn.classList.toggle('active', wished);
  }

  function openInspectModal(productId) {
    state.inspect.qty = 1;
    state.inspect.giftWrap = false;
    state.inspect.engraving = '';
    renderInspectModal(productId);
    closeAllOverlays(false);
    els.backdrop.classList.add('open');
    els.inspectModal.hidden = false;
  }

  function openDrawer(drawerEl) {
    closeAllOverlays(false);
    els.backdrop.classList.add('open');
    drawerEl?.classList.add('open');
  }

  function closeAllOverlays(hideBackdrop = true) {
    if (hideBackdrop) els.backdrop?.classList.remove('open');
    document.querySelectorAll('.drawer.open').forEach((d) => d.classList.remove('open'));
    if (els.inspectModal) els.inspectModal.hidden = true;
  }

  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
      showToast('تمت إزالة القطعة من المفضلة');
    } else {
      state.wishlist.push(productId);
      showToast('تم حفظ القطعة في المفضلة');
    }
    writeStorage(STORAGE_KEYS.wishlist, state.wishlist);
    updateHeaderAndHero();
    renderCatalog();
    renderWishlistDrawer();
    if (state.inspect.productId === productId && !els.inspectModal.hidden) {
      renderInspectModal(productId);
    }
  }

  function applyCouponCode(rawCode) {
    const code = String(rawCode || '').trim().toUpperCase();
    if (els.couponInput) els.couponInput.value = code;
    const rate = COUPONS[code];

    if (rate) {
      state.appliedCoupon = code;
      if (els.couponMsg) {
        els.couponMsg.style.color = 'var(--emerald)';
        els.couponMsg.textContent = `تم تفعيل خصم ${Math.round(rate * 100)}% بكود ${code}.`;
      }
      showToast(`تم تفعيل كود الخصم ${code}`);
    } else {
      state.appliedCoupon = null;
      if (els.couponMsg) {
        els.couponMsg.style.color = 'var(--red)';
        els.couponMsg.textContent = 'الكود غير صالح — جرّب SAVE10 أو VIP15.';
      }
    }
    renderBagDrawer();
  }

  function addCurrentBundleToBag(openAfter = true) {
    const { selectedItems, meta } = computeActiveBundleTotals();
    if (selectedItems.length < 2) {
      showToast('اختر قطعتين على الأقل لتكوين الباقة');
      return;
    }

    const presetObj = state.activePreset ? BUNDLE_PRESETS[state.activePreset] : null;
    const bundleTitle = presetObj ? presetObj.title : meta.title;

    const items = selectedItems.map((p) => {
      const v = getSelectedVariant(p, state.bundleVariants);
      return { id: p.id, name: p.name, variantId: v.id, variantLabel: v.label };
    });

    state.bundles.push({
      uid: `BND-${Date.now()}-${Math.floor(Math.random() * 999)}`,
      title: bundleTitle,
      items,
      qty: 1,
    });

    writeStorage(STORAGE_KEYS.bundles, state.bundles);
    refreshCartViews();
    showToast(`أُضيفت "${bundleTitle}" بخصم ${meta.pct}% إلى الحقيبة`);
    if (openAfter) openDrawer(els.bagDrawer);
  }

  function sendBundleDirectWhatsApp() {
    const { selectedItems, rawTotal, meta, discountAmt, netTotal } = computeActiveBundleTotals();
    if (selectedItems.length < 2) {
      showToast('اختر قطعتين على الأقل قبل الإرسال');
      return;
    }

    const presetObj = state.activePreset ? BUNDLE_PRESETS[state.activePreset] : null;
    const title = presetObj ? presetObj.title : meta.title;

    const lines = [
      `*طلب باقة مخصصة — ${STORE_NAME}*`,
      `الباقة: ${title} (خصم ${meta.pct}%)`,
      '--- مكونات الباقة ---',
      ...selectedItems.map((p) => {
        const v = getSelectedVariant(p, state.bundleVariants);
        return `- ${p.name} [${v.label}] (${formatMoney(getPrice(p))})`;
      }),
      `القيمة منفردة: ${formatMoney(rawTotal)}`,
      `الخصم التلقائي: -${formatMoney(discountAmt)}`,
      `*الإجمالي النهائي للباقة:* ${formatMoney(netTotal)}`,
    ];

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  }

  function sendDirectInspectWhatsApp() {
    const prod = products.find((p) => p.id === state.inspect.productId);
    if (!prod) return;
    const variant = getSelectedVariant(prod);
    const qty = state.inspect.qty || 1;
    const wrapCost = state.inspect.giftWrap ? getGiftWrapFee() : 0;
    const total = roundMoney((getPrice(prod) + wrapCost) * qty);

    const lines = [
      `*طلب مباشر — ${STORE_NAME}*`,
      `المنتج: ${prod.name} (${prod.id})`,
      `الإصدار: ${variant.label}`,
      `الكمية: ${qty}`,
    ];
    if (state.inspect.giftWrap) lines.push(`تغليف هدايا فاخر: نعم (+${formatMoney(wrapCost)} للقطعة)`);
    if (state.inspect.engraving.trim()) lines.push(`رسالة الإهداء / النقش: ${state.inspect.engraving.trim()}`);
    lines.push(`*الإجمالي:* ${formatMoney(total)}`);

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  }

  function getSelectedPaymentLabel() {
    const checked = document.querySelector('input[name="paymentMethod"]:checked');
    return checked?.value === 'transfer' ? 'تحويل بنكي أو محفظة إلكترونية' : 'الدفع عند الاستلام';
  }

  function sendWhatsAppBagCheckout() {
    const fin = computeBagFinancials();
    if (fin.totalCount === 0) {
      showToast('حقيبة التسوق فارغة — أضف قطعاً أو باقة أولاً');
      return;
    }

    const name = els.checkoutName?.value.trim() || 'عميل المعرض';
    const phone = els.checkoutPhone?.value.trim() || 'غير محدد';
    const addr = els.checkoutAddress?.value.trim() || 'غير محدد';
    const notes = els.checkoutNotes?.value.trim() || '';
    const paymentLabel = getSelectedPaymentLabel();
    const currencyLabel =
      state.currency === 'sar' ? 'ريال سعودي (SAR)' : state.currency === 'usd' ? 'دولار أمريكي (USD)' : 'ريال يمني (YER)';

    const lines = [
      `*طلب مؤكد — ${STORE_NAME}*`,
      `العميل: ${name}`,
      `الجوال: ${phone}`,
      `المدينة: ${fin.city.label} (${fin.city.sla})`,
      `العنوان: ${addr}`,
      `طريقة الدفع: ${paymentLabel}`,
      `العملة: ${currencyLabel}`,
      '--- تفاصيل الطلب ---',
    ];

    const wrapUnit = getGiftWrapFee();
    state.bundles.forEach((bnd) => {
      const pricing = computeSavedBundlePricing(bnd);
      const listTxt = pricing.resolvedItems.map((i) => `${i.name} [${i.variantLabel}]`).join(' + ');
      lines.push(`- باقة: ${bnd.title} × ${pricing.qty} = ${formatMoney(pricing.netLine)} (خصم ${pricing.meta.pct}%)`);
      lines.push(`  المكونات: ${listTxt}`);
    });

    state.bag.forEach((entry) => {
      const prod = products.find((p) => p.id === entry.productId);
      if (!prod || entry.qty <= 0) return;
      const variant = prod.variants.find((v) => v.id === entry.variantId) || prod.variants[0];
      const lineSub = roundMoney((getPrice(prod) + (entry.giftWrap ? wrapUnit : 0)) * entry.qty);
      let desc = `- ${prod.name} [${variant.label}] × ${entry.qty} = ${formatMoney(lineSub)}`;
      if (entry.giftWrap) desc += ' + تغليف هدايا';
      if (entry.engraving) desc += ` (الإهداء: ${entry.engraving})`;
      lines.push(desc);
    });

    if (fin.couponDiscount > 0) {
      lines.push(`خصم الكود (${state.appliedCoupon}): -${formatMoney(fin.couponDiscount)}`);
    }
    lines.push(
      `التوصيل (${fin.city.label}): ${fin.freeShippingUnlocked ? 'مجاني (تجاوز حد الشحن المجاني)' : formatMoney(fin.deliveryFee)}`
    );
    if (notes) lines.push(`ملاحظات: ${notes}`);
    lines.push(`*الإجمالي النهائي:* ${formatMoney(fin.grandTotal)}`);

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  }

  function refreshCartViews() {
    updateHeaderAndHero();
    renderCatalog();
    renderBagDrawer();
  }

  function refreshAllViews() {
    renderCitiesSelect();
    renderBundleBuilder();
    renderCatalog();
    renderWishlistDrawer();
    renderBagDrawer();
    updateHeaderAndHero();
    if (state.inspect.productId && !els.inspectModal.hidden) {
      renderInspectModal(state.inspect.productId);
    }
  }

  function bindEvents() {
    document.querySelectorAll('.curr-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.currency === state.currency);
      btn.addEventListener('click', () => {
        state.currency = btn.dataset.currency;
        localStorage.setItem(STORAGE_KEYS.currency, state.currency);
        document.querySelectorAll('.curr-btn').forEach((b) => b.classList.toggle('active', b === btn));
        refreshAllViews();
      });
    });

    els.catsRow?.addEventListener('click', (e) => {
      const btn = e.target.closest('.cat-btn');
      if (!btn) return;
      els.catsRow.querySelectorAll('.cat-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.activeCategory = btn.dataset.cat;
      renderCatalog();
    });

    document.querySelectorAll('[data-jump-cat]').forEach((link) => {
      link.addEventListener('click', () => {
        const targetCat = link.dataset.jumpCat;
        state.activeCategory = targetCat;
        els.catsRow?.querySelectorAll('.cat-btn').forEach((b) => {
          b.classList.toggle('active', b.dataset.cat === targetCat);
        });
        renderCatalog();
      });
    });

    els.storeSearch?.addEventListener('input', (e) => {
      state.searchTerm = e.target.value;
      renderCatalog();
    });

    els.storeSort?.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderCatalog();
    });

    els.bundleSlotsGrid?.addEventListener('change', (e) => {
      const sel = e.target.closest('[data-bundle-var-prod]');
      if (!sel) return;
      state.bundleVariants[sel.dataset.bundleVarProd] = sel.value;
      renderBundleBuilder();
    });

    document.addEventListener('click', (e) => {
      const varBtn = e.target.closest('[data-var-prod][data-var-id]');
      if (varBtn) {
        state.selectedVariants[varBtn.dataset.varProd] = varBtn.dataset.varId;
        renderCatalog();
        return;
      }

      const prodAct = e.target.closest('[data-prod-act][data-prod-id]');
      if (prodAct) {
        const prod = products.find((p) => p.id === prodAct.dataset.prodId);
        if (!prod) return;
        const activeVar = getSelectedVariant(prod);
        adjustSimpleProduct(prod.id, activeVar.id, prodAct.dataset.prodAct === 'inc' ? 1 : -1);
        return;
      }

      const inspectTrigger = e.target.closest('[data-inspect-open]');
      if (inspectTrigger) {
        openInspectModal(inspectTrigger.dataset.inspectOpen);
        return;
      }

      const inspectVarBtn = e.target.closest('[data-inspect-var]');
      if (inspectVarBtn && state.inspect.productId) {
        state.selectedVariants[state.inspect.productId] = inspectVarBtn.dataset.inspectVar;
        renderInspectModal(state.inspect.productId);
        renderCatalog();
        return;
      }

      const wishToggle = e.target.closest('[data-wish-toggle]');
      if (wishToggle) {
        toggleWishlist(wishToggle.dataset.wishToggle);
        return;
      }

      const wishMove = e.target.closest('[data-wish-move]');
      if (wishMove) {
        const prod = products.find((p) => p.id === wishMove.dataset.wishMove);
        if (prod && prod.stock !== 'نفدت الكمية') {
          const v = getSelectedVariant(prod);
          addBagEntry(prod.id, v.id, 1, false, '');
          refreshCartViews();
          showToast(`أُضيفت "${prod.name}" إلى الحقيبة`);
        }
        return;
      }

      const presetBtn = e.target.closest('[data-bundle-preset]');
      if (presetBtn) {
        const key = presetBtn.dataset.bundlePreset;
        if (BUNDLE_PRESETS[key]) {
          state.activePreset = key;
          state.bundleSelection = new Set(BUNDLE_PRESETS[key].ids);
          renderBundleBuilder();
        }
        return;
      }

      const toggleBtn = e.target.closest('[data-bundle-toggle]');
      if (toggleBtn) {
        const id = toggleBtn.dataset.bundleToggle;
        if (state.bundleSelection.has(id)) state.bundleSelection.delete(id);
        else state.bundleSelection.add(id);
        state.activePreset = null;
        renderBundleBuilder();
        return;
      }

      const bagAct = e.target.closest('[data-bag-act][data-bag-key]');
      if (bagAct) {
        const key = bagAct.dataset.bagKey;
        const act = bagAct.dataset.bagAct;
        if (act === 'del') adjustBagEntry(key, -9999);
        else adjustBagEntry(key, act === 'inc' ? 1 : -1);
        return;
      }

      const bndAct = e.target.closest('[data-bnd-act][data-bnd-id]');
      if (bndAct) {
        const uid = bndAct.dataset.bndId;
        const act = bndAct.dataset.bndAct;
        const idx = state.bundles.findIndex((b) => b.uid === uid);
        if (idx >= 0) {
          if (act === 'del') state.bundles.splice(idx, 1);
          else {
            state.bundles[idx].qty = Math.max(0, (state.bundles[idx].qty || 1) + (act === 'inc' ? 1 : -1));
            if (state.bundles[idx].qty === 0) state.bundles.splice(idx, 1);
          }
          writeStorage(STORAGE_KEYS.bundles, state.bundles);
          refreshCartViews();
        }
        return;
      }

      const couponChip = e.target.closest('[data-apply-coupon]');
      if (couponChip) {
        applyCouponCode(couponChip.dataset.applyCoupon);
      }
    });

    els.heroFeaturedBtn?.addEventListener('click', () => {
      openInspectModal('P-101');
    });

    els.inspectGiftWrap?.addEventListener('change', (e) => {
      state.inspect.giftWrap = e.target.checked;
      if (state.inspect.productId) renderInspectModal(state.inspect.productId);
    });

    els.inspectEngraving?.addEventListener('input', (e) => {
      state.inspect.engraving = e.target.value;
    });

    els.inspectQtyMinus?.addEventListener('click', () => {
      state.inspect.qty = Math.max(1, state.inspect.qty - 1);
      if (els.inspectQtyVal) els.inspectQtyVal.textContent = String(state.inspect.qty);
    });

    els.inspectQtyPlus?.addEventListener('click', () => {
      state.inspect.qty += 1;
      if (els.inspectQtyVal) els.inspectQtyVal.textContent = String(state.inspect.qty);
    });

    els.inspectAddBtn?.addEventListener('click', () => {
      const prod = products.find((p) => p.id === state.inspect.productId);
      if (!prod || prod.stock === 'نفدت الكمية') return;
      const v = getSelectedVariant(prod);
      addBagEntry(prod.id, v.id, state.inspect.qty, state.inspect.giftWrap, state.inspect.engraving);
      refreshCartViews();
      showToast(`أُضيفت "${prod.name}" إلى الحقيبة`);
      closeAllOverlays();
      openDrawer(els.bagDrawer);
    });

    els.inspectWishBtn?.addEventListener('click', () => {
      if (state.inspect.productId) toggleWishlist(state.inspect.productId);
    });

    els.inspectWaBtn?.addEventListener('click', sendDirectInspectWhatsApp);

    els.addBundleBtn?.addEventListener('click', () => addCurrentBundleToBag(true));
    els.bundleWaBtn?.addEventListener('click', sendBundleDirectWhatsApp);

    els.openWishlistBtn?.addEventListener('click', () => {
      renderWishlistDrawer();
      openDrawer(els.wishlistDrawer);
    });

    els.openBagBtn?.addEventListener('click', () => {
      renderBagDrawer();
      openDrawer(els.bagDrawer);
    });

    els.wishAddAllBtn?.addEventListener('click', () => {
      let moved = 0;
      state.wishlist.forEach((id) => {
        const prod = products.find((p) => p.id === id);
        if (prod && prod.stock !== 'نفدت الكمية') {
          const v = getSelectedVariant(prod);
          addBagEntry(prod.id, v.id, 1, false, '');
          moved += 1;
        }
      });
      if (moved > 0) {
        refreshCartViews();
        showToast(`تم نقل ${moved} قطع إلى الحقيبة`);
        openDrawer(els.bagDrawer);
      }
    });

    els.closeInspectBtn?.addEventListener('click', () => closeAllOverlays(true));
    els.closeWishlistBtn?.addEventListener('click', () => closeAllOverlays(true));
    els.closeBagBtn?.addEventListener('click', () => closeAllOverlays(true));
    els.backdrop?.addEventListener('click', () => closeAllOverlays(true));

    els.checkoutCity?.addEventListener('change', renderBagDrawer);
    els.applyCouponBtn?.addEventListener('click', () => applyCouponCode(els.couponInput?.value));
    els.waCheckoutBtn?.addEventListener('click', sendWhatsAppBagCheckout);

    els.mobileMenuBtn?.addEventListener('click', () => {
      const hidden = els.mobileNav.hidden;
      els.mobileNav.hidden = !hidden;
      els.mobileMenuBtn.setAttribute('aria-expanded', String(hidden));
    });

    els.mobileNav?.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        els.mobileNav.hidden = true;
        els.mobileMenuBtn?.setAttribute('aria-expanded', 'false');
      });
    });

    els.faqList?.addEventListener('click', (e) => {
      const trigger = e.target.closest('.faq-trigger');
      if (!trigger) return;
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!expanded));
      const panel = trigger.nextElementSibling;
      if (panel) panel.hidden = expanded;
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays(true);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    refreshAllViews();
    bindEvents();
  });
})();
