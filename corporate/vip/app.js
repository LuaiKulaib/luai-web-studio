/* =========================================================
   app.js — مجموعة الأفق القابضة (Swiss Architectural Monograph)
   ========================================================= */
'use strict';

(function () {
  const VIEW_DATA = {
    pillars: [
      { code: 'DIV-01', title: 'المقاولات والإنشاءات', desc: 'تنفيذ المباني الإدارية والمجمعات السكنية والبنية التحتية وفق أعلى مواصفات الخرسانة والأعمال الكهروميكانيكية.' },
      { code: 'DIV-02', title: 'الاستشارات والإشراف الهندسي', desc: 'دراسات الجدوى، التصاميم التنفيذية، ومراقبة الجودة والمطابقة الميدانية من التأسيس وحتى التسليم النهائي.' },
      { code: 'DIV-03', title: 'التوريدات والعقود الحكومية', desc: 'تجهيز المناقصات وسلاسل الإمداد للمعدات الصناعية وأنظمة الطاقة الاحتياطية للشركات والمنظمات.' },
    ],
    governance: [
      { code: 'ISO 9001:2015', title: 'إدارة الجودة المؤسسية', desc: 'توثيق كامل للمراحل الإنشائية ومواد الفحص المختبري واعتماد المخططات قبل كل صب أو تركيب.' },
      { code: 'ISO 45001 HSE', title: 'الصحة والسلامة المهنية', desc: 'تطبيق اشتراطات السلامة في المواقع وتدريب المشرفين للوصول إلى سجل أعمال خالٍ من الإصابات.' },
      { code: 'GOVERNANCE', title: 'الشفافية والامتثال للمناقصات', desc: 'تقارير تقدم مالية وهندسية دورية وفواتير مطابقة للاعتمادات الضريبية والمستندات القانونية.' },
    ],
    specs: [
      { code: 'DOC-01', title: 'التصنيف الهندسي والمالي', desc: 'مقاول واستشاري فئة أولى بمستندات سارية متاحة فورياً للجان الفحص والتأهيل المسبق.' },
      { code: 'DOC-02', title: 'سجل السوابق والضمانات', desc: 'أكثر من 140 مشروعاً مسلماً في صنعاء وعدن والرياض مع ضمانات حسن التنفيذ والصيانة الدورية.' },
      { code: 'DOC-03', title: 'خطط التوريد السريعة', desc: 'جاهزية لتنفيذ عقود الإمداد والتأهيل خلال جداول زمنية صارمة عبر مستودعاتنا ومكاتبنا الإقليمية.' },
    ],
  };

  const state = {
    view: 'pillars',
    filter: 'all',
  };

  const el = (id) => document.getElementById(id);

  function renderViewStage() {
    const stage = el('corpViewStage');
    if (!stage) return;
    const list = VIEW_DATA[state.view] || VIEW_DATA.pillars;
    stage.innerHTML = `<div class="exec-stage-grid">${list.map((item) => `
      <article class="stage-card">
        <div class="stage-code">${item.code}</div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </article>
    `).join('')}</div>`;
  }

  function renderProjects() {
    const grid = el('corpProjectsGrid');
    if (!grid || typeof CORP_DATA === 'undefined') return;
    const list = state.filter === 'all' ? CORP_DATA.projects : CORP_DATA.projects.filter((p) => p.cat === state.filter);
    grid.innerHTML = list.map((p) => {
      const img = p.image.startsWith('../') ? p.image : '../' + p.image;
      return `
        <article class="project-card">
          <img src="${img}" alt="${p.title}" loading="lazy" />
          <div class="project-body">
            <div class="project-meta">
              <span>${p.catLabel}</span>
              <span class="num-font">${p.year}</span>
            </div>
            <h3>${p.title}</h3>
            <p>${p.scope}</p>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderLeadershipAndBranches() {
    if (typeof CORP_DATA === 'undefined') return;
    const leadersWrap = el('corpLeadersList');
    if (leadersWrap) {
      leadersWrap.innerHTML = CORP_DATA.leadership.map((l) => `
        <div class="leader-row">
          <div><strong>${l.name}</strong><span>${l.role}</span></div>
          <p>${l.bio}</p>
        </div>
      `).join('');
    }

    const branchesWrap = el('corpBranchesList');
    if (branchesWrap) {
      branchesWrap.innerHTML = CORP_DATA.branches.map((b) => `
        <div class="branch-item">
          <strong>${b.city}</strong>
          <span>${b.address}</span>
          <small>${b.hours}</small>
        </div>
      `).join('');
    }

    const faqsWrap = el('corpFaqsCompact');
    if (faqsWrap) {
      faqsWrap.innerHTML = CORP_DATA.faqs.map((f) => `
        <div class="faq-row">
          <strong>${f.q}</strong>
          <p>${f.a}</p>
        </div>
      `).join('');
    }
  }

  function bindEvents() {
    el('corpViewTabs')?.addEventListener('click', (e) => {
      const tab = e.target.closest('.exec-tab');
      if (!tab) return;
      document.querySelectorAll('#corpViewTabs .exec-tab').forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      state.view = tab.dataset.view || 'pillars';
      renderViewStage();
    });

    el('projectFilters')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.p-filter');
      if (!btn) return;
      document.querySelectorAll('#projectFilters .p-filter').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.filter = btn.dataset.filter || 'all';
      renderProjects();
    });

    el('headerAssignBtn')?.addEventListener('click', () => {
      el('prequal')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    const form = el('corpPrequalForm');
    const feedback = el('pqFeedback');
    if (form && feedback) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const org = (el('pqOrg')?.value || '').trim();
        const name = (el('pqName')?.value || '').trim();
        const phone = (el('pqPhone')?.value || '').trim();
        const email = (el('pqEmail')?.value || '').trim();
        const sector = el('pqSector')?.value || '';
        const branch = el('pqBranch')?.value || '';
        const scope = (el('pqScope')?.value || '').trim();
        const docs = [...document.querySelectorAll('#pqDocsGrid input[type="checkbox"]:checked')].map((i) => i.value);

        if (!org || !name || phone.replace(/\D/g, '').length < 7 || !scope) {
          feedback.hidden = false;
          feedback.className = 'form-status is-err';
          feedback.textContent = 'يرجى استكمال اسم الجهة، اسم المفوض، رقم الهاتف الصحيح، ونطاق العمل المطلوب.';
          return;
        }

        const msg = [
          'طلب تأهيل مسبق ومناقصة — مجموعة الأفق القابضة',
          `الجهة الطالبة: ${org}`,
          `المفوض: ${name}`,
          `الهاتف: ${phone}`,
          email ? `البريد: ${email}` : '',
          `القطاع الهندسي: ${sector}`,
          `المكتب الإقليمي: ${branch}`,
          `الوثائق المحددة: ${docs.length ? docs.join('، ') : 'حسب كراسة الشروط'}`,
          `نطاق العمل: ${scope}`,
        ].filter(Boolean).join('\n');

        const waNum = typeof CORP_CONFIG !== 'undefined' ? CORP_CONFIG.whatsappNumber : '967782259937';
        const contractsEmail = typeof CORP_CONFIG !== 'undefined' ? CORP_CONFIG.contractsEmail : 'contracts@alofoq-group.ye';
        const waUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
        const mailUrl = `mailto:${contractsEmail}?subject=${encodeURIComponent('طلب تأهيل ومناقصة — ' + org)}&body=${encodeURIComponent(msg)}`;

        feedback.hidden = false;
        feedback.className = 'form-status is-ok';
        feedback.innerHTML = `تم إعداد ملف التأهيل بنجاح باسم <strong>${org}</strong>: <a href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:underline;margin-inline:8px;">إرسال عبر واتساب</a> | <a href="${mailUrl}" style="text-decoration:underline;">إرسال عبر البريد (${contractsEmail})</a>`;
      });
    }

    const menuBtn = el('corpMenuToggle');
    const drawer = el('corpMobileDrawer');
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
    renderViewStage();
    renderProjects();
    renderLeadershipAndBranches();
    bindEvents();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
