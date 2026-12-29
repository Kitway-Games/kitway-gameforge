---
name: game-core-loop-design
description: "Craft tight, immediately understandable, rewarding core gameplay loops that motivate replay inside browser play sessions. Use when working on core loop, make game fun, gameplay loop, replayability."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "I"
---

# Game Core Loop Design

## Purpose
Craft tight, immediately understandable, rewarding core gameplay loops that motivate replay inside browser play sessions.

## Activation Conditions
Activate this specialist when the task involves:
- core loop
- make game fun
- gameplay loop
- replayability
- player goal
- boring game

## When Not to Activate
Do not load this skill for:
- GLB header parse
- nginx headers
- TypeScript tsconfig

## Required Inputs
Premise, player actions, session duration target, risk/reward structure.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-design-quality.md` rules before making version-dependent changes. Review `docs/research/poki-public-practices.md` for baseline context.

## Decision Rules
Ensure the core 15-30 second loop feels genuinely engaging in graybox BEFORE investing in progression trees or fancy UI.

## Step-by-Step Workflow
1. Map Action -> Immediate Feedback -> State Change -> Reward -> Escalation/Risk.
2. Define crisp micro-goals (every 5-15s) and session goals (every 1-3 min).
3. Eliminate dead waiting time between failure and retry (aim for <1s instant restart).
4. Ensure skill decisions matter (meaningful risk vs reward trade-off).
5. Test graybox loop with objective criteria before adding meta-features.

## Tool Selection
Use repository tooling where available: standards/game-design-quality.md, docs/research/poki-public-practices.md.

## Practical Example
```text
Micro-Loop (5-30s):  Observe cue -> Commit input -> Clear feedback -> Small reward/tension
Session Loop (2-5m): Complete level/lap -> Grade/score -> Instant <1s Retry or Next
```


## Required Outputs
Core loop diagram, timing beats, risk-reward table, playtest questions.

## Verification
Verify first-time players understand goal & win/loss within 15 seconds without reading paragraphs.

## Failure Handling
Simplify or sharpen the primary verb before piling on secondary currencies or menus.

## Security and Safety
Validate external inputs/configs scoped to `game-core-loop-design` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-progression-balancing`
- `game-tutorial-onboarding`
- `game-feel-polish`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-design-quality.md)
- [Research reference](../../../docs/research/poki-public-practices.md)
- [Release gates](../../../standards/game-release-checklist.md)
