/* Saathi planner — pure functions, no DOM. Works in the browser (window.SaathiPlan) and in node (module.exports) for testing.

   Input: the student's profile (which exams, dates, hours, confidence per unit), the set of topics already done,
   the content units, and today's date. Output: a day-by-day list of tasks.

   How it plans
   - Every exam is an "event" with a date and the units it covers. UGC NET = Paper 2 (Geography) + optional Paper 1, run as two
     queues sharing each day 70/30. Each MSc / university paper is its own event with the units the student mapped to it.
   - The day before an exam is kept for revision (and a full mock for objective exams); the exam day holds the exam itself.
   - Remaining days are filled earliest-exam-first, topic by topic, followed by a practice block when a unit ends.
     A topic already covered for an earlier exam is not taught again for a later one — it shows up in that exam's revision instead.
   - If the hours needed exceed the hours available before an exam, every topic is shortened, high-priority units least
     (tier 1 keeps most of its time, tier 3 becomes a fast scan of key points and tricks).
   - Days left over after the first pass become revision rounds, weak-area practice and extra mocks.
*/
(function (root) {
  'use strict';

  const NET_P2_ORDER = ['g1', 'g2', 'g8', 'g9', 'g5', 'g6', 'g10', 'g3', 'g4', 'g7'];
  const NET_P1_ORDER = ['p1', 'p2', 'p6', 'p7', 'p5', 'p8', 'p10', 'p3', 'p4', 'p9'];
  const CONF = { weak: 1.25, ok: 1, strong: 0.6 };
  const TIER_BIAS = { 1: 1.25, 2: 1, 3: 0.7 };
  const SHIFTS = { '1': { start: '09:00', end: '12:00', label: 'Shift I' }, '2': { start: '15:00', end: '18:00', label: 'Shift II' } };

  function addDays(iso, n) {
    const [y, m, d] = iso.split('-').map(Number);
    const t = new Date(Date.UTC(y, m - 1, d + n));
    return t.toISOString().slice(0, 10);
  }
  function diffDays(a, b) { // b - a in days
    const p = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
    return Math.round((p(b) - p(a)) / 86400000);
  }
  function weekday(iso) { const [y, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); }

  function events(profile, track) {
    const ev = [];
    const p = profile || {};
    if ((track === 'net' || track === 'both') && p.net && p.net.on && p.net.date) {
      const queues = [{ paper: 2, units: NET_P2_ORDER.slice(), share: p.net.paper1 ? 0.7 : 1 }];
      if (p.net.paper1) queues.push({ paper: 1, units: NET_P1_ORDER.slice(), share: 0.3 });
      const sh = SHIFTS[p.net.shift] || null;
      ev.push({ id: 'net', track: 'net', mode: 'mcq', date: p.net.date, name: p.net.name || 'UGC NET', time: sh ? sh.start + '–' + sh.end + ' (' + sh.label + ')' : '', queues });
    }
    if ((track === 'msc' || track === 'both') && p.msc && p.msc.on) {
      (p.msc.papers || []).forEach((x, i) => {
        if (!x.date || !x.units || !x.units.length) return;
        ev.push({ id: 'msc' + i, track: 'msc', mode: 'write', date: x.date, name: x.name || ('Paper ' + (i + 1)), time: x.time || '', queues: [{ paper: 2, units: x.units.slice(), share: 1 }] });
      });
    }
    ev.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
    return ev;
  }

  function capFor(profile, iso) {
    const wd = weekday(iso);
    const h = (wd === 0 || wd === 6) ? (profile.weekendHours ?? profile.hours ?? 4) : (profile.hours ?? 4);
    const busy = (profile.busy || []).includes(iso);
    return Math.round((busy ? h / 2 : h) * 60);
  }

  function build(opts) {
    const { profile, track, today, units, done = {}, extraDone = {} } = opts;
    const U = {}; units.forEach(u => { U[u.id] = u; });
    const evs = events(profile, track).filter(e => e.date >= today);
    if (!evs.length) return { days: [], events: [], notes: [] };
    const last = evs[evs.length - 1].date;
    const days = [];
    for (let d = today; d <= last; d = addDays(d, 1)) days.push({ date: d, cap: capFor(profile, d), tasks: [], reserved: false });
    const dayIdx = iso => diffDays(today, iso);
    const notes = [];

    // 1. exam days and the day before each exam
    evs.forEach(e => {
      const i = dayIdx(e.date);
      const day = days[i];
      day.tasks.push({ kind: 'exam', ev: e.id, track: e.track, min: 0, label: { en: e.name + ' — exam' + (e.time ? ' · ' + e.time : ''), hi: e.name + ' — परीक्षा' + (e.time ? ' · ' + e.time : '') } });
      if (e.mode === 'mcq' && e.time && e.time.startsWith('15')) {
        day.tasks.unshift({ kind: 'revise', ev: e.id, track: e.track, min: 60, light: true, units: [], label: { en: 'Morning: light revision — tricks, tables, book–author list. No new topics.', hi: 'सुबह: हल्का रिवीज़न — ट्रिक्स, टेबल, पुस्तक–लेखक सूची। कोई नया टॉपिक नहीं।' } });
      }
      day.cap = 0; day.reserved = true; day.exam = true;
    });
    evs.forEach(e => {
      const i = dayIdx(e.date) - 1;
      if (i < 2) return; // too close: keep the days for learning
      const day = days[i];
      if (day.exam || day.reserved) return;
      const allUnits = e.queues.flatMap(q => q.units);
      if (e.mode === 'mcq') {
        day.tasks.push({ kind: 'mock', ev: e.id, track: e.track, min: 180, label: { en: 'Full mock test (exam timing, 3 hours) — then review every wrong answer', hi: 'पूरा मॉक टेस्ट (परीक्षा जैसा, 3 घंटे) — फिर हर गलत उत्तर को समझें' } });
        day.tasks.push({ kind: 'revise', ev: e.id, track: e.track, min: Math.max(60, day.cap - 180), units: allUnits, label: { en: 'Final revision: all tricks, tables, weak areas', hi: 'अंतिम रिवीज़न: सभी ट्रिक्स, टेबल, कमज़ोर हिस्से' } });
      } else {
        day.tasks.push({ kind: 'revise', ev: e.id, track: e.track, min: Math.round(day.cap * 0.6), units: allUnits, label: { en: 'Revise ' + e.name + ': key points, diagrams, answer structures', hi: e.name + ' का रिवीज़न: मुख्य बिंदु, चित्र, उत्तर का ढाँचा' } });
        day.tasks.push({ kind: 'write', ev: e.id, track: e.track, min: Math.round(day.cap * 0.4), units: allUnits, label: { en: 'Write 2 timed answers (one long, one short) and check against the outline', hi: '2 उत्तर समय सीमा में लिखें (एक लंबा, एक छोटा) और आउटलाइन से मिलाएँ' } });
      }
      day.cap = 0; day.reserved = true;
    });

    // 2. work items per exam, in exam order; topics claimed by an earlier exam are not repeated
    const claimed = new Set();
    evs.forEach(e => {
      e.queues.forEach(q => {
        q.items = [];
        q.units.forEach(uid => {
          const u = U[uid]; if (!u) return;
          const conf = CONF[(profile.conf || {})[uid]] || 1;
          const per = (u.hours || 3) * 60 * conf / Math.max(1, u.topics.length) * (e.mode === 'write' ? 1.2 : 1);
          let any = false;
          u.topics.forEach(t => {
            if (done[t.id] || extraDone[t.id] || claimed.has(t.id)) return;
            claimed.add(t.id); any = true;
            q.items.push({ type: 'topic', unit: uid, topic: t.id, min: per, full: per, tier: u.tier || 2 });
          });
          if (any) q.items.push({ type: 'practice', unit: uid, min: e.mode === 'write' ? 35 : 25, tier: u.tier || 2 });
        });
      });
    });

    // 3. compress when time is short. Exams are taken in date order: whatever an earlier exam used is not free for a later one.
    //    A topic that had to be fast-scanned for an earlier exam is studied properly again for a later exam that covers it.
    let avail = 0, cursor = 0, used = 0, worst = null;
    const fastTopics = new Map();
    evs.forEach(e => {
      e.queues.forEach(q => {
        for (const [tid, ft] of fastTopics) {
          if (!q.units.includes(ft.unit)) continue;
          q.items.push({ type: 'topic', unit: ft.unit, topic: tid, min: ft.full, full: ft.full, tier: ft.tier, deepen: true });
          fastTopics.delete(tid);
        }
      });
      const end = dayIdx(e.date);
      for (; cursor < end; cursor++) avail += days[cursor].reserved ? 0 : days[cursor].cap;
      const items = e.queues.flatMap(q => q.items);
      const need = items.reduce((s, it) => s + it.min, 0);
      const free = Math.max(0, avail - used);
      const scale = need > 0 ? free / need : 1;
      if (scale < 0.98) {
        items.forEach(it => {
          const f = it.type === 'practice' ? Math.max(0.6, Math.min(1, scale)) : Math.max(0.3, Math.min(1, scale * TIER_BIAS[it.tier]));
          it.min = it.min * f; it.fast = it.type === 'topic' && f < 0.6;
        });
        if (!worst || scale < worst.scale) worst = { scale, need, free, name: e.name };
        items.forEach(it => { if (it.fast) fastTopics.set(it.topic, { unit: it.unit, full: (it.full || it.min) * (e.mode === 'write' ? 1 : 1.2), tier: it.tier }); });
      }
      used += items.reduce((s, it) => s + it.min, 0);
    });
    const compressed = !!worst;
    if (worst) {
      const nh = Math.round(worst.need / 60), fh = Math.round(worst.free / 60);
      notes.push({ kind: 'crash', en: `Time is short for ${worst.name}: the full first pass needs about ${nh} h, and about ${fh} h of study time is free before it. The plan keeps the most time for high-priority units; lower-priority topics are marked "fast scan" (read key points and tricks, then do the MCQs).`, hi: `${worst.name} के लिए समय कम है: पूरी पढ़ाई के लिए लगभग ${nh} घंटे चाहिए और उससे पहले लगभग ${fh} घंटे उपलब्ध हैं। ज़्यादा महत्व वाली इकाइयों को अधिक समय दिया गया है; कम महत्व वाले टॉपिक "फ़ास्ट स्कैन" हैं (मुख्य बिंदु और ट्रिक्स पढ़ें, फिर MCQ करें)।` });
    }

    // 4. fill free days earliest-exam-first
    const pending = e => e.queues.some(q => q.items.length);
    days.forEach((day, di) => {
      if (day.reserved) return;
      let left = day.cap;
      let guard = 0;
      while (left > 10 && guard++ < 50) {
        const e = evs.find(x => dayIdx(x.date) > di && pending(x));
        if (!e) break;
        const live = e.queues.filter(q => q.items.length);
        const shareSum = live.reduce((s, q) => s + q.share, 0);
        const start = left;
        live.forEach(q => {
          let budget = start * q.share / shareSum;
          while (q.items.length && budget > 10) {
            const it = q.items[0];
            const take = it.min <= budget + 12 ? it.min : budget;
            pushWork(day, e, it, Math.round(take), take < it.min);
            it.min -= take; budget -= take; left -= take;
            if (it.min < 5) q.items.shift(); else it.part = true;
          }
        });
        if (left >= start - 1) break;
      }
      // 5. spare time → revision / weak-area practice for the next exam
      if (left > 30) {
        const e = evs.find(x => dayIdx(x.date) > di);
        if (e) {
          const uids = e.queues.flatMap(q => q.units);
          const r = day.date.split('-').reduce((a, b) => a + Number(b), 0);
          const pick = [0, 1, 2].map(k => uids[(r + k * 3) % uids.length]).filter((v, i, a) => a.indexOf(v) === i);
          const spareMock = e.mode === 'mcq' && left >= 150 && di > 0 && (dayIdx(e.date) - di) % 4 === 0;
          if (spareMock) day.tasks.push({ kind: 'mock', ev: e.id, track: e.track, min: 150, mini: true, label: { en: 'Practice mock (75 questions, 90 min) — then review', hi: 'अभ्यास मॉक (75 प्रश्न, 90 मिनट) — फिर समीक्षा' } });
          else {
            const r1 = Math.min(Math.round(left), 180);
            day.tasks.push({ kind: 'revise', ev: e.id, track: e.track, min: r1, units: pick, label: { en: 'Revision round: re-read tricks & key points of these units', hi: 'रिवीज़न राउंड: इन इकाइयों की ट्रिक्स और मुख्य बिंदु दोबारा' } });
            left -= r1;
            if (left > 45) {
              const m2 = Math.min(Math.round(left), e.mode === 'write' ? 90 : 75);
              if (e.mode === 'write') day.tasks.push({ kind: 'write', ev: e.id, track: e.track, min: m2, units: pick, label: { en: 'Answer writing: 2 long answers from these units, timed', hi: 'उत्तर लेखन: इन इकाइयों से 2 लंबे उत्तर, समय सीमा में' } });
              else day.tasks.push({ kind: 'practice', ev: e.id, track: e.track, min: m2, mixed: true, label: { en: 'Mixed MCQs: 30 new questions + redo wrong ones', hi: 'मिश्रित MCQ: 30 नए प्रश्न + गलत वाले दोबारा' } });
            }
          }
        }
      }
    });

    // anything that still did not fit goes to the revision day as a fast scan
    evs.forEach(e => {
      const rest = e.queues.flatMap(q => q.items.filter(it => it.type === 'topic'));
      if (!rest.length) return;
      const i = Math.max(0, dayIdx(e.date) - 1);
      const one = rest.every(it => it.unit === rest[0].unit);
      const fastMin = Math.min(rest.length * 10, 150);
      days[i].tasks.forEach(t => { if (t.kind === 'revise' && !t.light) t.min = Math.max(30, t.min - fastMin); });
      days[i].tasks.unshift({ kind: 'learn', ev: e.id, track: e.track, fast: true, unit: one ? rest[0].unit : null, topics: rest.map(it => it.topic), min: fastMin, label: { en: 'Fast scan (did not fit earlier): key points + tricks only', hi: 'फ़ास्ट स्कैन (पहले समय नहीं मिला): केवल मुख्य बिंदु + ट्रिक्स' } });
    });

    days.forEach(d => { d.tasks.forEach((t, k) => { t.key = d.date + '|' + k + '|' + t.kind + '|' + (t.unit || t.ev || '') + '|' + (t.topics || []).join(','); }); delete d.cap; });
    return { days, events: evs.map(e => ({ id: e.id, track: e.track, mode: e.mode, date: e.date, name: e.name, time: e.time, units: e.queues.flatMap(q => q.units) })), notes, compressed };
  }

  function pushWork(day, e, it, min, partial) {
    const prev = day.tasks[day.tasks.length - 1];
    if (it.type === 'topic') {
      if (prev && prev.kind === 'learn' && prev.unit === it.unit && prev.ev === e.id && !prev.partial && !partial && prev.min + min <= 130) {
        prev.topics.push(it.topic); prev.min += min; prev.fast = prev.fast || it.fast; return;
      }
      day.tasks.push({ kind: 'learn', ev: e.id, track: e.track, unit: it.unit, topics: [it.topic], min, fast: !!it.fast, partial: partial || !!it.part });
    } else {
      day.tasks.push({ kind: e.mode === 'write' ? 'write' : 'practice', ev: e.id, track: e.track, unit: it.unit, min });
    }
  }

  const api = { build, events, addDays, diffDays, weekday, SHIFTS, NET_P1_ORDER, NET_P2_ORDER };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SaathiPlan = api;
})(typeof window !== 'undefined' ? window : globalThis);
