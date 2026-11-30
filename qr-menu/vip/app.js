/* =========================================================
   app.js — دار الديوان | مطعم ومجالس الضيافة
   Warm Editorial Bistro & Majlis Dining
   ========================================================= */
(function () {
  'use strict';

  const CONFIG = typeof MENU_CONFIG !== 'undefined' ? MENU_CONFIG : {
    whatsappNumber: '967782259937',
    restaurantName: 'دار الديوان — مطعم ومجالس الضيافة',
    hours: 'مفتوح يومياً: 11:00 ص – 1:00 ص',
    location: 'صنعاء — شارع حدة',
  };

  const RAW_CATEGORIES = (typeof MENU_DATA !== 'undefined' && MENU_DATA.categories) ? MENU_DATA.categories : [];
  const RAW_ITEMS = (typeof MENU_DATA !== 'undefined' && MENU_DATA.items) ? MENU_DATA.items : [];

  const SVG_TRASH = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>`;
  const SVG_SLIDERS = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`;

  const DISH_ENRICHMENT = {
    'kebab-charcoal': {
      kcal: 720,
      prepTime: '18 دقيقة',
      dietFilters: ['high-protein', 'gluten-free'],
      dietLabels: ['عالي البروتين', 'خالي من الغلوتين'],
      isDrink: false,
      familyDelta: { yer: 3600, sar: 26, usd: 6.93, cal: 540 },
      sidesGroup: 'grill',
    },
    'roasted-chicken': {
      kcal: 640,
      prepTime: '20 دقيقة',
      dietFilters: ['high-protein', 'gluten-free'],
      dietLabels: ['عالي البروتين', 'خالي من الغلوتين'],
      isDrink: false,
      familyDelta: { yer: 2800, sar: 20, usd: 5.33, cal: 460 },
      sidesGroup: 'grill',
    },
    'pizza-margherita': {
      kcal: 580,
      prepTime: '14 دقيقة',
      dietFilters: ['vegetarian'],
      dietLabels: ['خيار نباتي'],
      isDrink: false,
      familyDelta: { yer: 1900, sar: 14, usd: 3.73, cal: 340 },
      sidesGroup: 'pizza',
    },
    'healthy-bowl': {
      kcal: 310,
      prepTime: '10 دقائق',
      dietFilters: ['vegetarian', 'gluten-free'],
      dietLabels: ['خيار نباتي', 'خالي من الغلوتين'],
      isDrink: false,
      familyDelta: { yer: 1200, sar: 9, usd: 2.40, cal: 190 },
      sidesGroup: 'salad',
    },
    'bruschetta-plate': {
      kcal: 280,
      prepTime: '9 دقائق',
      dietFilters: ['vegetarian'],
      dietLabels: ['خيار نباتي'],
      isDrink: false,
      familyDelta: { yer: 1100, sar: 8, usd: 2.13, cal: 180 },
      sidesGroup: 'salad',
    },
    'fresh-orange': {
      kcal: 120,
      prepTime: '5 دقائق',
      dietFilters: ['vegetarian', 'gluten-free', 'fresh-drinks'],
      dietLabels: ['مشروب طازج', 'خالي من الغلوتين'],
      isDrink: true,
      familyDelta: { yer: 1600, sar: 12, usd: 3.20, cal: 180 },
      sidesGroup: 'drink',
    },
    'berry-bowl': {
      kcal: 260,
      prepTime: '6 دقائق',
      dietFilters: ['vegetarian', 'gluten-free', 'fresh-drinks'],
      dietLabels: ['مشروب طازج', 'خيار نباتي'],
      isDrink: true,
      familyDelta: { yer: 2100, sar: 15, usd: 4.00, cal: 240 },
      sidesGroup: 'drink',
    },
    'latte-art': {
      kcal: 150,
      prepTime: '5 دقائق',
      dietFilters: ['vegetarian', 'gluten-free', 'fresh-drinks'],
      dietLabels: ['مشروب طازج', 'خالي من الغلوتين'],
      isDrink: true,
      familyDelta: { yer: 1700, sar: 13, usd: 3.47, cal: 190 },
      sidesGroup: 'coffee',
    },
  };

  const SPICE_OPTIONS_FOOD = [
    { id: 'none', label: 'بدون شطة', sub: 'بهارات لطيفة بدون حرارة' },
    { id: 'medium', label: 'معتدل', sub: 'التتبيلة المتوازنة للديوان' },
    { id: 'hot', label: 'حار', sub: 'شطة عدنية ونكهة مدخنة' },
  ];

  const PREP_OPTIONS_DRINK = [
    { id: 'no-sugar', label: 'بدون شطة / بدون سكر', sub: 'طبيعي 100% خالي من الإضافات' },
    { id: 'medium', label: 'معتدل', sub: 'تحلية طبيعية متوازنة' },
    { id: 'strong', label: 'نكهة مركّزة', sub: 'تحضير أغنى حسب الطلب' },
  ];

  const EXTRA_SIDES = {
    grill: [
      { id: 'toum', label: 'ثومية الديوان الكريمية', yer: 250, sar: 2, usd: 0.53, cal: 85 },
      { id: 'tanoor', label: 'خبز تنور حار إضافي', yer: 300, sar: 2.5, usd: 0.67, cal: 140 },
      { id: 'sahawiq', label: 'سحاوق بالجبن والطماطم', yer: 350, sar: 3, usd: 0.80, cal: 70 },
      { id: 'spiced-rice', label: 'أرز مبهر بالمكسرات', yer: 700, sar: 5, usd: 1.33, cal: 220 },
    ],
    pizza: [
      { id: 'extra-mozz', label: 'موزاريلا طازجة إضافية', yer: 550, sar: 4, usd: 1.07, cal: 130 },
      { id: 'garlic-dip', label: 'صوص ثوم وأعشاب', yer: 250, sar: 2, usd: 0.53, cal: 80 },
      { id: 'olives-jalapeno', label: 'زيتون وهالبينو طازج', yer: 300, sar: 2.5, usd: 0.67, cal: 45 },
      { id: 'side-salad', label: 'سلطة خضراء جانبية', yer: 650, sar: 5, usd: 1.33, cal: 95 },
    ],
    salad: [
      { id: 'avocado', label: 'شرائح أفوكادو طازجة', yer: 550, sar: 4, usd: 1.07, cal: 110 },
      { id: 'feta', label: 'مكعبات جبنة فيتا', yer: 450, sar: 3.5, usd: 0.93, cal: 90 },
      { id: 'chicken-strips', label: 'شرائح دجاج مشوي', yer: 900, sar: 7, usd: 1.87, cal: 165 },
      { id: 'pomegranate', label: 'دبس رمان وجوز محمص', yer: 350, sar: 3, usd: 0.80, cal: 75 },
    ],
    drink: [
      { id: 'chia', label: 'بذور الشيا العضوية', yer: 250, sar: 2, usd: 0.53, cal: 40 },
      { id: 'honey', label: 'ملعقة عسل سدر طبيعي', yer: 350, sar: 3, usd: 0.80, cal: 60 },
      { id: 'mint-lemon', label: 'نعناع وليمون إضافي', yer: 150, sar: 1, usd: 0.27, cal: 5 },
    ],
    coffee: [
      { id: 'extra-shot', label: 'شوت إسبريسو إضافي', yer: 450, sar: 3.5, usd: 0.93, cal: 10 },
      { id: 'oat-milk', label: 'تحضير بحليب الشوفان', yer: 350, sar: 3, usd: 0.80, cal: 45 },
      { id: 'dates-side', label: 'تمر سكري وضيافة جانبية', yer: 400, sar: 3, usd: 0.80, cal: 95 },
    ],
  };

  const BRANCHES = {
    hadda: {
      id: 'hadda',
      shortName: 'حدة',
      title: 'فرع شارع حدة',
      address: 'صنعاء — شارع حدة الرئيسي، جوار المركز التجاري',
      hours: '11:00 ص – 1:00 ص',
      familyCapacity: 'مجالس خاصة حتى 18 ضيف · صالة عائلات هادئة',
      singlesCapacity: 'طاولات أفراد وتراس مفتوح حتى 40 ضيف',
      statusText: 'متاح الآن',
      zones: [
        { id: 'family', label: 'العائلات', sub: 'جلسات مغلقة وبوثات عائلية', spaces: ['بوث عائلي رقم 1 (2–5 ضيوف)', 'بوث عائلي رقم 2 (4–8 ضيوف)', 'جناح العائلات الهادئ (6–10 ضيوف)'] },
        { id: 'singles', label: 'الأفراد', sub: 'الصالة الرئيسية وطاولات النوافذ', spaces: ['طاولة نافذة #1 (1–4 ضيوف)', 'طاولة صالة #4 (2–4 ضيوف)', 'طاولة ركن القهوة (1–3 ضيوف)'] },
        { id: 'majlis', label: 'مجلس خاص مغلق', sub: 'عزل تام وضيافة متكاملة', spaces: ['مجلس الديوان الشرقي (8–16 ضيف)', 'المجلس التنفيذي المغلق (10–20 ضيف)'] },
        { id: 'terrace', label: 'التراس المفتوح', sub: 'إطلالة حدة وجو مسائي', spaces: ['طاولة تراس #1 (2–6 ضيوف)', 'جلسة تراس عائلية (4–8 ضيوف)'] },
      ],
    },
    asbahi: {
      id: 'asbahi',
      shortName: 'الأصبحي',
      title: 'فرع حي الأصبحي',
      address: 'صنعاء — حي الأصبحي، الشارع العام',
      hours: '12:00 ظ – 1:00 ص',
      familyCapacity: 'مجالس عائلية بمدخل مستقل حتى 24 ضيف',
      singlesCapacity: 'صالة أفراد وحديقة خارجية حتى 32 ضيف',
      statusText: 'متاح الآن',
      zones: [
        { id: 'family', label: 'العائلات', sub: 'مدخل عائلي مستقل وخصوصية تامة', spaces: ['الجناح العائلي الأول (4–8 ضيوف)', 'الجناح العائلي الثاني (6–12 ضيف)'] },
        { id: 'singles', label: 'الأفراد', sub: 'جلسات مريحة وخدمة سريعة', spaces: ['طاولة أفراد #2 (1–4 ضيوف)', 'طاولة أفراد #5 (2–6 ضيوف)'] },
        { id: 'majlis', label: 'مجلس خاص مغلق', sub: 'مناسب للعزائم والمناسبات العائلية', spaces: ['ديوانية الأصبحي الكبرى (10–24 ضيف)', 'مجلس الضيافة الخاص (6–12 ضيف)'] },
        { id: 'garden', label: 'حديقة الفحم', sub: 'جلسة خضراء مفتوحة', spaces: ['طاولة الحديقة #1 (2–5 ضيوف)', 'ركن الشواء العائلي (4–8 ضيوف)'] },
      ],
    },
    khaleej: {
      id: 'khaleej',
      shortName: 'حي الخليج',
      title: 'فرع حي الخليج',
      address: 'صنعاء — حي الخليج، تقاطع البوليفارد',
      hours: '11:00 ص – 2:00 ص',
      familyCapacity: 'أقسام عائلات رحبة ومجالس ضيافة حتى 24 ضيف',
      singlesCapacity: 'صالة أفراد وشرفة مطلة حتى 45 ضيف',
      statusText: 'ساعات ممتدة',
      zones: [
        { id: 'family', label: 'العائلات', sub: 'صالة العائلات والأجنحة المقسّمة', spaces: ['جناح الخليج العائلي A (4–8 ضيوف)', 'جناح الخليج العائلي B (6–12 ضيف)'] },
        { id: 'singles', label: 'الأفراد', sub: 'صالة الأفراد والقهوة المختصة', spaces: ['طاولة أفراد #3 (1–4 ضيوف)', 'طاولة كافيه #7 (2–4 ضيوف)'] },
        { id: 'majlis', label: 'مجلس خاص مغلق', sub: 'مجلس رسمي لاجتماعات العائلات والضيوف', spaces: ['مجلس الخليج الملكي (10–24 ضيف)', 'غرفة الضيافة الهادئة (6–14 ضيف)'] },
        { id: 'balcony', label: 'الشرفة المسائية', sub: 'طاولات مفتوحة لأجواء السهرة', spaces: ['طاولة شرفة #1 (2–6 ضيوف)', 'جلسة شرفة كبرى (4–10 ضيوف)'] },
      ],
    },
  };

  const TIME_SLOTS = [
    { id: 'lunch', label: '1:30 م', sub: 'غداء' },
    { id: 'afternoon', label: '4:30 م', sub: 'عصرونية' },
    { id: 'dinner1', label: '7:30 م', sub: 'عشاء أول' },
    { id: 'dinner2', label: '9:30 م', sub: 'عشاء مسائي' },
    { id: 'late', label: '11:00 م', sub: 'سهرة' },
  ];

  const ITEMS = RAW_ITEMS.map(item => {
    const info = DISH_ENRICHMENT[item.id] || {
      kcal: parseInt(item.calories, 10) || 350,
      prepTime: '15 دقيقة',
      dietFilters: ['vegetarian'],
      dietLabels: ['خيار نباتي'],
      isDrink: false,
      familyDelta: { yer: 1500, sar: 11, usd: 2.93, cal: 220 },
      sidesGroup: 'salad',
    };

    const imgPath = item.image.startsWith('assets/') ? `../${item.image}` : item.image;
    const baseUsd = Number((item.priceSar / 3.75).toFixed(2));

    return {
      ...item,
      img: imgPath,
      priceUsd: baseUsd,
      kcal: info.kcal,
      prepTime: info.prepTime,
      dietFilters: info.dietFilters,
      dietLabels: info.dietLabels,
      isDrink: info.isDrink,
      portions: [
        { id: 'single', label: 'فردي', sub: 'حصة لشخص واحد', yer: 0, sar: 0, usd: 0, cal: 0 },
        {
          id: 'family',
          label: 'مشترك عائلي',
          sub: 'حصة كبيرة للمشاركة (2–3 أفراد)',
          yer: info.familyDelta.yer,
          sar: info.familyDelta.sar,
          usd: info.familyDelta.usd,
          cal: info.familyDelta.cal,
        },
      ],
      spices: info.isDrink ? PREP_OPTIONS_DRINK : SPICE_OPTIONS_FOOD,
      sides: EXTRA_SIDES[info.sidesGroup] || EXTRA_SIDES.salad,
    };
  });

  function getTomorrowIsoDate() {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  }

  const state = {
    currency: 'YER', // 'YER' | 'SAR' | 'USD'
    category: 'all',
    diet: 'all',
    search: '',
    branchId: 'hadda',
    reservation: {
      zoneId: 'family',
      space: BRANCHES.hadda.zones[0].spaces[0],
      guests: 4,
      date: getTomorrowIsoDate(),
      slotId: 'dinner1',
      hospitality: 'تجهيز طاولة عادي',
    },
    ticket: {
      mode: 'table', // 'table' | 'delivery'
      items: [],     // [{ uid, itemId, qty, portionId, spiceId, sideIds, note }]
    },
    modal: {
      itemId: null,
      portionId: 'single',
      spiceId: 'medium',
      sideIds: [],
      qty: 1,
      note: '',
    },
  };

  let toastTimer = null;

  function showToast(msg) {
    const el = document.getElementById('bistro-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function formatMoney(yer, sar, usd, curr = state.currency) {
    if (curr === 'SAR') {
      const val = Number.isInteger(sar) ? sar : Number(sar.toFixed(1));
      return `${val.toLocaleString('en-US')} ر.س`;
    }
    if (curr === 'USD') {
      return `$${usd.toFixed(2)}`;
    }
    return `${Math.round(yer).toLocaleString('en-US')} ر.ي`;
  }

  function getItemById(id) {
    return ITEMS.find(i => i.id === id);
  }

  function getActiveBranch() {
    return BRANCHES[state.branchId] || BRANCHES.hadda;
  }

  function getActiveZone() {
    const branch = getActiveBranch();
    return branch.zones.find(z => z.id === state.reservation.zoneId) || branch.zones[0];
  }

  function computeLine(line) {
    const item = getItemById(line.itemId);
    if (!item) return { unitYer: 0, unitSar: 0, unitUsd: 0, unitCal: 0, portion: null, spice: null, sides: [] };

    const portion = item.portions.find(p => p.id === line.portionId) || item.portions[0];
    const spice = item.spices.find(s => s.id === line.spiceId) || item.spices[0];
    const sides = (line.sideIds || []).map(sid => item.sides.find(x => x.id === sid)).filter(Boolean);

    const unitYer = item.priceYer + portion.yer + sides.reduce((sum, s) => sum + s.yer, 0);
    const unitSar = item.priceSar + portion.sar + sides.reduce((sum, s) => sum + s.sar, 0);
    const unitUsd = item.priceUsd + portion.usd + sides.reduce((sum, s) => sum + s.usd, 0);
    const unitCal = item.kcal + portion.cal + sides.reduce((sum, s) => sum + s.cal, 0);

    return { unitYer, unitSar, unitUsd, unitCal, portion, spice, sides };
  }

  function getTicketTotals() {
    return state.ticket.items.reduce(
      (acc, line) => {
        const calc = computeLine(line);
        acc.qty += line.qty;
        acc.yer += calc.unitYer * line.qty;
        acc.sar += calc.unitSar * line.qty;
        acc.usd += calc.unitUsd * line.qty;
        return acc;
      },
      { qty: 0, yer: 0, sar: 0, usd: 0 }
    );
  }

  // ---- Menu Rendering ----
  function renderCategories() {
    const wrap = document.getElementById('category-tabs');
    if (!wrap) return;
    wrap.innerHTML = RAW_CATEGORIES.map(c => `
      <button type="button" class="cat-tab-btn ${c.id === state.category ? 'active' : ''}"
              data-cat="${c.id}" role="tab" aria-selected="${c.id === state.category}">
        ${c.label}
      </button>
    `).join('');
  }

  function renderMenu() {
    const grid = document.getElementById('bistro-menu-grid');
    const countEl = document.getElementById('menu-results-count');
    if (!grid) return;

    const q = state.search.trim().toLowerCase();
    const filtered = ITEMS.filter(item => {
      const matchCat = state.category === 'all' || item.cat === state.category;
      const matchDiet = state.diet === 'all' || item.dietFilters.includes(state.diet);
      const matchText = !q || item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
      return matchCat && matchDiet && matchText;
    });

    if (countEl) {
      countEl.textContent = filtered.length === 0
        ? 'لا توجد أصناف مطابقة للبحث أو التصنيف المختار'
        : `يعرض ${filtered.length} من أصل ${ITEMS.length} أصناف جاهزة للتحضير`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-menu-box">لم يتم العثور على أطباق مطابقة — جرّب اختيار "الكل" أو تعديل كلمة البحث.</div>`;
      return;
    }

    grid.innerHTML = filtered.map(item => {
      const inTicket = state.ticket.items
        .filter(line => line.itemId === item.id)
        .reduce((sum, line) => sum + line.qty, 0);

      const dietBadges = item.dietLabels.map(lbl => `<span class="olive-badge">${lbl}</span>`).join('');
      const qtyPill = inTicket > 0 ? `<span class="ticket-qty-badge">${inTicket} بالتذكرة</span>` : '';

      return `
        <article class="dish-card">
          <div class="dish-photo">
            <img src="${item.img}" alt="${item.name}" loading="lazy">
            ${item.tag ? `<span class="dish-chef-tag">${item.tag}</span>` : ''}
          </div>
          <div class="dish-body">
            <div>
              <div class="dish-head-row">
                <h3>${item.name}</h3>
                <span class="dish-cal">${item.calories}</span>
              </div>
              <p class="dish-desc">${item.desc}</p>
              <div class="dish-diet-badges">${dietBadges}</div>
            </div>
            <div class="dish-footer">
              <div class="dish-price">
                <strong>${formatMoney(item.priceYer, item.priceSar, item.priceUsd)}</strong>
                <span>تحضير خلال ${item.prepTime}</span>
              </div>
              <div class="dish-actions">
                ${qtyPill}
                <button type="button" class="btn-dish-custom" data-open-custom="${item.id}">
                  ${SVG_SLIDERS}
                  <span>تخصيص وإضافة</span>
                </button>
                <button type="button" class="btn-dish-quick" data-quick-add="${item.id}" aria-label="إضافة سريعة للطبق" title="إضافة سريعة بالحصة الفردية">+</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // ---- Customization Modal ----
  function openCustomModal(itemId) {
    const item = getItemById(itemId);
    if (!item) return;

    state.modal = {
      itemId: item.id,
      portionId: item.portions[0].id,
      spiceId: item.isDrink ? item.spices[1].id : 'medium',
      sideIds: [],
      qty: 1,
      note: '',
    };

    const imgEl = document.getElementById('custom-dish-img');
    const tagEl = document.getElementById('custom-dish-tag');
    const titleEl = document.getElementById('custom-dish-title');
    const descEl = document.getElementById('custom-dish-desc');
    const calEl = document.getElementById('custom-dish-cal');
    const spiceHeading = document.getElementById('custom-spice-heading');
    const noteEl = document.getElementById('custom-chef-note');

    if (imgEl) {
      imgEl.src = item.img;
      imgEl.alt = item.name;
    }
    if (tagEl) tagEl.textContent = item.tag || 'اختيار الديوان';
    if (titleEl) titleEl.textContent = item.name;
    if (descEl) descEl.textContent = item.desc;
    if (calEl) calEl.textContent = item.calories;
    if (spiceHeading) {
      spiceHeading.textContent = item.isDrink
        ? '2. مستوى التحلية والتحضير'
        : '2. درجة الشواء ومستوى الشطة';
    }
    if (noteEl) noteEl.value = '';

    renderCustomModalOptions();
    document.getElementById('custom-backdrop')?.classList.add('open');
    document.getElementById('custom-modal')?.classList.add('open');
  }

  function closeCustomModal() {
    document.getElementById('custom-backdrop')?.classList.remove('open');
    document.getElementById('custom-modal')?.classList.remove('open');
  }

  function renderCustomModalOptions() {
    const item = getItemById(state.modal.itemId);
    if (!item) return;

    const portionWrap = document.getElementById('custom-portion-options');
    const spiceWrap = document.getElementById('custom-spice-options');
    const sidesWrap = document.getElementById('custom-sides-options');

    if (portionWrap) {
      portionWrap.innerHTML = item.portions.map(p => `
        <button type="button" class="opt-pick-btn ${state.modal.portionId === p.id ? 'selected' : ''}" data-pick-portion="${p.id}">
          <div>
            <strong>${p.label}</strong>
            <small>${p.sub}</small>
          </div>
          <span class="opt-price-delta">${p.yer === 0 ? 'قياسي' : `+${formatMoney(p.yer, p.sar, p.usd)}`}</span>
        </button>
      `).join('');
    }

    if (spiceWrap) {
      spiceWrap.innerHTML = item.spices.map(sp => `
        <button type="button" class="opt-pick-btn ${state.modal.spiceId === sp.id ? 'selected' : ''}" data-pick-spice="${sp.id}">
          <div>
            <strong>${sp.label}</strong>
            <small>${sp.sub}</small>
          </div>
        </button>
      `).join('');
    }

    if (sidesWrap) {
      sidesWrap.innerHTML = item.sides.map(side => {
        const selected = state.modal.sideIds.includes(side.id);
        return `
          <button type="button" class="opt-pick-btn ${selected ? 'selected' : ''}" data-toggle-side="${side.id}">
            <div>
              <strong>${side.label}</strong>
              <small>+${side.cal} سعرة</small>
            </div>
            <span class="opt-price-delta">+${formatMoney(side.yer, side.sar, side.usd)}</span>
          </button>
        `;
      }).join('');
    }

    const qtyEl = document.getElementById('custom-qty-val');
    if (qtyEl) qtyEl.textContent = String(state.modal.qty);

    const calc = computeLine({
      itemId: state.modal.itemId,
      portionId: state.modal.portionId,
      spiceId: state.modal.spiceId,
      sideIds: state.modal.sideIds,
      qty: state.modal.qty,
    });

    const calReadout = document.getElementById('custom-live-cal');
    const priceReadout = document.getElementById('custom-live-price');
    if (calReadout) calReadout.textContent = `${(calc.unitCal * state.modal.qty).toLocaleString('en-US')} سعرة إجمالاً`;
    if (priceReadout) {
      priceReadout.textContent = formatMoney(
        calc.unitYer * state.modal.qty,
        calc.unitSar * state.modal.qty,
        calc.unitUsd * state.modal.qty
      );
    }
  }

  function addItemToTicket(payload) {
    const sortedSides = [...(payload.sideIds || [])].sort().join(',');
    const note = (payload.note || '').trim();
    const uid = `${payload.itemId}__${payload.portionId}__${payload.spiceId}__${sortedSides}__${note}`;

    const existing = state.ticket.items.find(x => x.uid === uid);
    if (existing) {
      existing.qty += payload.qty;
    } else {
      state.ticket.items.push({
        uid,
        itemId: payload.itemId,
        qty: payload.qty,
        portionId: payload.portionId,
        spiceId: payload.spiceId,
        sideIds: [...(payload.sideIds || [])],
        note,
      });
    }

    renderMenu();
    syncTicketUI();
  }

  // ---- Multi-Branch & Majlis Reservation ----
  function selectBranch(branchId) {
    if (!BRANCHES[branchId]) return;
    state.branchId = branchId;
    const branch = getActiveBranch();
    state.reservation.zoneId = branch.zones[0].id;
    state.reservation.space = branch.zones[0].spaces[0];

    const ticketBranchSelect = document.getElementById('ticket-branch-select');
    if (ticketBranchSelect) ticketBranchSelect.value = branchId;

    syncBranchHeaders();
    renderBranchTabs();
    renderReservationControls();
    syncReservationSummary();
    syncTicketUI();
  }

  function syncBranchHeaders() {
    const branch = getActiveBranch();
    const topHours = document.getElementById('topbar-branch-hours');
    const heroBadge = document.getElementById('hero-branch-badge');
    const heroHours = document.getElementById('hero-hours-text');
    const heroZone = document.getElementById('hero-zone-text');

    if (topHours) topHours.textContent = `${branch.title}: مفتوح يومياً ${branch.hours}`;
    if (heroBadge) heroBadge.textContent = `${branch.title} · مفتوح الآن ${branch.hours}`;
    if (heroHours) heroHours.textContent = branch.hours;
    if (heroZone) heroZone.textContent = `صالة الضيافة والمجالس — ${branch.shortName}`;
  }

  function renderBranchTabs() {
    const wrap = document.getElementById('branch-tabs');
    if (!wrap) return;
    wrap.innerHTML = Object.values(BRANCHES).map(b => `
      <button type="button" class="branch-card-tab ${b.id === state.branchId ? 'active' : ''}"
              data-branch-id="${b.id}" role="tab" aria-selected="${b.id === state.branchId}">
        <div class="branch-card-top">
          <strong>${b.title}</strong>
          <span class="branch-status-chip">${b.statusText}</span>
        </div>
        <p>${b.address}</p>
        <small>ساعات العمل: ${b.hours}</small>
      </button>
    `).join('');
  }

  function renderReservationControls() {
    const branch = getActiveBranch();
    const zoneGrid = document.getElementById('res-zone-grid');
    if (zoneGrid) {
      zoneGrid.innerHTML = branch.zones.map(z => `
        <button type="button" class="zone-btn ${z.id === state.reservation.zoneId ? 'active' : ''}" data-zone-id="${z.id}">
          <strong>${z.label}</strong>
          <span>${z.sub}</span>
        </button>
      `).join('');
    }

    const activeZone = getActiveZone();
    const spaceSelect = document.getElementById('res-space-select');
    if (spaceSelect && activeZone) {
      spaceSelect.innerHTML = activeZone.spaces.map(sp => `<option value="${sp}">${sp}</option>`).join('');
      if (activeZone.spaces.includes(state.reservation.space)) {
        spaceSelect.value = state.reservation.space;
      } else {
        state.reservation.space = activeZone.spaces[0];
        spaceSelect.value = state.reservation.space;
      }
    }

    const slotsWrap = document.getElementById('res-time-slots');
    if (slotsWrap) {
      slotsWrap.innerHTML = TIME_SLOTS.map(slot => `
        <button type="button" class="slot-btn ${slot.id === state.reservation.slotId ? 'active' : ''}" data-slot-id="${slot.id}">
          <strong>${slot.label}</strong>
          <span>${slot.sub}</span>
        </button>
      `).join('');
    }

    const guestDisplay = document.getElementById('res-guest-display');
    if (guestDisplay) {
      guestDisplay.textContent = `${state.reservation.guests} ${state.reservation.guests <= 2 ? 'ضيف' : 'ضيوف'}`;
    }
  }

  function syncReservationSummary() {
    const branch = getActiveBranch();
    const zone = getActiveZone();
    const slot = TIME_SLOTS.find(s => s.id === state.reservation.slotId) || TIME_SLOTS[0];

    const sBranch = document.getElementById('res-summary-branch');
    const sZone = document.getElementById('res-summary-zone');
    const sSpace = document.getElementById('res-summary-space');
    const sGuests = document.getElementById('res-summary-guests');
    const sDateTime = document.getElementById('res-summary-datetime');
    const sSetup = document.getElementById('res-summary-setup');

    if (sBranch) sBranch.textContent = branch.title;
    if (sZone) sZone.textContent = zone ? zone.label : '';
    if (sSpace) sSpace.textContent = state.reservation.space;
    if (sGuests) sGuests.textContent = `${state.reservation.guests} ${state.reservation.guests <= 2 ? 'ضيف' : 'ضيوف'}`;
    if (sDateTime) sDateTime.textContent = `${state.reservation.date} · ${slot.label}`;
    if (sSetup) sSetup.textContent = state.reservation.hospitality;
  }

  function renderSeatingDirectoryTable() {
    const tbody = document.getElementById('seating-table-body');
    if (!tbody) return;
    tbody.innerHTML = Object.values(BRANCHES).map(b => `
      <tr>
        <td><strong>${b.title}</strong></td>
        <td>${b.address}</td>
        <td>${b.familyCapacity}</td>
        <td>${b.singlesCapacity}</td>
        <td>${b.hours}</td>
        <td>
          <button type="button" class="btn-table-select" data-pick-branch-table="${b.id}">اختيار للحجز</button>
        </td>
      </tr>
    `).join('');
  }

  function sendReservationWhatsApp() {
    const branch = getActiveBranch();
    const zone = getActiveZone();
    const slot = TIME_SLOTS.find(s => s.id === state.reservation.slotId) || TIME_SLOTS[0];
    const guestName = document.getElementById('res-name')?.value.trim() || 'ضيف دار الديوان';
    const guestPhone = document.getElementById('res-phone')?.value.trim();

    const lines = [
      `*طلب حجز طاولة / مجلس خاص — ${CONFIG.restaurantName}*`,
      `الفرع: ${branch.title}`,
      `منطقة الجلوس: ${zone ? zone.label : 'العائلات'}`,
      `المكان المختار: ${state.reservation.space}`,
      `التاريخ: ${state.reservation.date}`,
      `الموعد: ${slot.label} (${slot.sub})`,
      `عدد الضيوف: ${state.reservation.guests}`,
      `التجهيز المطلوب: ${state.reservation.hospitality}`,
      `اسم الضيف: ${guestName}`,
    ];
    if (guestPhone) lines.push(`رقم التواصل: ${guestPhone}`);

    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
  }

  // ---- Order Ticket Drawer ----
  function syncTicketUI() {
    const totals = getTicketTotals();
    const headerCount = document.getElementById('header-ticket-count');
    const floatingBar = document.getElementById('floating-ticket-bar');
    const floatingCount = document.getElementById('floating-ticket-count');
    const floatingTotal = document.getElementById('floating-ticket-total');
    const branchSub = document.getElementById('ticket-branch-sub');
    const ticketBranchId = document.getElementById('ticket-branch-select')?.value || state.branchId;
    const branchObj = BRANCHES[ticketBranchId] || getActiveBranch();

    if (headerCount) headerCount.textContent = String(totals.qty);
    if (floatingBar) floatingBar.classList.toggle('visible', totals.qty > 0);
    if (floatingCount) floatingCount.textContent = `${totals.qty} ${totals.qty === 1 ? 'صنف' : 'أصناف'} في التذكرة`;
    if (floatingTotal) floatingTotal.textContent = `الإجمالي: ${formatMoney(totals.yer, totals.sar, totals.usd)}`;
    if (branchSub) branchSub.textContent = `${branchObj.title} · مراجعة وإرسال للمطبخ`;

    const subtotalEl = document.getElementById('ticket-subtotal');
    const totalEl = document.getElementById('ticket-total');
    if (subtotalEl) subtotalEl.textContent = `${totals.qty} ${totals.qty === 1 ? 'صنف' : 'أصناف'}`;
    if (totalEl) totalEl.textContent = formatMoney(totals.yer, totals.sar, totals.usd);

    const listEl = document.getElementById('ticket-items-list');
    if (!listEl) return;

    if (state.ticket.items.length === 0) {
      listEl.innerHTML = `<div class="ticket-empty-state">تذكرة الطلب فارغة حالياً — اختر الأطباق من القائمة وخصصها لتصل مباشرة إلى المطبخ.</div>`;
      return;
    }

    listEl.innerHTML = state.ticket.items.map((line, idx) => {
      const item = getItemById(line.itemId);
      if (!item) return '';
      const calc = computeLine(line);
      const specs = [calc.portion?.label, calc.spice?.label];
      if (calc.sides.length) specs.push(`إضافات: ${calc.sides.map(s => s.label).join('، ')}`);
      if (line.note) specs.push(`ملاحظة: ${line.note}`);

      return `
        <div class="ticket-item-card">
          <div class="ticket-item-top">
            <strong>${item.name}</strong>
            <button type="button" class="btn-remove-item" data-remove-line="${idx}" aria-label="حذف الصنف">${SVG_TRASH}</button>
          </div>
          <p class="ticket-item-meta">${specs.filter(Boolean).join(' · ')}</p>
          <div class="ticket-item-foot">
            <div class="qty-control">
              <button type="button" data-line-dec="${idx}" aria-label="إنقاص الكمية">-</button>
              <span>${line.qty}</span>
              <button type="button" data-line-inc="${idx}" aria-label="زيادة الكمية">+</button>
            </div>
            <span class="ticket-item-price">${formatMoney(calc.unitYer * line.qty, calc.unitSar * line.qty, calc.unitUsd * line.qty)}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  function sendTicketWhatsApp() {
    if (state.ticket.items.length === 0) {
      showToast('أضف صنفاً واحداً على الأقل قبل إرسال التذكرة');
      return;
    }

    const totals = getTicketTotals();
    const ticketBranchId = document.getElementById('ticket-branch-select')?.value || state.branchId;
    const branchObj = BRANCHES[ticketBranchId] || getActiveBranch();
    const lines = [`*طلب جديد — ${CONFIG.restaurantName}*`];

    if (state.ticket.mode === 'table') {
      const tableChoice = document.getElementById('ticket-table-select')?.value || 'طاولة #4';
      lines.push(`الفرع: ${branchObj.title}`);
      lines.push(`الاستلام: داخل المطعم (${tableChoice})`);
    } else {
      const custName = document.getElementById('ticket-customer-name')?.value.trim() || 'ضيف دار الديوان';
      const addr = document.getElementById('ticket-delivery-address')?.value.trim() || 'توصيل / استلام سفري';
      lines.push(`الاستلام: توصيل / سفري`);
      lines.push(`الاسم: ${custName}`);
      lines.push(`العنوان / وقت الاستلام: ${addr}`);
    }

    lines.push('--- تفاصيل التذكرة ---');
    state.ticket.items.forEach((line, i) => {
      const item = getItemById(line.itemId);
      if (!item) return;
      const calc = computeLine(line);
      const sub = formatMoney(calc.unitYer * line.qty, calc.unitSar * line.qty, calc.unitUsd * line.qty);
      lines.push(`${i + 1}. ${item.name} × ${line.qty} = ${sub}`);
      lines.push(`   - الحصة: ${calc.portion?.label || 'فردي'} | التحضير: ${calc.spice?.label || 'معتدل'}`);
      if (calc.sides.length) lines.push(`   - الإضافات: ${calc.sides.map(s => s.label).join('، ')}`);
      if (line.note) lines.push(`   - ملاحظة الشيف: ${line.note}`);
    });

    lines.push('---------------------');
    lines.push(`*الإجمالي:* ${formatMoney(totals.yer, totals.sar, totals.usd)}`);
    if (state.currency !== 'YER') {
      lines.push(`المعادل بالريال اليمني: ${formatMoney(totals.yer, totals.sar, totals.usd, 'YER')}`);
    }

    const notes = document.getElementById('ticket-order-notes')?.value.trim();
    if (notes) lines.push(`ملاحظات عامة: ${notes}`);

    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
  }

  function openTicketDrawer() {
    syncTicketUI();
    document.getElementById('ticket-backdrop')?.classList.add('open');
    document.getElementById('ticket-drawer')?.classList.add('open');
  }

  function closeTicketDrawer() {
    document.getElementById('ticket-backdrop')?.classList.remove('open');
    document.getElementById('ticket-drawer')?.classList.remove('open');
  }

  function openMobileNav() {
    document.getElementById('mobile-nav-backdrop')?.classList.add('open');
    document.getElementById('mobile-nav-drawer')?.classList.add('open');
  }

  function closeMobileNav() {
    document.getElementById('mobile-nav-backdrop')?.classList.remove('open');
    document.getElementById('mobile-nav-drawer')?.classList.remove('open');
  }

  function bindEvents() {
    // Currency Switcher
    document.getElementById('currency-switcher')?.addEventListener('click', e => {
      const btn = e.target.closest('.curr-btn');
      if (!btn) return;
      document.querySelectorAll('.curr-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.currency = btn.dataset.curr;
      renderMenu();
      renderCustomModalOptions();
      syncTicketUI();
    });

    // Search, Categories, Dietary Filters
    document.getElementById('menu-search')?.addEventListener('input', e => {
      state.search = e.target.value;
      renderMenu();
    });

    document.getElementById('category-tabs')?.addEventListener('click', e => {
      const btn = e.target.closest('.cat-tab-btn');
      if (!btn) return;
      state.category = btn.dataset.cat;
      renderCategories();
      renderMenu();
    });

    document.getElementById('dietary-filters')?.addEventListener('click', e => {
      const btn = e.target.closest('.diet-btn');
      if (!btn) return;
      document.querySelectorAll('.diet-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.diet = btn.dataset.diet;
      renderMenu();
    });

    // Menu Card Actions
    document.getElementById('bistro-menu-grid')?.addEventListener('click', e => {
      const customBtn = e.target.closest('[data-open-custom]');
      if (customBtn) {
        openCustomModal(customBtn.dataset.openCustom);
        return;
      }
      const quickBtn = e.target.closest('[data-quick-add]');
      if (quickBtn) {
        const item = getItemById(quickBtn.dataset.quickAdd);
        if (!item) return;
        addItemToTicket({
          itemId: item.id,
          portionId: item.portions[0].id,
          spiceId: item.isDrink ? item.spices[1].id : 'medium',
          sideIds: [],
          qty: 1,
          note: '',
        });
        showToast(`تمت إضافة "${item.name}" إلى تذكرة الطلب`);
      }
    });

    // Customization Modal Controls
    document.getElementById('custom-portion-options')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-pick-portion]');
      if (!btn) return;
      state.modal.portionId = btn.dataset.pickPortion;
      renderCustomModalOptions();
    });

    document.getElementById('custom-spice-options')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-pick-spice]');
      if (!btn) return;
      state.modal.spiceId = btn.dataset.pickSpice;
      renderCustomModalOptions();
    });

    document.getElementById('custom-sides-options')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-toggle-side]');
      if (!btn) return;
      const sid = btn.dataset.toggleSide;
      if (state.modal.sideIds.includes(sid)) {
        state.modal.sideIds = state.modal.sideIds.filter(id => id !== sid);
      } else {
        state.modal.sideIds.push(sid);
      }
      renderCustomModalOptions();
    });

    document.getElementById('custom-qty-dec')?.addEventListener('click', () => {
      state.modal.qty = Math.max(1, state.modal.qty - 1);
      renderCustomModalOptions();
    });

    document.getElementById('custom-qty-inc')?.addEventListener('click', () => {
      state.modal.qty = Math.min(20, state.modal.qty + 1);
      renderCustomModalOptions();
    });

    document.getElementById('btn-add-custom')?.addEventListener('click', () => {
      if (!state.modal.itemId) return;
      const item = getItemById(state.modal.itemId);
      state.modal.note = document.getElementById('custom-chef-note')?.value || '';
      addItemToTicket(state.modal);
      closeCustomModal();
      if (item) showToast(`تمت إضافة "${item.name}" بالتخصيص المختار`);
    });

    document.getElementById('btn-close-custom')?.addEventListener('click', closeCustomModal);
    document.getElementById('custom-backdrop')?.addEventListener('click', closeCustomModal);

    // Multi-Branch & Majlis Reservation Controls
    document.getElementById('branch-tabs')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-branch-id]');
      if (!btn) return;
      selectBranch(btn.dataset.branchId);
    });

    document.getElementById('res-zone-grid')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-zone-id]');
      if (!btn) return;
      state.reservation.zoneId = btn.dataset.zoneId;
      renderReservationControls();
      syncReservationSummary();
    });

    document.getElementById('res-space-select')?.addEventListener('change', e => {
      state.reservation.space = e.target.value;
      syncReservationSummary();
    });

    document.getElementById('res-guest-dec')?.addEventListener('click', () => {
      state.reservation.guests = Math.max(1, state.reservation.guests - 1);
      renderReservationControls();
      syncReservationSummary();
    });

    document.getElementById('res-guest-inc')?.addEventListener('click', () => {
      state.reservation.guests = Math.min(24, state.reservation.guests + 1);
      renderReservationControls();
      syncReservationSummary();
    });

    document.getElementById('res-date')?.addEventListener('change', e => {
      state.reservation.date = e.target.value || getTomorrowIsoDate();
      syncReservationSummary();
    });

    document.getElementById('res-hospitality-select')?.addEventListener('change', e => {
      state.reservation.hospitality = e.target.value;
      syncReservationSummary();
    });

    document.getElementById('res-time-slots')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-slot-id]');
      if (!btn) return;
      state.reservation.slotId = btn.dataset.slotId;
      renderReservationControls();
      syncReservationSummary();
    });

    document.getElementById('btn-confirm-reservation-wa')?.addEventListener('click', sendReservationWhatsApp);

    document.getElementById('seating-table-body')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-pick-branch-table]');
      if (!btn) return;
      selectBranch(btn.dataset.pickBranchTable);
      document.getElementById('majlis-reservation')?.scrollIntoView({ behavior: 'smooth' });
    });

    // Order Ticket Drawer
    document.getElementById('btn-open-ticket')?.addEventListener('click', openTicketDrawer);
    document.getElementById('btn-floating-open-ticket')?.addEventListener('click', openTicketDrawer);
    document.getElementById('btn-close-ticket')?.addEventListener('click', closeTicketDrawer);
    document.getElementById('ticket-backdrop')?.addEventListener('click', closeTicketDrawer);

    document.querySelectorAll('.ticket-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.ticket-mode-btn').forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        state.ticket.mode = btn.dataset.ticketMode;

        const isTable = state.ticket.mode === 'table';
        document.getElementById('ticket-table-fields')?.classList.toggle('hidden', !isTable);
        document.getElementById('ticket-delivery-fields')?.classList.toggle('hidden', isTable);
      });
    });

    document.getElementById('ticket-branch-select')?.addEventListener('change', syncTicketUI);

    document.getElementById('ticket-items-list')?.addEventListener('click', e => {
      const incBtn = e.target.closest('[data-line-inc]');
      if (incBtn) {
        const idx = Number(incBtn.dataset.lineInc);
        if (state.ticket.items[idx]) state.ticket.items[idx].qty += 1;
        renderMenu();
        syncTicketUI();
        return;
      }
      const decBtn = e.target.closest('[data-line-dec]');
      if (decBtn) {
        const idx = Number(decBtn.dataset.lineDec);
        if (state.ticket.items[idx]) {
          state.ticket.items[idx].qty -= 1;
          if (state.ticket.items[idx].qty <= 0) state.ticket.items.splice(idx, 1);
        }
        renderMenu();
        syncTicketUI();
        return;
      }
      const rmBtn = e.target.closest('[data-remove-line]');
      if (rmBtn) {
        const idx = Number(rmBtn.dataset.removeLine);
        state.ticket.items.splice(idx, 1);
        renderMenu();
        syncTicketUI();
      }
    });

    document.getElementById('btn-send-ticket-wa')?.addEventListener('click', sendTicketWhatsApp);

    // Mobile Nav
    document.getElementById('btn-mobile-nav')?.addEventListener('click', openMobileNav);
    document.getElementById('btn-close-mobile-nav')?.addEventListener('click', closeMobileNav);
    document.getElementById('mobile-nav-backdrop')?.addEventListener('click', closeMobileNav);
    document.querySelectorAll('.mobile-nav-links a').forEach(link => {
      link.addEventListener('click', closeMobileNav);
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeCustomModal();
        closeTicketDrawer();
        closeMobileNav();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const resDateEl = document.getElementById('res-date');
    if (resDateEl) resDateEl.value = state.reservation.date;

    syncBranchHeaders();
    renderCategories();
    renderMenu();
    renderBranchTabs();
    renderReservationControls();
    syncReservationSummary();
    renderSeatingDirectoryTable();
    syncTicketUI();
    bindEvents();
  });
})();
