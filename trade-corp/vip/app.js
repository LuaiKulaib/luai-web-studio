/* =========================================================
   app.js — مجموعة السعيد للتجارة والتبريد (البوابة المؤسسية التنفيذية)
   Synced with Heritage Corporate Silk UI & Reconciled 3,038 / 302 Ledger
   ========================================================= */
'use strict';

(function () {
  const ICONS = {
    truck: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
    cold: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/></svg>',
    depot: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z"/><path d="M6 18h12"/><path d="M6 14h12"/></svg>',
    supermarket: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l1-5h16l1 5"/><path d="M4 9v11a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9"/><path d="M9 21V13h6v8"/></svg>',
    shop: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v10h16V10"/><path d="M2 10l2-6h16l2 6"/><path d="M9 20v-6h6v6"/></svg>',
    warehouseTruck: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="14" height="10" rx="1.5"/><path d="M16 11h4l2 3v3h-6"/><circle cx="6.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/></svg>',
    retailer: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    handshakeCheck: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg>',
    handshake: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    plus: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    x: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  };

  const HUB_DOSSIERS = [
    {
      city: 'صنعاء',
      code: 'HUB-SAN-01',
      title: 'مركز القيادة الرئيسية والتوزيع الإقليمي',
      capacity: '6,200 طن متري',
      area: '9,200 م²',
      fleet: '82 شاحنة مبرّدة',
      outlets: '9 فئة (أ) · 78 فئة (ب) · 148 جملة · 710 تجزئة',
      agents: '92 وكيل رئيسي وفرعي',
      dispatch: 'توزيع يومي — 4 إلى 6 ساعات داخل الأمانة',
      zone: 'المنطقة الصناعية — شارع تعز، صنعاء',
      phone: '01-442810',
    },
    {
      city: 'عدن',
      code: 'HUB-ADE-02',
      title: 'بوابة الاستيراد البحرية الجنوبية والتخليص',
      capacity: '4,800 طن متري',
      area: '7,400 م²',
      fleet: '64 شاحنة مبرّدة',
      outlets: '6 فئة (أ) · 54 فئة (ب) · 104 جملة · 520 تجزئة',
      agents: '68 وكيل رئيسي وفرعي',
      dispatch: 'تفريغ ميناء مباشر — تغطية يومية لمحافظات الجنوب',
      zone: 'المنطقة الحرة — المنصورة، عدن',
      phone: '02-345920',
    },
    {
      city: 'تعز',
      code: 'HUB-TAZ-04',
      title: 'مركز التوزيع التجاري للقطاع الأوسط',
      capacity: '2,300 طن متري',
      area: '3,400 م²',
      fleet: '34 شاحنة مبرّدة',
      outlets: '4 فئة (أ) · 32 فئة (ب) · 52 جملة · 340 تجزئة',
      agents: '40 وكيل رئيسي وفرعي',
      dispatch: 'جداول يومية لمدينة تعز والحوبان والمديريات',
      zone: 'الحوبان — الطريق التجاري، تعز',
      phone: '04-261530',
    },
    {
      city: 'الحديدة',
      code: 'HUB-HOD-03',
      title: 'محطة الميناء الغربي ومنصة الترحيل للمرتفعات',
      capacity: '4,150 طن متري',
      area: '6,100 م²',
      fleet: '52 شاحنة مبرّدة',
      outlets: '3 فئة (أ) · 28 فئة (ب) · 66 جملة · 360 تجزئة',
      agents: '48 وكيل رئيسي وفرعي',
      dispatch: 'رحلات مبرّدة متواصلة للساحل الغربي والمرتفعات',
      zone: 'طريق الميناء التجاري، الحديدة',
      phone: '03-218740',
    },
    {
      city: 'المكلا',
      code: 'HUB-MKX-05',
      title: 'الفرع الشرقي — حضرموت الساحل والوادي',
      capacity: '1,900 طن متري',
      area: '2,800 م²',
      fleet: '22 شاحنة مبرّدة',
      outlets: '2 فئة (أ) · 22 فئة (ب) · 36 جملة · 230 تجزئة',
      agents: '30 وكيل رئيسي وفرعي',
      dispatch: 'خط إمداد شرقي منتظم للمكلا وسيئون والشحر',
      zone: 'منطقة خلف التجارية، المكلا',
      phone: '05-308410',
    },
    {
      city: 'إب',
      code: 'HUB-IBB-06',
      title: 'مركز التوزيع للمنطقة الوسطى والمرتفعات',
      capacity: '1,300 طن متري',
      area: '2,100 م²',
      fleet: '16 شاحنة مبرّدة',
      outlets: '2 فئة (أ) · 16 فئة (ب) · 26 جملة · 190 تجزئة',
      agents: '24 وكيل رئيسي وفرعي',
      dispatch: 'توزيع محلي يومي يغطي إب ويريم والمديريات',
      zone: 'الدائري الغربي — المنطقة التجارية، إب',
      phone: '04-409280',
    },
  ];

  const DIVISIONS = [
    {
      key: 'asala',
      zone: 'frozen',
      temp: '-18°C تجميد',
      name: 'الأصالة للدواجن',
      en: 'AL-ASALA POULTRY',
      cat: 'دواجن ولحوم مجمدة مستوردة',
      color: '#8B1A2B',
      origin: 'البرازيل وأوروبا · ذبح حلال معتمد',
      pack: 'دجاج كامل (900–1300 جم) · قطع ومفروم',
      clients: 'الأسواق المركزية · الفنادق · التموين الحكومي',
    },
    {
      key: 'meadow',
      zone: 'chilled',
      temp: '+2°C / +4°C تبريد',
      name: 'المراعي الخضراء',
      en: 'GREEN MEADOW DAIRY',
      cat: 'أجبان طبيعية وزبدة ومشتقات ألبان',
      color: '#1E3A8A',
      origin: 'نيوزيلندا وأوروبا · مراقبة رطوبة',
      pack: 'بلوك شيدر، موزاريلا، وزبدة بالوزن والكرتون',
      clients: 'سلاسل السوبرماركت · المخابز · قطاع الضيافة',
    },
    {
      key: 'palm',
      zone: 'ambient',
      temp: '+18°C تموين جاف',
      name: 'نخلة التموين',
      en: 'PALM OIL SUPPLY',
      cat: 'زيوت الطبخ النباتية والمقرمشات',
      color: '#B45309',
      origin: 'مكرر نقي 100% وفق المعايير القياسية',
      pack: 'عبوات 1.5 لتر إلى براميل 18 لتر للمطاعم',
      clients: 'تجار الجملة · المطاعم · التوزيع المباشر',
    },
    {
      key: 'sanabel',
      zone: 'ambient',
      temp: '+18°C تموين جاف',
      name: 'سنابل السعيد',
      en: 'SANABEL GRAINS',
      cat: 'الأرز، السكر، المعكرونة، الفول والمربى',
      color: '#0F766E',
      origin: 'مصانع تغليف معتمدة دولياً',
      pack: 'أكياس 5–25 كجم وكراتين معلبات استهلاكية',
      clients: 'منافذ الفئة (أ) و(ب) · تموين المؤسسات',
    },
    {
      key: 'qutouf',
      zone: 'frozen',
      temp: '-18°C تجميد IQF',
      name: 'قطوف المجمدة',
      en: 'QUTOUF FROZEN',
      cat: 'الخضروات والفواكه والبطاطس المجمدة',
      color: '#15803D',
      origin: 'تجميد فردي فوري للحفاظ على الطزاجة',
      pack: 'أكياس 400 جم إلى كراتين 10 كجم للمطاعم',
      clients: 'المطابخ الفندقية · السوبرماركت · الوكلاء',
    },
    {
      key: 'delta',
      zone: 'frozen',
      temp: '-18°C تجميد بحري',
      name: 'دلتا البحرية',
      en: 'DELTA SEAFOOD',
      cat: 'الأسماك والمأكولات البحرية المستوردة',
      color: '#1D4ED8',
      origin: 'صادرات بحرية فائقة النضارة ومبردة آلياً',
      pack: 'فيليه، روبيان، وأسماك كاملة مجمدة بالكرتون',
      clients: 'الفنادق الكبرى · مطاعم المأكولات · التجزئة',
    },
  ];

  const CHANNEL_META = {
    wholesale: {
      cta: 'تجهيز وإرسال طلب الجملة أو الوكالة',
      emailKey: 'agencies',
      options: ['اعتماد وكالة فرعية', 'طلب توريد تاجر جملة', 'اعتماد وكيل رئيسي في محافظة', 'كشف أسعار المقطورات والحاويات'],
    },
    supermarket: {
      cta: 'تقديم طلب تزويد السوبرماركت والتجزئة',
      emailKey: 'sales',
      options: ['فتح حساب توريد سوبرماركت (فئة أ / ب)', 'جدولة تعبئة ثلاجات العرض', 'توريد أصناف الألبان والمجمدات', 'توريد تاجر تجزئة منتظم'],
    },
    tenders: {
      cta: 'إرسال طلب مناقصة أو عقد توريد مؤسسي',
      emailKey: 'tenders',
      options: ['مناقصة توريد مؤسسة حكومية / مدنية', 'عقد تموين فنادق ومستشفيات', 'توريد مشاريع غذائية استراتيجية', 'طلب ملف المواصفات والشهادات الفنية'],
    },
  };

  const state = {
    activeCity: HUB_DOSSIERS[0].city,
    activeFilter: 'all',
    activeChannel: 'wholesale',
    attachedKeys: new Set(),
  };

  const el = (id) => document.getElementById(id);

  function renderInfra() {
    const grid = el('exec-infra-grid');
    if (!grid || typeof TRADE_DATA === 'undefined') return;
    const imgs = ['../assets/images/truck.jpg', '../assets/images/warehouse.jpg', '../assets/images/logistics.jpg'];
    grid.innerHTML = TRADE_DATA.infrastructure.map((item, idx) => `
      <article class="infra-pillar">
        <div class="infra-pillar-img">
          <img src="${imgs[idx] || '../assets/images/warehouse.jpg'}" alt="${item.title}" loading="lazy">
        </div>
        <div class="infra-pillar-body">
          <div class="infra-pillar-title">
            ${ICONS[item.icon] || ICONS.depot}
            <h3>${item.title}</h3>
          </div>
          <p>${item.desc}</p>
        </div>
      </article>
    `).join('');
  }

  function renderCityTabs() {
    const tabsWrap = el('exec-city-tabs');
    if (!tabsWrap) return;
    tabsWrap.innerHTML = HUB_DOSSIERS.map((hub) => {
      const isActive = hub.city === state.activeCity;
      return `
        <button type="button" class="hub-tab-btn${isActive ? ' is-active' : ''}" role="tab" aria-selected="${isActive}" data-city="${hub.city}">
          <span class="hub-tab-top">${hub.city}</span>
          <small>${hub.capacity}</small>
        </button>
      `;
    }).join('');
  }

  function renderCityPanel() {
    const panel = el('exec-city-panel');
    if (!panel) return;
    const hub = HUB_DOSSIERS.find((h) => h.city === state.activeCity) || HUB_DOSSIERS[0];
    panel.innerHTML = `
      <div class="hub-dossier-head">
        <div>
          <h3>فرع ومستودع ${hub.city} — ${hub.title}</h3>
          <p>${hub.zone}</p>
        </div>
        <span class="ledger-equation num-font">${hub.code}</span>
      </div>
      <div class="hub-metrics-grid">
        <div class="hub-stat-card">
          <span>قدرة التبريد والتخزين</span>
          <strong class="num-font">${hub.capacity}</strong>
          <small>مساحة ${hub.area}</small>
        </div>
        <div class="hub-stat-card">
          <span>الأسطول التشغيلي</span>
          <strong class="num-font">${hub.fleet}</strong>
          <small>تتبع حراري -18°C / +4°C</small>
        </div>
        <div class="hub-stat-card">
          <span>شبكة الوكلاء بالمحافظة</span>
          <strong>${hub.agents}</strong>
          <small>رئيسي وفرعي معتمد</small>
        </div>
        <div class="hub-stat-card">
          <span>نطاق المنافذ المخدومة</span>
          <strong>منافذ المباشر</strong>
          <small>${hub.outlets}</small>
        </div>
        <div class="hub-stat-card">
          <span>كفاءة الوصول والجدولة</span>
          <strong>تشغيل يومي</strong>
          <small>${hub.dispatch}</small>
        </div>
      </div>
      <div class="hub-dossier-foot">
        <span class="hub-office-inline">الهاتف الإقليمي لفرع ${hub.city}: <span class="num-font" dir="ltr">${hub.phone}</span></span>
        <button type="button" class="btn-heritage-sm" id="hub-select-city-btn">تحديد فرع ${hub.city} في طلب التوريد</button>
      </div>
    `;

    const selectBtn = el('hub-select-city-btn');
    if (selectBtn) {
      selectBtn.addEventListener('click', () => {
        const citySel = el('exec-city');
        if (citySel) citySel.value = hub.city;
        const target = el('accreditation');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  function renderNetworkLedger() {
    const directEl = el('exec-direct-grid');
    const indirectEl = el('exec-indirect-grid');
    if (typeof TRADE_DATA === 'undefined') return;

    if (directEl) {
      directEl.innerHTML = TRADE_DATA.directNetwork.map((m) => `
        <div class="ledger-metric-box">
          <div class="lm-icon">${ICONS[m.icon] || ICONS.shop}</div>
          <div class="lm-val num-font">${m.value}</div>
          <div class="lm-lbl">${m.label}</div>
        </div>
      `).join('');
    }
    if (indirectEl) {
      indirectEl.innerHTML = TRADE_DATA.indirectNetwork.map((m) => `
        <div class="ledger-metric-box">
          <div class="lm-icon">${ICONS[m.icon] || ICONS.handshake}</div>
          <div class="lm-val num-font">${m.value}</div>
          <div class="lm-lbl">${m.label}</div>
        </div>
      `).join('');
    }
  }

  function renderDivisions() {
    const grid = el('exec-divisions-grid');
    if (!grid) return;
    const list = state.activeFilter === 'all' ? DIVISIONS : DIVISIONS.filter((d) => d.zone === state.activeFilter);
    grid.innerHTML = list.map((d) => {
      const attached = state.attachedKeys.has(d.key);
      return `
        <article class="division-card${attached ? ' is-attached' : ''}" style="--div-color:${d.color};">
          <div>
            <div class="div-card-top">
              <span class="div-en-pill">${d.en}</span>
              <span class="div-temp-pill num-font">${d.temp}</span>
            </div>
            <h3>${d.name}</h3>
            <div class="div-cat">${d.cat}</div>
            <ul class="div-specs-list">
              <li><span>المصدر والجودة</span><strong>${d.origin}</strong></li>
              <li><span>وحدات التعبئة</span><strong>${d.pack}</strong></li>
              <li><span>القطاعات المخدومة</span><strong>${d.clients}</strong></li>
            </ul>
          </div>
          <button type="button" class="div-attach-btn" data-div-key="${d.key}" aria-pressed="${attached}">
            ${attached ? ICONS.check : ICONS.plus}
            <span>${attached ? 'مرفق في ملف التوريد' : 'إرفاق لطلب التوريد / الوكالة'}</span>
          </button>
        </article>
      `;
    }).join('');
  }

  function syncBriefAndCheckboxes() {
    const count = state.attachedKeys.size;
    const headerCount = el('exec-brief-count');
    const dockCount = el('exec-dock-count');
    const formCount = el('exec-form-brand-count');
    if (headerCount) headerCount.textContent = String(count);
    if (dockCount) dockCount.textContent = String(count);
    if (formCount) formCount.textContent = String(count);

    const clearBtn = el('exec-clear-brief-btn');
    if (clearBtn) clearBtn.hidden = count === 0;

    const chipsEl = el('exec-dock-chips');
    if (chipsEl) {
      if (count === 0) {
        chipsEl.innerHTML = '<span class="brief-empty">يمكنك اختيار أي علامة من الأعلى لإرفاقها تلقائياً في نموذج الوكالة أو التوريد أدناه.</span>';
      } else {
        chipsEl.innerHTML = [...state.attachedKeys].map((k) => {
          const item = DIVISIONS.find((d) => d.key === k);
          if (!item) return '';
          return `
            <span class="brief-chip">
              <span>${item.name}</span>
              <button type="button" data-remove-div="${item.key}" aria-label="إزالة ${item.name}">${ICONS.x}</button>
            </span>
          `;
        }).join('');
      }
    }

    const checksWrap = el('exec-form-brands');
    if (checksWrap) {
      checksWrap.querySelectorAll('input[type="checkbox"]').forEach((inp) => {
        inp.checked = state.attachedKeys.has(inp.value);
      });
    }
  }

  function renderFormChecksAndSelects() {
    const checksWrap = el('exec-form-brands');
    if (checksWrap) {
      checksWrap.innerHTML = DIVISIONS.map((d) => `
        <label class="fd-check-pill">
          <input type="checkbox" value="${d.key}" ${state.attachedKeys.has(d.key) ? 'checked' : ''}>
          <span>${d.name}</span>
        </label>
      `).join('');

      checksWrap.addEventListener('change', (e) => {
        const inp = e.target.closest('input[type="checkbox"]');
        if (!inp) return;
        if (inp.checked) state.attachedKeys.add(inp.value);
        else state.attachedKeys.delete(inp.value);
        renderDivisions();
        syncBriefAndCheckboxes();
      });
    }

    const citySel = el('exec-city');
    if (citySel) {
      citySel.innerHTML = HUB_DOSSIERS.map((h) => `<option value="${h.city}">${h.city} — ${h.zone}</option>`).join('') +
        '<option value="جميع المحافظات">جميع المحافظات (اتفاقية وطنية شاملة)</option>';
    }

    updateChannelSelects();
  }

  function updateChannelSelects() {
    const meta = CHANNEL_META[state.activeChannel] || CHANNEL_META.wholesale;
    const reqSel = el('exec-request-type');
    if (reqSel) {
      reqSel.innerHTML = meta.options.map((o) => `<option value="${o}">${o}</option>`).join('');
    }
    const submitLabel = el('exec-submit-label');
    if (submitLabel) submitLabel.textContent = meta.cta;
  }

  function renderOffices() {
    const wrap = el('exec-offices-grid');
    if (!wrap || typeof TRADE_CONFIG === 'undefined') return;
    wrap.innerHTML = TRADE_CONFIG.regionalOffices.map((o) => `
      <div class="exec-office-card">
        <strong>فرع ${o.city} — ${o.title}</strong>
        <p>${o.address}</p>
        <div class="exec-office-links">
          <a href="tel:+967${o.phone.replace(/\D/g, '')}" dir="ltr">${o.phone}</a>
          <a href="mailto:${o.email}" dir="ltr">${o.email}</a>
        </div>
      </div>
    `).join('');
  }

  function buildOrderSummary() {
    const org = (el('exec-org-name')?.value || '').trim();
    const contact = (el('exec-contact-name')?.value || '').trim();
    const phone = (el('exec-phone')?.value || '').trim();
    const email = (el('exec-email')?.value || '').trim();
    const city = el('exec-city')?.value || 'صنعاء';
    const reqType = el('exec-request-type')?.value || '';
    const cadence = el('exec-cadence')?.value || '';
    const storage = (el('exec-storage')?.value || '').trim();
    const notes = (el('exec-notes')?.value || '').trim();
    const chosenDivs = [...state.attachedKeys].map((k) => DIVISIONS.find((d) => d.key === k)?.name).filter(Boolean);

    const lines = [
      'طلب توريد / اعتماد وكالة — مجموعة السعيد للتجارة والتبريد (منذ 1979)',
      `تصنيف الجهة: ${state.activeChannel === 'wholesale' ? 'تاجر جملة / وكيل' : state.activeChannel === 'supermarket' ? 'سوبرماركت وتجزئة' : 'لجنة مناقصات / ضيافة'}`,
      `اسم المنشأة: ${org || 'غير محدد'}`,
      contact ? `المسؤول / المفوض: ${contact}` : '',
      `الهاتف / الواتساب: ${phone || 'غير محدد'}`,
      email ? `البريد الإلكتروني: ${email}` : '',
      `المحافظة / الفرع المورّد: ${city}`,
      `طبيعة الطلب: ${reqType}`,
      `دورية التوريد: ${cadence}`,
      `الأقسام والعلامات المختارة: ${chosenDivs.length ? chosenDivs.join('، ') : 'كافة الأقسام حسب المناقصة'}`,
      storage ? `السجل والتبريد المتاح: ${storage}` : '',
      notes ? `تفاصيل الأصناف والملاحظات: ${notes}` : '',
    ].filter(Boolean);

    return lines.join('\n');
  }

  function bindEvents() {
    const tabsWrap = el('exec-city-tabs');
    if (tabsWrap) {
      tabsWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('.hub-tab-btn');
        if (!btn) return;
        state.activeCity = btn.dataset.city;
        renderCityTabs();
        renderCityPanel();
      });
    }

    const filtersWrap = el('exec-brand-filters');
    if (filtersWrap) {
      filtersWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('.div-filter');
        if (!btn) return;
        filtersWrap.querySelectorAll('.div-filter').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        state.activeFilter = btn.dataset.filter || 'all';
        renderDivisions();
      });
    }

    const divGrid = el('exec-divisions-grid');
    if (divGrid) {
      divGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('.div-attach-btn');
        if (!btn) return;
        const key = btn.dataset.divKey;
        if (!key) return;
        if (state.attachedKeys.has(key)) state.attachedKeys.delete(key);
        else state.attachedKeys.add(key);
        renderDivisions();
        syncBriefAndCheckboxes();
      });
    }

    const dockChips = el('exec-dock-chips');
    if (dockChips) {
      dockChips.addEventListener('click', (e) => {
        const rm = e.target.closest('[data-remove-div]');
        if (!rm) return;
        state.attachedKeys.delete(rm.dataset.removeDiv);
        renderDivisions();
        syncBriefAndCheckboxes();
      });
    }

    const clearBtn = el('exec-clear-brief-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.attachedKeys.clear();
        renderDivisions();
        syncBriefAndCheckboxes();
      });
    }

    const headerBriefBtn = el('exec-brief-btn');
    if (headerBriefBtn) {
      headerBriefBtn.addEventListener('click', () => {
        const target = state.attachedKeys.size > 0 ? el('accreditation') : el('divisions');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    const chTabs = el('exec-channel-tabs');
    if (chTabs) {
      chTabs.addEventListener('click', (e) => {
        const tab = e.target.closest('.channel-tab');
        if (!tab) return;
        chTabs.querySelectorAll('.channel-tab').forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        state.activeChannel = tab.dataset.channel || 'wholesale';
        updateChannelSelects();
      });
    }

    const form = el('exec-inquiry-form');
    const feedback = el('exec-form-feedback');
    if (form && feedback) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const org = (el('exec-org-name')?.value || '').trim();
        const phone = (el('exec-phone')?.value || '').trim();
        if (!org || phone.replace(/\D/g, '').length < 7) {
          feedback.hidden = false;
          feedback.className = 'exec-form-feedback is-error';
          feedback.textContent = 'يرجى إدخال اسم المنشأة ورقم الهاتف الرسمي الصحيح (7 أرقام على الأقل) قبل إرسال الطلب.';
          return;
        }

        const summary = buildOrderSummary();
        const meta = CHANNEL_META[state.activeChannel] || CHANNEL_META.wholesale;
        const emailAddr = meta.emailKey === 'agencies'
          ? (TRADE_CONFIG.agenciesEmail || 'agencies@alsaeed-group.ye')
          : meta.emailKey === 'tenders'
            ? (TRADE_CONFIG.tendersEmail || 'tenders@alsaeed-group.ye')
            : (TRADE_CONFIG.email || 'sales@alsaeed-group.ye');

        const waNum = (typeof TRADE_CONFIG !== 'undefined' ? TRADE_CONFIG.whatsappNumber : '967782259937');
        const waUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(summary)}`;
        const mailUrl = `mailto:${emailAddr}?subject=${encodeURIComponent('طلب توريد / اعتماد وكالة — ' + org)}&body=${encodeURIComponent(summary)}`;

        feedback.hidden = false;
        feedback.className = 'exec-form-feedback is-success';
        feedback.innerHTML = `
          <div>تم تجهيز ملف طلب التوريد بنجاح باسم <strong>${org}</strong>. اختر قناة الإرسال المباشر للمكتب المختص:</div>
          <div class="feedback-links">
            <a href="${waUrl}" target="_blank" rel="noopener">إرسال فوري عبر واتساب المبيعات</a>
            <a href="${mailUrl}">إرسال عبر البريد المؤسسي (${emailAddr})</a>
          </div>
        `;
      });
    }

    const copyBtn = el('exec-copy-summary-btn');
    if (copyBtn && feedback) {
      copyBtn.addEventListener('click', () => {
        const summary = buildOrderSummary();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(summary).then(() => {
            feedback.hidden = false;
            feedback.className = 'exec-form-feedback is-success';
            feedback.textContent = 'تم نسخ ملخص طلب التوريد المؤسسي إلى الحافظة بنجاح.';
          }).catch(() => {});
        }
      });
    }

    const menuBtn = el('exec-menu-btn');
    const drawer = el('exec-mobile-drawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', () => {
        const open = drawer.hasAttribute('hidden');
        if (open) drawer.removeAttribute('hidden');
        else drawer.setAttribute('hidden', '');
        menuBtn.setAttribute('aria-expanded', String(open));
      });
      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          drawer.setAttribute('hidden', '');
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  function init() {
    renderInfra();
    renderCityTabs();
    renderCityPanel();
    renderNetworkLedger();
    renderDivisions();
    renderFormChecksAndSelects();
    renderOffices();
    syncBriefAndCheckboxes();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
