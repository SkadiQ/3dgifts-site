(function () {
  'use strict';
  // ---- Налаштування ----
  var GA_ID = 'G-XXXXXXXXXX'; // TODO власник: вставити ID Google Analytics 4 (поки заглушка, GA не вантажиться)
  var FORM_URL = 'https://script.google.com/macros/s/AKfycbztxlCZhoRxZN408sS3SX6DHCFq-3n9JrgBa1M7x_sb9AqTzTX0PVbanK-LS7JY7Hyx/exec';
  // Реквізити для оплати на сайті (надала власниця 18.12.2026, дозволила показувати).
  // TODO: рахунки в USD/EUR власниця надасть пізніше (18.12.2026): додати PAY_FX = { USD: {...}, EUR: {...} } і показувати за мовою сайту.
  var PAY = { name: 'ФОП Франко Олена Сергіївна', code: '3606506545', iban: 'UA223052990000026005030148402', bank: 'АТ КБ «ПРИВАТБАНК»', purpose: 'оплата за виріб з пластмас', card: '' };
  var FORM_KEY = 'sf_aa4045df531c7e7d27e92595'; // публічний ключ форми (не секрет)
  var PAIRS = 8, REVIEWS = 6;

  // ---- Валюти: гривня, євро, долар. Ціни в боті й у замовленні ЗАВЖДИ в гривнях; євро/долар лише показ «орієнтовно». ----
  // Курс береться з відкритого API НБУ при відкритті сторінки (кеш на добу); запасний курс нижче на випадок, якщо НБУ не відповість.
  var RATES = { EUR: 48.43, USD: 45.25 }; // запасний курс (НБУ, 18.12.2026): скільки гривень за 1 одиницю
  // Захист від падіння ціни у валюті: якщо гривня слабшає (курс НБУ вище за межу), ціна в €/$ НЕ падає нижче рівня на момент межі.
  // Ефективний курс = мінімум(курс НБУ, межа). Межі — курс на 18.12.2026; власник може змінити тут.
  var RATE_CAP = { EUR: 48.43, USD: 45.25 };
  function eff(c) { return Math.min(RATES[c], RATE_CAP[c]); }
  var CUR = window.langCurrency ? window.langCurrency() : 'UAH'; // валюта залежить від мови: uk = грн, en = $, es/de/fr/pt = €
  var LIVE_RATES = false; // false = курс ЗАФІКСОВАНО (RATES вище), НБУ не опитуємо. true = брати свіжий курс НБУ (з межею RATE_CAP)
  if (LIVE_RATES) try { var rc = JSON.parse(localStorage.getItem('rates') || 'null'); if (rc && rc.day === new Date().toISOString().slice(0, 10) && rc.EUR > 0 && rc.USD > 0) { RATES.EUR = rc.EUR; RATES.USD = rc.USD; } else if (CUR !== 'UAH' || true) {
    Promise.all(['EUR', 'USD'].map(function (c) { return fetch('https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?valcode=' + c + '&json').then(function (r) { return r.json(); }).then(function (j) { return j[0].rate; }); }))
      .then(function (r) {
        if (!(r[0] > 0 && r[1] > 0)) return;
        localStorage.setItem('rates', JSON.stringify({ day: new Date().toISOString().slice(0, 10), EUR: r[0], USD: r[1] }));
        if (CUR !== 'UAH' && !sessionStorage.getItem('rr')) { sessionStorage.setItem('rr', '1'); location.reload(); } // перемалювати ціни за свіжим курсом (один раз)
      }).catch(function () {});
  } } catch (eR) {}
  function curNote() { if (CUR === 'UAH') return ''; var sy = CUR === 'EUR' ? '€' : '$'; return ' Ціни в ' + sy + ' орієнтовні, за розрахунковим курсом (1 ' + sy + ' = ' + eff(CUR).toFixed(2).replace('.', ',') + ' грн). Рахунок виставляємо в гривнях.'; }
  function setNote(el, a, b) { el.textContent = ''; el.appendChild(document.createTextNode(a || '')); if (b) el.appendChild(document.createTextNode(b)); } // два текстові вузли: кожен перекладається окремо
  function grp(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); }
  function conv(n) { return CUR === 'UAH' ? n : Math.round(n / eff(CUR)); }
  function money(n) { return CUR === 'UAH' ? grp(n) + ' грн' : '≈\u00a0' + (CUR === 'EUR' ? '€' : '$') + grp(conv(n)); }
  function moneyNum(n) { return CUR === 'UAH' ? grp(n) : money(n); }
  window.Money = { set: setNote, note: curNote, cur: function () { return CUR; }, money: money, num: moneyNum, rate: function () { return { EUR: eff('EUR'), USD: eff('USD') }; } };
  var PLASTIC_MIN = 20;     // пластик лише від цього розміру (см); менші розміри (5, 10, 15) тільки фотополімер
  var POPULAR_SIZE = 15;    // за таблицею замовлень (18.12.2026): 15 см = ~69% виконаних замовлень (342 з 496), далі 20 см ~14%, 10 см ~9%, 25 см ~5%
  var STD_DAYS = 21;        // стандартний термін виготовлення: 2–3 тижні; на дату раніше за це = термінове
  var URGENT_PER_DAY = 3;   // ЗАТВЕРДЖЕНО власником 18.12.2026: +3% до ціни за кожен день, на який термін коротший за STD_DAYS
  var URGENT_CAP = 50;      // максимум доплати, %
  var URGENT_PCT = null;    // TODO власник: доплата за терміновість у %, напр. 20. Поки null: на термінову дату сайт пише «доплату назвемо після фото»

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
  function priceHtml(p) { return promoLive ? '<s>' + moneyNum(regular(p)) + '</s><span class="cur">' + money(p) + '</span>' : '<span class="cur">' + money(regular(p)) + '</span>'; }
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
    // блок «Вартість» (набори й ціни за стилями) прибрано за рішенням власника 18.12.2026; ціни лише в калькуляторі
    document.getElementById('calc').hidden = false;
    var end = new Date(UNTIL).getTime(), live = Date.now() < end;
    function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); }
    var list = document.getElementById('plist'), sets = document.getElementById('sets'), bar = document.getElementById('topbar');
    PRICES.forEach(function (p) {
      var li = document.createElement('li');
      li.innerHTML = '<span class="nm">' + p.name + '</span><span class="pr">' + (promoLive ? '<s>' + moneyNum(regular(p.from)) + '</s>' : '') + '<span class="cur">від ' + money(promoLive ? p.from : regular(p.from)) + '</span></span>';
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
    var C, st, ppl = 1, size = POPULAR_SIZE, mat = 'plastic', term = 'std', date = '', indiv = false, ix = {}, xS = false, xL = false, step = 0, photos = [], t0 = 0, sending = false;
    var LS = 'order_draft_v1';
    function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); }
    function showPrice() { return !document.getElementById('calc').hidden; }
    function sizes() { return st.globe ? [0] : (st.single ? Object.keys(st.single).map(Number) : st.sizes).concat([99]); }
    function quote() { return C.quote(st, ppl, size, xS, xL, mat, term, date, indiv); }
    function sum() { return quote().p; }
    function what() {
      var t = st.name + (st.people > 1 ? ', ' + (ppl === 5 ? '5 і більше' : ppl) + ' ' + (ppl === 1 ? 'людина' : ppl < 5 ? 'людини' : 'людей') : '') + (st.globe ? '' : ', ' + (size === 99 ? 'понад 25 см' : size + ' см')) + (st.globe ? ' (пластик)' : (mat === 'poly' ? ', фотополімер' : ', пластик'));
      if (st.globe) t += (xS ? ', унікальна підставка' : '') + (xL ? ', підсвітка' : '');
      t += term === 'date' && date ? '; на дату ' + date.split('-').reverse().join('.') : '; стандартний термін';
      if (indiv) t += '; ІНДИВІДУАЛЬНО (' + C.ixLabels(ix, st.id).join(', ') + '): ' + ((document.getElementById('oIndivText').value || '').replace(/\s+/g, ' ').trim() || 'без опису, дивіться фото') + ' (індивідуальний прорахунок)';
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
    function priceTxt() { return C.qHtml(quote()); }
    function render() {
      var zs = sizes(); if (zs.indexOf(size) < 0) size = zs[0];
      if (ppl > st.people + (st.id === 'real' || st.id === 'cart' ? 1 : 0)) ppl = st.people;
      chips(document.getElementById('oStyle'), C.STYLES.map(function (x) { return { v: x.id, t: x.name }; }), st.id, function (v) { st = C.STYLES.filter(function (x) { return x.id === v; })[0]; render(); });
      document.getElementById('oMatBox').hidden = !!st.globe;
      var onlyPoly = !st.globe && size < PLASTIC_MIN; if (onlyPoly) mat = 'poly';
      document.getElementById('oMatHint').hidden = !onlyPoly;
      if (!st.globe) chips(document.getElementById('oMat'), (onlyPoly ? [] : [{ v: 'plastic', t: 'Пластик' }]).concat([{ v: 'poly', t: 'Фотополімер (краща якість)' }]), mat, function (v) { mat = v; render(); });
      document.getElementById('oPeopleBox').hidden = st.people === 1;
      if (st.people > 1) chips(document.getElementById('oPeople'), (st.people === 4 && (st.id === 'real' || st.id === 'cart') ? [1, 2, 3, 4, 5] : [1, 2, 3, 4]).slice(0, st.people + (st.id === 'real' || st.id === 'cart' ? 1 : 0)).map(function (n) { return { v: n, t: n === 5 ? '5 і більше' : String(n) }; }), ppl, function (v) { ppl = v; render(); });
      document.getElementById('oSizeBox').hidden = !!st.globe;
      if (!st.globe) chips(document.getElementById('oSize'), zs.map(function (z) { return { v: z, t: z === 99 ? 'Більше 25 см' : z + ' см' }; }), size, function (v) { size = v; render(); });
      document.getElementById('oExtraBox').hidden = !st.globe;
      if (st.globe) {
        var ex = document.getElementById('oExtra'); ex.innerHTML = '';
        [['Унікальна підставка +1\u00a0500', 'S'], ['Підсвітка +1\u00a0000', 'L']].forEach(function (x) {
          var on = x[1] === 'S' ? xS : xL, b = document.createElement('button'); b.type = 'button'; b.className = 'chipb' + (on ? ' on' : ''); b.textContent = x[0];
          b.setAttribute('role', 'checkbox'); b.setAttribute('aria-checked', on);
          b.onclick = function () { if (x[1] === 'S') xS = !xS; else xL = !xL; render(); }; ex.appendChild(b);
        });
      }
      chips(document.getElementById('oTerm'), [{ v: 'std', t: 'Стандартний термін (до 3 тижнів)' }, { v: 'date', t: 'Швидше: на конкретну дату' }], term, function (v) { term = v; render(); });
      var dEl = document.getElementById('oDate'); dEl.hidden = term !== 'date';
      var mn = new Date(); mn.setDate(mn.getDate() + 3); dEl.min = mn.toISOString().slice(0, 10); if (dEl.value !== date) dEl.value = date;
      C.ixChips(document.getElementById('oIndiv'), ix, st.id, function () { render(); }); indiv = C.ixAny(ix, st.id); document.getElementById('oIndivBox').hidden = !indiv;
      document.getElementById('oViz').innerHTML = C.viz(st, ppl, ix, xS, xL, size);
      var pb = document.getElementById('oPriceBox'); pb.hidden = !showPrice();
      document.getElementById('oPrice').innerHTML = priceTxt();
      Money.set(document.getElementById('oNote'), (showPrice() ? C.qNote(quote()) : '') || 'Точну вартість підтвердимо після перегляду фото.', showPrice() ? Money.note() : '');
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
      if (step === 0 && term === 'date' && !date) { err('Оберіть дату, до якої потрібна фігурка.'); return false; }
      if (step === 0 && !photos.length) { err('Додайте хоча б одне фото, з якого зробимо фігурку.'); return false; }
      if (step === 1) {
        if (!f.name.value.trim()) { err('Вкажіть імʼя.'); return false; }
        if (f.phone.value.replace(/\D/g, '').length < 9) { err('Вкажіть номер телефону.'); return false; }
        if (isIntl()) { if (!f.icountry.value.trim() || !f.icity.value.trim() || !f.iaddr.value.trim() || !f.izip.value.trim()) { err('Вкажіть країну, місто, адресу та поштовий індекс.'); return false; } }
        else if (!f.city.value.trim() || !f.branch.value.trim()) { err('Вкажіть місто та відділення Нової пошти.'); return false; }
      }
      if (step === 2 && !f.consent.checked) { err('Потрібна згода з умовами та політикою конфіденційності.'); return false; }
      return true;
    }
    function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function isIntl() { return form.dest.value === 'intl'; }
    form.dest.addEventListener('change', function () { document.getElementById('oNp').hidden = isIntl(); document.getElementById('oIntl').hidden = !isIntl(); });
    function mess() { var f = form, m = f.messenger.value, n = f.nick.value.trim(); return m + (n ? ' ' + n : ''); }
    function summary() {
      var f = form, h = '<b>Фігурка:</b> ' + esc(what()) + '<br><b>Фото:</b> ' + photos.length + '<br>' +
        (showPrice() ? '<b>Орієнтовна вартість:</b> ' + priceTxt() + '<br>' : '') +
        '<b>Контакт:</b> ' + esc(f.name.value.trim()) + ', ' + esc(f.phone.value.trim()) + ' (' + esc(mess()) + ')<br>' +
        '<b>Доставка:</b> ' + (isIntl() ? esc(f.icountry.value.trim()) + ', ' + esc(f.icity.value.trim()) + ', ' + esc(f.iaddr.value.trim()) + ', ' + esc(f.izip.value.trim()) : 'Нова пошта, ' + esc(f.city.value.trim()) + ', ' + esc(f.branch.value.trim()));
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
    document.getElementById('oDate').addEventListener('change', function () { date = this.value; render(); });
    form.other.addEventListener('change', function () { document.getElementById('oRecvBox').hidden = !form.other.checked; });
    function open(fromCalc) {
      C = window.SiteCalc; if (!C) return;
      var s0 = C.state(); st = C.STYLES.filter(function (x) { return x.id === s0.id; })[0] || C.STYLES[0];
      if (fromCalc) { ppl = s0.ppl; size = s0.size; xS = s0.stand; xL = s0.light; mat = s0.mat; term = s0.term; date = s0.date; ix = JSON.parse(JSON.stringify(s0.ix || {})); }
      render(); go(0); box.hidden = false; t0 = Date.now(); document.body.style.overflow = 'hidden'; track('order_open');
    }
    // ---- Нова пошта: підказки міст і відділень через відкритий API ----
    var NP = 'https://api.novaposhta.ua/v2.0/json/', npRef = '', npT1, npT2;
    function np(model, method, props) {
      return fetch(NP, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ apiKey: '', modelName: model, calledMethod: method, methodProperties: props }) })
        .then(function (r) { return r.json(); }).then(function (j) { return (j && j.success) ? j.data : []; });
    }
    function fillList(id, arr) { document.getElementById(id).innerHTML = arr.map(function (t) { return '<option value="' + esc(t) + '"></option>'; }).join(''); }
    var cities = {};
    form.city.addEventListener('input', function () {
      var q = form.city.value.trim(); npRef = cities[q] || ''; if (!npRef) form.branch.value = '';
      clearTimeout(npT1); if (q.length < 2 || cities[q]) return;
      npT1 = setTimeout(function () {
        np('Address', 'searchSettlements', { CityName: q, Limit: '8' }).then(function (d) {
          var a = (d[0] && d[0].Addresses) || []; cities = {};
          a.forEach(function (x) { if (x.DeliveryCity) cities[x.Present] = x.DeliveryCity; });
          fillList('npCities', a.map(function (x) { return x.Present; }));
        }).catch(function () {});
      }, 300);
    });
    form.branch.addEventListener('input', function () {
      if (!npRef) return; var q = form.branch.value.trim(); clearTimeout(npT2);
      npT2 = setTimeout(function () {
        np('Address', 'getWarehouses', { CityRef: npRef, FindByString: q, Limit: '30', Language: 'UA' }).then(function (d) {
          fillList('npBranches', d.map(function (w) { return w.Description; }));
        }).catch(function () {});
      }, 250);
    });
    form.branch.addEventListener('focus', function () { if (npRef && !form.branch.value) form.branch.dispatchEvent(new Event('input')); });
    // ---- Оплата одразу після замовлення (лише для готової ціни без індивідуальних доплат) ----
    var lastOrderId = '', payNotified = false, payTotal = 0, payHalf = false;
    function showPayAmt(half) {
      payHalf = half; var h = Math.ceil(payTotal / 2), a = half ? h : payTotal;
      document.getElementById('payAmt').textContent = a.toLocaleString('uk-UA') + ' грн';
      document.getElementById('payRest').hidden = !half; document.getElementById('payRestAmt').textContent = (payTotal - h).toLocaleString('uk-UA') + ' грн';
      document.getElementById('payFull').classList.toggle('on', !half); document.getElementById('payHalf').classList.toggle('on', half);
    }
    function setupPay(amount, id) {
      lastOrderId = id; payNotified = false;
      var box2 = document.getElementById('payBox'), ok = amount > 0 && PAY.name && (PAY.card || PAY.iban);
      box2.hidden = !ok; document.getElementById('payCard').hidden = true; document.getElementById('payLaterTxt').hidden = !!ok; document.getElementById('payNow').classList.remove('sel'); document.getElementById('payLater').classList.remove('sel'); document.getElementById('doneCta').classList.remove('pulse');
      if (!ok) return;
      payTotal = amount; showPayAmt(false);
      document.getElementById('payName').textContent = PAY.name;
      document.getElementById('payCardNum').textContent = PAY.card; document.getElementById('payCardRow').hidden = !PAY.card;
      document.getElementById('payIban').textContent = PAY.iban; document.getElementById('payIbanRow').hidden = !PAY.iban;
      document.getElementById('payRef').textContent = id;
      document.getElementById('payCode').textContent = PAY.code; document.getElementById('payBank').textContent = PAY.bank; document.getElementById('payPurpose').textContent = PAY.purpose;
    }
    document.getElementById('payFull').addEventListener('click', function () { showPayAmt(false); track('pay_full'); });
    document.getElementById('payHalf').addEventListener('click', function () { showPayAmt(true); track('pay_half'); });
    document.getElementById('payNow').addEventListener('click', function () {
      document.getElementById('payCard').hidden = false; document.getElementById('payLaterTxt').hidden = true; track('click_pay_now'); document.getElementById('payNow').classList.add('sel'); document.getElementById('payLater').classList.remove('sel');
      if (lastOrderId && !payNotified) { payNotified = true; // повідомляємо бота: адмін побачить 💳 і чекатиме скрін оплати
        fetch(FORM_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'site_order_pay', key: FORM_KEY, id: lastOrderId, half: payHalf }), redirect: 'follow' }).catch(function () {}); }
    });
    document.getElementById('payLater').addEventListener('click', function () {
      document.getElementById('payCard').hidden = true; document.getElementById('payLaterTxt').hidden = false; track('click_pay_later');
      document.getElementById('payLater').classList.add('sel'); document.getElementById('payNow').classList.remove('sel');
      var c = document.getElementById('doneCta'); c.classList.remove('pulse'); void c.offsetWidth; c.classList.add('pulse');
      c.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    [].forEach.call(document.querySelectorAll('.btn-copy'), function (b) { b.addEventListener('click', function () {
      var t = document.getElementById(b.getAttribute('data-copy')).textContent; if (navigator.clipboard) navigator.clipboard.writeText(t.replace(/\s/g, ''));
      b.textContent = 'Скопійовано'; setTimeout(function () { b.textContent = 'Копіювати'; }, 1500); }); });
    function close() { box.hidden = true; document.body.style.overflow = ''; }
    [].forEach.call(document.querySelectorAll('[data-order]'), function (b) { b.addEventListener('click', function (e) { e.preventDefault(); open(b.hasAttribute('data-from-calc')); }); });
    document.getElementById('orderX').addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) close(); });
    back.addEventListener('click', function () { go(step - 1); });
    next.addEventListener('click', function () {
      if (sending || !val()) return;
      if (step < 2) { track('order_step' + (step + 2)); go(step + 1); return; }
      sending = true; next.disabled = true; next.textContent = 'Надсилаємо…'; msg.textContent = 'Секунду, оформлюємо замовлення…'; msg.className = 'msg';
      var f = form, mine = photos.slice(), intlSent = isIntl();
      var base = { key: FORM_KEY, consent: true, website: f.website.value };
      var body = JSON.stringify(Object.assign({ action: 'site_order' }, base, {
        name: f.name.value.trim(), phone: f.phone.value.trim(), messenger: mess(), what: what(), sum: showPrice() ? (sum() || 0) : 0,
        intl: isIntl(), city: isIntl() ? (f.icountry.value.trim() + ', ' + f.icity.value.trim()) : f.city.value.trim(), branch: isIntl() ? (f.iaddr.value.trim() + ', індекс ' + f.izip.value.trim()) : f.branch.value.trim(), receiver: f.other.checked ? f.receiver.value.trim() : '', comment: f.comment.value.trim(),
        photos_count: mine.length, utm_source: utm.utm_source, utm_campaign: utm.utm_campaign, utm_medium: utm.utm_medium, page: location.hostname + location.pathname, fill_ms: Date.now() - t0
      }));
      function post(b) { return fetch(FORM_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: b, redirect: 'follow' }).then(function (r) { return r.json(); }); }
      post(body)
        .then(function (j) {
          if (!(j && j.ok)) throw new Error(j && j.error);
          track('order_submit');
          var paySum = (showPrice() && !intlSent) ? (sum() || 0) : 0;
          form.hidden = true; document.getElementById('oSteps').hidden = true; document.getElementById('oDone').hidden = false;
          document.getElementById('oNum').textContent = j.id || '';
          setupPay(paySum, j.id || '');
          document.getElementById('oTg').href = 'https://t.me/order_gifts3d?text=' + encodeURIComponent('Вітаю! Моє замовлення з сайту № ' + (j.id || ''));
          form.reset(); photos = []; drawThumbs(); document.getElementById('oNp').hidden = false; document.getElementById('oIntl').hidden = true;
          // фото вантажимо у фоні, щоб клієнт не чекав: по одному запиту на фото, паралельно
          var st2 = document.getElementById('oPhotoState'), done = 0, fail = 0;
          if (!mine.length || j.duplicate) { st2.hidden = true; return; }
          st2.hidden = false; st2.textContent = 'Завантажуємо фото: 0 з ' + mine.length + '. Не закривайте сторінку.';
          function upd() { st2.textContent = (done + fail < mine.length) ? 'Завантажуємо фото: ' + done + ' з ' + mine.length + '. Не закривайте сторінку.' : (fail ? 'Не всі фото завантажились (' + done + ' з ' + mine.length + '). Надішліть решту у чаті, вказавши номер замовлення.' : '✅ Усі фото завантажено.'); }
          mine.forEach(function (p, i) {
            post(JSON.stringify(Object.assign({ action: 'site_order_photo' }, base, { id: j.id, idx: i + 1, total: mine.length, photo: p })))
              .then(function (r) { if (r && r.ok) done++; else fail++; }, function () { fail++; }).then(upd);
          });
        })
        .catch(function () {
          err('Не вдалося надіслати замовлення. Спробуйте ще раз або напишіть нам: Telegram t.me/order_gifts3d чи Instagram 3d.gifts.prints.');
          next.textContent = 'Підтвердити замовлення';
        })
        .then(function () { sending = false; next.disabled = false; if (!form.hidden) next.textContent = 'Підтвердити замовлення'; });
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
      { id: 'globe', name: 'Снігова куля', globe: true, people: 3, img: 'work-6.webp' }
    ];
    var xStand = false, xLight = false;
    var POLY = { 10: 2250, 15: 3000, 20: 4500, 25: 6000 }; // фотополімер, реалістична, 1 людина (Знания/Цены.md)
    // Надбавка за фотополімер з калькулятора власника (Знания/Калькулятор-цен.md), формулу підтвердив власник 18.12.2026: полімер = пластик + start + step×(людей−1), step = start/2
    var P_START = { 10: 250, 15: 500, 20: 750, 25: 1000 }, P_PET = { 5: 400, 10: 500, 15: 700, 20: 1000, 25: 1500 }, P_FUNKO = { 5: 250, 10: 250, 15: 500, 20: 750, 25: 1000 }, P_CAR = { 10: 500, 15: 700, 20: 1000, 25: 1500 };
    function polyOk(S) { return !S.globe; }
    function polyPrice(S, n, z) {
      var b = S.single ? S.single[z] : S.prices[z] && S.prices[z][n - 1]; if (b == null) return null;
      if (S.id === 'real' && n === 1 && POLY[z]) return POLY[z];
      var add;
      if (S.id === 'funko') add = P_FUNKO[z] * n; else if (S.id === 'car') add = P_CAR[z];
      else { var st = (S.id === 'pet' ? P_PET : P_START)[z]; if (st == null) return null; add = st + st / 2 * (n - 1); }
      return add == null ? null : b + add;
    }
    function priceOf(S, n, z, xs, xl, mat) { if (mat === 'poly') return polyPrice(S, n, z); return S.globe ? 4500 + (n - 1) * 1500 + (xs ? 1500 : 0) + (xl ? 1000 : 0) : S.single ? S.single[z] : S.prices[z][n - 1]; }
    function dayDiff(date) { var t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((new Date(date + 'T00:00:00') - t) / 864e5); }
    function quote(S, n, z, xs, xl, mat, term, date, indiv) {
      if (indiv) return { p: null, kind: 'indiv' };
      if (z === 99 || n > 4) return { p: null, kind: 'big' };
      var p = priceOf(S, n, z, xs, xl, S.globe ? 'plastic' : mat); if (p == null) return { p: null, kind: 'confirm' };
      if (term === 'date') {
        if (!date) return { p: p, kind: 'needdate' };
        if (dayDiff(date) < STD_DAYS) { var pc = Math.min(URGENT_CAP, (STD_DAYS - dayDiff(date)) * URGENT_PER_DAY); return { p: Math.round(p * (1 + pc / 100) / 50) * 50, kind: 'urgent', pct: pc }; }
      }
      return { p: p, kind: 'ok' };
    }
    function qHtml(q) {
      var f = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); };
      if (q.kind === 'indiv' || q.kind === 'big') return 'Індивідуальний прорахунок';
      if (q.kind === 'confirm') return 'Ціну підтвердимо після фото';
      var h = (promoLive ? '<s>' + moneyNum(regular(q.p)) + '</s> ' : '') + money(q.p);
      return q.kind === 'urgent_tbd' ? 'від ' + h : h;
    }
    function qNote(q) {
      if (q.kind === 'indiv') return 'Нестандартну позу, декор, унікальну підставку й улюбленців рахуємо окремо: напишемо вартість після перегляду фото.';
      if (q.kind === 'big') return 'Розмір понад 25 см або 5 і більше людей: вартість рахуємо індивідуально після перегляду фото.';
      if (q.kind === 'confirm') return 'Для цього варіанта ціну назвемо після перегляду фото.';
      if (q.kind === 'needdate') return 'Оберіть дату. Якщо раніше ніж за 3 тижні, діє доплата за терміновість: чим менше часу, тим більша.';
      if (q.kind === 'urgent_tbd') return 'Це ціна за стандартний термін. На обрану дату виготовлення термінове: доплату назвемо після перегляду фото.';
      if (q.kind === 'urgent') return 'У ціну включено орієнтовну доплату за терміновість: +' + q.pct + '% (' + URGENT_PER_DAY + '% за кожен день, що коротший за 3 тижні). Остаточну суму підтвердимо після перегляду фото.';
      return '';
    }
    var IXL = { pose: 'Нестандартна поза', stand: 'Унікальна підставка', items: 'Додаткові предмети на фігурці', pet: 'Домашній улюбленець', decor: 'Декор', car: 'Авто разом із людиною' };
    function ixLabel(k, sid) { return k === 'car' && sid === 'car' ? 'Додати людину до авто' : IXL[k]; }
    function ixKeys(sid) { return Object.keys(IXL).filter(function (k) { return !(sid === 'globe' && (k === 'stand' || k === 'car')) && !(sid === 'car' && k === 'pose'); }); }
    function ixAny(ix, sid) { return ixKeys(sid).some(function (k) { return ix[k]; }); }
    function ixLabels(ix, sid) { return ixKeys(sid).filter(function (k) { return ix[k]; }).map(function (k) { return ixLabel(k, sid); }); }
    function ixChips(box, ix, sid, cb) {
      box.innerHTML = '';
      ixKeys(sid).forEach(function (k) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'chipb' + (ix[k] ? ' on' : ''); b.textContent = ixLabel(k, sid);
        b.setAttribute('role', 'checkbox'); b.setAttribute('aria-checked', ix[k] ? 'true' : 'false');
        b.addEventListener('click', function () { ix[k] = !ix[k]; cb(); }); box.appendChild(b);
      });
    }
    function viz(S, n, ix, stand, light, size) {
      var on = function (k) { return ixKeys(S.id).indexOf(k) >= 0 && ix[k]; };
      return window.SiteViz ? window.SiteViz({ style: S.id, n: n, size: size, opts: { pose: on('pose'), stand: on('stand') || (S.globe && stand), light: S.globe && light, items: on('items'), pet: on('pet'), decor: on('decor'), car: on('car') } }) : '';
    }
    window.SiteCalc = { ixLabels: ixLabels, ixChips: ixChips, ixAny: ixAny, viz: viz, STYLES: STYLES, priceOf: priceOf, quote: quote, qHtml: qHtml, qNote: qNote, stdDays: STD_DAYS, polyOk: polyOk, regular: regular, promoLive: function () { return promoLive; }, state: function () { return { id: st.id, ppl: ppl, size: size, stand: xStand, light: xLight, mat: mat, term: term, date: date, indiv: indiv, ix: ix }; } };
    var st = STYLES[0], ppl = 1, size = POPULAR_SIZE, mat = 'plastic', term = 'std', date = '', indiv = false, ix = {};
    var elS = document.getElementById('cStyle'), elP = document.getElementById('cPeople'), elZ = document.getElementById('cSize');
    function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); }
    function sizes() { return st.globe ? [0] : (st.single ? Object.keys(st.single).map(Number) : st.sizes).concat([99]); }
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
      if (ppl > st.people + (st.id === 'real' || st.id === 'cart' ? 1 : 0)) ppl = st.people;
      document.getElementById('cImg').src = 'img/' + st.img;
      document.getElementById('cSizeBox').hidden = !!st.globe;
      document.getElementById('cExtraBox').hidden = !st.globe;
      if (st.globe) chips(document.getElementById('cExtra'), [{ v: 'stand', t: 'Унікальна підставка +1\u00a0500' }, { v: 'light', t: 'Підсвітка +1\u00a0000' }], null, function () {}), [].forEach.call(document.querySelectorAll('#cExtra .chipb'), function (b, i) { var on = i ? xLight : xStand; b.classList.toggle('on', on); b.setAttribute('role', 'checkbox'); b.setAttribute('aria-checked', on); b.onclick = function () { if (i) xLight = !xLight; else xStand = !xStand; render(); }; });
      chips(elS, STYLES.map(function (s) { return { v: s.id, t: s.name }; }), st.id, function (v) { st = STYLES.filter(function (s) { return s.id === v; })[0]; render(); });
      document.getElementById('cPeopleBox').hidden = st.people === 1;
      if (st.people > 1) chips(elP, (st.people === 4 && (st.id === 'real' || st.id === 'cart') ? [1, 2, 3, 4, 5] : [1, 2, 3, 4]).slice(0, st.people + (st.id === 'real' || st.id === 'cart' ? 1 : 0)).map(function (n) { return { v: n, t: n === 5 ? '5 і більше' : String(n) }; }), ppl, function (v) { ppl = v; render(); });
      chips(elZ, zs.map(function (z) { return { v: z, t: z === 99 ? 'Більше 25 см' : z + ' см' }; }), size, function (v) { size = v; render(); });
      document.getElementById('cMatBox').hidden = !!st.globe;
      var onlyPoly = !st.globe && size < PLASTIC_MIN; if (onlyPoly) mat = 'poly';
      document.getElementById('cMatHint').hidden = !onlyPoly;
      if (!st.globe) chips(document.getElementById('cMat'), (onlyPoly ? [] : [{ v: 'plastic', t: 'Пластик' }]).concat([{ v: 'poly', t: 'Фотополімер (краща якість)' }]), mat, function (v) { mat = v; render(); });
      chips(document.getElementById('cTerm'), [{ v: 'std', t: 'Стандартний термін (до 3 тижнів)' }, { v: 'date', t: 'Швидше: на конкретну дату' }], term, function (v) { term = v; render(); });
      var dEl = document.getElementById('cDate'); dEl.hidden = term !== 'date';
      var mn = new Date(); mn.setDate(mn.getDate() + 3); dEl.min = mn.toISOString().slice(0, 10); if (dEl.value !== date) dEl.value = date;
      ixChips(document.getElementById('cIndiv'), ix, st.id, render); indiv = ixAny(ix, st.id);
      document.getElementById('cViz').innerHTML = viz(st, ppl, ix, xStand, xLight, size);
      var q = quote(st, ppl, size, xStand, xLight, mat, term, date, indiv);
      document.getElementById('cPrice').innerHTML = qHtml(q);
      document.getElementById('pbPrice').innerHTML = qHtml(q);
      var nt = qNote(q) || (st.globe ? 'Снігова куля: до 3 людей у кулі, +1\u00a0500 грн за кожну наступну людину. Фігурки пластикові.' : (st.pets && ppl > 1 ? 'Для кількох улюбленців вказано ціну за кількість фігурок.' : ''));
      Money.set(document.getElementById('cNote'), nt, Money.note());
    }
    document.getElementById('cDate').addEventListener('change', function () { date = this.value; render(); });
    render();
    // Закріплена знизу панель ціни: зʼявляється, коли клієнт почав перемикати вибір і калькулятор у полі зору
    (function () {
      var bar = document.getElementById('pbar'), calcEl = document.getElementById('calc'), touched = false, inView = false;
      function upd() { var on = touched && inView; bar.hidden = !on; document.body.classList.toggle('pbon', on); }
      calcEl.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.chipb, .dateinp')) { touched = true; upd(); } });
      calcEl.addEventListener('change', function () { touched = true; upd(); });
      if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { inView = en[0].isIntersecting; upd(); }, { threshold: 0.05 }).observe(calcEl);
      else { inView = true; upd(); }
    })();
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

// Мобільна/планшетна версія: схема вибору в модальному вікні стоїть зверху першої колонки (біля полів), на комп'ютері: у правій колонці
(function () {
  var mq = window.matchMedia('(max-width:899px)');
  function place() {
    var w = document.querySelector('.vizwrap'), cols = document.querySelectorAll('.ocols > .ocol');
    if (!w || cols.length < 2) return;
    if (mq.matches) cols[0].insertBefore(w, cols[0].firstChild); else cols[1].insertBefore(w, cols[1].firstChild);
  }
  if (mq.addEventListener) mq.addEventListener('change', place); else mq.addListener(place);
  place();
})();
