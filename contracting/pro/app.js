'use strict';

(() => {
  const WHATSAPP_NUM = '966559540170';
  const SAR_TO_USD = 3.75;

  const SERVICES = [
    { id: 'paints', num: '01', name: 'الدهانات الداخلية والخارجية', tag: 'جوتن / الجزيرة', stdRate: 33, engRate: 51, days100: 4, desc: 'تأسيس معجون 3 أوجه وصنفرة إضاءة جانبية، مع دهانات داخلية مطفي أو خارجية مقاومة للحرارة.' },
    { id: 'insulation', num: '02', name: 'العوازل المائية والحرارية', tag: 'فوم / بيتومين', stdRate: 37, engRate: 55, days100: 2, desc: 'عزل أسطح وخزانات ودورات مياه مع اختبار الغمر 48 ساعة وضمان حتى 15 سنة.' },
    { id: 'decor', num: '03', name: 'الديكورات والجبس بورد', tag: 'كناوف / تجاليد', stdRate: 100, engRate: 152, days100: 6, desc: 'أسقف جبس بورد مقاومة للرطوبة، مجاري إنارة خطية، وبديل الخشب والرخام.' },
    { id: 'renovation', num: '04', name: 'ترميم المباني والفلل', tag: 'تأهيل شامل', stdRate: 380, engRate: 585, days100: 14, desc: 'معالجة الشروخ والرطوبة، تحديث السباكة والكهرباء، وتجديد الأرضيات والواجهات.' },
    { id: 'construction', num: '05', name: 'البناء والملاحق', tag: 'عظم / مفتاح', stdRate: 1075, engRate: 1500, days100: 22, desc: 'بناء ملاحق أرضية وعلوية وغرف سائقين بحديد سابك وخرسانة جاهزة وإشراف هندسي.' },
    { id: 'majlis', num: '06', name: 'المجالس العربية والحديثة', tag: 'ملكية / أرضية', stdRate: 565, engRate: 840, days100: 12, desc: 'تصميم وتنفيذ المجالس الخارجية والزجاجية مع العزل الحراري والصوتي والتشطيب الكامل.' },
    { id: 'shades', num: '07', name: 'السواتر والمظلات', tag: 'PVC / حديد / لكسان', stdRate: 152, engRate: 225, days100: 3, desc: 'مظلات سيارات كابولية ومشدودة وسواتر شرائح ليزر بدهان فرن مقاوم للصدأ.' },
  ];

  const PROJECTS = [
    { cat: 'facade', catLabel: 'واجهات وترميم', district: 'حي الملقا، الرياض', title: 'ترميم وتجديد واجهة فيلا حجرية (420 م²)', desc: 'معالجة التشققات وتنفيذ بروفايل وتكسيات حجرية مع إنارة واجهة مخفية.', img: '../assets/images/facade-renovation.jpg' },
    { cat: 'majlis', catLabel: 'مجالس وديكورات', district: 'حي حطين، الرياض', title: 'تشطيب مجلس ضيافة وتجاليد جوز (95 م²)', desc: 'جبس بورد خطي، تجاليد خشب وترافرتين، ودهان مطفي خالٍ من الروائح.', img: '../assets/images/majlis-decor.jpg' },
    { cat: 'shades', catLabel: 'سواتر ومظلات', district: 'حي الياسمين، الرياض', title: 'مظلة سيارات كابولية وساتر شرائح (64 م²)', desc: 'هيكل حديد سابك بدهان فرن فحمي وتغطية PVC ألماني كثافة 1100 جم.', img: '../assets/images/shades-pergola.jpg' },
    { cat: 'facade', catLabel: 'دهانات وعوازل', district: 'حي النرجس، الرياض', title: 'تأسيس دهانات فينوماستيك وعزل سطح (310 م²)', desc: 'معجون 3 أوجه للداخل وعزل فوم بولي يوريثان 5 سم للسطح مع طبقة حماية.', img: '../assets/images/finishes-paint.jpg' },
  ];

  let boqItems = [
    { uid: 'b-1', serviceId: 'paints', name: 'الدهانات الداخلية والخارجية', area: 150, grade: 'standard' },
  ];
  let currency = 'SAR';
  let grade = 'standard';
  let activeProjCat = 'all';

  const els = {
    menuToggle: document.getElementById('menuToggle'),
    mobileDrawer: document.getElementById('mobileDrawer'),
    servicesGrid: document.getElementById('servicesGrid'),
    boqServiceSelect: document.getElementById('boqServiceSelect'),
    boqAreaInput: document.getElementById('boqAreaInput'),
    boqAreaDisplay: document.getElementById('boqAreaDisplay'),
    addBoqItemBtn: document.getElementById('addBoqItemBtn'),
    clearBoqBtn: document.getElementById('clearBoqBtn'),
    boqList: document.getElementById('boqList'),
    boqTotalCost: document.getElementById('boqTotalCost'),
    boqTotalDays: document.getElementById('boqTotalDays'),
    boqCount: document.getElementById('boqCount'),
    sendBoqToFormBtn: document.getElementById('sendBoqToFormBtn'),
    projFilters: document.getElementById('projFilters'),
    projGrid: document.getElementById('projGrid'),
    openBoqBtn: document.getElementById('openBoqBtn'),
    boqDrawer: document.getElementById('boqDrawer'),
    drawerBackdrop: document.getElementById('drawerBackdrop'),
    closeDrawerBtn: document.getElementById('closeDrawerBtn'),
    drawerBody: document.getElementById('drawerBody'),
    drawerTotalCost: document.getElementById('drawerTotalCost'),
    drawerApplyBtn: document.getElementById('drawerApplyBtn'),
    visitForm: document.getElementById('visitForm'),
    vName: document.getElementById('vName'),
    vPhone: document.getElementById('vPhone'),
    vDistrict: document.getElementById('vDistrict'),
    vScope: document.getElementById('vScope'),
    vNotes: document.getElementById('vNotes'),
    visitStatus: document.getElementById('visitStatus'),
  };

  function formatMoney(sar) {
    if (currency === 'USD') {
      return `${Math.round(sar / SAR_TO_USD).toLocaleString('en-US')} USD`;
    }
    return `${Math.round(sar).toLocaleString('en-US')} SAR`;
  }

  function itemCost(item) {
    const svc = SERVICES.find((s) => s.id === item.serviceId) || SERVICES[0];
    const rate = item.grade === 'engineered' ? svc.engRate : svc.stdRate;
    return Math.round((item.area * rate) / 50) * 50;
  }

  function itemDays(item) {
    const svc = SERVICES.find((s) => s.id === item.serviceId) || SERVICES[0];
    return Math.max(2, Math.round((item.area / 100) * svc.days100));
  }

  function renderServices() {
    if (!els.servicesGrid) return;
    els.servicesGrid.innerHTML = SERVICES.map((s) => `
      <article class="svc-card">
        <div>
          <div class="svc-top">
            <span class="mono">${s.num}</span>
            <span>${s.tag}</span>
          </div>
          <h3>${s.name}</h3>
          <p>${s.desc}</p>
        </div>
        <div class="svc-foot">
          <span class="svc-rate mono" dir="ltr">~${formatMoney(s.stdRate)}/m²</span>
          <button type="button" class="btn-mini" data-quick-add="${s.id}">أضف للمقايسة</button>
        </div>
      </article>
    `).join('');

    if (els.boqServiceSelect && !els.boqServiceSelect.options.length) {
      els.boqServiceSelect.innerHTML = SERVICES.map((s) => `<option value="${s.id}">${s.name}</option>`).join('');
    }
  }

  function renderBoq() {
    const totalSar = boqItems.reduce((sum, i) => sum + itemCost(i), 0);
    const totalDays = boqItems.reduce((sum, i) => sum + itemDays(i), 0);

    if (els.boqCount) els.boqCount.textContent = String(boqItems.length);
    if (els.boqTotalCost) els.boqTotalCost.textContent = formatMoney(totalSar);
    if (els.drawerTotalCost) els.drawerTotalCost.textContent = formatMoney(totalSar);
    if (els.boqTotalDays) els.boqTotalDays.textContent = totalDays ? `${totalDays} يوم عمل تقريباً` : '0 أيام';

    const markup = boqItems.length
      ? boqItems.map((i) => `
          <div class="boq-item">
            <div>
              <strong>${i.name}</strong>
              <small>${i.area} م² · ${i.grade === 'engineered' ? 'نخب أول هندسي' : 'قياسي معتمد'}</small>
            </div>
            <div class="boq-item-right">
              <span class="mono" dir="ltr">${formatMoney(itemCost(i))}</span>
              <button type="button" class="rm-btn" data-rm-uid="${i.uid}" aria-label="حذف">&times;</button>
            </div>
          </div>
        `).join('')
      : '<div class="boq-empty">لا توجد بنود مضافة بعد — اختر بنداً من القائمة أعلاه للبدء.</div>';

    if (els.boqList) els.boqList.innerHTML = markup;
    if (els.drawerBody) els.drawerBody.innerHTML = markup;
  }

  function renderProjects() {
    if (!els.projGrid) return;
    const list = activeProjCat === 'all' ? PROJECTS : PROJECTS.filter((p) => p.cat === activeProjCat);
    els.projGrid.innerHTML = list.map((p) => `
      <article class="proj-card">
        <img src="${p.img}" alt="${p.title}" loading="lazy" />
        <div class="proj-body">
          <div class="proj-meta">
            <span>${p.catLabel}</span>
            <span>${p.district}</span>
          </div>
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
        </div>
      </article>
    `).join('');
  }

  function applyBoqToVisit() {
    if (!boqItems.length) return;
    const summary = boqItems.map((i) => `- ${i.name}: ${i.area} م² (${i.grade === 'engineered' ? 'نخب أول' : 'قياسي'})`).join('\n');
    const total = els.boqTotalCost ? els.boqTotalCost.textContent : '';
    if (els.vScope) els.vScope.value = boqItems.map((i) => i.name).join(' + ');
    if (els.vNotes) els.vNotes.value = `بنود المقايسة التقديرية (${total}):\n${summary}`;
    if (els.boqDrawer) els.boqDrawer.setAttribute('hidden', '');
    document.getElementById('visit')?.scrollIntoView({ behavior: 'smooth' });
  }

  if (els.menuToggle && els.mobileDrawer) {
    els.menuToggle.addEventListener('click', () => {
      const hidden = els.mobileDrawer.hasAttribute('hidden');
      if (hidden) els.mobileDrawer.removeAttribute('hidden');
      else els.mobileDrawer.setAttribute('hidden', '');
      els.menuToggle.setAttribute('aria-expanded', String(hidden));
    });
  }

  if (els.servicesGrid) {
    els.servicesGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-quick-add]');
      if (!btn) return;
      const svc = SERVICES.find((s) => s.id === btn.dataset.quickAdd);
      if (!svc) return;
      boqItems.push({ uid: `b-${Date.now()}`, serviceId: svc.id, name: svc.name, area: 80, grade });
      renderBoq();
      if (els.boqServiceSelect) els.boqServiceSelect.value = svc.id;
    });
  }

  if (els.boqAreaInput) {
    els.boqAreaInput.addEventListener('input', () => {
      if (els.boqAreaDisplay) els.boqAreaDisplay.textContent = `${els.boqAreaInput.value} m²`;
    });
  }

  document.querySelectorAll('.grade-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.grade-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      grade = btn.dataset.grade || 'standard';
    });
  });

  document.querySelectorAll('.curr-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.curr-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currency = btn.dataset.curr || 'SAR';
      renderServices();
      renderBoq();
    });
  });

  if (els.addBoqItemBtn) {
    els.addBoqItemBtn.addEventListener('click', () => {
      const svc = SERVICES.find((s) => s.id === els.boqServiceSelect?.value) || SERVICES[0];
      const area = Number(els.boqAreaInput?.value) || 100;
      boqItems.push({ uid: `b-${Date.now()}-${Math.floor(Math.random() * 99)}`, serviceId: svc.id, name: svc.name, area, grade });
      renderBoq();
    });
  }

  if (els.clearBoqBtn) {
    els.clearBoqBtn.addEventListener('click', () => {
      boqItems = [];
      renderBoq();
    });
  }

  document.addEventListener('click', (e) => {
    const rm = e.target.closest('[data-rm-uid]');
    if (!rm) return;
    boqItems = boqItems.filter((i) => i.uid !== rm.dataset.rmUid);
    renderBoq();
  });

  if (els.projFilters) {
    els.projFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('.pf-btn');
      if (!btn) return;
      els.projFilters.querySelectorAll('.pf-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeProjCat = btn.dataset.cat || 'all';
      renderProjects();
    });
  }

  if (els.openBoqBtn && els.boqDrawer) {
    els.openBoqBtn.addEventListener('click', () => els.boqDrawer.removeAttribute('hidden'));
  }
  if (els.closeDrawerBtn && els.boqDrawer) {
    els.closeDrawerBtn.addEventListener('click', () => els.boqDrawer.setAttribute('hidden', ''));
  }
  if (els.drawerBackdrop && els.boqDrawer) {
    els.drawerBackdrop.addEventListener('click', () => els.boqDrawer.setAttribute('hidden', ''));
  }

  if (els.sendBoqToFormBtn) els.sendBoqToFormBtn.addEventListener('click', applyBoqToVisit);
  if (els.drawerApplyBtn) els.drawerApplyBtn.addEventListener('click', applyBoqToVisit);

  if (els.visitForm) {
    els.visitForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (els.vName?.value || '').trim();
      const phone = (els.vPhone?.value || '').trim();
      const district = (els.vDistrict?.value || '').trim();
      const scope = (els.vScope?.value || '').trim();
      const notes = (els.vNotes?.value || '').trim();

      if (!name || !phone || !district) {
        if (els.visitStatus) {
          els.visitStatus.hidden = false;
          els.visitStatus.textContent = 'يرجى تعبئة الاسم ورقم الجوال والحي بالرياض قبل الإرسال.';
        }
        return;
      }

      const lines = [
        'طلب معاينة ومقايسة — الرياض',
        `الاسم: ${name}`,
        `الجوال: ${phone}`,
        `الحي: ${district}`,
      ];
      if (scope) lines.push(`نطاق العمل: ${scope}`);
      if (notes) lines.push(notes);

      if (els.visitStatus) {
        els.visitStatus.hidden = false;
        els.visitStatus.textContent = `تم تجهيز الطلب لـ ${name} (${district}) وجاري فتح واتساب.`;
      }
      window.open(`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    });
  }

  renderServices();
  renderBoq();
  renderProjects();
})();
