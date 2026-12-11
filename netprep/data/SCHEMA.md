# Saathi content format

The content is exam-neutral: the same Geography units serve objective exams (UGC NET / SET, MCQs) and university exams (MSc Geography, descriptive answers). Paper 1 units (p1..p10) are the general-aptitude paper of NET.

Every file in `data/` is a plain script that adds to one global object. No build step.

```js
window.NETDATA = window.NETDATA || { units: [], questions: [] };

window.NETDATA.units.push({
  id: 'g1',                       // g1..g10 = Paper 2 Geography units, p1..p10 = Paper 1 units
  paper: 2,                       // 1 or 2
  code: 'Unit I',
  title: { en: 'Geomorphology', hi: 'भू-आकृति विज्ञान' },
  tier: 1,                        // 1 = ultra-high priority, 2 = high, 3 = fast scan (Paper 1 units: use 1/2/3 by marks ROI)
  weight: { en: '~8–10 questions', hi: '~8–10 प्रश्न' },
  hours: 5,                       // honest estimate of first-pass study hours for an MSc-level student
  overview: { en: '...', hi: '...' },          // 2–4 sentences: what this unit is and how NTA asks it
  sources: ['Savindra Singh — Geomorphology', 'NCERT XI Fundamentals of Physical Geography'], // real, standard books only
  topics: [{
    id: 'g1-t1',
    title: { en: 'Continental Drift & Plate Tectonics', hi: 'महाद्वीपीय विस्थापन एवं प्लेट विवर्तनिकी' },
    concept: { en: '<p>HTML…</p>', hi: '<p>HTML…</p>' },   // simple-language explanation, may use <p>, <ul>, <li>, <b>, <br>
    keyPoints: [ { en: '…', hi: '…' } ],                    // 5–10 exam-ready one-liners
    example: { en: '…', hi: '…' },                          // real-world / Indian example
    table: { title: 'Davis vs Penck', head: ['', 'Davis', 'Penck'], rows: [['Year', '1899', '1924']] }, // optional; English is fine in tables
    trick: { en: '…', hi: '…' },                            // memory trick / mnemonic
    mindmap: { label: 'Plate Tectonics', children: [ { label: 'Boundaries', children: [ { label: 'Divergent — Mid-Atlantic Ridge' } ] } ] },
    asked: { en: '…', hi: '…' },                            // how objective exams (NET/SET) tend to ask this topic (pattern, not invented years)
    answer: { en: '<p>HTML…</p>', hi: '<p>HTML…</p>' }      // Geography units only: how to write a 10–15 mark descriptive (MSc / university) answer on this topic —
                                                            // intro line, 3–5 body headings with the points under each, which diagram/map to draw, conclusion line
  }],
  descriptive: [                                            // Geography units only: 4–6 university-style long questions with answer outlines
    { q: { en: '…', hi: '…' }, outline: { en: '<ul><li>…</li></ul>', hi: '<ul><li>…</li></ul>' } }
  ]
});

window.NETDATA.questions.push({
  id: 'g1-q1', unit: 'g1', topic: 'g1-t1',
  kind: 'pyq',          // 'pyq' = written in the style/pattern NTA has used; 'practice' = concept check
  q: { en: '…', hi: '…' },                       // may use <br> for List-I/List-II or Assertion/Reason layouts
  options: [ { en: '…', hi: '…' }, 'Same in both languages', '…', '…' ],  // exactly 4; a plain string means same text in both
  answer: 2,            // 0-based index of the correct option
  explain: { en: '…', hi: '…' }
});
```

Rules
- Hindi is real, simple Devanagari Hindi (not Hinglish), keeping standard technical terms in English in brackets the first time, e.g. “समस्थिति (Isostasy)”.
- Facts must be ones you are sure of. Never attach an exam year to a question unless certain; `kind: 'pyq'` only means the pattern.
- Spread correct answers across 0–3. Include NTA formats: direct, match List-I/List-II, Assertion–Reason, chronology, “which is NOT”.

---

# Teacher layer: `data/x/<unit>.js`

A second file per unit adds a teacher-style lesson, labelled diagrams and difficulty levels to the topics above.
It does not repeat or change `data/<unit>.js`; it is keyed by the same topic and question ids.

```js
window.NETDATA = window.NETDATA || { units: [], questions: [] };
window.NETDATA.extra = window.NETDATA.extra || {};
window.NETDATA.qlevel = window.NETDATA.qlevel || {};

Object.assign(window.NETDATA.extra, {
  'g1-t1': {
    level: 1,                 // 1 = Basic (foundation, read first), 2 = Core (where most exam questions come from), 3 = Advanced (depth, traps, toppers' points)
    minutes: 25,              // honest reading + understanding time
    before: { en: '…', hi: '…' },          // "Before you start": 1–2 lines on what to recall first (or link to a simpler idea)
    goals: [ { en: '…', hi: '…' } ],       // 3–4 "After this lesson you will be able to…"
    steps: [                               // THE LESSON — 5 to 8 small steps, like a good teacher in class
      { title: { en: 'Start with a question', hi: '…' }, body: { en: '<p>…</p>', hi: '<p>…</p>' } }
    ],
    diagrams: [                            // labelled diagrams (see SVG rules below)
      { title: { en: '…', hi: '…' }, svg: '<svg class="dg" viewBox="0 0 400 260">…</svg>', caption: { en: '…', hi: '…' } }
    ],
    mistakes: [ { en: '…', hi: '…' } ],    // 2–4 common confusions / exam traps, each with the correct idea
    check: [ { q: { en: '…', hi: '…' }, a: { en: '…', hi: '…' } } ]   // 3–5 quick self-check questions with short answers (flashcards)
  }
});

Object.assign(window.NETDATA.qlevel, { 'g1-q1': 1, 'g1-q2': 3 /* … every question of the unit: 1 easy, 2 medium, 3 hard */ });
```

## How to write the lesson (`steps`)
- Teach, don't list. Each step is 60–150 words: one idea, explained the way a patient teacher talks in class.
- Typical flow: hook question or everyday situation → the basic idea with an analogy → the details step by step → a worked example (Indian where possible) → how it connects to other topics → "remember this in the exam" summary.
- Use <b> for the 2–3 words per step that matter; use <ul> only for genuine lists. Refer to the diagrams ("look at Diagram 1: …").
- Hindi is a real teaching translation in simple Devanagari Hindi, technical terms in English in brackets once.

## SVG diagram rules (they are inlined into the page, so follow exactly)
- Root: `<svg class="dg" viewBox="0 0 400 H" xmlns="http://www.w3.org/2000/svg">` with H between 200 and 440. No width/height attributes, no <style>, no scripts, no external images or fonts, no ids except on markers you never need (use the page's shared markers below).
- Colours only through these classes (they switch for dark mode):
  - fills: `f1` sky/blue, `f2` green, `f3` sand/yellow, `f4` orange/red, `f5` purple, `f6` grey, `f7` water, `f8` earth/brown; stronger versions `F1` `F2` `F3` `F4` for emphasis
  - lines: `ln` (main outline, 1.6), `ln2` (thin muted), `dash` (dashed guide line), `hot` (red emphasis line), `cool` (blue emphasis line)
  - text: `t` (normal, 12), `tb` (bold, 12), `ts` (small muted, 10.5), `tt` (title, 14 bold), `tw` (white text on strong fills)
  - arrows: add `marker-end="url(#arr)"` to a line/path (shared arrowhead defined by the page); `marker-start="url(#arrs)"` for a start arrow
- Text: minimum class `ts`; at most ~28 characters per label line (use two <text> lines if needed); use `text-anchor="middle"` where centred. Keep 8 units of margin from the edges. Labels in English (standard terms); the Hindi `caption` explains what each label means.
- Draw clean schematic diagrams a student would copy into an exam answer: cross-sections, layered circles, flow charts, graphs with labelled axes, zones/rings, hexagon nets, cycles with arrows, comparison side-by-side. Accuracy of labels matters more than art.
- Check every diagram visually: render it (see the agent instructions) and fix overlaps or text running off the canvas.

---

# Extra diagrams: `data/d/<unit>.js`

More labelled diagrams for topics that already have a teacher layer. Same SVG rules as above. They are shown after the topic's
existing diagrams (numbering continues), so never repeat a diagram the topic already has in `data/x/<unit>.js`.

```js
window.NETDATA = window.NETDATA || { units: [], questions: [] };
window.NETDATA.dmore = window.NETDATA.dmore || {};
Object.assign(window.NETDATA.dmore, {
  'g1-t1': [ { title: { en: '…', hi: '…' }, svg: '<svg class="dg" viewBox="0 0 400 H" xmlns="http://www.w3.org/2000/svg">…</svg>', caption: { en: '…', hi: '…' } } ]
});
```
