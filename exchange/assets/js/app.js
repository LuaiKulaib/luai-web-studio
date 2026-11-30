/* =========================================================
   app.js — الريان للصرافة والتحويلات المالية
   ========================================================= */
'use strict';

const SVG = {
  send:      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
  globe:     '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  briefcase: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
  shield:    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
};

let activeZone = 'sanaa';

function getZoneRates(curr) {
  if (curr.zones && curr.zones[activeZone]) return curr.zones[activeZone];
  return { buyYer: curr.buyYer, sellYer: curr.sellYer };
}

function getZoneLabel() {
  return (EX_DATA.zones && EX_DATA.zones[activeZone]?.name) || 'صنعاء (النقدية القديمة)';
}

function calcExchange() {
  const amount = Math.max(0, Number(document.getElementById('ex-amount')?.value) || 0);
  const code = document.getElementById('ex-curr')?.value || 'USD';
  const mode = document.getElementById('ex-mode')?.value || 'buy';
  const c = EX_DATA.currencies.find(x => x.code === code) || EX_DATA.currencies[0];
  const zr = getZoneRates(c);
  const rate = mode === 'sell' ? zr.sellYer : zr.buyYer;
  const total = Math.round(amount * rate);
  const out = document.getElementById('ex-output');
  const lbl = document.getElementById('ex-result-label');
  if (lbl) lbl.textContent = `القيمة بالريال اليمني — ${getZoneLabel()}`;
  if (out) out.textContent = `${total.toLocaleString('en-US')} ر.ي`;
  return { amount, c, mode, rate, total, zoneName: getZoneLabel() };
}

function renderRatesTable() {
  const tbody = document.getElementById('ex-rates-body');
  const noteEl = document.getElementById('ex-rates-zone-note');
  if (noteEl && EX_DATA.zones?.[activeZone]) {
    noteEl.textContent = EX_DATA.zones[activeZone].note;
  }
  if (!tbody) return;
  tbody.innerHTML = EX_DATA.currencies.map(c => {
    const zr = getZoneRates(c);
    return `
      <tr>
        <td data-label="العملة"><span class="code-pill">${c.code}</span> ${c.name}</td>
        <td data-label="شراء (ر.ي)" class="num-font" style="color:var(--bank);">${zr.buyYer.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</td>
        <td data-label="بيع (ر.ي)" class="num-font">${zr.sellYer.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</td>
      </tr>
    `;
  }).join('');
}

function syncZoneButtons() {
  document.querySelectorAll('.zone-btn').forEach(btn => {
    const isActive = btn.dataset.zone === activeZone;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

function renderTables() {
  const sel = document.getElementById('ex-curr');
  if (sel) {
    sel.innerHTML = EX_DATA.currencies.map(c => `<option value="${c.code}">${c.name} (${c.code})</option>`).join('');
  }

  renderRatesTable();

  const svcEl = document.getElementById('ex-services');
  if (svcEl) {
    svcEl.innerHTML = EX_DATA.services.map(s => `
      <div class="svc-card">
        <div class="svc-icon">${SVG[s.icon] || ''}</div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </div>
    `).join('');
  }

  const brEl = document.getElementById('ex-branches');
  if (brEl) {
    brEl.innerHTML = EX_DATA.branches.map(b => `
      <div class="br-card">
        <span class="br-zone-tag ${b.zone === 'aden' ? 'aden' : ''}">${b.zoneBadge || getZoneLabel()}</span>
        <h3>${b.city}</h3>
        <p>${b.loc}</p>
        <small>ساعات العمل: ${b.hours} · هاتف: <span class="num-font">${b.phone || EX_CONFIG.phoneDisplay}</span></small>
      </div>
    `).join('');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderTables();
  syncZoneButtons();
  calcExchange();

  document.querySelectorAll('.zone-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeZone = btn.dataset.zone === 'aden' ? 'aden' : 'sanaa';
      syncZoneButtons();
      renderRatesTable();
      calcExchange();
    });
  });

  ['ex-amount', 'ex-curr', 'ex-mode'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', calcExchange);
    document.getElementById(id)?.addEventListener('change', calcExchange);
  });

  document.getElementById('btn-ex-wa')?.addEventListener('click', () => {
    const r = calcExchange();
    const modeLabel = r.mode === 'sell' ? 'شراء عملة أجنبية' : 'صرف / حوالة إلى ريال يمني';
    const msg = [
      `*استفسار صرف / حوالة — ${EX_CONFIG.companyName}*`,
      `منطقة الصرف: ${r.zoneName}`,
      `العملية: ${modeLabel}`,
      `المبلغ: ${r.amount.toLocaleString('en-US')} ${r.c.code}`,
      `السعر الاسترشادي: ${r.rate.toLocaleString('en-US')} ر.ي`,
      `القيمة التقديرية: ${r.total.toLocaleString('en-US')} ر.ي`,
    ].join('\n');
    window.open(`https://wa.me/${EX_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });
});
