/* =========================================================
   app.js — الريان للصرافة والتحويلات المالية
   Swiss Institutional Exchange House
   - Global Sana'a (Old) / Aden (New) FX Zone Switcher
   - 8 Currencies Live Rates Board
   - Restored Bi-Directional FX Calculator (Forward & Reverse)
   - GCC + Domestic Remittance Corridors & 4-Stage Tracker
   - Commercial Importer Wire Desk & Treasury Request Sheet
   ========================================================= */
'use strict';

const INST_SVG = {
  check: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
  clock: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  dot:   '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="5"/></svg>'
};

const COMMERCIAL_DESKS = {
  china_usd:  { label: 'الصين — مورّدو المصانع (USD / RMB)', currency: 'USD', rmbRate: 7.24 },
  dubai_aed:  { label: 'دبي — إعادة التصدير والتوريد (AED)', currency: 'AED', rmbRate: null },
  riyadh_sar: { label: 'الرياض وجدة — الوكالات التجارية (SAR)', currency: 'SAR', rmbRate: null },
  doha_qar:   { label: 'الدوحة — العقود والمشتريات (QAR)', currency: 'QAR', rmbRate: null },
  kuwait_kwd: { label: 'الكويت — التوريد التجاري (KWD)', currency: 'KWD', rmbRate: null },
  muscat_omr: { label: 'مسقط — المنافذ والتوريد (OMR)', currency: 'OMR', rmbRate: null },
  europe_eur: { label: 'أوروبا — المعدات والآلات (EUR)', currency: 'EUR', rmbRate: null },
  london_gbp: { label: 'المملكة المتحدة — التوريد المباشر (GBP)', currency: 'GBP', rmbRate: null }
};

const TRACKER_RECORDS = {
  'RY-4091': {
    ref: 'RY-4091',
    route: 'الرياض (SAR) إلى صنعاء — المركز الرئيسي (15,000 SAR)',
    statusText: 'جاهزة للتسليم بالفرع',
    currentStep: 3,
    isComplete: false,
    steps: [
      { title: 'قيد المنشأ', detail: 'تم الإيداع في الرياض بمستند #RYD-9041 والتحقق من بيانات المستفيد.' },
      { title: 'المقاصة والامتثال', detail: 'اكتمل التدقيق وتثبيت سعر الصرف (صنعاء · النقدية القديمة: 141.5 ر.ي).' },
      { title: 'تخصيص السيولة', detail: 'السيولة مخصصة وجاهزة في صنعاء — المركز الرئيسي (شارع الزبيري).' },
      { title: 'اعتماد الصرف', detail: 'بانتظار حضور المستفيد بأصل الهوية لإتمام التسليم النقدي.' }
    ]
  },
  'RY-8820': {
    ref: 'RY-8820',
    route: 'دبي (AED) إلى عدن — فرع المنصورة (4,500 AED)',
    statusText: 'مكتملة — تم الصرف',
    currentStep: 4,
    isComplete: true,
    steps: [
      { title: 'قيد المنشأ', detail: 'تم استلام الحوالة من دبي برقم قيد #DXB-8820.' },
      { title: 'المقاصة والامتثال', detail: 'اعتُمد الصرف الرسمي في عدن (النقدية الجديدة: 546.5 ر.ي).' },
      { title: 'تخصيص السيولة', detail: 'تم تغذية شباك فرع المنصورة في عدن وإشعار المستفيد.' },
      { title: 'اعتماد الصرف', detail: 'تم التسليم بالكامل وأرشفة السند الإلكتروني #99210.' }
    ]
  },
  'RY-1154': {
    ref: 'RY-1154',
    route: 'الدوحة (QAR) إلى تعز — فرع التحرير (8,000 QAR)',
    statusText: 'قيد التدقيق والمقاصة',
    currentStep: 2,
    isComplete: false,
    steps: [
      { title: 'قيد المنشأ', detail: 'وصلت الحوالة من مراسل الدوحة بالريال القطري رقم #DOH-1154.' },
      { title: 'المقاصة والامتثال', detail: 'قيد المراجعة النهائية وسعر الصرف الرسمي للريال القطري (145.3 ر.ي).' },
      { title: 'تخصيص السيولة', detail: 'جاري التوجيه التلقائي لفرع تعز — شارع جمال.' },
      { title: 'اعتماد الصرف', detail: 'سيكون المبلغ جاهزاً للصرف فور اكتمال التوجيه للفرع.' }
    ]
  }
};

const DOMESTIC_CORRIDOR = {
  id: 'domestic',
  hub: 'تحويل محلي',
  originName: 'تحويل محلي داخل اليمن',
  shortLabel: 'محلي (YER)',
  currency: 'YER',
  feeRate: 0.005,
  minFee: 500,
  maxFee: 5000,
  eta: '5 – 15 دقيقة',
  channel: 'شبكة الفروع الداخلية الفورية'
};

const deskState = {
  zone: 'sanaa',          // 'sanaa' | 'aden'
  calcMode: 'buy',        // 'buy' | 'sell'
  srcCurrency: 'SAR',
  dstCurrency: 'YER',
  srcAmount: 1000,
  dstAmount: 141500,
  lastEdited: 'src',      // 'src' | 'dst'
  corridorId: 'riyadh',
  corridorAmount: 3000,
  corridorCity: 'صنعاء — المركز الرئيسي',
  corridorPayout: 'yer',
  activeRef: 'RY-4091',
  inspectStep: 3,
  commDeskId: 'china_usd',
  commTierFactor: 0.5,
  commAmount: 25000,
  reqRefCode: 'RY-TR-2026'
};

function getCurrencies() {
  return (typeof EX_DATA !== 'undefined' && Array.isArray(EX_DATA.currencies)) ? EX_DATA.currencies : [];
}

function getBranches() {
  return (typeof EX_DATA !== 'undefined' && Array.isArray(EX_DATA.branches)) ? EX_DATA.branches : [];
}

function getCorridors() {
  const list = (typeof EX_DATA !== 'undefined' && Array.isArray(EX_DATA.corridors)) ? EX_DATA.corridors : [];
  return [...list, DOMESTIC_CORRIDOR];
}

function getCurrencyObj(code) {
  return getCurrencies().find(c => c.code === code) || null;
}

function getZoneRates(currObj, zoneId = deskState.zone) {
  if (!currObj) return { buyYer: 1, sellYer: 1 };
  if (currObj.zones && currObj.zones[zoneId]) return currObj.zones[zoneId];
  return { buyYer: currObj.buyYer, sellYer: currObj.sellYer };
}

function getZoneInfo(zoneId = deskState.zone) {
  return EX_DATA.zones?.[zoneId] || {
    id: 'sanaa',
    name: 'صنعاء (النقدية القديمة)',
    shortName: 'صنعاء · القديمة',
    note: 'نشرة الصرف الاسترشادية لفئة النقدية القديمة'
  };
}

function fmtNum(val, decimals = 0) {
  return Number(val || 0).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

function formatInputNum(val, isYer) {
  const n = Number(val);
  if (!Number.isFinite(n)) return '0';
  return isYer ? String(Math.round(n)) : String(Number(n.toFixed(2)));
}

/* ---- Zone Synchronization ------------------------------ */
function syncZoneUI() {
  const z = getZoneInfo();

  document.querySelectorAll('.zone-seg-btn').forEach(btn => {
    const active = btn.dataset.zone === deskState.zone;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const teleZone = document.getElementById('inst-tele-zone');
  const hdrZoneText = document.getElementById('inst-header-zone-text');
  const heroHint = document.getElementById('inst-hero-zone-hint');
  const snapTitle = document.getElementById('inst-snapshot-title');
  const boardSub = document.getElementById('inst-board-subtitle');
  const reqZoneSel = document.getElementById('req-zone-select');

  if (teleZone) teleZone.textContent = z.name;
  if (hdrZoneText) hdrZoneText.textContent = z.shortName;
  if (heroHint) heroHint.textContent = z.note;
  if (snapTitle) snapTitle.textContent = `مؤشرات الصرف — ${z.name}`;
  if (boardSub) boardSub.textContent = `${z.note}. بدّل المنطقة لمقارنة الأسعار فوراً.`;
  if (reqZoneSel && reqZoneSel.value !== deskState.zone) reqZoneSel.value = deskState.zone;
}

function renderTelemetryAndSnapshot() {
  const currencies = getCurrencies();
  const teleEl = document.getElementById('inst-tele-rates');
  if (teleEl) {
    const topCodes = ['USD', 'SAR', 'AED', 'QAR', 'KWD'];
    teleEl.innerHTML = currencies
      .filter(c => topCodes.includes(c.code))
      .map(c => {
        const zr = getZoneRates(c);
        return `<span class="tele-chip">${c.code} <b>${fmtNum(zr.buyYer, 1)}</b> / ${fmtNum(zr.sellYer, 1)}</span>`;
      }).join('');
  }

  const snapEl = document.getElementById('inst-hero-snapshot');
  if (snapEl) {
    const snapCodes = ['USD', 'SAR', 'QAR', 'KWD'];
    snapEl.innerHTML = currencies
      .filter(c => snapCodes.includes(c.code))
      .map(c => {
        const zr = getZoneRates(c);
        return `
          <div class="snap-tile">
            <div class="snap-top">
              <strong>${c.code} / YER</strong>
              <span>${c.name}</span>
            </div>
            <div class="snap-rates">
              <span>بيع: ${fmtNum(zr.sellYer, 1)}</span>
              <b>شراء: ${fmtNum(zr.buyYer, 1)}</b>
            </div>
          </div>
        `;
      }).join('');
  }
}

function renderRatesBoard() {
  const tbody = document.getElementById('inst-rates-body');
  if (!tbody) return;
  tbody.innerHTML = getCurrencies().map(c => {
    const zr = getZoneRates(c);
    const spread = zr.sellYer - zr.buyYer;
    const spreadPct = zr.buyYer > 0 ? (spread / zr.buyYer) * 100 : 0;
    return `
      <tr>
        <td data-label="العملة الأجنبية">${c.name}</td>
        <td data-label="الرمز"><span class="code-pill num-font">${c.code}</span></td>
        <td data-label="سعر الشراء (ر.ي)" class="val-buy num-font">${fmtNum(zr.buyYer, 1)}</td>
        <td data-label="سعر البيع (ر.ي)" class="val-sell num-font">${fmtNum(zr.sellYer, 1)}</td>
        <td data-label="الفارق (Spread)"><span class="spread-tag num-font">${fmtNum(spread, 2)} ر.ي (${spreadPct.toFixed(2)}%)</span></td>
        <td data-label="تطبيق سريع">
          <button type="button" class="btn-table-calc" data-pick-currency="${c.code}">تحويل بالعملة</button>
        </td>
      </tr>
    `;
  }).join('');

  tbody.querySelectorAll('[data-pick-currency]').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.pickCurrency;
      deskState.srcCurrency = code;
      deskState.dstCurrency = 'YER';
      deskState.lastEdited = 'src';
      const srcSel = document.getElementById('fx-src-curr');
      const dstSel = document.getElementById('fx-dst-curr');
      if (srcSel) srcSel.value = code;
      if (dstSel) dstSel.value = 'YER';
      computeTwoWayFX('src');
      document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ---- Bi-Directional Two-Way FX Calculator -------------- */
function populateCalculatorSelects() {
  const currencies = getCurrencies();
  const optionsHtml = [
    ...currencies.map(c => `<option value="${c.code}">${c.name} (${c.code})</option>`),
    '<option value="YER">ريال يمني (YER)</option>'
  ].join('');

  const srcSel = document.getElementById('fx-src-curr');
  const dstSel = document.getElementById('fx-dst-curr');
  const reqCurrSel = document.getElementById('req-currency');

  if (srcSel) {
    srcSel.innerHTML = optionsHtml;
    srcSel.value = deskState.srcCurrency;
  }
  if (dstSel) {
    dstSel.innerHTML = optionsHtml;
    dstSel.value = deskState.dstCurrency;
  }
  if (reqCurrSel) {
    reqCurrSel.innerHTML = optionsHtml;
    reqCurrSel.value = deskState.srcCurrency;
  }
}

function getEffectivePairRate(srcCode, dstCode) {
  if (srcCode === dstCode) {
    return {
      rate: 1,
      spreadYer: 0,
      spreadPct: 0,
      rateText: `1 ${srcCode} = 1.00 ${dstCode}`
    };
  }

  if (dstCode === 'YER') {
    const curr = getCurrencyObj(srcCode);
    const zr = getZoneRates(curr);
    const rate = deskState.calcMode === 'sell' ? zr.sellYer : zr.buyYer;
    const spreadYer = zr.sellYer - zr.buyYer;
    const spreadPct = rate > 0 ? (spreadYer / rate) * 100 : 0;
    return {
      rate,
      spreadYer,
      spreadPct,
      rateText: `1 ${srcCode} = ${fmtNum(rate, 2)} ر.ي`
    };
  }

  if (srcCode === 'YER') {
    const curr = getCurrencyObj(dstCode);
    const zr = getZoneRates(curr);
    const yerPerUnit = deskState.calcMode === 'sell' ? zr.sellYer : zr.buyYer;
    const rate = yerPerUnit > 0 ? 1 / yerPerUnit : 0;
    const spreadYer = zr.sellYer - zr.buyYer;
    const spreadPct = yerPerUnit > 0 ? (spreadYer / yerPerUnit) * 100 : 0;
    return {
      rate,
      spreadYer,
      spreadPct,
      rateText: `1 ${dstCode} = ${fmtNum(yerPerUnit, 2)} ر.ي`
    };
  }

  // Foreign-to-Foreign cross via active Yemen zone YER rates
  const srcObj = getCurrencyObj(srcCode);
  const dstObj = getCurrencyObj(dstCode);
  const srcZr = getZoneRates(srcObj);
  const dstZr = getZoneRates(dstObj);
  const srcValYer = deskState.calcMode === 'sell' ? srcZr.sellYer : srcZr.buyYer;
  const dstValYer = deskState.calcMode === 'sell' ? dstZr.buyYer : dstZr.sellYer;
  const crossRate = dstValYer > 0 ? srcValYer / dstValYer : 0;
  const srcSpreadPct = srcZr.buyYer > 0 ? ((srcZr.sellYer - srcZr.buyYer) / srcZr.buyYer) * 100 : 0;

  return {
    rate: crossRate,
    spreadYer: Math.abs(srcZr.sellYer - srcZr.buyYer),
    spreadPct: srcSpreadPct,
    rateText: `1 ${srcCode} = ${fmtNum(crossRate, 4)} ${dstCode}`
  };
}

function computeTwoWayFX(editedSide = deskState.lastEdited) {
  deskState.lastEdited = editedSide;
  const srcInput = document.getElementById('fx-src-amount');
  const dstInput = document.getElementById('fx-dst-amount');
  const srcBadge = document.getElementById('fx-src-badge');
  const dstBadge = document.getElementById('fx-dst-badge');

  const pair = getEffectivePairRate(deskState.srcCurrency, deskState.dstCurrency);

  if (editedSide === 'dst') {
    const dstVal = Math.max(0, Number(dstInput?.value) || 0);
    deskState.dstAmount = dstVal;
    const computedSrc = pair.rate > 0 ? dstVal / pair.rate : 0;
    deskState.srcAmount = computedSrc;
    if (srcInput) srcInput.value = formatInputNum(computedSrc, deskState.srcCurrency === 'YER');
  } else {
    const srcVal = Math.max(0, Number(srcInput?.value) || 0);
    deskState.srcAmount = srcVal;
    const computedDst = srcVal * pair.rate;
    deskState.dstAmount = computedDst;
    if (dstInput) dstInput.value = formatInputNum(computedDst, deskState.dstCurrency === 'YER');
  }

  if (srcBadge) srcBadge.textContent = deskState.srcCurrency;
  if (dstBadge) dstBadge.textContent = deskState.dstCurrency;

  const rateEl = document.getElementById('fx-applied-rate');
  const spreadEl = document.getElementById('fx-applied-spread');
  const payoutEl = document.getElementById('fx-payout-currency');
  const dirEl = document.getElementById('fx-calc-direction');

  if (rateEl) rateEl.textContent = pair.rateText;
  if (spreadEl) spreadEl.textContent = `${fmtNum(pair.spreadYer, 2)} ر.ي (${pair.spreadPct.toFixed(2)}%)`;

  const zoneInfo = getZoneInfo();
  if (payoutEl) {
    if (deskState.dstCurrency === 'YER') {
      payoutEl.textContent = `الريال اليمني — ${zoneInfo.name}`;
    } else {
      const dstObj = getCurrencyObj(deskState.dstCurrency);
      payoutEl.textContent = `${dstObj ? dstObj.name : deskState.dstCurrency} (${deskState.dstCurrency})`;
    }
  }
  if (dirEl) {
    dirEl.textContent = editedSide === 'dst'
      ? 'حساب عكسي (تعديل مبلغ الاستلام المستهدف)'
      : 'حساب أمامي (من المبلغ المرسل إلى الاستلام)';
  }
}

/* ---- Remittance Corridors & 4-Stage Tracker ------------ */
function renderCorridorsAndBranches() {
  const hubsEl = document.getElementById('inst-corridor-hubs');
  const corridors = getCorridors();
  if (hubsEl) {
    hubsEl.innerHTML = corridors.map(c => `
      <button type="button" class="hub-pill ${c.id === deskState.corridorId ? 'active' : ''}" data-hub="${c.id}" role="tab" aria-selected="${c.id === deskState.corridorId}">
        <strong>${c.shortLabel}</strong>
        <small class="num-font">${c.eta}</small>
      </button>
    `).join('');

    hubsEl.querySelectorAll('.hub-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        deskState.corridorId = btn.dataset.hub;
        hubsEl.querySelectorAll('.hub-pill').forEach(el => {
          const active = el.dataset.hub === deskState.corridorId;
          el.classList.toggle('active', active);
          el.setAttribute('aria-selected', String(active));
        });
        calcCorridor();
      });
    });
  }

  const branches = getBranches();
  const corrCitySel = document.getElementById('inst-corr-city');
  const reqCitySel = document.getElementById('req-city');
  const opts = branches.map(b => `<option value="${b.city}">${b.city} — ${b.zoneBadge}</option>`).join('');

  if (corrCitySel) {
    corrCitySel.innerHTML = opts;
    corrCitySel.value = deskState.corridorCity;
  }
  if (reqCitySel) {
    reqCitySel.innerHTML = opts;
    reqCitySel.value = deskState.corridorCity;
  }

  const brGrid = document.getElementById('inst-branches-grid');
  if (brGrid) {
    brGrid.innerHTML = branches.map(b => `
      <article class="city-branch-card">
        <span class="city-zone-tag ${b.zone === 'aden' ? 'aden' : ''}">${b.zoneBadge}</span>
        <h4>${b.city}</h4>
        <p>${b.loc}</p>
        <small>الدوام: ${b.hours} · هاتف: <span class="num-font">${b.phone || EX_CONFIG.phoneDisplay}</span></small>
      </article>
    `).join('');
  }
}

function calcCorridor() {
  const corr = getCorridors().find(c => c.id === deskState.corridorId) || getCorridors()[0];
  const amountEl = document.getElementById('inst-corr-amount');
  const cityEl = document.getElementById('inst-corr-city');
  const payoutEl = document.getElementById('inst-corr-payout');

  const sendAmount = Math.max(0, Number(amountEl?.value) || 0);
  deskState.corridorAmount = sendAmount;
  if (cityEl?.value) deskState.corridorCity = cityEl.value;
  if (payoutEl?.value) deskState.corridorPayout = payoutEl.value;

  const branchObj = getBranches().find(b => b.city === deskState.corridorCity) || getBranches()[0];
  const cityZone = branchObj?.zone === 'aden' ? 'aden' : 'sanaa';
  const zoneInfo = getZoneInfo(cityZone);

  const fee = sendAmount > 0 ? Math.min(corr.maxFee, Math.max(corr.minFee, sendAmount * corr.feeRate)) : 0;

  let appliedRateText = '1 YER = 1.0 ر.ي';
  let netPayoutText = `${fmtNum(sendAmount)} ر.ي`;

  if (corr.currency === 'YER') {
    appliedRateText = `تحويل داخلي (${zoneInfo.shortName})`;
    netPayoutText = `${fmtNum(Math.round(sendAmount))} ر.ي`;
  } else {
    const currObj = getCurrencyObj(corr.currency);
    const zr = getZoneRates(currObj, cityZone);
    appliedRateText = `1 ${corr.currency} = ${fmtNum(zr.buyYer, 1)} ر.ي`;
    if (deskState.corridorPayout === 'yer') {
      netPayoutText = `${fmtNum(Math.round(sendAmount * zr.buyYer))} ر.ي`;
    } else {
      netPayoutText = `${fmtNum(sendAmount, 2)} ${corr.currency}`;
    }
  }

  const unitEl = document.getElementById('inst-corr-unit');
  const zoneBadgeEl = document.getElementById('inst-corr-zone-badge');
  const routeTitleEl = document.getElementById('inst-corr-route-title');
  const etaEl = document.getElementById('inst-corr-eta');
  const feeEl = document.getElementById('inst-corr-fee');
  const rateEl = document.getElementById('inst-corr-rate');
  const netEl = document.getElementById('inst-corr-net');
  const channelEl = document.getElementById('inst-corr-channel');

  if (unitEl) unitEl.textContent = corr.currency;
  if (zoneBadgeEl) zoneBadgeEl.textContent = zoneInfo.name;
  if (routeTitleEl) routeTitleEl.textContent = `${corr.originName} إلى ${branchObj?.cityName || deskState.corridorCity}`;
  if (etaEl) etaEl.textContent = corr.eta;
  if (feeEl) feeEl.textContent = `${fmtNum(fee, corr.currency === 'YER' ? 0 : 2)} ${corr.currency}`;
  if (rateEl) rateEl.textContent = appliedRateText;
  if (netEl) netEl.textContent = netPayoutText;
  if (channelEl) channelEl.textContent = corr.channel;

  return { corr, branchObj, cityZone, zoneInfo, sendAmount, fee, appliedRateText, netPayoutText };
}

function renderTracker(refCode, customStep = null) {
  const code = (refCode || '').trim().toUpperCase();
  const out = document.getElementById('inst-track-output');
  if (!out) return;

  document.querySelectorAll('.ref-chip').forEach(ch => {
    ch.classList.toggle('active', ch.dataset.ref === code);
  });

  const rec = TRACKER_RECORDS[code];
  if (!rec) {
    out.innerHTML = `
      <div class="track-head-row">
        <div>
          <strong class="num-font">${code || 'بدون مرجع'}</strong>
          <span>المرجع غير مدرج في الأرقام التجريبية الفورية</span>
        </div>
        <span class="track-badge pending">استعلام مباشر</span>
      </div>
      <div class="track-detail-box">
        <strong>التحقق عبر غرفة عمليات الريان</strong>
        <p>أرسل الرقم المرجعي إلى واتساب الخزينة (<span class="num-font">${EX_CONFIG.whatsappNumber}</span>) أو اتصل على <span class="num-font">${EX_CONFIG.phoneDisplay}</span> للاستعلام الفوري.</p>
      </div>
    `;
    return;
  }

  deskState.activeRef = code;
  const activeStep = customStep || rec.currentStep;
  deskState.inspectStep = activeStep;
  const stepData = rec.steps[activeStep - 1] || rec.steps[0];

  out.innerHTML = `
    <div class="track-head-row">
      <div>
        <strong class="num-font">${rec.ref}</strong>
        <span>${rec.route}</span>
      </div>
      <span class="track-badge ${rec.isComplete ? '' : 'pending'}">${rec.statusText}</span>
    </div>

    <div class="track-steps-4">
      ${rec.steps.map((st, idx) => {
        const num = idx + 1;
        const done = rec.isComplete ? num <= rec.currentStep : num < rec.currentStep;
        const curr = !rec.isComplete && num === rec.currentStep;
        const cls = done ? 'done' : curr ? 'current' : '';
        const sel = num === activeStep ? 'selected' : '';
        const ico = done ? INST_SVG.check : curr ? INST_SVG.clock : INST_SVG.dot;
        return `
          <button type="button" class="track-step-btn ${cls} ${sel}" data-inst-step="${num}">
            <span>${ico} مرحلة ${num}</span>
            <strong>${st.title}</strong>
          </button>
        `;
      }).join('')}
    </div>

    <div class="track-detail-box">
      <strong>المرحلة ${activeStep}: ${stepData.title}</strong>
      <p>${stepData.detail}</p>
    </div>
  `;

  out.querySelectorAll('[data-inst-step]').forEach(btn => {
    btn.addEventListener('click', () => {
      renderTracker(rec.ref, Number(btn.dataset.instStep));
    });
  });
}

/* ---- Commercial Importer Wire Estimator ---------------- */
function calcCommercialDesk() {
  const deskSel = document.getElementById('comm-corridor');
  const tierSel = document.getElementById('comm-tier');
  const amtEl = document.getElementById('comm-amount');

  if (deskSel?.value) deskState.commDeskId = deskSel.value;
  if (tierSel?.value) deskState.commTierFactor = Number(tierSel.value) || 0.5;
  deskState.commAmount = Math.max(0, Number(amtEl?.value) || 0);

  const desk = COMMERCIAL_DESKS[deskState.commDeskId] || COMMERCIAL_DESKS.china_usd;
  const currObj = getCurrencyObj(desk.currency);
  const zr = getZoneRates(currObj);
  const spread = Math.max(0, zr.sellYer - zr.buyYer);
  const discount = spread * deskState.commTierFactor;
  const instSellRate = zr.sellYer - discount;

  const stdTotal = Math.round(deskState.commAmount * zr.sellYer);
  const instTotal = Math.round(deskState.commAmount * instSellRate);
  const savingsYer = Math.max(0, stdTotal - instTotal);

  const zoneLbl = document.getElementById('comm-zone-label');
  const stdRateEl = document.getElementById('comm-std-rate');
  const instRateEl = document.getElementById('comm-inst-rate');
  const totalEl = document.getElementById('comm-total-yer');
  const savingsEl = document.getElementById('comm-savings-yer');
  const rmbNoteEl = document.getElementById('comm-rmb-note');

  if (zoneLbl) zoneLbl.textContent = getZoneInfo().shortName;
  if (stdRateEl) stdRateEl.textContent = `${fmtNum(zr.sellYer, 2)} ر.ي`;
  if (instRateEl) instRateEl.textContent = `${fmtNum(instSellRate, 2)} ر.ي`;
  if (totalEl) totalEl.textContent = `${fmtNum(instTotal)} ر.ي`;
  if (savingsEl) savingsEl.textContent = `${fmtNum(savingsYer)} ر.ي`;

  if (rmbNoteEl) {
    if (desk.rmbRate) {
      const rmbVal = Math.round(deskState.commAmount * desk.rmbRate);
      rmbNoteEl.textContent = `معادل التغطية التقريبي باليوان الصيني (${desk.rmbRate} RMB/USD): ${fmtNum(rmbVal)} RMB`;
      rmbNoteEl.hidden = false;
    } else {
      rmbNoteEl.hidden = true;
    }
  }

  return { desk, currObj, zr, instSellRate, instTotal, savingsYer };
}

/* ---- Treasury Transfer Request Desk & Summary Sheet ---- */
function buildRequestOrderPayload() {
  const sender = (document.getElementById('req-sender-name')?.value || '').trim() || 'غير محدد';
  const phone = (document.getElementById('req-sender-phone')?.value || '').trim() || 'غير محدد';
  const beneficiary = (document.getElementById('req-beneficiary-name')?.value || '').trim() || 'غير محدد';
  const city = document.getElementById('req-city')?.value || deskState.corridorCity;
  const serviceTypeSel = document.getElementById('req-service-type');
  const serviceType = serviceTypeSel?.value || 'fx';
  const serviceLabel = serviceTypeSel?.options[serviceTypeSel.selectedIndex]?.text || 'صرف عملة وتثبيت سعر فوري';
  const zoneId = document.getElementById('req-zone-select')?.value || deskState.zone;
  const zoneInfo = getZoneInfo(zoneId);
  const amount = Math.max(0, Number(document.getElementById('req-amount')?.value) || 0);
  const currency = document.getElementById('req-currency')?.value || 'SAR';
  const notes = (document.getElementById('req-notes')?.value || '').trim() || 'لا توجد ملاحظات إضافية';

  let rateNote = '1 YER = 1.00 ر.ي';
  let netYerText = `${fmtNum(Math.round(amount))} ر.ي`;

  if (currency !== 'YER') {
    const currObj = getCurrencyObj(currency);
    const zr = getZoneRates(currObj, zoneId);
    const appliedRate = serviceType === 'commercial' ? (zr.sellYer - (zr.sellYer - zr.buyYer) * deskState.commTierFactor)
      : serviceType === 'fx' && deskState.calcMode === 'sell' ? zr.sellYer
      : zr.buyYer;
    rateNote = `1 ${currency} = ${fmtNum(appliedRate, 2)} ر.ي`;
    netYerText = `${fmtNum(Math.round(amount * appliedRate))} ر.ي`;
  }

  return {
    ref: deskState.reqRefCode,
    sender,
    phone,
    beneficiary,
    city,
    serviceType,
    serviceLabel,
    zoneId,
    zoneName: zoneInfo.name,
    amount,
    currency,
    rateNote,
    netYerText,
    notes
  };
}

function renderRequestSheet() {
  const tbody = document.getElementById('inst-sheet-body');
  const netEl = document.getElementById('req-net-highlight');
  const p = buildRequestOrderPayload();

  if (netEl) netEl.textContent = p.netYerText;

  if (!tbody) return;
  const rows = [
    { item: 'مقدم الطلب / الشركة', val: p.sender, note: `هاتف: ${p.phone}` },
    { item: 'المستفيد / الوجهة', val: p.beneficiary, note: p.city },
    { item: 'نوع الخدمة', val: p.serviceLabel, note: p.zoneName },
    { item: 'المبلغ والعملة', val: `${fmtNum(p.amount, p.currency === 'YER' ? 0 : 2)} ${p.currency}`, note: p.rateNote },
    { item: 'الملاحظات / المرجع', val: p.notes, note: `مرجع البيان: ${p.ref}` }
  ];

  tbody.innerHTML = rows.map(r => `
    <tr>
      <td data-label="البند">${r.item}</td>
      <td data-label="القيمة المعتمدة">${r.val}</td>
      <td data-label="ملاحظة التشغيل">${r.note}</td>
    </tr>
  `).join('');
}

function renderReceiptModalContent() {
  const paper = document.getElementById('inst-receipt-paper');
  if (!paper) return;
  const p = buildRequestOrderPayload();
  const dateStr = new Date().toLocaleDateString('en-GB');

  paper.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.8rem;padding-bottom:0.8rem;border-bottom:2px solid #07232E;margin-bottom:0.9rem;">
      <div>
        <strong style="font-size:1.08rem;color:#07232E;">${EX_CONFIG.companyName}</strong>
        <div style="font-size:0.82rem;color:#3F5563;">بيان تنفيذ طلب حوالة / تثبيت سعر صرف</div>
      </div>
      <div class="num-font" style="font-size:0.8rem;font-weight:800;color:#07232E;">
        <div>REF: ${p.ref}</div>
        <div>${dateStr}</div>
      </div>
    </div>

    <div class="table-responsive">
      <table class="sheet-table">
        <thead>
          <tr>
            <th>البند</th>
            <th>البيانات المعتمدة</th>
            <th>ملاحظة</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="البند">المرسل / الشركة</td>
            <td data-label="البيانات المعتمدة">${p.sender}</td>
            <td data-label="ملاحظة">${p.phone}</td>
          </tr>
          <tr>
            <td data-label="البند">المستفيد</td>
            <td data-label="البيانات المعتمدة">${p.beneficiary}</td>
            <td data-label="ملاحظة">${p.city}</td>
          </tr>
          <tr>
            <td data-label="البند">نوع العملية والمنطقة</td>
            <td data-label="البيانات المعتمدة">${p.serviceLabel}</td>
            <td data-label="ملاحظة">${p.zoneName}</td>
          </tr>
          <tr>
            <td data-label="البند">المبلغ وسعر الصرف</td>
            <td data-label="البيانات المعتمدة" class="num-font">${fmtNum(p.amount, p.currency === 'YER' ? 0 : 2)} ${p.currency}</td>
            <td data-label="ملاحظة" class="num-font">${p.rateNote}</td>
          </tr>
          <tr>
            <td data-label="البند">الصافي المقدر</td>
            <td data-label="البيانات المعتمدة" class="num-font" style="color:#047857;">${p.netYerText}</td>
            <td data-label="ملاحظة">${p.notes}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

function formatWhatsAppOrderText(p) {
  return [
    `*طلب تنفيذ عملية — ${EX_CONFIG.companyName}*`,
    `المرجع: ${p.ref}`,
    `نوع الطلب: ${p.serviceLabel}`,
    `منطقة الصرف: ${p.zoneName}`,
    `المرسل / الشركة: ${p.sender}`,
    `الهاتف: ${p.phone}`,
    `المستفيد: ${p.beneficiary}`,
    `مدينة الاستلام: ${p.city}`,
    `المبلغ: ${fmtNum(p.amount, p.currency === 'YER' ? 0 : 2)} ${p.currency}`,
    `سعر الصرف التقديري: ${p.rateNote}`,
    `الصافي المقدر: ${p.netYerText}`,
    `ملاحظات: ${p.notes}`
  ].join('\n');
}

function showRequestStatus(msg) {
  const el = document.getElementById('inst-req-status');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
}

function copyTextSafe(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      ta.remove();
      resolve();
    } catch (err) {
      ta.remove();
      reject(err);
    }
  });
}

function setGlobalZone(zoneId) {
  deskState.zone = zoneId === 'aden' ? 'aden' : 'sanaa';
  syncZoneUI();
  renderTelemetryAndSnapshot();
  renderRatesBoard();
  computeTwoWayFX(deskState.lastEdited);
  calcCommercialDesk();
  renderRequestSheet();
}

function openReceiptModal() {
  renderReceiptModalContent();
  const modal = document.getElementById('inst-receipt-modal');
  if (modal) modal.hidden = false;
}

function closeReceiptModal() {
  const modal = document.getElementById('inst-receipt-modal');
  if (modal) modal.hidden = true;
}

function bindEvents() {
  const menuBtn = document.getElementById('inst-menu-btn');
  const drawer = document.getElementById('inst-mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.hidden;
      drawer.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        drawer.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.getElementById('inst-header-zone-toggle')?.addEventListener('click', () => {
    setGlobalZone(deskState.zone === 'sanaa' ? 'aden' : 'sanaa');
  });

  document.querySelectorAll('.zone-seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setGlobalZone(btn.dataset.zone);
    });
  });

  // Two-Way Calculator events
  document.querySelectorAll('.mode-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      deskState.calcMode = pill.dataset.calcMode;
      document.querySelectorAll('.mode-pill').forEach(p => {
        const active = p === pill;
        p.classList.toggle('active', active);
        p.setAttribute('aria-selected', String(active));
      });
      computeTwoWayFX(deskState.lastEdited);
    });
  });

  document.getElementById('fx-src-amount')?.addEventListener('input', () => computeTwoWayFX('src'));
  document.getElementById('fx-dst-amount')?.addEventListener('input', () => computeTwoWayFX('dst'));

  document.getElementById('fx-src-curr')?.addEventListener('change', e => {
    deskState.srcCurrency = e.target.value;
    computeTwoWayFX('src');
  });

  document.getElementById('fx-dst-curr')?.addEventListener('change', e => {
    deskState.dstCurrency = e.target.value;
    computeTwoWayFX('src');
  });

  document.getElementById('fx-swap-btn')?.addEventListener('click', () => {
    const tmpCurr = deskState.srcCurrency;
    deskState.srcCurrency = deskState.dstCurrency;
    deskState.dstCurrency = tmpCurr;
    const srcSel = document.getElementById('fx-src-curr');
    const dstSel = document.getElementById('fx-dst-curr');
    if (srcSel) srcSel.value = deskState.srcCurrency;
    if (dstSel) dstSel.value = deskState.dstCurrency;
    computeTwoWayFX('src');
  });

  document.querySelectorAll('[data-fx-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = Number(btn.dataset.fxPreset);
      const srcInp = document.getElementById('fx-src-amount');
      if (srcInp) srcInp.value = val;
      computeTwoWayFX('src');
    });
  });

  document.getElementById('fx-push-desk-btn')?.addEventListener('click', () => {
    const reqType = document.getElementById('req-service-type');
    const reqAmt = document.getElementById('req-amount');
    const reqCurr = document.getElementById('req-currency');
    const reqZone = document.getElementById('req-zone-select');

    if (reqType) reqType.value = 'fx';
    if (reqAmt) reqAmt.value = formatInputNum(deskState.srcAmount, deskState.srcCurrency === 'YER');
    if (reqCurr) reqCurr.value = deskState.srcCurrency;
    if (reqZone) reqZone.value = deskState.zone;
    renderRequestSheet();
    showRequestStatus('تم ترحيل بيانات محوّل العملات إلى مكتب الطلبات بنجاح.');
    document.getElementById('request-desk')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('fx-send-wa-btn')?.addEventListener('click', () => {
    const pair = getEffectivePairRate(deskState.srcCurrency, deskState.dstCurrency);
    const msg = [
      `*طلب تسعيرة صرف — ${EX_CONFIG.companyName}*`,
      `منطقة الصرف: ${getZoneInfo().name}`,
      `المبلغ المرسل: ${fmtNum(deskState.srcAmount, deskState.srcCurrency === 'YER' ? 0 : 2)} ${deskState.srcCurrency}`,
      `المبلغ المستلم: ${fmtNum(deskState.dstAmount, deskState.dstCurrency === 'YER' ? 0 : 2)} ${deskState.dstCurrency}`,
      `السعر المطبّق: ${pair.rateText}`
    ].join('\n');
    window.open(`https://wa.me/${EX_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });

  // Corridors
  ['inst-corr-amount', 'inst-corr-city', 'inst-corr-payout'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', calcCorridor);
    document.getElementById(id)?.addEventListener('change', calcCorridor);
  });

  document.getElementById('inst-corr-push-btn')?.addEventListener('click', () => {
    const r = calcCorridor();
    const reqType = document.getElementById('req-service-type');
    const reqCity = document.getElementById('req-city');
    const reqZone = document.getElementById('req-zone-select');
    const reqAmt = document.getElementById('req-amount');
    const reqCurr = document.getElementById('req-currency');
    const reqNotes = document.getElementById('req-notes');

    if (reqType) reqType.value = r.corr.id === 'domestic' ? 'domestic' : 'corridor';
    if (reqCity && r.branchObj) reqCity.value = r.branchObj.city;
    if (reqZone) reqZone.value = r.cityZone;
    if (reqAmt) reqAmt.value = formatInputNum(r.sendAmount, r.corr.currency === 'YER');
    if (reqCurr) reqCurr.value = r.corr.currency;
    if (reqNotes && !reqNotes.value.trim()) reqNotes.value = `ممر ${r.corr.originName}`;

    setGlobalZone(r.cityZone);
    renderRequestSheet();
    showRequestStatus('تم إدراج تفاصيل الحوالة في بيان الطلب بنجاح.');
    document.getElementById('request-desk')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Tracker
  document.querySelectorAll('.ref-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.ref;
      const inp = document.getElementById('inst-track-input');
      if (inp) inp.value = code;
      renderTracker(code);
    });
  });

  document.getElementById('inst-track-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const code = document.getElementById('inst-track-input')?.value || '';
    renderTracker(code);
  });

  // Commercial Desk
  ['comm-corridor', 'comm-tier', 'comm-amount'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', calcCommercialDesk);
    document.getElementById(id)?.addEventListener('change', calcCommercialDesk);
  });

  document.getElementById('comm-push-desk-btn')?.addEventListener('click', () => {
    const c = calcCommercialDesk();
    const reqType = document.getElementById('req-service-type');
    const reqAmt = document.getElementById('req-amount');
    const reqCurr = document.getElementById('req-currency');
    const reqZone = document.getElementById('req-zone-select');
    const reqNotes = document.getElementById('req-notes');
    const inv = (document.getElementById('comm-invoice')?.value || '').trim();

    if (reqType) reqType.value = 'commercial';
    if (reqAmt) reqAmt.value = formatInputNum(deskState.commAmount, false);
    if (reqCurr) reqCurr.value = c.desk.currency;
    if (reqZone) reqZone.value = deskState.zone;
    if (reqNotes) {
      reqNotes.value = inv ? `${c.desk.label} — مرجع ${inv}` : c.desk.label;
    }

    renderRequestSheet();
    showRequestStatus('تم ترحيل الدفعة التجارية إلى مكتب الطلبات بنجاح.');
    document.getElementById('request-desk')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Request Desk inputs
  [
    'req-sender-name',
    'req-sender-phone',
    'req-beneficiary-name',
    'req-city',
    'req-service-type',
    'req-zone-select',
    'req-amount',
    'req-currency',
    'req-notes'
  ].forEach(id => {
    document.getElementById(id)?.addEventListener('input', renderRequestSheet);
    document.getElementById(id)?.addEventListener('change', () => {
      if (id === 'req-city') {
        const br = getBranches().find(b => b.city === document.getElementById('req-city')?.value);
        if (br) {
          const zSel = document.getElementById('req-zone-select');
          if (zSel) zSel.value = br.zone;
        }
      }
      renderRequestSheet();
    });
  });

  document.getElementById('inst-preview-modal-btn')?.addEventListener('click', openReceiptModal);
  document.getElementById('receipt-close-btn')?.addEventListener('click', closeReceiptModal);
  document.getElementById('receipt-backdrop')?.addEventListener('click', closeReceiptModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeReceiptModal();
  });

  document.getElementById('receipt-print-btn')?.addEventListener('click', () => {
    window.print();
  });

  document.getElementById('inst-copy-order-btn')?.addEventListener('click', () => {
    const text = formatWhatsAppOrderText(buildRequestOrderPayload());
    copyTextSafe(text)
      .then(() => showRequestStatus('تم نسخ نص الطلب إلى الحافظة بنجاح.'))
      .catch(() => showRequestStatus('تعذّر النسخ التلقائي — يمكنك الإرسال مباشرة عبر واتساب.'));
  });

  const openWaOrder = () => {
    const text = formatWhatsAppOrderText(buildRequestOrderPayload());
    showRequestStatus('جاري تحويلك إلى واتساب خزينة الريان لتأكيد التنفيذ.');
    window.open(`https://wa.me/${EX_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  document.getElementById('inst-wa-submit-btn')?.addEventListener('click', openWaOrder);
  document.getElementById('receipt-wa-btn')?.addEventListener('click', openWaOrder);
}

document.addEventListener('DOMContentLoaded', () => {
  populateCalculatorSelects();
  renderCorridorsAndBranches();
  syncZoneUI();
  renderTelemetryAndSnapshot();
  renderRatesBoard();
  computeTwoWayFX('src');
  calcCorridor();
  renderTracker(deskState.activeRef, 3);
  calcCommercialDesk();
  renderRequestSheet();
  bindEvents();
});
