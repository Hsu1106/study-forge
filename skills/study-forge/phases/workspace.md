# Workspace layout

```
study/<topic-slug>/
├── MISSION.md          why the learner is learning this, what they will do with it, deadline, target depth
├── PROGRESS.md         current phase, skill map, review schedule, sticking points
├── NOTES.md            the learner's preferences about how they like to be taught
├── sources/
│   ├── INDEX.md        one line per source: file or URL, type, trust level, read or not
│   └── <slug>.md       reading notes per source
├── map/                knowledge map as a wiki of wikilinked notes
│   ├── index.md        concept list, prerequisite order, open questions
│   └── <concept>.md    one concept per note, linked with [[wikilinks]]
├── PATH.md             learning path: objectives, prerequisites, gates
├── lessons/
│   ├── assets/         one shared stylesheet and reusable components
│   └── 0001-<name>.html one short lesson per objective
├── visuals/            diagram sources and exports (.excalidraw, seecode specs, PNG, SVG)
├── reference/          cheat sheets and GLOSSARY.md, the pages the learner will come back to
├── records/
│   └── 0001-<name>.md  learning records: what was learned, the misconception, how it was fixed
├── cards.tsv           flashcards, Anki import format
└── exam/               exam, answer key, coverage blueprint
```

`map/` follows the "LLM wiki" pattern (an `index.md` plus wikilinked notes), so a knowledge-graph tool such as Understand-Anything's `/understand-knowledge` can read it.

## PROGRESS.md template

```markdown
# <Topic> — progress
- Mode: full | quick
- Phase: <1-7> <name>
- Updated: YYYY-MM-DD

## Skill map
<ASCII skill map, see phases/3-path.md>

## Reviews due
| Objective | Last | Next | Result |
|-----------|------|------|--------|

## Sticking points and misconceptions
- ...

## Next
- ...
```

## Learning record template

```markdown
# 000N <short title>
- Date: YYYY-MM-DD
- Objective: <objective> (level a → b)

## What clicked
## The misconception, in the learner's words
## What fixed it
## Revisit when
```

## Rules

- Number lessons and records upward (0001, 0002, …). Never overwrite an earlier one.
- Once `reference/GLOSSARY.md` exists, every lesson uses its terms.
- If the material contains personal data (names, ID numbers, addresses), do not copy it into notes, lessons or visuals. Use placeholders.
- All lessons link the same stylesheet in `lessons/assets/` (or the visual-explainer kit), so the set reads as one course.
