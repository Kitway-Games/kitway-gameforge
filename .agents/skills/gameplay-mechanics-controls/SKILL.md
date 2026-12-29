---
name: gameplay-mechanics-controls
description: "Implement responsive, refresh-rate-independent gameplay verbs and device-agnostic keyboard, mouse, touch, and gamepad inputs. Use when working on player controls, input handling, stuck key bug, touch controls."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "B"
---

# Gameplay Mechanics & Controls

## Purpose
Implement responsive, refresh-rate-independent gameplay verbs and device-agnostic keyboard, mouse, touch, and gamepad inputs.

## Activation Conditions
Activate this specialist when the task involves:
- player controls
- input handling
- stuck key bug
- touch controls
- gamepad support
- coyote time

## When Not to Activate
Do not load this skill for:
- R2 bucket CORS
- license audit
- SEO schema

## Required Inputs
Action table, movement rules, supported devices, tuning constants.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/input-control-standard.md` rules before making version-dependent changes. Review `docs/research/testing-and-benchmarking.md` for baseline context.

## Decision Rules
Bind physical inputs to semantic actions (moveX, jump, brake, pause). Never leave actions stuck active after blur, visibilitychange, or pointercancel.

## Step-by-Step Workflow
1. Define InputActions abstraction decoupled from DOM events.
2. Implement keyboard (preventDefault only on game keys), mouse/pointer capture, touch virtual controls, and optional gamepad deadzones.
3. Separate continuous axes from edge-triggered presses (with input buffering and coyote time where appropriate).
4. Clear all held states on window blur, visibilitychange, pointercancel, lostpointercapture, and state transitions.
5. Tune movement feel against fixed dt so 60Hz, 120Hz, and 30Hz monitors behave identically.

## Tool Selection
Use repository tooling where available: modules/input/, standards/input-control-standard.md.

## Practical Example
```ts
// Normalize keyboard + touch into one device-agnostic action vector
const rawX = (keys.right ? 1 : 0) - (keys.left ? 1 : 0) + touchAxisX;
const moveX = Math.max(-1, Math.min(1, rawX)); // clamp combined diagonal/touch
```


## Required Outputs
Action map, input manager implementation, multi-input test cases.

## Verification
Test simultaneous keys, mid-press tab switch, touch cancel, and rapid pause/resume toggling.

## Failure Handling
Provide accessible fallback controls when gamepad or pointer lock is unavailable/denied.

## Security and Safety
Validate external inputs/configs scoped to `gameplay-mechanics-controls` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-feel-polish`
- `mobile-cross-device-optimization`
- `game-ui-ux-accessibility`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/input-control-standard.md)
- [Research reference](../../../docs/research/testing-and-benchmarking.md)
- [Release gates](../../../standards/game-release-checklist.md)
