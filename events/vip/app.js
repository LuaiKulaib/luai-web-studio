/* =========================================================
   app.js — قاعة الفخامة الملكية (Pearl Ivory & Botanical Rose Editorial)
   Using kosha-stage.jpg, floral-arch.jpg, hall.jpg, banquet.jpg, buffet.jpg cleanly
   ========================================================= */
'use strict';

(function () {
  const CURRENCIES = {
    USD: { symbol: '$', rate: 1, prefix: true },
    SAR: { symbol: 'ر.س', rate: 3.75, prefix: false },
    YER: { symbol: 'ر.ي', rate: 535, prefix: false },
  };

  const KOSHA_THEMES = [
    {
      id: 'floral-stage',
      name: 'كوشة الورد الجوري والإضاءة المخملية',
      sub: 'خلفية أزهار بيضاء وشموع وممر زفة مضاء',
      priceUsd: 620,
      img: '../assets/images/kosha-stage.jpg',
      swatches: [
        { name: 'أبيض لؤلؤي', hex: '#FDF9F6' },
        { name: 'شامبين دافئ', hex: '#D8B384' },
        { name: 'وردي خفيف', hex: '#E4B8C4' },
      ],
      specs: [
        'منصة عروسين بتصميم متدرج وزهور طبيعية كثيفة',
        'إضاءة مسرحية دافئة Follow Spot لمسار الزفة',
        'شمعدانات كريستال وطاولات استقبال رئيسية متناسقة',
      ],
    },
    {
      id: 'garden-arch',
      name: 'قوس البوابة النباتية والاستقبال',
      sub: 'مثالي للخطوبة والملكة والحدائق المفتوحة',
      priceUsd: 460,
      img: '../assets/images/floral-arch.jpg',
      swatches: [
        { name: 'أخضر نباتي', hex: '#5D7A62' },
        { name: 'وردي رومانسي', hex: '#D985A7' },
        { name: 'عاجي حريري', hex: '#FAF5F0' },
      ],
      specs: [
        'قوس أزهار متكامل لمنطقة الاستقبال والتصوير التذكاري',
        'تنسيق باقات طاولات الضيوف بألوان متناغمة',
        'لوحة ترحيب خطية مذهبة عند مدخل الجناح',
      ],
    },
    {
      id: 'classic-hall',
      name: 'كلاسيك القاعات الملكية الفندقية',
      sub: 'موائد فندقية متكاملة وكوشة هندسية معاصرة',
      priceUsd: 540,
      img: '../assets/images/hall.jpg',
      swatches: [
        { name: 'أرجواني ملكي', hex: '#4A152C' },
        { name: 'خشبي دافئ', hex: '#9E6B43' },
        { name: 'لؤلؤي صافي', hex: '#FFFFFF' },
      ],
      specs: [
        'تنسيق كلاسيكي متماثل يناسب الصالات الكبرى حتى 600 ضيف',
        'تغطية صوتية نقية وشاشات عرض متصلة بالتصوير',
        'مفارش فندقية مطابقة لهوية الحفل',
      ],
    },
  ];

  const BUFFET_TIERS = [
    { id: 'yemeni-royal', name: 'بوفيه المأدبة اليمنية والخليجية الأصيلة', desc: 'أطباق رئيسية فندقية، مقبلات، حلويات شرقية، وقهوة عربية', rateUsd: 16 },
    { id: 'grand-hotel', name: 'البوفيه الفندقي الدولي المتكامل', desc: 'مشويات بحرية وبرية، سلطات باردة، محطة حلويات طازجة', rateUsd: 24 },
    { id: 'tea-reception', name: 'ضيافة الاستقبال والشاي والقهوة والمعجنات', desc: 'مناسب لحفلات التخرج والملكة والمقيل المختصر', rateUsd: 9 },
  ];

  const HALL_BASE_USD = {
    'royal-hall': 1850,
    'jasmine-hall': 980,
  };

  const state = {
    curr: 'USD',
    koshaId: 'floral-stage',
    wing: 'women',
    hallId: 'royal-hall',
    shift: 'السهرة المسائية (4:30 م – 11:30 م)',
    guests: 300,
    buffetId: 'yemeni-royal',
  };

  const el = (id) => document.getElementById(id);

  function fmt(usd, cKey = state.curr) {
    const c = CURRENCIES[cKey] || CURRENCIES.USD;
    const val = Math.round(usd * c.rate).toLocaleString('en-US');
    return c.prefix ? `${c.symbol}${val}` : `${val} ${c.symbol}`;
  }

  function renderHeroAndHalls() {
    if (typeof EVENTS_DATA === 'undefined') return;
    const strip = el('evStatsStrip');
    if (strip && Array.isArray(EVENTS_DATA.stats)) {
      strip.innerHTML = EVENTS_DATA.stats.map((s) => `
        <div class="h-stat">
          <strong class="num-font">${s.value}</strong>
          <span>${s.label}</span>
        </div>
      `).join('');
    }

    const hallsGrid = el('evHallsGrid');
    const checkSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
    if (hallsGrid && Array.isArray(EVENTS_DATA.halls)) {
      hallsGrid.innerHTML = EVENTS_DATA.halls.map((h) => {
        const img = h.image.startsWith('../') ? h.image : '../' + h.image;
        return `
          <article class="hall-card">
            <img src="${img}" alt="${h.title}" loading="lazy" />
            <div class="hall-body">
              <span class="hall-badge">${h.badge}</span>
              <h3>${h.title}</h3>
              <div class="hall-cap">${h.capacity}</div>
              <p>${h.desc}</p>
              <ul class="hall-features">${(h.features || []).map((f) => `<li>${checkSvg}<span>${f}</span></li>`).join('')}</ul>
            </div>
          </article>
        `;
      }).join('');
    }

    const perksWrap = el('evPerksList');
    if (perksWrap && Array.isArray(EVENTS_DATA.perks)) {
      perksWrap.innerHTML = EVENTS_DATA.perks.map((p) => `
        <div class="perk-item">
          <strong>${p.title}</strong>
          <span>${p.desc}</span>
        </div>
      `).join('');
    }
  }

  function renderKosha() {
    const selCol = el('evKoshaThemes');
    const prevCol = el('evKoshaPreview');
    if (selCol) {
      selCol.innerHTML = KOSHA_THEMES.map((k) => `
        <button type="button" class="k-theme-btn${k.id === state.koshaId ? ' is-active' : ''}" data-kosha-id="${k.id}">
          <div>
            <strong>${k.name}</strong>
            <span>${k.sub}</span>
          </div>
          <span class="k-price">${fmt(k.priceUsd)}</span>
        </button>
      `).join('');
    }
    if (prevCol) {
      const k = KOSHA_THEMES.find((x) => x.id === state.koshaId) || KOSHA_THEMES[0];
      prevCol.innerHTML = `
        <img src="${k.img}" alt="${k.name}" loading="lazy" />
        <div class="kosha-preview-body">
          <h3>${k.name}</h3>
          <p>${k.sub}</p>
          <div class="swatch-row">
            ${k.swatches.map((s) => `<span class="swatch-chip"><i class="swatch-dot" style="background:${s.hex};"></i>${s.name}</span>`).join('')}
          </div>
          <ul class="k-specs-list">${k.specs.map((sp) => `<li>${sp}</li>`).join('')}</ul>
        </div>
      `;
    }
  }

  function renderBuffets() {
    const wrap = el('evBuffetOptions');
    if (!wrap) return;
    wrap.innerHTML = BUFFET_TIERS.map((b) => `
      <button type="button" class="b-opt${b.id === state.buffetId ? ' is-active' : ''}" data-buffet-id="${b.id}">
        <div>
          <strong>${b.name}</strong>
          <span>${b.desc}</span>
        </div>
        <span class="b-rate">${fmt(b.rateUsd)} / ضيف</span>
      </button>
    `).join('');
  }

  function updateSummary() {
    const tables = Math.ceil(state.guests / 10);
    if (el('evGuestCount')) el('evGuestCount').textContent = String(state.guests);
    if (el('evTableCount')) el('evTableCount').textContent = String(tables);

    const kObj = KOSHA_THEMES.find((k) => k.id === state.koshaId) || KOSHA_THEMES[0];
    const bObj = BUFFET_TIERS.find((b) => b.id === state.buffetId) || BUFFET_TIERS[0];
    const baseHall = HALL_BASE_USD[state.hallId] || 1850;
    const wingFactor = state.wing === 'both' ? 1.55 : 1;
    const totalUsd = Math.round(baseHall * wingFactor + kObj.priceUsd + state.guests * bObj.rateUsd);
    const depositUsd = Math.round(totalUsd * 0.3);

    const wingLabel = state.wing === 'women' ? 'جناح النساء (خصوصية ومنع تصوير)' : state.wing === 'men' ? 'جناح الرجال والمقيل' : 'القاعتان معاً (نساء + رجال)';
    const hallLabel = state.hallId === 'royal-hall' ? 'القاعة الملكية الكبرى' : 'قاعة الياسمين';

    if (el('sumVenueTitle')) el('sumVenueTitle').textContent = hallLabel;
    if (el('sumWing')) el('sumWing').textContent = wingLabel;
    if (el('sumShiftGuests')) el('sumShiftGuests').textContent = `${state.guests} ضيف (${tables} طاولة) · ${state.shift}`;
    if (el('sumKoshaName')) el('sumKoshaName').textContent = kObj.name;
    if (el('sumBuffetName')) el('sumBuffetName').textContent = bObj.name;
    if (el('sumTotalMoney')) el('sumTotalMoney').textContent = fmt(totalUsd, state.curr);
    if (el('sumDepositMoney')) el('sumDepositMoney').textContent = `عربون الحجز (30%): ${fmt(depositUsd, state.curr)}`;
    if (el('sumAllCurrs')) el('sumAllCurrs').textContent = `${fmt(totalUsd, 'USD')}  ·  ${fmt(totalUsd, 'SAR')}  ·  ${fmt(totalUsd, 'YER')}`;

    return { hallLabel, wingLabel, tables, kName: kObj.name, bName: bObj.name, totalFmt: fmt(totalUsd, state.curr) };
  }

  function bindEvents() {
    el('evCurrSwitch')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.c-btn');
      if (!btn) return;
      document.querySelectorAll('#evCurrSwitch .c-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.curr = btn.dataset.curr || 'USD';
      renderKosha();
      renderBuffets();
      updateSummary();
    });

    el('evKoshaThemes')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-kosha-id]');
      if (!btn) return;
      state.koshaId = btn.dataset.koshaId;
      renderKosha();
      updateSummary();
    });

    el('evWingSwitch')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.w-btn');
      if (!btn) return;
      document.querySelectorAll('#evWingSwitch .w-btn').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      state.wing = btn.dataset.wing || 'women';
      updateSummary();
    });

    el('evHallSelect')?.addEventListener('change', (e) => {
      state.hallId = e.target.value;
      updateSummary();
    });

    el('evShiftSelect')?.addEventListener('change', (e) => {
      state.shift = e.target.value;
      updateSummary();
    });

    el('evGuestSlider')?.addEventListener('input', (e) => {
      state.guests = Number(e.target.value);
      updateSummary();
    });

    el('evBuffetOptions')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-buffet-id]');
      if (!btn) return;
      state.buffetId = btn.dataset.buffetId;
      renderBuffets();
      updateSummary();
    });

    const form = el('evBookingForm');
    const feedback = el('evFeedback');
    if (form && feedback) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (el('evClientName')?.value || '').trim();
        const phone = (el('evClientPhone')?.value || '').trim();
        const type = el('evType')?.value || 'حفل زفاف';
        const dt = el('evDate')?.value || '';
        const notes = (el('evNotes')?.value || '').trim();
        if (!name || phone.replace(/\D/g, '').length < 7 || !dt) {
          feedback.hidden = false;
          feedback.className = 'booking-feedback is-err';
          feedback.textContent = 'يرجى إدخال الاسم، رقم الهاتف الصحيح، وتاريخ المناسبة المقترح.';
          return;
        }
        const sum = updateSummary();
        const msg = [
          'طلب حجز ومعاينة — قاعة الفخامة الملكية',
          `العميل / الجهة: ${name}`,
          `الهاتف: ${phone}`,
          `المناسبة: ${type} (${dt})`,
          `الجناح والفترة: ${sum.wingLabel} · ${state.shift}`,
          `القاعة: ${sum.hallLabel}`,
          `الضيوف والطاولات: ${state.guests} ضيف (${sum.tables} طاولة)`,
          `الكوشة المختارة: ${sum.kName}`,
          `الضيافة والبوفيه: ${sum.bName}`,
          `التقدير الإجمالي: ${sum.totalFmt}`,
          notes ? `ملاحظات: ${notes}` : '',
        ].filter(Boolean).join('\n');
        const waNum = typeof EVENTS_CONFIG !== 'undefined' ? EVENTS_CONFIG.whatsappNumber : '967782259937';
        const url = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
        feedback.hidden = false;
        feedback.className = 'booking-feedback is-ok';
        feedback.innerHTML = `تم إعداد ملف المناسبة باسم <strong>${name}</strong>. <a href="${url}" target="_blank" rel="noopener" style="text-decoration:underline;">اضغط هنا لإرساله عبر واتساب التنسيق</a>`;
      });
    }

    const menuBtn = el('evMenuBtn');
    const drawer = el('evMobileDrawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', () => {
        const open = drawer.hasAttribute('hidden');
        if (open) drawer.removeAttribute('hidden');
        else drawer.setAttribute('hidden', '');
        menuBtn.setAttribute('aria-expanded', String(open));
      });
      drawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          drawer.setAttribute('hidden', '');
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  function init() {
    renderHeroAndHalls();
    renderKosha();
    renderBuffets();
    updateSummary();
    bindEvents();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
