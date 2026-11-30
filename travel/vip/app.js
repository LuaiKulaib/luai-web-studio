/* =========================================================
   app.js — الصفوة للسفريات والسياحة والعمرة (Warm Sanctuary Limestone)
   Clean Arabic Pluralization, Accurate 14-Day Land vs 10-Night Air Modes, Sana'a vs Aden YER
   ========================================================= */
'use strict';

(function () {
  const CURRENCIES = {
    USD: { code: 'USD', label: 'دولار أمريكي', rate: 1, prefix: '$', suffix: '', note: 'التسعير الأساسي بالدولار الأمريكي' },
    SAR: { code: 'SAR', label: 'ريال سعودي', rate: 3.75, prefix: '', suffix: ' ر.س', note: 'التسعير الرسمي بالريال السعودي' },
    YER_SAN: { code: 'YER_SAN', label: 'ريال صنعاء', rate: 535, prefix: '', suffix: ' ر.ي (صنعاء)', note: 'تسوية منطقة صنعاء المعيارية (535 ر.ي / دولار)' },
    YER_ADN: { code: 'YER_ADN', label: 'ريال عدن', rate: 2050, prefix: '', suffix: ' ر.ي (عدن)', note: 'سعر الصرف الجاري لمنطقة عدن (تحدّث عند التثبيت)' },
  };

  const PROG_META = {
    'umrah-air': { baseUsd: 980, mode: 'air-10', hotel: 'central' },
    'umrah-land': { baseUsd: 440, mode: 'land-14', hotel: 'shuttle' },
    'flights-visas': { baseUsd: 390, mode: 'air-10', hotel: 'central' },
    'family-tour': { baseUsd: 1150, mode: 'tour-7', hotel: 'front' },
  };

  const HOTELS = [
    {
      id: 'front',
      name: 'الصف الأول المطل على الساحة',
      sub: '0 – 150 متر من باب الحرم المكي',
      img: '../assets/images/makkah.jpg',
      makkah: 'أبراج وقف الملك عبدالعزيز / سويس أوتيل / فيرمونت',
      madinah: 'المنطقة المركزية الشمالية الملاصقة للمسجد النبوي',
      walk: 'دقيقتان مشياً (مناسب جداً لكبار السن)',
      board: 'إفطار بوفيه يومي + تنسيق الكراسي المتحركة',
      addUsd: 460,
    },
    {
      id: 'central',
      name: 'المنطقة المركزية القريبة',
      sub: '250 – 450 متر مشياً مريحاً',
      img: '../assets/images/madinah.jpg',
      makkah: 'فنادق إعمار الكبرى وأجياد السد المعتمدة (4 و5 نجوم)',
      madinah: 'الجهة الجنوبية أو الشرقية بالمنطقة المركزية',
      walk: '5 – 7 دقائق سيراً على الأقدام عبر ممرات مكيّفة',
      board: 'إفطار صباحي + مشرف مرافق للمجموعة',
      addUsd: 160,
    },
    {
      id: 'shuttle',
      name: 'الفنادق الاقتصادية بالتوصيل المستمر',
      sub: 'باصات ترددية مجانية على مدار الساعة',
      img: '../assets/images/hotel.jpg',
      makkah: 'فنادق الششة والعزيزية المجهزة للرحلات الجماعية والبريّة',
      madinah: 'فنادق مريحة مع مواصلات مباشرة للصلاة',
      walk: 'توصيل بالباص المكيّف كل 10 دقائق مباشرة لباب الساحة',
      board: 'سكن عائلي هادئ بأفضل قيمة اقتصادية',
      addUsd: 0,
    },
  ];

  const VISAS = {
    umrah: [
      { title: 'جواز سفر ساري لمدة 6 أشهر على الأقل', desc: 'مع صفحتين فارغتين واضحتين وخلو الجواز من أي تلف.' },
      { title: 'صورتان شخصيتان حديثتان بخلفية بيضاء', desc: 'بمقاس 4x6 مطابقة لإجراءات نظام التأشيرات.' },
      { title: 'تطعيم الحمى الشوكية والتطعيمات المعتمدة', desc: 'شهادة صحية سارية قبل موعد الرحلة بوقت كافٍ.' },
    ],
    work: [
      { title: 'تفويض إلكتروني وتعاقد مصدّق من جهة العمل', desc: 'يربط عبر مكتب الصفوة لاستكمال المعاملة في القسم القنصلي.' },
      { title: 'فحص طبي معتمد (جامكا / وافد) لائق صحياً', desc: 'صادر من المراكز المخولة والمربوطة إلكترونياً.' },
      { title: 'صحيفة خلو سوابق / بصمة معتمدة', desc: 'حديثة الإصدار ومطابقة لاسم المسافر كما يظهر في الجواز.' },
      { title: 'جواز سفر ساري لمدة عام كامل على الأقل', desc: 'لتسهيل استكمال إجراءات الإقامة بعد الوصول.' },
    ],
    visit: [
      { title: 'صورة ملونة عالية الدقة لصفحة البيانات في الجواز', desc: 'بصلاحية لا تقل عن 6 أشهر من تاريخ السفر المقترح.' },
      { title: 'دعوة أو حجز فندقي وتذكرة طيران ذهاب وعودة', desc: 'نوفّرها مؤكدة تلقائياً ضمن حجز باقتك السياحية.' },
      { title: 'مستند الزيارة العائلية أو وثيقة التأمين الصحي', desc: 'حسب نوع التأشيرة (زيارة عائلية، سياحية دبي/إسطنبول).' },
    ],
  };

  const state = {
    curr: 'USD',
    cat: 'all',
    selectedProgId: 'umrah-air',
    hotelId: 'front',
    roomType: 'quad',
    mode: 'air-10',
    adults: 2,
    children: 0,
    rooms: 1,
    visaTab: 'umrah',
  };

  const el = (id) => document.getElementById(id);

  function fmt(usd, currKey = state.curr) {
    const c = CURRENCIES[currKey] || CURRENCIES.USD;
    const val = Math.round(usd * c.rate).toLocaleString('en-US');
    return `${c.prefix}${val}${c.suffix}`;
  }

  function pluralAr(count, one, two, many) {
    if (count === 1) return one;
    if (count === 2) return two;
    return `${count} ${many}`;
  }

  function renderMetrics() {
    const wrap = el('trHeroMetrics');
    if (!wrap || typeof TRAVEL_DATA === 'undefined' || !Array.isArray(TRAVEL_DATA.stats)) return;
    wrap.innerHTML = TRAVEL_DATA.stats.map((s) => `
      <div class="h-metric">
        <strong class="num-font">${s.value}</strong>
        <span>${s.label}</span>
      </div>
    `).join('');
  }

  function renderPrograms() {
    const grid = el('trProgramsGrid');
    const sel = el('plProgram');
    if (typeof TRAVEL_DATA === 'undefined' || !Array.isArray(TRAVEL_DATA.packages)) return;

    if (sel && !sel.options.length) {
      sel.innerHTML = TRAVEL_DATA.packages.map((p) => `<option value="${p.id}">${p.title}</option>`).join('');
      sel.value = state.selectedProgId;
    }

    if (!grid) return;
    const list = state.cat === 'all' ? TRAVEL_DATA.packages : TRAVEL_DATA.packages.filter((p) => p.cat === state.cat);
    grid.innerHTML = list.map((p) => {
      const meta = PROG_META[p.id] || { baseUsd: 750 };
      const img = p.image.startsWith('../') ? p.image : '../' + p.image;
      return `
        <article class="prog-card">
          <img src="${img}" alt="${p.title}" loading="lazy" />
          <div class="prog-body">
            <span class="prog-badge">${p.badge}</span>
            <h3>${p.title}</h3>
            <div class="prog-meta">${p.meta}</div>
            <p>${p.desc}</p>
            <div class="prog-foot">
              <span class="prog-price">من ${fmt(meta.baseUsd)}</span>
              <button type="button" class="btn-pick-prog" data-prog-id="${p.id}">تحديد بالحاسبة</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderHotels() {
    const tabsWrap = el('trHotelTabs');
    const panelWrap = el('trHotelPanel');
    if (tabsWrap) {
      tabsWrap.innerHTML = HOTELS.map((h) => `
        <button type="button" class="h-tab${h.id === state.hotelId ? ' is-active' : ''}" data-hotel-id="${h.id}" role="tab" aria-selected="${h.id === state.hotelId}">
          <strong>${h.name}</strong>
          <span>${h.sub}</span>
        </button>
      `).join('');
    }
    if (panelWrap) {
      const h = HOTELS.find((x) => x.id === state.hotelId) || HOTELS[0];
      panelWrap.innerHTML = `
        <img src="${h.img}" alt="${h.name}" loading="lazy" />
        <div>
          <h3>${h.name}</h3>
          <p style="font-size:0.89rem;color:#4F605A;margin-top:0.2rem;">${h.walk}</p>
          <div class="hotel-specs-grid">
            <div class="h-spec"><span>فنادق مكة المكرمة</span><strong>${h.makkah}</strong></div>
            <div class="h-spec"><span>فنادق المدينة المنورة</span><strong>${h.madinah}</strong></div>
            <div class="h-spec"><span>الوجبات والخدمة</span><strong>${h.board}</strong></div>
            <div class="h-spec"><span>الفرق التقديري للفرد</span><strong class="num-font">${h.addUsd > 0 ? '+' + fmt(h.addUsd) : 'ضمن السعر الأساسي'}</strong></div>
          </div>
        </div>
      `;
    }
  }

  function updatePlanner() {
    const progs = typeof TRAVEL_DATA !== 'undefined' && Array.isArray(TRAVEL_DATA.packages) ? TRAVEL_DATA.packages : [];
    const prog = progs.find((p) => p.id === state.selectedProgId) || progs[0] || { title: 'باقة العمرة المميّزة' };
    const base = (PROG_META[state.selectedProgId] && PROG_META[state.selectedProgId].baseUsd) || 980;
    const hObj = HOTELS.find((h) => h.id === state.hotelId) || HOTELS[0];

    const modeAdd = state.mode === 'land-14' ? -Math.min(base - 440, 220) : (state.mode === 'tour-7' ? 120 : 0);
    const roomFactor = state.roomType === 'double' ? 1.2 : state.roomType === 'suite' ? 1.45 : state.roomType === 'triple' ? 1.08 : 1;
    const adultUnit = Math.max(380, Math.round((base + modeAdd + hObj.addUsd * 0.45) * roomFactor));
    const childUnit = Math.round(adultUnit * 0.62);
    const addons = (el('addAirport')?.checked ? 75 : 0) + (el('addZiyarat')?.checked ? 45 : 0);

    const totalUsd = Math.round(adultUnit * state.adults + childUnit * state.children + addons);

    const adultsStr = pluralAr(state.adults, 'بالغ واحد', 'بالغان', 'بالغين');
    const childStr = state.children > 0 ? ` + ${pluralAr(state.children, 'طفل واحد', 'طفلان', 'أطفال')}` : '';
    const roomsStr = state.roomType === 'suite'
      ? pluralAr(state.rooms, 'جناح عائلي واحد', 'جناحان عائليان', 'أجنحة عائلية')
      : pluralAr(state.rooms, 'غرفة واحدة', 'غرفتان', 'غرف');
    const daysStr = state.mode === 'land-14' ? 'رحلة بريّة 14 يوماً' : state.mode === 'tour-7' ? 'برنامج 7 ليالٍ' : 'طيران مباشر 10 ليالٍ';

    if (el('cntAdults')) el('cntAdults').textContent = String(state.adults);
    if (el('cntChildren')) el('cntChildren').textContent = String(state.children);
    if (el('cntRooms')) el('cntRooms').textContent = String(state.rooms);
    if (el('sumProgramName')) el('sumProgramName').textContent = prog.title;
    if (el('sumDetailsLine')) el('sumDetailsLine').textContent = `${adultsStr}${childStr} · ${roomsStr} · ${daysStr}`;
    if (el('sumMainTotal')) el('sumMainTotal').textContent = fmt(totalUsd, state.curr);
    if (el('sumRegionNote')) el('sumRegionNote').textContent = CURRENCIES[state.curr].note;
    if (el('sumFxLine')) el('sumFxLine').textContent = `${fmt(totalUsd, 'USD')}  ·  ${fmt(totalUsd, 'SAR')}  ·  ${fmt(totalUsd, 'YER_SAN')}`;

    return { progTitle: prog.title, summaryLine: `${adultsStr}${childStr} · ${roomsStr} · ${daysStr}`, totalStr: fmt(totalUsd, state.curr) };
  }

  function renderVisaChecklist() {
    const wrap = el('trVisaChecklist');
    if (!wrap) return;
    const list = VISAS[state.visaTab] || VISAS.umrah;
    wrap.innerHTML = list.map((item) => `
      <label class="visa-item">
        <input type="checkbox" checked />
        <div>
          <strong>${item.title}</strong>
          <span>${item.desc}</span>
        </div>
      </label>
    `).join('');
  }

  function bindEvents() {
    el('trCurrSwitch')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.c-btn');
      if (!btn) return;
      document.querySelectorAll('#trCurrSwitch .c-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.curr = btn.dataset.curr || 'USD';
      renderPrograms();
      renderHotels();
      updatePlanner();
    });

    el('trProgramFilters')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.f-pill');
      if (!btn) return;
      document.querySelectorAll('#trProgramFilters .f-pill').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.cat = btn.dataset.cat || 'all';
      renderPrograms();
    });

    el('trProgramsGrid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-prog-id]');
      if (!btn) return;
      state.selectedProgId = btn.dataset.progId;
      const meta = PROG_META[state.selectedProgId];
      if (meta) {
        state.mode = meta.mode;
        state.hotelId = meta.hotel;
      }
      if (el('plProgram')) el('plProgram').value = state.selectedProgId;
      if (el('plTravelMode')) el('plTravelMode').value = state.mode;
      if (el('plHotelTier')) el('plHotelTier').value = state.hotelId;
      renderHotels();
      updatePlanner();
      el('trip-planner')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    el('trHotelTabs')?.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-hotel-id]');
      if (!tab) return;
      state.hotelId = tab.dataset.hotelId;
      if (el('plHotelTier')) el('plHotelTier').value = state.hotelId;
      renderHotels();
      updatePlanner();
    });

    el('plProgram')?.addEventListener('change', (e) => {
      state.selectedProgId = e.target.value;
      const meta = PROG_META[state.selectedProgId];
      if (meta) {
        state.mode = meta.mode;
        if (el('plTravelMode')) el('plTravelMode').value = state.mode;
      }
      updatePlanner();
    });

    el('plTravelMode')?.addEventListener('change', (e) => {
      state.mode = e.target.value;
      updatePlanner();
    });

    el('plHotelTier')?.addEventListener('change', (e) => {
      state.hotelId = e.target.value;
      renderHotels();
      updatePlanner();
    });

    el('plRoomType')?.addEventListener('change', (e) => {
      state.roomType = e.target.value;
      updatePlanner();
    });

    document.querySelectorAll('[data-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.step;
        const dir = Number(btn.dataset.dir);
        if (key === 'adults') state.adults = Math.min(20, Math.max(1, state.adults + dir));
        if (key === 'children') state.children = Math.min(15, Math.max(0, state.children + dir));
        if (key === 'rooms') state.rooms = Math.min(10, Math.max(1, state.rooms + dir));
        updatePlanner();
      });
    });

    el('addAirport')?.addEventListener('change', updatePlanner);
    el('addZiyarat')?.addEventListener('change', updatePlanner);

    el('trVisaTabs')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.v-tab');
      if (!btn) return;
      document.querySelectorAll('#trVisaTabs .v-tab').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      state.visaTab = btn.dataset.vtype || 'umrah';
      renderVisaChecklist();
    });

    const form = el('trBookingForm');
    const feedback = el('bkFeedback');
    if (form && feedback) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (el('bkName')?.value || '').trim();
        const phone = (el('bkPhone')?.value || '').trim();
        const dep = el('bkDeparture')?.value || 'صنعاء';
        const dt = el('bkDate')?.value || 'مرن / أقرب موعد';
        const notes = (el('bkNotes')?.value || '').trim();
        if (!name || phone.replace(/\D/g, '').length < 7) {
          feedback.hidden = false;
          feedback.className = 'booking-feedback is-err';
          feedback.textContent = 'يرجى كتابة الاسم الكامل للمسافر ورقم الهاتف / الواتساب الصحيح.';
          return;
        }
        const p = updatePlanner();
        const msg = [
          'طلب حجز رحلة — الصفوة للسفريات والسياحة والعمرة',
          `المسافر الرئيسي: ${name}`,
          `الهاتف: ${phone}`,
          `مدينة الانطلاق: ${dep}`,
          `تاريخ السفر المقترح: ${dt}`,
          `البرنامج: ${p.progTitle}`,
          `التكوين والمدة: ${p.summaryLine}`,
          `التكلفة التقديرية (${CURRENCIES[state.curr].label}): ${p.totalStr}`,
          notes ? `ملاحظات خاصة: ${notes}` : '',
        ].filter(Boolean).join('\n');

        const waNum = typeof TRAVEL_CONFIG !== 'undefined' ? TRAVEL_CONFIG.whatsappNumber : '967782259937';
        const url = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
        feedback.hidden = false;
        feedback.className = 'booking-feedback is-ok';
        feedback.innerHTML = `تم إعداد طلب الحجز لـ <strong>${name}</strong>. <a href="${url}" target="_blank" rel="noopener" style="text-decoration:underline;">اضغط هنا لإرساله عبر واتساب</a>`;
      });
    }

    const menuBtn = el('trMenuBtn');
    const drawer = el('trMobileDrawer');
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
    renderMetrics();
    renderPrograms();
    renderHotels();
    updatePlanner();
    renderVisaChecklist();
    bindEvents();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
