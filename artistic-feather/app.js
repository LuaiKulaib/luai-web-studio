'use strict';

(() => {
  const WORKS = [
    { cat: 'signs', tag: 'أحرف مضيئة ودعاية', title: 'لوحة أرامكو الداخلية (Riyas NGL Projects)', img: 'assets/images/sign-aramco.jpg' },
    { cat: 'signs', tag: 'أحرف مضيئة ودعاية', title: 'شعار وإضاءة إثراء الدمام العقارية (Ithra)', img: 'assets/images/sign-ithra.jpg' },
    { cat: 'signs', tag: 'أحرف مضيئة ودعاية', title: 'أحرف مضيئة — شاورمجي (Shawermagy)', img: 'assets/images/sign-shawermagy.jpg' },
    { cat: 'signs', tag: 'أحرف مضيئة ودعاية', title: 'واجهة وأحرف مضيئة — آي حاسبات (iHASIBAT)', img: 'assets/images/sign-ihasibat.jpg' },
    { cat: 'signs', tag: 'أحرف مضيئة ودعاية', title: 'واجهة ولوحة المهنا لغيار زيوت السيارات', img: 'assets/images/sign-almuhana.jpg' },
    { cat: 'signs', tag: 'أحرف مضيئة ودعاية', title: 'تصنيع وتجميع الأحرف المضيئة والزنكور', img: 'assets/images/sign-workshop.jpg' },
    { cat: 'cladding', tag: 'واجهات كلادينج', title: 'واجهة كلادينج ولوحة مضيئة — نجم المتحدة (United Star)', img: 'assets/images/cladding-unitedstar.jpg' },
    { cat: 'cladding', tag: 'واجهات كلادينج', title: 'واجهة كلادينج وأحرف بارزة — عيادات النخبة التخصصية', img: 'assets/images/cladding-2.jpg' },
    { cat: 'cladding', tag: 'واجهات كلادينج', title: 'تكسية كلادينج مثقبة وشعار بارز — مركز خدمات السيارات', img: 'assets/images/cladding-1.jpg' },
    { cat: 'cement', tag: 'أسمنت بورد', title: 'تكسية واجهة أسمنت بورد خارجية', img: 'assets/images/cement-1.jpg' },
    { cat: 'cement', tag: 'أسمنت بورد', title: 'تأسيس وتغليف واجهة تجارية أسمنت بورد', img: 'assets/images/cement-2.jpg' },
    { cat: 'contracting', tag: 'مقاولات وتشطيبات', title: 'إنارة وتأهيل واجهة مبنى تجاري ليلي', img: 'assets/images/contract-building.jpg' },
    { cat: 'contracting', tag: 'مقاولات وتشطيبات', title: 'تشطيب أقواس جبسية وإنارة داخلية', img: 'assets/images/contract-interior.jpg' },
    { cat: 'events', tag: 'فعاليات وتغليف مركبات', title: 'تجهيز وتغليف فعالية «واحة الشرقية»', img: 'assets/images/events-sharqia.jpg' },
    { cat: 'events', tag: 'فعاليات وتغليف مركبات', title: 'تغليف مركبات الجهات — الهيئة العامة للطرق', img: 'assets/images/fleet-roads.jpg' },
  ];

  let activeCat = 'all';
  let currentList = WORKS;
  let lbIndex = 0;

  const els = {
    menuBtn: document.getElementById('menuBtn'),
    mobileNav: document.getElementById('mobileNav'),
    portfolioFilters: document.getElementById('portfolioFilters'),
    portfolioGrid: document.getElementById('portfolioGrid'),
    quoteForm: document.getElementById('quoteForm'),
    qName: document.getElementById('qName'),
    qPhone: document.getElementById('qPhone'),
    qSector: document.getElementById('qSector'),
    qCity: document.getElementById('qCity'),
    qSalesLine: document.getElementById('qSalesLine'),
    qNotes: document.getElementById('qNotes'),
    quoteStatus: document.getElementById('quoteStatus'),
    lightbox: document.getElementById('lightbox'),
    lbImg: document.getElementById('lbImg'),
    lbCaption: document.getElementById('lbCaption'),
    lbCloseBtn: document.getElementById('lbCloseBtn'),
    lbCloseArea: document.getElementById('lbCloseArea'),
    lbPrevBtn: document.getElementById('lbPrevBtn'),
    lbNextBtn: document.getElementById('lbNextBtn'),
  };

  function renderPortfolio() {
    if (!els.portfolioGrid) return;
    currentList = activeCat === 'all' ? WORKS : WORKS.filter((w) => w.cat === activeCat);
    els.portfolioGrid.innerHTML = currentList.map((w, idx) => `
      <article class="port-card" tabindex="0" role="button" aria-label="عرض صورة ${w.title}" data-idx="${idx}">
        <img src="${w.img}" alt="${w.title}" loading="lazy" />
        <div class="port-body">
          <span class="port-tag">${w.tag}</span>
          <h3>${w.title}</h3>
        </div>
      </article>
    `).join('');
  }

  function showLightboxAt(idx) {
    if (!els.lightbox || !currentList.length) return;
    lbIndex = (idx + currentList.length) % currentList.length;
    const item = currentList[lbIndex];
    if (els.lbImg) {
      els.lbImg.src = item.img;
      els.lbImg.alt = item.title;
    }
    if (els.lbCaption) {
      els.lbCaption.textContent = `${item.title} — (${lbIndex + 1} / ${currentList.length})`;
    }
    els.lightbox.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!els.lightbox) return;
    els.lightbox.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  if (els.menuBtn && els.mobileNav) {
    els.menuBtn.addEventListener('click', () => {
      const hidden = els.mobileNav.hasAttribute('hidden');
      if (hidden) els.mobileNav.removeAttribute('hidden');
      else els.mobileNav.setAttribute('hidden', '');
      els.menuBtn.setAttribute('aria-expanded', String(hidden));
    });
    els.mobileNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        els.mobileNav.setAttribute('hidden', '');
        els.menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.querySelectorAll('.sector-cta').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (els.qSector) els.qSector.value = btn.dataset.sector || '';
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      els.qName?.focus({ preventScroll: true });
    });
  });

  if (els.portfolioFilters) {
    els.portfolioFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      els.portfolioFilters.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCat = btn.dataset.cat || 'all';
      renderPortfolio();
    });
  }

  if (els.portfolioGrid && els.lightbox) {
    els.portfolioGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.port-card');
      if (!card) return;
      showLightboxAt(Number(card.dataset.idx) || 0);
    });
    els.portfolioGrid.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('.port-card');
      if (!card) return;
      e.preventDefault();
      showLightboxAt(Number(card.dataset.idx) || 0);
    });
  }

  [els.lbCloseBtn, els.lbCloseArea].forEach((el) => {
    if (el) el.addEventListener('click', closeLightbox);
  });
  els.lbPrevBtn?.addEventListener('click', () => showLightboxAt(lbIndex - 1));
  els.lbNextBtn?.addEventListener('click', () => showLightboxAt(lbIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (!els.lightbox || els.lightbox.hasAttribute('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowRight') showLightboxAt(lbIndex - 1);
    else if (e.key === 'ArrowLeft') showLightboxAt(lbIndex + 1);
  });

  if (els.quoteForm) {
    els.quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (els.qName?.value || '').trim();
      const phone = (els.qPhone?.value || '').trim();
      const sector = els.qSector?.value || '';
      const city = (els.qCity?.value || '').trim();
      const salesWa = els.qSalesLine?.value || '966537171011';
      const notes = (els.qNotes?.value || '').trim();

      const missing = !name ? els.qName : !phone ? els.qPhone : !city ? els.qCity : null;
      if (missing) {
        if (els.quoteStatus) {
          els.quoteStatus.hidden = false;
          els.quoteStatus.classList.add('is-error');
          els.quoteStatus.textContent = 'يرجى تعبئة الاسم ورقم الجوال والمدينة قبل الإرسال.';
        }
        missing.focus();
        return;
      }

      const lines = [
        'طلب تسعيرة — شركة الريشة الفنية',
        `العميل / المنشأة: ${name}`,
        `الجوال: ${phone}`,
        `المدينة / الحي: ${city}`,
        `القطاع: ${sector}`,
      ];
      if (notes) lines.push(`التفاصيل: ${notes}`);

      if (els.quoteStatus) {
        els.quoteStatus.hidden = false;
        els.quoteStatus.classList.remove('is-error');
        els.quoteStatus.textContent = `تم تجهيز طلب "${name}" وجاري فتح واتساب للمبيعات.`;
      }
      window.open(`https://wa.me/${salesWa}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    });
  }

  renderPortfolio();
})();
