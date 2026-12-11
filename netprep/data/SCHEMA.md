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
