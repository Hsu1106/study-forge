# Phase 6 — Retain

Goal: turn "I can do it now" into "I can still do it in a month". Fluency feels like mastery but fades; retrieval, spacing and interleaving are what last.

## 6.1 Flashcards

- **One fact per card.** Keep each card as small as it can be.
- **Test recall, not recognition.** Prefer "why" and "how" over "what".
- **Reverse cards** for important relations; **cloze** cards where a sentence carries the idea.
- Draw 10–30 cards from `map/` and from `records/`, especially the learner's own past misconceptions. Order them easy to hard.
- Write `cards.tsv` for Anki import: `front<TAB>back<TAB>tags`, tagged by objective. Tell the learner how to import it (Anki → File → Import, separator: Tab).

## 6.2 Spaced review

Schedule reviews in `PROGRESS.md` at day 1, 3, 7, 14 and 30 after an objective passes. In each review:

- No warning, and mix objectives (interleaving).
- Two or three recall questions plus one question that applies the idea to a new case.
- A failure lowers the level by one, restarts the intervals, and gets a learning record.

List the upcoming review dates for the learner so they can put them in their own calendar or to-do app.

## 6.3 Final exam

When every objective is at its target level, build a mixed exam:

- Confirm scope, level, length, and the balance of recall versus application with the learner first.
- Difficulty roughly 30% easy, 50% medium, 20% hard. Tag every item with its objective and difficulty.
- At least one item per objective, plus one integrative problem that needs several objectives at once.
- For multiple choice: options of equal length, the correct position varied, and no formatting that gives the answer away.
- Write `exam/exam.md` (or an interactive HTML page), `exam/answers.md` with the reasoning and why each distractor is wrong, and `exam/blueprint.md` with the coverage table.

Grade item by item. If an item turns out ambiguous once the learner answers (two options are defensible), void it, tell the learner, and note the flaw and a fix in `exam/answers.md`.

Pass → show the final skill map and the weakest areas, then go to phase 7. Fail → back to phase 5 for the weak objectives.
