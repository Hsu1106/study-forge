# Demo: spaced repetition for TOEIC vocabulary

A complete, unedited run of `/study-forge` across three simulated sessions, in Traditional Chinese: all seven phases, four lessons, a final exam and a grilled study plan.

- **Learner:** "小陳", a simulated second-year student preparing for the TOEIC (3,000 words, deadline 2027-03-15). Played by a separate AI agent that never saw the material and was given a persona with four common misconceptions. Its answers are unedited, including the wrong ones.
- **Material:** four English Wikipedia articles (Spaced repetition, Forgetting curve, Leitner system, Testing effect), CC BY-SA 4.0. The teacher reads English sources and teaches in Chinese.
- **Read first:** [`TRANSCRIPT.md`](TRANSCRIPT.md), every message plus the teacher's notes on why it asked what it asked.

![Lesson 1: same 7 reviews, crammed vs spaced](visuals/lesson-0001-curve.jpg)

## Timeline

| Session | Phases | What happens |
|---------|--------|--------------|
| Day 1 (12-17) | 1 → 2 → 3 → 4 → 5 → 6 | Intake, a cited knowledge map, a 4-question diagnostic (1–2/5 everywhere), lesson 1, tutoring, 10 flashcards |
| Day 2 (12-18) | 5 → 4 → 5 (×3) | Surprise review passes O1 (3 → 4), then lessons 2–4 with tutoring |
| Day 9 (12-25) | 6 → 5 → 7 | Final exam (O3, O4 pass; O1 regresses), remediation, three grilling rounds that turn into a daily plan |

## What to look at

| Phase | File | What it shows |
|-------|------|---------------|
| 1 Intake | `MISSION.md`, `NOTES.md` | A round of questions with recommended answers; hints the learner dropped are saved, not corrected |
| 2 Ingest & map | `sources/`, `map/` | 11 wikilinked concept notes with section-level citations; 5 open questions, including a "fact" the learner believed that no source supports |
| 3 Path | `PATH.md` | Objectives phrased as things to *do*; a diagnostic with no teaching |
| 4 Visualize | `lessons/0001–0004` | Four visual-explainer pages: a live forgetting-curve model, card small multiples with a stepper, an embedded **SeeCode** state diagram plus a Leitner simulator, and a review-load simulator with sliders |
| 5 Tutor | `TRANSCRIPT.md`, `records/` | One question at a time; contradictions instead of answers; explain-it-back with single-step repairs; the learner computes his own review load |
| 6 Retain | `cards.tsv`, `exam/` | 13 Anki cards (several from this learner's own mistakes); a blueprinted 7-item exam with an answer key and a coverage table |
| 7 Apply & grill | `reference/每日計畫.md` | Three grilling rounds, seven decisions, each checked against the load model |

## Honest parts worth noticing

- **Levels go down as well as up.** O1 passed on day 2 and regressed in the final exam; it went back to 3/5.
- **The teacher's mistakes are on the record.** Exam item 2 turned out ambiguous and was voided (`exam/answers.md`). In grilling, the teacher found that its own earlier threshold (250 cards) contradicted its own plan and changed it to 300.
- **Not graduated.** The run ends with O1 and O2 at 3/5 pending delayed reviews, because the rules require them.
- **Deviations are logged** in `PROGRESS.md`: the final exam also served as the delayed check for O2–O4, and phase 7 started before every objective passed.

## Attribution

Notes, lessons and cards quote or paraphrase Wikipedia articles (revision ids in `sources/INDEX.md`) and are shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The rest of the repository is MIT. The SeeCode diagram in `visuals/` was generated with [SeeCode](https://github.com/Aryanutkarsh/seecode) (MIT).
