---
name: game-playtesting-research
description: "Plan structured human playtesting sessions, record unbiased observations, triage friction points, and drive iterative fixes. Use when working on playtest, user testing, playtest script, player feedback."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "I"
---

# Game Playtesting & Research

## Purpose
Plan structured human playtesting sessions, record unbiased observations, triage friction points, and drive iterative fixes.

## Activation Conditions
Activate this specialist when the task involves:
- playtest
- user testing
- playtest script
- player feedback
- observation notes

## When Not to Activate
Do not load this skill for:
- Meshopt flag
- SVG viewBox
- COOP header

## Required Inputs
Playable build, target audience profile, core questions to evaluate, consent note.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-design-quality.md` rules before making version-dependent changes. Review `docs/research/testing-and-benchmarking.md` for baseline context.

## Decision Rules
Observe what players actually DO rather than leading them with explanations or trusting polite compliments.

## Step-by-Step Workflow
1. Define 3-5 neutral tasks (start, complete goal, pause/adjust audio, retry).
2. Instruct facilitators NOT to explain controls during initial unassisted attempt.
3. Log exact timestamps of confusion, accidental death, missed signifiers, and delight.
4. Group findings by severity: Blocking -> High Friction -> Tuning -> Polish.
5. Convert verified issues into concrete backlog fixes and re-test.

## Tool Selection
Use repository tooling where available: templates/reports/playtest-report.md, docs/research/poki-public-practices.md.

## Practical Example
```text
Playtest Log Template (per observer run):
  Player Task      : Complete Stage 1 without help
  Time to Move     : ___ s   | First Failure : ___ s (cause: ___)
  Confusion Points : [quote exact player words, never lead them]
  Severity         : Blocker / Friction / Polish
```


## Required Outputs
Neutral playtest protocol, observation log template, prioritized triage summary.

## Verification
Ensure every recommended change links back to an observed friction event rather than opinion.

## Failure Handling
Flag missing external human playtests honestly as NOT VERIFIED.

## Security and Safety
Validate external inputs/configs scoped to `game-playtesting-research` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-tutorial-onboarding`
- `game-core-loop-design`
- `game-progression-balancing`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-design-quality.md)
- [Research reference](../../../docs/research/testing-and-benchmarking.md)
- [Release gates](../../../standards/game-release-checklist.md)
