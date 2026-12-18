// Схематична ілюстрація вибору: люди (реалістичні / мультяшні / Funko), авто, улюбленці, підставка, ялинка, подарунок, куля.
// window.SiteViz({ style, n, opts:{pose,stand,light,items,pet,decor,car} }) -> рядок SVG
(function () {
  'use strict';
  var SKIN = ['#f3cfae', '#e8b88f', '#f6d7bd', '#dba87a'];
  var HAIR = ['#4a2f1b', '#1f1a17', '#b0702f', '#8a3b22'];
  var TOPS = ['#2f7fb5', '#e0707a', '#3A9E9A', '#B8862F'];
  var PANTS = ['#2b3a55', '#3b4a63', '#2b3a55', '#4a3b32'];
  var OL = '#2b3a55';

  function mixc(c, t, a) { var r = [1, 3, 5].map(function (k) { return parseInt(c.substr(k, 2), 16); }); return '#' + r.map(function (v) { var x = Math.round(v + (t - v) * a); return (x < 16 ? '0' : '') + x.toString(16); }).join(''); }
  function gradDefs() { // радіальні градієнти «глиняного» стилю: s=шкіра, h=волосся, t=верх, b=низ
    var s = '';
    [['s', SKIN], ['h', HAIR], ['t', TOPS], ['b', PANTS]].forEach(function (g) {
      g[1].forEach(function (c, k) { s += '<radialGradient id="cl' + g[0] + k + '" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="' + mixc(c, 255, .45) + '"/><stop offset=".6" stop-color="' + c + '"/><stop offset="1" stop-color="' + mixc(c, 0, .28) + '"/></radialGradient>'; });
    });
    return s;
  }
  // «Глиняний» персонаж (варіант Б): ноги на y=0, центр x=0. v: real | cart | funko
  function person(i, sit, v) {
    var cart = v === 'cart', funko = v === 'funko', girl = i % 2 === 1, k = (i === 2) ? .64 : 1;
    var H = funko ? 176 : cart ? 204 : 232, hr = funko ? 27 : cart ? 29 : 23, cy = -H + hr;
    var G = function (t, n) { return 'url(#cl' + t + (n % 4) + ')'; };
    var S = G('s', i), Hr = G('h', i + 1), T = G('t', i), B = G('b', i);
    var sY = -H + 2 * hr + (funko ? 2 : 4), hipY = -0.45 * H, ls = sit ? 12 : 0, g = '';
    g += '<ellipse cx="0" cy="1" rx="' + (sit ? 34 : 28) + '" ry="5" fill="rgba(0,0,0,.16)"/>';
    if (girl && !funko) g += '<ellipse cx="0" cy="' + (cy + 8) + '" rx="' + (hr + 6) + '" ry="' + (hr + 10) + '" fill="' + Hr + '"/>';
    // ноги
    if (sit) {
      var lc = girl ? S : B;
      g += '<rect x="-12" y="-47" width="42" height="15" rx="7.5" fill="' + (girl ? B : B) + '"/><rect x="16" y="-40" width="14" height="38" rx="7" fill="' + lc + '"/><ellipse cx="25" cy="-3" rx="12" ry="6" fill="#2b221e"/>';
      g += '<rect x="-4" y="-40" width="14" height="38" rx="7" fill="' + lc + '"/><ellipse cx="6" cy="-3" rx="12" ry="6" fill="#2b221e"/>';
    } else if (girl) {
      [-1, 1].forEach(function (d) { g += '<rect x="' + (d * 9 - 6) + '" y="' + (-0.32 * H) + '" width="12" height="' + (0.32 * H - 5) + '" rx="6" fill="' + S + '"/><ellipse cx="' + (d * 9) + '" cy="-4" rx="11" ry="6" fill="#3b2f2a"/>'; });
    } else {
      [-1, 1].forEach(function (d) { g += '<rect x="' + (d * 10 - 8) + '" y="' + (hipY - 6) + '" width="16" height="' + (-hipY + 1) + '" rx="8" fill="' + B + '"/><ellipse cx="' + (d * 10) + '" cy="-4" rx="12" ry="6.5" fill="#2b221e"/>'; });
    }
    g += '<g transform="translate(0 ' + ls + ')">';
    var al = 0.27 * H;
    [-1, 1].forEach(function (d) { g += '<rect x="' + (d * 32 - 7) + '" y="' + (sY + 2) + '" width="14" height="' + al + '" rx="7" fill="' + T + '" transform="rotate(' + (-d * 5) + ' ' + (d * 30) + ' ' + (sY + 4) + ')"/><circle cx="' + (d * 36.5) + '" cy="' + (sY + al + 6) + '" r="7.5" fill="' + S + '"/>'; });
    if (girl) g += '<path d="M-24 ' + (sY + 12) + ' Q-24 ' + sY + ' -12 ' + sY + ' H12 Q24 ' + sY + ' 24 ' + (sY + 12) + ' L36 ' + (-0.32 * H) + ' Q0 ' + (-0.32 * H + 8 + (sit ? 30 : 0)) + ' -36 ' + (-0.32 * H + (sit ? 30 : 0)) + 'Z" fill="' + T + '"/>';
    else g += '<rect x="-26" y="' + sY + '" width="52" height="' + (hipY - sY + 14 + (sit ? 30 : 0)) + '" rx="16" fill="' + T + '"/>';
    g += '<ellipse cx="0" cy="' + (sY - 2) + '" rx="9" ry="6" fill="' + S + '"/>';
    g += '</g>';
    // голова
    var hcy = cy + ls * .6;
    if (funko) g += '<rect x="-31" y="' + (hcy - 28) + '" width="62" height="56" rx="15" fill="' + S + '"/>';
    else g += '<circle cx="0" cy="' + hcy + '" r="' + hr + '" fill="' + S + '"/>';
    var hw = funko ? 31 : hr;
    if (girl && !funko) g += '<path d="M' + (-hw) + ' ' + (hcy + 2) + ' Q' + (-hw - 2) + ' ' + (hcy - hr - 6) + ' 0 ' + (hcy - hr - 5) + ' Q' + (hw + 2) + ' ' + (hcy - hr - 6) + ' ' + hw + ' ' + (hcy + 2) + ' Q' + (hw * .3) + ' ' + (hcy - hr * .5) + ' ' + (-hw * .25) + ' ' + (hcy - hr * .45) + ' Q' + (-hw * .8) + ' ' + (hcy - hr * .2) + ' ' + (-hw) + ' ' + (hcy + 2) + 'Z" fill="' + Hr + '"/>';
    else if (funko) g += '<path d="M-31 ' + (hcy - 4) + ' V' + (hcy - 14) + ' Q-31 ' + (hcy - 30) + ' 0 ' + (hcy - 30) + ' Q31 ' + (hcy - 30) + ' 31 ' + (hcy - 14) + ' V' + (hcy - 4) + ' Q16 ' + (hcy - 18) + ' 0 ' + (hcy - 18) + ' Q-16 ' + (hcy - 18) + ' -31 ' + (hcy - 4) + 'Z" fill="' + Hr + '"/>' + (girl ? '<path d="M-31 ' + (hcy - 4) + ' Q-35 ' + (hcy + 20) + ' -25 ' + (hcy + 24) + ' L-25 ' + (hcy - 2) + 'Z M31 ' + (hcy - 4) + ' Q35 ' + (hcy + 20) + ' 25 ' + (hcy + 24) + ' L25 ' + (hcy - 2) + 'Z" fill="' + Hr + '"/>' : '');
    else g += '<path d="M' + (-hw) + ' ' + (hcy + 1) + ' Q' + (-hw - 2) + ' ' + (hcy - hr - 7) + ' 0 ' + (hcy - hr - 6) + ' Q' + (hw + 2) + ' ' + (hcy - hr - 7) + ' ' + hw + ' ' + (hcy + 1) + ' Q' + (hw * .5) + ' ' + (hcy - hr * .62) + ' 0 ' + (hcy - hr * .6) + ' Q' + (-hw * .5) + ' ' + (hcy - hr * .62) + ' ' + (-hw) + ' ' + (hcy + 1) + 'Z" fill="' + Hr + '"/>';
    var ex = funko ? 11 : cart ? 10 : 8, ey = hcy + (funko ? 3 : 3), er = cart ? 6 : funko ? 3.8 : 2.8;
    if (cart) g += '<circle cx="' + (-ex) + '" cy="' + ey + '" r="6.4" fill="#fff"/><circle cx="' + ex + '" cy="' + ey + '" r="6.4" fill="#fff"/><circle cx="' + (-ex + 1) + '" cy="' + (ey + 1) + '" r="3.4" fill="#2b1d10"/><circle cx="' + (ex + 1) + '" cy="' + (ey + 1) + '" r="3.4" fill="#2b1d10"/><circle cx="' + (-ex + 2) + '" cy="' + ey + '" r="1.1" fill="#fff"/><circle cx="' + (ex + 2) + '" cy="' + ey + '" r="1.1" fill="#fff"/>';
    else g += '<circle cx="' + (-ex) + '" cy="' + ey + '" r="' + er + '" fill="#2b1d10"/><circle cx="' + ex + '" cy="' + ey + '" r="' + er + '" fill="#2b1d10"/><circle cx="' + (-ex + 1) + '" cy="' + (ey - 1) + '" r="1" fill="#fff"/><circle cx="' + (ex + 1) + '" cy="' + (ey - 1) + '" r="1" fill="#fff"/>';
    g += '<path d="M-5 ' + (hcy + 13) + ' Q0 ' + (hcy + 18) + ' 5 ' + (hcy + 13) + '" fill="none" stroke="#a5554a" stroke-width="2" stroke-linecap="round"/><circle cx="' + (-hw * .6) + '" cy="' + (hcy + 10) + '" r="3.8" fill="#f29a9a" opacity=".55"/><circle cx="' + (hw * .6) + '" cy="' + (hcy + 10) + '" r="3.8" fill="#f29a9a" opacity=".55"/>';
    g += '<ellipse cx="' + (-hw * .42) + '" cy="' + (hcy - hr * .52) + '" rx="' + (hr * .22) + '" ry="' + (hr * .13) + '" fill="#fff" opacity=".35" transform="rotate(-30 ' + (-hw * .42) + ' ' + (hcy - hr * .52) + ')"/>';
    return '<g transform="scale(' + k + ')">' + g + '</g>';
  }
  function cat() {
    return '<ellipse cx="0" cy="2" rx="22" ry="4" fill="rgba(0,0,0,.14)"/><path d="M20 -14 Q38 -18 34 -36" fill="none" stroke="#e39a4e" stroke-width="7" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-16" rx="22" ry="16" fill="#e39a4e"/><circle cx="-14" cy="-40" r="14" fill="#e39a4e"/><path d="M-26 -49 L-24 -63 L-15 -52Z M-3 -52 L2 -63 L2 -48Z" fill="#e39a4e"/><path d="M-24 -53 L-23 -60 L-18 -54Z" fill="#f4b6b0"/>' +
      '<circle cx="-19" cy="-41" r="1.8" fill="#2b1d10"/><circle cx="-9" cy="-41" r="1.8" fill="#2b1d10"/><path d="M-16 -36 L-12 -36 L-14 -33Z" fill="#c9605d"/><path d="M-28 -36 H-20 M-28 -33 L-20 -34 M-8 -36 H0 M-8 -34 L0 -33" stroke="#fff" stroke-width=".9"/>' +
      '<rect x="-14" y="-6" width="7" height="8" rx="3" fill="#e39a4e"/><rect x="2" y="-6" width="7" height="8" rx="3" fill="#e39a4e"/><path d="M-6 -30 Q0 -26 6 -30 M4 -22 Q10 -20 14 -24" stroke="#c97a30" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
  }
  function dog() {
    return '<ellipse cx="0" cy="2" rx="26" ry="4" fill="rgba(0,0,0,.14)"/><path d="M-22 -22 Q-36 -30 -32 -42" fill="none" stroke="#c28b4e" stroke-width="6" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-18" rx="26" ry="15" fill="#c28b4e"/><circle cx="22" cy="-36" r="15" fill="#c28b4e"/><ellipse cx="12" cy="-40" rx="6" ry="12" fill="#8a5a2a" transform="rotate(14 12 -40)"/><ellipse cx="33" cy="-39" rx="5" ry="10" fill="#8a5a2a" transform="rotate(-12 33 -39)"/>' +
      '<ellipse cx="30" cy="-30" rx="8" ry="6" fill="#ead2b0"/><circle cx="34" cy="-32" r="2.6" fill="#2b1d10"/><circle cx="22" cy="-40" r="1.8" fill="#2b1d10"/><circle cx="28" cy="-40" r="1.8" fill="#2b1d10"/><path d="M30 -27 Q33 -23 36 -27" fill="none" stroke="#a5554a" stroke-width="1.4"/>' +
      '<rect x="-18" y="-8" width="9" height="10" rx="4" fill="#c28b4e"/><rect x="8" y="-8" width="9" height="10" rx="4" fill="#c28b4e"/>';
  }
  function car() { // центр x=0, колеса на y=0, ширина ≈ 200
    return '<g transform="scale(.8) translate(-161 -258)"><ellipse cx="161" cy="258" rx="124" ry="7" fill="rgba(0,0,0,.14)"/><path d="M40 215 L52 178 Q58 160 80 160 H170 Q196 160 214 186 L262 194 Q282 200 282 220 V232 H40Z" fill="#d94b57"/><path d="M84 168 H166 Q184 168 198 186 H72Z" fill="#cfe8f7"/><path d="M122 168 V186" stroke="#d94b57" stroke-width="4"/><circle cx="92" cy="236" r="22" fill="#26201c"/><circle cx="92" cy="236" r="10" fill="#cfd6dd"/><circle cx="230" cy="236" r="22" fill="#26201c"/><circle cx="230" cy="236" r="10" fill="#cfd6dd"/><rect x="266" y="204" width="16" height="8" rx="3" fill="#f6d36b"/></g>';
  }
  function gift() { return '<rect x="-13" y="-22" width="26" height="22" rx="3" fill="#d94b57"/><rect x="-2.5" y="-22" width="5" height="22" fill="#f6d36b"/><rect x="-13" y="-13" width="26" height="4" fill="#f6d36b"/><path d="M0 -22 Q-10 -34 -4 -25 Q4 -25 0 -22 Q10 -34 4 -25" fill="none" stroke="#f6d36b" stroke-width="3" stroke-linecap="round"/>'; }
  function tree() { return '<rect x="-4" y="-12" width="8" height="12" fill="#7a5a3a"/><path d="M0 -92 L-22 -52 H-11 L-28 -18 H28 L11 -52 H22Z" fill="#2f8a4f"/><circle cx="0" cy="-95" r="5" fill="#f6d36b"/><circle cx="-8" cy="-34" r="3" fill="#d94b57"/><circle cx="9" cy="-52" r="3" fill="#f6d36b"/><circle cx="-4" cy="-66" r="2.6" fill="#d94b57"/>'; }
  function stand(w, deco) {
    var x = -w / 2;
    if (!deco) return '<rect x="' + x + '" y="0" width="' + w + '" height="16" rx="8" fill="#3b4a63"/><rect x="' + (x + 6) + '" y="2" width="' + (w - 12) + '" height="4" rx="2" fill="rgba(255,255,255,.22)"/>';
    var s = '<rect x="' + (x - 4) + '" y="0" width="' + (w + 8) + '" height="20" rx="10" fill="url(#vg)"/>';
    for (var q = x + 12; q < x + w - 8; q += 22) s += '<path d="M' + q + ' 10 l2.6 -5.5 l2.6 5.5 l-5.2 -3.4 h5.2z" fill="#fff" opacity=".9"/>';
    return s;
  }
  function bench(x0, x1) { var w = x1 - x0; return '<rect x="' + x0 + '" y="-36" width="' + w + '" height="7" rx="3" fill="#9a8168"/><rect x="' + (x0 + 4) + '" y="-30" width="6" height="30" fill="#8a7158"/><rect x="' + (x1 - 10) + '" y="-30" width="6" height="30" fill="#8a7158"/>'; }
  function snow(n) { var s = ''; for (var i = 0; i < n; i++) s += '<circle cx="' + (60 + (i * 47) % 200) + '" cy="' + (50 + (i * 61) % 170) + '" r="' + (1.4 + (i % 3) * .6) + '" fill="#fff" opacity=".9"/>'; return s; }

  window.SiteViz = function (v) {
    var n = Math.max(1, Math.min(4, v.n || 1)), o = v.opts || {}, st = v.style, globe = st === 'globe', isCar = st === 'car', isPet = st === 'pet';
    var variant = st === 'cart' ? 'cart' : st === 'funko' ? 'funko' : 'real';
    var pose = o.pose && !isCar && !isPet;
    var els = []; // {w, svg}
    if (o.items) els.push({ w: 34, svg: gift() });
    if (isCar) { els.push({ w: 200, svg: car() }); if (o.car) els.push({ w: 78, h: 236, svg: person(0, false, 'real'), person: true }); }
    else if (isPet) { for (var p = 0; p < n; p++) els.push({ w: 62, svg: (p % 2 ? dog() : cat()) }); }
    else { for (var i = 0; i < n; i++) els.push({ w: pose ? 86 : 78, h: 236, svg: person(i, pose, variant), person: true }); if (o.car) els.push({ w: 200, svg: car() }); }
    if (o.pet && !isPet) els.push({ w: 60, svg: (n % 2 ? dog() : cat()) });
    if (o.decor) els.push({ w: 50, svg: tree() });
    var total = els.reduce(function (a, e) { return a + e.w; }, 0), maxW = globe ? 175 : 282;
    var maxH = els.reduce(function (a, e) { return Math.max(a, e.h || 100); }, 0), sc = Math.min(globe ? .85 : 1.25, maxW / total, (globe ? 150 : 218) / maxH), baseY = globe ? 226 : 246;
    var out = '<svg viewBox="0 0 320 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Схематичний приклад" class="vizsvg">';
    out += '<defs>' + gradDefs() + '<linearGradient id="vg" x1="0" x2="1"><stop offset="0" stop-color="#B8862F"/><stop offset=".5" stop-color="#F3DC8E"/><stop offset="1" stop-color="#B8862F"/></linearGradient><radialGradient id="vglobe" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".55" stop-color="#cfe8f7" stop-opacity=".45"/><stop offset="1" stop-color="#8fc4e6" stop-opacity=".5"/></radialGradient><radialGradient id="vlight" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient></defs>';
    if (globe) {
      out += '<circle cx="160" cy="142" r="124" fill="#e9f5fc"/>';
      if (o.light) out += '<circle cx="160" cy="150" r="118" fill="url(#vlight)"/><path d="M160 60 V40 M100 90 L86 76 M220 90 L234 76" stroke="#f3c94a" stroke-width="4" stroke-linecap="round"/>';
      out += '<circle cx="160" cy="142" r="124" fill="url(#vglobe)" stroke="#9cc9e6" stroke-width="3"/>' + snow(16);
      out += '<ellipse cx="160" cy="232" rx="96" ry="12" fill="#fff" opacity=".9"/>';
      if (o.stand) out += '<g transform="translate(160 252)">' + stand(150, true) + '</g><path d="M96 276 H224 L212 296 H108Z" fill="#8a6a22"/>';
      else out += '<path d="M96 262 H224 L212 292 H108Z" fill="#3b4a63"/><rect x="92" y="252" width="136" height="14" rx="7" fill="#4b5c7a"/>';
    } else if (o.decor || true) {
      /* підлога/підставка малюється всередині групи нижче */
    }
    var x = -total / 2, body = '', first = null, last = null;
    els.forEach(function (e) {
      var cx = x + e.w / 2; body += '<g transform="translate(' + cx + ' 0)">' + e.svg + '</g>';
      if (e.person && pose) { if (first === null) first = x; last = x + e.w; }
      x += e.w;
    });
    var standW = total + 44;
    out += '<g transform="translate(160 ' + baseY + ') scale(' + sc + ')">';
    if (!globe) out += stand(standW, o.stand);
    if (pose && first !== null) out += bench(first - 4, last + 4);
    out += body + '</g></svg>';
    return out;
  };
})();
