/* =========================================================
   app.js — عيادة ابتسامة — استوديو طب وتجميل الأسنان (صنعاء)
   Swiss Clinical Silk & Smile Studio
   Interactive Consultation Studio, 5-Photo Diagnostics Suite,
   Medical Team & Morning/Evening Appointment Slot Scheduler
   ========================================================= */
'use strict';

(function initSmileStudio() {
  const CFG = typeof DENTAL_CONFIG !== 'undefined' ? DENTAL_CONFIG : {
    whatsappNumber: '967782259937',
    clinicName: 'عيادة ابتسامة',
    tagline: 'عيادة أسنان متخصصة — صنعاء',
    phone: '0782259937',
  };

  const DATA = typeof DENTAL_DATA !== 'undefined' ? DENTAL_DATA : {
    stats: [],
    services: [],
    doctors: [],
    steps: [],
    faqs: [],
  };

  const CURRENCIES = {
    USD: { code: 'USD', symbol: '$', rate: 1 },
    SAR: { code: 'SAR', symbol: 'ر.س', rate: 3.75 },
    YER: { code: 'YER', symbol: 'ر.ي', rate: 535 },
  };

  const CLEANING_FEE_USD = 35;

  const PROCEDURES = {
    'emax-veneers': {
      id: 'emax-veneers',
      title: 'قشور E.max السويسرية',
      subtitle: 'تصميم رقمي وقشور خزفية فائقة الشفافية',
      mode: 'unit',
      unitLabel: '2. حدد عدد الأسنان / القشور',
      unitSingle: 'قشرة',
      unitDual: 'قشرتان',
      unitPlural: 'قشور',
      unitPriceUsd: 240,
      minUnits: 2,
      maxUnits: 20,
      defaultUnits: 8,
      ticks: ['2', '6', '10', '14', '20'],
      recommendedDoctor: 1,
      warranty: 'ضمان المتابعة الدورية المعتمدة على قشور E.max السويسرية',
      contextForCount: count => {
        if (count <= 4) return `تجميل الأسنان الأمامية بدقة لونية طبيعية (${count} قشور E.max).`;
        if (count <= 10) return `تغطية الفك العلوي الكامل لابتسامة متناسقة (${count} قشور E.max).`;
        return `تصميم شامل لابتسامة الفكين العلوي والسفلي (${count} قشرة E.max).`;
      },
      durationForCount: count => (count <= 6 ? '4 – 5 أيام' : count <= 12 ? '5 – 6 أيام' : '7 أيام'),
      timelineForCount: count => {
        const daysText = count <= 6 ? '4 – 5' : count <= 12 ? '5 – 6' : '7';
        return [
          { badge: 'الزيارة 1', text: 'فحص شامل + أشعة 3D CBCT مجانية + تصميم رقمي لخط الابتسامة.' },
          { badge: 'الزيارة 2', text: `تجربة القالب التجميلي المؤقت واعتماد الدرجة اللونية وتصنيع ${count} قشرة في المختبر.` },
          { badge: `خلال ${daysText} أيام`, text: 'التثبيت النهائي، ضبط الإطباق المريح، وجدولة المتابعة الدورية.' },
        ];
      },
    },
    'laser-whitening': {
      id: 'laser-whitening',
      title: 'تبييض الأسنان بالليزر',
      subtitle: 'تقنية الليزر والجل الألماني المعتمدة',
      mode: 'variant',
      variantLabel: '2. اختر بروتوكول التبييض',
      recommendedDoctor: 1,
      warranty: 'بروتوكول ألماني معتمد — نتيجة فورية بدون حساسية',
      variants: [
        {
          id: 'clinic-laser',
          label: 'تبييض عيادة بالليزر والجل الألماني',
          sub: 'جلسة واحدة متكاملة (45 – 60 دقيقة)',
          priceUsd: 140,
          duration: '45 – 60 دقيقة',
          timeline: [
            { badge: 'الخطوة 1', text: 'فحص أولي مجاني للثة ومينا الأسنان وتحديد الدرجة الحالية.' },
            { badge: 'الخطوة 2', text: 'حماية اللثة وتطبيق الجل الألماني مع تنشيط الليزر في جلسة واحدة مريحة.' },
            { badge: 'النتيجة', text: 'تفتيح فوري مع إرشادات الحفاظ على بياض الأسنان.' },
          ],
        },
        {
          id: 'dual-whitening',
          label: 'تبييض مزدوج (عيادة + قوالب منزلية)',
          sub: 'جلسة ليزر بالعيادة + طقم تعزيز منزلي 10 أيام',
          priceUsd: 210,
          duration: 'جلسة + 10 أيام',
          timeline: [
            { badge: 'الزيارة 1', text: 'كشف مجاني + جلسة تبييض الليزر الألماني في العيادة.' },
            { badge: 'اليوم 2', text: 'استلام قوالب التبييض المنزلية المخصصة مع الجل اللطيف.' },
            { badge: 'اليوم 10', text: 'زيارة مراجعة قصيرة لتثبيت الدرجة اللونية المكتسبة.' },
          ],
        },
      ],
    },
    'titanium-implants': {
      id: 'titanium-implants',
      title: 'زراعة التيتانيوم ثلاثية الأبعاد',
      subtitle: 'غرسات تيتانيوم معتمدة بتوجيه الأشعة CBCT',
      mode: 'unit',
      unitLabel: '2. حدد عدد الغرسات المطلوبة',
      unitSingle: 'غرسة',
      unitDual: 'غرستان',
      unitPlural: 'غرسات',
      unitPriceUsd: 580,
      minUnits: 1,
      maxUnits: 8,
      defaultUnits: 1,
      ticks: ['1', '2', '4', '6', '8'],
      recommendedDoctor: 2,
      warranty: 'ضمان المتابعة الدورية المعتمدة على غرسة التيتانيوم',
      contextForCount: count => (
        count === 1
          ? 'تعويض سن مفقود بغرسة تيتانيوم ثلاثية الأبعاد مع التاج النهائي.'
          : `خطة زراعة موجهة رقمياً لـ ${count} غرسات تيتانيوم معتمدة.`
      ),
      durationForCount: count => (count <= 2 ? 'تقييم فوري + مرحلة التاج' : 'خطة جراحية موجهة 3D'),
      timelineForCount: () => [
        { badge: 'الزيارة 1', text: 'فحص مجاني وأشعة 3D CBCT لقياس كثافة العظم ورسم المسار الجراحي.' },
        { badge: 'الزيارة 2', text: 'زراعة غرسات التيتانيوم تحت تخدير موضعي مريح دون ألم.' },
        { badge: 'المرحلة النهائية', text: 'تركيب التاج الخزفي الدائم بعد تمام الالتئام العظمي مع متابعة دورية.' },
      ],
    },
    'clear-aligners': {
      id: 'clear-aligners',
      title: 'التقويم الشفاف الرقمي',
      subtitle: 'قوالب شفافة مخصصة بإشراف د. أحمد الحميدي',
      mode: 'variant',
      variantLabel: '2. اختر نطاق التقويم الشفاف',
      recommendedDoctor: 0,
      warranty: 'متابعة دورية معتمدة ومثبت تقويمي بعد انتهاء الخطة',
      variants: [
        {
          id: 'single-arch',
          label: 'تقويم شفاف لفك واحد (حالات خفيفة)',
          sub: 'تعديل اصطفاف الأسنان الأمامية لفك واحد',
          priceUsd: 950,
          duration: '6 – 12 شهراً',
          timeline: [
            { badge: 'الزيارة 1', text: 'كشف مجاني + أشعة 3D CBCT ومسح رقمي مع د. أحمد الحميدي.' },
            { badge: 'الأسبوع 2', text: 'معاينة المحاكاة الرقمية واستلام الدفعة الأولى من القوالب الشفافة.' },
            { badge: 'المتابعة', text: 'مراجعة شهرية قصيرة حتى اكتمال الاصطفاف وتسليم المثبت.' },
          ],
        },
        {
          id: 'full-aligners',
          label: 'تقويم شفاف شامل للفكين (انفيزاليين)',
          sub: 'خطة متكاملة لتصحيح الإطباق وتناسق الفكين',
          priceUsd: 1750,
          duration: '12 – 24 شهراً',
          timeline: [
            { badge: 'الزيارة 1', text: 'فحص شامل مجاني + أشعة ثلاثية الأبعاد وتخطيط رقمي كامل للفكين.' },
            { badge: 'الأسبوع 2', text: 'تسليم سلسلة القوالب الشفافة القابلة للإزالة مع شرح العناية اليومية.' },
            { badge: 'المتابعة', text: 'مراجعات دورية منتظمة حتى استقرار النتيجة النهائية وتركيب المثبت.' },
          ],
        },
      ],
    },
  };

  const DIAGNOSTICS_SUITE = [
    {
      img: '../assets/images/chair2.jpg',
      focus: 'center 45%',
      badge: 'STERILE SUITE',
      title: 'أجنحة العلاج السويسرية المشرقة',
      desc: 'كراسي علاج طبية حديثة داخل غرف هادئة ومعقمة بالكامل لراحة المريض.',
    },
    {
      img: '../assets/images/team.jpg',
      focus: 'center 22%',
      badge: '3D CBCT · مجاني',
      title: 'وحدة التشخيص والأشعة الرقمية',
      desc: 'قراءة دقيقة للأشعة ثلاثية الأبعاد قبل اعتماد خطة الزراعة أو التقويم أو القشور.',
    },
    {
      img: '../assets/images/chair.jpg',
      focus: 'center',
      badge: 'RESTORATIVE CARE',
      title: 'وحدة الترميم وقشور E.max',
      desc: 'تحضير وتثبيت القشور الخزفية والحشوات التجميلية بأدق سماكة تحفظ بنية السن.',
    },
    {
      img: '../assets/images/hero.jpg',
      focus: 'center 20%',
      badge: 'GERMAN LASER',
      title: 'جلسات التبييض والعناية اللثوية',
      desc: 'تبييض بالليزر الألماني مع حماية كاملة للعينين واللثة في جلسة مريحة.',
    },
    {
      img: '../assets/images/smile.jpg',
      focus: 'center 18%',
      badge: 'MEDICAL BOARD',
      title: 'تنسيق استشاري متعدد التخصصات',
      desc: 'مراجعة مشتركة بين أطباء التجميل والتقويم والزراعة لضمان نتائج متناسقة.',
    },
  ];

  const DOCTOR_MEDIA = [
    { src: '../assets/images/team.jpg', focus: 'center 22%' },
    { src: '../assets/images/smile.jpg', focus: 'center 18%' },
    { src: '../assets/images/hero.jpg', focus: 'center 20%' },
  ];

  const SHIFTS = {
    morning: {
      label: 'الفترة الصباحية (9:00 AM – 1:00 PM)',
      shortLabel: 'صباحاً',
      times: ['9:00 AM', '10:00 AM', '11:15 AM', '12:15 PM'],
    },
    evening: {
      label: 'الفترة المسائية (4:00 PM – 9:00 PM)',
      shortLabel: 'مساءً',
      times: ['4:00 PM', '5:30 PM', '7:00 PM', '8:15 PM'],
    },
  };

  const DAYS = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'];

  const SVG = {
    sparkle: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z"/><path d="M5 3l.5 1.5L7 5l-1.5.5L5 7l-.5-1.5L3 5l1.5-.5z"/></svg>',
    diamond: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/><line x1="12" y1="22" x2="12" y2="2"/><polyline points="2 8.5 12 12 22 8.5"/></svg>',
    tooth: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c-2.5 0-4.5 1.2-5.5 3-0.6 1.1-0.5 2.2-0.3 3.3 0.4 2.2 0.7 4.5 0.4 6.5-0.2 1.5 0.7 3 2.2 3.4 1 0.3 2 0 2.8-0.6 0.4-0.3 0.6-0.3 1 0 0.8 0.6 1.8 0.9 2.8 0.6 1.5-0.4 2.4-1.9 2.2-3.4-0.3-2 0-4.3 0.4-6.5 0.2-1.1 0.3-2.2-0.3-3.3C16.5 4.2 14.5 3 12 3z"/></svg>',
    align: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/><circle cx="8" cy="6" r="1.5"/><circle cx="13" cy="12" r="1.5"/><circle cx="17" cy="18" r="1.5"/></svg>',
    shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
    star: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    arrow: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
    chevron: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
  };

  const state = {
    currency: 'USD',
    procId: 'emax-veneers',
    units: 8,
    variantIds: {
      'laser-whitening': 'clinic-laser',
      'clear-aligners': 'full-aligners',
    },
    includeCleaning: false,
    doctorIndex: 1,
    day: 'السبت',
    visitDate: '',
    shift: 'morning',
    slot: SHIFTS.morning.times[0],
    patientName: '',
    patientPhone: '',
    patientNotes: '',
    freeCbct: true,
    linkedProcedure: 'قشور E.max السويسرية (8 قشور)',
    linkedEstimate: '$1,920',
  };

  function formatUnitPhrase(proc, count) {
    if (count === 1) return `1 ${proc.unitSingle}`;
    if (count === 2) return `2 ${proc.unitDual}`;
    if (count >= 3 && count <= 10) return `${count} ${proc.unitPlural}`;
    return `${count} ${proc.unitSingle}`;
  }

  function formatMoney(usdAmount, currCode) {
    const c = CURRENCIES[currCode] || CURRENCIES.USD;
    const raw = Math.round(usdAmount * c.rate);
    const formatted = raw.toLocaleString('en-US');
    return c.code === 'USD' ? `$${formatted}` : `${formatted} ${c.symbol}`;
  }

  function getActiveCalculation() {
    const proc = PROCEDURES[state.procId];
    const cleaningUsd = state.includeCleaning ? CLEANING_FEE_USD : 0;

    if (proc.mode === 'unit') {
      const totalUsd = (proc.unitPriceUsd * state.units) + cleaningUsd;
      const scopeText = `${formatUnitPhrase(proc, state.units)}${state.includeCleaning ? ' + تنظيف بالموجات الصوتية' : ''}`;
      return {
        proc,
        totalUsd,
        scopeText,
        durationText: proc.durationForCount(state.units),
        timeline: proc.timelineForCount(state.units),
      };
    }

    const activeVarId = state.variantIds[proc.id] || proc.variants[0].id;
    const variant = proc.variants.find(v => v.id === activeVarId) || proc.variants[0];
    const totalUsd = variant.priceUsd + cleaningUsd;
    const scopeText = `${variant.label}${state.includeCleaning ? ' + تنظيف بالموجات الصوتية' : ''}`;
    return {
      proc,
      variant,
      totalUsd,
      scopeText,
      durationText: variant.duration,
      timeline: variant.timeline,
    };
  }

  function renderKPIStrip() {
    const el = document.getElementById('studio-kpi-strip');
    if (!el) return;
    el.innerHTML = DATA.stats.map(s => `
      <div class="kpi-cell">
        <dd class="font-tech">${s.value}</dd>
        <dt>${s.label}</dt>
      </div>
    `).join('');
  }

  function renderProcedureButtons() {
    const grid = document.getElementById('studio-proc-grid');
    if (!grid) return;

    grid.innerHTML = Object.values(PROCEDURES).map(p => {
      const rateText = p.mode === 'unit'
        ? `${formatMoney(p.unitPriceUsd, state.currency)} / ${p.unitSingle}`
        : `تبدأ من ${formatMoney(p.variants[0].priceUsd, state.currency)}`;

      return `
        <button type="button" class="proc-card-btn ${p.id === state.procId ? 'is-active' : ''}" data-proc="${p.id}">
          <strong>${p.title}</strong>
          <small>${p.subtitle}</small>
          <span class="proc-card-rate font-tech">${rateText}</span>
        </button>
      `;
    }).join('');
  }

  function renderStudioControls() {
    const proc = PROCEDURES[state.procId];
    const unitBlock = document.getElementById('studio-unit-block');
    const unitLabel = document.getElementById('studio-unit-label');
    const unitBadge = document.getElementById('studio-unit-badge');
    const unitSlider = document.getElementById('studio-unit-slider');
    const unitTicks = document.getElementById('studio-unit-ticks');
    const unitContext = document.getElementById('studio-unit-context');

    const variantBlock = document.getElementById('studio-variant-block');
    const variantLabel = document.getElementById('studio-variant-label');
    const variantPills = document.getElementById('studio-variant-pills');

    if (proc.mode === 'unit') {
      if (unitBlock) unitBlock.hidden = false;
      if (variantBlock) variantBlock.hidden = true;

      if (state.units < proc.minUnits || state.units > proc.maxUnits) {
        state.units = proc.defaultUnits;
      }

      if (unitLabel) unitLabel.textContent = proc.unitLabel;
      if (unitBadge) unitBadge.textContent = String(state.units);
      if (unitSlider) {
        unitSlider.min = String(proc.minUnits);
        unitSlider.max = String(proc.maxUnits);
        unitSlider.value = String(state.units);
      }
      if (unitTicks) {
        unitTicks.innerHTML = proc.ticks.map(t => `<span>${t}</span>`).join('');
      }
      if (unitContext) {
        unitContext.textContent = proc.contextForCount(state.units);
      }
    } else {
      if (unitBlock) unitBlock.hidden = true;
      if (variantBlock) variantBlock.hidden = false;

      if (variantLabel) variantLabel.textContent = proc.variantLabel;
      const activeVarId = state.variantIds[proc.id] || proc.variants[0].id;
      if (variantPills) {
        variantPills.innerHTML = proc.variants.map(v => `
          <button type="button" class="variant-card-btn ${v.id === activeVarId ? 'is-active' : ''}" data-variant="${v.id}">
            <strong>${v.label}</strong>
            <span>${v.sub} &middot; <span class="font-tech">${formatMoney(v.priceUsd, state.currency)}</span></span>
          </button>
        `).join('');
      }
    }
  }

  function updateStudioReadout() {
    const calc = getActiveCalculation();
    const { proc, totalUsd, scopeText, durationText, timeline } = calc;

    const procTitle = document.getElementById('studio-proc-title');
    const estLabel = document.getElementById('studio-estimate-label');
    const estPrimary = document.getElementById('studio-estimate-primary');
    const estScope = document.getElementById('studio-estimate-scope');
    const durBadge = document.getElementById('studio-duration-badge');
    const valUsd = document.getElementById('studio-val-usd');
    const valSar = document.getElementById('studio-val-sar');
    const valYer = document.getElementById('studio-val-yer');
    const warrantyEl = document.getElementById('studio-warranty-text');
    const cleanPriceEl = document.getElementById('studio-cleaning-price');
    const timelineList = document.getElementById('studio-timeline-list');
    const unitBadge = document.getElementById('studio-unit-badge');
    const unitContext = document.getElementById('studio-unit-context');

    if (procTitle) procTitle.textContent = proc.title;
    if (estLabel) estLabel.textContent = 'التكلفة التقديرية للإجراء';
    if (estPrimary) estPrimary.textContent = formatMoney(totalUsd, state.currency);
    if (estScope) estScope.textContent = scopeText;
    if (durBadge) durBadge.textContent = durationText;

    if (valUsd) valUsd.textContent = formatMoney(totalUsd, 'USD');
    if (valSar) valSar.textContent = formatMoney(totalUsd, 'SAR');
    if (valYer) valYer.textContent = formatMoney(totalUsd, 'YER');

    if (warrantyEl) warrantyEl.textContent = proc.warranty;
    if (cleanPriceEl) cleanPriceEl.textContent = `+${formatMoney(CLEANING_FEE_USD, state.currency)}`;
    if (proc.mode === 'unit') {
      if (unitBadge) unitBadge.textContent = String(state.units);
      if (unitContext) unitContext.textContent = proc.contextForCount(state.units);
    }

    if (timelineList) {
      timelineList.innerHTML = timeline.map(item => `
        <li>
          <span class="timeline-step-badge">${item.badge}</span>
          <span>${item.text}</span>
        </li>
      `).join('');
    }
  }

  function renderServicesSuite() {
    const grid = document.getElementById('studio-services-grid');
    if (!grid) return;

    grid.innerHTML = DATA.services.map(svc => {
      const waMsg = `أهلاً ${CFG.clinicName}، أريد الاستفسار وحجز كشف مجاني حول خدمة: ${svc.title}`;
      const waHref = `https://wa.me/${CFG.whatsappNumber}?text=${encodeURIComponent(waMsg)}`;
      return `
        <article class="svc-studio-card">
          <div>
            <div class="svc-card-top">
              <div class="svc-icon-box">${SVG[svc.icon] || SVG.tooth}</div>
              ${svc.tag ? `<span class="svc-pill-tag">${svc.tag}</span>` : ''}
            </div>
            <h3>${svc.title}</h3>
            <p>${svc.desc}</p>
          </div>
          <div class="svc-card-foot">
            <span>فحص 3D CBCT مجاني</span>
            <a href="${waHref}" target="_blank" rel="noopener">
              <span>حجز استشارة</span>
              ${SVG.arrow}
            </a>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderDiagnosticsAndTeam() {
    const diagGrid = document.getElementById('studio-diagnostics-grid');
    const docGrid = document.getElementById('studio-doctors-grid');
    const stepsGrid = document.getElementById('studio-steps-grid');

    if (diagGrid) {
      diagGrid.innerHTML = DIAGNOSTICS_SUITE.map(card => `
        <article class="diag-card">
          <div class="diag-media">
            <img src="${card.img}" alt="${card.title}" style="object-position: ${card.focus};" loading="lazy">
            <span class="diag-badge font-tech">${card.badge}</span>
          </div>
          <div class="diag-body">
            <h3>${card.title}</h3>
            <p>${card.desc}</p>
          </div>
        </article>
      `).join('');
    }

    if (docGrid) {
      docGrid.innerHTML = DATA.doctors.map((doc, idx) => {
        const photo = DOCTOR_MEDIA[idx % DOCTOR_MEDIA.length];
        return `
          <article class="doc-studio-card">
            <div class="doc-media">
              <img src="${photo.src}" alt="${doc.name} — ${doc.spec}" style="object-position: ${photo.focus};" loading="lazy">
            </div>
            <div class="doc-content">
              <div>
                <h4>${doc.name}</h4>
                <div class="doc-role">${doc.spec}</div>
                <div class="doc-details">
                  <div class="doc-detail-line">
                    <span>الخبرة السريرية</span>
                    <strong>${doc.exp}</strong>
                  </div>
                  <div class="doc-detail-line">
                    <span>الشهادة العلمية</span>
                    <strong>${doc.degree}</strong>
                  </div>
                  <div class="doc-detail-line">
                    <span>الكشف الأول + CBCT</span>
                    <strong class="text-teal-accent">مجاني</strong>
                  </div>
                </div>
              </div>
              <button type="button" class="btn-sage-outline btn-full doc-select-btn" data-doc-idx="${idx}">
                <span>حجز موعد مع ${doc.name}</span>
              </button>
            </div>
          </article>
        `;
      }).join('');
    }

    if (stepsGrid) {
      stepsGrid.innerHTML = DATA.steps.map(s => `
        <article class="step-card-item">
          <span class="step-badge font-tech">${s.step}</span>
          <h4>${s.title}</h4>
          <p>${s.desc}</p>
        </article>
      `).join('');
    }
  }

  function renderSchedulerOptions() {
    const docGrid = document.getElementById('sch-doctor-grid');
    const daysGrid = document.getElementById('sch-days-grid');
    const slotsGrid = document.getElementById('sch-slots-grid');

    if (docGrid) {
      docGrid.innerHTML = DATA.doctors.map((doc, idx) => `
        <button type="button" class="sch-doc-pill ${idx === state.doctorIndex ? 'is-active' : ''}" data-doc-idx="${idx}">
          <strong>${doc.name}</strong>
          <small>${doc.spec} &middot; ${doc.degree}</small>
        </button>
      `).join('') + `
        <button type="button" class="sch-doc-pill ${state.doctorIndex === -1 ? 'is-active' : ''}" data-doc-idx="-1">
          <strong>أول استشاري متاح</strong>
          <small>توجيه مباشر حسب الحالة</small>
        </button>
      `;
    }

    if (daysGrid) {
      daysGrid.innerHTML = DAYS.map(day => `
        <button type="button" class="day-btn ${day === state.day ? 'is-active' : ''}" data-day="${day}">${day}</button>
      `).join('');
    }

    if (slotsGrid) {
      const times = SHIFTS[state.shift].times;
      if (!times.includes(state.slot)) state.slot = times[0];
      slotsGrid.innerHTML = times.map(time => `
        <button type="button" class="slot-pill ${time === state.slot ? 'is-active' : ''}" data-slot="${time}">${time}</button>
      `).join('');
    }
  }

  function buildConsultationMessage() {
    const doc = state.doctorIndex >= 0
      ? DATA.doctors[state.doctorIndex]
      : { name: 'أول استشاري متاح', spec: 'تشخيص وتجميل وزراعة' };
    const shiftInfo = SHIFTS[state.shift];
    const dayLabel = state.visitDate ? `${state.day} (${state.visitDate})` : state.day;

    return [
      `طلب استشارة وحجز موعد — ${CFG.clinicName} (صنعاء)`,
      `الطبيب المطلوب: ${doc.name} (${doc.spec})`,
      `اليوم المفضل: ${dayLabel}`,
      `الفترة والساعة: ${shiftInfo.label} — الساعة ${state.slot}`,
      `الإجراء / الاستشارة: ${state.linkedProcedure}`,
      `التكلفة التقديرية: ${state.linkedEstimate}`,
      `الكشف الأول + أشعة 3D CBCT: ${state.freeCbct ? 'نعم (مشمولة مجاناً)' : 'كشف اعتيادي'}`,
      state.patientName ? `الاسم: ${state.patientName}` : '',
      state.patientPhone ? `الهاتف: ${state.patientPhone}` : '',
      state.patientNotes ? `ملاحظات: ${state.patientNotes}` : '',
    ].filter(Boolean).join('\n');
  }

  function updateSchedulerSummary() {
    const doc = state.doctorIndex >= 0
      ? DATA.doctors[state.doctorIndex]
      : { name: 'أول استشاري متاح', spec: 'تشخيص وتجميل وزراعة' };
    const shiftInfo = SHIFTS[state.shift];
    const dayLabel = state.visitDate ? `${state.day} (${state.visitDate})` : state.day;

    const elDoc = document.getElementById('sum-doc-name');
    const elSpec = document.getElementById('sum-doc-spec');
    const elDay = document.getElementById('sum-day-date');
    const elSlot = document.getElementById('sum-shift-slot');
    const elProc = document.getElementById('sum-procedure');
    const elEst = document.getElementById('sum-estimate');
    const elCbct = document.getElementById('sum-cbct-status');
    const waLink = document.getElementById('sch-whatsapp-link');

    if (elDoc) elDoc.textContent = doc.name;
    if (elSpec) elSpec.textContent = doc.spec;
    if (elDay) elDay.textContent = dayLabel;
    if (elSlot) elSlot.textContent = `${shiftInfo.shortLabel} · ${state.slot}`;
    if (elProc) elProc.textContent = state.linkedProcedure;
    if (elEst) elEst.textContent = state.linkedEstimate;
    if (elCbct) elCbct.textContent = state.freeCbct ? 'مشمولة مجاناً' : 'كشف اعتيادي';

    if (waLink) {
      waLink.href = `https://wa.me/${CFG.whatsappNumber}?text=${encodeURIComponent(buildConsultationMessage())}`;
    }
  }

  function syncCurrencyUI() {
    document.querySelectorAll('.curr-pill').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.curr === state.currency);
    });
    renderProcedureButtons();
    renderStudioControls();
    updateStudioReadout();
  }

  function renderFAQ() {
    const list = document.getElementById('studio-faq-list');
    if (!list) return;

    list.innerHTML = DATA.faqs.map((f, idx) => `
      <div class="faq-card ${idx === 0 ? 'is-open' : ''}">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span>${f.q}</span>
          ${SVG.chevron}
        </button>
        <div class="faq-panel">${f.a}</div>
      </div>
    `).join('');

    list.addEventListener('click', e => {
      const btn = e.target.closest('.faq-trigger');
      if (!btn) return;
      const card = btn.closest('.faq-card');
      const isOpen = card.classList.contains('is-open');
      list.querySelectorAll('.faq-card.is-open').forEach(el => {
        el.classList.remove('is-open');
        el.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        card.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  function bindEvents() {
    // Mobile Navigation Drawer
    const menuBtn = document.getElementById('studio-menu-btn');
    const drawer = document.getElementById('studio-mobile-drawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', () => {
        const isHidden = drawer.hasAttribute('hidden');
        if (isHidden) {
          drawer.removeAttribute('hidden');
          menuBtn.setAttribute('aria-expanded', 'true');
        } else {
          drawer.setAttribute('hidden', '');
          menuBtn.setAttribute('aria-expanded', 'false');
        }
      });
      drawer.addEventListener('click', e => {
        if (e.target.tagName === 'A') {
          drawer.setAttribute('hidden', '');
          menuBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Synced Currency Switchers
    document.querySelectorAll('#studio-header-curr, #studio-panel-curr').forEach(group => {
      group.addEventListener('click', e => {
        const btn = e.target.closest('.curr-pill');
        if (!btn) return;
        state.currency = btn.dataset.curr;
        syncCurrencyUI();
      });
    });

    // Procedure Selection
    const procGrid = document.getElementById('studio-proc-grid');
    if (procGrid) {
      procGrid.addEventListener('click', e => {
        const btn = e.target.closest('.proc-card-btn');
        if (!btn) return;
        state.procId = btn.dataset.proc;
        renderProcedureButtons();
        renderStudioControls();
        updateStudioReadout();
      });
    }

    // Unit Range Slider
    const unitSlider = document.getElementById('studio-unit-slider');
    if (unitSlider) {
      unitSlider.addEventListener('input', () => {
        state.units = Number(unitSlider.value);
        updateStudioReadout();
      });
    }

    // Variant Pills
    const variantPills = document.getElementById('studio-variant-pills');
    if (variantPills) {
      variantPills.addEventListener('click', e => {
        const btn = e.target.closest('.variant-card-btn');
        if (!btn) return;
        state.variantIds[state.procId] = btn.dataset.variant;
        renderStudioControls();
        updateStudioReadout();
      });
    }

    // Optional Ultrasonic Cleaning Toggle
    const cleanCheck = document.getElementById('studio-cleaning-check');
    if (cleanCheck) {
      cleanCheck.addEventListener('change', () => {
        state.includeCleaning = cleanCheck.checked;
        updateStudioReadout();
      });
    }

    // Apply Consultation Plan to Appointment Scheduler
    const applyBtn = document.getElementById('studio-apply-booking-btn');
    if (applyBtn) {
      applyBtn.addEventListener('click', () => {
        const calc = getActiveCalculation();
        state.linkedProcedure = `${calc.proc.title} (${calc.scopeText})`;
        state.linkedEstimate = `${formatMoney(calc.totalUsd, state.currency)} (${formatMoney(calc.totalUsd, 'USD')} / ${formatMoney(calc.totalUsd, 'SAR')})`;

        if (typeof calc.proc.recommendedDoctor === 'number') {
          state.doctorIndex = calc.proc.recommendedDoctor;
        }

        renderSchedulerOptions();
        updateSchedulerSummary();
        document.getElementById('appointment-scheduler').scrollIntoView({ behavior: 'smooth' });
      });
    }

    // Doctor Card Quick Booking
    const docGrid = document.getElementById('studio-doctors-grid');
    if (docGrid) {
      docGrid.addEventListener('click', e => {
        const btn = e.target.closest('.doc-select-btn');
        if (!btn) return;
        state.doctorIndex = Number(btn.dataset.docIdx);
        renderSchedulerOptions();
        updateSchedulerSummary();
        document.getElementById('appointment-scheduler').scrollIntoView({ behavior: 'smooth' });
      });
    }

    // Scheduler Controls
    const schDoctors = document.getElementById('sch-doctor-grid');
    if (schDoctors) {
      schDoctors.addEventListener('click', e => {
        const btn = e.target.closest('.sch-doc-pill');
        if (!btn) return;
        state.doctorIndex = Number(btn.dataset.docIdx);
        renderSchedulerOptions();
        updateSchedulerSummary();
      });
    }

    const schDays = document.getElementById('sch-days-grid');
    if (schDays) {
      schDays.addEventListener('click', e => {
        const btn = e.target.closest('.day-btn');
        if (!btn) return;
        state.day = btn.dataset.day;
        renderSchedulerOptions();
        updateSchedulerSummary();
      });
    }

    const dateInput = document.getElementById('sch-date-input');
    if (dateInput) {
      dateInput.addEventListener('change', () => {
        state.visitDate = dateInput.value;
        updateSchedulerSummary();
      });
    }

    const shiftToggle = document.getElementById('sch-shift-toggle');
    if (shiftToggle) {
      shiftToggle.addEventListener('click', e => {
        const btn = e.target.closest('.shift-pill');
        if (!btn) return;
        state.shift = btn.dataset.shift;
        shiftToggle.querySelectorAll('.shift-pill').forEach(p => p.classList.toggle('is-active', p === btn));
        renderSchedulerOptions();
        updateSchedulerSummary();
      });
    }

    const slotsGrid = document.getElementById('sch-slots-grid');
    if (slotsGrid) {
      slotsGrid.addEventListener('click', e => {
        const btn = e.target.closest('.slot-pill');
        if (!btn) return;
        state.slot = btn.dataset.slot;
        renderSchedulerOptions();
        updateSchedulerSummary();
      });
    }

    const nameInput = document.getElementById('sch-name-input');
    const phoneInput = document.getElementById('sch-phone-input');
    const notesInput = document.getElementById('sch-notes-input');
    const cbctCheck = document.getElementById('sch-cbct-check');

    if (nameInput) {
      nameInput.addEventListener('input', () => {
        state.patientName = nameInput.value.trim();
        updateSchedulerSummary();
      });
    }
    if (phoneInput) {
      phoneInput.addEventListener('input', () => {
        state.patientPhone = phoneInput.value.trim();
        updateSchedulerSummary();
      });
    }
    if (notesInput) {
      notesInput.addEventListener('input', () => {
        state.patientNotes = notesInput.value.trim();
        updateSchedulerSummary();
      });
    }
    if (cbctCheck) {
      cbctCheck.addEventListener('change', () => {
        state.freeCbct = cbctCheck.checked;
        updateSchedulerSummary();
      });
    }

    // Copy Consultation Summary
    const copyBtn = document.getElementById('sch-copy-btn');
    const copyText = document.getElementById('sch-copy-text');
    if (copyBtn && copyText) {
      copyBtn.addEventListener('click', () => {
        const msg = buildConsultationMessage();
        const notifyCopied = () => {
          copyText.textContent = 'تم نسخ تفاصيل الموعد';
          setTimeout(() => {
            copyText.textContent = 'نسخ ملخص الطلب';
          }, 2200);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(msg).then(notifyCopied).catch(() => {
            const ta = document.createElement('textarea');
            ta.value = msg;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            notifyCopied();
          });
        } else {
          const ta = document.createElement('textarea');
          ta.value = msg;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          notifyCopied();
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderKPIStrip();
    renderProcedureButtons();
    renderStudioControls();
    updateStudioReadout();
    renderServicesSuite();
    renderDiagnosticsAndTeam();
    renderSchedulerOptions();
    updateSchedulerSummary();
    renderFAQ();
    bindEvents();
  });
})();
