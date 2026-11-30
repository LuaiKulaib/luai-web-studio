'use strict';

(() => {
  const WHATSAPP_NUM = '966559540170';

  const DISCIPLINES = [
    {
      id: 'paints',
      num: '01',
      name: 'الدهانات الداخلية والخارجية',
      tag: 'داخلي / واجهات',
      code: 'SPEC-01 / COATINGS',
      img: 'assets/images/finishes-paint.jpg',
      imgAlt: 'تنفيذ دهانات داخلية متقنة وتشطيب جدران',
      desc: 'تأسيس المعجون على 3 أوجه وصنفرة ميكانيكية مع تنفيذ دهانات جوتن أو الجزيرة المقاومة للرطوبة والغسيل، إضافة إلى رشة الواجهات الخارجية والبروفايل.',
      duration: '3 – 8 أيام حسب المساحة',
      warranty: '5 سنوات على ثبات اللون والتقشر',
      materials: [
        'معجون تأسيس معتمد مع صنفرة إضاءة جانبية لكشف العيوب',
        'دهانات داخلية فينوماستيك مطفي أو ربع لمعة خالية من الروائح',
        'واجهات خارجية مقاومة للأشعة فوق البنفسجية والغبار بالرياض',
      ],
      serviceOption: 'دهانات داخلية وخارجية',
    },
    {
      id: 'insulation',
      num: '02',
      name: 'العوازل المائية والحرارية',
      tag: 'أسطح / خزانات',
      code: 'SPEC-02 / WATERPROOF',
      img: 'assets/images/facade-renovation.jpg',
      imgAlt: 'عزل أسطح وحماية واجهات مباني في الرياض',
      desc: 'معالجة الشروخ والتعشيش وتنفيذ عزل الفوم البولي يوريثان أو لفائف البيتومين والزجاج المائي للأسطح والخزانات ودورات المياه مع اختبار الغمر قبل التبليط.',
      duration: '2 – 5 أيام مع اختبار الغمر',
      warranty: '10 – 15 سنة ضمان ضد التسرب',
      materials: [
        'عزل فوم بولي يوريثان بكثافة هندسية معتمدة لحماية الأسطح من حرارة الصيف',
        'لفائف بيتومين أو عزل إسمنتي مرن للخزانات ودورات المياه',
        'عمل رقبة زجاجية وحماية سطحية بطبقة أكريليك مقاومة للأشعة',
      ],
      serviceOption: 'عوازل مائية وحرارية',
    },
    {
      id: 'decor',
      num: '03',
      name: 'الديكورات والجبس بورد',
      tag: 'أسقف / تجاليد',
      code: 'SPEC-03 / INTERIORS',
      img: 'assets/images/majlis-decor.jpg',
      imgAlt: 'ديكورات جبس بورد وتجاليد خشبية حديثة',
      desc: 'تصميم وتنفيذ أسقف الجبس بورد المقاوم للرطوبة والحريق مع مجاري الإضاءة المخفية، وتجاليد بديل الرخام والخشب والإنارات الخطية.',
      duration: '5 – 12 يوم عمل',
      warranty: '5 سنوات على التركيب والثبات',
      materials: [
        'ألواح جبس بورد سماكة 12.5 مم مع قطاعات صاج مجلفن ثقيلة',
        'معالجة الفواصل بشريط فايبر ومعجون مخصص لمنع التشققات',
        'تكسيات خشبية وبديل رخام بقص ليزر دقيق وحواف نظيفة',
      ],
      serviceOption: 'ديكورات وجبس بورد',
    },
    {
      id: 'renovation',
      num: '04',
      name: 'ترميم المباني والفلل',
      tag: 'تأهيل شامل',
      code: 'SPEC-04 / RENOVATION',
      img: 'assets/images/facade-renovation.jpg',
      imgAlt: 'ترميم واجهة فيلا سكنية في الرياض',
      desc: 'إعادة تأهيل الفلل والشقق القديمة: تكسير وإعادة توزيع السباكة والكهرباء، معالجة الرطوبة والهبوط، تجديد الأرضيات، وتحديث الواجهات بالكامل.',
      duration: '15 – 45 يوماً حسب النطاق',
      warranty: '5 – 10 سنوات على الأعمال المنفذة',
      materials: [
        'فحص إنشائي ومعماري مبدئي قبل البدء في التعديلات الداخلية',
        'تمديدات سباكة حرارية وكهرباء بمقاطع قياسية معتمدة',
        'معالجة التشققات بمواد إيبوكسية وتلبيس حجر أو بروفايل للواجهات',
      ],
      serviceOption: 'ترميم مباني وفلل',
    },
    {
      id: 'construction',
      num: '05',
      name: 'البناء والملاحق والإنشاءات',
      tag: 'عظم / تسليم مفتاح',
      code: 'SPEC-05 / BUILD',
      img: 'assets/images/facade-renovation.jpg',
      imgAlt: 'بناء ملاحق وتوسعة مباني سكنية',
      desc: 'إنشاء الملاحق الأرضية والعلوية وغرف السائقين والاستراحات، عظم مع المواد أو تسليم مفتاح وفق المخططات الهندسية المعتمدة.',
      duration: '25 – 60 يوماً حسب المسطح',
      warranty: '10 سنوات على الهيكل الإنشائي',
      materials: [
        'خرسانة جاهزة وحديد تسليح سابك مطابق للمواصفات السعودية',
        'عزل القواعد والرقاب والميدة قبل الدفان والدك الميكانيكي',
        'إشراف هندسي على مراحل الصب واللياسة والتشطيبات النهائية',
      ],
      serviceOption: 'بناء وملاحق',
    },
    {
      id: 'majlis',
      num: '06',
      name: 'المجالس العربية والحديثة',
      tag: 'ملكية / أرضية',
      code: 'SPEC-06 / MAJLIS',
      img: 'assets/images/majlis-decor.jpg',
      imgAlt: 'تشطيب مجلس استقبال رجالي ونسائي بالرياض',
      desc: 'بناء وتجهيز المجالس الخارجية (المشب والمجالس الزجاجية والملكية) والداخلية من العظم والأسقف والزجاج حتى الإنارة والدهانات.',
      duration: '14 – 28 يوم عمل',
      warranty: '7 سنوات على التشطيب والعزل',
      materials: [
        'عزل صوتي وحراري للجدران والأسقف مع تأسيس التكييف المخفي',
        'زجاج سيكوريت دبل عازل للحرارة بإطارات ألمنيوم مطلي حرارياً',
        'تشطيبات حجر طبيعي أو خشب جوز مع توزيع إنارة متوازن',
      ],
      serviceOption: 'مجالس عربية وحديثة',
    },
    {
      id: 'shades',
      num: '07',
      name: 'السواتر والمظلات الخارجية',
      tag: 'سيارات / أحواش',
      code: 'SPEC-07 / SHADES',
      img: 'assets/images/shades-pergola.jpg',
      imgAlt: 'تركيب مظلات سيارات وسواتر حديدية في الرياض',
      desc: 'تفصيل وتركيب مظلات السيارات والحدائق والبرجولات والسواتر الحديدية والخشبية بأغطية PVC كوري وألماني ولكسان مقاوم للحرارة والرياح.',
      duration: '2 – 4 أيام تركيب',
      warranty: '10 سنوات ضد الصدأ وتغير اللون',
      materials: [
        'تيوبات حديد بسماكات ثقيلة مدهونة فرن حراري مقاوم للصدأ',
        'أغطية PVC كثافة 1100 جم عازلة للشمس والأمطار بنسبة 98%',
        'سواتر شرائح حديد مجلفن أو بديل خشب للخصوصية العالية',
      ],
      serviceOption: 'سواتر ومظلات',
    },
  ];

  const PROJECTS = [
    {
      cat: 'renovation',
      catLabel: 'تشطيب وترميم',
      district: 'حي الملقا، الرياض',
      title: 'تأهيل واجهة فيلا ودهانات خارجية كاملة',
      desc: 'إزالة الدهان القديم ومعالجة اللياسة وتنفيذ بروفايل وتكسيات حجر طبيعي مع إنارة واجهة مخفية.',
      area: '420 م²',
      days: '18 يوماً',
      img: 'assets/images/facade-renovation.jpg',
    },
    {
      cat: 'majlis',
      catLabel: 'مجالس وديكورات',
      district: 'حي حطين، الرياض',
      title: 'تنفيذ مجلس ضيافة بتجاليد خشبية وجبس خطي',
      desc: 'تأسيس جبس بورد بإنارة خطية دافئة مع تجاليد جدارية ودهانات فينوماستيك مطفي هادئ.',
      area: '95 م²',
      days: '14 يوماً',
      img: 'assets/images/majlis-decor.jpg',
    },
    {
      cat: 'shades',
      catLabel: 'سواتر ومظلات',
      district: 'حي الياسمين، الرياض',
      title: 'مظلة سيارات كابولية وساتر شرائح ليزر',
      desc: 'هيكل حديد سماكة 2 مم دهان فرن رمادي فحمي مع تغطية PVC مشدود ومثبت كيميائياً.',
      area: '64 م²',
      days: '3 أيام',
      img: 'assets/images/shades-pergola.jpg',
    },
    {
      cat: 'insulation',
      catLabel: 'عوازل وبناء',
      district: 'حي النرجس، الرياض',
      title: 'عزل سطح فوم 5 سم مع طبقة حماية وميول',
      desc: 'تنظيف السطح ومعالجة الفواصل ورش فوم بولي يوريثان مع طبقة أكريليك عاكسة للحرارة.',
      area: '310 م²',
      days: '4 أيام',
      img: 'assets/images/finishes-paint.jpg',
    },
  ];

  const ESTIMATE_RATES = {
    paints:       { std: [28, 38],   prm: [44, 58],   daysPer100: 4,  warranty: '5 سنوات' },
    insulation:   { std: [32, 42],   prm: [48, 62],   daysPer100: 2,  warranty: '12 سنة' },
    decor:        { std: [85, 115],  prm: [130, 175], daysPer100: 6,  warranty: '5 سنوات' },
    renovation:   { std: [320, 440], prm: [490, 680], daysPer100: 14, warranty: '7 سنوات' },
    construction: { std: [950, 1200],prm: [1350, 1650],daysPer100: 22,warranty: '10 سنوات' },
    majlis:       { std: [480, 650], prm: [720, 960], daysPer100: 12, warranty: '7 سنوات' },
    shades:       { std: [130, 175], prm: [195, 255], daysPer100: 3,  warranty: '10 سنوات' },
  };

  let activeDisciplineId = DISCIPLINES[0].id;
  let activeProjectCat = 'all';
  let estGrade = 'standard';

  const els = {
    menuToggle: document.getElementById('menuToggle'),
    mobileDrawer: document.getElementById('mobileDrawer'),
    disciplineList: document.getElementById('disciplineList'),
    disciplineDetail: document.getElementById('disciplineDetail'),
    projectFilters: document.getElementById('projectFilters'),
    projectsGrid: document.getElementById('projectsGrid'),
    estService: document.getElementById('estService'),
    estArea: document.getElementById('estArea'),
    estAreaReadout: document.getElementById('estAreaReadout'),
    estPriceRange: document.getElementById('estPriceRange'),
    estDuration: document.getElementById('estDuration'),
    estWarranty: document.getElementById('estWarranty'),
    applyEstimateBtn: document.getElementById('applyEstimateBtn'),
    visitRequestForm: document.getElementById('visitRequestForm'),
    clientName: document.getElementById('clientName'),
    clientPhone: document.getElementById('clientPhone'),
    clientDistrict: document.getElementById('clientDistrict'),
    clientService: document.getElementById('clientService'),
    clientArea: document.getElementById('clientArea'),
    clientNotes: document.getElementById('clientNotes'),
    inquiryReceipt: document.getElementById('inquiryReceipt'),
    receiptRef: document.getElementById('receiptRef'),
    receiptSummary: document.getElementById('receiptSummary'),
  };

  function formatNum(n) {
    return Number(n).toLocaleString('en-US');
  }

  function renderDisciplines() {
    if (!els.disciplineList || !els.disciplineDetail) return;

    els.disciplineList.innerHTML = DISCIPLINES.map((d) => {
      const isActive = d.id === activeDisciplineId;
      return `
        <button type="button" class="disc-row${isActive ? ' active' : ''}" data-disc-id="${d.id}" role="tab" aria-selected="${isActive}">
          <span class="disc-row-left">
            <span class="disc-num">${d.num}</span>
            <span class="disc-name">${d.name}</span>
          </span>
          <span class="disc-tag">${d.tag}</span>
        </button>
      `;
    }).join('');

    const current = DISCIPLINES.find((d) => d.id === activeDisciplineId) || DISCIPLINES[0];
    els.disciplineDetail.innerHTML = `
      <div>
        <div class="sheet-media">
          <img src="${current.img}" alt="${current.imgAlt}" />
        </div>
        <div class="sheet-header" style="margin-top: 18px;">
          <h3>${current.name}</h3>
          <span class="sheet-code" dir="ltr">${current.code}</span>
        </div>
        <p class="sheet-desc" style="margin-top: 12px;">${current.desc}</p>
        <div class="sheet-specs" style="margin-top: 16px;">
          <div>
            <span>مدة التنفيذ المعتادة</span>
            <strong>${current.duration}</strong>
          </div>
          <div>
            <span>الضمان الفني</span>
            <strong>${current.warranty}</strong>
          </div>
        </div>
        <ul class="sheet-materials" style="margin-top: 14px;">
          ${current.materials.map((m) => `<li>${m}</li>`).join('')}
        </ul>
      </div>
      <div>
        <button type="button" class="btn-solid" id="selectDisciplineForVisit">
          طلب معاينة لبند: ${current.name}
        </button>
      </div>
    `;

    const visitBtn = document.getElementById('selectDisciplineForVisit');
    if (visitBtn && els.clientService) {
      visitBtn.addEventListener('click', () => {
        els.clientService.value = current.serviceOption;
        document.getElementById('visit-form')?.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }

  function renderProjects() {
    if (!els.projectsGrid) return;
    const list = activeProjectCat === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.cat === activeProjectCat);

    els.projectsGrid.innerHTML = list.map((p) => `
      <article class="project-card">
        <div class="project-img-wrap">
          <img src="${p.img}" alt="${p.title}" loading="lazy" />
        </div>
        <div class="project-body">
          <div class="project-meta">
            <span>${p.catLabel}</span>
            <span>${p.district}</span>
          </div>
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <div class="project-stats">
            <span>المساحة: <strong class="mono">${p.area}</strong></span>
            <span>مدة الإنجاز: <strong>${p.days}</strong></span>
          </div>
        </div>
      </article>
    `).join('');
  }

  function updateEstimator() {
    if (!els.estService || !els.estArea) return;
    const key = els.estService.value;
    const area = Number(els.estArea.value) || 120;
    const cfg = ESTIMATE_RATES[key] || ESTIMATE_RATES.paints;
    const [minRate, maxRate] = estGrade === 'premium' ? cfg.prm : cfg.std;

    const minTotal = Math.round((area * minRate) / 50) * 50;
    const maxTotal = Math.round((area * maxRate) / 50) * 50;
    const minDays = Math.max(2, Math.round((area / 100) * cfg.daysPer100));
    const maxDays = minDays + Math.max(2, Math.round(minDays * 0.35));

    if (els.estAreaReadout) els.estAreaReadout.textContent = `${area} m²`;
    if (els.estPriceRange) els.estPriceRange.textContent = `${formatNum(minTotal)} – ${formatNum(maxTotal)} SAR`;
    if (els.estDuration) els.estDuration.textContent = `${minDays} – ${maxDays} يوم عمل`;
    if (els.estWarranty) els.estWarranty.textContent = cfg.warranty;
  }

  if (els.menuToggle && els.mobileDrawer) {
    els.menuToggle.addEventListener('click', () => {
      const isHidden = els.mobileDrawer.hasAttribute('hidden');
      if (isHidden) {
        els.mobileDrawer.removeAttribute('hidden');
        els.menuToggle.setAttribute('aria-expanded', 'true');
      } else {
        els.mobileDrawer.setAttribute('hidden', '');
        els.menuToggle.setAttribute('aria-expanded', 'false');
      }
    });

    els.mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        els.mobileDrawer.setAttribute('hidden', '');
        els.menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (els.disciplineList) {
    els.disciplineList.addEventListener('click', (e) => {
      const btn = e.target.closest('.disc-row');
      if (!btn) return;
      activeDisciplineId = btn.dataset.discId;
      renderDisciplines();
    });
  }

  if (els.projectFilters) {
    els.projectFilters.addEventListener('click', (e) => {
      const tab = e.target.closest('.filter-tab');
      if (!tab) return;
      els.projectFilters.querySelectorAll('.filter-tab').forEach((b) => b.classList.remove('active'));
      tab.classList.add('active');
      activeProjectCat = tab.dataset.cat || 'all';
      renderProjects();
    });
  }

  document.querySelectorAll('.tier-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tier-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      estGrade = btn.dataset.grade || 'standard';
      updateEstimator();
    });
  });

  if (els.estService) els.estService.addEventListener('change', updateEstimator);
  if (els.estArea) els.estArea.addEventListener('input', updateEstimator);

  if (els.applyEstimateBtn) {
    els.applyEstimateBtn.addEventListener('click', () => {
      const selectedDisc = DISCIPLINES.find((d) => d.id === els.estService.value);
      if (selectedDisc && els.clientService) {
        els.clientService.value = selectedDisc.serviceOption;
      }
      if (els.clientArea && els.estArea && els.estPriceRange) {
        els.clientArea.value = `${els.estArea.value} م² (تقدير مبدئي: ${els.estPriceRange.textContent})`;
      }
      document.getElementById('visit-form')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  if (els.visitRequestForm) {
    els.visitRequestForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (els.clientName?.value || '').trim();
      const phone = (els.clientPhone?.value || '').trim();
      const district = (els.clientDistrict?.value || '').trim();
      const service = els.clientService?.value || '';
      const area = (els.clientArea?.value || '').trim();
      const notes = (els.clientNotes?.value || '').trim();

      if (!name || !phone || !district) {
        if (els.inquiryReceipt && els.receiptRef && els.receiptSummary) {
          els.inquiryReceipt.hidden = false;
          els.receiptRef.textContent = 'تنبيه';
          els.receiptSummary.textContent = 'يرجى تعبئة الاسم ورقم الجوال والحي في الرياض قبل إرسال الطلب.';
        }
        return;
      }

      const ref = `RYD-${String(Math.floor(100 + Math.random() * 899))}`;
      const lines = [
        `طلب معاينة ورفع مقاسات (${ref})`,
        `الاسم: ${name}`,
        `الجوال: ${phone}`,
        `الموقع: ${district} — الرياض`,
        `البند: ${service}`,
      ];
      if (area) lines.push(`المساحة / التقدير: ${area}`);
      if (notes) lines.push(`ملاحظات: ${notes}`);

      if (els.inquiryReceipt && els.receiptRef && els.receiptSummary) {
        els.inquiryReceipt.hidden = false;
        els.receiptRef.textContent = ref;
        els.receiptSummary.textContent = `${name} — ${district} · البند: ${service}. جاري فتح واتساب لإرسال تفاصيل المعاينة.`;
      }

      const url = `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(url, '_blank', 'noopener');
    });
  }

  renderDisciplines();
  renderProjects();
  updateEstimator();
})();
