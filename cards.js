/* 50 business card designs for Pallav Sharma. Each design = a layout (template) + a palette.
   Every face is sized in em, and 1em = 1/35 of the card width, so the same markup
   renders as a thumbnail, an enlarged preview, and an 89 × 51 mm print. */
(function () {
  'use strict';

  var D = {
    name: 'Pallav Sharma', first: 'Pallav', last: 'Sharma', hi: 'पल्लव शर्मा',
    title: 'Mobile Architect', hiTitle: 'मोबाइल आर्किटेक्ट', sub: 'Flutter · 8.5 years',
    p1: '+91 99101 44125', p2: '+91 95875 53424',
    mail: 'pallavsharmaofficial@gmail.com', web: 'pallavsharmaofficial.github.io',
    li: 'in/the-pallav-sharma', gh: 'github.com/pallavsharmaofficial', city: 'Noida, India',
    tag: 'Apps that keep working when the internet stops.'
  };

  /* ---------- QR (matrices generated offline; vCard saves both numbers, email, site) ---------- */
  var QR = window.CARD_QR;
  function qrSvg(kind, fg) {
    var m = QR[kind], n = m.length, q = 2, d = '';
    for (var y = 0; y < n; y++) {
      var row = m[y], x = 0;
      while (x < n) {
        if (row[x] === '1') { var s = x; while (x < n && row[x] === '1') x++; d += 'M' + (s + q) + ' ' + (y + q) + 'h' + (x - s) + 'v1h-' + (x - s) + 'z'; }
        else x++;
      }
    }
    return '<svg class="qrsvg" viewBox="0 0 ' + (n + 2 * q) + ' ' + (n + 2 * q) + '" shape-rendering="crispEdges" aria-label="QR code"><rect width="100%" height="100%" fill="#fff"/><path d="' + d + '" fill="' + (fg || '#000') + '"/></svg>';
  }
  function qr(kind, fg, cls) { return '<div class="qr ' + (cls || '') + '">' + qrSvg(kind || 'vcard', fg) + '</div>'; }

  /* ---------- icons ---------- */
  var IC = {
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    li: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    gh: '<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 2.8 5.8 3.1 5.8 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'
  };
  function ic(k) { return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + IC[k] + '</svg>'; }
  function contacts(opt) {
    opt = opt || {};
    var rows = [
      ['phone', D.p1 + (opt.split ? '' : '  ·  ' + D.p2)]
    ];
    if (opt.split) rows.push(['phone', D.p2]);
    rows.push(['mail', D.mail], ['web', D.web]);
    if (opt.li) rows.push(['li', D.li]);
    if (opt.gh) rows.push(['gh', D.gh]);
    if (opt.city) rows.push(['pin', D.city]);
    return '<ul class="cl ' + (opt.cls || '') + '">' + rows.map(function (r) {
      return '<li>' + (opt.noIcon ? '' : ic(r[0])) + '<span>' + r[1] + '</span></li>';
    }).join('') + '</ul>';
  }
  function mono() { return '<span class="mono-ps">PS</span>'; }

  /* ---------- templates ---------- */
  var T = {
    orbit: {
      cat: 'Tech',
      f: function () {
        return '<svg class="orb" viewBox="0 0 200 200" aria-hidden="true">' +
          [36, 56, 78, 104].map(function (r, i) { return '<ellipse cx="100" cy="100" rx="' + r + '" ry="' + (r * .42) + '" fill="none" stroke="var(--ac)" stroke-opacity="' + (.65 - i * .12) + '" stroke-width=".8"/>'; }).join('') +
          '<circle cx="100" cy="100" r="13" fill="var(--ac2)"/><circle cx="100" cy="100" r="22" fill="var(--ac2)" opacity=".18"/>' +
          '<circle cx="134" cy="91" r="3.2" fill="var(--fg)"/><circle cx="52" cy="115" r="4.4" fill="var(--ac)"/><circle cx="176" cy="122" r="6" fill="var(--fg)" opacity=".85"/><circle cx="150" cy="73" r="2.4" fill="var(--ac)"/></svg>' +
          '<div class="txt"><h1>' + D.name + '</h1><p class="ti">' + D.title + '</p><p class="su">' + D.sub + '</p></div>' +
          '<p class="tg">' + D.tag + '</p>';
      },
      b: function () { return qr('vcard', '#03080c') + '<div class="r"><h2>' + D.name + '</h2>' + contacts({ split: true, li: true }) + '</div>'; }
    },
    terminal: {
      cat: 'Tech',
      f: function () {
        return '<div class="bar"><i></i><i></i><i></i><span>~/pallav</span></div><pre>' +
          '<b>$</b> whoami\n<em>pallav_sharma</em>\n<b>$</b> cat role.txt\nMobile Architect · Flutter\n<b>$</b> uptime\n8.5 years, 0 crashes we talk about\n<b>$</b> <span class="cur"></span></pre>';
      },
      b: function () {
        return '<pre><b>$</b> contact --all\n' + 'tel    ' + D.p1 + '\n       ' + D.p2 + '\nmail   ' + D.mail + '\nweb    ' + D.web + '\nlink   ' + D.li + '\n<b>$</b> <span class="cur"></span></pre>' + qr('vcard', '#000', 'qc');
      }
    },
    dart: {
      cat: 'Tech',
      f: function () {
        return '<pre><i>// lib/people/pallav.dart</i>\n<k>final</k> pallav = <c>Architect</c>(\n  name: <s>\'Pallav Sharma\'</s>,\n  role: <s>\'Mobile Architect\'</s>,\n  stack: [<c>Flutter</c>, <c>Dart</c>, <c>BLE</c>],\n  years: <n>8.5</n>,\n  offline: <k>true</k>,\n);</pre>';
      },
      b: function () {
        return '<div class="l"><p class="cm">// pallav.contact()</p><h2>' + D.name + '</h2>' + contacts({ split: true }) + '</div>' + qr('vcard', '#000');
      }
    },
    minimal: {
      cat: 'Minimal',
      f: function () { return '<span class="mk">PS</span><div class="bt"><h1>' + D.name + '</h1><span class="rule"></span><p>' + D.title + ' · Flutter</p></div>'; },
      b: function () { return contacts({ split: true, li: true, noIcon: true, cls: 'two' }) + qr('url', '#000', 'sm'); }
    },
    swiss: {
      cat: 'Bold',
      f: function () { return '<span class="big">PS</span><span class="sq"></span><div class="tl"><h1>' + D.name + '</h1><p>' + D.title + '</p></div>'; },
      b: function () {
        return '<dl><dt>Tel</dt><dd>' + D.p1 + '<br>' + D.p2 + '</dd><dt>Mail</dt><dd>' + D.mail + '</dd><dt>Web</dt><dd>' + D.web + '</dd><dt>In</dt><dd>' + D.li + '</dd></dl><span class="sq"></span>';
      }
    },
    split: {
      cat: 'Minimal',
      f: function () { return '<div class="pan">' + mono() + '</div><div class="r"><h1>' + D.name + '</h1><p class="ti">' + D.title + '</p><p class="su">' + D.sub + '</p></div>'; },
      b: function () { return '<div class="pan full">' + qr('vcard', '#000') + '<p>Scan to save my contact</p></div><div class="r">' + contacts({ split: true }) + '</div>'; }
    },
    bilingual: {
      cat: 'Bilingual',
      f: function () { return '<h1 lang="hi">' + D.hi + '</h1><h2>' + D.name + '</h2><span class="orn"></span><p><span lang="hi">' + D.hiTitle + '</span> · ' + D.title + '</p>'; },
      b: function () { return '<p class="hd" lang="hi">संपर्क · Contact</p>' + contacts({ split: true, city: true }) + qr('vcard', '#000', 'qc'); }
    },
    kundli: {
      cat: 'Bilingual',
      f: function () {
        return '<svg class="kg" viewBox="0 0 100 100" aria-hidden="true"><rect x="1" y="1" width="98" height="98"/><path d="M1 1 99 99M99 1 1 99M50 1 99 50 50 99 1 50Z"/></svg>' +
          '<div class="txt"><h1>' + D.name + '</h1><p class="hi" lang="hi">' + D.hi + '</p><p class="ti">' + D.title + ' · KundliSaar</p></div>';
      },
      b: function () { return '<svg class="kg wm" viewBox="0 0 100 100" aria-hidden="true"><rect x="1" y="1" width="98" height="98"/><path d="M1 1 99 99M99 1 1 99M50 1 99 50 50 99 1 50Z"/></svg>' + contacts({ split: true, li: true }) + qr('vcard', '#000', 'qc'); }
    },
    blueprint: {
      cat: 'Tech',
      f: function () {
        return '<div class="txt"><h1>' + D.name + '</h1><p>' + D.title + '</p></div>' +
          '<span class="dim h"><i></i><b>89 mm</b><i></i></span><span class="dim v"><i></i><b>51</b><i></i></span>' +
          '<span class="nt n1">FLUTTER · DART</span><span class="nt n2">REV 8.5</span><span class="cross"></span>';
      },
      b: function () {
        return '<table><tr><th>TEL</th><td>' + D.p1 + '</td></tr><tr><th></th><td>' + D.p2 + '</td></tr><tr><th>MAIL</th><td>' + D.mail + '</td></tr><tr><th>WEB</th><td>' + D.web + '</td></tr><tr><th>LOC</th><td>' + D.city + '</td></tr></table>' + qr('vcard', '#000', 'qc');
      }
    },
    photo: {
      cat: 'Photo',
      f: function () { return '<div class="ph"><img src="assets/pallav.jpg" alt=""></div><div class="r"><h1>' + D.name + '</h1><p class="ti">' + D.title + '</p><p class="su">' + D.sub + '</p></div>'; },
      b: function () { return '<div class="l">' + contacts({ split: true, li: true }) + '</div>' + qr('vcard', '#000'); }
    },
    aurora: {
      cat: 'Bold',
      f: function () { return '<span class="blob a"></span><span class="blob b"></span><span class="blob c"></span><div class="gl"><h1>' + D.name + '</h1><p>' + D.title + ' · Flutter</p></div>'; },
      b: function () { return '<span class="blob a"></span><span class="blob c"></span><div class="gl wide">' + contacts({ split: true }) + qr('vcard', '#000', 'sm') + '</div>'; }
    },
    crest: {
      cat: 'Classic',
      f: function () { return '<div class="seal"><span>P</span><i></i><span>S</span></div><h1>' + D.name + '</h1><p>' + D.title + '</p>'; },
      b: function () { return '<p class="hd">Pallav Sharma</p>' + contacts({ split: true, noIcon: true, cls: 'center' }) + '<span class="seal mini"><span>PS</span></span>'; }
    },
    phone: {
      cat: 'Tech',
      f: function () { return '<div class="txt"><h1>' + D.name + '</h1><p class="ti">' + D.title + '</p><p class="su">' + D.sub + '</p></div><div class="dev"><span class="notch"></span><span class="app">PS</span><span class="lbl">pallav</span></div>'; },
      b: function () { return '<div class="txt">' + contacts({ split: true, li: true }) + '</div><div class="dev"><span class="notch"></span>' + qr('vcard', '#000') + '</div>'; }
    },
    widget: {
      cat: 'Tech',
      f: function () {
        return '<div class="txt"><h1>' + D.name + '</h1><p>' + D.title + '</p></div>' +
          '<ul class="tree"><li><b>MaterialApp</b><ul><li><b>Pallav</b><ul><li>Flutter</li><li>Dart</li><li>BLE</li><li>CI/CD</li></ul></li></ul></li></ul>';
      },
      b: function () { return '<div class="txt"><p class="cm">build(context) =&gt;</p>' + contacts({ split: true }) + '</div>' + qr('vcard', '#000'); }
    },
    signal: {
      cat: 'Tech',
      f: function () { return '<span class="waves"><i></i><i></i><i></i><i></i><b></b></span><div class="txt"><h1>' + D.name + '</h1><p>' + D.title + '</p><p class="su">Connected apps · Bluetooth LE</p></div>'; },
      b: function () { return '<span class="waves sm"><i></i><i></i><i></i><b></b></span>' + contacts({ split: true, li: true }) + qr('vcard', '#000', 'qc'); }
    },
    editorial: {
      cat: 'Classic',
      f: function () { return '<h1><em>' + D.first + '</em><br>' + D.last + '</h1><p class="sc">' + D.title + ' &mdash; Flutter</p><p class="no">Nº 08.5</p>'; },
      b: function () { return '<p class="sc">Correspondence</p>' + contacts({ split: true, noIcon: true, li: true, cls: 'ruled' }); }
    },
    stripe: {
      cat: 'Minimal',
      f: function () { return '<div class="c"><h1>' + D.name + '</h1><p>' + D.title + ' · Flutter</p></div><span class="st"></span>'; },
      b: function () { return '<div class="c">' + contacts({ split: true }) + '</div>' + qr('url', '#000', 'sm') + '<span class="st"></span>'; }
    },
    halftone: {
      cat: 'Bold',
      f: function () { return '<span class="dots"></span><div class="txt"><h1>' + D.name + '</h1><p>' + D.title + '</p></div>'; },
      b: function () { return '<span class="dots rev"></span>' + contacts({ split: true, li: true }) + qr('vcard', '#000', 'qc'); }
    },
    brutal: {
      cat: 'Bold',
      f: function () { return '<div class="bx"><h1>PALLAV<br>SHARMA</h1></div><p class="lab">MOBILE ARCHITECT / FLUTTER</p>'; },
      b: function () { return contacts({ split: true, noIcon: true }) + qr('vcard', '#000', 'qc'); }
    },
    pastel: {
      cat: 'Minimal',
      f: function () { return '<span class="sh s1"></span><span class="sh s2"></span><div class="txt"><h1>' + D.name + '</h1><p>' + D.title + '</p><p class="su">' + D.tag + '</p></div>'; },
      b: function () { return '<span class="sh s2"></span>' + contacts({ split: true }) + qr('vcard', '#000', 'qc'); }
    },
    almanac: {
      cat: 'Classic',
      f: function () {
        var rows = [['☉', 'Sun', '280°27′'], ['☽', 'Moon', '218°19′'], ['♂', 'Mars', '355°27′'], ['♃', 'Jupiter', '34°24′'], ['♄', 'Saturn', '49°57′']];
        return '<div class="txt"><p class="hd">Ephemeris · J2000.0</p><h1>' + D.name + '</h1><p class="ti">' + D.title + '</p></div><table>' +
          rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</table>';
      },
      b: function () { return '<p class="hd">Accurate to one arcsecond. Reachable in one call.</p>' + contacts({ split: true, li: true }) + qr('vcard', '#000', 'qc'); }
    },
    gitlog: {
      cat: 'Tech',
      f: function () {
        return '<pre><span class="g">*</span> <y>f8e2a1c</y> <h>(HEAD -&gt; main)</h> Mobile Architect\n<span class="g">*</span> <y>3b7d9e0</y> Senior Software Engineer\n<span class="g">*</span> <y>a41c6f2</y> Application Engineer\n<span class="g">*</span> <y>0000001</y> Initial commit · B.Tech</pre><div class="txt"><h1>' + D.name + '</h1><p>git log --author=pallav</p></div>';
      },
      b: function () { return '<pre class="sm"><span class="g">$</span> git remote -v</pre>' + contacts({ split: true, gh: true }) + qr('vcard', '#000', 'qc'); }
    },
    qrfront: {
      cat: 'QR first',
      f: function () { return qr('vcard', '#000', 'hero') + '<div class="r"><p class="hd">Scan to save my contact</p><h1>' + D.name + '</h1><p class="ti">' + D.title + '</p></div>'; },
      b: function () { return '<h2>' + D.name + '</h2><p class="ti">' + D.title + ' · Flutter</p>' + contacts({ split: true, li: true }); }
    },
    geo: {
      cat: 'Bold',
      f: function () { return '<span class="tri t1"></span><span class="tri t2"></span><span class="tri t3"></span><div class="txt"><h1>' + D.name + '</h1><p>' + D.title + '</p></div>'; },
      b: function () { return '<span class="tri t1 sm"></span><div class="tagl"><h3>If it\u2019s technical, I can build it.</h3><p>Mobile apps expert · 9+ years</p></div>' + contacts({ split: true, li: true }) + qr('vcard', '#000', 'qc'); }
    },
    monotype: {
      cat: 'Minimal',
      f: function () { return '<h1>pallav<br>sharma<span class="u">_</span></h1><p>mobile_architect --flutter</p>'; },
      b: function () { return contacts({ split: true, li: true, gh: true, noIcon: true }) + qr('url', '#000', 'qc'); }
    }
  };

  /* ---------- 50 designs ---------- */
  function P(bg, fg, ac, mu, ac2, extra) { return { bg: bg, fg: fg, ac: ac, mu: mu, ac2: ac2 || ac, x: extra || '' }; }
  var DESIGNS = [
    ['orbit', 'Midnight', P('#03080c', '#e9f8fc', '#5ee7ff', '#8fb0bc', '#ffcf70')],
    ['orbit', 'Paper', P('#f4f6f7', '#0b1a22', '#0a7ea4', '#5a6b73', '#e08a1e')],
    ['dart', 'Dark+', P('#11161c', '#d6e2ea', '#5ee7ff', '#71828d', '#ffcf70')],
    ['dart', 'Daylight', P('#fbfcfd', '#1d2730', '#0b6bcb', '#7a8792', '#b35c00')],
    ['minimal', 'White', P('#ffffff', '#111111', '#111111', '#6b6b6b')],
    ['minimal', 'Black', P('#0e0e0e', '#f2f2f2', '#f2f2f2', '#9a9a9a')],
    ['terminal', 'Phosphor', P('#07100b', '#bdf5d4', '#5af2a4', '#5d7f6c')],
    ['terminal', 'Amber', P('#120d05', '#ffe2b0', '#ffb547', '#8a7350')],
    ['photo', 'Night', P('#06131b', '#e6f6fb', '#5ee7ff', '#8aa9b6')],
    ['photo', 'Studio', P('#ffffff', '#0f1d26', '#1769aa', '#66757e')],
    ['split', 'Teal', P('#ffffff', '#0d2a2f', '#0f8b8d', '#5f7377', '#ffffff')],
    ['split', 'Navy & gold', P('#fbf8f1', '#14213d', '#14213d', '#6b6f7b', '#d4a24c')],
    ['bilingual', 'Saffron', P('#fffaf1', '#5a1416', '#d9661f', '#8a6a5a')],
    ['bilingual', 'Indigo night', P('#0f1430', '#f1ecff', '#ffb547', '#a5a1c4')],
    ['kundli', 'Maroon & gold', P('#3d0d12', '#fbefdc', '#d9a441', '#c9a98a')],
    ['kundli', 'Temple white', P('#ffffff', '#3b1d0e', '#e07a1f', '#86705f')],
    ['blueprint', 'Blueprint', P('#0d3b85', '#eaf3ff', '#9cc8ff', '#a9c6ee')],
    ['blueprint', 'Graphite', P('#1b1f24', '#e8eef3', '#7fd8ff', '#8b97a1')],
    ['aurora', 'Lagoon', P('#04121a', '#f1fcff', '#2fd3b4', '#a7c7d1', '#5ee7ff', '#1d4fd8')],
    ['aurora', 'Ember', P('#140b1c', '#fff4f0', '#ff7a59', '#cdb3c4', '#b46cff', '#ffcf70')],
    ['crest', 'Forest', P('#0f2a20', '#f3ead7', '#c9a35a', '#b9b29f')],
    ['crest', 'Onyx', P('#0c0c0d', '#ececec', '#b9bcc2', '#8d8f94')],
    ['phone', 'Charcoal', P('#15191d', '#eef4f7', '#5ee7ff', '#8a979f')],
    ['phone', 'Indigo', P('#ffffff', '#15173a', '#4f46e5', '#6d6f89')],
    ['widget', 'Flutter blue', P('#02569b', '#eef7ff', '#54c5f8', '#b5d6f0')],
    ['widget', 'Dark', P('#0b1116', '#e6eef3', '#54c5f8', '#7e8d97')],
    ['signal', 'Teal', P('#050b0d', '#e8fbf7', '#2fd3b4', '#86a19c')],
    ['signal', 'Coral navy', P('#0f1b2d', '#fff1ec', '#ff7a59', '#a6b0c0')],
    ['editorial', 'Ivory', P('#f7f3ea', '#141414', '#141414', '#6d675d')],
    ['editorial', 'Burgundy', P('#4a0f1d', '#f7eadf', '#f7eadf', '#d3b3a8')],
    ['stripe', 'Lagoon', P('#ffffff', '#0e2129', '#0f8b8d', '#62737a', '#5ee7ff')],
    ['stripe', 'Sunset', P('#ffffff', '#2a1530', '#ff8a3d', '#7a6a7f', '#e0457b')],
    ['halftone', 'Mono', P('#ffffff', '#0d0d0d', '#0d0d0d', '#676767')],
    ['halftone', 'Navy & cyan', P('#0a1630', '#eef7ff', '#5ee7ff', '#9fb2cc')],
    ['brutal', 'Yellow', P('#ffd400', '#0a0a0a', '#0a0a0a', '#0a0a0a')],
    ['brutal', 'Orange', P('#ff5a1f', '#0a0a0a', '#0a0a0a', '#0a0a0a')],
    ['pastel', 'Mint', P('#eefaf5', '#123b33', '#7fd6b5', '#5c7a73', '#c6ecdd')],
    ['pastel', 'Lavender', P('#f4f1fd', '#2a2150', '#a593f2', '#6f6890', '#dcd4fb')],
    ['almanac', 'Paper', P('#f6f4ee', '#1b1a17', '#9a3b1b', '#6e6a60')],
    ['almanac', 'Night sky', P('#0b1020', '#e9ecf7', '#ffcf70', '#8f97b3')],
    ['gitlog', 'Dark', P('#0d1117', '#e6edf3', '#3fb950', '#7d8590', '#d29922')],
    ['gitlog', 'Light', P('#ffffff', '#1f2328', '#1a7f37', '#656d76', '#9a6700')],
    ['qrfront', 'Black', P('#0b0b0b', '#f4f4f4', '#5ee7ff', '#9a9a9a')],
    ['qrfront', 'Teal', P('#0f8b8d', '#ffffff', '#ffffff', '#cfeeee')],
    ['geo', 'Navy & coral', P('#0f1b2d', '#f5f7fb', '#ff7a59', '#9aa6b8', '#ffcf70')],
    ['geo', 'Charcoal & teal', P('#1a1d21', '#eef3f3', '#2fd3b4', '#8b9696', '#5ee7ff')],
    ['monotype', 'Ink blue', P('#ffffff', '#0a2a6b', '#1f6feb', '#6b7a96')],
    ['monotype', 'Cyan on black', P('#000000', '#e9fbff', '#5ee7ff', '#7b8d92')],
    ['swiss', 'Red', P('#ffffff', '#111111', '#e63322', '#6a6a6a')],
    ['swiss', 'Blue', P('#ffffff', '#111111', '#1f4fff', '#6a6a6a')]
  ];
  var NAMES = { orbit: 'Orbit', dart: 'Dart code', minimal: 'Minimal', terminal: 'Terminal', photo: 'Portrait', split: 'Split panel', bilingual: 'Bilingual', kundli: 'Kundli grid', blueprint: 'Blueprint', aurora: 'Aurora glass', crest: 'Crest', phone: 'Device', widget: 'Widget tree', signal: 'Signal', editorial: 'Editorial', stripe: 'Stripe', halftone: 'Halftone', brutal: 'Brutalist', pastel: 'Soft shapes', almanac: 'Almanac', gitlog: 'Git log', qrfront: 'Scan first', geo: 'Geometric', monotype: 'Monotype', swiss: 'Swiss' };
  var RECO = { 1: 'My pick', 3: 'Runner-up', 5: 'Safest' , 13: 'For kundli clients' };

  function face(d, side) {
    var p = d.p, t = T[d.t];
    var style = '--bg:' + p.bg + ';--fg:' + p.fg + ';--ac:' + p.ac + ';--mu:' + p.mu + ';--ac2:' + p.ac2 + (p.x ? ';--x:' + p.x : '');
    return '<div class="face t-' + d.t + ' ' + side + '" style="' + style + '">' + (side === 'front' ? t.f() : t.b()) + '</div>';
  }
  var list = DESIGNS.map(function (x, i) { return { n: i + 1, t: x[0], v: x[1], p: x[2], cat: T[x[0]].cat }; });
  window.CARDS = { list: list, face: face, names: NAMES, reco: RECO };
})();
