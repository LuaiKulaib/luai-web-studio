/* =========================================================
   app.js — الشمس للطاقة المتجددة (Agro-Grid & 550W Mono PERC ROI)
   ========================================================= */
'use strict';

(function () {
  const SYSTEMS = [
    {
      id: 'home-small',
      cat: 'residential',
      tag: 'للمنازل والشقق',
      name: 'منظومة المنزل الأساسية',
      subtitle: 'إنارة متكاملة، مراوح، شاشات، ومضخة رفع منزلية',
      watts: '1.1 kWp',
      panels: 2,
      inverter: 'انفرتر 1 كيلو واط هايبريد MPPT',
      battery: 'بطارية جل 100Ah 12V',
    },
    {
      id: 'home-medium',
      cat: 'residential',
      tag: 'الأكثر طلباً',
      name: 'منظومة البيت المتوسط',
      subtitle: 'ثلاجة، غسالة، شاشات، وإضاءة 24 ساعة',
      watts: '2.2 kWp',
      panels: 4,
      inverter: 'انفرتر 3 كيلو واط هايبريد نقي',
      battery: 'بطاريتان 200Ah أو ليثيوم 24V',
    },
    {
      id: 'villa',
      cat: 'residential',
      tag: 'للفلل والمباني',
      name: 'منظومة الفيلا الكاملة',
      subtitle: 'تشغيل التكييف والأجهزة الثقيلة باستقرار تام',
      watts: '8.8 kWp',
      panels: 16,
      inverter: 'انفرتر ثلاثي الأطوار 10 كيلو واط',
      battery: 'بنك ليثيوم 10–15 kWh ذكي',
    },
    {
      id: 'pump',
      cat: 'agricultural',
      tag: 'للآبار الزراعية',
      name: 'محطة الغطاسة الزراعية',
      subtitle: 'ضخ مياه الآبار مباشرة خلال سطوع الشمس بدون ديزل',
      watts: '6.6 kWp',
      panels: 12,
      inverter: 'مغير سرعة شمسي VFD MPPT 5–7.5 حصان',
      battery: 'ضخ نهاري مباشر (بدون بطاريات)',
    },
    {
      id: 'deep-well',
      cat: 'agricultural',
      tag: 'مزارع متوسطة وكبيرة',
      name: 'منظومة البئر العميق 25 حصان',
      subtitle: 'مصممة لآبار المرتفعات والأودية بعمق يتجاوز 200 متر',
      watts: '24.2 kWp',
      panels: 44,
      inverter: 'وحدة تحكم زراعية IP65 ثلاثية الأطوار',
      battery: 'ضخ مباشر + حماية جفاف البئر',
    },
    {
      id: 'commercial',
      cat: 'industrial',
      tag: 'مصانع وورش',
      name: 'محطة المصانع والورش',
      subtitle: 'تشغيل الماكينات وثلاجات التبريد بالتزامن مع الشبكة',
      watts: '16.5 kWp',
      panels: 30,
      inverter: 'انفرتر صناعي 15 كيلو واط مزوّد بشاشة',
      battery: 'بنك احتياطي لفترات الذروة',
    },
  ];

  const GOVS = [
    { name: 'صنعاء', psh: 6.5 },
    { name: 'ذمار', psh: 6.6 },
    { name: 'إب', psh: 6.1 },
    { name: 'تعز', psh: 6.2 },
    { name: 'الحديدة', psh: 6.0 },
    { name: 'عدن', psh: 6.3 },
    { name: 'مأرب', psh: 6.9 },
    { name: 'حضرموت', psh: 6.8 },
    { name: 'لحج', psh: 6.2 },
    { name: 'أبين', psh: 6.2 },
    { name: 'البيضاء', psh: 6.5 },
    { name: 'عمران', psh: 6.5 },
  ];

  const state = {
    filterCat: 'all',
    selectedSystemId: 'deep-well',
    roiMode: 'well',
    powerVal: 25,
    hoursVal: 7,
    dieselPrice: 1.15,
    gov: 'صنعاء',
    gridMode: 'direct',
    activeBoqRef: 'BOQ-2026-25HP',
  };

  const el = (id) => document.getElementById(id);

  function renderSystems() {
    const grid = el('solarSystemsGrid');
    if (!grid) return;
    const list = state.filterCat === 'all' ? SYSTEMS : SYSTEMS.filter((s) => s.cat === state.filterCat);
    const checkSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

    grid.innerHTML = list.map((s) => {
      const sel = s.id === state.selectedSystemId;
      return `
        <article class="sys-card${sel ? ' is-selected' : ''}">
          <div>
            <div class="sys-top">
              <span class="sys-watt">${s.watts}</span>
              <span class="sys-tag">${s.tag}</span>
            </div>
            <h3>${s.name}</h3>
            <p class="sys-sub">${s.subtitle}</p>
            <ul class="sys-specs">
              <li>${checkSvg}<span>${s.panels} لوح شمسي 550W Mono PERC</span></li>
              <li>${checkSvg}<span>${s.inverter}</span></li>
              <li>${checkSvg}<span>${s.battery}</span></li>
              <li>${checkSvg}<span>كفالة 5 سنوات معتمدة</span></li>
            </ul>
          </div>
          <button type="button" class="sys-select-btn" data-sys-id="${s.id}">
            ${sel ? 'محددة حالياً في المقايسة' : 'اعتماد في جدول الكميات BOQ'}
          </button>
        </article>
      `;
    }).join('');
  }

  function calculateRoi() {
    const govObj = GOVS.find((g) => g.name === state.gov) || GOVS[0];
    const kW = state.roiMode === 'well' ? state.powerVal * 0.746 * 1.25 : state.powerVal * 1.15;
    const panelsCount = Math.max(2, Math.ceil((kW * 1000) / 550));
    const kwpTotal = Number(((panelsCount * 550) / 1000).toFixed(1));

    const capexPerKw = state.gridMode === 'hybrid' ? 780 : 490;
    const solarCapex = Math.round(kwpTotal * capexPerKw + 1400);

    const litersPerHour = Math.max(1.2, state.powerVal * 0.28);
    const annualDieselCost = Math.round(litersPerHour * state.hoursVal * 320 * state.dieselPrice);
    const paybackYears = (solarCapex / Math.max(annualDieselCost, 500)).toFixed(1);
    const fiveYearDiesel = annualDieselCost * 5;
    const fiveYearNet = fiveYearDiesel - solarCapex;

    return { govPsh: govObj.psh, panelsCount, kwpTotal, solarCapex, annualDieselCost, paybackYears, fiveYearNet };
  }

  function renderRoiChart(calc) {
    const wrap = el('roiSvgContainer');
    if (!wrap) return;
    const years = [1, 2, 3, 4, 5];
    const maxVal = Math.max(calc.annualDieselCost * 5, calc.solarCapex * 1.2, 5000);
    const w = 520;
    const h = 235;
    const padL = 48;
    const padB = 32;
    const padT = 18;
    const plotW = w - padL - 18;
    const plotH = h - padT - padB;

    const bars = years.map((yr, i) => {
      const dieselAcc = calc.annualDieselCost * yr;
      const barH = Math.round((dieselAcc / maxVal) * plotH);
      const solarH = Math.round((calc.solarCapex / maxVal) * plotH);
      const xBase = padL + i * (plotW / years.length) + 14;
      return `
        <rect x="${xBase}" y="${padT + plotH - barH}" width="24" height="${barH}" rx="4" fill="#C86D14" opacity="0.92" />
        <rect x="${xBase + 28}" y="${padT + plotH - solarH}" width="24" height="${solarH}" rx="4" fill="#0A2942" opacity="0.9" />
        <text x="${xBase + 26}" y="${h - 10}" text-anchor="middle" font-size="11" font-family="Tajawal, sans-serif" fill="#4A5C6D">السنة ${yr}</text>
      `;
    }).join('');

    wrap.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="رسم بياني لمقارنة تكلفة الديزل التراكمية مقابل المنظومة الشمسية">
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#C9C2AE" stroke-width="1.2" />
        <line x1="${padL}" y1="${padT + plotH}" x2="${w - 16}" y2="${padT + plotH}" stroke="#C9C2AE" stroke-width="1.2" />
        ${bars}
      </svg>
    `;
  }

  function updateRoiAndBoq(fromPreset = false) {
    if (el('roiPowerLabel')) {
      el('roiPowerLabel').textContent = state.roiMode === 'well' ? 'قدرة الغطاسة المطلوبة (حصان)' : 'الحمل الصناعي / السكني (كيلو واط)';
    }
    if (el('roiPowerVal')) {
      el('roiPowerVal').textContent = state.roiMode === 'well' ? `${state.powerVal} حصان` : `${state.powerVal} كيلو واط`;
    }
    if (el('roiHoursVal')) el('roiHoursVal').textContent = `${state.hoursVal} ساعات`;
    if (el('roiDieselVal')) el('roiDieselVal').textContent = `$${state.dieselPrice.toFixed(2)} / لتر شامل الصيانة`;

    const calc = calculateRoi();
    if (el('outPanels')) el('outPanels').textContent = `${calc.panelsCount} لوحاً`;
    if (el('outKwp')) el('outKwp').textContent = `${calc.kwpTotal} kWp`;
    if (el('outAnnualSave')) el('outAnnualSave').textContent = `$${calc.annualDieselCost.toLocaleString('en-US')}`;
    if (el('outPayback')) el('outPayback').textContent = `${calc.paybackYears} سنة`;
    if (el('outGovPsh')) el('outGovPsh').textContent = `${calc.govPsh} PSH (${state.gov})`;
    if (el('outFiveYearNet')) el('outFiveYearNet').textContent = `${calc.fiveYearNet >= 0 ? '$' + calc.fiveYearNet.toLocaleString('en-US') : '$0'}`;

    renderRoiChart(calc);

    const sys = SYSTEMS.find((s) => s.id === state.selectedSystemId);
    const panels = fromPreset && sys ? sys.panels : calc.panelsCount;
    const kwp = fromPreset && sys ? sys.watts : `${calc.kwpTotal} kWp`;
    const invText = fromPreset && sys ? sys.inverter : (state.roiMode === 'well' ? `وحدة تحكم زراعية MPPT (${state.powerVal} HP)` : `انفرتر ثلاثي الأطوار (${state.powerVal} kW)`);
    const batText = fromPreset && sys ? sys.battery : (state.gridMode === 'hybrid' ? 'بنك بطاريات ليثيوم / جل احتياطي' : 'ضخ مباشر نهاري MPPT (بدون بطاريات)');
    const ref = `BOQ-2026-${panels}P`;
    state.activeBoqRef = ref;

    if (el('boqRefCode')) el('boqRefCode').textContent = ref;
    if (el('headerBoqCount')) el('headerBoqCount').textContent = String(panels);

    const summaryLabel = fromPreset && sys
      ? `${sys.name} (${sys.panels} لوحاً 550W Mono PERC — ${sys.watts})`
      : `دراسة ${state.powerVal} ${state.roiMode === 'well' ? 'حصان بئر عميق' : 'كيلو واط'} (${calc.panelsCount} لوحاً 550W Mono PERC — محافظة ${state.gov})`;
    if (el('formSelectedSystemName')) el('formSelectedSystemName').textContent = summaryLabel;

    const tbody = el('boqTableBody');
    if (tbody) {
      const rows = [
        ['ألواح الطاقة الشمسية', 'ألواح 550W Mono PERC فائقة الكفاءة (Tier-1)', `${panels} لوح (${kwp})`, 'ضمان أداء 25 سنة / 5 سنوات استبدال'],
        ['وحدة التحكم والانفرتر', invText, 'وحدة قياسية مع حماية ارتفاع الجهد', 'ضمان 3–5 سنوات وصيانة ميدانية'],
        ['تخزين الطاقة / الضخ', batText, 'حسب نظام التشغيل المختار', 'كفاءة استقرار مستمرة'],
        ['الهياكل المعدنية والكوابل', 'قواعد حديد مجلفن مقاوم للرياح وكوابل 6–10 مم DC', 'طقم متكامل مع قواطع أمان وتأريض', 'تركيب واختبار تشغيل ميداني'],
      ];
      tbody.innerHTML = rows.map((r) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td class="num-font">${r[2]}</td><td>${r[3]}</td></tr>`).join('');
    }

    const waBtn = el('boqWaSendBtn');
    if (waBtn) {
      const waNum = typeof SOLAR_CONFIG !== 'undefined' ? SOLAR_CONFIG.whatsappNumber : '967782259937';
      const txt = `أهلاً، أرغب بتسعيرة جدول الكميات (${ref}) لـ: ${summaryLabel} في محافظة ${state.gov}.`;
      waBtn.href = `https://wa.me/${waNum}?text=${encodeURIComponent(txt)}`;
    }
  }

  function renderGovAndFaqs() {
    const chips = el('govChipsList');
    if (chips) {
      chips.innerHTML = GOVS.map((g) => `<span class="gov-chip">${g.name} (<span class="num-font">${g.psh} PSH</span>)</span>`).join('');
    }

    const govSelects = [el('roiGovernorate'), el('srvGov')];
    govSelects.forEach((sel) => {
      if (!sel) return;
      sel.innerHTML = GOVS.map((g) => `<option value="${g.name}">${g.name} (${g.psh} PSH)</option>`).join('');
      sel.value = state.gov;
    });

    const faqWrap = el('solarFaqList');
    if (faqWrap && typeof SOLAR_DATA !== 'undefined' && Array.isArray(SOLAR_DATA.faqs)) {
      faqWrap.innerHTML = SOLAR_DATA.faqs.map((f, idx) => `
        <div class="faq-item">
          <button type="button" class="faq-q" aria-expanded="${idx === 0 ? 'true' : 'false'}">
            <span>${f.q}</span>
            <span class="num-font">${idx === 0 ? '−' : '+'}</span>
          </button>
          <div class="faq-a"${idx === 0 ? '' : ' hidden'}>${f.a}</div>
        </div>
      `).join('');

      faqWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('.faq-q');
        if (!btn) return;
        const ans = btn.nextElementSibling;
        const isOpen = !ans.hasAttribute('hidden');
        faqWrap.querySelectorAll('.faq-a').forEach((a) => a.setAttribute('hidden', ''));
        faqWrap.querySelectorAll('.faq-q').forEach((b) => {
          b.setAttribute('aria-expanded', 'false');
          b.lastElementChild.textContent = '+';
        });
        if (!isOpen) {
          ans.removeAttribute('hidden');
          btn.setAttribute('aria-expanded', 'true');
          btn.lastElementChild.textContent = '−';
        }
      });
    }
  }

  function bindEvents() {
    const filterWrap = el('solarFilterPills');
    if (filterWrap) {
      filterWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-pill');
        if (!btn) return;
        filterWrap.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        state.filterCat = btn.dataset.cat || 'all';
        renderSystems();
      });
    }

    const sysGrid = el('solarSystemsGrid');
    if (sysGrid) {
      sysGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-sys-id]');
        if (!btn) return;
        state.selectedSystemId = btn.dataset.sysId;
        renderSystems();
        updateRoiAndBoq(true);
        const boqSec = el('boq-matrix');
        if (boqSec) boqSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    const modeSwitch = el('roiModeSwitch');
    if (modeSwitch) {
      modeSwitch.addEventListener('click', (e) => {
        const btn = e.target.closest('.mode-btn');
        if (!btn) return;
        modeSwitch.querySelectorAll('.mode-btn').forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        state.roiMode = btn.dataset.mode || 'well';
        updateRoiAndBoq(false);
      });
    }

    el('roiPowerSlider')?.addEventListener('input', (e) => {
      state.powerVal = Number(e.target.value);
      updateRoiAndBoq(false);
    });
    el('roiHoursSlider')?.addEventListener('input', (e) => {
      state.hoursVal = Number(e.target.value);
      updateRoiAndBoq(false);
    });
    el('roiDieselSlider')?.addEventListener('input', (e) => {
      state.dieselPrice = Number(e.target.value) / 100;
      updateRoiAndBoq(false);
    });
    el('roiGovernorate')?.addEventListener('change', (e) => {
      state.gov = e.target.value;
      if (el('srvGov')) el('srvGov').value = state.gov;
      updateRoiAndBoq(false);
    });
    el('roiGridMode')?.addEventListener('change', (e) => {
      state.gridMode = e.target.value;
      updateRoiAndBoq(false);
    });

    el('syncRoiToBoqBtn')?.addEventListener('click', () => {
      updateRoiAndBoq(false);
      el('boq-matrix')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    el('openBoqDrawerBtn')?.addEventListener('click', () => {
      el('boq-matrix')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    el('copyBoqBtn')?.addEventListener('click', () => {
      const text = `مقايسة الشمس للطاقة المتجددة (${state.activeBoqRef})\n${el('formSelectedSystemName')?.textContent || ''}`;
      if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
    });

    const form = el('solarSurveyForm');
    const feedback = el('surveyFeedback');
    if (form && feedback) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (el('srvName')?.value || '').trim();
        const phone = (el('srvPhone')?.value || '').trim();
        if (!name || phone.replace(/\D/g, '').length < 7) {
          feedback.hidden = false;
          feedback.className = 'form-status is-err';
          feedback.textContent = 'يرجى إدخال اسم المزرعة أو المنشأة ورقم الهاتف الصحيح.';
          return;
        }
        const gov = el('srvGov')?.value || state.gov;
        const tl = el('srvTimeline')?.value || '';
        const notes = (el('srvNotes')?.value || '').trim();
        const selected = el('formSelectedSystemName')?.textContent || '';
        const msg = [
          'طلب معاينة هندسية — الشمس للطاقة المتجددة',
          `رقم المقايسة: ${state.activeBoqRef}`,
          `المشروع / الاسم: ${name}`,
          `الهاتف: ${phone}`,
          `المحافظة: ${gov}`,
          `المنظومة المختارة: ${selected}`,
          `موعد التنفيذ: ${tl}`,
          notes ? `تفاصيل الموقع: ${notes}` : '',
        ].filter(Boolean).join('\n');
        const waNum = typeof SOLAR_CONFIG !== 'undefined' ? SOLAR_CONFIG.whatsappNumber : '967782259937';
        const url = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
        feedback.hidden = false;
        feedback.className = 'form-status is-ok';
        feedback.innerHTML = `تم تجهيز طلب الدراسة لـ <strong>${name}</strong>. <a href="${url}" target="_blank" rel="noopener" style="text-decoration:underline;">اضغط هنا لإرسال الطلب عبر واتساب المهندسين</a>`;
      });
    }

    const menuBtn = el('solarMenuBtn');
    const drawer = el('solarMobileDrawer');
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
    renderSystems();
    renderGovAndFaqs();
    updateRoiAndBoq(false);
    bindEvents();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
