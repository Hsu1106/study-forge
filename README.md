# study-forge

**Hand Claude your study material. Get a course, a tutor and an exam, and keep what you learn.**

[繁體中文](README.zh-TW.md)

study-forge is a [Claude Code](https://claude.com/claude-code) skill that turns PDFs, slides, papers, web pages, notes, a code repository, or just a topic into a complete learning workflow. It is an orchestrator: it runs a seven-phase method grounded in learning science, and calls specialised companion skills for diagrams, explainers and interviews.

```
/study-forge lecture-notes.pdf
```

## The workflow

```mermaid
flowchart LR
    A[1 Intake<br/>mission] --> B[2 Ingest<br/>knowledge map]
    B --> C[3 Path<br/>diagnostic + gates]
    C --> D[4 Visualize<br/>one short lesson]
    D --> E[5 Tutor<br/>Socratic + mastery gate]
    E -- next objective --> D
    E -- all objectives pass --> F[6 Retain<br/>flashcards, spaced review, exam]
    F --> G[7 Apply & grill<br/>transfer to real work]
```

| Phase | What happens | You get |
|-------|--------------|---------|
| 1 Intake | Round-based interview: why you are learning this, how deep, by when, in what format | `MISSION.md` |
| 2 Ingest & map | Reads each source by type (paper, book, slides, repo), splits it into concepts with prerequisites and citations | `map/`, a wikilinked knowledge base |
| 3 Path | Diagnostic questions place you at a level from 0 to 5 on each objective; objectives are ordered by prerequisite | `PATH.md`, an ASCII skill map |
| 4 Visualize | Routes each concept to the best visual tool by the shape of the idea, and builds one short lesson | `lessons/0001-*.html`, cheat sheets |
| 5 Tutor | One question at a time, no answers handed out, explain-it-back, strict evidence-based gates, surprise reviews | learning records |
| 6 Retain | Minimum-information flashcards, reviews at day 1/3/7/14/30, a blueprinted final exam | `cards.tsv` (Anki), `exam/` |
| 7 Apply & grill | Transfer to your real situation, first-principles reasoning, then a grilling of your plan | a plan that survives questions |

Everything is saved in `study/<topic>/`, so you can stop and resume in another session or on another machine.

**Modes:** `full` (default), `quick` (for "the exam is tomorrow"), or `only <phase>` ("just make flashcards").

## Why it works

- **Mission first.** Every map, lesson and question is chosen against why you are learning. (Matt Pocock's `teach`)
- **Mastery gates, not vibes.** A level rises only after two independent checks, including delayed recall. (DeepTutor's Mastery Path)
- **Retrieval over re-reading.** Socratic questions, explain-it-back, spacing and interleaving build long-term storage strength rather than short-term fluency.
- **The right picture for the idea.** Processes get steppers, structures get diagrams, machines get 3D simulators, abstract ideas get metaphors.

## Install

**As a plugin** (inside Claude Code):

```
/plugin marketplace add Hsu1106/study-forge
/plugin install study-forge
```

**As a plain skill:** copy `skills/study-forge/` to `~/.claude/skills/study-forge/`.

### Companion skills (recommended)

study-forge works on its own with built-in fallbacks (plain HTML and Mermaid), but it is much better with companions. The installer clones each one from its author's repository and copies only the skill folder. Nothing from those repositories is run.

```bash
node scripts/install-companions.mjs          # core: visual-explainer, seecode, grilling
node scripts/install-companions.mjs --all    # + excalidraw, teardown, anatomy, xiaohei illustrations
node scripts/install-companions.mjs --list
```

| Companion | Used for | Author |
|-----------|----------|--------|
| [visual-explainer](https://github.com/nicobailon/visual-explainer) | default lesson pages | nicobailon |
| [seecode](https://github.com/Aryanutkarsh/seecode) | 45 diagram types, format conversion, code maps | Aryanutkarsh |
| [grilling](https://github.com/mattpocock/skills) | intake and plan interviews | Matt Pocock |
| [excalidraw-diagram](https://github.com/coleam00/excalidraw-diagram-skill) | editable whiteboard diagrams | coleam00 |
| [teardown](https://github.com/elvarofficial/teardown) | interactive 3D machine simulators | elvarofficial |
| [anatomy](https://github.com/wheresryan22/anatomy) | premium isometric metaphor figures | wheresryan22 |
| [ian-xiaohei-illustrations](https://github.com/helloianneo/ian-xiaohei-illustrations) | hand-drawn Chinese metaphor illustrations | Ian |
| [Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) (plugin) | knowledge graphs of repos and wikis | KnowifyLab |

Heavy companions (Playwright, npm installs, hour-long renders) are never used without asking you first.

## Repository layout

```
.claude-plugin/          plugin + marketplace manifests
skills/study-forge/
  SKILL.md               the orchestrator: principles, phases, modes, companion routing
  phases/                one instruction file per phase, read only when entered
scripts/
  companions.json        single source of truth for companion skills
  install-companions.mjs installer (git + Node, no dependencies)
  check.mjs              static checks: frontmatter, links between files, companion table
examples/                sample study workspaces
```

## Development

```bash
node scripts/check.mjs
```

## Credits

study-forge's method draws on [DeepTutor](https://github.com/HKUDS/DeepTutor) (HKUDS), its EduHub community skills (NoxsMedia's explain-it-back, learn-to-apply and unblock-reading; hongruilin's six-step reading, first principles and transfer; Der-Zauberberg-52's paper-reading notes; the official concept-explainer, flashcard-deck, exam-blueprint and learning-path skills), and Matt Pocock's [`teach` and `grilling`](https://github.com/mattpocock/skills). The phase instructions are written from scratch; see [NOTICE.md](NOTICE.md).

## License

[MIT](LICENSE)
