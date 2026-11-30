/* ============================================================
   دار الأواني للتجارة والجملة — Architectural Showroom & Assortment Composer
   ============================================================ */

(function () {
  'use strict';

  const CURRENCIES = {
    SAR: { code: 'SAR', symbol: 'ر.س', rate: 1, decimals: 0 },
    AED: { code: 'AED', symbol: 'د.إ', rate: 0.98, decimals: 0 },
    USD: { code: 'USD', symbol: '$', rate: 0.2667, decimals: 2 }
  };

  const products = (DATA.products || []).map((p) => {
    const imgPath = p.img.startsWith('../') ? p.img : '../' + p.img.replace(/^\/+/, '');
    const numericWeight = parseFloat(String(p.weightKg).replace(/[^\d.]/g, '')) || 18;
    const marginPct = Math.round(((p.suggestedRetail - p.unitWholesale) / p.unitWholesale) * 100);
    return { ...p, img: imgPath, numericWeight, marginPct };
  });

  // 3 Turnkey Showroom Opening Assortments (No tier labels or random codes)
  const OPENING_ASSORTMENTS = [
    {
      id: 'corner-display',
      kind: 'Corner Display',
      title: 'ركن عرض تخصصي',
      subtitle: 'تشكيلة افتتاح مدمجة تغطي الأصناف الستة الأكثر طلباً وسرعة في الدوران.',
      allocation: {
        'sku-01': 2, 'sku-02': 2, 'sku-03': 2,
        'sku-04': 3, 'sku-05': 2, 'sku-06': 3,
        'sku-08': 2
      }
    },
    {
      id: 'showroom-floor',
      kind: 'Showroom Floor',
      title: 'طابق معرض متكامل',
      subtitle: 'تجهيز شامل لصالة عرض متخصصة بعمق مخزون متوازن في الجرانيت والضيافة والبورسلين.',
      allocation: {
        'sku-01': 6, 'sku-07': 4,
        'sku-02': 5, 'sku-08': 4,
        'sku-03': 4, 'sku-12': 4,
        'sku-04': 5, 'sku-10': 4,
        'sku-05': 4, 'sku-09': 4,
        'sku-06': 5, 'sku-11': 4
      }
    },
    {
      id: 'supermarket-aisle',
      kind: 'Supermarket Aisle',
      title: 'ممر هايبرماركت شامل',
      subtitle: 'توريد بالطبليات المأمونة لتغطية جناح أدوات منزلية متكامل بأعلى شريحة خصم.',
      allocation: {
        'sku-01': 14, 'sku-07': 10,
        'sku-02': 12, 'sku-08': 10,
        'sku-03': 10, 'sku-12': 10,
        'sku-04': 14, 'sku-10': 12,
        'sku-05': 10, 'sku-09': 10,
        'sku-06': 14, 'sku-11': 12
      }
    }
  ];

  const state = {
    currency: 'SAR',
    category: 'all',
    search: '',
    viewMode: 'grid', // 'grid' | 'table'
    activeAssortmentId: null,
    manifest: {} // { skuId: cartons }
  };

  const els = {
    headerCartCount: document.getElementById('headerCartCount'),
    openDrawerBtn: document.getElementById('openDrawerBtn'),
    closeDrawerBtn: document.getElementById('closeDrawerBtn'),
    drawerBackdrop: document.getElementById('drawerBackdrop'),
    quoteDrawer: document.getElementById('quoteDrawer'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileNav: document.getElementById('mobileNav'),
    activeAssortmentLabel: document.getElementById('activeAssortmentLabel'),
    assortmentsGrid: document.getElementById('assortmentsGrid'),
    tierActiveBadge: document.getElementById('tierActiveBadge'),
    tierProgressHint: document.getElementById('tierProgressHint'),
    stripCartonsCount: document.getElementById('stripCartonsCount'),
    stripWeightTotal: document.getElementById('stripWeightTotal'),
    stripNetPayable: document.getElementById('stripNetPayable'),
    openSummaryBtn: document.getElementById('openSummaryBtn'),
    tierProgressFill: document.getElementById('tierProgressFill'),
    lblMinOrder: document.getElementById('lblMinOrder'),
    lblTier6: document.getElementById('lblTier6'),
    lblTier12: document.getElementById('lblTier12'),
    lblTier18: document.getElementById('lblTier18'),
    composerCategoryTabs: document.getElementById('composerCategoryTabs'),
    composerSearchInput: document.getElementById('composerSearchInput'),
    composerCatalogContainer: document.getElementById('composerCatalogContainer'),
    standardsGrid: document.getElementById('standardsGrid'),
    processGrid: document.getElementById('processGrid'),
    faqGrid: document.getElementById('faqGrid'),
    drawerTierLabel: document.getElementById('drawerTierLabel'),
    drawerTierPct: document.getElementById('drawerTierPct'),
    drawerTierFill: document.getElementById('drawerTierFill'),
    drawerTierHint: document.getElementById('drawerTierHint'),
    drawerEmpty: document.getElementById('drawerEmpty'),
    drawerItemsList: document.getElementById('drawerItemsList'),
    buyerNameInput: document.getElementById('buyerNameInput'),
    buyerCityInput: document.getElementById('buyerCityInput'),
    drawerCounts: document.getElementById('drawerCounts'),
    drawerWeight: document.getElementById('drawerWeight'),
    drawerSubtotal: document.getElementById('drawerSubtotal'),
    drawerDiscountPct: document.getElementById('drawerDiscountPct'),
    drawerDiscount: document.getElementById('drawerDiscount'),
    drawerNetTotal: document.getElementById('drawerNetTotal'),
    drawerProfit: document.getElementById('drawerProfit'),
    dispatchWhatsappBtn: document.getElementById('dispatchWhatsappBtn'),
    printSummaryBtn: document.getElementById('printSummaryBtn'),
    copySummaryBtn: document.getElementById('copySummaryBtn'),
    clearDrawerBtn: document.getElementById('clearDrawerBtn'),
    printDate: document.getElementById('printDate'),
    printCurrency: document.getElementById('printCurrency'),
    printBuyer: document.getElementById('printBuyer'),
    printCity: document.getElementById('printCity'),
    printTableBody: document.getElementById('printTableBody'),
    printTotals: document.getElementById('printTotals'),
    atelierToast: document.getElementById('atelierToast')
  };

  let toastTimer = null;

  function showToast(msg) {
    if (!els.atelierToast) return;
    els.atelierToast.textContent = msg;
    els.atelierToast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.atelierToast.hidden = true;
    }, 2800);
  }

  function formatMoney(amountSar) {
    const cur = CURRENCIES[state.currency];
    const val = amountSar * cur.rate;
    const formatted = val.toLocaleString('en-US', {
      minimumFractionDigits: cur.decimals,
      maximumFractionDigits: cur.decimals
    });
    return cur.code === 'USD' ? `$${formatted}` : `${formatted} ${cur.symbol}`;
  }

  function getCartonPriceSar(product, cartons) {
    if (cartons >= 20 && product.tier20Price) return product.tier20Price;
    if (cartons >= 5 && product.tier5Price) return product.tier5Price;
    return product.cartonPrice;
  }

  function getVolumeTier(subtotalSar) {
    const tiers = WHOLESALE_CONFIG.volumeTiers;
    for (let i = 0; i < tiers.length; i += 1) {
      if (subtotalSar >= tiers[i].min) return tiers[i];
    }
    return tiers[tiers.length - 1];
  }

  function computeTotals(allocationMap) {
    const items = Object.entries(allocationMap)
      .filter(([, cartons]) => cartons > 0)
      .map(([skuId, cartons]) => {
        const product = products.find((p) => p.id === skuId);
        if (!product) return null;
        const unitCartonPrice = getCartonPriceSar(product, cartons);
        const lineSubtotalSar = unitCartonPrice * cartons;
        const totalUnits = product.unitsPerCarton * cartons;
        const lineRetailSar = product.suggestedRetail * totalUnits;
        const lineWeightKg = product.numericWeight * cartons;
        return {
          product,
          cartons,
          totalUnits,
          unitCartonPrice,
          lineSubtotalSar,
          lineRetailSar,
          lineWeightKg
        };
      })
      .filter(Boolean);

    const totalCartons = items.reduce((s, it) => s + it.cartons, 0);
    const totalUnits = items.reduce((s, it) => s + it.totalUnits, 0);
    const totalWeightKg = items.reduce((s, it) => s + it.lineWeightKg, 0);
    const subtotalSar = items.reduce((s, it) => s + it.lineSubtotalSar, 0);
    const retailRevenueSar = items.reduce((s, it) => s + it.lineRetailSar, 0);
    const tier = getVolumeTier(subtotalSar);
    const discountSar = subtotalSar * tier.discount;
    const netPayableSar = subtotalSar - discountSar;
    const netProfitSar = Math.max(0, retailRevenueSar - netPayableSar);

    return {
      items,
      totalCartons,
      totalUnits,
      totalWeightKg,
      subtotalSar,
      retailRevenueSar,
      tier,
      discountSar,
      netPayableSar,
      netProfitSar
    };
  }

  function getTierHint(subtotalSar) {
    if (subtotalSar < 5000) {
      return `أضف ${formatMoney(5000 - subtotalSar)} لفتح خصم 6% + شحن مجاني.`;
    }
    if (subtotalSar < 10000) {
      return `خصم 6% مفعّل. متبقي ${formatMoney(10000 - subtotalSar)} لشريحة 12%.`;
    }
    if (subtotalSar < 25000) {
      return `شريحة المعارض (12%) مفعلة. متبقي ${formatMoney(25000 - subtotalSar)} لأعلى خصم 18%.`;
    }
    return 'تم تفعيل أعلى شريحة خصم للموزعين (18%) مع أولوية التجهيز الجاف المؤمن.';
  }

  function renderCurrencyMilestones() {
    if (els.lblMinOrder) els.lblMinOrder.textContent = formatMoney(WHOLESALE_CONFIG.minOrderAmount);
    if (els.lblTier6) els.lblTier6.textContent = formatMoney(5000);
    if (els.lblTier12) els.lblTier12.textContent = formatMoney(10000);
    if (els.lblTier18) els.lblTier18.textContent = formatMoney(25000);
  }

  function renderAssortments() {
    if (!els.assortmentsGrid) return;
    els.assortmentsGrid.innerHTML = OPENING_ASSORTMENTS.map((assort) => {
      const stats = computeTotals(assort.allocation);
      const isSelected = state.activeAssortmentId === assort.id;
      const pct = Math.round(stats.tier.discount * 100);
      return `
      <article class="assortment-card ${isSelected ? 'selected' : ''}">
        <div class="assort-top">
          <span class="assort-kind" dir="ltr">${assort.kind}</span>
          <span class="assort-tier">خصم ${pct}% مفعّل</span>
        </div>
        <h3>${assort.title}</h3>
        <p>${assort.subtitle}</p>
        <div class="assort-stats">
          <div>
            <span>الصافي بعد الخصم</span>
            <strong>${formatMoney(stats.netPayableSar)}</strong>
          </div>
          <div>
            <span>الربح المتوقع بالتجزئة</span>
            <strong>${formatMoney(stats.netProfitSar)}</strong>
          </div>
        </div>
        <div class="assort-meta">
          <span>${stats.totalCartons} كرتون</span>
          <span>${stats.totalUnits} قطعة</span>
          <span>${stats.totalWeightKg} كجم</span>
        </div>
        <button type="button" class="btn ${isSelected ? 'btn-amber' : 'btn-forest'} btn-block apply-assortment-btn" data-assort-id="${assort.id}">
          ${isSelected ? 'التشكيلة مطبقة حالياً' : 'اعتماد هذه التشكيلة'}
        </button>
      </article>`;
    }).join('');
  }

  function renderCategoryTabs() {
    if (!els.composerCategoryTabs) return;
    els.composerCategoryTabs.innerHTML = (DATA.categories || [])
      .map((cat) => {
        const count = cat.id === 'all' ? products.length : products.filter((p) => p.category === cat.id).length;
        const active = state.category === cat.id ? 'active' : '';
        const label = cat.id === 'all' ? `الكل (${count})` : `${cat.name} (${count})`;
        return `<button type="button" class="comp-cat-btn ${active}" data-cat="${cat.id}" role="tab" aria-selected="${state.category === cat.id}">${label}</button>`;
      })
      .join('');
  }

  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = state.category === 'all' || p.category === state.category;
      const searchOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.skuCode.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }

  function renderCatalog() {
    if (!els.composerCatalogContainer) return;
    const list = getFilteredProducts();

    if (list.length === 0) {
      els.composerCatalogContainer.innerHTML =
        '<div class="atelier-empty">لا توجد أصناف مطابقة للبحث الحالي.</div>';
      return;
    }

    if (state.viewMode === 'table') {
      els.composerCatalogContainer.innerHTML = `
      <div class="trade-table-wrap">
        <table class="trade-table">
          <thead>
            <tr>
              <th>الصنف والرمز</th>
              <th>التعبئة</th>
              <th>سعر الكرتون</th>
              <th>البيع المقترح</th>
              <th>الهامش</th>
              <th>الكراتين</th>
              <th>الإجمالي</th>
            </tr>
          </thead>
          <tbody>
            ${list
              .map((p) => {
                const qty = state.manifest[p.id] || 0;
                const price = getCartonPriceSar(p, qty || 1);
                const lineTotal = qty * price;
                return `
              <tr>
                <td data-label="الصنف">
                  <div class="table-sku-cell">
                    <img src="${p.img}" alt="${p.title}" loading="lazy" />
                    <div>
                      <strong>${p.title}</strong>
                      <small dir="ltr">${p.skuCode} &bull; ${p.weightKg}</small>
                    </div>
                  </div>
                </td>
                <td data-label="التعبئة">${p.unitsPerCarton} ${p.unitLabel}</td>
                <td data-label="سعر الكرتون" dir="ltr">${formatMoney(price)}</td>
                <td data-label="البيع المقترح" dir="ltr">${formatMoney(p.suggestedRetail)}</td>
                <td data-label="الهامش">+${p.marginPct}%</td>
                <td data-label="الكراتين">
                  <input type="number" min="0" max="500" class="table-qty-input" data-table-qty-id="${p.id}" value="${qty}" aria-label="كمية ${p.skuCode}" />
                </td>
                <td data-label="الإجمالي" dir="ltr"><strong>${formatMoney(lineTotal)}</strong></td>
              </tr>`;
              })
              .join('')}
          </tbody>
        </table>
      </div>`;
      return;
    }

    els.composerCatalogContainer.innerHTML = `
    <div class="sku-grid">
      ${list
        .map((p) => {
          const qty = state.manifest[p.id] || 0;
          const price = getCartonPriceSar(p, qty || 1);
          const lineTotal = qty * price;
          return `
        <article class="sku-card">
          <div class="sku-media">
            <img src="${p.img}" alt="${p.title}" loading="lazy" />
            <span class="sku-code" dir="ltr">${p.skuCode}</span>
            <span class="sku-margin">هامش +${p.marginPct}%</span>
          </div>
          <div class="sku-body">
            <span class="sku-cat">${p.categoryName}</span>
            <h3>${p.title}</h3>
            <div class="sku-meta">${p.unitsPerCarton} ${p.unitLabel}/كرتون &bull; ${p.weightKg}</div>
            <div class="sku-prices">
              <div>
                <span>الكرتون</span>
                <strong>${formatMoney(price)}</strong>
              </div>
              <div>
                <span>20+ كرتون</span>
                <strong>${formatMoney(p.tier20Price)}</strong>
              </div>
              <div>
                <span>التجزئة</span>
                <strong>${formatMoney(p.suggestedRetail)}</strong>
              </div>
            </div>
            <div class="sku-actions">
              <div class="qty-stepper">
                <button type="button" class="qty-dec" data-id="${p.id}" aria-label="إنقاص">-</button>
                <span>${qty}</span>
                <button type="button" class="qty-inc" data-id="${p.id}" aria-label="زيادة">+</button>
              </div>
              <span class="line-total">${qty > 0 ? formatMoney(lineTotal) : '0 كرتون'}</span>
            </div>
          </div>
        </article>`;
        })
        .join('')}
    </div>`;
  }

  function renderSummaries() {
    const summary = computeTotals(state.manifest);
    const pct = Math.round(summary.tier.discount * 100);
    const progressPct = Math.min(100, Math.round((summary.subtotalSar / 25000) * 100));
    const hint = getTierHint(summary.subtotalSar);

    if (els.headerCartCount) els.headerCartCount.textContent = summary.totalCartons;
    if (els.tierActiveBadge) els.tierActiveBadge.textContent = summary.tier.label;
    if (els.tierProgressHint) els.tierProgressHint.textContent = hint;
    if (els.stripCartonsCount) els.stripCartonsCount.textContent = `${summary.totalCartons} كرتون`;
    if (els.stripWeightTotal) els.stripWeightTotal.textContent = `${summary.totalWeightKg.toLocaleString('en-US')} كجم`;
    if (els.stripNetPayable) els.stripNetPayable.textContent = formatMoney(summary.netPayableSar);
    if (els.tierProgressFill) els.tierProgressFill.style.width = `${progressPct}%`;

    // Drawer updates
    if (els.drawerTierLabel) els.drawerTierLabel.textContent = summary.tier.label;
    if (els.drawerTierPct) els.drawerTierPct.textContent = `${pct}%`;
    if (els.drawerTierFill) els.drawerTierFill.style.width = `${progressPct}%`;
    if (els.drawerTierHint) els.drawerTierHint.textContent = hint;

    if (summary.items.length === 0) {
      if (els.drawerEmpty) els.drawerEmpty.hidden = false;
      if (els.drawerItemsList) els.drawerItemsList.innerHTML = '';
    } else {
      if (els.drawerEmpty) els.drawerEmpty.hidden = true;
      if (els.drawerItemsList) {
        els.drawerItemsList.innerHTML = summary.items
          .map(
            (it) => `
          <div class="drawer-item">
            <div class="di-top">
              <div>
                <strong>${it.product.title}</strong>
                <small dir="ltr">${it.product.skuCode} &bull; ${it.totalUnits} ${it.product.unitLabel}</small>
              </div>
              <button type="button" class="di-remove" data-remove-id="${it.product.id}">حذف</button>
            </div>
            <div class="di-bottom">
              <div class="qty-stepper">
                <button type="button" class="qty-dec" data-id="${it.product.id}" aria-label="إنقاص">-</button>
                <span>${it.cartons}</span>
                <button type="button" class="qty-inc" data-id="${it.product.id}" aria-label="زيادة">+</button>
              </div>
              <strong>${formatMoney(it.lineSubtotalSar)}</strong>
            </div>
          </div>`
          )
          .join('');
      }
    }

    if (els.drawerCounts) els.drawerCounts.textContent = `${summary.totalCartons} كرتون (${summary.totalUnits} قطعة)`;
    if (els.drawerWeight) els.drawerWeight.textContent = `${summary.totalWeightKg.toLocaleString('en-US')} كجم`;
    if (els.drawerSubtotal) els.drawerSubtotal.textContent = formatMoney(summary.subtotalSar);
    if (els.drawerDiscountPct) els.drawerDiscountPct.textContent = `${pct}%`;
    if (els.drawerDiscount) els.drawerDiscount.textContent = `- ${formatMoney(summary.discountSar)}`;
    if (els.drawerNetTotal) els.drawerNetTotal.textContent = formatMoney(summary.netPayableSar);
    if (els.drawerProfit) els.drawerProfit.textContent = formatMoney(summary.netProfitSar);
  }

  function renderStaticSections() {
    if (els.standardsGrid) {
      els.standardsGrid.innerHTML = (DATA.standards || [])
        .map(
          (s) => `
        <div class="std-card">
          <div class="std-icon" aria-hidden="true">${s.icon}</div>
          <div>
            <strong>${s.name}</strong>
            <span>${s.desc}</span>
          </div>
        </div>`
        )
        .join('');
    }

    if (els.processGrid) {
      els.processGrid.innerHTML = (DATA.processSteps || [])
        .map(
          (st) => `
        <article class="process-card">
          <span dir="ltr">${st.step}</span>
          <h3>${st.title}</h3>
          <p>${st.desc}</p>
        </article>`
        )
        .join('');
    }

    if (els.faqGrid) {
      els.faqGrid.innerHTML = (DATA.faqs || [])
        .map(
          (f) => `
        <article class="faq-card">
          <h3>${f.q}</h3>
          <p>${f.a}</p>
        </article>`
        )
        .join('');
    }
  }

  function openDrawer() {
    if (!els.quoteDrawer || !els.drawerBackdrop) return;
    els.drawerBackdrop.hidden = false;
    els.quoteDrawer.classList.add('open');
    els.quoteDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!els.quoteDrawer || !els.drawerBackdrop) return;
    els.quoteDrawer.classList.remove('open');
    els.quoteDrawer.setAttribute('aria-hidden', 'true');
    els.drawerBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function adjustItem(skuId, delta) {
    const next = Math.max(0, (state.manifest[skuId] || 0) + delta);
    if (next === 0) delete state.manifest[skuId];
    else state.manifest[skuId] = next;

    state.activeAssortmentId = null;
    if (els.activeAssortmentLabel) els.activeAssortmentLabel.textContent = 'تخصيص حر للأصناف';
    renderAssortments();
    renderCatalog();
    renderSummaries();
  }

  function applyAssortment(assortId) {
    const assort = OPENING_ASSORTMENTS.find((a) => a.id === assortId);
    if (!assort) return;
    state.activeAssortmentId = assort.id;
    state.manifest = { ...assort.allocation };
    if (els.activeAssortmentLabel) els.activeAssortmentLabel.textContent = assort.title;
    renderAssortments();
    renderCatalog();
    renderSummaries();
    showToast(`تم تطبيق تشكيلة (${assort.title}) بنجاح.`);
  }

  function buildWhatsappSummaryText() {
    const summary = computeTotals(state.manifest);
    const cur = CURRENCIES[state.currency];
    const buyer = (els.buyerNameInput?.value || '').trim() || 'عميل جملة';
    const city = (els.buyerCityInput?.value || '').trim() || 'غير محددة';
    const assortObj = OPENING_ASSORTMENTS.find((a) => a.id === state.activeAssortmentId);

    const lines = [
      'السلام عليكم فريق مبيعات دار الأواني للتجارة والجملة',
      'بيان طلبية توريد وتجهيز معرض',
      '--------------------------------',
      `العميل / المعرض: ${buyer}`,
      `المدينة / الوجهة: ${city}`,
      `التشكيلة: ${assortObj ? assortObj.title : 'تشكيلة مخصصة'}`,
      `العملة: ${cur.code}`,
      '',
      'تفاصيل الكراتين:'
    ];

    summary.items.forEach((it, idx) => {
      lines.push(
        `${idx + 1}. [${it.product.skuCode}] ${it.product.title} — ${it.cartons} كرتون (${it.totalUnits} ${it.product.unitLabel}) = ${formatMoney(it.lineSubtotalSar)}`
      );
    });

    lines.push('--------------------------------');
    lines.push(`إجمالي الكراتين: ${summary.totalCartons} كرتون (${summary.totalUnits} قطعة)`);
    lines.push(`الوزن التقديري للشحن الجاف: ${summary.totalWeightKg} كجم`);
    lines.push(`الإجمالي قبل الخصم: ${formatMoney(summary.subtotalSar)}`);
    lines.push(`خصم الشريحة (${Math.round(summary.tier.discount * 100)}%): - ${formatMoney(summary.discountSar)}`);
    lines.push(`الصافي المستحق: ${formatMoney(summary.netPayableSar)}`);
    lines.push(`صافي الربح المتوقع بالتجزئة: ${formatMoney(summary.netProfitSar)}`);

    return lines.join('\n');
  }

  function dispatchWhatsapp() {
    const summary = computeTotals(state.manifest);
    if (summary.items.length === 0) {
      showToast('اختر تشكيلة أو أضف كراتين من الأصناف أولاً.');
      return;
    }
    const url = `https://wa.me/${WHOLESALE_CONFIG.whatsappNumber}?text=${encodeURIComponent(buildWhatsappSummaryText())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function populatePrintSheet() {
    const summary = computeTotals(state.manifest);
    const cur = CURRENCIES[state.currency];
    const buyer = (els.buyerNameInput?.value || '').trim() || 'عميل جملة';
    const city = (els.buyerCityInput?.value || '').trim() || 'غير محددة';

    if (els.printDate) els.printDate.textContent = new Date().toISOString().slice(0, 10);
    if (els.printCurrency) els.printCurrency.textContent = cur.code;
    if (els.printBuyer) els.printBuyer.textContent = buyer;
    if (els.printCity) els.printCity.textContent = city;

    if (els.printTableBody) {
      els.printTableBody.innerHTML = summary.items
        .map(
          (it, idx) => `
        <tr>
          <td>${idx + 1}</td>
          <td dir="ltr">${it.product.skuCode}</td>
          <td>${it.product.title}</td>
          <td>${it.cartons}</td>
          <td>${it.totalUnits}</td>
          <td dir="ltr">${formatMoney(it.unitCartonPrice)}</td>
          <td dir="ltr">${formatMoney(it.lineSubtotalSar)}</td>
        </tr>`
        )
        .join('');
    }

    if (els.printTotals) {
      els.printTotals.innerHTML = `
        <div>الإجمالي قبل الخصم: <strong>${formatMoney(summary.subtotalSar)}</strong></div>
        <div>خصم الشريحة (${Math.round(summary.tier.discount * 100)}%): <strong>- ${formatMoney(summary.discountSar)}</strong></div>
        <div>الصافي المستحق: <strong>${formatMoney(summary.netPayableSar)}</strong></div>
        <div>الوزن التقديري للشحن الجاف: <strong>${summary.totalWeightKg} كجم</strong></div>
      `;
    }
  }

  function bindEvents() {
    // Currency switch
    document.querySelectorAll('.curr-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cur = btn.dataset.currency;
        if (!CURRENCIES[cur]) return;
        state.currency = cur;
        document.querySelectorAll('.curr-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderCurrencyMilestones();
        renderAssortments();
        renderCatalog();
        renderSummaries();
      });
    });

    // Mobile drawer
    if (els.mobileMenuBtn && els.mobileNav) {
      els.mobileMenuBtn.addEventListener('click', () => {
        const isOpen = !els.mobileNav.hidden;
        els.mobileNav.hidden = isOpen;
        els.mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
      });
      els.mobileNav.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          els.mobileNav.hidden = true;
          els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Department jump buttons
    document.querySelectorAll('[data-jump-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.dataset.jumpCat;
        renderCategoryTabs();
        renderCatalog();
        document.getElementById('composer')?.scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Turnkey Assortment selection
    if (els.assortmentsGrid) {
      els.assortmentsGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('.apply-assortment-btn');
        if (!btn) return;
        applyAssortment(btn.dataset.assortId);
      });
    }

    // Category tabs
    if (els.composerCategoryTabs) {
      els.composerCategoryTabs.addEventListener('click', (e) => {
        const btn = e.target.closest('.comp-cat-btn');
        if (!btn) return;
        state.category = btn.dataset.cat;
        renderCategoryTabs();
        renderCatalog();
      });
    }

    // Search
    if (els.composerSearchInput) {
      els.composerSearchInput.addEventListener('input', (e) => {
        state.search = e.target.value;
        renderCatalog();
      });
    }

    // View mode switch
    document.querySelectorAll('.view-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.viewMode = btn.dataset.view;
        document.querySelectorAll('.view-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderCatalog();
      });
    });

    // Catalog grid & table controls
    if (els.composerCatalogContainer) {
      els.composerCatalogContainer.addEventListener('click', (e) => {
        const dec = e.target.closest('.qty-dec');
        const inc = e.target.closest('.qty-inc');
        if (dec) adjustItem(dec.dataset.id, -1);
        else if (inc) adjustItem(inc.dataset.id, 1);
      });

      els.composerCatalogContainer.addEventListener('change', (e) => {
        const input = e.target.closest('.table-qty-input');
        if (!input) return;
        const id = input.dataset.tableQtyId;
        const val = Math.max(0, parseInt(input.value, 10) || 0);
        if (val === 0) delete state.manifest[id];
        else state.manifest[id] = val;
        state.activeAssortmentId = null;
        if (els.activeAssortmentLabel) els.activeAssortmentLabel.textContent = 'تخصيص حر للأصناف';
        renderAssortments();
        renderCatalog();
        renderSummaries();
      });
    }

    // Drawer controls
    if (els.openDrawerBtn) els.openDrawerBtn.addEventListener('click', openDrawer);
    if (els.openSummaryBtn) els.openSummaryBtn.addEventListener('click', openDrawer);
    if (els.closeDrawerBtn) els.closeDrawerBtn.addEventListener('click', closeDrawer);
    if (els.drawerBackdrop) els.drawerBackdrop.addEventListener('click', closeDrawer);

    if (els.drawerItemsList) {
      els.drawerItemsList.addEventListener('click', (e) => {
        const dec = e.target.closest('.qty-dec');
        const inc = e.target.closest('.qty-inc');
        const rem = e.target.closest('.di-remove');
        if (dec) adjustItem(dec.dataset.id, -1);
        else if (inc) adjustItem(inc.dataset.id, 1);
        else if (rem) {
          delete state.manifest[rem.dataset.removeId];
          state.activeAssortmentId = null;
          if (els.activeAssortmentLabel) els.activeAssortmentLabel.textContent = 'تخصيص حر للأصناف';
          renderAssortments();
          renderCatalog();
          renderSummaries();
        }
      });
    }

    if (els.clearDrawerBtn) {
      els.clearDrawerBtn.addEventListener('click', () => {
        state.manifest = {};
        state.activeAssortmentId = null;
        if (els.activeAssortmentLabel) els.activeAssortmentLabel.textContent = 'تخصيص حر للأصناف';
        renderAssortments();
        renderCatalog();
        renderSummaries();
        showToast('تم تفريغ ملخص الطلبية.');
      });
    }

    if (els.dispatchWhatsappBtn) {
      els.dispatchWhatsappBtn.addEventListener('click', dispatchWhatsapp);
    }

    if (els.printSummaryBtn) {
      els.printSummaryBtn.addEventListener('click', () => {
        if (Object.keys(state.manifest).length === 0) {
          showToast('أضف أصنافاً أولاً لطباعة الملخص.');
          return;
        }
        populatePrintSheet();
        window.print();
      });
    }

    if (els.copySummaryBtn) {
      els.copySummaryBtn.addEventListener('click', () => {
        if (Object.keys(state.manifest).length === 0) {
          showToast('أضف أصنافاً أولاً لنسخ البيان.');
          return;
        }
        const text = buildWhatsappSummaryText();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(text)
            .then(() => showToast('تم نسخ بيان الكراتين والأسعار بنجاح.'))
            .catch(() => showToast('تعذر النسخ التلقائي.'));
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrawer();
    });
  }

  function init() {
    renderCurrencyMilestones();
    renderAssortments();
    renderCategoryTabs();
    renderCatalog();
    renderSummaries();
    renderStaticSections();
    bindEvents();
  }

  init();
})();
