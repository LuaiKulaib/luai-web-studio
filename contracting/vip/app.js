'use strict';

(() => {
  const WHATSAPP_NUM = '966559540170';

  const PROPERTY_TYPES = {
    villa:      { label: 'فيلا سكنية',        mult: 1.0 },
    apartment:  { label: 'دور أو شقة',        mult: 0.85 },
    majlis:     { label: 'ملحق ومجلس خارجي', mult: 0.9 },
    commercial: { label: 'مبنى أو معرض تجاري', mult: 1.12 },
  };

  const PACKAGES = [
    { id: 'facade',     name: 'الترميم والواجهات',        sub: 'بروفايل · حجر · معالجة شروخ', ratePerM2: 140, days: 12, warranty: 10 },
    { id: 'insulation', name: 'العوازل المائية والحرارية', sub: 'فوم · بيتومين · اختبار غمر',   ratePerM2: 45,  days: 4,  warranty: 15 },
    { id: 'interior',   name: 'الدهانات والجبس والديكور',  sub: 'جوتن · كناوف · إنارة مخفية',  ratePerM2: 95,  days: 10, warranty: 5 },
    { id: 'majlis',     name: 'تجهيز المجالس والملاحق',    sub: 'بناء · زجاج · تجاليد خشب',    ratePerM2: 260, days: 16, warranty: 10 },
    { id: 'shades',     name: 'السواتر والمظلات',          sub: 'حديد سابك · PVC · لكسان',      ratePerM2: 75,  days: 3,  warranty: 10 },
  ];

  const CASES = [
    {
      district: 'حي الملقا، الرياض',
      scope: 'ترميم واجهة + عزل + دهانات',
      title: 'إعادة تأهيل واجهة فيلا وعزل أسطح متكامل',
      desc: 'معالجة الشروخ السطحية وإعادة لياسة الواجهة وتكسيات حجرية مع تنفيذ عزل فوم بولي يوريثان 5 سم للسطح واختبار غمر 48 ساعة.',
      area: '420 م²',
      duration: '18 يوماً',
      warranty: '15 سنة للعزل',
      img: '../assets/images/facade-renovation.jpg',
    },
    {
      district: 'حي حطين، الرياض',
      scope: 'مجالس + ديكورات جبس وخشب',
      title: 'تشطيب مجلس ضيافة بتجاليد ترافرتين وجوز',
      desc: 'بناء وتشطيب مجلس استقبال مع أسقف جبس بورد بإضاءة خطية مخفية وتجاليد خشبية ودهانات فينوماستيك مطفي.',
      area: '95 م²',
      duration: '14 يوماً',
      warranty: '7 سنوات',
      img: '../assets/images/majlis-decor.jpg',
    },
    {
      district: 'حي الياسمين، الرياض',
      scope: 'سواتر ومظلات سيارات',
      title: 'مظلة كابولية لسيارتين وساتر شرائح ليزر',
      desc: 'تصنيع هيكل حديد سابك مدهون حرارياً وتغطية PVC ألماني كثافة 1100 جم مع تثبيت كيميائي وخصوصية كاملة.',
      area: '64 م²',
      duration: '3 أيام',
      warranty: '10 سنوات',
      img: '../assets/images/shades-pergola.jpg',
    },
    {
      district: 'حي النرجس، الرياض',
      scope: 'دهانات داخلية ومعجون تأسيس',
      title: 'تأسيس وتشطيب دهانات داخلية لدور سكني كامل',
      desc: 'صنفرة ميكانيكية وتأسيس 3 أوجه معجون مع دهانات خالية من الروائح ومقاومة للغسيل في الصالات والممرات.',
      area: '310 م²',
      duration: '8 أيام',
      warranty: '5 سنوات',
      img: '../assets/images/finishes-paint.jpg',
    },
  ];

  let selectedProp = 'villa';
  let selectedPkgs = new Set(['facade', 'insulation', 'interior']);
  let areaM2 = 300;
  let activeCaseIdx = 0;

  const els = {
    mobMenuBtn: document.getElementById('mobMenuBtn'),
    mobDrawer: document.getElementById('mobDrawer'),
    propTabs: document.getElementById('propTabs'),
    packageChecks: document.getElementById('packageChecks'),
    vipAreaRange: document.getElementById('vipAreaRange'),
    vipAreaValue: document.getElementById('vipAreaValue'),
    dossierPropLabel: document.getElementById('dossierPropLabel'),
    dossierBudget: document.getElementById('dossierBudget'),
    dossierDuration: document.getElementById('dossierDuration'),
    dossierWarranty: document.getElementById('dossierWarranty'),
    dossierSelectedList: document.getElementById('dossierSelectedList'),
    pushDossierBtn: document.getElementById('pushDossierBtn'),
    caseTabs: document.getElementById('caseTabs'),
    caseViewer: document.getElementById('caseViewer'),
    dossierForm: document.getElementById('dossierForm'),
    bName: document.getElementById('bName'),
    bPhone: document.getElementById('bPhone'),
    bDistrict: document.getElementById('bDistrict'),
    bScope: document.getElementById('bScope'),
    bNotes: document.getElementById('bNotes'),
    briefReceipt: document.getElementById('briefReceipt'),
  };

  function renderPackages() {
    if (!els.packageChecks) return;
    els.packageChecks.innerHTML = PACKAGES.map((p) => {
      const isSel = selectedPkgs.has(p.id);
      return `
        <button type="button" class="pkg-toggle${isSel ? ' selected' : ''}" data-pkg-id="${p.id}">
          <div>
            <strong>${p.name}</strong>
            <small>${p.sub}</small>
          </div>
          <span class="pkg-mark" aria-hidden="true">${isSel ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : ''}</span>
        </button>
      `;
    }).join('');
  }

  function updateDossier() {
    const prop = PROPERTY_TYPES[selectedProp] || PROPERTY_TYPES.villa;
    const chosen = PACKAGES.filter((p) => selectedPkgs.has(p.id));
    const rateSum = chosen.reduce((s, p) => s + p.ratePerM2, 0);
    const base = Math.round((areaM2 * rateSum * prop.mult) / 500) * 500;
    const high = Math.round((base * 1.28) / 500) * 500;
    const days = chosen.reduce((s, p) => s + p.days, 0) + Math.round(areaM2 / 120);
    const maxW = chosen.reduce((m, p) => Math.max(m, p.warranty), 5);

    if (els.vipAreaValue) els.vipAreaValue.textContent = `${areaM2} m²`;
    if (els.dossierPropLabel) els.dossierPropLabel.textContent = prop.label;
    if (els.dossierBudget) {
      els.dossierBudget.textContent = chosen.length
        ? `${base.toLocaleString('en-US')} – ${high.toLocaleString('en-US')} SAR`
        : 'اختر بنداً واحداً على الأقل';
    }
    if (els.dossierDuration) els.dossierDuration.textContent = chosen.length ? `${days} – ${days + 6} يوم عمل` : '—';
    if (els.dossierWarranty) els.dossierWarranty.textContent = `${maxW} سنة`;
    if (els.dossierSelectedList) {
      els.dossierSelectedList.innerHTML = chosen.length
        ? chosen.map((p) => `<div>— ${p.name} (${p.warranty} سنوات ضمان)</div>`).join('')
        : '<div>لم يتم تحديد بنود بعد.</div>';
    }
  }

  function renderCase() {
    if (!els.caseViewer) return;
    const c = CASES[activeCaseIdx] || CASES[0];
    els.caseViewer.innerHTML = `
      <div class="case-photo">
        <img src="${c.img}" alt="${c.title}" />
      </div>
      <div class="case-info">
        <div>
          <div class="case-meta">${c.district} · ${c.scope}</div>
          <h3>${c.title}</h3>
          <p>${c.desc}</p>
        </div>
        <div class="case-specs">
          <div><span>المساحة</span><strong class="mono">${c.area}</strong></div>
          <div><span>المدة</span><strong>${c.duration}</strong></div>
          <div><span>الضمان</span><strong>${c.warranty}</strong></div>
        </div>
      </div>
    `;
  }

  if (els.mobMenuBtn && els.mobDrawer) {
    els.mobMenuBtn.addEventListener('click', () => {
      const h = els.mobDrawer.hasAttribute('hidden');
      if (h) els.mobDrawer.removeAttribute('hidden');
      else els.mobDrawer.setAttribute('hidden', '');
      els.mobMenuBtn.setAttribute('aria-expanded', String(h));
    });
  }

  if (els.propTabs) {
    els.propTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.prop-tab');
      if (!btn) return;
      els.propTabs.querySelectorAll('.prop-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedProp = btn.dataset.prop || 'villa';
      updateDossier();
    });
  }

  if (els.packageChecks) {
    els.packageChecks.addEventListener('click', (e) => {
      const btn = e.target.closest('.pkg-toggle');
      if (!btn) return;
      const id = btn.dataset.pkgId;
      if (selectedPkgs.has(id)) {
        if (selectedPkgs.size > 1) selectedPkgs.delete(id);
      } else {
        selectedPkgs.add(id);
      }
      renderPackages();
      updateDossier();
    });
  }

  if (els.vipAreaRange) {
    els.vipAreaRange.addEventListener('input', () => {
      areaM2 = Number(els.vipAreaRange.value) || 300;
      updateDossier();
    });
  }

  if (els.pushDossierBtn) {
    els.pushDossierBtn.addEventListener('click', () => {
      const prop = PROPERTY_TYPES[selectedProp] || PROPERTY_TYPES.villa;
      const chosen = PACKAGES.filter((p) => selectedPkgs.has(p.id)).map((p) => p.name);
      if (els.bScope) els.bScope.value = `${prop.label} — ${areaM2} م²`;
      if (els.bNotes) {
        els.bNotes.value = `البنود المطلوبة: ${chosen.join('، ')}\nالميزانية الاسترشادية: ${els.dossierBudget?.textContent || ''}`;
      }
      document.getElementById('brief-form')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  if (els.caseTabs) {
    els.caseTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.case-tab');
      if (!btn) return;
      els.caseTabs.querySelectorAll('.case-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCaseIdx = Number(btn.dataset.case) || 0;
      renderCase();
    });
  }

  if (els.dossierForm) {
    els.dossierForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (els.bName?.value || '').trim();
      const phone = (els.bPhone?.value || '').trim();
      const district = (els.bDistrict?.value || '').trim();
      const scope = (els.bScope?.value || '').trim();
      const notes = (els.bNotes?.value || '').trim();

      if (!name || !phone || !district) {
        if (els.briefReceipt) {
          els.briefReceipt.hidden = false;
          els.briefReceipt.textContent = 'يرجى تعبئة الاسم ورقم الجوال والحي في الرياض قبل الإرسال.';
        }
        return;
      }

      const lines = [
        'طلب معاينة وملف مشروع — الرياض',
        `الاسم: ${name}`,
        `الجوال: ${phone}`,
        `الحي: ${district}`,
      ];
      if (scope) lines.push(`النطاق: ${scope}`);
      if (notes) lines.push(notes);

      if (els.briefReceipt) {
        els.briefReceipt.hidden = false;
        els.briefReceipt.textContent = `تم تجهيز ملف المعاينة لـ ${name} (${district}) وجاري فتح واتساب.`;
      }
      window.open(`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    });
  }

  renderPackages();
  updateDossier();
  renderCase();
})();
