/* Saathi — app shell. Hash routes, one render function per screen, all progress in localStorage on the device.
   Content comes from data/*.js (window.NETDATA); planning from plan.js (window.SaathiPlan). */
(function () {
  'use strict';

  // ---------- content indexes ----------
  const D = window.NETDATA || { units: [], questions: [] };
  const P = window.SaathiPlan;
  const unitNum = id => Number(id.slice(1));
  D.units.sort((a, b) => (a.paper - b.paper) || (a.id[0] === b.id[0] ? unitNum(a.id) - unitNum(b.id) : 0));
  const U = {}, T = {}, QU = {}, QT = {}, QID = {};
  D.units.forEach(u => { U[u.id] = u; u.topics.forEach((t, i) => { T[t.id] = Object.assign(t, { unit: u.id, idx: i }); }); });
  D.questions.forEach(q => { QID[q.id] = q; (QU[q.unit] = QU[q.unit] || []).push(q); if (q.topic) (QT[q.topic] = QT[q.topic] || []).push(q); });
  const QL = D.qlevel || {};
  // teacher layer (lessons, diagrams) is loaded per unit, on first open
  const XL = {}, XP = {};
  const attachX = () => {
    const X = D.extra || {}, M = D.dmore || {};
    Object.values(T).forEach(t => { if (X[t.id]) t.x = X[t.id]; t.dg = ((X[t.id] && X[t.id].diagrams) || []).concat(M[t.id] || []); });
  };
  function loadX(uids) {
    const one = src => new Promise(res => { const sc = document.createElement('script'); sc.src = src; sc.onload = sc.onerror = () => res(); document.head.appendChild(sc); });
    return Promise.all(uids.filter(u => U[u]).map(u => XP[u] = XP[u] || Promise.all([one('data/x/' + u + '.js'), one('data/d/' + u + '.js')]).then(() => { XL[u] = 'done'; attachX(); })));
  }
  const GEO = D.units.filter(u => u.paper === 2).map(u => u.id);
  const GP1 = D.units.filter(u => u.paper === 1).map(u => u.id);

  // ---------- state ----------
  const KEY = 'saathi.v1';
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  const defaults = { profile: null, track: 'both', lang: 'both', theme: '', done: {}, bm: {}, att: {}, ticks: {}, notes: {}, desc: {}, mocks: [], plans: {}, act: {}, mock: null, last: null };
  for (const k in defaults) if (S[k] === undefined) S[k] = defaults[k];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Could not save — storage full?'); } };

  const todayISO = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const markActive = () => { S.act[todayISO()] = 1; };

  // ---------- helpers ----------
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const view = $('#view');
  function toast(msg, force) { if (S.focus && S.focus.on && !force) return; const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2200); }
  function L(o) { // content in the chosen language; trusted HTML from data files
    if (o == null) return '';
    if (typeof o === 'string') return o;
    const l = S.lang;
    if (l === 'en') return o.en || o.hi || '';
    if (l === 'hi') return o.hi || o.en || '';
    if (!o.hi || o.hi === o.en) return o.en || '';
    if (!o.en) return o.hi;
    return o.en + '<div class="hi">' + o.hi + '</div>';
  }
  function L1(o) { // short label: one line
    if (o == null) return '';
    if (typeof o === 'string') return o;
    if (S.lang === 'hi') return o.hi || o.en;
    if (S.lang === 'en' || !o.hi || o.hi === o.en) return o.en || o.hi;
    return o.en + '<span class="hi-t">' + o.hi + '</span>';
  }
  const UI = {
    today: ['Today', 'आज'], plan: ['Plan', 'योजना'], learn: ['Learn', 'पढ़ें'], practice: ['Practice', 'अभ्यास'], revise: ['Revise', 'रिवीज़न'], more: ['More', 'और'],
    concept: ['Concept, simply', 'आसान भाषा में'], example: ['Example', 'उदाहरण'], kp: ['Key points to remember', 'याद रखने योग्य बिंदु'], trick: ['Memory trick', 'याद करने की ट्रिक'],
    mind: ['Mind map', 'माइंड मैप'], asked: ['How it is asked (objective exams)', 'प्रश्न कैसे पूछे जाते हैं (वस्तुनिष्ठ)'], answer: ['How to write the answer (MSc / descriptive)', 'उत्तर कैसे लिखें (MSc / वर्णनात्मक)'],
    notes: ['My notes', 'मेरे नोट्स'], table: ['Table', 'तालिका']
  };
  const ui = k => (UI[k] ? UI[k][S.lang === 'hi' ? 1 : 0] : k);
  const fmtDate = (iso, o = { weekday: 'short', day: 'numeric', month: 'short' }) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-IN', o); };
  const fmtMin = m => { m = Math.round(m); const h = Math.floor(m / 60), r = m % 60; return h ? (h + 'h' + (r ? ' ' + r + 'm' : '')) : r + 'm'; };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pct = (a, b) => b ? Math.round(a * 100 / b) : 0;
  const tierPill = u => `<span class="pill t${u.tier}">${u.tier === 1 ? 'Top priority' : u.tier === 2 ? 'High yield' : 'Fast scan'}</span>`;
  const wt = w => !w ? '' : typeof w === 'string' ? w : (S.lang === 'hi' ? (w.hi || w.en) : w.en);
  const paperName = u => u.paper === 1 ? 'NET Paper 1' : 'Geography';

  // ---------- track helpers ----------
  const hasNet = () => S.profile && S.profile.net && S.profile.net.on;
  const hasMsc = () => S.profile && S.profile.msc && S.profile.msc.on;
  function trackOptions() {
    const o = [];
    if (hasNet() && hasMsc()) o.push(['both', 'NET + MSc']);
    if (hasNet()) o.push(['net', S.profile.net.name || 'UGC NET']);
    if (hasMsc()) o.push(['msc', S.profile.msc.course || 'MSc Geography']);
    return o;
  }
  function fixTrack() { const o = trackOptions().map(x => x[0]); if (o.length && !o.includes(S.track)) S.track = o[0]; }
  const showNet = () => S.track === 'net' || (S.track === 'both' && hasNet());
  const showMsc = () => S.track === 'msc' || (S.track === 'both' && hasMsc());
  function trackUnits() { // units this track covers
    const set = new Set();
    if (showNet()) { GEO.forEach(x => set.add(x)); if (S.profile.net.paper1) GP1.forEach(x => set.add(x)); }
    if (showMsc()) (S.profile.msc.papers || []).forEach(p => (p.units || []).forEach(x => set.add(x)));
    if (!set.size) GEO.forEach(x => set.add(x));
    return D.units.filter(u => set.has(u.id)).map(u => u.id);
  }
  const qPool = () => trackUnits().flatMap(id => QU[id] || []);

  // ---------- plan ----------
  function buildPlan(track, keepPast) {
    const today = todayISO();
    const r = P.build({ profile: S.profile, track, today, units: D.units, done: S.done });
    const old = S.plans[track];
    const past = keepPast && old ? old.days.filter(d => d.date < today) : [];
    S.plans[track] = { built: today, days: past.concat(r.days), events: r.events, notes: r.notes };
    save();
    return S.plans[track];
  }
  const plan = () => S.plans[S.track] || buildPlan(S.track, false);
  const taskDone = t => !!S.ticks[t.key] || (t.kind === 'learn' && t.topics && t.topics.length > 0 && t.topics.every(id => S.done[id]));
  function taskTitle(t) {
    const u = t.unit && U[t.unit];
    if (t.kind === 'learn') {
      const names = t.topics.map(id => `<div style="margin-top:3px">• ${T[id] ? L1(T[id].title) : id}</div>`).join('');
      return `<b>${u ? esc(u.code) + ' · ' + L1(u.title) : ''}</b>${t.fast ? ' <span class="pill bad">fast scan</span>' : ''}${t.partial ? ' <span class="pill">part</span>' : ''}<div class="small">${names}</div>`;
    }
    if (t.kind === 'practice' && !t.unit) return L(t.label);
    if (t.kind === 'practice') return `<b>${(QU[t.unit] || []).length} MCQs — ${u ? esc(u.code) + ' · ' + L1(u.title) : ''}</b><div class="small muted">Answer all, read every explanation, note wrong ones.</div>`;
    if (t.kind === 'write' && t.unit) return `<b>Answer writing — ${u ? L1(u.title) : ''}</b><div class="small muted">Write 1 long answer from the descriptive list in 25 min, then check the outline.</div>`;
    return L(t.label);
  }
  function taskLink(t) {
    if (t.kind === 'learn') { const id = t.topics.find(x => !S.done[x]) || t.topics[0]; return '#/topic/' + id; }
    if (t.kind === 'practice') return t.unit ? '#/quiz?unit=' + t.unit : '#/quiz?mode=fresh&n=30';
    if (t.kind === 'write') return '#/write' + (t.unit ? '?unit=' + t.unit : t.units && t.units.length ? '?unit=' + t.units[0] : '');
    if (t.kind === 'revise') return '#/revise' + (t.units && t.units.length ? '?units=' + t.units.join(',') : '');
    if (t.kind === 'mock') return '#/mock';
    return '';
  }
  const KIND = { learn: 'Learn', practice: 'MCQs', revise: 'Revise', mock: 'Mock', exam: 'Exam', write: 'Write' };
  function taskRow(t, timeLabel) {
    const d = taskDone(t);
    const link = taskLink(t);
    return `<div class="task ${d ? 'done' : ''}">
      ${t.kind === 'exam' ? '<span style="width:22px;text-align:center">🎯</span>' : `<input type="checkbox" data-tick="${esc(t.key)}" ${d ? 'checked' : ''} aria-label="Mark done">`}
      <div class="grow"><div class="row between"><span class="t-kind k-${t.kind}">${KIND[t.kind]}${t.min ? ' · ' + fmtMin(t.min) + (t.min >= 20 ? ' · 🍅×' + Math.max(1, Math.round(t.min / 30)) : '') : ''}</span>${timeLabel ? `<span class="t-time">${timeLabel}</span>` : ''}</div>
      <div class="t-title">${taskTitle(t)}</div></div>
      ${link ? `<a class="btn sm ghost" href="${link}">Open</a>` : ''}
    </div>`;
  }
  function bindTicks(root, onChange) {
    $$('[data-tick]', root).forEach(cb => cb.addEventListener('change', () => {
      const key = cb.dataset.tick;
      const t = allTasks().find(x => x.key === key);
      S.ticks[key] = cb.checked ? 1 : 0;
      if (t && t.kind === 'learn') t.topics.forEach(id => { if (cb.checked) S.done[id] = 1; else delete S.done[id]; });
      if (cb.checked) markActive();
      save(); onChange ? onChange() : route();
    }));
  }
  const allTasks = () => plan().days.flatMap(d => d.tasks);
  function addMin(hhmm, m) { const [h, mi] = hhmm.split(':').map(Number); const t = h * 60 + mi + m; return String(Math.floor(t / 60) % 24).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); }
  function timeSlots(tasks, start) { // breaks of 10 min between blocks, 15 min every 2 hours
    let cur = start || '09:00', sinceBreak = 0;
    return tasks.map(t => {
      if (t.kind === 'exam' || !t.min) return '';
      const s = cur; cur = addMin(cur, t.min); sinceBreak += t.min;
      const label = s + '–' + cur;
      cur = addMin(cur, sinceBreak >= 120 ? 15 : 10); if (sinceBreak >= 120) sinceBreak = 0;
      return label;
    });
  }

  // ---------- router ----------
  const routes = {};
  function route() {
    const h = location.hash.slice(2) || 'today';
    const [path, qs] = h.split('?');
    const parts = path.split('/');
    const q = Object.fromEntries(new URLSearchParams(qs || ''));
    document.body.classList.remove('focus');
    if (!S.profile && parts[0] !== 'setup' && parts[0] !== 'more') { location.replace('#/setup'); return; }
    fixTrack();
    const need = parts[0] === 'topic' && T[parts[1]] ? [T[parts[1]].unit] : parts[0] === 'unit' ? [parts[1]]
      : parts[0] === 'revise' && ['dg', 'flash', 'mist'].includes(q.tab) ? (q.units ? q.units.split(',') : trackUnits()) : [];
    if (need.some(u => U[u] && XL[u] !== 'done')) {
      renderChrome(parts[0]); view.innerHTML = '<p class="empty">Loading lesson…</p>';
      loadX(need).then(() => route()); return;
    }
    renderChrome(parts[0]);
    const fn = routes[parts[0]] || routes.today;
    if (parts[0] !== 'mock') stopTimer();
    view.innerHTML = fn(parts.slice(1), q) || '';
    if (fn.after) fn.after(parts.slice(1), q);
    applyFocusShell();
    if (!routes._keepScroll) window.scrollTo(0, 0);
    routes._keepScroll = false;
  }
  function rerender() { routes._keepScroll = true; route(); }
  window.addEventListener('hashchange', route);

  function renderChrome(r) {
    const sel = $('#trackSel');
    const opts = trackOptions();
    sel.innerHTML = opts.map(([v, n]) => `<option value="${v}" ${v === S.track ? 'selected' : ''}>${esc(n)}</option>`).join('');
    sel.hidden = opts.length < 2;
    $('#langBtn').textContent = S.lang === 'en' ? 'English' : S.lang === 'hi' ? 'हिन्दी' : 'EN + हिं';
    const map = { topic: 'learn', unit: 'learn', quiz: 'practice', write: 'practice', mock: 'practice', setup: 'more', help: 'more', focus: 'today' };
    const active = map[r] || r;
    $$('#dock a').forEach(a => { if (a.dataset.r === active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    $$('[data-ui]').forEach(s => { s.textContent = ui(s.dataset.ui); });
    document.documentElement.dataset.theme = S.theme || '';
    document.documentElement.dataset.size = S.size || 'm';
    document.documentElement.lang = S.lang === 'hi' ? 'hi' : 'en';
  }
  $('#trackSel').addEventListener('change', e => { S.track = e.target.value; save(); route(); toast('Showing: ' + e.target.selectedOptions[0].textContent); });
  $('#langBtn').addEventListener('click', () => { S.lang = S.lang === 'both' ? 'en' : S.lang === 'en' ? 'hi' : 'both'; save(); rerender(); });

  // ---------- SETUP ----------
  const MSC_PRESETS = [
    ['Geomorphology', ['g1']], ['Climatology', ['g2']], ['Oceanography', ['g3']], ['Environmental Geography', ['g4']],
    ['Population & Settlement Geography', ['g5']], ['Economic Geography & Regional Planning', ['g6']], ['Social, Cultural & Political Geography', ['g7']],
    ['Geographical Thought', ['g8']], ['Remote Sensing, GIS & Quantitative Techniques', ['g9']], ['Geography of India', ['g10']]
  ];
  let draft = null;
  function newDraft() {
    const p = S.profile ? JSON.parse(JSON.stringify(S.profile)) : {
      name: '', background: 'BA Geography (Hons), B.Ed; pursuing MSc Geography (IGNOU)',
      net: { on: true, name: 'UGC NET — Geography', date: '2026-12-17', shift: '2', paper1: true },
      msc: { on: true, course: 'MSc Geography', university: 'IGNOU', papers: [] },
      hours: 8, weekendHours: 8, start: '09:00', conf: {}, lang: 'both', goal: 'qualify', prefilled: true
    };
    p.conf = p.conf || {};
    p.msc.papers = p.msc.papers || [];
    return p;
  }
  routes.setup = () => {
    draft = draft || newDraft();
    const p = draft;
    const confRow = id => { const u = U[id]; if (!u) return ''; const v = p.conf[id] || 'ok';
      return `<div class="row between" style="padding:4px 0;border-top:1px solid var(--line)"><span class="small grow">${esc(u.code)} · ${L1(u.title)}</span>
      <span class="seg" data-conf="${id}">${['weak', 'ok', 'strong'].map(k => `<button type="button" aria-pressed="${v === k}" data-v="${k}">${k === 'weak' ? 'Weak' : k === 'ok' ? 'OK' : 'Strong'}</button>`).join('')}</span></div>`; };
    const coverRow = id => { const u = U[id]; if (!u) return '';
      const n = u.topics.filter(t => S.done[t.id]).length;
      return `<details><summary class="small" style="cursor:pointer;padding:5px 0">${esc(u.code)} · ${L1(u.title)} <span class="muted">(${n}/${u.topics.length} done)</span></summary>
      <div class="stack" style="padding:6px 0 8px 6px">${u.topics.map(t => `<label class="check small"><input type="checkbox" data-cover="${t.id}" ${S.done[t.id] ? 'checked' : ''}>${L1(t.title)}</label>`).join('')}</div></details>`; };
    const paperRow = (x, i) => `<div class="card tight stack" data-paper="${i}">
        <div class="row"><input type="text" value="${esc(x.name)}" data-pf="name" placeholder="Paper name / course code" class="grow" style="flex:1"><button type="button" class="btn sm danger" data-delpaper="${i}">Remove</button></div>
        <div class="grid2"><label class="f">Exam date<input type="date" value="${esc(x.date || '')}" data-pf="date"></label><label class="f">Time (optional)<input type="text" value="${esc(x.time || '')}" data-pf="time" placeholder="e.g. 10:00–13:00"></label></div>
        <div class="small muted">Which units does this paper cover?</div>
        <div class="row">${GEO.map(id => `<label class="pill" style="cursor:pointer;background:${(x.units || []).includes(id) ? 'var(--brand)' : 'var(--brand-soft)'};color:${(x.units || []).includes(id) ? '#fff' : 'var(--brand)'}"><input type="checkbox" hidden data-pu="${id}" ${(x.units || []).includes(id) ? 'checked' : ''}>${esc(U[id] ? U[id].title.en : id)}</label>`).join('')}</div>
      </div>`;
    return `
    <div class="stack">
      <span class="eyebrow">Set up · सेटअप</span>
      <h1>Let's build your study plan</h1>
      <p class="muted">Answer once; you can change anything later from <b>More → Edit setup</b>. Everything stays on this phone.</p>
      ${p.prefilled ? '<div class="banner info small">Some fields are pre-filled from your earlier preparation chat (UGC NET Geography on 17 Dec 2026, Shift II; MSc Geography at IGNOU). Please check them.</div>' : ''}
    </div>
    <form id="setupForm" class="stack-l" autocomplete="off">
      <fieldset><legend>About you</legend>
        <label class="f">Your name<input type="text" name="name" value="${esc(p.name)}" placeholder="Name"></label>
        <label class="f">Your background<small>Degrees, what you have already studied</small><input type="text" name="background" value="${esc(p.background)}"></label>
        <label class="f">Language for notes
          <select name="lang"><option value="both" ${p.lang === 'both' ? 'selected' : ''}>English + हिन्दी together</option><option value="en" ${p.lang === 'en' ? 'selected' : ''}>English</option><option value="hi" ${p.lang === 'hi' ? 'selected' : ''}>हिन्दी</option></select></label>
      </fieldset>

      <fieldset><legend>Exam 1 — UGC NET / SET (objective)</legend>
        <label class="check"><input type="checkbox" name="net_on" ${p.net.on ? 'checked' : ''}>I am preparing for UGC NET (Geography)</label>
        <div class="stack" id="netBox" ${p.net.on ? '' : 'hidden'}>
          <label class="f">Exam name<input type="text" name="net_name" value="${esc(p.net.name)}"></label>
          <div class="grid2">
            <label class="f">Exam date<input type="date" name="net_date" value="${esc(p.net.date)}"></label>
            <label class="f">Shift<select name="net_shift"><option value="1" ${p.net.shift === '1' ? 'selected' : ''}>Shift I (9 AM–12 PM)</option><option value="2" ${p.net.shift === '2' ? 'selected' : ''}>Shift II (3 PM–6 PM)</option><option value="" ${!p.net.shift ? 'selected' : ''}>Not known yet</option></select></label>
          </div>
          <label class="check"><input type="checkbox" name="net_p1" ${p.net.paper1 ? 'checked' : ''}>Include Paper 1 (Teaching & Research Aptitude)</label>
        </div>
      </fieldset>

      <fieldset><legend>Exam 2 — MSc / university (descriptive)</legend>
        <label class="check"><input type="checkbox" name="msc_on" ${p.msc.on ? 'checked' : ''}>I also have MSc / semester exams</label>
        <div class="stack" id="mscBox" ${p.msc.on ? '' : 'hidden'}>
          <div class="grid2">
            <label class="f">Course<input type="text" name="msc_course" value="${esc(p.msc.course)}"></label>
            <label class="f">University<input type="text" name="msc_uni" value="${esc(p.msc.university)}"></label>
          </div>
          <div class="small muted">Add each paper with its exam date (from your date sheet / hall ticket). Tap a quick-add or type your own course code.</div>
          <div id="papers" class="stack">${p.msc.papers.map(paperRow).join('') || '<div class="small muted">No papers added yet — the plan will cover only NET until you add them.</div>'}</div>
          <div class="row">${MSC_PRESETS.map((x, i) => `<button type="button" class="chip" data-preset="${i}">+ ${esc(x[0])}</button>`).join('')}<button type="button" class="chip" data-preset="-1">+ Other paper</button></div>
        </div>
      </fieldset>

      <fieldset><legend>Your time</legend>
        <div class="grid2">
          <label class="f">Study hours on weekdays<input type="number" name="hours" min="1" max="16" step="0.5" value="${esc(p.hours)}"></label>
          <label class="f">Study hours on weekends<input type="number" name="weekendHours" min="1" max="16" step="0.5" value="${esc(p.weekendHours)}"></label>
        </div>
        <label class="f">Usual start time<small>Used to suggest time slots for each block</small><input type="time" name="start" value="${esc(p.start)}"></label>
      </fieldset>

      <fieldset><legend>How strong are you in each unit?</legend>
        <p class="small muted">Weak units get more time; strong ones less.</p>
        <div><div class="eyebrow">Geography</div>${GEO.map(confRow).join('')}</div>
        <div id="p1conf" ${p.net.on && p.net.paper1 ? '' : 'hidden'}><div class="eyebrow" style="margin-top:8px">NET Paper 1</div>${GP1.map(confRow).join('')}</div>
      </fieldset>

      <fieldset><legend>Already covered</legend>
        <p class="small muted">Tick topics you have finished so the plan skips them (e.g. Geomorphology part 1 — plate tectonics, isostasy, Davis vs Penck).</p>
        ${GEO.map(coverRow).join('')}
        <div ${p.net.on && p.net.paper1 ? '' : 'hidden'}>${GP1.map(coverRow).join('')}</div>
      </fieldset>

      <button class="btn full" type="submit">Build my plan →</button>
    </form>`;
  };
  routes.setup.after = () => {
    const f = $('#setupForm');
    const read = () => {
      const p = draft, v = n => f.elements[n];
      p.name = v('name').value.trim(); p.background = v('background').value.trim(); p.lang = v('lang').value;
      p.net.on = v('net_on').checked; p.net.name = v('net_name').value.trim() || 'UGC NET'; p.net.date = v('net_date').value; p.net.shift = v('net_shift').value; p.net.paper1 = v('net_p1').checked;
      p.msc.on = v('msc_on').checked; p.msc.course = v('msc_course').value.trim() || 'MSc Geography'; p.msc.university = v('msc_uni').value.trim();
      p.hours = Number(v('hours').value) || 4; p.weekendHours = Number(v('weekendHours').value) || p.hours; p.start = v('start').value || '09:00';
      $$('[data-paper]', f).forEach(box => { const x = p.msc.papers[Number(box.dataset.paper)]; if (!x) return;
        x.name = $('[data-pf=name]', box).value.trim(); x.date = $('[data-pf=date]', box).value; x.time = $('[data-pf=time]', box).value.trim();
        x.units = $$('[data-pu]', box).filter(c => c.checked).map(c => c.dataset.pu); });
    };
    f.addEventListener('change', e => {
      if (e.target.name === 'net_on' || e.target.name === 'msc_on' || e.target.name === 'net_p1' || e.target.dataset.pu) { read(); rerender(); }
    });
    f.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.v) { const id = b.closest('[data-conf]').dataset.conf; draft.conf[id] = b.dataset.v; $$('button', b.parentNode).forEach(x => x.setAttribute('aria-pressed', x === b)); }
      if (b.dataset.preset) { read(); const pr = MSC_PRESETS[Number(b.dataset.preset)]; draft.msc.papers.push({ name: pr ? pr[0] : '', date: '', time: '', units: pr ? pr[1].slice() : [] }); rerender(); }
      if (b.dataset.delpaper) { read(); draft.msc.papers.splice(Number(b.dataset.delpaper), 1); rerender(); }
    });
    f.addEventListener('submit', e => {
      e.preventDefault(); read();
      const p = draft;
      if (!p.net.on && !p.msc.on) { toast('Choose at least one exam'); return; }
      if (p.net.on && !p.net.date) { toast('Add the NET exam date'); return; }
      if (p.msc.on && p.msc.papers.some(x => !x.date || !x.units.length)) { toast('Each MSc paper needs a date and at least one unit'); return; }
      if (!p.net.on && !p.msc.papers.length) { toast('Add at least one MSc paper'); return; }
      $$('[data-cover]', f).forEach(c => { if (c.checked) S.done[c.dataset.cover] = 1; else delete S.done[c.dataset.cover]; });
      delete p.prefilled;
      S.profile = p; S.lang = p.lang; S.plans = {};
      S.track = p.net.on && p.msc.on && p.msc.papers.length ? 'both' : p.net.on ? 'net' : 'msc';
      draft = null; markActive(); save();
      buildPlan(S.track, false);
      location.hash = '#/today'; toast('Plan ready');
    });
  };

  // ---------- TODAY ----------
  routes.today = () => {
    const pl = plan(), today = todayISO();
    const p = S.profile;
    const evs = pl.events;
    const day = pl.days.find(d => d.date === today);
    const tomorrow = pl.days.find(d => d.date === P.addDays(today, 1));
    const missed = pl.days.filter(d => d.date < today).flatMap(d => d.tasks).filter(t => t.kind !== 'exam' && !taskDone(t));
    const units = trackUnits();
    const tTotal = units.reduce((s, id) => s + U[id].topics.length, 0);
    const tDone = units.reduce((s, id) => s + U[id].topics.filter(t => S.done[t.id]).length, 0);
    const att = Object.entries(S.att).filter(([id]) => QID[id] && units.includes(QID[id].unit));
    const right = att.filter(([, a]) => a.ok).length;
    let streak = 0; for (let d = today; S.act[d]; d = P.addDays(d, -1)) streak++;
    const slots = day ? timeSlots(day.tasks, p.start) : [];
    const dayMin = day ? day.tasks.reduce((s, t) => s + (t.min || 0), 0) : 0;
    const doneCount = day ? day.tasks.filter(t => t.kind !== 'exam' && taskDone(t)).length : 0;
    const nTasks = day ? day.tasks.filter(t => t.kind !== 'exam').length : 0;
    const weak = weakUnits().slice(0, 3);
    const next = nextTopic();
    return `
      <div class="stack">
        <span class="eyebrow">${fmtDate(today, { weekday: 'long', day: 'numeric', month: 'long' })}</span>
        <h1>${p.name ? 'Hi ' + esc(p.name.split(' ')[0]) + ' 👋' : 'Your day'}</h1>
      </div>
      <div class="row">${evs.length ? evs.map(e => { const n = P.diffDays(today, e.date); return `<div class="count ${e.track}"><span class="tiny muted">${esc(e.name)}</span><b>${n === 0 ? 'Today' : n + (n === 1 ? ' day' : ' days')}</b><span class="tiny muted">${fmtDate(e.date)}${e.time ? ' · ' + esc(e.time) : ''}</span></div>`; }).join('') : '<div class="banner">No upcoming exam dates in this plan. <a href="#/setup">Add dates</a>.</div>'}</div>
      ${missed.length ? `<div class="banner row between"><span class="small"><b>${missed.length} task${missed.length > 1 ? 's' : ''}</b> from earlier days are not ticked. Rebuild the plan from today so nothing is lost?</span><button class="btn sm" id="replan">Replan</button></div>` : ''}
      ${next ? `<a class="card row" href="#/topic/${next.id}" style="text-decoration:none;color:inherit;border-color:var(--brand)"><div class="grow"><div class="eyebrow">▶ Continue studying</div><b>${L1(next.title)}</b><div class="small muted">${esc(U[next.unit].code)} · ${L1(U[next.unit].title)}</div></div><span class="btn sm">Start</span></a>` : ''}
      ${pl.notes.map(n => `<details class="banner small"><summary style="cursor:pointer"><b>⚡ Short on time</b> — the plan focuses on high-priority units. <span class="linkish">Why?</span></summary><div style="margin-top:6px">${L(n)}</div></details>`).join('')}
      ${!S.guideSeen ? `<section class="card stack" style="border-color:var(--brand)"><div class="row between"><h3>👋 New here? How Saathi works</h3><button class="linkish small" id="gclose">Got it ✕</button></div>${guideList()}</section>` : ''}
      ${(() => { const d = S.pomo[todayISO()] || { n: 0, min: 0 }; return focusing() ? `<a class="card row" href="#/focus" style="text-decoration:none;color:inherit;border-color:var(--bad)"><span style="font-size:1.6rem">🍅</span><div class="grow"><b>Focus session running</b><div class="small muted">${d.n} pomodoro${d.n === 1 ? '' : 's'} today · tap for the timer</div></div></a>`
        : `<section class="card row"><span style="font-size:1.6rem">🍅</span><div class="grow"><b>Focus mode</b><div class="small muted">${d.n ? `${d.n} pomodoro${d.n === 1 ? '' : 's'} · ${fmtMin(d.min)} focused today` : 'Silence the phone, start a 25-minute timer, study one thing.'}</div></div><a class="btn sm" href="#/focus">Start</a></section>`; })()}
      <section class="card">
        <div class="row between"><h2>Today's plan</h2><span class="small muted">${nTasks ? doneCount + '/' + nTasks + ' done · ' + fmtMin(dayMin) : ''}</span></div>
        ${day && day.tasks.length ? `<div style="margin-top:6px">${day.tasks.map((t, i) => taskRow(t, slots[i])).join('')}</div>` : '<p class="empty">Nothing scheduled today. Use the time for revision or a practice set.</p>'}
        ${day && day.exam ? examDayTips() : ''}
      </section>
      ${tomorrow && tomorrow.tasks.length ? `<details class="card"><summary style="cursor:pointer"><b>Tomorrow</b> <span class="muted small">· ${fmtDate(tomorrow.date)}</span></summary><div style="margin-top:6px">${tomorrow.tasks.map(t => taskRow(t, '')).join('')}</div></details>` : ''}
      <section class="card row" style="gap:16px">
        <div class="ring" style="--p:${pct(tDone, tTotal)}"><span>${pct(tDone, tTotal)}%</span></div>
        <div class="grow stack" style="gap:4px">
          <div class="small"><b>${tDone}/${tTotal}</b> topics done</div>
          <div class="small"><b>${att.length}</b> MCQs tried · <b>${pct(right, att.length)}%</b> correct</div>
          <div class="small"><b>${streak}</b> day streak · <b>${S.mocks.length}</b> mock${S.mocks.length === 1 ? '' : 's'}</div>
        </div>
      </section>
      ${weak.length ? `<section class="card"><h3>Weak areas</h3><div class="list" style="margin-top:8px">${weak.map(w => `<a class="item" href="#/quiz?unit=${w.id}&mode=wrong"><span class="n" style="background:var(--bad-soft);color:var(--bad)">${w.acc}%</span><span class="grow small">${esc(U[w.id].code)} · ${L1(U[w.id].title)}<br><span class="muted">${w.n} answered — redo wrong ones</span></span></a>`).join('')}</div></section>` : ''}
    `;
  };
  routes.today.after = () => {
    bindTicks(view);
    const r = $('#replan'); if (r) r.addEventListener('click', () => { buildPlan(S.track, true); toast('Plan rebuilt from today'); route(); });
    const g = $('#gclose'); if (g) g.addEventListener('click', () => { S.guideSeen = 1; save(); rerender(); });
  };
  function examDayTips() {
    return `<div class="box asked small" style="margin-top:10px"><b>Exam day checklist</b><ul>
      <li>Admit card (printed) + original photo ID; check the reporting time printed on the admit card.</li>
      <li>Reach early; no new topics today — only tricks and tables.</li>
      <li>No negative marking in UGC NET: attempt every question. Do Paper 1 fast (≈50 min), keep the most time for Paper 2.</li>
      <li>Mark doubtful questions for review and come back; never leave any blank.</li></ul></div>`;
  }
  function nextTopic() {
    const pl = plan(), today = todayISO();
    for (const d of pl.days) { if (d.date < today) continue; for (const t of d.tasks) if (t.kind === 'learn') { const id = t.topics.find(x => !S.done[x]); if (id) return T[id]; } }
    for (const id of trackUnits()) { const t = U[id].topics.find(x => !S.done[x.id]); if (t) return t; }
    return null;
  }
  function weakUnits() {
    const by = {};
    for (const [id, a] of Object.entries(S.att)) { const q = QID[id]; if (!q) continue; const b = by[q.unit] = by[q.unit] || { n: 0, ok: 0 }; b.n++; if (a.ok) b.ok++; }
    const units = trackUnits();
    return Object.entries(by).filter(([id, b]) => units.includes(id) && b.n >= 4).map(([id, b]) => ({ id, n: b.n, acc: pct(b.ok, b.n) })).filter(x => x.acc < 70).sort((a, b) => a.acc - b.acc);
  }

  // ---------- PLAN ----------
  routes.plan = () => {
    const pl = plan(), today = todayISO();
    const total = pl.days.flatMap(d => d.tasks).filter(t => t.kind !== 'exam');
    const done = total.filter(taskDone).length;
    return `
      <div class="stack"><span class="eyebrow">Day-wise plan</span><h1>Your plan</h1>
        <p class="small muted">Built ${pl.built ? fmtDate(pl.built) : ''} for <b>${esc(trackOptions().find(x => x[0] === S.track)?.[1] || '')}</b> · ${S.profile.hours} h on weekdays, ${S.profile.weekendHours} h on weekends. ${done}/${total.length} tasks done.</p>
        <div class="bar-p"><i style="width:${pct(done, total.length)}%"></i></div>
        <div class="row"><button class="btn sm" id="replan">Replan from today</button><a class="btn sm ghost" href="#/setup">Change dates / hours</a><button class="btn sm ghost" onclick="print()">Print</button></div>
      </div>
      ${pl.notes.map(n => `<details class="banner small"><summary style="cursor:pointer"><b>⚡ Short on time</b> — tap to see how the plan handles it</summary><div style="margin-top:6px">${L(n)}</div></details>`).join('')}
      ${S.track === 'both' ? '<div class="banner info small">Combined plan: the exam that comes first gets the days before it. A topic learnt for one exam is not repeated for the other — it comes back in revision. Switch to one exam from the menu at the top.</div>' : ''}
      ${pl.days.map(d => {
        const isT = d.date === today, past = d.date < today;
        const slots = timeSlots(d.tasks, S.profile.start);
        const m = d.tasks.reduce((s, t) => s + (t.min || 0), 0);
        const ok = d.tasks.filter(t => t.kind !== 'exam').every(taskDone);
        return `<details class="card day ${isT ? 'today' : ''} ${past ? 'past' : ''}" id="d${d.date}" ${isT || (!past && P.diffDays(today, d.date) < 2) ? 'open' : ''}>
          <summary><span><b>${fmtDate(d.date)}</b>${isT ? ' <span class="pill">Today</span>' : ''}${d.exam ? ' <span class="pill bad">Exam</span>' : ''}</span><span class="small muted">${ok && d.tasks.length ? '✓ ' : ''}${fmtMin(m)}</span></summary>
          <div style="margin-top:6px">${d.tasks.map((t, i) => taskRow(t, slots[i])).join('') || '<p class="small muted">Rest / buffer day</p>'}</div>
        </details>`;
      }).join('')}`;
  };
  routes.plan.after = () => {
    bindTicks(view, rerender);
    $('#replan').addEventListener('click', () => { buildPlan(S.track, true); toast('Plan rebuilt from today'); rerender(); });
    const t = document.getElementById('d' + todayISO()); if (t) setTimeout(() => t.scrollIntoView({ block: 'start' }), 50);
  };

  // ---------- LEARN ----------
  routes.learn = (a, q) => {
    const units = trackUnits();
    const papers = [2, 1].filter(pp => units.some(id => U[id].paper === pp));
    const tab = Number(q.p) || papers[0] || 2;
    const list = units.filter(id => U[id].paper === tab);
    return `
      <div class="stack"><span class="eyebrow">Course</span><h1>Learn</h1>
        <input type="text" id="search" placeholder="Search topics, terms, authors… (e.g. Christaller, isostasy)" aria-label="Search">
        <div id="results" class="list"></div>
        ${papers.length > 1 ? `<div class="tabs">${papers.map(pp => `<button aria-pressed="${pp === tab}" data-tab="${pp}">${pp === 2 ? 'Geography (Paper 2 / MSc)' : 'NET Paper 1'}</button>`).join('')}</div>` : ''}
      </div>
      <div class="list">${list.map(id => {
        const u = U[id], n = u.topics.filter(t => S.done[t.id]).length;
        return `<a class="item ${n === u.topics.length ? 'done' : ''}" href="#/unit/${id}"><span class="n">${esc(u.code.replace('Unit ', ''))}</span>
          <span class="grow"><b>${L1(u.title)}</b><span class="row small muted" style="margin-top:3px">${tierPill(u)} ${wt(u.weight)} · ${n}/${u.topics.length} topics</span>
          <span class="bar-p" style="margin-top:6px;display:block"><i style="width:${pct(n, u.topics.length)}%"></i></span></span></a>`;
      }).join('') || '<p class="empty">Content is loading or missing.</p>'}</div>
      <section class="card stack"><h3>Where to study from</h3>
        <ul class="small">
          <li><b>Notes here</b> are your first pass — short and exam-focused. Each unit lists the standard books to check for depth.</li>
          ${showNet() ? '<li><b>UGC NET previous papers & official syllabus:</b> <a href="https://ugcnet.nta.ac.in" target="_blank" rel="noopener">ugcnet.nta.ac.in</a> — solve at least one past paper under time.</li>' : ''}
          ${showMsc() ? `<li><b>MSc course material:</b> your university's study blocks${/ignou/i.test(S.profile.msc.university || '') ? ' (IGNOU: <a href="https://egyankosh.ac.in" target="_blank" rel="noopener">eGyanKosh</a>)' : ''} and its previous year question papers — descriptive answers should follow their headings.</li>` : ''}
          <li><b>NCERT</b> Class XI–XII Geography for clean basics and diagrams (free at ncert.nic.in).</li>
        </ul></section>`;
  };
  routes.learn.after = () => {
    $$('[data-tab]').forEach(b => b.addEventListener('click', () => { location.hash = '#/learn?p=' + b.dataset.tab; }));
    const s = $('#search'), r = $('#results');
    s.addEventListener('input', () => {
      const k = s.value.trim().toLowerCase();
      if (k.length < 3) { r.innerHTML = ''; return; }
      const units = trackUnits();
      const hits = [];
      units.forEach(id => U[id].topics.forEach(t => {
        const hay = [t.title.en, t.title.hi, t.concept && t.concept.en, t.concept && t.concept.hi, (t.keyPoints || []).map(x => x.en + ' ' + x.hi).join(' '), t.table ? JSON.stringify(t.table) : ''].join(' ').toLowerCase();
        if (hay.includes(k)) hits.push(t);
      }));
      r.innerHTML = hits.slice(0, 12).map(t => `<a class="item" href="#/topic/${t.id}"><span class="grow small"><b>${L1(t.title)}</b><br><span class="muted">${esc(U[t.unit].code)} · ${L1(U[t.unit].title)}</span></span></a>`).join('') || '<p class="small muted">No match.</p>';
    });
  };

  // ---------- levels ----------
  const LV = { 1: ['Basic', 'बुनियादी', 'lv1'], 2: ['Core', 'मुख्य', 'lv2'], 3: ['Advanced', 'उन्नत', 'lv3'] };
  const lvName = n => LV[n] ? (S.lang === 'hi' ? LV[n][1] : LV[n][0]) : '';
  const lvPill = n => LV[n] ? `<span class="pill ${LV[n][2]}">${'●'.repeat(n)}${'○'.repeat(3 - n)} ${lvName(n)}</span>` : '';
  const topicLevel = t => (t.x && t.x.level) || 2;
  const topicMin = t => (t.x && t.x.minutes) || Math.round((U[t.unit].hours || 3) * 60 / U[t.unit].topics.length);

  routes.unit = ([id]) => {
    const u = U[id]; if (!u) return '<p class="empty">Unit not found.</p>';
    const n = u.topics.filter(t => S.done[t.id]).length;
    const qn = (QU[id] || []).length;
    const groups = [1, 2, 3].map(l => [l, u.topics.filter(t => topicLevel(t) === l)]).filter(g => g[1].length);
    const hint = { 1: ['Start here — the foundation', 'यहाँ से शुरू करें — आधार'], 2: ['Core — most exam questions come from here', 'मुख्य — अधिकतर प्रश्न यहीं से'], 3: ['Advanced — depth and tricky points', 'उन्नत — गहराई और कठिन बिंदु'] };
    return `
      <div class="stack"><a href="#/learn?p=${u.paper}" class="small">← ${paperName(u)} units</a>
        <span class="eyebrow">${esc(u.code)} · ${paperName(u)}</span><h1>${L1(u.title)}</h1>
        <div class="row small">${tierPill(u)} <span class="muted">${wt(u.weight)} · about ${u.hours} h · ${n}/${u.topics.length} done</span></div>
        <div class="bar-p"><i style="width:${pct(n, u.topics.length)}%"></i></div>
      </div>
      <details class="card"><summary style="cursor:pointer"><b>ℹ️ About this unit & books</b></summary><div class="stack" style="margin-top:8px"><div>${L(u.overview)}</div>
        ${u.sources && u.sources.length ? `<div class="small muted"><b>Read more in:</b> ${u.sources.map(esc).join(' · ')}</div>` : ''}</div></details>
      <div class="banner info small">📘 Go level by level: finish <b>Basic</b> topics first, then <b>Core</b>, then <b>Advanced</b>. Each topic is a short lesson: Understand → Diagrams → Remember → Check.</div>
      ${groups.map(([l, ts]) => `<section class="stack"><div class="row between"><h3>${lvPill(l)}</h3><span class="small muted">${S.lang === 'hi' ? hint[l][1] : hint[l][0]}</span></div>
        <div class="list">${ts.map(t => `<a class="item ${S.done[t.id] ? 'done' : ''}" href="#/topic/${t.id}"><span class="n">${S.done[t.id] ? '✓' : t.idx + 1}</span><span class="grow"><b>${L1(t.title)}</b><span class="small muted" style="display:block;margin-top:2px">⏱ ${topicMin(t)} min${t.dg && t.dg.length ? ' · 🖼 ' + t.dg.length + ' diagram' + (t.dg.length > 1 ? 's' : '') : ''}${(QT[t.id] || []).length ? ' · ✎ ' + QT[t.id].length + ' MCQs' : ''}</span></span>${S.bm[t.id] ? '<span style="color:#E3A008">★</span>' : ''}</a>`).join('')}</div></section>`).join('')}
      <div class="row">
        ${qn ? `<a class="btn" href="#/quiz?unit=${id}">Practice ${qn} MCQs</a>` : ''}
        ${u.descriptive && u.descriptive.length ? `<a class="btn ghost" href="#/write?unit=${id}">Long-answer questions</a>` : ''}
        <a class="btn ghost" href="#/revise?units=${id}">Quick revision</a>
      </div>`;
  };

  function mindmap(node) {
    if (!node) return '';
    const li = n => `<li><span>${esc(n.label)}</span>${n.children && n.children.length ? '<ul>' + n.children.map(li).join('') + '</ul>' : ''}</li>`;
    return `<div class="mm"><ul>${li(node)}</ul></div>`;
  }
  function table(tb) {
    if (!tb || !tb.rows) return '';
    return `${tb.title ? `<div class="small"><b>${esc(tb.title)}</b></div>` : ''}<div class="scrollx"><table>${tb.head ? '<thead><tr>' + tb.head.map(h => `<th>${esc(h)}</th>`).join('') + '</tr></thead>' : ''}<tbody>${tb.rows.map(r => '<tr>' + r.map(c => `<td>${esc(c)}</td>`).join('') + '</tr>').join('')}</tbody></table></div>`;
  }
  function figure(d, n, tid) {
    return `<figure class="fig card"><figcaption class="row between"><b>Diagram ${n}: ${L1(d.title)}</b><button class="chip" data-zoom="${tid}|${n - 1}" aria-label="Enlarge">⤢ Zoom</button></figcaption>
      <div class="fig-svg" data-zoom="${tid}|${n - 1}">${d.svg}</div>
      ${d.caption ? `<div class="small fig-cap">${L(d.caption)}</div>` : ''}</figure>`;
  }
  function openZoom(key) {
    const [tid, k] = key.split('|'); const d = T[tid] && T[tid].dg && T[tid].dg[Number(k)]; if (!d) return;
    const o = document.createElement('div'); o.className = 'zoom'; o.innerHTML = `<div class="zoom-bar"><b class="grow">${L1(d.title)}</b><button class="chip" data-z="-">−</button><button class="chip" data-z="+">+</button><button class="chip" data-z="x">✕ Close</button></div><div class="zoom-body"><div class="zoom-in" style="width:100%">${d.svg}</div><div class="small fig-cap" style="padding:12px">${L(d.caption)}</div></div>`;
    document.body.appendChild(o); document.body.style.overflow = 'hidden';
    let w = 100; const inner = $('.zoom-in', o);
    o.addEventListener('click', e => { const z = e.target.dataset && e.target.dataset.z; if (!z) return; if (z === 'x') { o.remove(); document.body.style.overflow = ''; return; } w = Math.max(100, Math.min(400, w + (z === '+' ? 50 : -50))); inner.style.width = w + '%'; });
  }

  const STEPS = [['learn', '📖', 'Understand', 'समझें'], ['see', '🖼', 'Diagrams', 'चित्र'], ['remember', '🧠', 'Remember', 'याद करें'], ['check', '✅', 'Check', 'जाँचें'], ['write', '✍️', 'Write', 'लिखें']];
  routes.topic = ([id], q) => {
    const t = T[id]; if (!t) return '<p class="empty">Topic not found.</p>';
    const u = U[t.unit], x = t.x || {};
    const prev = u.topics[t.idx - 1], next = u.topics[t.idx + 1];
    const qn = (QT[id] || []).length;
    const dgs = t.dg || [];
    const steps = STEPS.filter(([k]) => k !== 'see' || dgs.length).filter(([k]) => k !== 'write' || (t.answer && showMsc()));
    const cur = steps.find(s => s[0] === q.s) ? q.s : 'learn';
    const ci = steps.findIndex(s => s[0] === cur);
    S.last = id; save();
    const go = k => `#/topic/${id}?s=${k}`;
    let body = '';
    if (cur === 'learn') {
      body = `${x.before ? `<div class="box asked"><b>👋 ${S.lang === 'hi' ? 'शुरू करने से पहले' : 'Before you start'}</b><div>${L(x.before)}</div></div>` : ''}
        ${x.goals && x.goals.length ? `<section class="card"><h3>🎯 ${S.lang === 'hi' ? 'इस पाठ के बाद आप…' : 'After this lesson you will be able to…'}</h3><ul class="kp">${x.goals.map(g => `<li>${L(g)}</li>`).join('')}</ul></section>` : ''}
        ${x.steps && x.steps.length ? x.steps.map((s, i) => `<section class="card lstep"><div class="row" style="gap:10px;align-items:flex-start"><span class="stepno">${i + 1}</span><div class="grow"><h3>${L1(s.title)}</h3><div class="lbody">${L(s.body)}</div></div></div></section>`).join('')
          : `<section class="card"><h3>📖 ${ui('concept')}</h3><div>${L(t.concept)}</div></section>`}
        ${x.steps && x.steps.length ? `<details class="card"><summary style="cursor:pointer"><b>📄 Short notes (summary)</b></summary><div style="margin-top:8px">${L(t.concept)}</div></details>` : ''}
        ${t.example ? `<section class="box ex"><h3>🌍 ${ui('example')}</h3><div>${L(t.example)}</div></section>` : ''}`;
    }
    if (cur === 'see') body = `<p class="small muted">Tap ⤢ Zoom to enlarge. Practise drawing each one in your notebook — diagrams fetch marks in descriptive answers.</p>` + dgs.map((d, i) => figure(d, i + 1, id)).join('');
    if (cur === 'remember') {
      body = `${t.keyPoints && t.keyPoints.length ? `<section class="card"><h3>✅ ${ui('kp')}</h3><ul class="kp">${t.keyPoints.map(k => `<li>${L(k)}</li>`).join('')}</ul></section>` : ''}
        ${t.table ? `<section class="card"><h3>📊 ${ui('table')}</h3>${table(t.table)}</section>` : ''}
        ${t.trick ? `<section class="box trick"><h3>💡 ${ui('trick')}</h3><div>${L(t.trick)}</div></section>` : ''}
        ${x.mistakes && x.mistakes.length ? `<section class="box bad-box"><h3>⚠️ ${S.lang === 'hi' ? 'आम गलतियाँ' : 'Common mistakes'}</h3><ul class="kp">${x.mistakes.map(m => `<li>${L(m)}</li>`).join('')}</ul></section>` : ''}
        ${t.mindmap ? `<section class="card"><h3>🧠 ${ui('mind')}</h3>${mindmap(t.mindmap)}</section>` : ''}`;
    }
    if (cur === 'check') {
      body = `${x.check && x.check.length ? `<section class="card stack"><h3>🃏 ${S.lang === 'hi' ? 'खुद को जाँचें' : 'Quick self-check'}</h3><p class="small muted">Answer in your head, then tap to see the answer.</p>
          ${x.check.map((c, i) => `<details class="flash"><summary><b>Q${i + 1}.</b> ${L(c.q)}</summary><div class="flash-a">${L(c.a)}</div></details>`).join('')}</section>` : ''}
        ${t.asked && showNet() ? `<section class="box asked"><h3>🎯 ${ui('asked')}</h3><div>${L(t.asked)}</div></section>` : ''}
        ${qn ? `<a class="btn full" href="#/quiz?topic=${id}">✎ Practice ${qn} MCQs on this topic</a>` : ''}
        <section class="card stack"><h3>📝 ${ui('notes')}</h3><textarea id="note" placeholder="Your own points, doubts, page numbers…">${esc(S.notes[id] || '')}</textarea></section>
        <button class="btn full ${S.done[id] ? '' : 'ghost'}" id="doneBtn" style="${S.done[id] ? 'background:var(--ok);border-color:var(--ok)' : ''}">${S.done[id] ? '✓ Topic done — tap to undo' : 'I understood this — mark topic done'}</button>`;
    }
    if (cur === 'write') body = `<section class="box ans"><h3>✍️ ${ui('answer')}</h3><div>${L(t.answer)}</div></section>
        ${dgs.length ? `<p class="small muted">Draw Diagram 1${dgs.length > 1 ? ' or 2' : ''} from the Diagrams step in your answer.</p>` : ''}
        <a class="btn ghost full" href="#/write?unit=${u.id}">More long-answer questions for this unit</a>`;
    const nextStep = steps[ci + 1];
    return `<article class="stack-l lesson">
      <div class="stack"><a href="#/unit/${u.id}" class="small">← ${esc(u.code)} · ${L1(u.title)}</a>
        <div class="row between" style="align-items:flex-start"><h1 class="grow">${L1(t.title)}</h1><button class="bm" id="bm" aria-pressed="${!!S.bm[id]}" aria-label="Bookmark">${S.bm[id] ? '★' : '☆'}</button></div>
        <div class="row small">${lvPill(topicLevel(t))}<span class="muted">⏱ ${topicMin(t)} min · Topic ${t.idx + 1} of ${u.topics.length}</span>${S.done[id] ? '<span class="pill ok">✓ Done</span>' : ''}
          ${focusing() ? '' : `<a class="chip" href="#/focus?topic=${id}">🍅 Focus</a>`}<span class="seg" id="langSeg" style="margin-left:auto">${[['en', 'EN'], ['hi', 'हिं'], ['both', 'Both']].map(([v, n]) => `<button aria-pressed="${S.lang === v}" data-l="${v}">${n}</button>`).join('')}</span></div>
      </div>
      <nav class="steps" aria-label="Lesson steps">${steps.map(([k, ic, en, hi], i) => `<a href="${go(k)}" class="${k === cur ? 'on' : ''} ${i < ci ? 'past' : ''}" ${k === cur ? 'aria-current="step"' : ''}><b>${ic}</b><span>${S.lang === 'hi' ? hi : en}${k === 'see' ? ' (' + dgs.length + ')' : ''}</span></a>`).join('')}</nav>
      ${body}
      <div class="stack">
        ${nextStep ? `<a class="btn full" href="${go(nextStep[0])}">Next: ${nextStep[1]} ${S.lang === 'hi' ? nextStep[3] : nextStep[2]} →</a>` : (next ? `<a class="btn full" href="#/topic/${next.id}">Next topic: ${L1(next.title).replace(/<span[^>]*>.*<\/span>/, '')} →</a>` : `<a class="btn full" href="#/quiz?unit=${u.id}">Unit MCQs →</a>`)}
        <div class="row between">${prev ? `<a class="btn sm ghost" href="#/topic/${prev.id}">← Previous topic</a>` : '<span></span>'}${next && nextStep ? `<a class="btn sm ghost" href="#/topic/${next.id}">Skip to next topic →</a>` : ''}</div>
      </div></article>`;
  };
  routes.topic.after = ([id]) => {
    $('#bm').addEventListener('click', e => { if (S.bm[id]) delete S.bm[id]; else S.bm[id] = 1; save(); e.currentTarget.setAttribute('aria-pressed', !!S.bm[id]); e.currentTarget.textContent = S.bm[id] ? '★' : '☆'; toast(S.bm[id] ? 'Bookmarked' : 'Bookmark removed'); });
    const db = $('#doneBtn'); if (db) db.addEventListener('click', () => { if (S.done[id]) delete S.done[id]; else { S.done[id] = 1; markActive(); } save(); toast(S.done[id] ? 'Topic done ✓' : 'Marked not done', true); rerender(); });
    const nt = $('#note'); if (nt) { let h; nt.addEventListener('input', e => { clearTimeout(h); h = setTimeout(() => { if (e.target.value.trim()) S.notes[id] = e.target.value; else delete S.notes[id]; save(); }, 400); }); }
    $$('#langSeg button').forEach(b => b.addEventListener('click', () => { S.lang = b.dataset.l; save(); rerender(); }));
    bindZoom(view);
  };
  function bindZoom(root) { $$('[data-zoom]', root).forEach(el => el.addEventListener('click', () => openZoom(el.dataset.zoom))); }

  // ---------- PRACTICE ----------
  routes.practice = () => {
    const units = trackUnits();
    const pool = qPool();
    const wrong = pool.filter(q => S.att[q.id] && !S.att[q.id].ok).length;
    const fresh = pool.filter(q => !S.att[q.id]).length;
    const bmq = pool.filter(q => S.bm[q.id]).length;
    return `
      <div class="stack"><span class="eyebrow">Practice</span><h1>Practice</h1><p class="small muted">${pool.length} MCQs in this track · each comes with an explanation in ${S.lang === 'en' ? 'English' : S.lang === 'hi' ? 'Hindi' : 'English and Hindi'}.</p></div>
      ${showNet() ? `<a class="card row" href="#/mock" style="text-decoration:none;color:inherit;border-color:var(--bad)"><div class="grow"><b>📝 Mock test</b><div class="small muted">Full exam simulation with timer, question palette and result by unit</div></div><span class="btn sm">Open</span></a>` : ''}
      <section class="card stack"><h3>Quick sets</h3>
        <div class="list">
          <div class="row" style="gap:6px">${[[1, 'Easy', 'start here'], [2, 'Medium', 'exam level'], [3, 'Hard', 'tricky ones']].map(([l, n, d]) => `<a class="item" style="flex:1;min-width:90px;padding:10px" href="#/quiz?lvl=${l}&n=20"><span class="grow small"><span class="pill lv${l}">${'●'.repeat(l)}${'○'.repeat(3 - l)}</span><br><b>${n}</b><br><span class="muted">${pool.filter(x => (QL[x.id] || 2) === l).length} · ${d}</span></span></a>`).join('')}</div>
          <a class="item" href="#/quiz?mode=fresh&n=20"><span class="n">20</span><span class="grow small"><b>New questions</b><br><span class="muted">${fresh} not tried yet</span></span></a>
          <a class="item" href="#/quiz?mode=pyq&n=20"><span class="n">PYQ</span><span class="grow small"><b>Exam-pattern questions</b><br><span class="muted">match the list, assertion–reason, sequence</span></span></a>
          <a class="item" href="#/quiz?mode=wrong"><span class="n" style="background:var(--bad-soft);color:var(--bad)">✗</span><span class="grow small"><b>Redo my wrong answers</b><br><span class="muted">${wrong} waiting</span></span></a>
          <a class="item" href="#/quiz?mode=bm"><span class="n" style="color:#E3A008">★</span><span class="grow small"><b>Bookmarked questions</b><br><span class="muted">${bmq} saved</span></span></a>
        </div></section>
      ${showMsc() ? `<a class="card row" href="#/write" style="text-decoration:none;color:inherit"><div class="grow"><b>✍️ Long-answer practice (MSc)</b><div class="small muted">Descriptive questions with model answer outlines; rate yourself</div></div><span class="btn sm ghost">Open</span></a>` : ''}
      <section class="card stack"><h3>By unit</h3>
        <div class="list">${units.map(id => { const qs = QU[id] || []; const tried = qs.filter(q => S.att[q.id]); const ok = tried.filter(q => S.att[q.id].ok).length;
          return `<a class="item" href="#/quiz?unit=${id}"><span class="n">${qs.length}</span><span class="grow small"><b>${esc(U[id].code)} · ${L1(U[id].title)}</b><br><span class="muted">${paperName(U[id])} · ${tried.length ? tried.length + ' tried · ' + pct(ok, tried.length) + '% correct' : 'not started'}</span></span></a>`; }).join('')}</div></section>`;
  };

  // quiz session lives in memory; attempts are saved as they happen
  let QZ = null;
  routes.quiz = (a, q) => {
    const sig = JSON.stringify(q);
    if (!QZ || QZ.sig !== sig) {
      let pool = qPool();
      let title = 'Practice set';
      if (q.unit) { pool = (QU[q.unit] || []).slice(); title = U[q.unit] ? U[q.unit].code + ' · ' + L1(U[q.unit].title) : title; }
      if (q.topic) { pool = (QT[q.topic] || []).slice(); title = T[q.topic] ? L1(T[q.topic].title) : title; }
      if (q.mode === 'wrong') { pool = pool.filter(x => S.att[x.id] && !S.att[x.id].ok); title = 'Redo wrong answers' + (q.unit ? ' — ' + title : ''); }
      if (q.mode === 'fresh') { pool = pool.filter(x => !S.att[x.id]); title = 'New questions'; }
      if (q.mode === 'pyq') { pool = pool.filter(x => x.kind === 'pyq'); title = 'Exam-pattern questions'; }
      if (q.mode === 'bm') { pool = pool.filter(x => S.bm[x.id]); title = 'Bookmarked questions'; }
      if (q.lvl) { pool = pool.filter(x => (QL[x.id] || 2) === Number(q.lvl)); title = (q.lvl === '1' ? 'Easy' : q.lvl === '2' ? 'Medium' : 'Hard') + ' questions'; }
      if (q.ids) { pool = q.ids.split(',').map(id => QID[id]).filter(Boolean); title = 'Retry'; }
      const list = (q.unit || q.topic) && !q.mode ? pool : shuffle(pool);
      QZ = { sig, title, list: list.slice(0, Number(q.n) || 200), i: 0, picked: {} };
    }
    if (!QZ.list.length) return `<div class="stack"><a href="#/practice" class="small">← Practice</a><h1>${QZ.title}</h1><p class="empty">No questions here yet.${q.mode === 'wrong' ? ' No wrong answers to redo — well done.' : ''}</p></div>`;
    if (QZ.i >= QZ.list.length) return quizSummary();
    const x = QZ.list[QZ.i], chosen = QZ.picked[x.id];
    const shown = chosen !== undefined;
    return `<div class="stack"><div class="row between"><a href="#/practice" class="small">← Practice</a><span class="small muted">${QZ.i + 1} / ${QZ.list.length}</span></div>
        <div class="bar-p"><i style="width:${pct(QZ.i, QZ.list.length)}%"></i></div>
        <div class="row between"><span class="eyebrow">${QZ.title}</span><span class="row" style="gap:4px">${QL[x.id] ? `<span class="pill lv${QL[x.id]}">${['', 'Easy', 'Medium', 'Hard'][QL[x.id]]}</span>` : ''}${x.kind === 'pyq' ? '<span class="pill">Exam pattern</span>' : '<span class="pill ok">Concept check</span>'}</span></div></div>
      <section class="card stack">
        <div class="row between" style="align-items:flex-start"><div class="qtext grow"><b>Q${QZ.i + 1}.</b> ${L(x.q)}</div><button class="bm" id="qbm" aria-pressed="${!!S.bm[x.id]}">${S.bm[x.id] ? '★' : '☆'}</button></div>
        <div class="stack">${x.options.map((o, k) => `<button class="opt ${shown ? (k === x.answer ? 'right' : k === chosen ? 'wrong' : '') : ''}" data-o="${k}" ${shown ? 'disabled' : ''}><b>${'ABCD'[k]}</b><span>${L(o)}</span></button>`).join('')}</div>
        ${shown ? `<div class="box ${chosen === x.answer ? 'ex' : 'trick'}"><b>${chosen === x.answer ? '✓ Correct' : '✗ Correct answer: ' + 'ABCD'[x.answer]}</b><div style="margin-top:4px">${L(x.explain)}</div>
          ${x.topic && T[x.topic] ? `<div class="small" style="margin-top:6px"><a href="#/topic/${x.topic}">Read the topic: ${L1(T[x.topic].title)}</a></div>` : ''}</div>` : ''}
      </section>
      <div class="row between"><button class="btn ghost sm" id="qprev" ${QZ.i ? '' : 'disabled'}>← Back</button>${shown ? `<button class="btn" id="qnext">${QZ.i + 1 === QZ.list.length ? 'See result' : 'Next →'}</button>` : '<button class="btn ghost sm" id="qskip">Skip</button>'}</div>`;
  };
  routes.quiz.after = () => {
    if (!QZ) return;
    const x = QZ.list[QZ.i];
    $$('[data-o]').forEach(b => b.addEventListener('click', () => {
      const k = Number(b.dataset.o); QZ.picked[x.id] = k;
      const prev = S.att[x.id];
      S.att[x.id] = { c: k, ok: k === x.answer ? 1 : 0, t: Date.now(), n: (prev ? prev.n : 0) + 1 };
      markActive(); save(); rerender();
    }));
    const nx = $('#qnext'); if (nx) nx.addEventListener('click', () => { QZ.i++; route(); });
    const sk = $('#qskip'); if (sk) sk.addEventListener('click', () => { QZ.i++; route(); });
    const pv = $('#qprev'); if (pv) pv.addEventListener('click', () => { QZ.i = Math.max(0, QZ.i - 1); route(); });
    const bm = $('#qbm'); if (bm && x) bm.addEventListener('click', () => { if (S.bm[x.id]) delete S.bm[x.id]; else S.bm[x.id] = 1; save(); rerender(); });
    const re = $('#retry'); if (re) re.addEventListener('click', () => { location.hash = '#/quiz?ids=' + re.dataset.ids + '&t=' + Date.now(); });
  };
  function quizSummary() {
    const ans = QZ.list.filter(x => QZ.picked[x.id] !== undefined);
    const ok = ans.filter(x => QZ.picked[x.id] === x.answer);
    const wrong = ans.filter(x => QZ.picked[x.id] !== x.answer);
    return `<div class="stack"><a href="#/practice" class="small">← Practice</a><h1>Result</h1></div>
      <section class="card row" style="gap:16px"><div class="ring" style="--p:${pct(ok.length, ans.length)}"><span>${pct(ok.length, ans.length)}%</span></div>
        <div class="small"><b>${ok.length}</b> correct of <b>${ans.length}</b> answered${QZ.list.length > ans.length ? ' · ' + (QZ.list.length - ans.length) + ' skipped' : ''}<br>Marks at +2 each: <b>${ok.length * 2}</b> / ${QZ.list.length * 2}</div></section>
      ${wrong.length ? `<button class="btn" id="retry" data-ids="${wrong.map(x => x.id).join(',')}">Retry the ${wrong.length} wrong</button>
      <section class="card stack"><h3>Review wrong answers</h3>${wrong.map(x => `<div class="stack" style="border-top:1px solid var(--line);padding-top:10px"><div class="qtext small">${L(x.q)}</div><div class="small"><span class="pill bad">You: ${'ABCD'[QZ.picked[x.id]]}</span> <span class="pill ok">Answer: ${'ABCD'[x.answer]} — ${L1(x.options[x.answer])}</span></div><div class="small muted">${L(x.explain)}</div></div>`).join('')}</section>` : '<p class="empty">No wrong answers. 🎉</p>'}
      <a class="btn ghost" href="#/practice">More practice</a>`;
  }

  // ---------- WRITE (descriptive) ----------
  routes.write = (a, q) => {
    const units = trackUnits().filter(id => U[id].paper === 2);
    const sel = q.unit && U[q.unit] ? q.unit : units[0];
    const u = U[sel];
    const items = (u && u.descriptive) || [];
    const topicAns = u ? u.topics.filter(t => t.answer) : [];
    return `<div class="stack"><a href="#/practice" class="small">← Practice</a><span class="eyebrow">MSc / descriptive</span><h1>Long-answer practice</h1>
        <p class="small muted">Read the question, write your answer in your copy with a timer (≈25 min for 15–20 marks), then open the outline and tick what you covered.</p>
        <select id="wunit">${units.map(id => `<option value="${id}" ${id === sel ? 'selected' : ''}>${esc(U[id].code)} · ${esc(U[id].title.en)}</option>`).join('')}</select></div>
      <section class="card stack"><h3>How to score in a descriptive paper</h3><ul class="small">
        <li>Start with a 2–3 line definition and the thinker/year if relevant.</li><li>Use 3–5 sub-headings; points, not paragraphs.</li>
        <li>Draw at least one labelled diagram, map or flow chart.</li><li>Add an Indian example and a short conclusion.</li></ul></section>
      ${items.map((d, i) => { const k = sel + '-d' + i; const r = S.desc[k];
        return `<section class="card stack"><div><b>Q${i + 1}.</b> ${L(d.q)}</div>
          <details><summary class="linkish" style="cursor:pointer">Show answer outline</summary><div class="box ans" style="margin-top:8px">${L(d.outline)}</div>
          <div class="row" style="margin-top:8px"><span class="small muted">How did you do?</span>${['Covered well', 'Partly', 'Need to revise'].map((lab, j) => `<button class="chip" data-rate="${k}" data-v="${j}" style="${r === j ? 'background:var(--brand);color:#fff' : ''}">${lab}</button>`).join('')}</div></details></section>`; }).join('') || '<p class="empty">No long-answer questions for this unit yet.</p>'}
      ${topicAns.length ? `<section class="card stack"><h3>Answer structures by topic</h3>${topicAns.map(t => `<details><summary style="cursor:pointer" class="small"><b>${L1(t.title)}</b></summary><div class="box ans small" style="margin-top:6px">${L(t.answer)}</div></details>`).join('')}</section>` : ''}`;
  };
  routes.write.after = () => {
    $('#wunit').addEventListener('change', e => { location.hash = '#/write?unit=' + e.target.value; });
    $$('[data-rate]').forEach(b => b.addEventListener('click', () => { S.desc[b.dataset.rate] = Number(b.dataset.v); markActive(); save(); rerender(); }));
  };

  // ---------- MOCK ----------
  let timerH = null;
  const stopTimer = () => { clearInterval(timerH); timerH = null; };
  function pick(units, n) {
    const pools = units.map(id => shuffle(QU[id] || [])).filter(p => p.length);
    const out = [];
    while (out.length < n && pools.some(p => p.length)) pools.forEach(p => { if (p.length && out.length < n) out.push(p.pop()); });
    return out;
  }
  const MOCKS = {
    full: { en: 'Full mock — Paper 1 (50) + Paper 2 (100), 3 hours', p1: 50, p2: 100, min: 180 },
    p2: { en: 'Paper 2 Geography — 100 questions, 2 hours', p1: 0, p2: 100, min: 120 },
    p1: { en: 'Paper 1 — 50 questions, 1 hour', p1: 50, p2: 0, min: 60 },
    mini: { en: 'Mini mock — 75 mixed questions, 90 minutes', p1: 25, p2: 50, min: 90 }
  };
  routes.mock = (a) => {
    const m = S.mock;
    if (a[0] === 'review' && S.mocks.length) return mockReview(S.mocks[S.mocks.length - 1]);
    if (!m) {
      const p1ok = hasNet() && S.profile.net.paper1;
      return `<div class="stack"><a href="#/practice" class="small">← Practice</a><span class="eyebrow">Exam simulation</span><h1>Mock test</h1>
        <p class="small muted">+2 for each correct answer, no negative marking — so answer every question. The timer keeps running if you close the app; come back and continue.</p></div>
        <div class="list">${Object.entries(MOCKS).filter(([k, v]) => p1ok || !v.p1).map(([k, v]) => `<button class="item" data-mock="${k}" style="text-align:left;width:100%"><span class="n">${v.p1 + v.p2}</span><span class="grow small"><b>${v.en}</b></span></button>`).join('')}</div>
        ${S.mocks.length ? `<section class="card stack"><h3>Past mocks</h3>${S.mocks.slice().reverse().map(r => `<div class="row between small" style="border-top:1px solid var(--line);padding-top:6px"><span>${new Date(r.at).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · ${esc(r.name)}</span><b>${r.score}/${r.total * 2}</b></div>`).join('')}<a class="btn sm ghost" href="#/mock/review">Review last mock</a></section>` : ''}`;
    }
    document.body.classList.add('focus');
    const x = QID[m.qs[m.i]];
    const left = Math.max(0, m.end - Date.now());
    return `<div class="row between"><b class="small">${esc(m.name)}</b><span class="timer" id="timer">${fmtClock(left)}</span></div>
      <section class="card stack">
        <div class="row between"><span class="eyebrow">Question ${m.i + 1} of ${m.qs.length} · ${U[x.unit] ? paperName(U[x.unit]) : ''}</span><label class="small check" style="align-items:center"><input type="checkbox" id="mark" ${m.mark[x.id] ? 'checked' : ''}>Review later</label></div>
        <div class="qtext">${L(x.q)}</div>
        <div class="stack">${x.options.map((o, k) => `<button class="opt ${m.ans[x.id] === k ? 'sel' : ''}" data-mo="${k}"><b>${'ABCD'[k]}</b><span>${L(o)}</span></button>`).join('')}</div>
        <div class="row between"><button class="btn sm ghost" id="mprev" ${m.i ? '' : 'disabled'}>← Prev</button>${m.ans[x.id] !== undefined ? '<button class="linkish small" id="mclear">Clear answer</button>' : ''}<button class="btn sm" id="mnext">${m.i + 1 === m.qs.length ? 'Palette' : 'Next →'}</button></div>
      </section>
      <details class="card" ${m.i + 1 === m.qs.length ? 'open' : ''}><summary style="cursor:pointer"><b>Question palette</b> <span class="small muted">· ${Object.keys(m.ans).length} answered · ${Object.values(m.mark).filter(Boolean).length} marked</span></summary>
        <div class="palette" style="margin-top:10px">${m.qs.map((id, k) => `<button data-go="${k}" class="${m.ans[id] !== undefined ? 'ans' : ''} ${m.mark[id] ? 'mark' : ''} ${k === m.i ? 'cur' : ''}">${k + 1}</button>`).join('')}</div></details>
      <div class="row between"><button class="btn danger sm" id="mquit">Abandon</button><button class="btn" id="msubmit">Submit test</button></div>`;
  };
  const fmtClock = ms => { const s = Math.floor(ms / 1000); return String(Math.floor(s / 3600)).padStart(1, '0') + ':' + String(Math.floor(s % 3600 / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  routes.mock.after = (a) => {
    $$('[data-mock]').forEach(b => b.addEventListener('click', () => {
      const c = MOCKS[b.dataset.mock];
      const geo = trackUnits().filter(id => U[id].paper === 2), p1 = GP1.filter(id => U[id]);
      const qs = pick(p1, c.p1).concat(pick(geo, c.p2)).map(x => x.id);
      if (!qs.length) { toast('No questions available'); return; }
      S.mock = { name: c.en.split(' — ')[0], qs, ans: {}, mark: {}, i: 0, start: Date.now(), end: Date.now() + c.min * 60000 };
      if (qs.length < c.p1 + c.p2) toast(`Only ${qs.length} questions available — using all of them`);
      markActive(); save(); route();
    }));
    const m = S.mock; if (!m || a[0] === 'review') return;
    const x = QID[m.qs[m.i]];
    stopTimer();
    timerH = setInterval(() => { const left = m.end - Date.now(); const el = $('#timer'); if (el) el.textContent = fmtClock(Math.max(0, left)); if (left <= 0) { stopTimer(); submitMock(true); } }, 1000);
    $$('[data-mo]').forEach(b => b.addEventListener('click', () => { m.ans[x.id] = Number(b.dataset.mo); save(); $$('[data-mo]').forEach(o => o.classList.toggle('sel', o === b)); }));
    $('#mark').addEventListener('change', e => { m.mark[x.id] = e.target.checked; save(); });
    $('#mprev').addEventListener('click', () => { m.i--; save(); route(); });
    $('#mnext').addEventListener('click', () => { if (m.i + 1 < m.qs.length) { m.i++; save(); route(); } else { const d = $('details.card'); d.open = true; d.scrollIntoView(); } });
    const cl = $('#mclear'); if (cl) cl.addEventListener('click', () => { delete m.ans[x.id]; save(); rerender(); });
    $$('[data-go]').forEach(b => b.addEventListener('click', () => { m.i = Number(b.dataset.go); save(); route(); }));
    $('#mquit').addEventListener('click', () => { if (confirm('Abandon this mock? Answers will be lost.')) { S.mock = null; save(); route(); } });
    $('#msubmit').addEventListener('click', () => { const un = m.qs.length - Object.keys(m.ans).length; if (confirm(un ? `${un} questions are unanswered. With no negative marking, guessing is better than leaving blank. Submit anyway?` : 'Submit the test?')) submitMock(false); });
  };
  function submitMock(auto) {
    const m = S.mock; if (!m) return;
    const byUnit = {}; let ok = 0;
    m.qs.forEach(id => { const x = QID[id]; if (!x) return; const b = byUnit[x.unit] = byUnit[x.unit] || { n: 0, ok: 0 }; b.n++;
      const a = m.ans[id]; if (a !== undefined) { const r = a === x.answer; if (r) { ok++; b.ok++; } const prev = S.att[id]; S.att[id] = { c: a, ok: r ? 1 : 0, t: Date.now(), n: (prev ? prev.n : 0) + 1 }; } });
    S.mocks.push({ at: Date.now(), name: m.name, total: m.qs.length, score: ok * 2, correct: ok, answered: Object.keys(m.ans).length, mins: Math.round((Date.now() - m.start) / 60000), byUnit, qs: m.qs, ans: m.ans });
    if (S.mocks.length > 12) S.mocks.shift();
    S.mock = null; save(); stopTimer();
    toast(auto ? 'Time up — submitted' : 'Submitted');
    location.hash = '#/mock/review';
  }
  function mockReview(r) {
    const rows = Object.entries(r.byUnit).sort((a, b) => pct(a[1].ok, a[1].n) - pct(b[1].ok, b[1].n));
    return `<div class="stack"><a href="#/mock" class="small">← Mock tests</a><span class="eyebrow">Result</span><h1>${esc(r.name)}</h1></div>
      <section class="card row" style="gap:16px"><div class="ring" style="--p:${pct(r.correct, r.total)}"><span>${pct(r.correct, r.total)}%</span></div>
        <div class="small"><b>${r.score}</b> / ${r.total * 2} marks · ${r.correct} correct · ${r.answered}/${r.total} answered · ${r.mins} min</div></section>
      <section class="card stack"><h3>By unit (weakest first)</h3>${rows.map(([id, b]) => `<div class="stack" style="gap:3px"><div class="row between small"><a href="#/unit/${id}">${U[id] ? (U[id].paper === 1 ? 'P1 ' : 'Geo ') + esc(U[id].code) + ' · ' + L1(U[id].title) : id}</a><b>${b.ok}/${b.n}</b></div><div class="bar-p"><i style="width:${pct(b.ok, b.n)}%;background:${pct(b.ok, b.n) < 50 ? 'var(--bad)' : pct(b.ok, b.n) < 70 ? 'var(--warn)' : 'var(--ok)'}"></i></div></div>`).join('')}</section>
      <section class="card stack"><h3>Every question</h3>${r.qs.map((id, k) => { const x = QID[id]; if (!x) return ''; const a = r.ans[id]; const ok = a === x.answer;
        return `<details style="border-top:1px solid var(--line);padding-top:8px"><summary class="small" style="cursor:pointer"><span class="pill ${ok ? 'ok' : 'bad'}">${ok ? '✓' : a === undefined ? '—' : '✗'}</span> Q${k + 1}. ${L1(x.q).replace(/<[^>]+>/g, ' ').slice(0, 90)}…</summary>
          <div class="stack small" style="margin-top:6px"><div class="qtext">${L(x.q)}</div><div>${a !== undefined ? `<span class="pill ${ok ? 'ok' : 'bad'}">You: ${'ABCD'[a]}</span> ` : ''}<span class="pill ok">Answer: ${'ABCD'[x.answer]} — ${L1(x.options[x.answer])}</span></div><div class="muted">${L(x.explain)}</div></div></details>`; }).join('')}</section>`;
  }

  // ---------- REVISE ----------
  routes.revise = (a, q) => {
    const all = trackUnits();
    const chosen = q.units ? q.units.split(',').filter(id => U[id]) : all;
    const tab = q.tab || 'tricks';
    const tabs = [['tricks', 'Tricks'], ['kp', 'Key points'], ['dg', 'Diagrams'], ['flash', 'Flashcards'], ['mist', 'Mistakes'], ['tables', 'Tables'], ['maps', 'Mind maps'], ['bm', 'Bookmarks'], ['notes', 'My notes'], ['weak', 'Weak areas']];
    const link = t => '#/revise?tab=' + t + (q.units ? '&units=' + q.units : '');
    let body = '';
    const topicsOf = ids => ids.flatMap(id => U[id].topics);
    if (tab === 'tricks') body = chosen.map(id => { const ts = U[id].topics.filter(t => t.trick); return ts.length ? `<section class="card stack"><h3>${esc(U[id].code)} · ${L1(U[id].title)}</h3>${ts.map(t => `<div class="box trick small"><b>${L1(t.title)}</b><div>${L(t.trick)}</div></div>`).join('')}</section>` : ''; }).join('');
    if (tab === 'kp') body = chosen.map(id => `<section class="card stack"><h3>${esc(U[id].code)} · ${L1(U[id].title)}</h3>${U[id].topics.map(t => `<div><b class="small">${L1(t.title)}</b><ul class="small kp">${(t.keyPoints || []).map(k => `<li>${L(k)}</li>`).join('')}</ul></div>`).join('')}</section>`).join('');
    if (tab === 'tables') body = topicsOf(chosen).filter(t => t.table).map(t => `<section class="card stack"><div class="eyebrow">${esc(U[t.unit].code)} · ${L1(t.title)}</div>${table(t.table)}</section>`).join('');
    if (tab === 'maps') body = topicsOf(chosen).filter(t => t.mindmap).map(t => `<section class="card"><div class="eyebrow">${esc(U[t.unit].code)}</div>${mindmap(t.mindmap)}</section>`).join('');
    if (tab === 'bm') {
      const ts = Object.keys(S.bm).filter(id => T[id]).map(id => T[id]);
      const qs = Object.keys(S.bm).filter(id => QID[id]);
      body = (ts.length ? `<section class="card stack"><h3>Topics</h3><div class="list">${ts.map(t => `<a class="item" href="#/topic/${t.id}"><span class="grow small"><b>${L1(t.title)}</b><br><span class="muted">${esc(U[t.unit].code)} · ${L1(U[t.unit].title)}</span></span></a>`).join('')}</div></section>` : '') +
        (qs.length ? `<a class="btn" href="#/quiz?mode=bm">Practice ${qs.length} bookmarked questions</a>` : '') || '<p class="empty">Tap ☆ on any topic or question to save it here.</p>';
    }
    if (tab === 'notes') { const ns = Object.entries(S.notes).filter(([id]) => T[id]); body = ns.map(([id, n]) => `<a class="card" href="#/topic/${id}" style="display:block;text-decoration:none;color:inherit"><div class="eyebrow">${L1(T[id].title)}</div><div class="small" style="white-space:pre-wrap">${esc(n)}</div></a>`).join('') || '<p class="empty">Notes you write under a topic appear here.</p>'; }
    if (tab === 'dg') body = topicsOf(chosen).filter(t => t.dg && t.dg.length).flatMap(t => t.dg.map((d, i) => `<div class="eyebrow">${esc(U[t.unit].code)} · ${L1(t.title)}</div>${figure(d, i + 1, t.id)}`)).join('');
    if (tab === 'flash') body = chosen.map(id => { const cs = U[id].topics.filter(t => t.x && t.x.check); return cs.length ? `<section class="card stack"><h3>${esc(U[id].code)} · ${L1(U[id].title)}</h3>${cs.flatMap(t => t.x.check.map(c => `<details class="flash"><summary>${L(c.q)}</summary><div class="flash-a">${L(c.a)}</div></details>`)).join('')}</section>` : ''; }).join('');
    if (tab === 'mist') body = chosen.map(id => { const ms = U[id].topics.filter(t => t.x && t.x.mistakes); return ms.length ? `<section class="card stack"><h3>${esc(U[id].code)} · ${L1(U[id].title)}</h3>${ms.map(t => `<div class="box bad-box small"><b>${L1(t.title)}</b><ul>${t.x.mistakes.map(m => `<li>${L(m)}</li>`).join('')}</ul></div>`).join('')}</section>` : ''; }).join('');
    if (tab === 'weak') {
      const w = weakUnits();
      const wrongQs = Object.entries(S.att).filter(([id, x]) => !x.ok && QID[id] && all.includes(QID[id].unit));
      body = (w.length ? `<section class="card stack"><h3>Units below 70%</h3><div class="list">${w.map(x => `<a class="item" href="#/unit/${x.id}"><span class="n" style="background:var(--bad-soft);color:var(--bad)">${x.acc}%</span><span class="grow small">${esc(U[x.id].code)} · ${L1(U[x.id].title)}<br><span class="muted">${x.n} answered</span></span></a>`).join('')}</div></section>` : '<p class="empty">Answer at least 4 questions in a unit to see weak areas.</p>') +
        (wrongQs.length ? `<a class="btn" href="#/quiz?mode=wrong">Redo ${wrongQs.length} wrong answers</a>` : '');
    }
    return `<div class="stack"><span class="eyebrow">Last-minute</span><h1>Revise</h1>
        ${q.units ? `<div class="small">Showing: ${chosen.map(id => esc(U[id].code) + ' ' + esc(U[id].title.en)).join(', ')} · <a href="#/revise?tab=${tab}">show all units</a></div>` : `<select id="runit"><option value="">All units in this track</option>${all.map(id => `<option value="${id}">${esc(U[id].code)} · ${esc(U[id].title.en)} (${paperName(U[id])})</option>`).join('')}</select>`}
        <div class="tabs">${tabs.map(([k, n]) => `<button aria-pressed="${k === tab}" data-href="${link(k)}">${n}</button>`).join('')}</div>
      </div>${body || '<p class="empty">Nothing here yet.</p>'}`;
  };
  routes.revise.after = (a, q) => {
    bindZoom(view);
    $$('[data-href]').forEach(b => b.addEventListener('click', () => { location.hash = b.dataset.href; }));
    const r = $('#runit'); if (r) r.addEventListener('change', () => { location.hash = '#/revise?tab=' + (q.tab || 'tricks') + (r.value ? '&units=' + r.value : ''); });
  };


  // ---------- FOCUS MODE (Pomodoro) ----------
  // A web page cannot silence the phone, so focus mode does three things: a checklist that walks her through the phone's own
  // Do Not Disturb, a distraction-free shell (no dock, no menus, no pop-ups — only the lesson and the timer), and the timer itself.
  const PRESETS = {
    classic: { n: 'Classic', hi: 'क्लासिक', work: 25, brk: 5, long: 15, every: 4, d: '25 min study · 5 min break · long break after 4' },
    deep: { n: 'Deep work', hi: 'गहरी पढ़ाई', work: 50, brk: 10, long: 20, every: 3, d: '50 · 10 · long break after 3 — for long lessons' },
    exam: { n: 'Exam sprint', hi: 'परीक्षा अभ्यास', work: 90, brk: 15, long: 15, every: 2, d: '90 min without stopping — builds stamina for the 3-hour exam' },
    gentle: { n: 'Gentle', hi: 'हल्का', work: 15, brk: 5, long: 10, every: 4, d: '15 · 5 — for tired days or hard topics' }
  };
  S.fp = Object.assign({ preset: 'classic', sound: 1, vibrate: 1, wake: 1, notify: 0, custom: { work: 30, brk: 5, long: 15, every: 4 } }, S.fp || {});
  S.pomo = S.pomo || {};
  const fpreset = () => S.fp.preset === 'custom' ? Object.assign({ n: 'Custom', hi: 'अपना' }, S.fp.custom) : PRESETS[S.fp.preset] || PRESETS.classic;
  const fmtMS = ms => { const s = Math.max(0, Math.round(ms / 1000)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  const focusing = () => S.focus && S.focus.on;
  const leftMs = () => { const f = S.focus; return f.paused != null ? f.paused : f.endsAt - Date.now(); };
  let wakeLock = null;
  async function wake(on) {
    try {
      if (on && S.fp.wake && 'wakeLock' in navigator && !wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); }
      if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
    } catch (e) { wakeLock = null; }
  }
  function chime(kind) {
    if (S.fp.vibrate && navigator.vibrate) navigator.vibrate(kind === 'work' ? [200, 100, 200, 100, 400] : [300, 150, 300]);
    if (!S.fp.sound) return;
    try {
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      (kind === 'work' ? [660, 880, 990] : [880, 660]).forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; o.type = 'sine';
        g.gain.setValueAtTime(0.0001, ac.currentTime + i * 0.28); g.gain.exponentialRampToValueAtTime(0.25, ac.currentTime + i * 0.28 + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + i * 0.28 + 0.26);
        o.connect(g).connect(ac.destination); o.start(ac.currentTime + i * 0.28); o.stop(ac.currentTime + i * 0.28 + 0.3);
      });
      setTimeout(() => ac.close(), 1500);
    } catch (e) {}
  }
  function notifyUser(text) {
    if (!S.fp.notify || !('Notification' in window) || Notification.permission !== 'granted' || !document.hidden) return;
    const opts = { body: text, icon: 'icon-192.png', tag: 'saathi-focus', renotify: true };
    if (navigator.serviceWorker && navigator.serviceWorker.ready) navigator.serviceWorker.ready.then(r => r.showNotification('Saathi', opts)).catch(() => { try { new Notification('Saathi', opts); } catch (e) {} });
    else try { new Notification('Saathi', opts); } catch (e) {}
  }
  function startFocus(task) {
    const p = fpreset();
    S.focus = { on: 1, phase: 'work', cycle: 1, endsAt: Date.now() + p.work * 60000, paused: null, task: task || null, startedAt: Date.now(), leaves: 0, away: 0, leftAt: null, today: 0 };
    markActive(); save(); wake(true); document.documentElement.requestFullscreen && S.fp.full && document.documentElement.requestFullscreen().catch(() => {});
  }
  function endPhase() {
    const f = S.focus, p = fpreset();
    if (f.phase === 'work') {
      const d = todayISO(); const r = S.pomo[d] = S.pomo[d] || { n: 0, min: 0 }; r.n++; r.min += p.work; f.today++;
      const isLong = f.cycle % p.every === 0;
      f.phase = isLong ? 'long' : 'break'; f.endsAt = Date.now() + (isLong ? p.long : p.brk) * 60000; f.paused = null;
      chime('work'); notifyUser(`🍅 Pomodoro done! Take a ${isLong ? p.long : p.brk}-minute break.`); wake(false);
    } else {
      f.phase = 'ready'; f.paused = 0; chime('break'); notifyUser('Break over — ready for the next pomodoro?');
    }
    save(); onFocusTick(true);
  }
  function nextWork() { const f = S.focus, p = fpreset(); f.cycle++; f.phase = 'work'; f.endsAt = Date.now() + p.work * 60000; f.paused = null; save(); wake(true); route(); }
  function stopFocus() { S.focus = null; save(); wake(false); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); applyFocusShell(); }
  function applyFocusShell() {
    const on = focusing();
    document.body.classList.toggle('focusing', !!on);
    const bar = $('#focusBar'); if (!bar) return;
    bar.hidden = !on || (location.hash.startsWith('#/focus'));
    if (on) renderFocusBar();
  }
  function renderFocusBar() {
    const f = S.focus, bar = $('#focusBar');
    const lab = f.phase === 'work' ? '🍅 Focus' : f.phase === 'ready' ? '⏸ Break over' : '☕ Break';
    bar.innerHTML = `<div class="wrap row between"><a href="#/focus" class="fb-main"><b>${lab}</b> <span class="timer" id="fbTime">${f.phase === 'ready' ? 'tap to continue' : fmtMS(leftMs())}</span>${f.task ? `<span class="fb-task">· ${esc(f.task.label)}</span>` : ''}</a>
      <a href="#/focus" class="chip">Timer</a></div>`;
  }
  function onFocusTick(force) {
    if (!focusing()) return;
    const f = S.focus;
    if (f.phase !== 'ready' && f.paused == null && leftMs() <= 0) { endPhase(); return; }
    const t = $('#fbTime'); if (t && f.phase !== 'ready') t.textContent = fmtMS(leftMs());
    const big = $('#fTime'); if (big) big.textContent = fmtMS(f.phase === 'ready' ? 0 : leftMs());
    const ring = $('#fRing'); if (ring) { const p = fpreset(); const tot = (f.phase === 'work' ? p.work : f.phase === 'long' ? p.long : p.brk) * 60000; ring.style.setProperty('--p', f.phase === 'ready' ? 100 : Math.round(100 - leftMs() * 100 / tot)); }
    if (force) { applyFocusShell(); if (location.hash.startsWith('#/focus')) rerender(); }
  }
  setInterval(() => onFocusTick(false), 1000);
  document.addEventListener('visibilitychange', () => {
    if (!focusing()) return;
    const f = S.focus;
    if (document.hidden) { if (f.phase === 'work' && f.paused == null) { f.leftAt = Date.now(); save(); } }
    else {
      if (f.leftAt) { const sec = Math.round((Date.now() - f.leftAt) / 1000); f.leftAt = null; if (sec > 5) { f.leaves++; f.away += sec; save(); toast(`You were away ${sec >= 60 ? Math.round(sec / 60) + ' min' : sec + ' s'} — back to focus 💪`, true); } }
      if (f.phase === 'work') wake(true);
      onFocusTick(true);
    }
  });

  const BREAK_IDEAS = [
    ['💧', 'Drink a glass of water', 'एक गिलास पानी पिएँ'], ['🧘', 'Stand up and stretch your back and neck', 'खड़े होकर पीठ और गर्दन को स्ट्रेच करें'],
    ['👀', '20-20-20: look at something 20 feet away for 20 seconds', '20-20-20: 20 फ़ीट दूर किसी चीज़ को 20 सेकंड देखें'], ['🌬', 'Breathe in for 4, hold 4, out for 6 — five times', '4 तक साँस लें, 4 रोकें, 6 में छोड़ें — पाँच बार'],
    ['🚶', 'Walk around the room — no phone, no scrolling', 'कमरे में टहलें — फ़ोन या स्क्रॉलिंग नहीं'], ['🗣', 'Say aloud the 3 things you just learnt', 'अभी पढ़ी 3 बातें ज़ोर से बोलें']
  ];
  routes.focus = (a, q) => {
    document.body.classList.add('focus');
    if (focusing()) {
      const f = S.focus, p = fpreset();
      const d = S.pomo[todayISO()] || { n: 0, min: 0 };
      const isWork = f.phase === 'work', ready = f.phase === 'ready';
      const ideas = shuffle(BREAK_IDEAS).slice(0, 3);
      return `<div class="focus-screen stack-l ${isWork ? 'fs-work' : 'fs-break'}">
        <div class="row between small"><span class="eyebrow">${isWork ? 'Focus · ध्यान' : ready ? 'Break over' : 'Break · विराम'} · ${esc(p.n)} · round ${f.cycle}</span><span class="muted">🍅 ${d.n} today · ${fmtMin(d.min)}</span></div>
        <div class="fring" id="fRing" style="--p:0"><div><div class="timer fbig" id="fTime">${ready ? '00:00' : fmtMS(leftMs())}</div><div class="small muted">${isWork ? (f.paused != null ? 'Paused' : 'Stay with this one task') : ready ? 'Ready when you are' : f.phase === 'long' ? 'Long break' : 'Short break'}</div></div></div>
        ${f.task ? `<a class="card row" href="${f.task.href}" style="text-decoration:none;color:inherit"><div class="grow"><div class="eyebrow">Studying now</div><b>${esc(f.task.label)}</b></div><span class="btn sm">Open</span></a>` : ''}
        ${isWork ? `<div class="row" style="justify-content:center">${f.paused != null ? '<button class="btn" id="fResume">▶ Resume</button>' : '<button class="btn ghost" id="fPause">⏸ Pause</button>'}<button class="btn ghost" id="fSkip">Finish early</button></div>
          <p class="small muted" style="text-align:center">Only your lesson and this timer are open. Tap the bar at the top of any page to come back here.</p>`
        : ready ? `<button class="btn full" id="fNext">▶ Start pomodoro ${f.cycle + 1}</button>`
        : `<section class="card stack"><h3>Use the break well</h3>${ideas.map(i => `<div class="row small"><span style="font-size:1.3rem">${i[0]}</span><span class="grow">${S.lang === 'hi' ? i[2] : i[1]}${S.lang === 'both' ? '<div class="hi">' + i[2] + '</div>' : ''}</span></div>`).join('')}<p class="tiny muted">Avoid social media in breaks — it makes coming back much harder.</p></section>
          <button class="btn ghost full" id="fSkipBreak">Skip break — start next pomodoro</button>`}
        ${f.leaves ? `<p class="small muted" style="text-align:center">Left the app ${f.leaves} time${f.leaves > 1 ? 's' : ''} this session (${Math.round(f.away / 60)} min). Keep the phone on Do Not Disturb.</p>` : ''}
        <button class="btn danger sm" id="fStop" style="justify-self:center">End focus session</button>
      </div>`;
    }
    // setup
    const pl = plan(), today = todayISO();
    const day = pl.days.find(x => x.date === today);
    const tasks = day ? day.tasks.filter(t => t.kind !== 'exam' && !taskDone(t)) : [];
    const pre = q.topic && T[q.topic] ? { label: T[q.topic].title.en, href: '#/topic/' + q.topic } : null;
    const opts = (pre ? [pre] : []).concat(tasks.map(t => ({ label: taskPlain(t), href: taskLink(t) || '#/today' }))).concat([{ label: 'Free study (no specific task)', href: '#/learn' }]);
    focusOpts = opts;
    const d = S.pomo[todayISO()] || { n: 0, min: 0 };
    const week = [...Array(7)].map((_, i) => P.addDays(today, i - 6)).map(x => ({ x, v: (S.pomo[x] || { n: 0 }).n }));
    const mx = Math.max(4, ...week.map(w => w.v));
    return `<div class="stack"><a href="#/today" class="small">← Today</a><span class="eyebrow">Focus mode · ध्यान मोड</span><h1>🍅 Focus with Pomodoro</h1>
        <p class="small muted">Study in short, fully focused rounds with breaks in between. While focus mode is on, Saathi hides its menus and pop-ups and keeps the screen awake. Only the lesson and the timer stay.</p></div>
      <section class="card stack"><h3>1 · Silence your phone first</h3>
        <p class="small muted">A website cannot switch off other apps' notifications, so do this once before you start. It takes 10 seconds.</p>
        ${[['dnd', 'Phone on Do Not Disturb / Focus', 'फ़ोन पर Do Not Disturb चालू'], ['apps', 'WhatsApp, Instagram, YouTube closed', 'WhatsApp, Instagram, YouTube बंद'], ['desk', 'Notebook, pen and water ready', 'कॉपी, पेन और पानी तैयार'], ['tell', 'Told family: "studying till the timer ends"', 'घरवालों को बताया: "टाइमर ख़त्म होने तक पढ़ाई"']].map(([k, en, hi]) => `<label class="check small"><input type="checkbox" data-pre="${k}">${S.lang === 'hi' ? hi : en}</label>`).join('')}
        <details class="small"><summary class="linkish" style="cursor:pointer">How to turn on Do Not Disturb</summary><div class="stack" style="margin-top:6px">
          <div><b>Android:</b> swipe down from the top twice → tap <b>Do not disturb</b> (on some phones: Settings → Digital Wellbeing → <b>Focus mode</b>, choose the apps to pause).</div>
          <div><b>iPhone:</b> open Control Centre (swipe down from the top-right) → <b>Focus</b> → <b>Do Not Disturb</b>. Choose "For 1 hour".</div>
          <div class="hi">Android: ऊपर से दो बार नीचे स्वाइप करें → Do not disturb। iPhone: Control Centre → Focus → Do Not Disturb।</div></div></details>
      </section>
      <section class="card stack"><h3>2 · What will you study?</h3>
        <div class="stack">${opts.map((o, i) => `<label class="check small"><input type="radio" name="ftask" value="${i}" ${i === 0 ? 'checked' : ''}><span class="clamp2">${esc(o.label)}</span></label>`).join('')}</div></section>
      <section class="card stack"><h3>3 · Choose a rhythm</h3>
        <div class="list">${Object.entries(PRESETS).map(([k, v]) => `<label class="item" style="cursor:pointer"><input type="radio" name="fpre" value="${k}" ${S.fp.preset === k ? 'checked' : ''} style="accent-color:var(--brand)"><span class="grow small"><b>${v.n}</b>${S.lang !== 'en' && v.hi ? ` <span class="muted">· ${v.hi}</span>` : ''}<br><span class="muted">${v.d}</span></span></label>`).join('')}
          <label class="item" style="cursor:pointer"><input type="radio" name="fpre" value="custom" ${S.fp.preset === 'custom' ? 'checked' : ''} style="accent-color:var(--brand)"><span class="grow small"><b>Custom</b>
            <span class="row" style="margin-top:6px;gap:6px">${[['work', 'Study'], ['brk', 'Break'], ['long', 'Long break'], ['every', 'Long after']].map(([k, n]) => `<label class="tiny" style="display:grid;gap:2px">${n}<input type="number" min="1" max="${k === 'every' ? 8 : 180}" value="${S.fp.custom[k]}" data-cust="${k}" style="width:70px;padding:5px"></label>`).join('')}</span></span></label></div>
      </section>
      <section class="card stack"><h3>Options</h3>
        ${[['sound', 'Sound at the end of each round'], ['vibrate', 'Vibrate at the end of each round'], ['wake', 'Keep the screen on while studying'], ['full', 'Full screen (hides the browser bar)'], ['notify', 'Alert me if I switch to another app and time is up']].map(([k, n]) => `<label class="check small"><input type="checkbox" data-fopt="${k}" ${S.fp[k] ? 'checked' : ''}>${n}</label>`).join('')}
      </section>
      <button class="btn full" id="fStart" style="padding:14px;font-size:1.05rem">▶ Start focus</button>
      <section class="card stack"><div class="row between"><h3>Your focus this week</h3><span class="small muted">Today: 🍅 ${d.n} · ${fmtMin(d.min)}</span></div>
        <div class="wkbars">${week.map(w => `<div><i style="height:${Math.round(w.v * 100 / mx)}%"></i><b>${w.v || ''}</b><span>${fmtDate(w.x, { weekday: 'narrow' })}</span></div>`).join('')}</div>
        <p class="tiny muted">Aim for 8–12 pomodoros on a full study day. Quality beats hours.</p></section>`;
  };
  let focusOpts = [];
  routes.focus.after = () => {
    if (focusing()) {
      const f = S.focus;
      const on = (id, fn) => { const el = $('#' + id); if (el) el.addEventListener('click', fn); };
      on('fPause', () => { f.paused = leftMs(); save(); wake(false); rerender(); });
      on('fResume', () => { f.endsAt = Date.now() + f.paused; f.paused = null; save(); wake(true); rerender(); });
      on('fSkip', () => { if (confirm('Finish this round now? It will count as a pomodoro.')) { f.endsAt = Date.now(); f.paused = null; endPhase(); } });
      on('fNext', nextWork); on('fSkipBreak', nextWork);
      on('fStop', () => { if (confirm('End the focus session?')) { const n = f.today; stopFocus(); toast(n ? `Well done — ${n} pomodoro${n > 1 ? 's' : ''} this session 🍅` : 'Focus session ended', true); location.hash = '#/today'; } });
      onFocusTick(false);
      return;
    }
    $$('[data-fopt]').forEach(c => c.addEventListener('change', () => {
      S.fp[c.dataset.fopt] = c.checked ? 1 : 0; save();
      if (c.dataset.fopt === 'notify' && c.checked && 'Notification' in window && Notification.permission === 'default') Notification.requestPermission().then(p => { if (p !== 'granted') { S.fp.notify = 0; save(); c.checked = false; toast('Alerts were not allowed'); } });
    }));
    $$('[name=fpre]').forEach(r => r.addEventListener('change', () => { S.fp.preset = r.value; save(); }));
    $$('[data-cust]').forEach(i => i.addEventListener('input', () => { const v = Math.max(1, Math.min(Number(i.max), Number(i.value) || 1)); S.fp.custom[i.dataset.cust] = v; S.fp.preset = 'custom'; const r = $('[name=fpre][value=custom]'); if (r) r.checked = true; save(); }));
    $('#fStart').addEventListener('click', () => {
      const pre = $$('[data-pre]'); const miss = pre.filter(c => !c.checked).length;
      if (miss && !confirm(`${miss} item${miss > 1 ? 's' : ''} on the "silence your phone" list ${miss > 1 ? 'are' : 'is'} not ticked. Start anyway?`)) return;
      const k = Number(($('[name=ftask]:checked') || {}).value || 0);
      const o = focusOpts[k];
      startFocus(o && !/^Free study/.test(o.label) ? o : null);
      if (o && !/^Free study/.test(o.label) && o.href) { location.hash = o.href.slice(1) === location.hash.slice(1) ? '#/focus' : o.href; applyFocusShell(); }
      else { applyFocusShell(); rerender(); }
    });
  };
  function taskPlain(t) {
    const u = t.unit && U[t.unit];
    if (t.kind === 'learn') return (u ? u.title.en + ': ' : '') + t.topics.map(id => T[id] ? T[id].title.en : id).join('; ');
    if (t.kind === 'practice') return u ? 'MCQs — ' + u.title.en : (t.label ? t.label.en : 'Practice');
    if (t.kind === 'write') return 'Answer writing' + (u ? ' — ' + u.title.en : '');
    return t.label ? t.label.en : KIND[t.kind];
  }

  // ---------- HELP ----------
  const GUIDE = [
    ['🗓', 'Today', 'आज', 'Your tasks for today with suggested times. Tap Open to start, tick the box when done. Missed something? Tap Replan.', 'आज के काम, समय के साथ। Open दबाकर शुरू करें, पूरा होने पर टिक करें। कुछ छूट गया? Replan दबाएँ।'],
    ['📘', 'Learn', 'पढ़ें', 'Units → topics, sorted Basic → Core → Advanced. Every topic is a short lesson in steps: Understand → Diagrams → Remember → Check (→ Write for MSc).', 'इकाई → टॉपिक, बुनियादी → मुख्य → उन्नत क्रम में। हर टॉपिक एक छोटा पाठ है: समझें → चित्र → याद करें → जाँचें (MSc के लिए → लिखें)।'],
    ['✎', 'Practice', 'अभ्यास', 'MCQs by unit or by difficulty (Easy, Medium, Hard). Every answer has an explanation; wrong ones come back in "Redo my wrong answers". Mock tests copy the real exam.', 'इकाई या कठिनाई (आसान, मध्यम, कठिन) के अनुसार MCQ। हर उत्तर की व्याख्या; गलत प्रश्न "Redo" में दोबारा आते हैं। मॉक टेस्ट असली परीक्षा जैसे।'],
    ['★', 'Revise', 'रिवीज़न', 'The night before: tricks, diagrams, flashcards, common mistakes, tables and mind maps of every unit in one place.', 'परीक्षा से पहले की रात: सभी इकाइयों की ट्रिक्स, चित्र, फ़्लैशकार्ड, आम गलतियाँ, तालिकाएँ और माइंड मैप एक जगह।'],
    ['🍅', 'Focus mode', 'ध्यान मोड', 'Silence your phone, pick one task and study in Pomodoro rounds (25 min + 5 min break). Menus and pop-ups disappear until the session ends.', 'फ़ोन साइलेंट करें, एक काम चुनें और पोमोडोरो राउंड में पढ़ें (25 मिनट + 5 मिनट विराम)। सत्र ख़त्म होने तक मेनू और पॉप-अप छिप जाते हैं।'],
    ['⇅', 'Top bar', 'ऊपर की पट्टी', 'Switch between NET, MSc or both, and between English, Hindi or both languages.', 'NET, MSc या दोनों के बीच बदलें, और अंग्रेज़ी, हिंदी या दोनों भाषाओं के बीच।']
  ];
  function guideList() {
    return `<ul class="guide">${GUIDE.map(g => `<li><b class="gi">${g[0]}</b><div><b>${S.lang === 'hi' ? g[2] : g[1]}</b><div class="small">${S.lang === 'hi' ? g[4] : g[3]}${S.lang === 'both' ? '<div class="hi">' + g[4] + '</div>' : ''}</div></div></li>`).join('')}</ul>`;
  }
  routes.help = () => `<div class="stack"><a href="#/more" class="small">← More</a><span class="eyebrow">Guide</span><h1>How to use Saathi</h1></div>
    <section class="card">${guideList()}</section>
    <section class="card stack"><h3>A good study day</h3><ol class="small">
      <li>Open <b>Today</b> and start the first task.</li>
      <li>For each topic: read the lesson steps, look at the diagrams and draw one in your notebook, read the trick, then answer the self-check cards.</li>
      <li>Do the topic's MCQs. Read the explanation even when you are right.</li>
      <li>Tick the task. Before sleeping, spend 15 minutes in <b>Revise → Flashcards</b> and <b>Redo my wrong answers</b>.</li></ol></section>
    <section class="card stack"><h3>What the labels mean</h3>
      <div class="row small">${lvPill(1)} <span>Foundation — read first</span></div>
      <div class="row small">${lvPill(2)} <span>Core — most exam questions</span></div>
      <div class="row small">${lvPill(3)} <span>Advanced — depth and traps</span></div>
      <div class="row small"><span class="pill t1">Top priority</span><span class="pill t2">High yield</span><span class="pill t3">Fast scan</span> <span>How many marks a unit usually carries</span></div>
      <div class="row small"><span class="pill">Exam pattern</span> <span>Question written in the style the exam uses</span></div></section>`;

  // ---------- MORE ----------
  routes.more = () => {
    const p = S.profile;
    return `<div class="stack"><span class="eyebrow">Settings</span><h1>More</h1></div>
      <a class="card row" href="#/help" style="text-decoration:none;color:inherit"><span class="grow"><b>❓ How to use Saathi</b><div class="small muted">A 1-minute guide to every screen</div></span><span class="btn sm ghost">Open</span></a>
      ${p ? `<section class="card stack"><h3>${esc(p.name || 'Your profile')}</h3><div class="small muted">${esc(p.background || '')}</div>
        <ul class="small">${hasNet() ? `<li><b>${esc(p.net.name)}</b> — ${fmtDate(p.net.date, { day: 'numeric', month: 'long', year: 'numeric' })}${p.net.shift ? ', ' + P.SHIFTS[p.net.shift].label : ''}${p.net.paper1 ? ' · Paper 1 + 2' : ' · Paper 2'}</li>` : ''}
        ${hasMsc() ? `<li><b>${esc(p.msc.course)}</b>${p.msc.university ? ' (' + esc(p.msc.university) + ')' : ''}: ${p.msc.papers.map(x => esc(x.name) + ' — ' + (x.date ? fmtDate(x.date) : 'no date')).join('; ') || 'no papers added'}</li>` : ''}
        <li>${p.hours} h weekdays · ${p.weekendHours} h weekends · start ${esc(p.start)}</li></ul>
        <a class="btn sm" href="#/setup">Edit setup</a></section>` : '<a class="btn" href="#/setup">Set up your plan</a>'}
      <section class="card stack"><h3>Display</h3>
        <div class="row between"><span class="small">Language</span><span class="seg" id="lseg">${[['en', 'English'], ['hi', 'हिन्दी'], ['both', 'Both']].map(([v, n]) => `<button aria-pressed="${S.lang === v}" data-l="${v}">${n}</button>`).join('')}</span></div>
        <div class="row between"><span class="small">Text size</span><span class="seg" id="zseg">${[['s', 'A−'], ['m', 'A'], ['l', 'A+']].map(([v, n]) => `<button aria-pressed="${(S.size || 'm') === v}" data-z="${v}">${n}</button>`).join('')}</span></div>
        <div class="row between"><span class="small">Theme</span><span class="seg" id="tseg">${[['', 'Auto'], ['light', 'Light'], ['dark', 'Dark']].map(([v, n]) => `<button aria-pressed="${S.theme === v}" data-t="${v}">${n}</button>`).join('')}</span></div>
      </section>
      <section class="card stack"><h3>Exam patterns</h3>
        <div class="small"><b>UGC NET (CBT):</b> 150 questions, 300 marks, 3 hours without a break. Paper 1: 50 questions (100 marks); Paper 2 Geography: 100 questions (200 marks). +2 per correct answer, <b>no negative marking</b>. Strategy: Paper 1 in ≈50 min, Paper 2 in ≈2 h, last 10 min for marked questions.</div>
        <div class="small"><b>MSc / university (descriptive):</b> check your own question-paper format (number of long and short questions, choice). Plan ≈1.5 min per mark, write with sub-headings, always add a diagram or map and an Indian example.</div>
      </section>
      <section class="card stack"><h3>Your data</h3><p class="small muted">Progress is saved only on this device. Download a backup to move to another phone.</p>
        <div class="row"><button class="btn sm ghost" id="exp">Download backup</button><label class="btn sm ghost">Restore backup<input type="file" id="imp" accept="application/json" hidden></label><button class="btn sm danger" id="reset">Reset everything</button></div></section>
      <section class="card stack small"><h3>About</h3><p>Saathi is a study planner with bilingual notes, mind maps, MCQs and mocks for Geography exams — UGC NET (Paper 1 + 2) and MSc Geography. Add it to your home screen from the browser menu to use it like an app; it works offline after the first visit.</p>
        <p class="muted">Notes are written for quick learning; for anything that looks doubtful, check the standard book listed in the unit. Questions marked "Exam pattern" follow the style NTA uses — they are not copies of past papers.</p></section>`;
  };
  routes.more.after = () => {
    $$('#lseg button').forEach(b => b.addEventListener('click', () => { S.lang = b.dataset.l; save(); rerender(); }));
    $$('#zseg button').forEach(b => b.addEventListener('click', () => { S.size = b.dataset.z; save(); rerender(); }));
    $$('#tseg button').forEach(b => b.addEventListener('click', () => { S.theme = b.dataset.t; save(); rerender(); }));
    $('#exp').addEventListener('click', () => { const blob = new Blob([JSON.stringify(S)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'saathi-backup-' + todayISO() + '.json'; a.click(); });
    $('#imp').addEventListener('change', e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const o = JSON.parse(t); if (!o || typeof o !== 'object' || !('done' in o)) throw 0; localStorage.setItem(KEY, JSON.stringify(o)); location.reload(); } catch (err) { toast('Not a Saathi backup file'); } }); });
    $('#reset').addEventListener('click', () => { if (confirm('Delete all progress, notes and your plan from this device?')) { localStorage.removeItem(KEY); location.hash = '#/setup'; location.reload(); } });
  };

  // ---------- boot ----------
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  // a plan built on an earlier day still works; offer to rebuild if dates have moved on
  route();
})();
