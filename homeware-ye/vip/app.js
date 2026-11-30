/* =========================================================
   app.js — معرض الصقر للأدوات المنزلية (دار التوريد — شعوب)
   ========================================================= */
'use strict';

(function initAlSaqrWholesale() {
  const RATES = { USD: 1, SAR: 3.75 };
  const INDICATIVE_USD = {
    'ye-01': { carton: 148, dozen: 430 },
    'ye-02': { carton: 165, dozen: 340 },
    'ye-03': { carton: 128, dozen: 128 },
    'ye-04': { carton: 132, dozen: 260 },
    'ye-05': { carton: 140, dozen: 140 },
    'ye-06': { carton: 118, dozen: 345 },
    'ye-07': { carton: 136, dozen: 96 },
    'ye-08': { carton: 84,  dozen: 52 },
    'ye-09': { carton: 74,  dozen: 74 },
    'ye-10': { carton: 185, dozen: 220 },
    'ye-11': { carton: 112, dozen: 112 },
    'ye-12': { carton: 68,  dozen: 68 },
  };

  const ASSORTMENTS = [
    {
      id: 'assort-mini',
      badge: 'تشكيلة محل متكامل',
      title: 'باقة دعم محلات التجزئة والمطابخ',
      desc: 'تركز على قدور الجرانيت والترامس والحافظات الأعلى مبيعاً طوال الأسبوع.',
      usd: 1450,
      items: { 'ye-01': 2, 'ye-04': 3, 'ye-06': 2, 'ye-08': 3, 'ye-12': 3 },
      featured: false,
    },
    {
      id: 'assort-mid',
      badge: 'الأكثر طلباً للتجار',
      title: 'تشكيلة معرض أواني متوسط الحجم',
      desc: 'تغطي جميع الأقسام الستة بتوازن دقيق بين أطقم الضيافة، السفرة، والكهربائيات.',
      usd: 3680,
      items: { 'ye-01': 5, 'ye-02': 3, 'ye-04': 5, 'ye-05': 4, 'ye-06': 4, 'ye-10': 3, 'ye-11': 4 },
      featured: true,
    },
    {
      id: 'assort-dist',
      badge: 'توزيع مركزي بالمحافظات',
      title: 'باقة الافتتاح الكامل للمعارض الكبرى',
      desc: 'كميات تأسيس كاملة مع أولوية التغليف والترحيل للمحافظات بخصم الكمية.',
      usd: 7400,
      items: { 'ye-01': 10, 'ye-02': 6, 'ye-03': 6, 'ye-04': 8, 'ye-05': 8, 'ye-06': 8, 'ye-08': 10, 'ye-10': 6, 'ye-11': 8 },
      featured: false,
    },
  ];

  const CORRIDORS = [
    { city: 'صنعاء والأمانة', timing: 'توصيل خلال 2–4 ساعات', note: 'استلام مباشر من المعرض بشعوب أو توصيل فوري لمحلك.' },
    { city: 'عدن ولحج وأبين', timing: 'ترحيل يومي (8–12 ساعة)', note: 'تغليف كرتوني مدعّم وإشعار بوليصة مكتب النقل.' },
    { city: 'تعز وإب والضالع', timing: 'ترحيل يومي منتظم', note: 'سيارات شحن مغلقة لحماية البورسلين والزجاج من الكسر.' },
    { city: 'الحديدة وتهامة', timing: 'وصول صباح اليوم التالي', note: 'خط يومي ثابت للتجار مع تسليم الفاتورة المصورة.' },
    { city: 'حضرموت والمكلا وشبوة', timing: 'شحن خلال 24–36 ساعة', note: 'تنسيق مع مكاتب النقل الثقيل للمسافات الطويلة.' },
    { city: 'ذمار والبيضاء ومأرب', timing: 'ترحيل يومي سريع', note: 'تجهيز فوري فور تأكيد الطلبية عبر الواتساب.' },
  ];

  const state = {
    currency: 'USD',
    unitMode: 'carton',
    cat: 'all',
    search: '',
    cart: {}, // id -> qty
  };

  const els = {
    assortmentsGrid: document.getElementById('assortmentsGrid'),
    categoryTabs: document.getElementById('categoryTabs'),
    catalogGrid: document.getElementById('catalogGrid'),
    catalogSearch: document.getElementById('catalogSearch'),
    corridorsGrid: document.getElementById('corridorsGrid'),
    faqList: document.getElementById('faqList'),
    dlCity: document.getElementById('dlCity'),
    drawerCitySelect: document.getElementById('drawerCitySelect'),
    drawerItemsList: document.getElementById('drawerItemsList'),
    drawerCountSummary: document.getElementById('drawerCountSummary'),
    drawerTotalSummary: document.getElementById('drawerTotalSummary'),
    headerManifestCount: document.getElementById('headerManifestCount'),
    barItemCount: document.getElementById('barItemCount'),
    manifestDrawer: document.getElementById('manifestDrawer'),
    drawerBackdrop: document.getElementById('drawerBackdrop'),
    openManifestBtn: document.getElementById('openManifestBtn'),
    viewSheetBtn: document.getElementById('viewSheetBtn'),
    closeDrawerBtn: document.getElementById('closeDrawerBtn'),
    sendWaBtn: document.getElementById('sendWaBtn'),
    clearManifestBtn: document.getElementById('clearManifestBtn'),
    dealerForm: document.getElementById('dealerForm'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileNav: document.getElementById('mobileNav'),
  };

  function fmt(usdVal) {
    if (state.currency === 'SAR') {
      return `${Math.round(usdVal * RATES.SAR).toLocaleString('en-US')} ر.س`;
    }
    return `$${Math.round(usdVal).toLocaleString('en-US')}`;
  }

  function unitPrice(id) {
    const entry = INDICATIVE_USD[id] || { carton: 120, dozen: 120 };
    return state.unitMode === 'dozen' ? entry.dozen : entry.carton;
  }

  function renderAssortments() {
    if (!els.assortmentsGrid) return;
    els.assortmentsGrid.innerHTML = ASSORTMENTS.map((a) => `
      <article class="assort-card${a.featured ? ' featured' : ''}">
        <div>
          <span class="assort-tag">${a.badge}</span>
          <h3>${a.title}</h3>
          <p>${a.desc}</p>
        </div>
        <div>
          <div class="assort-price">${fmt(a.usd)}</div>
          <button type="button" class="btn ${a.featured ? 'btn-terracotta' : 'btn-indigo-outline'} btn-block" data-assort="${a.id}">
            إدراج التشكيلة في كشف الكميات
          </button>
        </div>
      </article>
    `).join('');
  }

  function renderCategories() {
    if (!els.categoryTabs) return;
    els.categoryTabs.innerHTML = YE_DATA.categories.map((c) => `
      <button type="button" class="cat-pill${state.cat === c.id ? ' active' : ''}" data-cat="${c.id}">${c.name}</button>
    `).join('');
  }

  function renderCatalog() {
    if (!els.catalogGrid) return;
    const q = state.search.trim().toLowerCase();
    const list = YE_DATA.products.filter((p) => {
      const matchCat = state.cat === 'all' || p.category === state.cat;
      const matchQ = !q || `${p.title} ${p.origin} ${p.desc} ${p.categoryName}`.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    const unitText = state.unitMode === 'dozen' ? 'درزن' : 'كرتون';
    els.catalogGrid.innerHTML = list.map((p) => {
      const qty = state.cart[p.id] || 0;
      return `
        <article class="sku-card">
          <div class="sku-img">
            <img src="../${p.img}" alt="${p.title}" loading="lazy" />
            ${p.tag ? `<span class="sku-tag">${p.tag}</span>` : ''}
          </div>
          <div class="sku-body">
            <span class="sku-cat">${p.categoryName}</span>
            <h3>${p.title}</h3>
            <p class="sku-pack">${p.packing}</p>
            <div class="sku-price-row">
              <span>سعر الـ ${unitText} (استرشادي)</span>
              <strong>${fmt(unitPrice(p.id))}</strong>
            </div>
            <div class="sku-actions">
              <div class="qty-step">
                <button type="button" data-step="-1" data-id="${p.id}" aria-label="إنقاص">−</button>
                <span>${qty}</span>
                <button type="button" data-step="1" data-id="${p.id}" aria-label="زيادة">+</button>
              </div>
              <button type="button" class="btn btn-indigo-sm" style="flex:1;" data-add="${p.id}">
                ${qty > 0 ? 'مُضاف للكشف' : `أضف ${unitText}`}
              </button>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  function renderCorridors() {
    if (els.corridorsGrid) {
      els.corridorsGrid.innerHTML = CORRIDORS.map((c) => `
        <article class="corridor-card">
          <h3>${c.city}</h3>
          <strong>${c.timing}</strong>
          <p>${c.note}</p>
        </article>`).join('');
    }
    const cityOpts = CORRIDORS.map((c) => `<option value="${c.city}">${c.city}</option>`).join('');
    if (els.dlCity) els.dlCity.innerHTML = cityOpts;
    if (els.drawerCitySelect) els.drawerCitySelect.innerHTML = cityOpts;
  }

  function renderFaqs() {
    if (!els.faqList || !YE_DATA.faqs) return;
    els.faqList.innerHTML = YE_DATA.faqs.map((f) => `
      <div class="faq-item">
        <strong>${f.q}</strong>
        <p>${f.a}</p>
      </div>`).join('');
  }

  function syncManifest() {
    const entries = Object.entries(state.cart).filter(([, q]) => q > 0);
    let totalUsd = 0;
    let totalUnits = 0;
    const unitLabel = state.unitMode === 'dozen' ? 'درزن' : 'كرتون';

    if (els.drawerItemsList) {
      if (entries.length === 0) {
        els.drawerItemsList.innerHTML = '<p style="font-size:.86rem;color:#586472;text-align:center;padding:1.5rem 0;">لم تُضف أصنافاً بعد — اختر أصنافاً أو باقة تأسيس من الكتالوج.</p>';
      } else {
        els.drawerItemsList.innerHTML = entries.map(([id, q]) => {
          const p = YE_DATA.products.find((x) => x.id === id);
          if (!p) return '';
          const sub = unitPrice(id) * q;
          totalUsd += sub;
          totalUnits += q;
          return `
            <div class="drawer-item">
              <div>
                <strong>${p.title}</strong>
                <small>${q} ${unitLabel} · ${fmt(sub)}</small>
              </div>
              <div class="qty-step">
                <button type="button" data-dstep="-1" data-id="${id}">−</button>
                <span>${q}</span>
                <button type="button" data-dstep="1" data-id="${id}">+</button>
              </div>
            </div>`;
        }).join('');
      }
    } else {
      entries.forEach(([id, q]) => {
        totalUsd += unitPrice(id) * q;
        totalUnits += q;
      });
    }

    if (els.headerManifestCount) els.headerManifestCount.textContent = String(totalUnits);
    if (els.barItemCount) els.barItemCount.textContent = String(entries.length);
    if (els.drawerCountSummary) els.drawerCountSummary.textContent = `${entries.length} أصناف (${totalUnits} ${unitLabel})`;
    if (els.drawerTotalSummary) els.drawerTotalSummary.textContent = fmt(totalUsd);
  }

  function openDrawer() {
    if (!els.manifestDrawer || !els.drawerBackdrop) return;
    els.drawerBackdrop.hidden = false;
    els.manifestDrawer.classList.add('open');
    els.manifestDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeDrawer() {
    if (!els.manifestDrawer || !els.drawerBackdrop) return;
    els.drawerBackdrop.hidden = true;
    els.manifestDrawer.classList.remove('open');
    els.manifestDrawer.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.curr-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.curr-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.currency = btn.dataset.currency || 'USD';
      renderAssortments();
      renderCatalog();
      syncManifest();
    });
  });

  document.querySelectorAll('.unit-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.unit-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.unitMode = btn.dataset.unit || 'carton';
      renderCatalog();
      syncManifest();
    });
  });

  els.categoryTabs?.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-pill');
    if (!btn) return;
    state.cat = btn.dataset.cat || 'all';
    renderCategories();
    renderCatalog();
  });

  els.catalogSearch?.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderCatalog();
  });

  els.assortmentsGrid?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-assort]');
    if (!btn) return;
    const found = ASSORTMENTS.find((a) => a.id === btn.dataset.assort);
    if (!found) return;
    state.cart = { ...found.items };
    state.unitMode = 'carton';
    document.querySelectorAll('.unit-btn').forEach((b) => b.classList.toggle('active', b.dataset.unit === 'carton'));
    renderCatalog();
    syncManifest();
    openDrawer();
  });

  els.catalogGrid?.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add]');
    const stepBtn = e.target.closest('[data-step]');
    if (addBtn) {
      const id = addBtn.dataset.add;
      state.cart[id] = (state.cart[id] || 0) + 1;
      renderCatalog();
      syncManifest();
    } else if (stepBtn) {
      const id = stepBtn.dataset.id;
      const delta = parseInt(stepBtn.dataset.step, 10);
      const next = Math.max(0, (state.cart[id] || 0) + delta);
      if (next === 0) delete state.cart[id]; else state.cart[id] = next;
      renderCatalog();
      syncManifest();
    }
  });

  els.drawerItemsList?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dstep]');
    if (!btn) return;
    const id = btn.dataset.id;
    const delta = parseInt(btn.dataset.dstep, 10);
    const next = Math.max(0, (state.cart[id] || 0) + delta);
    if (next === 0) delete state.cart[id]; else state.cart[id] = next;
    renderCatalog();
    syncManifest();
  });

  els.openManifestBtn?.addEventListener('click', openDrawer);
  els.viewSheetBtn?.addEventListener('click', openDrawer);
  els.closeDrawerBtn?.addEventListener('click', closeDrawer);
  els.drawerBackdrop?.addEventListener('click', closeDrawer);

  els.clearManifestBtn?.addEventListener('click', () => {
    state.cart = {};
    renderCatalog();
    syncManifest();
  });

  els.sendWaBtn?.addEventListener('click', () => {
    const entries = Object.entries(state.cart).filter(([, q]) => q > 0);
    const city = els.drawerCitySelect?.value || 'صنعاء';
    const unitLabel = state.unitMode === 'dozen' ? 'درزن' : 'كرتون';
    if (entries.length === 0) {
      window.open(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent('السلام عليكم، أرجو إرسال كشف أسعار الجملة اليومي لمعرض الصقر.')}`, '_blank', 'noopener');
      return;
    }
    let totalUsd = 0;
    const lines = entries.map(([id, q]) => {
      const p = YE_DATA.products.find((x) => x.id === id);
      const sub = unitPrice(id) * q;
      totalUsd += sub;
      return `• ${p ? p.title : id}: ${q} ${unitLabel} (${fmt(sub)})`;
    });
    const text = `كشف طلبية جملة — ${STORE_CONFIG.storeName}\nخط الترحيل: ${city}\n\n${lines.join('\n')}\n\nالقيمة الاسترشادية: ${fmt(totalUsd)}\nأرجو تثبيت السعر النهائي وتأكيد التوفر.`;
    window.open(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });

  els.dealerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('dlName')?.value.trim() || '';
    const city = els.dlCity?.value || '';
    const phone = document.getElementById('dlPhone')?.value.trim() || '';
    const scope = document.getElementById('dlScope')?.value || '';
    const text = `طلب اعتماد/تسعيرة — ${STORE_CONFIG.storeName}\n• التاجر/المعرض: ${name}\n• المدينة: ${city}\n• الجوال: ${phone}\n• نوع الطلب: ${scope}`;
    window.open(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });

  els.mobileMenuBtn?.addEventListener('click', () => {
    if (!els.mobileNav) return;
    const expanded = els.mobileNav.hidden;
    els.mobileNav.hidden = !expanded;
    els.mobileMenuBtn.setAttribute('aria-expanded', String(expanded));
  });

  renderAssortments();
  renderCategories();
  renderCatalog();
  renderCorridors();
  renderFaqs();
  syncManifest();
})();
