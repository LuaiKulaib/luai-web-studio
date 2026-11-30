/* ==========================================================================
   Limestone Architectural Monograph & Residence Salon
   Al-Sahab Developments (إعمار السحاب العقارية — أفق السحاب ريزيدنس)
   ========================================================================== */
'use strict';

(function () {
  if (typeof ESTATE_CONFIG === 'undefined' || typeof ESTATE_DATA === 'undefined') {
    return;
  }

  const MATERIALS = {
    travertine: {
      code: 'PLATE · WARM TRAVERTINE',
      status: 'مشمول قياسي',
      title: 'ترافرتين روماني دافئ وخشب البلوط العسلي',
      label: 'Warm Travertine & Honeyed Oak (ترافرتين دافئ)',
      img: '../assets/images/travertine.jpg',
      desc: 'أرضيات وجدران من الحجر الجيري الطبيعي بمسامية مطفية تمتص وهج الشمس وتمنح الصالات سكوناً بصرياً متصلاً بالحديقة.',
      origin: 'محاجر تيفولي — قصّ عرضي غير لامع (Honed)',
      application: 'الصالات الرئيسية، المداخل، وأجنحة الماستر',
    },
    calacatta: {
      code: 'PLATE · CALACATTA GOLD',
      status: 'مشمول قياسي',
      title: 'رخام كلكتا الإيطالي وصالات الإضاءة الطبيعية',
      label: 'Calacatta Gold & Daylight Salon (رخام كلكتا)',
      img: '../assets/images/interior.jpg',
      desc: 'ألواح رخام كلكتا الفاتح بعروق ذهبية هادئة تنعكس مع الواجهات الزجاجية الممتدة لإبراز رحابة المساحات الداخلية.',
      origin: 'كارارا الإيطالية — فرز معماري عالي النقاء',
      application: 'المجالس البانورامية، الجزر المطبخية، والحمامات الرئيسية',
    },
    bronze: {
      code: 'PLATE · BRUSHED BRONZE',
      status: 'مواصفة معتمدة',
      title: 'النحاس المعماري المصقول والنجارة الخاصة',
      label: 'Brushed Bronze & Bespoke Joinery (نحاس مصقول)',
      img: '../assets/images/finishing.jpg',
      desc: 'إكسسوارات معدنية من البرونز المصقول يدوياً، خزائن مدمجة من قشرة البلوط المدخّن، وإضاءة خطية غاطسة هادئة.',
      origin: 'تشطيبات معدنية مقاومة للأكسدة وخشب أوروبي معالج',
      application: 'إطارات الأبواب، المقابض، الخزائن، والتجهيزات الصحية',
    },
  };

  const MASTERPLAN_ZONES = {
    lagoon: {
      title: 'البحيرة الكريستالية ومسابح الإنفينيتي',
      desc: 'مسطحات مائية بإدارة فندقية على مدار العام تحيط بالفلل والمساكن الرئيسية.',
    },
    villas: {
      title: 'جناح الفلل المستقلة والتاون هاوس',
      desc: 'ارتدادات خضراء واسعة ومجالس ضيافة منفصلة تمنح العائلة أقصى درجات الخصوصية.',
    },
    towers: {
      title: 'أبراج البنتهاوس وأجنحة الداون تاون',
      desc: 'مصاعد سريعة، واجهات زجاجية بارتفاع كامل، وتراسات مفتوحة على الأفق.',
    },
    club: {
      title: 'الممشى الأخضر 4 كم والنادي الصحي البوتيك',
      desc: 'أكثر من 45% مساحات خضراء متصلة بنادٍ صحي، سبا، ومقاهٍ ومطاعم بوتيك.',
    },
  };

  const state = {
    currency: 'sar',
    selectedUnitId: ESTATE_DATA.units[0].id,
    selectedMaterial: 'travertine',
    activeRoomIdx: 0,
  };

  const els = {
    currencySwitch: document.getElementById('currency-switch'),
    menuBtn: document.getElementById('menu-btn'),
    mobileDrawer: document.getElementById('mobile-drawer'),
    heroSpotlightImg: document.getElementById('hero-spotlight-img'),
    spotlightCode: document.getElementById('spotlight-code'),
    spotlightTitle: document.getElementById('spotlight-title'),
    spotlightThumbs: document.getElementById('spotlight-thumbs'),
    heroStartPrice: document.getElementById('hero-start-price'),
    residenceTabs: document.getElementById('residence-tabs'),
    unitPhoto: document.getElementById('unit-photo'),
    unitTabBadge: document.getElementById('unit-tab-badge'),
    unitPriceBadge: document.getElementById('unit-price-badge'),
    unitTitle: document.getElementById('unit-title'),
    unitSubtitle: document.getElementById('unit-subtitle'),
    unitArea: document.getElementById('unit-area'),
    unitTerrace: document.getElementById('unit-terrace'),
    unitRooms: document.getElementById('unit-rooms'),
    unitParking: document.getElementById('unit-parking'),
    blueprintTotalArea: document.getElementById('blueprint-total-area'),
    blueprintCanvas: document.getElementById('blueprint-canvas'),
    blueprintReadout: document.getElementById('blueprint-readout'),
    materialTabs: document.getElementById('material-tabs'),
    materialImg: document.getElementById('material-img'),
    materialCode: document.getElementById('material-code'),
    materialStatus: document.getElementById('material-status'),
    materialTitle: document.getElementById('material-title'),
    materialDesc: document.getElementById('material-desc'),
    materialOrigin: document.getElementById('material-origin'),
    materialApplication: document.getElementById('material-application'),
    milestoneUnitSelect: document.getElementById('milestone-unit-select'),
    msUnitPrice: document.getElementById('ms-unit-price'),
    msQuarterlyAmount: document.getElementById('ms-quarterly-amount'),
    milestonesGrid: document.getElementById('milestones-grid'),
    locationSummary: document.getElementById('location-summary'),
    trackRecordGrid: document.getElementById('track-record-grid'),
    masterplanSvgWrap: document.getElementById('masterplan-svg-wrap'),
    masterplanReadout: document.getElementById('masterplan-readout'),
    amenitiesGrid: document.getElementById('amenities-grid'),
    connectivityGrid: document.getElementById('connectivity-grid'),
    dossierUnit: document.getElementById('dossier-unit'),
    dossierMaterial: document.getElementById('dossier-material'),
    dossierPrice: document.getElementById('dossier-price'),
    dossierBooking: document.getElementById('dossier-booking'),
    dossierHandover: document.getElementById('dossier-handover'),
    viewingForm: document.getElementById('viewing-form'),
    leadName: document.getElementById('lead-name'),
    leadPhone: document.getElementById('lead-phone'),
    leadUnit: document.getElementById('lead-unit'),
    leadMaterial: document.getElementById('lead-material'),
    leadCity: document.getElementById('lead-city'),
    leadRequestType: document.getElementById('lead-request-type'),
    leadDate: document.getElementById('lead-date'),
    leadNotes: document.getElementById('lead-notes'),
    formFeedback: document.getElementById('form-feedback'),
  };

  function getSelectedUnit() {
    return ESTATE_DATA.units.find((u) => u.id === state.selectedUnitId) || ESTATE_DATA.units[0];
  }

  function formatMoney(sarAmount) {
    const rate = ESTATE_CONFIG.rates[state.currency] || ESTATE_CONFIG.rates.sar;
    const converted = Math.round(sarAmount * rate.mult);
    const numStr = converted.toLocaleString('en-US');
    return rate.code === 'USD' ? '$' + numStr : numStr + ' ' + rate.label;
  }

  function resolveImg(relPath) {
    if (relPath.startsWith('../')) return relPath;
    return '../' + relPath.replace(/^\/+/, '');
  }

  function getAmenitySvg(iconName) {
    switch (iconName) {
      case 'water':
        return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M2 10c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 16c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/></svg>';
      case 'trees':
        return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-6"/><path d="M7 16h10l-3-6h2l-4-6-4 6h2l-3 6z"/></svg>';
      case 'shield':
        return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4z"/><polyline points="9 12 11 14 15 10"/></svg>';
      default:
        return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="12"/><path d="M7 8V5a5 5 0 0 1 10 0v3"/></svg>';
    }
  }

  function populateSelects() {
    const unitOptions = ESTATE_DATA.units
      .map((u) => `<option value="${u.id}">${u.title}</option>`)
      .join('');
    els.milestoneUnitSelect.innerHTML = unitOptions;
    els.leadUnit.innerHTML = unitOptions;
    els.milestoneUnitSelect.value = state.selectedUnitId;
    els.leadUnit.value = state.selectedUnitId;
  }

  function renderHeroAndStatic() {
    const minPriceSar = Math.min(...ESTATE_DATA.units.map((u) => u.priceSar));
    els.heroStartPrice.textContent = formatMoney(minPriceSar);
    els.locationSummary.textContent = ESTATE_CONFIG.locationSummary;
    els.dossierHandover.textContent = ESTATE_CONFIG.handover;

    els.trackRecordGrid.innerHTML = ESTATE_DATA.trackRecord
      .map(
        (t) => `
      <div class="track-cell">
        <strong>${t.value}</strong>
        <span>${t.label}</span>
      </div>`
      )
      .join('');

    els.amenitiesGrid.innerHTML = ESTATE_DATA.amenities
      .map(
        (a) => `
      <article class="amenity-card">
        <div class="amenity-ico">${getAmenitySvg(a.icon)}</div>
        <h3>${a.title}</h3>
        <p>${a.desc}</p>
      </article>`
      )
      .join('');

    els.connectivityGrid.innerHTML = ESTATE_DATA.connectivity
      .map(
        (c) => `
      <div class="conn-row">
        <span>${c.place}</span>
        <strong>${c.time}</strong>
      </div>`
      )
      .join('');
  }

  function renderResidenceTabs() {
    els.residenceTabs.innerHTML = ESTATE_DATA.units
      .map((u) => {
        const isActive = u.id === state.selectedUnitId;
        return `
      <button type="button" class="res-tab-btn ${isActive ? 'is-active' : ''}" data-unit="${u.id}" role="tab" aria-selected="${isActive}">
        <span>${u.tabLabel}</span>
        <strong>${u.title}</strong>
        <em>${formatMoney(u.priceSar)}</em>
      </button>`;
      })
      .join('');
  }

  function renderBlueprint(unit) {
    const roomsHtml = unit.blueprint
      .map((room, idx) => {
        const cx = room.x + room.w / 2;
        const cy = room.y + room.h / 2;
        const isActive = idx === state.activeRoomIdx;
        return `
      <g class="bp-room ${isActive ? 'is-active' : ''}" data-room-idx="${idx}" tabindex="0" role="button" aria-label="${room.label} ${room.dim}">
        <rect x="${room.x}" y="${room.y}" width="${room.w}" height="${room.h}" fill="rgba(251, 249, 244, 0.85)" stroke="#1E201E" stroke-width="1.2"/>
        <text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="#1E201E" font-family="Tajawal, sans-serif" font-size="10.5" font-weight="700">${room.label}</text>
        <text x="${cx}" y="${cy + 11}" text-anchor="middle" fill="#8C6D3F" font-family="Outfit, sans-serif" font-size="9.5" font-weight="600">${room.dim}</text>
      </g>`;
      })
      .join('');

    els.blueprintCanvas.innerHTML = `
      <svg class="blueprint-svg" viewBox="0 0 300 252" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="المخطط الهندسي للوحدة">
        <defs>
          <pattern id="salonGrid" width="12" height="12" patternUnits="userSpaceOnUse">
            <path d="M 12 0 L 0 0 0 12" fill="none" stroke="rgba(30,32,30,0.08)" stroke-width="0.6"/>
          </pattern>
        </defs>
        <rect x="0" y="0" width="300" height="252" fill="url(#salonGrid)"/>
        <rect x="6" y="6" width="288" height="240" fill="none" stroke="#8C6D3F" stroke-width="1.15" stroke-dasharray="4 3"/>
        ${roomsHtml}
      </svg>`;

    const activeRoom = unit.blueprint[state.activeRoomIdx] || unit.blueprint[0];
    els.blueprintReadout.innerHTML = `<span>${activeRoom.label}</span><strong class="num-font">${activeRoom.dim}</strong>`;
  }

  function renderSelectedResidence() {
    const unit = getSelectedUnit();
    els.unitPhoto.src = resolveImg(unit.image);
    els.unitPhoto.alt = unit.title;
    els.unitTabBadge.textContent = unit.tabLabel;
    els.unitPriceBadge.textContent = formatMoney(unit.priceSar);
    els.unitTitle.textContent = unit.title;
    els.unitSubtitle.textContent = unit.subtitle;
    els.unitArea.textContent = unit.areaTotal;
    els.unitTerrace.textContent = unit.areaTerrace;
    els.unitRooms.textContent = unit.rooms;
    els.unitParking.textContent = unit.parking;
    els.blueprintTotalArea.textContent = unit.areaTotal + ' + ' + unit.areaTerrace + ' تراس';
    renderBlueprint(unit);
  }

  function renderMaterials() {
    const mat = MATERIALS[state.selectedMaterial] || MATERIALS.travertine;
    els.materialImg.src = mat.img;
    els.materialImg.alt = mat.title;
    els.materialCode.textContent = mat.code;
    els.materialStatus.textContent = mat.status;
    els.materialTitle.textContent = mat.title;
    els.materialDesc.textContent = mat.desc;
    els.materialOrigin.textContent = mat.origin;
    els.materialApplication.textContent = mat.application;
  }

  function renderMilestones() {
    const unit = getSelectedUnit();
    els.msUnitPrice.textContent = formatMoney(unit.priceSar);
    els.msQuarterlyAmount.textContent = formatMoney(unit.priceSar * 0.05);

    els.milestonesGrid.innerHTML = ESTATE_DATA.paymentMilestones
      .map((m) => {
        const amountSar = unit.priceSar * (m.pct / 100);
        return `
      <article class="milestone-card">
        <div>
          <div class="ms-card-top">
            <span class="ms-step">STEP ${m.step}</span>
            <span class="ms-pct">${m.pct}%</span>
          </div>
          <h3>${m.title}</h3>
          <p>${m.timing}</p>
        </div>
        <div>
          <div class="ms-progress">
            <div class="ms-progress-bar" style="width:${m.pct}%"></div>
          </div>
          <div class="ms-amount-row">
            <span>قيمة المرحلة</span>
            <strong>${formatMoney(amountSar)}</strong>
          </div>
        </div>
      </article>`;
      })
      .join('');
  }

  function renderDossier() {
    const unit = getSelectedUnit();
    const mat = MATERIALS[state.selectedMaterial] || MATERIALS.travertine;
    els.dossierUnit.textContent = unit.title;
    els.dossierMaterial.textContent = mat.title;
    els.dossierPrice.textContent = formatMoney(unit.priceSar);
    els.dossierBooking.textContent = formatMoney(unit.priceSar * 0.1);
  }

  function refreshAll() {
    const minPriceSar = Math.min(...ESTATE_DATA.units.map((u) => u.priceSar));
    els.heroStartPrice.textContent = formatMoney(minPriceSar);
    renderResidenceTabs();
    renderSelectedResidence();
    renderMilestones();
    renderDossier();
  }

  function selectUnit(unitId) {
    state.selectedUnitId = unitId;
    state.activeRoomIdx = 0;
    els.milestoneUnitSelect.value = unitId;
    els.leadUnit.value = unitId;
    refreshAll();
  }

  function bindEvents() {
    els.menuBtn.addEventListener('click', () => {
      const isHidden = els.mobileDrawer.hidden;
      els.mobileDrawer.hidden = !isHidden;
      els.menuBtn.setAttribute('aria-expanded', String(isHidden));
    });

    els.mobileDrawer.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        els.mobileDrawer.hidden = true;
        els.menuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    els.currencySwitch.addEventListener('click', (e) => {
      const btn = e.target.closest('.curr-btn');
      if (!btn) return;
      state.currency = btn.dataset.curr;
      els.currencySwitch.querySelectorAll('.curr-btn').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      refreshAll();
    });

    els.spotlightThumbs.addEventListener('click', (e) => {
      const btn = e.target.closest('.thumb-btn');
      if (!btn) return;
      els.spotlightThumbs.querySelectorAll('.thumb-btn').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      els.heroSpotlightImg.src = btn.dataset.img;
      els.spotlightTitle.textContent = btn.dataset.title;
      els.spotlightCode.textContent = btn.dataset.code;
    });

    els.residenceTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.res-tab-btn');
      if (!btn) return;
      selectUnit(btn.dataset.unit);
    });

    els.blueprintCanvas.addEventListener('click', (e) => {
      const room = e.target.closest('.bp-room');
      if (!room) return;
      state.activeRoomIdx = Number(room.dataset.roomIdx || 0);
      renderBlueprint(getSelectedUnit());
    });

    els.materialTabs.addEventListener('click', (e) => {
      const tab = e.target.closest('.material-tab');
      if (!tab) return;
      state.selectedMaterial = tab.dataset.material;
      els.materialTabs.querySelectorAll('.material-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      const mat = MATERIALS[state.selectedMaterial] || MATERIALS.travertine;
      els.leadMaterial.value = mat.label;
      renderMaterials();
      renderDossier();
    });

    els.milestoneUnitSelect.addEventListener('change', () => {
      selectUnit(els.milestoneUnitSelect.value);
    });

    els.leadUnit.addEventListener('change', () => {
      selectUnit(els.leadUnit.value);
    });

    els.leadMaterial.addEventListener('change', () => {
      const matchKey = Object.keys(MATERIALS).find(
        (key) => MATERIALS[key].label === els.leadMaterial.value
      );
      if (matchKey) {
        state.selectedMaterial = matchKey;
        els.materialTabs.querySelectorAll('.material-tab').forEach((t) => {
          const active = t.dataset.material === matchKey;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderMaterials();
        renderDossier();
      }
    });

    els.masterplanSvgWrap.addEventListener('click', (e) => {
      const zone = e.target.closest('.mp-zone');
      if (!zone) return;
      const info = MASTERPLAN_ZONES[zone.dataset.zone];
      if (!info) return;
      els.masterplanSvgWrap.querySelectorAll('.mp-zone').forEach((z) => {
        z.classList.toggle('is-active', z === zone);
      });
      els.masterplanReadout.innerHTML = `<strong>${info.title}</strong><span>${info.desc}</span>`;
    });

    els.viewingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = els.leadName.value.trim();
      const phone = els.leadPhone.value.trim();

      if (!name || !phone) {
        els.formFeedback.textContent = 'يرجى إدخال الاسم الكامل ورقم الجوال لإرسال طلب المعاينة.';
        els.formFeedback.className = 'form-feedback is-error';
        return;
      }

      const unit = getSelectedUnit();
      const mat = MATERIALS[state.selectedMaterial] || MATERIALS.travertine;
      const rateCode = ESTATE_CONFIG.rates[state.currency].code;
      const dateStr = els.leadDate.value || 'مرن حسب التنسيق';
      const notes = els.leadNotes.value.trim() || 'لا توجد ملاحظات إضافية';

      const msgLines = [
        'طلب معاينة خاصة والكتيّب المعماري — أفق السحاب ريزيدنس',
        'المطور: ' + ESTATE_CONFIG.developerName,
        'الاسم: ' + name,
        'الجوال / واتساب: ' + phone,
        'نوع الطلب: ' + els.leadRequestType.value,
        'المدينة المفضّلة: ' + els.leadCity.value,
        'الوحدة المختارة: ' + unit.title,
        'السعر (' + rateCode + '): ' + formatMoney(unit.priceSar),
        'طابع الخامات: ' + mat.title,
        'خطة الدفعات: ' + ESTATE_CONFIG.planSummary + ' (دفعة الحجز 10%: ' + formatMoney(unit.priceSar * 0.1) + ')',
        'الموعد المقترح: ' + dateStr,
        'ملاحظات: ' + notes,
      ];

      const waUrl =
        'https://wa.me/' +
        ESTATE_CONFIG.whatsappNumber +
        '?text=' +
        encodeURIComponent(msgLines.join('\n'));

      els.formFeedback.textContent =
        'تم تجهيز ملف الطلب المعماري بنجاح، جاري فتح واتساب للتواصل مع المستشار العقاري.';
      els.formFeedback.className = 'form-feedback is-success';
      window.open(waUrl, '_blank', 'noopener');
    });
  }

  function init() {
    populateSelects();
    renderHeroAndStatic();
    renderMaterials();
    refreshAll();
    bindEvents();
  }

  init();
})();
