# Saathi — exam prep (UGC NET · MSc Geography)

Live: https://pallavsharmaofficial.github.io/netprep/

A study companion that runs on the phone: a setup form, a day-by-day plan worked out from the exam dates,
bilingual (English + Hindi) notes with examples, tables, memory tricks and mind maps, MCQ practice with explanations,
long-answer practice for university papers, timed mock tests, quick revision, bookmarks, notes and weak-area tracking.
No build step, no backend: progress lives in `localStorage` on the device (backup/restore from More).

| File | What it is |
| --- | --- |
| `index.html` | shell: top bar, bottom dock, script tags |
| `app.js` | screens and state (hash routes: today, plan, learn, unit, topic, practice, quiz, write, mock, revise, more, setup) |
| `plan.js` | the planner — pure functions, also runs in node for tests |
| `app.css` | light + dark |
| `data/*.js` | content, one file per unit; format in `data/SCHEMA.md` |
| `sw.js`, `manifest.webmanifest` | offline + install to home screen |

## Exam tracks

The content is exam-neutral. A track decides which units a plan covers and what the topic page shows:

- **UGC NET** — Geography units g1–g10 + Paper 1 units p1–p10 (optional). Objective: MCQs, "how it is asked", mocks.
- **MSc / university** — each paper the student adds, with its date and the units it maps to. Descriptive: answer structures, long-answer questions.
- **Both** — one plan: the earlier exam gets the days before it, a topic learnt for one exam is not repeated for the other.

To add a subject, add its unit files to `data/`, list them in `index.html` and `sw.js`, and add its unit order in `plan.js`.
