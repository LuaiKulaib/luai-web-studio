/* =========================================================
   app.js — أكاديمية المستقبل للتدريب والتأهيل (Bright Academic Campus)
   ========================================================= */
'use strict';

(function () {
  const CURRENCIES = {
    USD: { symbol: '$', rate: 1, prefix: true },
    SAR: { symbol: 'ر.س', rate: 3.75, prefix: false },
    YER: { symbol: 'ر.ي', rate: 535, prefix: false },
  };

  const BASE_PRICES_USD = {
    'fullstack-web': 320,
    'ui-ux-design': 260,
    'digital-marketing': 210,
    'english-business': 220,
    'graphic-design': 230,
    'project-management': 280,
  };

  const OUTCOMES = [
    {
      title: 'مشاريع تطبيقية منشورة (92% عملي)',
      desc: 'يبني كل متدرّب خلال أسابيع الدبلوم مشاريع حية حقيقية تُرفع في معرض أعماله الشخصي بدلاً من الاكتفاء بالشرح النظري.',
    },
    {
      title: 'مراجعة أسبوعية من مدربين ممارسين',
      desc: 'جلسات تقييم مباشرة للكود أو التصاميم أو خطط التسويق لتصحيح الأخطاء الميدانية ورفع جودة المخرجات.',
    },
    {
      title: 'مرونة كاملة وتدريب فرق الشركات L&D',
      desc: 'حضور قاعات مجهزة أو بث تفاعلي أونلاين بخصم 10% مع خطط تأهيل جماعية مصممة لموظفي الشركات والمؤسسات.',
    },
  ];

  const state = {
    currency: 'USD',
    cat: 'all',
    search: '',
    audience: 'learner',
    selectedCourseId: 'fullstack-web',
    studyMode: 'campus',
    seats: 1,
    earlyReg: true,
    cohort: 'الدفعة الصباحية (9:00 ص – 12:00 م)',
  };

  const el = (id) => document.getElementById(id);

  function fmt(usd, curr) {
    const c = CURRENCIES[curr] || CURRENCIES.USD;
    const val = Math.round(usd * c.rate).toLocaleString('en-US');
    return c.prefix ? `${c.symbol}${val}` : `${val} ${c.symbol}`;
  }

  function coursePrice(id) {
    return BASE_PRICES_USD[id] || 240;
  }

  function getCourses() {
    if (typeof ACADEMY_DATA === 'undefined' || !Array.isArray(ACADEMY_DATA.courses)) return [];
    return ACADEMY_DATA.courses;
  }

  function resolveImg(raw) {
    const name = String(raw || 'hero.jpg').split('/').pop();
    const safe = ['hero.jpg', 'coding.jpg', 'design.jpg', 'business.jpg'].includes(name) ? name : 'hero.jpg';
    return `../assets/images/${safe}`;
  }

  function renderHeroStatsAndOutcomes() {
    const strip = el('acadStatsStrip');
    if (strip && typeof ACADEMY_DATA !== 'undefined' && Array.isArray(ACADEMY_DATA.stats)) {
      strip.innerHTML = ACADEMY_DATA.stats.map((s) => `
        <div class="h-metric">
          <strong class="num-font">${s.value}</strong>
          <span>${s.label}</span>
        </div>
      `).join('');
    }

    const outGrid = el('acadOutcomesGrid');
    if (outGrid) {
      outGrid.innerHTML = OUTCOMES.map((o) => `
        <article class="outcome-card">
          <h3>${o.title}</h3>
          <p>${o.desc}</p>
        </article>
      `).join('');
    }
  }

  function renderCourses() {
    const grid = el('acadCoursesGrid');
    if (!grid) return;
    const q = state.search.trim().toLowerCase();
    const courses = getCourses().filter((c) => {
      const catOk = state.cat === 'all' || c.cat === state.cat;
      const hay = `${c.title} ${c.desc} ${c.catLabel} ${(c.modules || []).join(' ')}`.toLowerCase();
      return catOk && (!q || hay.includes(q));
    });

    if (!courses.length) {
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:2rem;background:#fff;border:1px solid #DCE2EE;border-radius:12px;">لم يتم العثور على دبلومات مطابقة للبحث الحالي.</div>';
      return;
    }

    grid.innerHTML = courses.map((c) => `
      <article class="course-card">
        <img src="${resolveImg(c.image)}" alt="${c.title}" loading="lazy" />
        <div class="course-body">
          <div class="course-top">
            <span class="course-cat">${c.catLabel}</span>
            <span class="course-dur">${c.duration}</span>
          </div>
          <h3>${c.title}</h3>
          <p>${c.desc}</p>
          <div class="course-foot">
            <span class="course-price">${fmt(coursePrice(c.id), state.currency)}</span>
            <div class="course-btns">
              <button type="button" class="btn-syl" data-syl-id="${c.id}">الخطة الأسبوعية</button>
              <button type="button" class="btn-pick" data-pick-id="${c.id}">اختيار للدراسة</button>
            </div>
          </div>
        </div>
      </article>
    `).join('');
  }

  function populateSelects() {
    const courses = getCourses();
    [el('calcCourseSelect'), el('enCourse')].forEach((sel) => {
      if (!sel) return;
      sel.innerHTML = courses.map((c) => `<option value="${c.id}">${c.title} (${c.duration})</option>`).join('');
      sel.value = state.selectedCourseId;
    });
  }

  function updateTuitionCalculator() {
    const courses = getCourses();
    const course = courses.find((c) => c.id === state.selectedCourseId) || courses[0];
    if (!course) return;

    const unitUsd = coursePrice(course.id);
    const grossUsd = unitUsd * state.seats;

    let discountMultiplier = 1;
    const notes = [];

    if (state.studyMode === 'online') {
      discountMultiplier *= 0.9;
      notes.push('أونلاين 10%');
    }
    if (state.earlyReg) {
      discountMultiplier *= 0.9;
      notes.push('مبكر 10%');
    }
    if (state.audience === 'corporate' || state.seats >= 3) {
      const corpRate = state.seats >= 5 ? 0.15 : 0.1;
      discountMultiplier *= (1 - corpRate);
      notes.push(`مجموعة/شركات ${Math.round(corpRate * 100)}%`);
    }

    const netUsd = Math.round(grossUsd * discountMultiplier);
    const savedUsd = Math.max(0, grossUsd - netUsd);

    if (el('calcSeatsLabel')) el('calcSeatsLabel').textContent = String(state.seats);
    if (el('seatsCountDisplay')) el('seatsCountDisplay').textContent = String(state.seats);
    if (el('sumAudienceBadge')) el('sumAudienceBadge').textContent = state.audience === 'corporate' ? 'تدريب شركات L&D' : 'مسار الأفراد';
    if (el('sumCourseTitle')) el('sumCourseTitle').textContent = course.title;
    if (el('sumCourseMeta')) {
      const modeLbl = state.studyMode === 'online' ? 'أونلاين مباشر' : 'حضوري في القاعة';
      el('sumCourseMeta').textContent = `${modeLbl} · ${state.cohort} · ${state.seats} مقعد`;
    }
    if (el('sumGrossVal')) el('sumGrossVal').textContent = fmt(grossUsd, state.currency);
    if (el('sumDiscountNote')) el('sumDiscountNote').textContent = notes.length ? `الخصومات (${notes.join(' + ')})` : 'الخصومات المطبقة';
    if (el('sumDiscountVal')) el('sumDiscountVal').textContent = `- ${fmt(savedUsd, state.currency)}`;
    if (el('sumNetVal')) el('sumNetVal').textContent = fmt(netUsd, state.currency);
    if (el('sumMultiCurr')) el('sumMultiCurr').textContent = `${fmt(netUsd, 'USD')}  ·  ${fmt(netUsd, 'SAR')}  ·  ${fmt(netUsd, 'YER')}`;
  }

  function openSyllabus(courseId) {
    const course = getCourses().find((c) => c.id === courseId);
    if (!course) return;
    state.selectedCourseId = course.id;
    const modal = el('syllabusModal');
    if (el('modCourseCat')) el('modCourseCat').textContent = `${course.catLabel} · ${course.duration}`;
    if (el('modCourseTitle')) el('modCourseTitle').textContent = course.title;
    if (el('modCourseDesc')) el('modCourseDesc').textContent = course.desc;
    if (el('modSyllabusList')) {
      el('modSyllabusList').innerHTML = (course.modules || []).map((m) => `<li>${m}</li>`).join('');
    }
    if (modal) modal.removeAttribute('hidden');
  }

  function closeSyllabus() {
    el('syllabusModal')?.setAttribute('hidden', '');
  }

  function bindEvents() {
    el('acadCurrSwitch')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.c-btn');
      if (!btn) return;
      document.querySelectorAll('#acadCurrSwitch .c-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.currency = btn.dataset.curr || 'USD';
      renderCourses();
      updateTuitionCalculator();
    });

    el('acadSearchInput')?.addEventListener('input', (e) => {
      state.search = e.target.value;
      renderCourses();
    });

    el('acadCatPills')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.cat-pill');
      if (!btn) return;
      document.querySelectorAll('#acadCatPills .cat-pill').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.cat = btn.dataset.cat || 'all';
      renderCourses();
    });

    el('acadCoursesGrid')?.addEventListener('click', (e) => {
      const syl = e.target.closest('[data-syl-id]');
      if (syl) {
        openSyllabus(syl.dataset.sylId);
        return;
      }
      const pick = e.target.closest('[data-pick-id]');
      if (pick) {
        state.selectedCourseId = pick.dataset.pickId;
        if (el('calcCourseSelect')) el('calcCourseSelect').value = state.selectedCourseId;
        if (el('enCourse')) el('enCourse').value = state.selectedCourseId;
        updateTuitionCalculator();
        el('tuition-lab')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    el('closeSyllabusBtn')?.addEventListener('click', closeSyllabus);
    el('syllabusBackdrop')?.addEventListener('click', closeSyllabus);
    el('modPickBtn')?.addEventListener('click', () => {
      if (el('calcCourseSelect')) el('calcCourseSelect').value = state.selectedCourseId;
      if (el('enCourse')) el('enCourse').value = state.selectedCourseId;
      updateTuitionCalculator();
      closeSyllabus();
      el('enroll')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    el('acadAudienceSwitch')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.aud-btn');
      if (!btn) return;
      document.querySelectorAll('#acadAudienceSwitch .aud-btn').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      state.audience = btn.dataset.aud || 'learner';
      if (state.audience === 'corporate' && state.seats < 3) state.seats = 5;
      if (state.audience === 'learner' && state.seats > 2) state.seats = 1;
      updateTuitionCalculator();
    });

    el('calcCourseSelect')?.addEventListener('change', (e) => {
      state.selectedCourseId = e.target.value;
      if (el('enCourse')) el('enCourse').value = state.selectedCourseId;
      updateTuitionCalculator();
    });

    el('calcStudyMode')?.addEventListener('change', (e) => {
      state.studyMode = e.target.value;
      if (el('enMode')) el('enMode').value = state.studyMode;
      updateTuitionCalculator();
    });

    el('enMode')?.addEventListener('change', (e) => {
      state.studyMode = e.target.value;
      if (el('calcStudyMode')) el('calcStudyMode').value = state.studyMode;
      updateTuitionCalculator();
    });

    el('enCourse')?.addEventListener('change', (e) => {
      state.selectedCourseId = e.target.value;
      if (el('calcCourseSelect')) el('calcCourseSelect').value = state.selectedCourseId;
      updateTuitionCalculator();
    });

    el('calcCohort')?.addEventListener('change', (e) => {
      state.cohort = e.target.value;
      updateTuitionCalculator();
    });

    el('seatsDecBtn')?.addEventListener('click', () => {
      if (state.seats > 1) {
        state.seats -= 1;
        updateTuitionCalculator();
      }
    });

    el('seatsIncBtn')?.addEventListener('click', () => {
      if (state.seats < 25) {
        state.seats += 1;
        updateTuitionCalculator();
      }
    });

    el('earlyRegToggle')?.addEventListener('change', (e) => {
      state.earlyReg = e.target.checked;
      updateTuitionCalculator();
    });

    el('applyToEnrollBtn')?.addEventListener('click', () => {
      if (el('enCourse')) el('enCourse').value = state.selectedCourseId;
      if (el('enMode')) el('enMode').value = state.studyMode;
      el('enroll')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    const form = el('acadEnrollForm');
    const feedback = el('enFeedback');
    if (form && feedback) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (el('enName')?.value || '').trim();
        const phone = (el('enPhone')?.value || '').trim();
        const email = (el('enEmail')?.value || '').trim();
        const notes = (el('enNotes')?.value || '').trim();
        const course = getCourses().find((c) => c.id === state.selectedCourseId) || getCourses()[0];
        if (!name || phone.replace(/\D/g, '').length < 7) {
          feedback.hidden = false;
          feedback.className = 'enroll-feedback is-err';
          feedback.textContent = 'يرجى إدخال الاسم الكامل ورقم الهاتف / الواتساب الصحيح.';
          return;
        }
        const msg = [
          'طلب التحاق وتدريب — أكاديمية المستقبل',
          `المتقدم / الجهة: ${name}`,
          `الهاتف: ${phone}`,
          email ? `البريد: ${email}` : '',
          `الدبلوم: ${course ? course.title : state.selectedCourseId}`,
          `نوع المسار: ${state.audience === 'corporate' ? 'تدريب فرق شركات L&D' : 'متعلم فردي'}`,
          `نظام الحضور: ${state.studyMode === 'online' ? 'أونلاين مباشر (خصم 10%)' : 'حضوري في القاعة'}`,
          `الدفعة: ${state.cohort}`,
          `عدد المقاعد: ${state.seats}`,
          `التكلفة التقديرية: ${el('sumNetVal')?.textContent || ''}`,
          notes ? `ملاحظات: ${notes}` : '',
        ].filter(Boolean).join('\n');

        const waNum = typeof ACADEMY_CONFIG !== 'undefined' ? ACADEMY_CONFIG.whatsappNumber : '967782259937';
        const url = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
        feedback.hidden = false;
        feedback.className = 'enroll-feedback is-ok';
        feedback.innerHTML = `تم تجهيز طلب الالتحاق لـ <strong>${name}</strong>. <a href="${url}" target="_blank" rel="noopener" style="text-decoration:underline;">اضغط هنا لإرساله عبر واتساب القبول</a>`;
      });
    }

    const menuBtn = el('acadMenuBtn');
    const drawer = el('acadMobileDrawer');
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
    renderHeroStatsAndOutcomes();
    renderCourses();
    populateSelects();
    updateTuitionCalculator();
    bindEvents();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
