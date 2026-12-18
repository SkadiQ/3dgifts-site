(function () {
  'use strict';
  // ---- Налаштування ----
  var GA_ID = 'G-XXXXXXXXXX'; // TODO власник: вставити ID Google Analytics 4 (поки заглушка, GA не вантажиться)
  var FORM_URL = 'https://script.google.com/macros/s/AKfycbztxlCZhoRxZN408sS3SX6DHCFq-3n9JrgBa1M7x_sb9AqTzTX0PVbanK-LS7JY7Hyx/exec';
  var FORM_KEY = 'sf_aa4045df531c7e7d27e92595'; // публічний ключ форми (не секрет)
  var PAIRS = 8, REVIEWS = 6;

  // ======== ЦІНИ Й ПОДАРУНОК: усе налаштовується тут. Дата ФІКСОВАНА (не таймер, що перезапускається). ========
  // Чернетка для власника: відкрити сторінку з ?draft. Без параметра діють значення нижче.
  // Акція повернута 16.12.2026 за проханням власника: закреслена звичайна ціна = акційна x1,5; дата кінця ФІКСОВАНА; після неї сайт показує звичайні ціни (x1,5), тож продаж має йти за ними.
  var SHOW_PRICES = true;  // ГОЛОВНИЙ ПЕРЕМИКАЧ: false = блок «Вартість» прихований (увімкнено 16.12.2026 за проханням власника)
  var SETS_ON = true;       // набори
  var GIFT_ON = true;       // плашка «подарунок до дати» + відлік
  var UNTIL = '2026-12-21T23:59:59+02:00', UNTIL_TEXT = '21 грудня'; // дата подарунка (Київ)
  var GIFT = { text: 'подарункова коробка' };
  var PROMO_ON = true;      // акція зі знижкою до фіксованого моменту
  var PROMO_UNTIL = '2026-12-21T23:59:59+02:00', REG_K = 1.5; // кінець акції (Київ); звичайна ціна = акційна x REG_K
  var promoLive = PROMO_ON && Date.now() < new Date(PROMO_UNTIL).getTime();
  function regular(p) { return Math.round(p * REG_K); }
  function priceHtml(p) { var f = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); }; return promoLive ? '<s>' + f(regular(p)) + '</s><span class="cur">' + f(p) + ' грн</span>' : '<span class="cur">' + f(regular(p)) + ' грн</span>'; }
  var PRICES = [ // ціни «від», грн (Знания/Цены.md)
    { name: 'Реалістична фігурка', from: 2000 },
    { name: 'Мультяшна фігурка', from: 1800 },
    { name: 'Funko Pop', from: 800 },
    { name: 'Домашній улюбленець', from: 800 },
    { name: 'Авто', from: 3000 }
  ];
  var SINGLE = 2000; // одна реалістична фігурка 10 см
  var SETS = [ // ціна набору з калькулятора власника (пластик, реалістична, 10 см); count = кількість фігурок
    { name: 'Пара (2 людини)', note: 'реалістична, 10 см', count: 2, price: 3000 },
    { name: 'Сімʼя з 3 осіб', note: 'реалістична, 10 см', count: 3, price: 4500 },
    { name: 'Сімʼя з 4 осіб', note: 'реалістична, 10 см', count: 4, price: 6000 }
  ];
  var SETS_NOTE = 'Ціни за 10 см, пластик; інші розміри та фотополімер ‒ у директі.';
  (function () {
    var draft = /[?&]draft\b/.test(location.search);
    if (!(SHOW_PRICES || draft)) return;
    document.getElementById('prices').hidden = false;
    document.getElementById('calc').hidden = false;
    var end = new Date(UNTIL).getTime(), live = Date.now() < end;
    function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); }
    var list = document.getElementById('plist'), sets = document.getElementById('sets'), bar = document.getElementById('topbar');
    PRICES.forEach(function (p) {
      var li = document.createElement('li');
      li.innerHTML = '<span class="nm">' + p.name + '</span><span class="pr">' + (promoLive ? '<s>' + fmt(regular(p.from)) + '</s>' : '') + '<span class="cur">від ' + fmt(promoLive ? p.from : regular(p.from)) + ' грн</span></span>';
      list.appendChild(li);
    });
    if (SETS_ON) {
      SETS.forEach(function (x) {
        var li = document.createElement('li');
        li.innerHTML = '<span class="nm">' + x.name + '<small class="sn">' + x.note + '</small></span><span class="pr">' + priceHtml(x.price) + '</span>';
        sets.appendChild(li);
      });
      document.getElementById('setsH').hidden = false; sets.hidden = false;
      var n = document.getElementById('setsNote'); n.textContent = SETS_NOTE; n.hidden = false;
    }
    var tbEnd = promoLive ? new Date(PROMO_UNTIL).getTime() : end;
    if (!(promoLive || (GIFT_ON && live))) return;
    bar.hidden = false;
    document.getElementById('topbarText').innerHTML = promoLive
      ? '🔥 <b>Акція −33% на всі фігурки.</b> До кінця акції залишилось:'
      : '🎁 До ' + UNTIL_TEXT + ' — <b>' + GIFT.text + '</b> у подарунок до кожного замовлення. Залишилось:';
    var tm = document.getElementById('promoTimer');
    (function tick() {
      var left = tbEnd - Date.now();
      if (left <= 0) { location.reload(); return; }
      var d = Math.floor(left / 864e5), h = Math.floor(left % 864e5 / 36e5), m = Math.floor(left % 36e5 / 6e4), s = Math.floor(left % 6e4 / 1e3);
      function z(n) { return n < 10 ? '0' + n : n; }
      tm.innerHTML = (d ? d + '<small>дн</small>' : '') + z(h) + '<small>год</small>' + z(m) + '<small>хв</small>' + z(s) + '<small>с</small>';
      setTimeout(tick, 1000);
    })();
  })();
  var preview = /[?&]preview\b/.test(location.search);

  // ---- Google Analytics 4: лише після згоди (cookies) ----
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  var gaLoaded = false;
  function loadGA() {
    if (gaLoaded || !/^G-[A-Z0-9]{6,}$/.test(GA_ID) || GA_ID === 'G-XXXXXXXXXX') return;
    gaLoaded = true;
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    gtag('js', new Date()); gtag('config', GA_ID);
  }
  function consent() { try { return localStorage.getItem('cookie_analytics'); } catch (e) { return null; } }
  function setConsent(v) { try { localStorage.setItem('cookie_analytics', v); } catch (e) {} if (v === 'yes') loadGA(); }
  var ck = document.getElementById('cookie');
  if (consent() === 'yes') loadGA(); else if (!consent()) ck.hidden = false;
  document.getElementById('ckYes').onclick = function () { setConsent('yes'); ck.hidden = true; };
  document.getElementById('ckNo').onclick = function () { setConsent('no'); ck.hidden = true; };
  document.getElementById('cookieOpen').onclick = function (e) { e.preventDefault(); ck.hidden = false; };
  function track(name, params) { if (!gaLoaded) return; try { gtag('event', name, params || {}); } catch (e) {} }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('[data-track]') : null;
    if (a) track(a.getAttribute('data-track'));
  });

  // ---- utm ----
  var q = new URLSearchParams(location.search), utm = {};
  ['utm_source', 'utm_campaign', 'utm_medium'].forEach(function (k) {
    var v = q.get(k);
    if (v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
    try { utm[k] = sessionStorage.getItem(k) || ''; } catch (e) { utm[k] = v || ''; }
  });

  // ---- Галерея: показуємо лише ті фото, що існують ----
  function build(box, count, make) {
    for (var i = 1; i <= count; i++) make(box, i);
  }
  var GALLERY = [ // групи: title, items (file = img/<file>, cap = підпис, pos = object-position). Лише фігурки, без фото клієнтів
    { title: 'Реалістичні фігурки', items: [
      { file: 'work-7.webp', alt: 'Сімейна 3D-фігурка з улюбленцями' },
      { file: 'work-1.webp', alt: '3D-фігурка пари', top: true },
      { file: 'work-5.webp', alt: '3D-фігурка з улюбленцями' },
      { file: 'work-4.webp', alt: '3D-фігурка у вишиванці' },
      { file: 'work-2.webp', alt: 'Персональна 3D-фігурка на троні' },
      { file: 'work-3.webp', alt: 'Персональна 3D-фігурка в кріслі' }
    ] },
    { title: 'Інші стилі', cols: 4, items: [
      { file: 'style-cartoon.webp', alt: 'Мультяшна 3D-фігурка пари', cap: 'Мультяшний стиль' },
      { file: 'style-funko.webp', alt: '3D-фігурка у стилі Funko Pop', cap: 'Funko Pop' },
      { file: 'style-animal.webp', alt: '3D-фігурка собаки', cap: 'Улюбленці' },
      { file: 'style-car.webp', alt: '3D-модель авто', cap: 'Авто' }
    ] },
    { title: 'Снігові кулі', text: 'Ваша фігурка всередині новорічної кулі зі снігом. Чудовий подарунок до свят: приємно дивитися, як сніг кружляє навколо вашої пари чи родини.', items: [
      { file: 'work-6.webp', alt: 'Снігова куля з фігурками', cap: 'Снігова куля' }
    ] }
  ];
  (function () {
    var box = document.getElementById('pairs');
    GALLERY.forEach(function (g) {
      var h = document.createElement('h3'); h.className = 'gh'; h.textContent = g.title; box.appendChild(h);
      var grid = document.createElement('div'); grid.className = 'ggrid' + (g.cols ? ' c' + g.cols : '') + (g.text ? ' split' : '');
      g.items.forEach(function (it) {
        var f = document.createElement('figure'); f.className = 'work';
        f.innerHTML = '<img loading="lazy"' + (it.top ? ' class="ptop"' : '') + ' alt="' + it.alt + '" src="img/' + it.file + '">' + (it.cap ? '<figcaption>' + it.cap + '</figcaption>' : '');
        f.querySelector('img').addEventListener('error', function () { f.remove(); });
        grid.appendChild(f);
      });
      if (g.text) { var p = document.createElement('p'); p.className = 'gtext'; p.textContent = g.text; grid.appendChild(p); }
      box.appendChild(grid);
    });
  })();
  // Відгуки: тексти з Instagram-хайлайту «Відгуки» (без імен і скріншотів переписок), як їх написали клієнти
  window.addEventListener('load', function () {
    // порожні секції ховаємо
    [['pairs', 'works'], ['reviewsBox', 'reviews']].forEach(function (p) {
      var b = document.getElementById(p[0]);
      if (b && !b.children.length && !preview) document.getElementById(p[1]).style.display = 'none';
    });
  });

  // ---- Форма ----
  var form = document.getElementById('leadForm'), msg = document.getElementById('formMsg'), btn = document.getElementById('sendBtn');
  var t0 = Date.now();
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(form), name = String(d.get('name') || '').trim(), contact = String(d.get('contact') || '').trim();
    msg.className = 'msg';
    if (!form.consent.checked) { msg.textContent = 'Потрібна згода з політикою конфіденційності.'; msg.className = 'msg err'; return; }
    if (!name || !contact) { msg.textContent = 'Вкажіть імʼя та як з вами звʼязатися.'; msg.className = 'msg err'; return; }
    btn.disabled = true; msg.textContent = 'Надсилаємо…';
    var body = JSON.stringify({
      action: 'site_lead', key: FORM_KEY, consent: true, name: name, contact: contact,
      what: String(d.get('what') || ''), comment: String(d.get('comment') || ''), website: String(d.get('website') || ''),
      utm_source: utm.utm_source, utm_campaign: utm.utm_campaign, utm_medium: utm.utm_medium,
      page: location.hostname + location.pathname, fill_ms: Date.now() - t0
    });
    fetch(FORM_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body, redirect: 'follow' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j && j.ok) { track('form_submit'); form.reset(); msg.textContent = 'Дякуємо! Ми напишемо вам найближчим часом.'; msg.className = 'msg ok'; }
        else { throw new Error(j && j.error); }
      })
      .catch(function () {
        msg.innerHTML = 'Не вдалося надіслати. Напишіть нам напряму: <a href="https://t.me/order_gifts3d">Telegram</a> або <a href="https://ig.me/m/3d.gifts.prints">Instagram</a>.';
        msg.className = 'msg err';
      })
      .then(function () { btn.disabled = false; });
  });

  // ---- Оформлення замовлення: 3 кроки (фігурка → контакти й доставка → підтвердження) ----
  (function () {
    var box = document.getElementById('order'), form = document.getElementById('orderForm'), msg = document.getElementById('oMsg');
    var next = document.getElementById('oNext'), back = document.getElementById('oBack'), steps = [].slice.call(form.querySelectorAll('.ostep'));
    var pills = [].slice.call(document.querySelectorAll('#oSteps li')), thumbs = document.getElementById('oThumbs'), files = document.getElementById('oFiles');
    var C, st, ppl = 1, size = 10, mat = 'plastic', xS = false, xL = false, step = 0, photos = [], t0 = 0, sending = false;
    var LS = 'order_draft_v1';
    function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); }
    function showPrice() { return !document.getElementById('calc').hidden; }
    function sizes() { return st.globe ? [0] : st.single ? Object.keys(st.single).map(Number) : st.sizes; }
    function sum() { return C.priceOf(st, ppl, size, xS, xL, mat); }
    function what() {
      var t = st.name + (st.people > 1 ? ', ' + ppl + ' ' + (ppl === 1 ? 'людина' : ppl < 5 ? 'людини' : 'людей') : '') + (st.globe ? '' : ', ' + size + ' см') + (st.globe ? ' (пластик)' : (mat === 'poly' ? ', фотополімер' : ', пластик'));
      if (st.globe) t += (xS ? ', унікальна підставка' : '') + (xL ? ', підсвітка' : '');
      return t;
    }
    function chips(el, items, cur, pick) {
      el.innerHTML = '';
      items.forEach(function (it) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'chipb' + (it.v === cur ? ' on' : ''); b.textContent = it.t;
        b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', it.v === cur ? 'true' : 'false');
        b.addEventListener('click', function () { pick(it.v); }); el.appendChild(b);
      });
    }
    function priceTxt() { var p = sum(); if (p == null) return 'підтвердимо після фото'; return (C.promoLive() ? '<s>' + fmt(C.regular(p)) + '</s> ' : '') + fmt(p) + ' грн'; }
    function render() {
      var zs = sizes(); if (zs.indexOf(size) < 0) size = zs[0];
      if (ppl > st.people) ppl = st.people;
      chips(document.getElementById('oStyle'), C.STYLES.map(function (x) { return { v: x.id, t: x.name }; }), st.id, function (v) { st = C.STYLES.filter(function (x) { return x.id === v; })[0]; render(); });
      if (!C.polyOk(st)) mat = 'plastic';
      document.getElementById('oMatBox').hidden = !C.polyOk(st);
      if (C.polyOk(st)) chips(document.getElementById('oMat'), [{ v: 'plastic', t: 'Пластик' }, { v: 'poly', t: 'Фотополімер (краща якість)' }], mat, function (v) { mat = v; render(); });
      document.getElementById('oPeopleBox').hidden = st.people === 1;
      if (st.people > 1) chips(document.getElementById('oPeople'), [1, 2, 3, 4].slice(0, st.people).map(function (n) { return { v: n, t: String(n) }; }), ppl, function (v) { ppl = v; render(); });
      document.getElementById('oSizeBox').hidden = !!st.globe;
      if (!st.globe) chips(document.getElementById('oSize'), zs.map(function (z) { return { v: z, t: z + ' см' }; }), size, function (v) { size = v; render(); });
      document.getElementById('oExtraBox').hidden = !st.globe;
      if (st.globe) {
        var ex = document.getElementById('oExtra'); ex.innerHTML = '';
        [['Унікальна підставка +1\u00a0500', 'S'], ['Підсвітка +1\u00a0000', 'L']].forEach(function (x) {
          var on = x[1] === 'S' ? xS : xL, b = document.createElement('button'); b.type = 'button'; b.className = 'chipb' + (on ? ' on' : ''); b.textContent = x[0];
          b.setAttribute('role', 'checkbox'); b.setAttribute('aria-checked', on);
          b.onclick = function () { if (x[1] === 'S') xS = !xS; else xL = !xL; render(); }; ex.appendChild(b);
        });
      }
      var pb = document.getElementById('oPriceBox'); pb.hidden = !showPrice();
      document.getElementById('oPrice').innerHTML = priceTxt();
      document.getElementById('oNote').textContent = showPrice() ? (mat === 'poly' ? 'Фотополімер: вища деталізація. Точну вартість підтвердимо після перегляду фото.' : 'Точну вартість підтвердимо після перегляду фото.') : 'Вартість підтвердимо після перегляду фото.';
    }
    function go(n) {
      step = n; steps.forEach(function (el, i) { el.hidden = i !== n; }); pills.forEach(function (p, i) { p.classList.toggle('on', i === n); });
      back.hidden = n === 0; next.textContent = n === 2 ? 'Підтвердити замовлення' : 'Далі'; msg.textContent = ''; msg.className = 'msg';
      box.querySelector('.modal-box').scrollTop = 0;
      if (n === 2) summary();
    }
    function err(t) { msg.textContent = t; msg.className = 'msg err'; }
    function val() {
      var f = form;
      if (step === 0 && !photos.length) { err('Додайте хоча б одне фото, з якого зробимо фігурку.'); return false; }
      if (step === 1) {
        if (!f.name.value.trim()) { err('Вкажіть імʼя.'); return false; }
        if (f.phone.value.replace(/\D/g, '').length < 9) { err('Вкажіть номер телефону.'); return false; }
        if (!f.city.value.trim() || !f.branch.value.trim()) { err('Вкажіть місто та відділення Нової пошти.'); return false; }
      }
      if (step === 2 && !f.consent.checked) { err('Потрібна згода з умовами та політикою конфіденційності.'); return false; }
      return true;
    }
    function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function mess() { var f = form, m = f.messenger.value, n = f.nick.value.trim(); return m + (n ? ' ' + n : ''); }
    function summary() {
      var f = form, h = '<b>Фігурка:</b> ' + esc(what()) + '<br><b>Фото:</b> ' + photos.length + '<br>' +
        (showPrice() ? '<b>Орієнтовна вартість:</b> ' + priceTxt() + '<br>' : '') +
        '<b>Контакт:</b> ' + esc(f.name.value.trim()) + ', ' + esc(f.phone.value.trim()) + ' (' + esc(mess()) + ')<br>' +
        '<b>Доставка:</b> Нова пошта, ' + esc(f.city.value.trim()) + ', ' + esc(f.branch.value.trim());
      if (f.other.checked && f.receiver.value.trim()) h += '<br><b>Отримувач:</b> ' + esc(f.receiver.value.trim());
      document.getElementById('oSum').innerHTML = h;
    }
    // стиснення фото в браузері: до 1400 px, JPEG
    function compress(file) {
      return new Promise(function (res, rej) {
        var url = URL.createObjectURL(file), im = new Image();
        im.onload = function () {
          var k = Math.min(1, 1400 / Math.max(im.width, im.height)), c = document.createElement('canvas');
          c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
          var q = 0.82, d = c.toDataURL('image/jpeg', q);
          while (d.length > 1000000 && q > 0.4) { q -= 0.1; d = c.toDataURL('image/jpeg', q); }
          res(d);
        };
        im.onerror = function () { URL.revokeObjectURL(url); rej(); };
        im.src = url;
      });
    }
    function drawThumbs() {
      thumbs.innerHTML = '';
      photos.forEach(function (d, i) {
        var w = document.createElement('div'); w.className = 'th'; var im = document.createElement('img'); im.src = d; im.alt = 'Фото ' + (i + 1);
        var x = document.createElement('button'); x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'Прибрати фото');
        x.onclick = function () { photos.splice(i, 1); drawThumbs(); }; w.appendChild(im); w.appendChild(x); thumbs.appendChild(w);
      });
    }
    files.addEventListener('change', function () {
      var list = [].slice.call(files.files).slice(0, 5 - photos.length); files.value = '';
      if (!list.length) return;
      msg.textContent = 'Обробляємо фото…'; msg.className = 'msg';
      list.reduce(function (p, f) { return p.then(function () { return compress(f).then(function (d) { photos.push(d); }, function () {}); }); }, Promise.resolve())
        .then(function () { drawThumbs(); msg.textContent = ''; });
    });
    form.other.addEventListener('change', function () { document.getElementById('oRecvBox').hidden = !form.other.checked; });
    function open(fromCalc) {
      C = window.SiteCalc; if (!C) return;
      var s0 = C.state(); st = C.STYLES.filter(function (x) { return x.id === s0.id; })[0] || C.STYLES[0];
      if (fromCalc) { ppl = s0.ppl; size = s0.size; xS = s0.stand; xL = s0.light; mat = s0.mat; }
      render(); go(0); box.hidden = false; t0 = Date.now(); document.body.style.overflow = 'hidden'; track('order_open');
    }
    function close() { box.hidden = true; document.body.style.overflow = ''; }
    [].forEach.call(document.querySelectorAll('[data-order]'), function (b) { b.addEventListener('click', function (e) { e.preventDefault(); open(b.hasAttribute('data-from-calc')); }); });
    document.getElementById('orderX').addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) close(); });
    back.addEventListener('click', function () { go(step - 1); });
    next.addEventListener('click', function () {
      if (sending || !val()) return;
      if (step < 2) { track('order_step' + (step + 2)); go(step + 1); return; }
      sending = true; next.disabled = true; msg.textContent = 'Надсилаємо замовлення…'; msg.className = 'msg';
      var f = form;
      var body = JSON.stringify({
        action: 'site_order', key: FORM_KEY, consent: true, website: f.website.value,
        name: f.name.value.trim(), phone: f.phone.value.trim(), messenger: mess(), what: what(), sum: showPrice() ? (sum() || 0) : 0,
        city: f.city.value.trim(), branch: f.branch.value.trim(), receiver: f.other.checked ? f.receiver.value.trim() : '', comment: f.comment.value.trim(),
        photos: photos, utm_source: utm.utm_source, utm_campaign: utm.utm_campaign, utm_medium: utm.utm_medium, page: location.hostname + location.pathname, fill_ms: Date.now() - t0
      });
      fetch(FORM_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body, redirect: 'follow' })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!(j && j.ok)) throw new Error(j && j.error);
          track('order_submit');
          form.hidden = true; document.getElementById('oSteps').hidden = true; document.getElementById('oDone').hidden = false;
          document.getElementById('oNum').textContent = j.id || '';
          document.getElementById('oTg').href = 'https://t.me/order_gifts3d?text=' + encodeURIComponent('Вітаю! Моє замовлення з сайту № ' + (j.id || ''));
          form.reset(); photos = []; drawThumbs();
        })
        .catch(function () {
          err('Не вдалося надіслати замовлення. Спробуйте ще раз або напишіть нам: Telegram t.me/order_gifts3d чи Instagram 3d.gifts.prints.');
        })
        .then(function () { sending = false; next.disabled = false; });
    });
  })();

  // ---- Живий калькулятор (ціни з калькулятора власника, пластик) ----
  (function () {
    var T4 = { 10: [2000, 3000, 4500, 6000], 15: [2500, 4000, 6000, 8000], 20: [3500, 6000, 8000, 10000], 25: [4500, 7500, 10500, 14000] };
    var STYLES = [
      { id: 'real', name: 'Реалістична', prices: T4, sizes: [10, 15, 20, 25], people: 4, img: 'work-7.webp' },
      { id: 'cart', name: 'Мультяшна', prices: T4, sizes: [10, 15, 20, 25], people: 4, img: 'style-cartoon.webp' },
      { id: 'funko', name: 'Funko Pop', single: { 5: 1500, 10: 2000, 15: 2500, 20: 4000, 25: 6000 }, people: 1, img: 'style-funko.webp' },
      { id: 'pet', name: 'Улюбленець', prices: { 5: [1500, 2500, 3500, 4500], 10: [2000, 3000, 4500, 6000], 15: [2500, 5000, 7500, 10000], 20: [4000, 8000, 12000, 16000], 25: [6000, 12000, 18000, 24000] }, sizes: [5, 10, 15, 20, 25], people: 4, pets: true, img: 'style-animal.webp' },
      { id: 'car', name: 'Авто', single: { 10: 3000, 15: 4000, 20: 6000, 25: 9000 }, people: 1, img: 'style-car.webp' },
      { id: 'globe', name: 'Снігова куля', globe: true, people: 2, img: 'work-6.webp' }
    ];
    var xStand = false, xLight = false;
    var POLY = { 10: 2250, 15: 3000, 20: 4500, 25: 6000 }; // фотополімер, реалістична, 1 людина (Знания/Цены.md)
    function polyOk(S) { return S.id === 'real'; }
    function priceOf(S, n, z, xs, xl, mat) { if (mat === 'poly') return (polyOk(S) && n === 1) ? POLY[z] : null; return S.globe ? 4500 + (n - 1) * 1500 + (xs ? 1500 : 0) + (xl ? 1000 : 0) : S.single ? S.single[z] : S.prices[z][n - 1]; }
    window.SiteCalc = { STYLES: STYLES, priceOf: priceOf, polyOk: polyOk, regular: regular, promoLive: function () { return promoLive; }, state: function () { return { id: st.id, ppl: ppl, size: size, stand: xStand, light: xLight, mat: mat }; } };
    var st = STYLES[0], ppl = 1, size = 10, mat = 'plastic';
    var elS = document.getElementById('cStyle'), elP = document.getElementById('cPeople'), elZ = document.getElementById('cSize');
    function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); }
    function sizes() { return st.globe ? [0] : st.single ? Object.keys(st.single).map(Number) : st.sizes; }
    function chips(box, items, cur, onPick) {
      box.innerHTML = '';
      items.forEach(function (it) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'chipb' + (it.v === cur ? ' on' : ''); b.textContent = it.t;
        b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', it.v === cur ? 'true' : 'false');
        b.addEventListener('click', function () { onPick(it.v); }); box.appendChild(b);
      });
    }
    function render() {
      var zs = sizes(); if (zs.indexOf(size) < 0) size = zs[0];
      if (ppl > st.people) ppl = st.people;
      document.getElementById('cImg').src = 'img/' + st.img;
      document.getElementById('cSizeBox').hidden = !!st.globe;
      document.getElementById('cExtraBox').hidden = !st.globe;
      if (st.globe) chips(document.getElementById('cExtra'), [{ v: 'stand', t: 'Унікальна підставка +1\u00a0500' }, { v: 'light', t: 'Підсвітка +1\u00a0000' }], null, function () {}), [].forEach.call(document.querySelectorAll('#cExtra .chipb'), function (b, i) { var on = i ? xLight : xStand; b.classList.toggle('on', on); b.setAttribute('role', 'checkbox'); b.setAttribute('aria-checked', on); b.onclick = function () { if (i) xLight = !xLight; else xStand = !xStand; render(); }; });
      chips(elS, STYLES.map(function (s) { return { v: s.id, t: s.name }; }), st.id, function (v) { st = STYLES.filter(function (s) { return s.id === v; })[0]; render(); });
      document.getElementById('cPeopleBox').hidden = st.people === 1;
      if (st.people > 1) chips(elP, [1, 2, 3, 4].slice(0, st.people).map(function (n) { return { v: n, t: String(n) }; }), ppl, function (v) { ppl = v; render(); });
      chips(elZ, zs.map(function (z) { return { v: z, t: z + ' см' }; }), size, function (v) { size = v; render(); });
      if (!polyOk(st)) mat = 'plastic';
      document.getElementById('cMatBox').hidden = !polyOk(st);
      if (polyOk(st)) chips(document.getElementById('cMat'), [{ v: 'plastic', t: 'Пластик' }, { v: 'poly', t: 'Фотополімер (краща якість)' }], mat, function (v) { mat = v; render(); });
      var p = priceOf(st, ppl, size, xStand, xLight, mat);
      if (p == null) { document.getElementById('cPrice').textContent = 'Ціну підтвердимо після фото'; document.getElementById('cNote').textContent = 'Фотополімер: ціна для кількох людей залежить від фото, назвемо її після перегляду.'; return; }
      document.getElementById('cPrice').innerHTML = promoLive ? '<s>' + fmt(regular(p)) + '</s> ' + fmt(p) + ' грн' : fmt(regular(p)) + ' грн';
      document.getElementById('cNote').textContent = st.globe ? 'Снігова куля: до 2 людей у кулі. Фігурки пластикові.' : (st.pets && ppl > 1 ? 'Для кількох улюбленців вказано ціну за кількість фігурок.' : '');
    }
    render();
    var nav = document.getElementById('navReviews');
    if (!document.getElementById('reviews') && nav) nav.remove();
    // показувати пункт меню «Вартість» лише коли блок цін видимий
    var calc = document.getElementById('calc'), navCalc = document.getElementById('navCalc');
    new MutationObserver(function () { navCalc.hidden = calc.hidden; }).observe(calc, { attributes: true, attributeFilter: ['hidden'] });
    navCalc.hidden = calc.hidden;
  })();

  // ---- Відео: вантажимо й граємо лише коли потрапили в екран; зупиняємо поза екраном ----
  (function () {
    var vs = [].slice.call(document.querySelectorAll('.vgrid video'));
    if (!vs.length) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return; // залишається постер
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) {
          if (!v.src && v.dataset.src) v.src = v.dataset.src;
          var p = v.play(); if (p && p.catch) p.catch(function () {});
        } else v.pause();
      });
    }, { threshold: 0.35 });
    vs.forEach(function (v) { io.observe(v); });
  })();

})();
