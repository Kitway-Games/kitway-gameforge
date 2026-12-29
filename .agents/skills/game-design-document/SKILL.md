---
name: game-design-document
description: "Produce a concise, testable, scope-controlled GDD aligning gameplay mechanics, budgets, and acceptance criteria. Use when working on GDD, game design document, scope game, feature specification."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "A"
---

# Game Design Document & Scoping

## Purpose
Produce a concise, testable, scope-controlled GDD aligning gameplay mechanics, budgets, and acceptance criteria.

## Activation Conditions
Activate this specialist when the task involves:
- GDD
- game design document
- scope game
- feature specification
- milestone plan

## When Not to Activate
Do not load this skill for:
- GLB compression
- CSP headers
- FPS capture

## Required Inputs
Approved original concept, target devices, selected budget profile, delivery timeline.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-design-quality.md` rules before making version-dependent changes. Review `docs/research/game-engine-comparison.md` for baseline context.

## Decision Rules
Separate MVP vertical slice from post-slice enhancements. Every mandatory feature needs an observable pass/fail test criterion.

## Step-by-Step Workflow
1. Write one-paragraph elevator pitch, core player fantasy, and explicit non-goals.
2. Define core loop, win/loss states, restart flow, scoring, and difficulty ramp.
3. Specify desktop, touch, and optional gamepad action mappings.
4. Select performance profile from config/performance-profiles.json and initial device matrix.
5. Break delivery into Vertical Slice, Alpha (playable loop), Beta (content/polish), and Release Candidate.

## Tool Selection
Use repository tooling where available: templates/documents/game-design-document.md, config/performance-profiles.json.

## Practical Example
```json
{
  "id": "harbor-bay-park",
  "title": "Harbor Bay Park",
  "version": "0.1.0",
  "engine": "babylon",
  "dimension": "3d",
  "profile": "mobile-first",
  "entry": "index.html"
}
```


## Required Outputs
Complete GDD Markdown, prioritized backlog (P0/P1/P2), testable acceptance criteria.

## Verification
Confirm each P0 requirement maps to a concrete QA test case and zero conflicting rules exist.

## Failure Handling
Cut unessential scope creep before implementation; escalate unresolved design conflicts.

## Security and Safety
Validate external inputs/configs scoped to `game-design-document` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `browser-game-engine-selector`
- `game-core-loop-design`
- `game-qa-testing`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-design-quality.md)
- [Research reference](../../../docs/research/game-engine-comparison.md)
- [Release gates](../../../standards/game-release-checklist.md)
