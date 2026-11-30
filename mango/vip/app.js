/* =========================================================
   mango/vip/app.js — Architectural Tropical Origin Estate
   Tihama Golden Tropics® — Cultivar Portfolio, Seasonal Matrix,
   Contract Allocation & Sample Inspection Scheduler
   ========================================================= */
'use strict';

(function initTihamaEstatePortal() {
  if (typeof MANGO_DATA === 'undefined' || typeof MANGO_CONFIG === 'undefined') return;

  const waBase = `https://wa.me/${MANGO_CONFIG.whatsappNumber}?text=`;

  /* ---- 1. Subtle Reveal Animations (IntersectionObserver) ---- */
  const revealNodes = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealNodes.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending');
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    revealNodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-visible');
      } else {
        el.classList.add('reveal-pending');
        observer.observe(el);
      }
    });
  }

  /* ---- 2. Estate KPI Ledger ---- */
  const kpiStrip = document.getElementById('estate-kpi-strip');
  if (kpiStrip) {
    kpiStrip.innerHTML = MANGO_DATA.kpis
      .map(
        (k) => `
        <div class="ledger-cell">
          <strong>${k.value}</strong>
          <small>${k.unit}</small>
          <span>${k.label}</span>
        </div>`
      )
      .join('');
  }

  /* ---- 3. Balanced 5-Cultivar Portfolio (1 Featured + 2x2 Grid) ---- */
  const cultivarGrid = document.getElementById('estate-cultivar-grid');
  const cultivarFilters = document.getElementById('estate-cultivar-filters');
  let activeMode = 'all';

  const TASTING_NOTES = {
    'qalb-althawr': 'نكهة كريمية كثيفة خالية من الألياف مع عطر استوائي مركّز ومثالي لمزارع وادي سهام.',
    'taimour': 'توازن عصاري ذهبي بقشرة متماسكة تناسب سلاسل التجزئة ورفوف العرض المبرّد.',
    'zubda': 'قوام متجانس وتحمّل عالٍ لرحلات الشحن البحري الطويلة في حاويات 40ft Reefer.',
    'hindi-special': 'توازن دقيق بين الحلاوة والانتعاش الحمضي مع خدود حمراء جاذبة للمستهلك.',
    'samaka': 'نواة رقيقة ونسبة لب تتجاوز 78% مع تغليف فردي مخصص للشحن الجوي السريع.',
  };

  function renderCultivars() {
    if (!cultivarGrid) return;
    const list =
      activeMode === 'all'
        ? MANGO_DATA.cultivars
        : MANGO_DATA.cultivars.filter((c) => c.mode === activeMode);

    cultivarGrid.innerHTML = list
      .map((c, idx) => {
        const isFeatured = idx === 0 && list.length % 2 === 1;
        const imgPath = c.image.startsWith('../') ? c.image : `../${c.image}`;
        const tastingNote = TASTING_NOTES[c.id] || c.desc;
        const quickWaMsg = encodeURIComponent(
          `السلام عليكم، نرغب في الاستفسار عن توافر وتعاقد صنف (${c.nameAr} / ${c.nameEn}) — منشأ الحديدة (${MANGO_CONFIG.standardRef}).`
        );

        return `
        <article class="cultivar-card${isFeatured ? ' is-featured' : ''}">
          <div class="cultivar-media">
            <img src="${imgPath}" alt="${c.nameAr}" loading="lazy" />
            <span class="cultivar-badge">${c.badge}</span>
          </div>
          <div class="cultivar-body">
            <div class="cultivar-en">${c.nameEn}</div>
            <h3>${c.nameAr}</h3>
            <p class="cultivar-desc">${c.desc} ${isFeatured ? tastingNote : ''}</p>
            <div class="tasting-grid">
              <div class="tasting-cell">
                <span>درجة الحلاوة (Brix)</span>
                <strong>${c.brix}</strong>
              </div>
              <div class="tasting-cell">
                <span>المادة الجافة (Dry Matter)</span>
                <strong>${c.dryMatter}</strong>
              </div>
              <div class="tasting-cell">
                <span>التدريج والأوزان (Caliber)</span>
                <strong>${c.weightRange} (${c.caliber})</strong>
              </div>
              <div class="tasting-cell">
                <span>العمر التسويقي</span>
                <strong>${c.shelfLife}</strong>
              </div>
            </div>
            <div class="cultivar-actions">
              <button type="button" class="btn-select-cultivar" data-pick-cultivar="${c.id}">
                اختيار الصنف للتعاقد والمعاينة
              </button>
              <a href="${waBase}${quickWaMsg}" target="_blank" rel="noopener noreferrer" class="btn-wa-cultivar">
                طلب مواصفة سريعة
              </a>
            </div>
          </div>
        </article>`;
      })
      .join('');
  }

  renderCultivars();

  if (cultivarFilters) {
    cultivarFilters.addEventListener('click', (e) => {
      const pill = e.target.closest('.filter-pill');
      if (!pill) return;
      activeMode = pill.dataset.filter || 'all';
      cultivarFilters.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.classList.toggle('active', btn === pill);
      });
      renderCultivars();
    });
  }

  /* ---- 4. Post-Harvest Cooling Steps & Certifications ---- */
  const coldStepsEl = document.getElementById('estate-cold-steps');
  if (coldStepsEl) {
    coldStepsEl.innerHTML = MANGO_DATA.coldChainSteps
      .map(
        (s) => `
        <article class="cooling-step-card">
          <div class="cooling-num">${s.num}</div>
          <div>
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
          </div>
        </article>`
      )
      .join('');
  }

  const certEl = document.getElementById('estate-certifications');
  if (certEl) {
    certEl.innerHTML = MANGO_DATA.certifications
      .map(
        (c) => `
        <article class="cert-box">
          <strong>${c.code}</strong>
          <h4>${c.title}</h4>
          <p>${c.desc}</p>
        </article>`
      )
      .join('');
  }

  /* ---- 5. Seasonal Harvest Matrix (Jan-Dec) ---- */
  const calHead = document.getElementById('estate-cal-head');
  const calBody = document.getElementById('estate-cal-body');
  const seasonFilter = document.getElementById('estate-season-filter');

  const SEASON_MONTH_INDICES = {
    all: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    peak: [2, 3, 4, 5, 6],
    shoulder: [0, 1, 7, 8, 9, 10, 11],
  };
  let activeSeason = 'all';

  function renderCalendar() {
    if (!calHead || !calBody) return;
    const indices = SEASON_MONTH_INDICES[activeSeason] || SEASON_MONTH_INDICES.all;

    calHead.innerHTML =
      `<th>الصنف التصديري</th>` +
      indices.map((i) => `<th>${MANGO_DATA.months[i]}</th>`).join('');

    calBody.innerHTML = MANGO_DATA.calendar
      .map(
        (row) => `
        <tr>
          <td>${row.cultivar}</td>
          ${indices
            .map((i) => {
              const lvl = row.levels[i];
              const label =
                lvl === 2 ? 'ذروة التصدير' : lvl === 1 ? 'كميات محدودة' : 'خارج الموسم';
              return `<td><span class="legend-dot lvl-${lvl}" title="${row.cultivar} — ${MANGO_DATA.months[i]}: ${label}"></span></td>`;
            })
            .join('')}
        </tr>`
      )
      .join('');
  }

  renderCalendar();

  if (seasonFilter) {
    seasonFilter.addEventListener('click', (e) => {
      const tab = e.target.closest('.season-tab');
      if (!tab) return;
      activeSeason = tab.dataset.season || 'all';
      seasonFilter.querySelectorAll('.season-tab').forEach((t) => {
        t.classList.toggle('active', t === tab);
      });
      renderCalendar();
    });
  }

  /* ---- 6. Importer Contract & Inspection Scheduler ---- */
  const LOGISTICS_MODES = [
    { id: 'sea-40', label: 'حاوية بحرية 40ft Reefer', sub: 'شحن بحري مبرّد · 26 باليت' },
    { id: 'air', label: 'شحن جوي سريع', sub: 'Air Freight · 24–48 ساعة' },
    { id: 'land-gcc', label: 'نقل بري مبرّد للخليج', sub: 'Gulf Land Reefer · توصيل مباشر' },
  ];

  const INCOTERMS = [
    { id: 'FOB محطة التعبئة / ميناء الحديدة', label: 'FOB الحديدة', sub: 'تسليم جاهز للتصدير بالمحطة / الميناء' },
    { id: 'CIF ميناء أو مطار الوصول', label: 'CIF الوجهة', sub: 'شامل الشحن المبرّد والتأمين الدولي' },
  ];

  let selectedLogistics = LOGISTICS_MODES[0].id;
  let selectedIncoterm = INCOTERMS[0].id;

  const schedCultivar = document.getElementById('sched-cultivar');
  const schedPkg = document.getElementById('sched-packaging');
  const schedUnit = document.getElementById('sched-unit');
  const schedQty = document.getElementById('sched-qty');
  const schedLogisticsEl = document.getElementById('sched-logistics');
  const schedIncotermEl = document.getElementById('sched-incoterm');
  const inspectionToggle = document.getElementById('sched-inspection-toggle');
  const inspectionPanel = document.getElementById('sched-inspection-panel');
  const inspectionType = document.getElementById('sched-inspection-type');
  const schedDate = document.getElementById('sched-date');

  const briefTermTag = document.getElementById('brief-incoterm-tag');
  const sumCartons = document.getElementById('sum-cartons');
  const sumPallets = document.getElementById('sum-pallets');
  const sumNetMt = document.getElementById('sum-net-mt');
  const sumGrossMt = document.getElementById('sum-gross-mt');
  const briefSummaryText = document.getElementById('brief-summary-text');

  if (schedCultivar) {
    schedCultivar.innerHTML =
      MANGO_DATA.cultivars
        .map((c) => `<option value="${c.id}">${c.nameAr} (${c.caliber})</option>`)
        .join('') + `<option value="mixed">تشكيلة أصناف مختلطة حسب الموسم</option>`;
  }

  if (schedPkg) {
    schedPkg.innerHTML = MANGO_DATA.packagingOptions
      .map((p) => `<option value="${p.id}">${p.label}</option>`)
      .join('');
  }

  if (schedUnit) {
    schedUnit.innerHTML = MANGO_DATA.allocations
      .map((a) => `<option value="${a.id}">${a.label}</option>`)
      .join('');
    schedUnit.value = 'reefer40';
  }

  function renderChoiceButtons() {
    if (schedLogisticsEl) {
      schedLogisticsEl.innerHTML = LOGISTICS_MODES.map(
        (m) => `
        <button type="button" class="choice-btn ${m.id === selectedLogistics ? 'active' : ''}" data-logistics="${m.id}" role="radio" aria-checked="${m.id === selectedLogistics}">
          <strong>${m.label}</strong>
          <span>${m.sub}</span>
        </button>`
      ).join('');
    }

    if (schedIncotermEl) {
      schedIncotermEl.innerHTML = INCOTERMS.map(
        (t) => `
        <button type="button" class="choice-btn ${t.id === selectedIncoterm ? 'active' : ''}" data-incoterm="${t.id}" role="radio" aria-checked="${t.id === selectedIncoterm}">
          <strong>${t.label}</strong>
          <span>${t.sub}</span>
        </button>`
      ).join('');
    }
  }

  function getSelectedCultivarLabel() {
    if (!schedCultivar) return '';
    if (schedCultivar.value === 'mixed') return 'تشكيلة أصناف مختلطة حسب الموسم';
    const found = MANGO_DATA.cultivars.find((c) => c.id === schedCultivar.value);
    return found ? `${found.nameAr} (${found.caliber})` : '';
  }

  function computeBrief() {
    const pkg =
      MANGO_DATA.packagingOptions.find((p) => p.id === schedPkg?.value) ||
      MANGO_DATA.packagingOptions[0];
    const alloc =
      MANGO_DATA.allocations.find((a) => a.id === schedUnit?.value) ||
      MANGO_DATA.allocations[2];
    const units = Math.max(1, Math.min(30, parseInt(schedQty?.value, 10) || 1));

    let cartonsPerUnit = pkg.perEuroPallet;
    let palletsPerUnit = 1;
    if (alloc.mult === 'reefer40') {
      cartonsPerUnit = pkg.perReefer40;
      palletsPerUnit = 26;
    } else if (typeof alloc.mult === 'number') {
      cartonsPerUnit = pkg.perEuroPallet * alloc.mult;
      palletsPerUnit = alloc.mult;
    }

    const totalCartons = cartonsPerUnit * units;
    const totalPallets = palletsPerUnit * units;
    const netMt = (totalCartons * pkg.netKg) / 1000;
    const grossMt = (totalCartons * pkg.grossKg) / 1000;
    const logisticsObj = LOGISTICS_MODES.find((m) => m.id === selectedLogistics) || LOGISTICS_MODES[0];
    const incotermObj = INCOTERMS.find((t) => t.id === selectedIncoterm) || INCOTERMS[0];

    return {
      pkg,
      alloc,
      units,
      totalCartons,
      totalPallets,
      netMt,
      grossMt,
      logisticsObj,
      incotermObj,
    };
  }

  function updateBrief() {
    const data = computeBrief();
    if (briefTermTag) briefTermTag.textContent = data.incotermObj.label;
    if (sumCartons) sumCartons.textContent = `${data.totalCartons.toLocaleString('en-US')} كرتون`;
    if (sumPallets) sumPallets.textContent = `${data.totalPallets.toLocaleString('en-US')} باليت`;
    if (sumNetMt) sumNetMt.textContent = `${data.netMt.toFixed(2)} طن متري`;
    if (sumGrossMt) sumGrossMt.textContent = `${data.grossMt.toFixed(2)} طن متري`;

    const includeInspection = Boolean(inspectionToggle?.checked);
    const inspectionText = includeInspection
      ? ` مع طلب معاينة: ${inspectionType?.value || ''}${schedDate?.value ? ` (تاريخ مستهدف: ${schedDate.value})` : ''}.`
      : '';

    if (briefSummaryText) {
      briefSummaryText.textContent =
        `تخصيص ${data.units} × (${data.alloc.label}) من صنف ${getSelectedCultivarLabel()}، عبر ${data.logisticsObj.label} وفق شرط ${data.incotermObj.label} (${data.pkg.note}).${inspectionText}`;
    }
  }

  renderChoiceButtons();
  updateBrief();

  if (schedLogisticsEl) {
    schedLogisticsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-logistics]');
      if (!btn) return;
      selectedLogistics = btn.dataset.logistics || LOGISTICS_MODES[0].id;
      if (selectedLogistics === 'air' && schedUnit) {
        schedUnit.value = 'pallet';
      } else if (selectedLogistics === 'sea-40' && schedUnit) {
        schedUnit.value = 'reefer40';
      } else if (selectedLogistics === 'land-gcc' && schedUnit) {
        schedUnit.value = 'reefer20';
      }
      renderChoiceButtons();
      updateBrief();
    });
  }

  if (schedIncotermEl) {
    schedIncotermEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-incoterm]');
      if (!btn) return;
      selectedIncoterm = btn.dataset.incoterm || INCOTERMS[0].id;
      renderChoiceButtons();
      updateBrief();
    });
  }

  if (inspectionToggle && inspectionPanel) {
    inspectionToggle.addEventListener('change', () => {
      inspectionPanel.hidden = !inspectionToggle.checked;
      updateBrief();
    });
  }

  [schedCultivar, schedPkg, schedUnit, schedQty, inspectionType, schedDate].forEach((el) => {
    el?.addEventListener('change', updateBrief);
    el?.addEventListener('input', updateBrief);
  });

  if (cultivarGrid) {
    cultivarGrid.addEventListener('click', (e) => {
      const pickBtn = e.target.closest('[data-pick-cultivar]');
      if (!pickBtn || !schedCultivar) return;
      schedCultivar.value = pickBtn.dataset.pickCultivar;
      updateBrief();
      document.getElementById('contract-desk')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ---- 7. Clean WhatsApp Dispatch (Zero Tier-Name Leakage) ---- */
  const contractForm = document.getElementById('estate-contract-form');
  if (contractForm) {
    contractForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = computeBrief();
      const company = document.getElementById('imp-company')?.value.trim() || '';
      const destination = document.getElementById('imp-destination')?.value.trim() || '';
      const contact = document.getElementById('imp-contact')?.value.trim() || '';
      const notes = document.getElementById('imp-notes')?.value.trim() || 'لا توجد ملاحظات إضافية';

      const includeInspection = Boolean(inspectionToggle?.checked);
      const inspectionLine = includeInspection
        ? `• طلب العينة / المعاينة: ${inspectionType?.value || ''}${schedDate?.value ? ` — التاريخ المستهدف: ${schedDate.value}` : ''}`
        : '• طلب العينة / المعاينة: غير مطلوب حالياً (تعاقد مباشر)';

      const message = [
        `طلب تعاقد وجدولة شحنة تصديرية — ${MANGO_CONFIG.brandAr} (منشأ الحديدة)`,
        '--------------------------------------------------',
        `• الشركة المستوردة: ${company}`,
        `• مسؤول المشتريات: ${contact}`,
        `• ميناء / مطار الوصول: ${destination}`,
        `• الصنف المطلوب: ${getSelectedCultivarLabel()}`,
        `• قناة الشحن: ${data.logisticsObj.label}`,
        `• شرط التسليم (Incoterm): ${data.incotermObj.id}`,
        `• مواصفة الكرتون: ${data.pkg.label}`,
        `• وحدة التخصيص والعدد: ${data.alloc.label} × ${data.units}`,
        `• إجمالي الحمولة: ${data.totalCartons.toLocaleString('en-US')} كرتون | ${data.totalPallets.toLocaleString('en-US')} باليت | ${data.netMt.toFixed(2)} طن صافي (${data.grossMt.toFixed(2)} طن إجمالي)`,
        inspectionLine,
        `• ملاحظات التدريج والتغليف: ${notes}`,
      ].join('\n');

      window.open(`${waBase}${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    });
  }
})();
