/* ============================================================
   CHROME PRO — Stealth Wind-Tunnel Motorsport & Bespoke Armor Studio
   cars/vip/app.js
   ============================================================ */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '967782259937';

  const CHASSIS_CLASSES = {
    sedan: { name: 'سيدان / GT كوبيه', factor: 1.0 },
    suv: { name: 'دفع رباعي فارهة SUV', factor: 1.28 },
    supercar: { name: 'سوبركار / هايبركار', factor: 1.55 }
  };

  const PPF_FINISHES = {
    gloss: {
      name: 'Gloss Ultra-Clear (8.5 mil)',
      spec: 'سماكة 8.5 ميل (215+ ميكرون) — لمعان مرآتي',
      surcharge: 0
    },
    stealth: {
      name: 'Stealth Satin Matte (9.0 mil)',
      spec: 'سماكة 9.0 ميل (225+ ميكرون) — مطفي ساتان',
      surcharge: 1400
    }
  };

  const ZONE_BASE_PRICES = {
    front: 2900,
    fullbody: 9400,
    wheels: 850,
    interior: 1350,
    ceramicTopCoat: 1850
  };

  const VLT_DATA = {
    0:  { ir: '0%',    tser: '0%',  price: 0,    opacity: 0.06, note: 'بدون عازل حراري على النوافذ' },
    5:  { ir: '98.5%', tser: '72%', price: 1850, opacity: 0.86, note: 'خصوصية قصوى وعزل حراري فائق للأشعة تحت الحمراء (99.9% UV)' },
    10: { ir: '98.5%', tser: '71%', price: 1850, opacity: 0.80, note: 'عزل حراري عالٍ جداً مع خصوصية داكنة (99.9% UV)' },
    15: { ir: '98.5%', tser: '70%', price: 1750, opacity: 0.72, note: 'درجة رياضية داكنة مع رفض حراري 98.5% IR' },
    20: { ir: '98.5%', tser: '69%', price: 1750, opacity: 0.66, note: 'خصوصية رياضية مع عزل حراري نانو سيراميك 98.5% IR' },
    25: { ir: '98.0%', tser: '68%', price: 1650, opacity: 0.58, note: 'توازن متقدم بين الخصوصية والعزل الحراري (99.9% UV)' },
    30: { ir: '98.0%', tser: '67%', price: 1650, opacity: 0.52, note: 'وضوح عالٍ ليلاً مع عزل حراري 98% IR' },
    35: { ir: '97.5%', tser: '66%', price: 1650, opacity: 0.45, note: 'رؤية ليلية واضحة مع عزل حراري متقدم لصيف الرياض (99.9% UV)' },
    40: { ir: '97.0%', tser: '64%', price: 1600, opacity: 0.39, note: 'درجة نهارية مريحة للعين مع عزل حراري 97% IR' },
    45: { ir: '96.5%', tser: '62%', price: 1600, opacity: 0.34, note: 'رؤية صافية وعزل حراري نانوي مستقر (99.9% UV)' },
    50: { ir: '96.0%', tser: '60%', price: 1550, opacity: 0.28, note: 'تظليل خفيف يحفظ الإضاءة الداخلية مع عزل 96% IR' },
    55: { ir: '95.5%', tser: '59%', price: 1550, opacity: 0.24, note: 'نفاذية ضوء عالية وحماية كاملة من الأشعة فوق البنفسجية' },
    60: { ir: '95.0%', tser: '58%', price: 1500, opacity: 0.20, note: 'شفافية متقدمة مناسبة للزجاج الأمامي والجانبي' },
    65: { ir: '94.5%', tser: '57%', price: 1500, opacity: 0.16, note: 'مظهر مصنعي شفاف مع حجب حراري نانوي فعال' },
    70: { ir: '94.0%', tser: '56%', price: 1450, opacity: 0.12, note: 'فيلم شفاف فائق الوضوح يعزل الحرارة دون تعتيم الزجاج' }
  };

  const BA_CASES = {
    ppf: {
      badge: 'درع حماية ذاتي المعالجة',
      title: 'تغليف كامل بفيلم PPF عالي النقاء',
      desc: 'تغليف الهيكل بسماكة 8 إلى 10 ميل (mil) — 200+ ميكرون لامتصاص ضربات الحصى والترميل مع خاصية الالتئام الذاتي بالحرارة وثني الحواف للداخل.',
      beforeImg: '../assets/images/ba-ppf-before.jpg',
      afterImg: '../assets/images/ba-ppf-after.jpg',
      beforeLabel: 'قبل: معرض للترميل والحصى',
      afterLabel: 'بعد: درع التئام ذاتي',
      specs: [
        { label: 'سماكة الفيلم', val: '8 إلى 10 ميل (200+ ميكرون)' },
        { label: 'مدة التنفيذ', val: '3 – 4 أيام عمل' },
        { label: 'الضمان الرسمي', val: '10 سنوات معتمدة' },
        { label: 'الخامة المعتمدة', val: 'XPEL Ultimate Plus / Stealth' }
      ]
    },
    ceramic: {
      badge: 'تصحيح طلاء + سيراميك 9H',
      title: 'معالجة وتلميع نانو سيراميك 9H',
      desc: 'إزالة الخدوش الدائرية وبهتان الطلاء بنسبة 95% مع تطبيق طبقة نانو سيراميك هيدروفوبيك تمنح عمقاً لونياً فائقاً وسهولة غسيل.',
      beforeImg: '../assets/images/ba-ceramic-before.jpg',
      afterImg: '../assets/images/ba-ceramic-after.jpg',
      beforeLabel: 'قبل: دوائر غسيل وبهتان',
      afterLabel: 'بعد: لمعان وتصحيح 100%',
      specs: [
        { label: 'صلابة الطبقة', val: '9H / 10H Crystal' },
        { label: 'مدة التنفيذ', val: 'يوم ونصف' },
        { label: 'الضمان الرسمي', val: '5 سنوات معتمدة' },
        { label: 'الخامة المعتمدة', val: 'Gtechniq Crystal Serum' }
      ]
    },
    tint: {
      badge: 'عزل حراري 98.5% IR',
      title: 'تظليل نانو سيراميك مقاوم للحرارة',
      desc: 'عزل حراري نانوي يحجب الأشعة تحت الحمراء بنسبة تصل إلى 98.5% والأشعة فوق البنفسجية بنسبة 99.9% مع رؤية ليلية واضحة.',
      beforeImg: '../assets/images/ba-tint-before.jpg',
      afterImg: '../assets/images/ba-tint-after.jpg',
      beforeLabel: 'قبل: نفاذ حرارة وأشعة الشمس',
      afterLabel: 'بعد: عزل حراري IR مستقر',
      specs: [
        { label: 'حجب الحرارة IR', val: 'حتى 98.5%' },
        { label: 'مدة التنفيذ', val: '3 ساعات' },
        { label: 'الضمان الرسمي', val: '10 سنوات استبدال' },
        { label: 'الخامة المعتمدة', val: '3M Crystalline Series' }
      ]
    },
    interior: {
      badge: 'حماية الجلود والألكانتارا',
      title: 'عناية تفصيلية ودرع المقصورة',
      desc: 'تعقيم بالبخار الحراري وإزالة البقع مع تغذية وحماية الجلود الطبيعية والألكانتارا وألياف الكاربون بمواد ألمانية أصلية.',
      beforeImg: '../assets/images/ba-interior-before.jpg',
      afterImg: '../assets/images/ba-interior-after.jpg',
      beforeLabel: 'قبل: إجهاد وبهتان الأنسجة',
      afterLabel: 'بعد: تعقيم وحماية نانو',
      specs: [
        { label: 'نوع المعالجة', val: 'بخار حراري + نانو جلود' },
        { label: 'مدة التنفيذ', val: '6 ساعات' },
        { label: 'الضمان الرسمي', val: 'حماية سنة ضد التصبغات' },
        { label: 'الخامة المعتمدة', val: 'Koch-Chemie Leather Star' }
      ]
    }
  };

  const GARAGE_ITEMS = [
    { id: 1,  category: 'ceramic',  catName: 'نانو سيراميك',   img: '../assets/images/g-1.jpg',  label: 'بورش 911 GT3 RS',       sub: 'تصحيح طلاء 3 مراحل + سيراميك 9H/10H', duration: 'يومان',        warranty: '5 سنوات' },
    { id: 2,  category: 'ppf',      catName: 'حماية PPF',      img: '../assets/images/g-2.jpg',  label: 'مرسيدس G63 AMG',        sub: 'تغليف Stealth Matte كامل بسماكة 9 ميل (225+ ميكرون)', duration: '4 أيام عمل',  warranty: '10 سنوات' },
    { id: 3,  category: 'ceramic',  catName: 'نانو سيراميك',   img: '../assets/images/g-3.jpg',  label: 'لامبورغيني هوراكان',    sub: 'طلاء نانو كريستال فائق الطرد المائي', duration: 'يومان',        warranty: '5 سنوات' },
    { id: 4,  category: 'tint',     catName: 'عازل حراري IR',  img: '../assets/images/g-4.jpg',  label: 'بي إم دبليو M8',        sub: 'عازل حراري نانو سيراميك 35% VLT (97.5% IR)', duration: '3 ساعات',      warranty: '10 سنوات' },
    { id: 5,  category: 'interior', catName: 'مقصورة وتجليد',  img: '../assets/images/g-5.jpg',  label: 'رينج روفر أوتوبيوغرافي', sub: 'تعقيم بالبخار وحماية جلود المقصورة الفاخرة', duration: '6 ساعات',      warranty: 'سنة واحدة' },
    { id: 6,  category: 'ppf',      catName: 'حماية PPF',      img: '../assets/images/g-6.jpg',  label: 'فيراري F8 تريبوتو',    sub: 'تغليف كامل بفيلم Gloss Ultra-Clear ثني حواف مخفي', duration: '4 أيام عمل',  warranty: '10 سنوات' },
    { id: 7,  category: 'ppf',      catName: 'حماية PPF',      img: '../assets/images/g-7.jpg',  label: 'لكزس LX600',            sub: 'حماية الواجهة الأمامية والكبوت والمرايا (8–10 mil)', duration: 'يوم واحد',     warranty: '5 سنوات' },
    { id: 8,  category: 'ceramic',  catName: 'نانو سيراميك',   img: '../assets/images/g-8.jpg',  label: 'أودي RS7 سبورتباك',     sub: 'معالجة الخدوش الدائرية بنسبة 95% + سيراميك', duration: 'يوم ونصف',     warranty: '5 سنوات' },
    { id: 9,  category: 'ceramic',  catName: 'نانو سيراميك',   img: '../assets/images/g-9.jpg',  label: 'لاندكروزر 300',         sub: 'حماية الهيكل والجنوط والزجاج الأمامي', duration: 'يوم ونصف',     warranty: '5 سنوات' },
    { id: 10, category: 'interior', catName: 'مقصورة وتجليد',  img: '../assets/images/g-10.jpg', label: 'ماكلارين 720S',         sub: 'حماية ألياف الكاربون وتجليد السقف الرياضي', duration: 'يومان',        warranty: '3 سنوات' },
    { id: 11, category: 'ceramic',  catName: 'نانو سيراميك',   img: '../assets/images/g-11.jpg', label: 'جنوط ومكابح سيراميكية', sub: 'طلاء حراري مقاوم لغبار المكابح والحرارة', duration: '5 ساعات',      warranty: '3 سنوات' },
    { id: 12, category: 'ppf',      catName: 'حماية PPF',      img: '../assets/images/g-12.jpg', label: 'تسليم بمعايير الوكالة',  sub: 'فحص نهائي تحت إضاءة الديتيلنج الطيفية', duration: '3 أيام عمل',  warranty: '10 سنوات' }
  ];

  const FAQS = [
    {
      q: 'ما الفرق الهندسي بين حماية PPF بسماكة 8–10 ميل والنانو سيراميك؟',
      a: 'فيلم PPF هو درع بولي يوريثين ملموس بسماكة 8 إلى 10 ميل (mil) — 200+ ميكرون يمتص ضربات الحصى والترميل والخدوش مع التئام ذاتي بالحرارة. أما النانو سيراميك (9H) فهو طبقة زجاجية نانوية تعزز العمق اللوني وتمنع التصاق الأوساخ والسوائل. الجمع بينهما يمنح أقصى حماية في مناخ الرياض.'
    },
    {
      q: 'هل يترك ثني الحواف أو القص الإلكتروني أي أثر على طلاء السوبركار؟',
      a: 'نعتمد القص الإلكتروني الدقيق بقوالب مخصصة لكل طراز دون استخدام شفرات على هيكل السيارة، مع ثني الحواف للداخل في الأجزاء الممكنة لتختفي خطوط الفيلم بصرياً وتبقى السيارة بمظهر المصنع الأصلي.'
    },
    {
      q: 'ما فائدة اختيار درجة VLT% المناسبة في العازل الحراري؟',
      a: 'نسبة VLT% تحدد نفاذية الضوء المرئي للراحة البصرية ليلاً، بينما تعتمد كفاءة العزل على تقنية النانو سيراميك التي تحجب الأشعة تحت الحمراء (IR) بنسبة 94% إلى 98.5% حتى في الدرجات الشفافة (50% و70%).'
    },
    {
      q: 'كيف يتم تنسيق السطحة المغلقة لنقل السيارة من وإلى المنزل؟',
      a: 'عند اختيار استلام السطحة المغلقة من حاسبة المواصفات، يتم تحديد الموعد والحي عبر واتساب وتصل سطحة مغلقة مؤمنة لنقل مركبتك إلى كابينة حي الملك فهد وإعادتها بعد الفحص النهائي دون قطع أي كيلومتر.'
    }
  ];

  let activeChassis = 'sedan';
  let activeFinish = 'gloss';
  let activeVlt = 35;
  let pickupMode = 'flatbed';
  let activeGarageFilter = 'all';

  function waUrl(msg) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
  }

  function fmt(num) {
    return Math.round(num).toLocaleString('en-US');
  }

  function initHeader() {
    const mobileBtn = document.getElementById('mobileNavBtn');
    const studioNav = document.getElementById('studioNav');
    const headerWa = document.getElementById('headerConciergeBtn');
    const footerWa = document.getElementById('footerConciergeBtn');

    const baseMsg = 'السلام عليكم، أود تنسيق موعد معاينة خاصة لمركبتي في استوديو كروم برو بالرياض.';
    if (headerWa) headerWa.href = waUrl(baseMsg);
    if (footerWa) footerWa.href = waUrl(baseMsg);

    if (mobileBtn && studioNav) {
      mobileBtn.addEventListener('click', function () {
        const isOpen = mobileBtn.getAttribute('aria-expanded') === 'true';
        mobileBtn.setAttribute('aria-expanded', String(!isOpen));
        studioNav.classList.toggle('open');
      });

      studioNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          studioNav.classList.remove('open');
          mobileBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  function initArmorMatrix() {
    const chassisButtons = document.querySelectorAll('#chassisSelector .chassis-card');
    const finishButtons = document.querySelectorAll('#finishSelector .finish-option');
    const ceramicTopCoatCheck = document.getElementById('ceramicTopCoatCheck');

    const zoneFront = document.getElementById('zoneFront');
    const zoneFullBody = document.getElementById('zoneFullBody');
    const zoneWheels = document.getElementById('zoneWheels');
    const zoneInterior = document.getElementById('zoneInterior');

    const priceFront = document.getElementById('priceFront');
    const priceFullBody = document.getElementById('priceFullBody');
    const priceWheels = document.getElementById('priceWheels');
    const priceInterior = document.getElementById('priceInterior');
    const priceCeramicTopCoat = document.getElementById('priceCeramicTopCoat');

    const vltPresets = document.querySelectorAll('#vltPresets .vlt-chip');
    const vltRangeSlider = document.getElementById('vltRangeSlider');
    const vltWindshieldOverlay = document.getElementById('vltWindshieldOverlay');
    const vltHudPercent = document.getElementById('vltHudPercent');
    const vltHudIr = document.getElementById('vltHudIr');
    const vltHudTser = document.getElementById('vltHudTser');
    const vltClarityNote = document.getElementById('vltClarityNote');
    const vltPriceReadout = document.getElementById('vltPriceReadout');

    const pickupButtons = document.querySelectorAll('#pickupModeGroup .pickup-btn');
    const vehicleModelInput = document.getElementById('vehicleModelInput');
    const appointmentSlotSelect = document.getElementById('appointmentSlotSelect');
    const clientDistrictInput = document.getElementById('clientDistrictInput');

    const sumChassis = document.getElementById('sumChassis');
    const sumFinish = document.getElementById('sumFinish');
    const sumTopCoat = document.getElementById('sumTopCoat');
    const sumTint = document.getElementById('sumTint');
    const summaryWarrantyPill = document.getElementById('summaryWarrantyPill');
    const summaryDurationNote = document.getElementById('summaryDurationNote');
    const summaryItemsList = document.getElementById('summaryItemsList');
    const summaryTotalSar = document.getElementById('summaryTotalSar');
    const flatbedPolicyNote = document.getElementById('flatbedPolicyNote');
    const dispatchWhatsAppBtn = document.getElementById('dispatchWhatsAppBtn');

    function getVltSpec(vltVal) {
      const snapped = Math.round(Number(vltVal) / 5) * 5;
      return VLT_DATA[snapped] || VLT_DATA[35];
    }

    function updateVltVisuals() {
      const spec = getVltSpec(activeVlt);
      if (vltWindshieldOverlay) {
        vltWindshieldOverlay.setAttribute('fill', 'rgba(9,10,12,' + spec.opacity + ')');
      }
      if (vltHudPercent) vltHudPercent.textContent = activeVlt === 0 ? 'OFF' : activeVlt + '%';
      if (vltHudIr) vltHudIr.textContent = spec.ir;
      if (vltHudTser) vltHudTser.textContent = spec.tser;
      if (vltClarityNote) vltClarityNote.textContent = spec.note;
      if (vltPriceReadout) vltPriceReadout.textContent = spec.price > 0 ? '+' + fmt(spec.price) + ' SAR' : '0 SAR';

      vltPresets.forEach(function (btn) {
        btn.classList.toggle('active', Number(btn.dataset.vlt) === Number(activeVlt));
      });
    }

    function updateMatrixSummary() {
      const chassis = CHASSIS_CLASSES[activeChassis] || CHASSIS_CLASSES.sedan;
      const finish = PPF_FINISHES[activeFinish] || PPF_FINISHES.gloss;
      const vltSpec = getVltSpec(activeVlt);

      const frontCost = Math.round(ZONE_BASE_PRICES.front * chassis.factor);
      const fullCost = Math.round(ZONE_BASE_PRICES.fullbody * chassis.factor) + finish.surcharge;
      const wheelsCost = ZONE_BASE_PRICES.wheels;
      const interiorCost = Math.round(ZONE_BASE_PRICES.interior * (activeChassis === 'suv' ? 1.15 : 1.0));
      const ceramicCost = Math.round(ZONE_BASE_PRICES.ceramicTopCoat * chassis.factor);

      if (priceFront) priceFront.textContent = fmt(frontCost) + ' SAR';
      if (priceFullBody) priceFullBody.textContent = fmt(fullCost) + ' SAR';
      if (priceWheels) priceWheels.textContent = fmt(wheelsCost) + ' SAR';
      if (priceInterior) priceInterior.textContent = fmt(interiorCost) + ' SAR';
      if (priceCeramicTopCoat) priceCeramicTopCoat.textContent = '+' + fmt(ceramicCost) + ' SAR';

      const items = [];
      let total = 0;

      if (zoneFullBody && zoneFullBody.checked) {
        items.push({ name: 'تغليف الهيكل الكامل (' + finish.name + ')', price: fullCost });
        total += fullCost;
      } else if (zoneFront && zoneFront.checked) {
        items.push({ name: 'حماية الواجهة الأمامية (' + finish.name + ')', price: frontCost });
        total += frontCost;
      }

      if (ceramicTopCoatCheck && ceramicTopCoatCheck.checked) {
        items.push({ name: 'طبقة 9H Ceramic Top-Coat الهيدروفوبيك', price: ceramicCost });
        total += ceramicCost;
      }

      if (zoneWheels && zoneWheels.checked) {
        items.push({ name: 'حماية الجنوط ومكابس المكابح 9H', price: wheelsCost });
        total += wheelsCost;
      }

      if (zoneInterior && zoneInterior.checked) {
        items.push({ name: 'درع المقصورة والألكانتارا والكاربون', price: interiorCost });
        total += interiorCost;
      }

      if (vltSpec.price > 0) {
        items.push({ name: 'عازل حراري نانو سيراميك (' + activeVlt + '% VLT / ' + vltSpec.ir + ' IR)', price: vltSpec.price });
        total += vltSpec.price;
      }

      const isComplimentaryFlatbed = Boolean(zoneFullBody && zoneFullBody.checked);
      if (pickupMode === 'flatbed') {
        const towPrice = isComplimentaryFlatbed ? 0 : 350;
        items.push({
          name: isComplimentaryFlatbed ? 'سطحة مغلقة مؤمنة (مشمولة مع التغليف الكامل)' : 'سطحة مغلقة مؤمنة (استلام وتسليم)',
          price: towPrice
        });
        total += towPrice;
      }

      const hasFullPpf = Boolean(zoneFullBody && zoneFullBody.checked);
      const hasFrontPpf = Boolean(zoneFront && zoneFront.checked);
      const warrantyText = hasFullPpf ? '10 سنوات معتمدة' : (hasFrontPpf || (ceramicTopCoatCheck && ceramicTopCoatCheck.checked) ? '5 سنوات معتمدة' : '3 سنوات معتمدة');
      const durationText = hasFullPpf ? '3 - 4 أيام عمل' : (hasFrontPpf || (ceramicTopCoatCheck && ceramicTopCoatCheck.checked) ? 'يومان عمل' : '4 - 6 ساعات');

      if (sumChassis) sumChassis.textContent = chassis.name;
      if (sumFinish) sumFinish.textContent = finish.name;
      if (sumTopCoat) sumTopCoat.textContent = ceramicTopCoatCheck && ceramicTopCoatCheck.checked ? 'مشمولة (9H Top-Coat)' : 'غير مختارة';
      if (sumTint) sumTint.textContent = activeVlt === 0 ? 'بدون تظليل' : activeVlt + '% VLT · ' + vltSpec.ir + ' IR';
      if (summaryWarrantyPill) summaryWarrantyPill.textContent = 'ضمان ' + warrantyText.replace(' معتمدة', '');
      if (summaryDurationNote) summaryDurationNote.textContent = 'مدة التنفيذ المتوقعة: ' + durationText;
      if (summaryTotalSar) summaryTotalSar.textContent = fmt(total);

      if (flatbedPolicyNote) {
        if (pickupMode === 'studio') {
          flatbedPolicyNote.textContent = 'سيتم تجهيز كابينة الفحص الضوئي لاستقبالكم في فرع حي الملك فهد بالرياض.';
        } else if (isComplimentaryFlatbed) {
          flatbedPolicyNote.textContent = 'سطحة مغلقة مؤمنة مجانية ذهاباً وإياباً داخل الرياض مع باقة تغليف الهيكل الكامل.';
        } else {
          flatbedPolicyNote.textContent = 'رسوم السطحة المغلقة داخل الرياض +350 ر.س (أو مجانية عند اختيار تغليف الهيكل الكامل).';
        }
      }

      if (summaryItemsList) {
        summaryItemsList.innerHTML = items.length
          ? items.map(function (it) {
              return '<li><span>' + it.name + '</span><strong>' + (it.price === 0 ? 'مشمول' : fmt(it.price)) + '</strong></li>';
            }).join('')
          : '<li><span>يرجى اختيار بند حماية واحد على الأقل</span><strong>0</strong></li>';
      }

      if (dispatchWhatsAppBtn) {
        const modelVal = vehicleModelInput && vehicleModelInput.value.trim() ? vehicleModelInput.value.trim() : 'سيتم التحديد عند التواصل';
        const districtVal = clientDistrictInput && clientDistrictInput.value.trim() ? clientDistrictInput.value.trim() : 'غير محدد';
        const slotVal = appointmentSlotSelect ? appointmentSlotSelect.value : 'تنسيق خاص';
        const pickupLabel = pickupMode === 'flatbed' ? 'استلام عبر سطحة مغلقة مؤمنة' : 'حضور شخصي إلى كابينة حي الملك فهد';

        const lines = [
          'السلام عليكم، أرغب في حجز موعد معاينة وتنفيذ في استوديو كروم برو بالرياض:',
          '- فئة الهيكل: ' + chassis.name,
          '- طراز المركبة: ' + modelVal,
          '- تشطيب الفيلم: ' + finish.spec,
          '- تفاصيل العازل الحراري: ' + (activeVlt === 0 ? 'بدون تظليل' : activeVlt + '% VLT (حجب ' + vltSpec.ir + ' IR)'),
          '- البنود المختارة: ' + (items.length ? items.map(function (i) { return i.name; }).join(' + ') : 'معاينة أولية'),
          '- طريقة الاستلام: ' + pickupLabel + (pickupMode === 'flatbed' ? ' (' + districtVal + ')' : ''),
          '- الفترة المفضلة: ' + slotVal,
          '- المدة المتوقعة: ' + durationText + ' | الضمان: ' + warrantyText,
          '- الإجمالي التقديري: ' + fmt(total) + ' ر.س'
        ];
        dispatchWhatsAppBtn.href = waUrl(lines.join('\n'));
      }
    }

    chassisButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeChassis = btn.dataset.chassis;
        chassisButtons.forEach(function (b) {
          b.classList.toggle('active', b.dataset.chassis === activeChassis);
        });
        updateMatrixSummary();
      });
    });

    finishButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeFinish = btn.dataset.finish;
        finishButtons.forEach(function (b) {
          b.classList.toggle('active', b.dataset.finish === activeFinish);
        });
        updateMatrixSummary();
      });
    });

    if (zoneFront && zoneFullBody) {
      zoneFullBody.addEventListener('change', function () {
        if (zoneFullBody.checked) zoneFront.checked = false;
        updateMatrixSummary();
      });
      zoneFront.addEventListener('change', function () {
        if (zoneFront.checked) zoneFullBody.checked = false;
        updateMatrixSummary();
      });
    }

    [ceramicTopCoatCheck, zoneWheels, zoneInterior].forEach(function (el) {
      if (el) el.addEventListener('change', updateMatrixSummary);
    });

    vltPresets.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeVlt = Number(btn.dataset.vlt);
        if (vltRangeSlider) vltRangeSlider.value = String(activeVlt);
        updateVltVisuals();
        updateMatrixSummary();
      });
    });

    if (vltRangeSlider) {
      vltRangeSlider.addEventListener('input', function (e) {
        activeVlt = Number(e.target.value);
        updateVltVisuals();
        updateMatrixSummary();
      });
    }

    pickupButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        pickupMode = btn.dataset.mode;
        pickupButtons.forEach(function (b) {
          b.classList.toggle('active', b.dataset.mode === pickupMode);
        });
        updateMatrixSummary();
      });
    });

    [vehicleModelInput, appointmentSlotSelect, clientDistrictInput].forEach(function (el) {
      if (el) el.addEventListener('input', updateMatrixSummary);
      if (el) el.addEventListener('change', updateMatrixSummary);
    });

    updateVltVisuals();
    updateMatrixSummary();
  }

  function initOpticalStudio() {
    const tabs = document.querySelectorAll('#baTabs .ba-tab');
    const beforeImg = document.getElementById('baBeforeImg');
    const afterImg = document.getElementById('baAfterImg');
    const beforeLabel = document.getElementById('baBeforeLabel');
    const afterLabel = document.getElementById('baAfterLabel');
    const badge = document.getElementById('baCaseBadge');
    const title = document.getElementById('baCaseTitle');
    const desc = document.getElementById('baCaseDesc');
    const specTable = document.getElementById('baSpecTable');
    const directWaBtn = document.getElementById('baDirectWaBtn');

    const slider = document.getElementById('baRangeSlider');
    const beforeWrap = document.getElementById('baBeforeWrap');
    const divider = document.getElementById('baDivider');
    const readout = document.getElementById('baPercentReadout');

    function setPos(val) {
      const pct = Math.min(95, Math.max(5, Number(val) || 50));
      if (beforeWrap) beforeWrap.style.clipPath = 'inset(0 ' + (100 - pct) + '% 0 0)';
      if (divider) divider.style.left = pct + '%';
      if (readout) readout.textContent = pct + '%';
    }

    function selectCase(caseId) {
      const data = BA_CASES[caseId] || BA_CASES.ppf;
      tabs.forEach(function (t) {
        const active = t.dataset.case === caseId;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (beforeImg) beforeImg.src = data.beforeImg;
      if (afterImg) afterImg.src = data.afterImg;
      if (beforeLabel) beforeLabel.textContent = data.beforeLabel;
      if (afterLabel) afterLabel.textContent = data.afterLabel;
      if (badge) badge.textContent = data.badge;
      if (title) title.textContent = data.title;
      if (desc) desc.textContent = data.desc;

      if (specTable) {
        specTable.innerHTML = data.specs.map(function (sp) {
          return '<div class="spec-line"><span>' + sp.label + '</span><strong>' + sp.val + '</strong></div>';
        }).join('');
      }

      if (directWaBtn) {
        directWaBtn.href = waUrl('السلام عليكم، أود الاستفسار وحجز خدمة (' + data.title + ') في استوديو كروم برو بالرياض.');
      }
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        selectCase(tab.dataset.case);
      });
    });

    if (slider) {
      slider.addEventListener('input', function (e) {
        setPos(e.target.value);
      });
    }

    setPos(50);
    selectCase('ppf');
  }

  function initGarage() {
    const filterButtons = document.querySelectorAll('#garageFilters .filter-btn');
    const grid = document.getElementById('garageGrid');

    const modal = document.getElementById('garageModal');
    const modalClose = document.getElementById('gModalClose');
    const modalImg = document.getElementById('gModalImg');
    const modalCat = document.getElementById('gModalCat');
    const modalTitle = document.getElementById('gModalTitle');
    const modalSub = document.getElementById('gModalSub');
    const modalSpecs = document.getElementById('gModalSpecs');
    const modalWaBtn = document.getElementById('gModalWaBtn');

    function openModal(item) {
      if (!modal) return;
      if (modalImg) {
        modalImg.src = item.img;
        modalImg.alt = item.label;
      }
      if (modalCat) modalCat.textContent = item.catName;
      if (modalTitle) modalTitle.textContent = item.label;
      if (modalSub) modalSub.textContent = item.sub;
      if (modalSpecs) {
        modalSpecs.innerHTML =
          '<div class="spec-line"><span>مدة التنفيذ</span><strong>' + item.duration + '</strong></div>' +
          '<div class="spec-line"><span>الضمان المعتمد</span><strong>' + item.warranty + '</strong></div>' +
          '<div class="spec-line"><span>سماكة PPF المعتمدة</span><strong>8 إلى 10 ميل (200+ ميكرون)</strong></div>';
      }
      if (modalWaBtn) {
        modalWaBtn.href = waUrl('السلام عليكم، أعجبني تنفيذ (' + item.label + ' — ' + item.sub + ') وأرغب في حجز باقة مماثلة.');
      }
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      if (!modal) return;
      modal.hidden = true;
      document.body.style.overflow = '';
    }

    function render() {
      if (!grid) return;
      const list = activeGarageFilter === 'all'
        ? GARAGE_ITEMS
        : GARAGE_ITEMS.filter(function (g) { return g.category === activeGarageFilter; });

      grid.innerHTML = list.map(function (item) {
        return (
          '<button type="button" class="garage-item" data-id="' + item.id + '">' +
            '<div class="garage-photo">' +
              '<img src="' + item.img + '" alt="' + item.label + '" loading="lazy" />' +
              '<span class="garage-cat-tag">' + item.catName + '</span>' +
            '</div>' +
            '<div class="garage-body">' +
              '<h3>' + item.label + '</h3>' +
              '<p>' + item.sub + '</p>' +
              '<div class="garage-foot">' +
                '<span>استعراض المواصفات</span>' +
                '<span class="font-tech">' + item.warranty + '</span>' +
              '</div>' +
            '</div>' +
          '</button>'
        );
      }).join('');

      grid.querySelectorAll('.garage-item').forEach(function (card) {
        card.addEventListener('click', function () {
          const found = GARAGE_ITEMS.find(function (g) { return g.id === Number(card.dataset.id); });
          if (found) openModal(found);
        });
      });
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeGarageFilter = btn.dataset.filter;
        filterButtons.forEach(function (b) {
          b.classList.toggle('active', b.dataset.filter === activeGarageFilter);
        });
        render();
      });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeModal();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
    });

    render();
  }

  function initFaq() {
    const container = document.getElementById('faqAccordion');
    if (!container) return;

    container.innerHTML = FAQS.map(function (item, idx) {
      return (
        '<div class="faq-item' + (idx === 0 ? ' open' : '') + '">' +
          '<button type="button" class="faq-trigger" aria-expanded="' + (idx === 0 ? 'true' : 'false') + '">' +
            '<span>' + item.q + '</span>' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>' +
          '</button>' +
          '<div class="faq-answer">' + item.a + '</div>' +
        '</div>'
      );
    }).join('');

    container.querySelectorAll('.faq-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const parent = btn.closest('.faq-item');
        const wasOpen = parent.classList.contains('open');
        container.querySelectorAll('.faq-item').forEach(function (el) {
          el.classList.remove('open');
          const t = el.querySelector('.faq-trigger');
          if (t) t.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          parent.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    initArmorMatrix();
    initOpticalStudio();
    initGarage();
    initFaq();
  });
})();
