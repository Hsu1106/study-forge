# Phase 4 — Visualize

Goal: for each objective, one **short lesson with a single win**, explained with the picture that best fits the idea.

## 4.1 Pick the tool by the shape of the idea

Ask what shape the concept has, then route. A lesson may mix tools, but each figure makes one claim.

| Shape of the idea | Companion | Cost |
|-------------------|-----------|------|
| A system, process, comparison or sequence of steps that needs a whole page (**default**) | `visual-explainer` | low–medium, needs Node |
| A standard diagram (flowchart, sequence, ER, tree, quadrant, Sankey, timeline, and more), or converting Mermaid, PlantUML or draw.io | `seecode` | low, needs Node 20+ |
| A whiteboard-style concept map the learner wants to edit by hand | `excalidraw-diagram` | medium; its self-check render needs uv and Playwright Chromium (ask first) |
| How a real machine or mechanism works | `teardown` | high; npm install and Playwright (ask first) |
| One flagship figure that turns an abstract idea into an isometric machine | `anatomy` | very high, an hour or more (ask first) |
| A memorable hand-drawn metaphor, in Chinese | `ian-xiaohei-illustrations` | needs an image-generation tool; without one, produce the shot list only |
| A codebase's architecture | Understand-Anything dashboard, or a `seecode` scan | see phase 2 |

Priority: the learner's preference in `NOTES.md`, then the shape of the idea, then cost. When the companion is not installed, use the fallback from the table in `SKILL.md`.

## 4.2 Lesson spec

One self-contained HTML file per lesson: `lessons/0001-<name>.html`.

- **Short.** A few minutes to read; it must fit in working memory. Only the knowledge needed for this objective.
- **One concrete win**, tied directly to the mission. The first line says what the learner will be able to do after reading.
- **Figures first**, few words. Every claim cites its source (file and page, or a URL opened this session).
- **One small exercise** or self-check, with the answer folded away.
- **One primary source** recommended: the best thing to read or watch next.
- **Links** to related lessons and to `reference/`.
- **A closing line** inviting the learner to ask about anything unclear.
- **One shared stylesheet** in `lessons/assets/` (or the visual-explainer kit) so the lessons look like one course.

Also update `reference/`: cheat sheets, formulas, glossary. These are what the learner will come back to, so make them printable.

## 4.3 How to explain in words

Layer it: a one-line version → why it matters → one analogy, and where the analogy breaks → one worked example → one check question. Start shallow and go deeper on request. Define terms inline.

## 4.4 Check, then deliver

If a companion's own visual self-check cannot run (visual-explainer needs `playwright-core` for it), open the page in a browser yourself and check it at desktop and phone widths: labels inside the frame, controls working, the first screen showing the answer. Do not install the missing package without asking.

Open the lesson for the learner (`start <file>` on Windows, `open <file>` on macOS, `xdg-open <file>` on Linux), say in one line what to take away, then go to phase 5 for this objective. Do not build every lesson up front: build one, tutor it to the gate, then build the next.
