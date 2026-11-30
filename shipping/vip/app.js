/* =========================================================
   app.js — جسر العالم للشحن الدولي (Daylight Maritime Operations & CBM)
   ========================================================= */
'use strict';

(function () {
  const CORRIDORS = [
    { key: 'cn-ye', route: 'غوانزو / إيوو (الصين) ← عدن / صنعاء', modes: 'بحري FCL / LCL · جوي سريع', cadence: 'أسبوعياً (كل سبت)', transit: '24 – 30 يوماً بحراً / 5 أيام جواً', hub: 'عدن وصنعاء', seaRate: 135, airRate: 5.8, landRate: 0 },
    { key: 'ae-ye', route: 'دبي (جبل علي) ← صنعاء / عدن / تعز', modes: 'بري مبرّد ومجمّع · بحري · جوي', cadence: 'رحلتان أسبوعياً', transit: '6 – 9 أيام برياً / 3 أيام جواً', hub: 'صنعاء، عدن، تعز', seaRate: 95, airRate: 3.4, landRate: 2.1 },
    { key: 'sa-ye', route: 'جدة / الرياض ← عموم المحافظات', modes: 'بري مباشر · شحن تجاري', cadence: 'شبه يومي', transit: '4 – 7 أيام عبر المنفذ', hub: 'صنعاء، عدن، المكلا', seaRate: 0, airRate: 2.9, landRate: 1.65 },
    { key: 'tr-ye', route: 'إسطنبول / أوروبا ← مطار وميناء عدن', modes: 'جوي سريع · بحري حاويات', cadence: 'أسبوعياً', transit: '5 – 7 أيام جواً / 22 يوماً بحراً', hub: 'عدن وصنعاء', seaRate: 145, airRate: 5.1, landRate: 0 },
  ];

  const SERVICES = [
    { img: '../assets/images/ship.jpg', title: 'الشحن البحري (FCL & LCL)', desc: 'نقل الحاويات الكاملة 20/40 قدماً والشحنات المجمّعة بمساحات CBM مضمونة وتأمين بحري كامل.' },
    { img: '../assets/images/plane.jpg', title: 'الشحن الجوي السريع', desc: 'شحن البضائع العاجلة والإلكترونيات والمستلزمات الطبية بأولوية وصول عبر الخطوط المعتمدة.' },
    { img: '../assets/images/port.jpg', title: 'التخليص الجمركي والمينائي', desc: 'مراجعة الفواتير، شهادات المنشأ، وإنجاز معاملات الإفراج الجمركي في الموانئ والمنافذ بلا تأخير.' },
    { img: '../assets/images/warehouse.jpg', title: 'التجميع والتغليف والتخزين', desc: 'استلام البضائع من الموردين، فحصها، إعادة تغليفها، ودمج الفواتير في مستودعاتنا الإقليمية.' },
  ];

  const el = (id) => document.getElementById(id);

  function renderWaybill(code) {
    const box = el('wbResultBox');
    if (!box) return;
    const clean = String(code || '').trim().toUpperCase();
    const map = typeof SHIP_DATA !== 'undefined' && SHIP_DATA.demoTracking ? SHIP_DATA.demoTracking : {};
    const info = map[clean];

    if (!info) {
      box.innerHTML = '<div style="font-size:0.88rem;color:#991B1B;font-weight:700;">رقم البوليصة غير مسجل في المعاينة الحالية. جرّب: WB-1024 أو WB-2048 أو WB-3090.</div>';
      return;
    }

    const stepsHtml = (info.steps || []).map((st, idx) => `
      <div class="wb-step${idx <= info.stepIndex ? ' is-done' : ''}">${idx + 1}. ${st}</div>
    `).join('');

    box.innerHTML = `
      <div class="wb-route">${info.route}</div>
      <div class="wb-meta">
        <span>${info.type}</span>
        <span class="wb-eta">${info.eta}</span>
      </div>
      <div class="wb-steps">${stepsHtml}</div>
    `;
  }

  function updateCbm() {
    const l = Math.max(1, Number(el('cbmLen')?.value) || 60);
    const w = Math.max(1, Number(el('cbmWid')?.value) || 40);
    const h = Math.max(1, Number(el('cbmHei')?.value) || 50);
    const qty = Math.max(1, Number(el('cbmQty')?.value) || 1);
    const actualKg = Math.max(1, Number(el('cbmWeight')?.value) || 100);
    const corridorKey = el('cbmCorridor')?.value || 'cn-ye';
    const corr = CORRIDORS.find((c) => c.key === corridorKey) || CORRIDORS[0];

    const totalCbm = (l * w * h * qty) / 1000000;
    const airVolKg = totalCbm * 167;
    const airChargeKg = Math.max(actualKg, airVolKg);
    const billableCbm = Math.max(1, Number(totalCbm.toFixed(2)));

    let rec = 'شحن بحري مجمّع LCL';
    if (totalCbm >= 24) rec = 'حاوية بحرية كاملة 40ft';
    else if (totalCbm >= 12) rec = 'حاوية بحرية كاملة 20ft';
    else if (actualKg <= 65 && totalCbm <= 0.45) rec = 'شحن جوي سريع Express';

    if (el('outCbm')) el('outCbm').textContent = `${totalCbm.toFixed(3)} م³`;
    if (el('outAirVolWeight')) el('outAirVolWeight').textContent = `${airVolKg.toFixed(1)} كجم`;
    if (el('outAirChargeWeight')) el('outAirChargeWeight').textContent = `${airChargeKg.toFixed(1)} كجم`;
    if (el('outRecContainer')) el('outRecContainer').textContent = rec;

    const seaCost = corr.seaRate > 0 ? Math.round(billableCbm * corr.seaRate) : null;
    const airCost = Math.round(airChargeKg * corr.airRate);
    const landCost = corr.landRate > 0 ? Math.round(Math.max(actualKg, totalCbm * 300) * corr.landRate) : null;

    const modeCards = [];
    if (seaCost !== null) modeCards.push({ label: 'الشحن البحري المجمّع (LCL)', meta: `${corr.transit.split('/')[0].trim()}`, cost: seaCost, best: rec.includes('بحري') || rec.includes('حاوية') });
    if (landCost !== null) modeCards.push({ label: 'النقل البري المباشر', meta: 'نقل عبر المنافذ البرية المجهّزة', cost: landCost, best: corr.key === 'sa-ye' });
    modeCards.push({ label: 'الشحن الجوي السريع (Express)', meta: 'اعتماد الوزن الأعلى: فعلي أم حجمي', cost: airCost, best: rec.includes('جوي') });

    const cardsWrap = el('cbmModeCards');
    if (cardsWrap) {
      cardsWrap.innerHTML = modeCards.map((m) => `
        <div class="mode-comp-row${m.best ? ' is-best' : ''}">
          <div>
            <strong>${m.label}</strong>
            <span>${m.meta}</span>
          </div>
          <div class="mode-cost">~$${m.cost.toLocaleString('en-US')}</div>
        </div>
      `).join('');
    }

    const syncedText = `${totalCbm.toFixed(3)} CBM · وزن فعلي ${actualKg} كجم · ${rec}`;
    if (el('qSyncedSummary')) el('qSyncedSummary').textContent = syncedText;
    return syncedText;
  }

  function renderServicesAndCorridors() {
    const svcGrid = el('shipServicesGrid');
    if (svcGrid) {
      svcGrid.innerHTML = SERVICES.map((s) => `
        <article class="svc-card">
          <img src="${s.img}" alt="${s.title}" loading="lazy" />
          <div class="svc-body">
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
          </div>
        </article>
      `).join('');
    }

    const tbody = el('corridorsTableBody');
    if (tbody) {
      tbody.innerHTML = CORRIDORS.map((c) => `
        <tr>
          <td><strong>${c.route}</strong></td>
          <td>${c.modes}</td>
          <td>${c.cadence}</td>
          <td>${c.transit}</td>
          <td>${c.hub}</td>
        </tr>
      `).join('');
    }
  }

  function bindEvents() {
    document.querySelectorAll('.wb-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.wb-chip').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        if (el('wbInput')) el('wbInput').value = btn.dataset.wb;
        renderWaybill(btn.dataset.wb);
      });
    });

    el('wbTrackForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      renderWaybill(el('wbInput')?.value);
    });

    ['cbmLen', 'cbmWid', 'cbmHei', 'cbmQty', 'cbmWeight', 'cbmCorridor'].forEach((id) => {
      el(id)?.addEventListener('input', updateCbm);
      el(id)?.addEventListener('change', updateCbm);
    });

    el('syncCbmToQuoteBtn')?.addEventListener('click', () => {
      const txt = updateCbm();
      if (el('fqSpecs')) el('fqSpecs').value = txt;
      el('freight-quote')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    const form = el('freightQuoteForm');
    const feedback = el('fqFeedback');
    if (form && feedback) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const company = (el('fqCompany')?.value || '').trim();
        const phone = (el('fqPhone')?.value || '').trim();
        const origin = el('fqOrigin')?.value || '';
        const dest = el('fqDest')?.value || '';
        const mode = el('fqMode')?.value || '';
        const specs = (el('fqSpecs')?.value || '').trim() || updateCbm();
        const goods = (el('fqGoods')?.value || '').trim();

        if (!company || phone.replace(/\D/g, '').length < 7) {
          feedback.hidden = false;
          feedback.className = 'quote-feedback is-err';
          feedback.textContent = 'يرجى إدخال اسم التاجر أو الشركة ورقم الهاتف / الواتساب الصحيح.';
          return;
        }

        const msg = [
          'طلب تسعيرة شحن دولي — جسر العالم للشحن',
          `التاجر / الشركة: ${company}`,
          `الهاتف: ${phone}`,
          `منشأ البضاعة: ${origin}`,
          `وجهة التسليم: ${dest}`,
          `نوع الخدمة: ${mode}`,
          `الحجم والوزن: ${specs}`,
          goods ? `تفاصيل البضاعة: ${goods}` : '',
        ].filter(Boolean).join('\n');

        const waNum = typeof SHIP_CONFIG !== 'undefined' ? SHIP_CONFIG.whatsappNumber : '967782259937';
        const url = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
        feedback.hidden = false;
        feedback.className = 'quote-feedback is-ok';
        feedback.innerHTML = `تم تجهيز طلب التسعيرة لـ <strong>${company}</strong>. <a href="${url}" target="_blank" rel="noopener" style="text-decoration:underline;">اضغط هنا لإرسال الطلب عبر واتساب</a>`;
      });
    }

    const menuBtn = el('shipMenuBtn');
    const drawer = el('shipMobileDrawer');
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
    renderWaybill('WB-1024');
    renderServicesAndCorridors();
    updateCbm();
    bindEvents();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
