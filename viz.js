// Схематична ілюстрація вибору (калькулятор): люди, підставка, поза, улюбленець, декор, снігова куля.
// window.SiteViz({ style: 'real'|'cart'|'funko'|'pet'|'car'|'globe', n: 1..4, opts: {pose, stand, items, pet, decor} }) -> рядок SVG
(function () {
  'use strict';
  var SKIN = ['#f3cfae', '#e8b88f', '#f6d7bd', '#dba87a'];
  var HAIR = ['#4a2f1b', '#1f1a17', '#b0702f', '#8a3b22'];
  var TOPS = ['#2f7fb5', '#e0707a', '#3A9E9A', '#B8862F'];
  var PANTS = ['#2b3a55', '#3b4a63', '#2b3a55', '#4a3b32'];

  function face(r, y, k) { // обличчя: очі, усмішка, щічки
    return '<circle cx="' + (-r * .36) + '" cy="' + y + '" r="' + (1.7 * k) + '" fill="#3a2a22"/><circle cx="' + (r * .36) + '" cy="' + y + '" r="' + (1.7 * k) + '" fill="#3a2a22"/>' +
      '<path d="M' + (-r * .28) + ' ' + (y + r * .4) + ' Q0 ' + (y + r * .75) + ' ' + (r * .28) + ' ' + (y + r * .4) + '" fill="none" stroke="#a5554a" stroke-width="' + (1.4 * k) + '" stroke-linecap="round"/>' +
      '<circle cx="' + (-r * .62) + '" cy="' + (y + r * .3) + '" r="' + (r * .17) + '" fill="#f29a9a" opacity=".55"/><circle cx="' + (r * .62) + '" cy="' + (y + r * .3) + '" r="' + (r * .17) + '" fill="#f29a9a" opacity=".55"/>';
  }
  // доросла/дитяча фігурка; ноги стоять на y=0, центр x=0
  function person(i, kind, sit, funko) {
    var skin = SKIN[i % 4], hair = HAIR[(i + 1) % 4], top = TOPS[i % 4], pants = PANTS[i % 4];
    var child = kind === 'child', girl = kind === 'girl' || (kind === 'auto' && i % 2 === 1);
    var k = child ? .68 : 1, lift = sit ? 12 : 0, g = '';
    var headR = funko ? 26 : 17, headY = (funko ? -116 : -122) + lift;
    g += '<ellipse cx="0" cy="2" rx="' + (sit ? 30 : 21) + '" ry="4" fill="rgba(0,0,0,.14)"/>';
    if (girl && !funko) g += '<path d="M-19 ' + (-124 + lift) + ' Q-23 ' + (-92 + lift) + ' -14 ' + (-88 + lift) + ' H14 Q23 ' + (-92 + lift) + ' 19 ' + (-124 + lift) + 'Z" fill="' + hair + '"/>'; // довге волосся ззаду
    if (sit) { // стегна й гомілки на лавці
      g += '<rect x="-14" y="-46" width="40" height="13" rx="6" fill="' + pants + '"/><rect x="16" y="-38" width="12" height="36" rx="5" fill="' + pants + '"/><ellipse cx="25" cy="-3" rx="10" ry="4.5" fill="#26201c"/>';
      g += '<rect x="-3" y="-38" width="12" height="36" rx="5" fill="' + pants + '"/><ellipse cx="6" cy="-3" rx="10" ry="4.5" fill="#26201c"/>';
    } else if (girl) { // ноги під сукнею
      g += '<rect x="-10" y="-46" width="8" height="40" rx="4" fill="' + skin + '"/><rect x="2" y="-46" width="8" height="40" rx="4" fill="' + skin + '"/><ellipse cx="-6" cy="-3" rx="8.5" ry="4.2" fill="#26201c"/><ellipse cx="6" cy="-3" rx="8.5" ry="4.2" fill="#26201c"/>';
    } else {
      g += '<rect x="-12" y="-54" width="11" height="48" rx="5" fill="' + pants + '"/><rect x="1" y="-54" width="11" height="48" rx="5" fill="' + pants + '"/><ellipse cx="-7" cy="-3" rx="9" ry="4.4" fill="#26201c"/><ellipse cx="7" cy="-3" rx="9" ry="4.4" fill="#26201c"/>';
    }
    // тулуб (у funko менший)
    var by = funko ? 10 : 0;
    if (girl) g += '<path d="M-17 ' + (-98 + lift + by) + ' Q-17 ' + (-106 + lift + by) + ' -8 ' + (-106 + lift + by) + ' H8 Q17 ' + (-106 + lift + by) + ' 17 ' + (-98 + lift + by) + ' L' + (sit ? 22 : 25) + ' ' + (sit ? -40 : -44) + ' H' + (sit ? -22 : -25) + 'Z" fill="' + top + '"/><path d="M-17 ' + (-98 + lift + by) + ' H17" stroke="rgba(255,255,255,.35)" stroke-width="3"/>';
    else g += '<path d="M-19 ' + (-94 + lift + by) + ' Q-19 ' + (-106 + lift + by) + ' -8 ' + (-106 + lift + by) + ' H8 Q19 ' + (-106 + lift + by) + ' 19 ' + (-94 + lift + by) + ' L16 ' + (-50 + lift) + ' H-16Z" fill="' + top + '"/><path d="M-5 ' + (-106 + lift + by) + ' L0 ' + (-98 + lift + by) + ' L5 ' + (-106 + lift + by) + 'Z" fill="rgba(255,255,255,.55)"/>';
    // руки
    g += '<rect x="-27" y="' + (-100 + lift + by) + '" width="9" height="40" rx="4.5" fill="' + top + '"/><circle cx="-22.5" cy="' + (-58 + lift + by) + '" r="5" fill="' + skin + '"/>';
    g += '<rect x="18" y="' + (-100 + lift + by) + '" width="9" height="40" rx="4.5" fill="' + top + '"/><circle cx="22.5" cy="' + (-58 + lift + by) + '" r="5" fill="' + skin + '"/>';
    g += '<rect x="-4" y="' + (headY + headR - 4) + '" width="8" height="10" fill="' + skin + '"/>';
    // голова
    g += '<circle cx="0" cy="' + headY + '" r="' + headR + '" fill="' + skin + '"/>';
    g += '<path d="M' + (-headR) + ' ' + (headY + 2) + ' Q' + (-headR - 1) + ' ' + (headY - headR - 6) + ' 0 ' + (headY - headR - 5) + ' Q' + (headR + 1) + ' ' + (headY - headR - 6) + ' ' + headR + ' ' + (headY + 2) + ' Q' + (headR * .6) + ' ' + (headY - headR * .5) + ' 0 ' + (headY - headR * .6) + ' Q' + (-headR * .6) + ' ' + (headY - headR * .5) + ' ' + (-headR) + ' ' + (headY + 2) + 'Z" fill="' + hair + '"/>';
    g += face(headR, headY + 2, funko ? 1.3 : 1);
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
  function gift(x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><rect x="-13" y="-22" width="26" height="22" rx="3" fill="#d94b57"/><rect x="-2.5" y="-22" width="5" height="22" fill="#f6d36b"/><rect x="-13" y="-13" width="26" height="4" fill="#f6d36b"/><path d="M0 -22 Q-10 -34 -4 -25 Q4 -25 0 -22 Q10 -34 4 -25" fill="none" stroke="#f6d36b" stroke-width="3" stroke-linecap="round"/></g>'; }
  function tree(x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><rect x="-4" y="-12" width="8" height="12" fill="#7a5a3a"/><path d="M0 -92 L-22 -52 H-11 L-28 -18 H28 L11 -52 H22Z" fill="#2f8a4f"/><circle cx="0" cy="-95" r="5" fill="#f6d36b"/><circle cx="-8" cy="-34" r="3" fill="#d94b57"/><circle cx="9" cy="-52" r="3" fill="#f6d36b"/><circle cx="-4" cy="-66" r="2.6" fill="#d94b57"/></g>'; }
  function stand(w, deco, y) {
    var x = 160 - w / 2;
    if (!deco) return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="16" rx="8" fill="#3b4a63"/><rect x="' + (x + 6) + '" y="' + (y + 2) + '" width="' + (w - 12) + '" height="4" rx="2" fill="rgba(255,255,255,.22)"/>';
    var s = '<defs><linearGradient id="vg" x1="0" x2="1"><stop offset="0" stop-color="#B8862F"/><stop offset=".5" stop-color="#F3DC8E"/><stop offset="1" stop-color="#B8862F"/></linearGradient></defs>';
    s += '<rect x="' + (x - 4) + '" y="' + y + '" width="' + (w + 8) + '" height="20" rx="10" fill="url(#vg)"/>';
    for (var q = x + 10; q < x + w - 6; q += 22) s += '<path d="M' + q + ' ' + (y + 10) + ' l2.6 -5.5 l2.6 5.5 l-5.2 -3.4 h5.2z" fill="#fff" opacity=".85"/>';
    return s;
  }
  function bench(cx, w, y) { return '<rect x="' + (cx - w / 2) + '" y="' + (y - 34) + '" width="' + w + '" height="7" rx="3" fill="#9a8168"/><rect x="' + (cx - w / 2 + 3) + '" y="' + (y - 28) + '" width="6" height="26" fill="#8a7158"/><rect x="' + (cx + w / 2 - 9) + '" y="' + (y - 28) + '" width="6" height="26" fill="#8a7158"/>'; }
  function snow(n) { var s = ''; for (var i = 0; i < n; i++) s += '<circle cx="' + (60 + (i * 47) % 200) + '" cy="' + (50 + (i * 61) % 170) + '" r="' + (1.4 + (i % 3) * .6) + '" fill="#fff" opacity=".9"/>'; return s; }

  window.SiteViz = function (v) {
    var n = Math.max(1, Math.min(4, v.n || 1)), o = v.opts || {}, st = v.style, out = '', globe = st === 'globe';
    var sc = globe ? (n === 1 ? .8 : n === 2 ? .72 : .62) : (n === 1 ? 1 : n === 2 ? .95 : n === 3 ? .82 : .72);
    if (o.pet && !globe && n === 4) sc = .64;
    var baseY = globe ? 226 : 250, kinds = ['auto', 'auto', 'child', 'auto'];
    out += '<svg viewBox="0 0 320 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Схематичний приклад" class="vizsvg">';
    out += '<defs><radialGradient id="vglobe" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#ffffff" stop-opacity=".75"/><stop offset=".55" stop-color="#cfe8f7" stop-opacity=".45"/><stop offset="1" stop-color="#8fc4e6" stop-opacity=".5"/></radialGradient></defs>';
    var slot = 60 * sc * (st === 'car' ? 1 : 1), total = n * slot, x0 = 160 - total / 2 + slot / 2, pad = o.pet ? 54 : 0;
    if (globe) {
      out += '<circle cx="160" cy="142" r="124" fill="#e9f5fc"/><circle cx="160" cy="142" r="124" fill="url(#vglobe)" stroke="#9cc9e6" stroke-width="3"/>' + snow(16);
      out += '<ellipse cx="160" cy="232" rx="96" ry="12" fill="#fff" opacity=".9"/>';
      out += '<path d="M96 262 H224 L212 292 H108Z" fill="#3b4a63"/><rect x="92" y="252" width="136" height="14" rx="7" fill="#4b5c7a"/>';
    } else if (st !== 'car') {
      out += stand(Math.max(150, total + 70 + pad), o.stand, 250);
    }
    if (o.decor && !globe) out += tree(280, 250) + '<circle cx="40" cy="60" r="2" fill="#9cc9e6"/><circle cx="70" cy="30" r="2.6" fill="#9cc9e6"/><circle cx="260" cy="40" r="2" fill="#9cc9e6"/>';
    if (o.decor && globe) out += '<g transform="scale(.6) translate(70 240)">' + tree(150, 250) + '</g>';
    if (st === 'car') {
      out += '<ellipse cx="160" cy="248" rx="120" ry="8" fill="rgba(0,0,0,.14)"/><path d="M40 215 L52 178 Q58 160 80 160 H170 Q196 160 214 186 L262 194 Q282 200 282 220 V232 H40Z" fill="#d94b57"/><path d="M84 168 H166 Q184 168 198 186 H72Z" fill="#cfe8f7"/><path d="M122 168 V186" stroke="#d94b57" stroke-width="4"/><circle cx="92" cy="236" r="22" fill="#26201c"/><circle cx="92" cy="236" r="10" fill="#cfd6dd"/><circle cx="230" cy="236" r="22" fill="#26201c"/><circle cx="230" cy="236" r="10" fill="#cfd6dd"/><rect x="266" y="204" width="16" height="8" rx="3" fill="#f6d36b"/>';
    } else if (st === 'pet') {
      for (var p = 0; p < n; p++) out += '<g transform="translate(' + (x0 + p * slot) + ' ' + baseY + ') scale(' + (sc * 1.25) + ')">' + (p % 2 ? dog() : cat()) + '</g>';
    } else {
      if (o.pose && !globe) out += bench(160, Math.min(290, total + 34), baseY);
      for (var i = 0; i < n; i++) {
        var cx = x0 + i * slot - (pad ? pad / 2 : 0), lift = (o.pose && !globe) ? 0 : 0;
        out += '<g transform="translate(' + cx + ' ' + (baseY - (o.pose && !globe ? 0 : 0)) + ') scale(' + sc + ')">' + person(i, kinds[i], !!o.pose, st === 'funko') + '</g>';
      }
    }
    if (o.pet && st !== 'pet' && st !== 'car') out += '<g transform="translate(' + (globe ? 205 : Math.min(262, x0 + total - slot / 2 + 54)) + ' ' + (globe ? 226 : 250) + ') scale(' + (globe ? .6 : .9) + ')">' + (n % 2 ? dog() : cat()) + '</g>';
    if (o.items && st !== 'car') out += (globe ? gift(112, 226) : gift(Math.max(40, x0 - slot / 2 - 18), 250));
    out += '</svg>';
    return out;
  };
})();
