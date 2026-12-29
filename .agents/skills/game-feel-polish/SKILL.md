---
name: game-feel-polish
description: "Elevate responsiveness and satisfaction with crisp anticipation, hitstop, micro-shake, audio layering, easing, and visual feedback. Use when working on game feel, juice, polish game, screen shake."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "I"
---

# Game Feel & Polish

## Purpose
Elevate responsiveness and satisfaction with crisp anticipation, hitstop, micro-shake, audio layering, easing, and visual feedback.

## Activation Conditions
Activate this specialist when the task involves:
- game feel
- juice
- polish game
- screen shake
- hitstop
- feedback
- snappy feel

## When Not to Activate
Do not load this skill for:
- database schema
- GitHub workflow
- license notice

## Required Inputs
Core actions (jump, hit, collect, brake, win), audio hooks, reduced-motion toggle.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-feel-standard.md` rules before making version-dependent changes. Review `docs/research/browser-performance-engineering.md` for baseline context.

## Decision Rules
Add feedback proportional to event importance and ALWAYS respect reduced-motion accessibility settings.

## Step-by-Step Workflow
1. Audit every key verb for simultaneous visual + audio + timing confirmation.
2. Apply subtle squash-and-stretch, eased UI transitions, landing dust, and pickup pop animations.
3. Use brief hitstop (30-70ms) and decaying damped shake sparingly on major impacts.
4. Layer rising pitch variation on consecutive combo/pickup sounds.
5. Ensure zero polish effect hides hitboxes, hazards, or slows input responsiveness.

## Tool Selection
Use repository tooling where available: standards/game-feel-standard.md.

## Practical Example
```ts
// Brief micro-shake + hitstop decay cleanly with dt (no lingering camera drift)
shakeMag = Math.max(0, shakeMag - dt * 18);
const offsetX = (Math.random() - 0.5) * 2 * shakeMag;
const offsetY = (Math.random() - 0.5) * 2 * shakeMag;
```


## Required Outputs
Feedback event matrix (action -> visual/audio/camera/timing), reduced-motion checks.

## Verification
Verify every action feels distinct and confirm disabling motion effects turns off shake cleanly.

## Failure Handling
Dial back overlapping flashes/shakes if screen readability degrades during frantic play.

## Security and Safety
Validate external inputs/configs scoped to `game-feel-polish` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-vfx-particles`
- `game-audio-engineering`
- `game-ui-ux-accessibility`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-feel-standard.md)
- [Research reference](../../../docs/research/browser-performance-engineering.md)
- [Release gates](../../../standards/game-release-checklist.md)
