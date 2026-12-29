---
name: game-tutorial-onboarding
description: "Design frictionless first-play onboarding using interactive signifiers, progressive hints, and minimal text. Use when working on onboarding, tutorial, first play experience, how to play."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "I"
---

# Game Tutorial & Onboarding

## Purpose
Design frictionless first-play onboarding using interactive signifiers, progressive hints, and minimal text.

## Activation Conditions
Activate this specialist when the task involves:
- onboarding
- tutorial
- first play experience
- how to play
- first-time user

## When Not to Activate
Do not load this skill for:
- GLB buffer view
- unit test runner
- R2 custom domain

## Required Inputs
Core controls, first objective, supported devices (desktop vs touch), localization constraints.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-design-quality.md` rules before making version-dependent changes. Review `docs/research/poki-public-practices.md` for baseline context.

## Decision Rules
Show, don't write paragraphs. Let players act within seconds of pressing Play using contextual world cues.

## Step-by-Step Workflow
1. Ensure Level 1 safely introduces movement and goal with zero lethal surprise traps.
2. Render compact contextual control glyphs matching the actual active input device (key caps vs touch icons).
3. Highlight target destination/interactable with gentle pulse/arrow/ghost outline.
4. Fade hints automatically as soon as the player demonstrates the action.
5. Keep a concise skippable controls card inside Pause for returning reference.

## Tool Selection
Use repository tooling where available: standards/game-design-quality.md, standards/accessibility-standard.md.

## Practical Example
```text
Onboarding Ladder:
  0-3s  : Interactive canvas visible immediately (no modal wall of text!)
  3-10s : First safe obstacle with visual key/touch signifier near player
  10-20s: Subtle hint only if idle > 5s; dismiss immediately on action
```


## Required Outputs
First-60-second onboarding script, device-aware glyph rules, dismissal triggers.

## Verification
Watch a fresh player (or clean session) complete Objective 1 without external explanation.

## Failure Handling
Never freeze gameplay behind multi-page blocking modal walls before the user has moved once.

## Security and Safety
Validate external inputs/configs scoped to `game-tutorial-onboarding` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-core-loop-design`
- `game-ui-ux-accessibility`
- `game-playtesting-research`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-design-quality.md)
- [Research reference](../../../docs/research/poki-public-practices.md)
- [Release gates](../../../standards/game-release-checklist.md)
