/* Homepage interactions. main.js still owns the WhatsApp link and the enquiry form. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(pointer: fine)').matches;

  var TOOLS = ['Dart', 'Flutter', 'Bluetooth LE', 'iOS', 'Ionic', 'AngularJS', 'Python', 'JavaScript', 'HTML & CSS', 'Git', 'GitHub Actions', 'SQLite',
    'REST APIs', 'Google Play Console', 'Play Developer API', 'Firebase', 'NumPy', 'SciPy', 'skyfield',
    'MediaPipe', 'WebAssembly', 'Linux & shell', 'Figma'];
  var ROLES = ['Mobile Architect · Flutter · 8.5 years', 'Enterprise BPM apps at Newgen', 'Bluetooth health devices at InnerGize', 'Offline-first, private by design',
    'Offline-first, private by design', 'Hindi and English, as equals'];

  /* ---------- tools + marquee ---------- */
  $('#tools').innerHTML = TOOLS.map(function (t) { return '<span>' + t.replace('&', '&amp;') + '</span>'; }).join('');
  var mq = ['FLUTTER', 'DART', 'OFFLINE-FIRST', 'NASA JPL DE440s', 'POISSON SERIES', 'PITCH DETECTION', 'MEDIAPIPE',
    'PLAY DEVELOPER API', 'GITHUB ACTIONS', '450+ TESTS', 'हिंदी · ENGLISH', 'NO SERVER · NO ACCOUNT']
    .map(function (t) { return '<span>' + t + '</span>'; }).join('');
  $('#marquee').innerHTML = mq + mq;

  /* ---------- typed roles ---------- */
  (function () {
    var el = $('#typed'); if (!el || reduce) return;
    var i = 0, j = ROLES[0].length, del = true;
    setTimeout(function tick() {
      var w = ROLES[i]; j += del ? -1 : 1; el.textContent = w.slice(0, j);
      var wait = del ? 24 : 50;
      if (!del && j === w.length) { del = true; wait = 2300; }
      else if (del && j === 0) { del = false; i = (i + 1) % ROLES.length; wait = 300; }
      setTimeout(tick, wait);
    }, 2800);
  })();

  /* ---------- code card ---------- */
  (function () {
    var src = [
      ['c', '// Poisson series fitted to JPL DE440s\n'],
      ['k', 'double'], ['', ' '], ['f', 'longitude'], ['', '('], ['k', 'Body'], ['', ' b, '], ['k', 'double'], ['', ' t) {\n  '],
      ['k', 'var'], ['', ' sum = '], ['n', '0.0'], ['', ';\n  '],
      ['k', 'for'], ['', ' ('], ['k', 'final'], ['', ' x '], ['k', 'in'], ['', ' table[b]!) {\n    sum += x.a * '],
      ['f', 'pow'], ['', '(t, x.k) * '], ['f', 'cos'], ['', '(x.b + x.c * t);\n  }\n  '],
      ['k', 'return'], ['', ' '], ['f', 'wrap360'], ['', '(sum); '], ['c', '// ≈ 1″'], ['', '\n}']
    ];
    var pre = $('#code'); if (!pre) return;
    var esc = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
    var full = src.map(function (p) { return p[0] ? '<span class="tk-' + p[0] + '">' + esc(p[1]) + '</span>' : esc(p[1]); }).join('');
    pre.innerHTML = full;
    if (reduce) return;
    var chars = []; src.forEach(function (p) { for (var c of p[1]) chars.push([p[0], c]); });
    function render(n) {
      var html = '', cur = null, buf = '';
      for (var x = 0; x < n; x++) {
        var c = chars[x][0], ch = chars[x][1];
        if (c !== cur) { if (buf) html += cur ? '<span class="tk-' + cur + '">' + buf + '</span>' : buf; buf = ''; cur = c; }
        buf += esc(ch);
      }
      if (buf) html += cur ? '<span class="tk-' + cur + '">' + buf + '</span>' : buf;
      pre.innerHTML = html + '<span class="caret" style="height:1em;width:7px"></span>';
    }
    var k = 0;
    setTimeout(function loop() {
      k++; render(k);
      if (k < chars.length) setTimeout(loop, 20 + Math.random() * 28);
      else setTimeout(function () { k = 0; loop(); }, 6000);
    }, 1500);
  })();

  /* ---------- astronomy: mean heliocentric longitudes (J2000 elements) ---------- */
  var PLANETS = [
    { id: 'Me', name: 'Mercury', sym: '☿', L0: 252.25084, n: 4.0923344368, a: 1.15, r: .09, c: 0xb9c7cf },
    { id: 'Ve', name: 'Venus',   sym: '♀', L0: 181.97973, n: 1.6021302244, a: 1.7,  r: .15, c: 0xffe2a8 },
    { id: 'Ea', name: 'Earth',   sym: '⊕', L0: 100.46435, n: 0.9856091,    a: 2.3,  r: .16, c: 0x5ec8ff },
    { id: 'Ma', name: 'Mars',    sym: '♂', L0: 355.45332, n: 0.5240207766, a: 2.95, r: .12, c: 0xff8a5c },
    { id: 'Ju', name: 'Jupiter', sym: '♃', L0: 34.40438,  n: 0.0830853001, a: 4.0,  r: .34, c: 0xe8c79a },
    { id: 'Sa', name: 'Saturn',  sym: '♄', L0: 49.94432,  n: 0.0334442282, a: 5.0,  r: .28, c: 0xf2dca0 }
  ];
  var SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  function daysSinceJ2000(ms) { return ms / 86400000 + 2440587.5 - 2451545.0; }
  function meanLon(p, d) { var L = (p.L0 + p.n * d) % 360; return L < 0 ? L + 360 : L; }
  function fmtDeg(x) { var dg = Math.floor(x), m = Math.floor((x - dg) * 60); return dg + '°' + (m < 10 ? '0' : '') + m + '′'; }

  /* ---------- KundliSaar phone gallery ---------- */
  (function () {
    var wrap = $('#ksPhone'); if (!wrap) return;
    var imgs = $$('.screen img', wrap), tabs = $$('.shot-tabs button', wrap), at = 0, timer;
    function show(i) {
      at = i;
      imgs.forEach(function (im, n) { im.classList.toggle('on', n === i); });
      tabs.forEach(function (t, n) { t.setAttribute('aria-pressed', n === i); });
    }
    tabs.forEach(function (t, i) { t.addEventListener('click', function () { clearInterval(timer); show(i); }); });
    if (!reduce) timer = setInterval(function () { show((at + 1) % imgs.length); }, 3200);
  })();

  /* ---------- cursor spotlight, tilt, magnetic ---------- */
  $$('.spot').forEach(function (el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
  if (fine && !reduce) {
    $$('.work').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = 'perspective(1000px) rotateX(' + (-y * 6).toFixed(2) + 'deg) rotateY(' + (x * 7).toFixed(2) + 'deg)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
    $$('.magnetic').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .22) + 'px,' + ((e.clientY - r.top - r.height / 2) * .3) + 'px)';
      });
      el.addEventListener('pointerleave', function () {
        el.style.transition = 'transform .4s cubic-bezier(.2,.8,.2,1)'; el.style.transform = '';
        setTimeout(function () { el.style.transition = ''; }, 400);
      });
    });
    var glow = $('.cursor-glow');
    addEventListener('pointermove', function (e) { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; }, { passive: true });
  }

  /* ---------- depth portrait ---------- */
  (function () {
    var tilt = $('#pTilt'), hero = $('.hero-shell'), disc = $('.p-disc'); if (!tilt || reduce) return;
    var rx = 0, ry = 0, tx = 0, ty = 0, raf = 0, lastOrient = -1e9;
    function apply() {
      rx += (tx - rx) * .12; ry += (ty - ry) * .12;
      tilt.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
      disc.style.setProperty('--lx', (50 - ry * 1.6) + '%'); disc.style.setProperty('--ly', (30 + rx * 1.6) + '%');
      raf = (Math.abs(tx - rx) + Math.abs(ty - ry) > .05) ? requestAnimationFrame(apply) : 0;
    }
    function aim(x, y) { tx = Math.max(-18, Math.min(18, -y * 22)); ty = Math.max(-22, Math.min(22, x * 26)); if (!raf) raf = requestAnimationFrame(apply); }
    hero.addEventListener('pointermove', function (e) {
      var r = $('#portrait').getBoundingClientRect();
      aim((e.clientX - (r.left + r.width / 2)) / innerWidth, (e.clientY - (r.top + r.height / 2)) / innerHeight);
    });
    hero.addEventListener('pointerleave', function () { aim(0, 0); });
    // phones: tilt with the device where the browser allows it without a prompt
    addEventListener('deviceorientation', function (e) {
      if (e.gamma == null || fine) return;
      lastOrient = performance.now();
      aim(Math.max(-1, Math.min(1, e.gamma / 30)) * .6, Math.max(-1, Math.min(1, (e.beta - 45) / 30)) * .6);
    });
    // idle drift so the depth reads even before anyone moves
    var t0 = performance.now();
    (function idle(t) {
      if (!hero.matches(':hover') && t - lastOrient > 2000) aim(Math.sin((t - t0) / 2600) * .25, Math.cos((t - t0) / 3400) * .15);
      setTimeout(function () { requestAnimationFrame(idle); }, 60);
    })(t0);
  })();

  /* ---------- counters + reveal ---------- */
  function countUp(el) {
    var end = +el.dataset.count; if (reduce) { el.textContent = end; return; }
    var t0 = performance.now();
    (function step(t) {
      var p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * e); if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in'); io.unobserve(en.target);
      });
    }, { threshold: .12 });
    if (!reduce) $$('.rv').forEach(function (el) { io.observe(el); });
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { $$('[data-count]', en.target).forEach(countUp); cio.unobserve(en.target); } });
    }, { threshold: .3 });
    var st = $('.hero-stats'); if (st) cio.observe(st);
  }

  /* ---------- nav ---------- */
  var links = $$('.links a');
  var secs = ['experience', 'skills', 'work', 'qa', 'build', 'console', 'kundli', 'contact'].map(function (id) { return document.getElementById(id); });
  var prog = $('.progress');
  function onScroll() {
    var max = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
    var cur = 'top';
    secs.forEach(function (s) { if (s && s.getBoundingClientRect().top < innerHeight * .35) cur = s.id === 'build' ? 'qa' : s.id; });
    links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + cur); });
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var menuBtn = $('#menuBtn'), list = $('#links');
  menuBtn.addEventListener('click', function () { var o = list.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); });
  list.addEventListener('click', function (e) { if (e.target.closest('a')) { list.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); } });

  /* ---------- copy email ---------- */
  var copyBtn = $('#copyMail');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    var addr = $('#mailAddr').textContent;
    function done(t) { copyBtn.textContent = t; setTimeout(function () { copyBtn.textContent = 'Copy'; }, 1600); }
    function select() { var r = document.createRange(); r.selectNodeContents($('#mailAddr')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); done('Selected'); }
    if (navigator.clipboard) navigator.clipboard.writeText(addr).then(function () { done('Copied'); }, select); else select();
  });

  /* ---------- terminal ---------- */
  (function () {
    var out = $('#termOut'), input = $('#termInput'); if (!out) return;
    var hist = [], hi = 0;
    var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
    function print(html, cls) { var d = document.createElement('div'); d.className = 'ln ' + (cls || ''); d.innerHTML = html; out.appendChild(d); out.scrollTop = out.scrollHeight; }
    var PROJECTS = [
      ['kundlisaar', 'KundliSaar', 'Vedic astrology with its own JPL-fitted ephemeris', 'work/kundlisaar.html'],
      ['sursaar', 'SurSaar', 'a guitar teacher that listens, offline', 'work/sursaar.html'],
      ['ownyourmind', 'OwnYourMind', 'an inner voice that asks who is driving', 'ownyourmind/'],
      ['chehra', 'Chehra', 'real-time face reading in the browser', 'chehra/'],
      ['vyuhbhed', 'Vyuhbhed', 'a job hunt run like a campaign', 'work/vyuhbhed.html'],
      ['saath', 'Saath', 'a relationship counsellor on the phone', 'work/saath.html'],
      ['phonesaar', 'PhoneSaar', 'a faster Android phone or TV, safely, over adb', 'https://pallavsharmaofficial.github.io/PhoneSaar/'],
      ['tgsearch', 'tgsearch', 'search Telegram as your own account', 'https://pallavsharmaofficial.github.io/tgsearch/'],
      ['brandhoop', 'Brandhoop', 'a shop app for a mobile store, every role', 'https://github.com/pallavsharmaofficial/brandhoop'],
      ['launchkit', 'Launchkit', 'Google Play shipping, automated', 'work/launchkit.html']
    ];
    var C = {
      help: function () {
        print('<span class="c">commands</span>\n  whoami          who I am\n  experience      where I have worked\n  linkedin        open my LinkedIn\n  projects        what I have shipped\n  open &lt;name&gt;     open a project page (e.g. open kundlisaar)\n  planets         where the planets are right now\n  skills          what I can do\n  tests           how I check the maths\n  contact         how to reach me\n  kundli          get a kundli\n  sudo hire pallav\n  clear           clear the screen');
      },
      whoami: function () {
        print('Pallav Sharma · <span class="hi">पल्लव शर्मा</span> · Noida, India\nMobile Architect · Flutter · 8.5 years\nInnerGize (DUSQ) · Newgen Software · Hexaview Technologies\nB.Tech Computer Engineering, BKBIET Pilani');
      },
      experience: function () {
        print(['<span class="c">Dec 2025 – now </span> Mobile Architect · InnerGize (DUSQ)',
          '<span class="c">Dec 2020 – now </span> Senior Software Engineer · Newgen Software',
          '<span class="c">Jun 2018 – 2020</span> Application Engineer · Hexaview Technologies',
          '<span class="c">Jan 2018       </span> Associate Application Engineer · Hexaview',
          '<span class="c">2014 – 2018    </span> B.Tech Computer Engineering · BKBIET Pilani'].join('\n'));
      },
      linkedin: function () { print('opening linkedin.com/in/the-pallav-sharma…', 'm'); setTimeout(function () { location.href = 'https://www.linkedin.com/in/the-pallav-sharma'; }, 500); },
      projects: function () {
        print('<span class="m">at work</span>\n  DUSQ · NewgenONE Mobile · iBPS Mobile · ViCardio · ATOM Wealth\n<span class="m">my own</span>\n' + PROJECTS.map(function (p) { return '<span class="c">' + p[0].padEnd(12) + '</span> ' + p[2]; }).join('\n') + '\n<span class="m">type "open kundlisaar"</span>');
      },
      open: function (a) {
        var p = PROJECTS.find(function (x) { return x[0] === (a[0] || '').toLowerCase(); });
        if (!p) return print('no project "' + esc(a[0] || '') + '". Try: ' + PROJECTS.map(function (x) { return x[0]; }).join(', '), 'e');
        print('opening ' + p[1] + '…', 'm'); setTimeout(function () { location.href = p[3]; }, 500);
      },
      planets: function () {
        var d = daysSinceJ2000(Date.now());
        print('<span class="m">mean heliocentric longitude, tropical · ' + new Date().toISOString().slice(0, 10) + '</span>\n' +
          PLANETS.map(function (p) {
            var L = meanLon(p, d);
            return p.sym + ' ' + p.name.padEnd(8) + ' <span class="g">' + fmtDeg(L).padStart(8) + '</span>  ' + SIGNS[Math.floor(L / 30)];
          }).join('\n') +
          '\n<span class="m">This is a 6-line toy model, good to a few degrees. KundliSaar\'s\nengine adds thousands of fitted terms and lands within ~1″.</span>');
      },
      skills: function () {
        print(['Flutter & Dart', 'Numerical & scientific work', 'On-device signal processing', 'Computer vision in the browser',
          'Testing & QA', 'Python & automation', 'Offline-first & privacy', 'CI/CD & release', 'Hindi & English']
          .map(function (s) { return '<span class="c">✓</span> ' + esc(s); }).join('\n') + '\n<span class="m">each one is backed by a project on this page</span>');
      },
      tests: function () {
        print('450+ tests on KundliSaar.\nChecked against <span class="c">independent</span> sources: skyfield, JPL DE440s,\npublished almanacs. Every bug found is pinned by a test.');
      },
      contact: function () {
        print('email     <span class="c">pallavsharmaofficial@gmail.com</span>\nwhatsapp  fastest, see #contact\nform      proposal.html\nreply     same day');
      },
      kundli: function () { print('<span class="hi">मुफ़्त ऐप, या ₹299 की विस्तृत रिपोर्ट।</span> Scrolling there…'); jump('kundli'); },
      sudo: function (a) {
        if (a.join(' ').toLowerCase() === 'hire pallav') { print('[sudo] password for client: ********\n<span class="c">✔ access granted.</span> Good call. Taking you to the contact form…'); jump('contact', 1100); }
        else print('sudo: permission denied. Try "sudo hire pallav".', 'e');
      },
      ls: function () { print('kundlisaar/  sursaar/  ownyourmind/  chehra/  vyuhbhed/  saath/  launchkit/  proposal.html'); },
      clear: function () { out.innerHTML = ''; }
    };
    function jump(id, ms) { setTimeout(function () { document.getElementById(id).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }, ms || 600); }
    function run(raw) {
      var line = raw.trim(); print('<span class="p">pallav@portfolio:~$</span> ' + esc(line)); if (!line) return;
      hist.push(line); hi = hist.length;
      var parts = line.split(/\s+/), cmd = parts.shift().toLowerCase();
      (C[cmd] || function () { print('command not found: ' + esc(cmd) + '. Type "help".', 'e'); })(parts);
    }
    print('<span class="c">portfolio-os</span> <span class="m">· runs offline, like everything else here · type "help"</span>');
    C.whoami();
    $('#termForm').addEventListener('submit', function (e) { e.preventDefault(); run(input.value); input.value = ''; });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp') { e.preventDefault(); if (hi > 0) input.value = hist[--hi]; }
      else if (e.key === 'ArrowDown') { e.preventDefault(); if (hi < hist.length - 1) input.value = hist[++hi]; else { hi = hist.length; input.value = ''; } }
      else if (e.key === 'Tab') {
        var m = Object.keys(C).filter(function (k) { return k.indexOf(input.value) === 0; });
        if (input.value && m.length === 1) { e.preventDefault(); input.value = m[0] + ' '; }
        else if (input.value && m.length) { e.preventDefault(); print(m.join('  '), 'm'); }
      }
    });
    $('#quickCmds').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) run(b.dataset.cmd); });
    $('#term').addEventListener('click', function (e) { if (!e.target.closest('button') && !String(getSelection())) input.focus({ preventScroll: true }); });
  })();

  /* ---------- WebGL orrery ---------- */
  var warp = 2;
  $$('.warp button').forEach(function (b) {
    b.addEventListener('click', function () {
      warp = +b.dataset.w; simDays = daysSinceJ2000(Date.now());
      $$('.warp button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    });
  });
  if (reduce) { warp = 0; $$('.warp button').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.w === '0'); }); }
  var simDays = daysSinceJ2000(Date.now());
  var hud = { date: $('#hDate'), Me: $('#hMe'), Ve: $('#hVe'), Ma: $('#hMa'), Ju: $('#hJu') };
  function updateHud() {
    var ms = (simDays + 2451545.0 - 2440587.5) * 86400000;
    hud.date.textContent = new Date(ms).toISOString().slice(0, 10);
    ['Me', 'Ve', 'Ma', 'Ju'].forEach(function (id) {
      var p = PLANETS.find(function (x) { return x.id === id; }); hud[id].textContent = fmtDeg(meanLon(p, simDays));
    });
  }
  updateHud();

  function startOrrery() {
    var THREE = window.THREE; if (!THREE) return;
    var canvas = $('#orrery'), stage = $('#stage'), renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true }); } catch (e) { return; }
    var fb = $('#fallback'); if (fb) fb.remove();
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(40, 1, .1, 200);
    camera.position.set(0, 0, 13);
    var sys = new THREE.Group(); scene.add(sys);
    sys.rotation.x = .5;

    var dot = (function () {
      var c = document.createElement('canvas'); c.width = c.height = 64; var g = c.getContext('2d');
      var r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,255,255,.7)'); r.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
    })();

    // Sun: fresnel shader with moving surface bands
    var sunMat = new THREE.ShaderMaterial({
      uniforms: { uT: { value: 0 } },
      vertexShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); vP = position; gl_Position = projectionMatrix*mv; }',
      fragmentShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vP; uniform float uT; void main(){ float f = pow(1.0-max(dot(vN,vV),0.0),2.0); float n = sin(vP.x*9.0+uT)*sin(vP.y*11.0-uT*.7)*sin(vP.z*7.0+uT*.5); vec3 core = mix(vec3(1.0,.62,.2), vec3(1.0,.9,.6), .5+.5*n); vec3 col = mix(core, vec3(1.0,.95,.8), f); gl_FragColor = vec4(col*(1.0+f*.8),1.0); }'
    });
    var sun = new THREE.Mesh(new THREE.SphereGeometry(.55, 48, 48), sunMat); sys.add(sun);
    var corona = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: 0xffc06a, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false }));
    corona.scale.setScalar(3.4); sys.add(corona);
    scene.add(new THREE.AmbientLight(0x335566, .55));
    var light = new THREE.PointLight(0xfff0d0, 2.2, 40); sys.add(light);

    var bodies = PLANETS.map(function (p) {
      var pts = [];
      for (var i = 0; i <= 160; i++) { var t = i / 160 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(t) * p.a, 0, -Math.sin(t) * p.a)); }
      var orbit = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: p.id === 'Ea' ? 0x5ee7ff : 0x2fd3b4, transparent: true, opacity: p.id === 'Ea' ? .55 : .22 }));
      sys.add(orbit);
      var mesh = new THREE.Mesh(new THREE.SphereGeometry(p.r, 32, 32),
        new THREE.MeshStandardMaterial({ color: p.c, roughness: .7, metalness: .05, emissive: p.c, emissiveIntensity: .12 }));
      var halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: p.c, transparent: true, opacity: .45, blending: THREE.AdditiveBlending, depthWrite: false }));
      halo.scale.setScalar(p.r * 5); mesh.add(halo);
      if (p.id === 'Sa') {
        var ring = new THREE.Mesh(new THREE.RingGeometry(p.r * 1.4, p.r * 2.2, 64),
          new THREE.MeshBasicMaterial({ color: 0xf2dca0, side: THREE.DoubleSide, transparent: true, opacity: .55 }));
        ring.rotation.x = Math.PI / 2.4; mesh.add(ring);
      }
      sys.add(mesh);
      return { p: p, mesh: mesh };
    });

    // zodiac ring: 12 tick marks on the ecliptic
    var zod = [];
    for (var z = 0; z < 12; z++) {
      var a = z * Math.PI / 6;
      zod.push(new THREE.Vector3(Math.cos(a) * 5.7, 0, -Math.sin(a) * 5.7), new THREE.Vector3(Math.cos(a) * 6.1, 0, -Math.sin(a) * 6.1));
    }
    sys.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(zod), new THREE.LineBasicMaterial({ color: 0x5ee7ff, transparent: true, opacity: .35 })));

    // starfield
    var N = 1600, pos = new Float32Array(N * 3);
    for (var i = 0; i < N; i++) {
      var r = 20 + Math.random() * 40, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th); pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th); pos[i * 3 + 2] = r * Math.cos(ph);
    }
    var sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var stars = new THREE.Points(sg, new THREE.PointsMaterial({ size: .28, map: dot, color: 0xa8f0ff, transparent: true, opacity: .8, depthWrite: false, blending: THREE.AdditiveBlending }));
    scene.add(stars);

    function resize() {
      var r = stage.getBoundingClientRect(); if (!r.width) return;
      renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height;
      camera.position.z = r.width < 560 ? 17.5 : (r.width / r.height < 1 ? 15.5 : 14.5);
      camera.updateProjectionMatrix();
    }
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage); else addEventListener('resize', resize);
    resize();

    var tx = 0, ty = 0, mx = 0, my = 0, drag = false, lx = 0, ly = 0, vy = 0, vx = 0, spinY = 0, tilt = 0;
    stage.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - .5) * 2; ty = ((e.clientY - r.top) / r.height - .5) * 2;
      if (drag) { vy = (e.clientX - lx) * .006; vx = (e.clientY - ly) * .004; lx = e.clientX; ly = e.clientY; }
    });
    stage.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; drag = true; lx = e.clientX; ly = e.clientY; });
    addEventListener('pointerup', function () { drag = false; });
    stage.addEventListener('pointerleave', function () { tx = 0; ty = 0; });

    var visible = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(stage);
    var clock = new THREE.Clock(), last = 0, hudTick = 0;
    (function loop() {
      requestAnimationFrame(loop);
      var t = clock.getElapsedTime(), dt = Math.min(.1, t - last); last = t;
      if (!visible || document.hidden) return;
      simDays += warp * dt;
      if (warp === 0) simDays = daysSinceJ2000(Date.now());
      bodies.forEach(function (b) {
        var L = meanLon(b.p, simDays) * Math.PI / 180;
        b.mesh.position.set(Math.cos(L) * b.p.a, 0, -Math.sin(L) * b.p.a);
        b.mesh.rotation.y += reduce ? 0 : .01;
      });
      mx += (tx - mx) * .05; my += (ty - my) * .05;
      spinY += vy; tilt += vx; vy *= .94; vx *= .94;
      tilt = Math.max(-.45, Math.min(.6, tilt));
      sys.rotation.y = spinY + mx * .35 + (reduce ? 0 : t * .03);
      sys.rotation.x = .5 + tilt + my * .15;
      sunMat.uniforms.uT.value = t;
      stars.rotation.y = t * .004 + mx * .05;
      camera.position.x += (mx * .8 - camera.position.x) * .04;
      camera.position.y += (-my * .6 - camera.position.y) * .04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      if ((hudTick += dt) > .1) { hudTick = 0; updateHud(); }
    })();
  }
  if (window.THREE) startOrrery(); else addEventListener('load', startOrrery);
})();
