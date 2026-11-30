/* =========================================================
   app.js — دار نورة للعناية والتجميل والسبا (Daylight Pearl & Rose-Quartz)
   Using sanctuary.jpg, salon.jpg, skin.jpg, hair.jpg, nails-spa.jpg
   Friday Hours Correctly Restricted to 3:30 PM – 9:30 PM
   ========================================================= */
'use strict';

(function () {
  const CURRENCIES = {
    USD: { symbol: '$', rate: 1, prefix: true },
    SAR: { symbol: 'ر.س', rate: 3.75, prefix: false },
    YER: { symbol: 'ر.ي', rate: 535, prefix: false },
  };

  const RITUALS = [
    { id: 'skin-glow', cat: 'skin', badge: 'الأكثر طلباً', title: 'تنظيف البشرة العميق والهيدرافيشل الطبي', dur: '60 دقيقة', priceUsd: 55, img: '../assets/images/skin.jpg', desc: 'تنظيف مسام عميق وترطيب بمستخلصات مهدئة لإشراقة فورية وآمنة للبشرة الحساسة.' },
    { id: 'moroccan-bath', cat: 'nails', badge: 'الجناح الدافئ', title: 'الحمام المغربي الملكي والدلكة والأعشاب', dur: '75 دقيقة', priceUsd: 70, img: '../assets/images/sanctuary.jpg', desc: 'حمام بخار بالأعشاب الطبيعية والصابون المغربي وتقشير كامل وتنعيم في جناح مستقل تماماً.' },
    { id: 'hair-spa', cat: 'hair', badge: 'عناية الشعر', title: 'ترميم الشعر بالكيراتين الطبيعي وتصفيف السهرة', dur: '90 دقيقة', priceUsd: 78, img: '../assets/images/hair.jpg', desc: 'جلسة ترميم وتغذية عميقة مع تسريحة وسشوار ثابت للمناسبات.' },
    { id: 'nails-care', cat: 'nails', badge: 'أظافر وسبا', title: 'مانيكير وباديكير وسبا اليدين والقدمين', dur: '50 دقيقة', priceUsd: 35, img: '../assets/images/nails-spa.jpg', desc: 'عناية متكاملة بالأظافر بأدوات معقمة فردياً مع تقشير وتدليك مرطب وبرافين دافئ.' },
    { id: 'salon-styling', cat: 'hair', badge: 'استقبال ومرافقات', title: 'تسريحة مناسبات ومكياج سهرة ناعم', dur: '85 دقيقة', priceUsd: 95, img: '../assets/images/salon.jpg', desc: 'تنسيق متكامل لحفلات الخطوبة والزواجات مع ثبات يدوم طوال السهرة.' },
    { id: 'henna-hands', cat: 'nails', badge: 'تجهيز تقليدي', title: 'جلسة نقش حناء عرائسي وعناية متكاملة', dur: '65 دقيقة', priceUsd: 45, img: '../assets/images/nails-spa.jpg', desc: 'نقش حناء طبيعي متقن بالرسومات اليمنية والخليجية الراقية في جناح هادئ.' },
  ];

  const BRIDAL_TIERS = [
    {
      id: 'royal',
      name: 'الباقة الملكية الكاملة (7 أيام)',
      priceUsd: 360,
      steps: [
        { title: 'اليوم الأول — الحمام المغربي والدلكة', note: 'تجديد وتنقية في الجناح الدافئ الخاص' },
        { title: 'اليوم الثالث — هيدرافيشل وعناية البشرة', note: 'ترطيب عميق وتفتيح لطيف بدون تقشير قاسٍ' },
        { title: 'اليوم الخامس — سبا اليدين والقدمين والحناء', note: 'مانيكير وباديكير ونقش الحناء في خصوصية تامة' },
        { title: 'ليلة الزفاف — التجهيز الكامل في الجناح الخاص', note: 'تسريحة العروس والمكياج الفاخر مع مرافقة الضيافة' },
      ],
    },
    {
      id: 'classic',
      name: 'باقة العروس الكلاسيكية (3 أيام)',
      priceUsd: 245,
      steps: [
        { title: 'الحمام المغربي أو دلكة التجهيز', note: 'تجهيز متكامل في الجناح الدافئ' },
        { title: 'تنظيف البشرة العميق وسبا الأظافر', note: 'بشرة نضرة وأظافر مرتبة بمواد طبية آمنة' },
        { title: 'التصفيف والمكياج النهائي للعروس', note: 'أولوية قصوى في الجناح الخاص دون انتظار' },
      ],
    },
    {
      id: 'none',
      name: 'اختيار الجلسات المنفردة فقط',
      priceUsd: 0,
      steps: [
        { title: 'اقتصار الحجز على الجلسات المضافة من الكتالوج', note: 'يمكنك إضافة أو تعديل أي جلسة منفردة أعلاه' },
      ],
    },
  ];

  const DAYS = [
    { id: 'sat', label: 'السبت' },
    { id: 'sun', label: 'الأحد' },
    { id: 'mon', label: 'الإثنين' },
    { id: 'tue', label: 'الثلاثاء' },
    { id: 'wed', label: 'الأربعاء' },
    { id: 'thu', label: 'الخميس' },
    { id: 'fri', label: 'الجمعة (مساءً)' },
  ];

  const SLOTS = [
    { id: '1000', label: '10:00 ص', friOk: false },
    { id: '1130', label: '11:30 ص', friOk: false },
    { id: '1330', label: '01:30 م', friOk: false },
    { id: '1530', label: '03:30 م', friOk: true },
    { id: '1700', label: '05:00 م', friOk: true },
    { id: '1830', label: '06:30 م', friOk: true },
    { id: '2000', label: '08:00 م', friOk: true },
  ];

  const state = {
    curr: 'USD',
    cat: 'all',
    basketIds: ['skin-glow'],
    bridalId: 'classic',
    companions: 2,
    dayId: 'thu',
    slotId: '1700',
  };

  const el = (id) => document.getElementById(id);

  function fmt(usd, cKey = state.curr) {
    const c = CURRENCIES[cKey] || CURRENCIES.USD;
    const val = Math.round(usd * c.rate).toLocaleString('en-US');
    return c.prefix ? `${c.symbol}${val}` : `${val} ${c.symbol}`;
  }

  function renderRituals() {
    const grid = el('bnRitualsGrid');
    if (!grid) return;
    const list = state.cat === 'all' ? RITUALS : RITUALS.filter((r) => r.cat === state.cat);
    grid.innerHTML = list.map((r) => {
      const inB = state.basketIds.includes(r.id);
      return `
        <article class="ritual-card">
          <img src="${r.img}" alt="${r.title}" loading="lazy" />
          <div class="ritual-body">
            <div class="ritual-top">
              <span class="r-badge">${r.badge}</span>
              <span class="r-dur">${r.dur}</span>
            </div>
            <h3>${r.title}</h3>
            <p>${r.desc}</p>
            <div class="ritual-foot">
              <span class="r-price">${fmt(r.priceUsd)}</span>
              <button type="button" class="btn-add-ritual${inB ? ' is-in' : ''}" data-ritual-id="${r.id}">
                ${inB ? 'مضافة للسلة' : 'أضيفي للباقة'}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderBridal() {
    const tiersEl = el('bnBridalTiers');
    const stepsEl = el('bnBridalSteps');
    const tObj = BRIDAL_TIERS.find((t) => t.id === state.bridalId) || BRIDAL_TIERS[1];

    if (tiersEl) {
      tiersEl.innerHTML = BRIDAL_TIERS.map((t) => `
        <button type="button" class="t-btn${t.id === state.bridalId ? ' is-active' : ''}" data-tier-id="${t.id}" role="radio" aria-checked="${t.id === state.bridalId}">
          <strong>${t.name}</strong>
          <span>${t.priceUsd > 0 ? fmt(t.priceUsd) : 'حسب المختار'}</span>
        </button>
      `).join('');
    }
    if (stepsEl) {
      stepsEl.innerHTML = tObj.steps.map((st) => `
        <div class="tl-row">
          <strong>${st.title}</strong>
          <span>${st.note}</span>
        </div>
      `).join('');
    }
    if (el('compCountVal')) el('compCountVal').textContent = String(state.companions);

    const listEl = el('bnBasketItems');
    const selectedRituals = state.basketIds.map((id) => RITUALS.find((r) => r.id === id)).filter(Boolean);
    const compUsd = state.companions * 65;
    const ritualsUsd = selectedRituals.reduce((a, b) => a + b.priceUsd, 0);
    const totalUsd = tObj.priceUsd + ritualsUsd + compUsd;

    if (el('sumPackageTitle')) el('sumPackageTitle').textContent = tObj.id === 'none' ? 'الجلسات المختارة والمرافقات' : tObj.name;
    if (listEl) {
      const rows = [];
      if (tObj.priceUsd > 0) rows.push(`<li><span>${tObj.name}</span><strong class="num-font">${fmt(tObj.priceUsd)}</strong></li>`);
      selectedRituals.forEach((r) => rows.push(`<li><span>${r.title}</span><strong class="num-font">${fmt(r.priceUsd)}</strong></li>`));
      if (state.companions > 0) rows.push(`<li><span>تجهيز المرافقات (${state.companions})</span><strong class="num-font">${fmt(compUsd)}</strong></li>`);
      listEl.innerHTML = rows.length ? rows.join('') : '<li><span>لم يتم اختيار باقة أو جلسات بعد</span></li>';
    }
    if (el('sumBridalTotal')) el('sumBridalTotal').textContent = fmt(totalUsd);
    if (el('sumBridalCurr')) el('sumBridalCurr').textContent = `${fmt(totalUsd, 'USD')} · ${fmt(totalUsd, 'SAR')} · ${fmt(totalUsd, 'YER')}`;

    return { tName: tObj.name, rituals: selectedRituals, totalFmt: fmt(totalUsd) };
  }

  function renderSchedule() {
    const daysEl = el('bnDayPills');
    const slotsEl = el('bnSlotPills');
    const isFri = state.dayId === 'fri';
    const validSlots = SLOTS.filter((s) => !isFri || s.friOk);
    if (!validSlots.some((s) => s.id === state.slotId)) {
      state.slotId = validSlots[0].id;
    }

    if (daysEl) {
      daysEl.innerHTML = DAYS.map((d) => `
        <button type="button" class="d-pill${d.id === state.dayId ? ' is-active' : ''}" data-day-id="${d.id}">${d.label}</button>
      `).join('');
    }
    if (slotsEl) {
      slotsEl.innerHTML = validSlots.map((s) => `
        <button type="button" class="s-pill${s.id === state.slotId ? ' is-active' : ''}" data-slot-id="${s.id}">${s.label}</button>
      `).join('');
    }
  }

  function bindEvents() {
    el('bnCurrSwitch')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.c-btn');
      if (!btn) return;
      document.querySelectorAll('#bnCurrSwitch .c-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.curr = btn.dataset.curr || 'USD';
      renderRituals();
      renderBridal();
    });

    el('bnCatPills')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.cat-pill');
      if (!btn) return;
      document.querySelectorAll('#bnCatPills .cat-pill').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.cat = btn.dataset.cat || 'all';
      renderRituals();
    });

    el('bnRitualsGrid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ritual-id]');
      if (!btn) return;
      const id = btn.dataset.ritualId;
      if (state.basketIds.includes(id)) state.basketIds = state.basketIds.filter((x) => x !== id);
      else state.basketIds = [...state.basketIds, id];
      renderRituals();
      renderBridal();
    });

    el('bnBridalTiers')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tier-id]');
      if (!btn) return;
      state.bridalId = btn.dataset.tierId;
      renderBridal();
    });

    el('compDecBtn')?.addEventListener('click', () => {
      if (state.companions > 0) {
        state.companions -= 1;
        renderBridal();
      }
    });
    el('compIncBtn')?.addEventListener('click', () => {
      if (state.companions < 12) {
        state.companions += 1;
        renderBridal();
      }
    });

    el('bnDayPills')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-day-id]');
      if (!btn) return;
      state.dayId = btn.dataset.dayId;
      renderSchedule();
    });
    el('bnSlotPills')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-slot-id]');
      if (!btn) return;
      state.slotId = btn.dataset.slotId;
      renderSchedule();
    });

    const form = el('bnBookingForm');
    const feedback = el('bnFeedback');
    if (form && feedback) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (el('bnName')?.value || '').trim();
        const phone = (el('bnPhone')?.value || '').trim();
        const loc = el('bnLocationMode')?.value || '';
        const notes = (el('bnNotes')?.value || '').trim();
        if (!name || phone.replace(/\D/g, '').length < 7) {
          feedback.hidden = false;
          feedback.className = 'booking-feedback is-err';
          feedback.textContent = 'يرجى إدخال الاسم الكريم ورقم الجوال / الواتساب الصحيح.';
          return;
        }
        const sum = renderBridal();
        const dayObj = DAYS.find((d) => d.id === state.dayId) || DAYS[0];
        const slotObj = SLOTS.find((s) => s.id === state.slotId) || SLOTS[0];
        const msg = [
          'طلب حجز موعد — دار نورة للعناية والتجميل والسبا',
          `العميلة الكريمة: ${name}`,
          `الجوال: ${phone}`,
          `الموعد: ${dayObj.label} الساعة ${slotObj.label}`,
          `مكان التحضير: ${loc}`,
          `البرنامج المختار: ${sum.tName}`,
          `المرافقات: ${state.companions}`,
          sum.rituals.length ? `الجلسات الإضافية: ${sum.rituals.map((r) => r.title).join('، ')}` : '',
          `الإجمالي التقديري: ${sum.totalFmt}`,
          notes ? `ملاحظات: ${notes}` : '',
        ].filter(Boolean).join('\n');

        const waNum = typeof BEAUTY_CONFIG !== 'undefined' ? BEAUTY_CONFIG.whatsappNumber : '967782259937';
        const url = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
        feedback.hidden = false;
        feedback.className = 'booking-feedback is-ok';
        feedback.innerHTML = `تم تجهيز الحجز باسم <strong>${name}</strong>. <a href="${url}" target="_blank" rel="noopener" style="text-decoration:underline;">اضغطي هنا لإرساله عبر واتساب دار نورة</a>`;
      });
    }

    const menuBtn = el('bnMenuBtn');
    const drawer = el('bnMobileDrawer');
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
    renderRituals();
    renderBridal();
    renderSchedule();
    bindEvents();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
