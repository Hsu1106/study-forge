# Phase 3 — Path

Goal: order the map into what to learn first, and define what "passed" means for each step.

## 3.1 Objectives

Pick 4–10 **objectives** from the map. For a broad topic, make a two-level tree and start with one branch. An objective is something the learner can *do*, not a chapter title:

- ✗ "Chapter 3: Ownership shares"
- ✓ "Compute one owner's share of the land area from a title record"

## 3.2 Diagnostic

Tell the learner you will ask a few questions first to find their starting point. Ask 3–5 questions, easy to hard, one at a time, spread across the objectives. **Teach nothing until the diagnostic is over.** Place each objective on this scale:

```
0 unaware · 1 heard of it · 2 can follow along · 3 can do it with help
4 can do it alone · 5 can teach it and handle edge cases
```

## 3.3 Skill map

Render it as ASCII after every level change and whenever the learner asks for progress:

```
Topic: <topic>                            overall: ██████░░░░ 58%
---------------------------------------------------------------
objective A              [████████░░]  4/5  ✓ independent
objective B              [██████░░░░]  3/5  ← current focus
objective C              [██░░░░░░░░]  1/5
---------------------------------------------------------------
```

## 3.4 Path

Write `PATH.md`, one entry per objective:

- **Objective** and target level (from the mission, default 4)
- **Prerequisites**: objectives that must pass first
- **Material**: map notes, and the lesson to build in phase 4
- **Gate**: what counts as passing (two or more independent checks, at least one of them delayed, unprompted recall)
- **Time estimate**, fitted to the deadline in the mission

Order by prerequisites first. Among objectives at the same depth, take the one closest to the mission first.

## 3.5 Confirm

Show the initial skill map and a summary of the path, propose a starting point, and let the learner change it. Then write both into `PROGRESS.md`.
