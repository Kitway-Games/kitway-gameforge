---
name: game-animation-systems
description: "Build clean skeletal, sprite, and procedural animation state machines with blending, root-motion discipline, and offscreen throttling. Use when working on animation state machine, skeletal animation, sprite frames, animation blending."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "H"
---

# Game Animation Systems

## Purpose
Build clean skeletal, sprite, and procedural animation state machines with blending, root-motion discipline, and offscreen throttling.

## Activation Conditions
Activate this specialist when the task involves:
- animation state machine
- skeletal animation
- sprite frames
- animation blending
- rigging

## When Not to Activate
Do not load this skill for:
- CORS config
- build size JSON
- market research

## Required Inputs
Asset animation clips, gameplay state signals, max animated entities on screen.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/animation-standard.md` rules before making version-dependent changes. Review `docs/research/3d-asset-pipeline.md` for baseline context.

## Decision Rules
Prefer in-place animations driven by code velocity over complex root motion in browser games. Throttle distant NPC skeletal updates.

## Step-by-Step Workflow
1. Map clip states (idle, walk, run, jump, action, hit) with explicit blend durations and exit flags.
2. Clamp playback speed dynamically to actual ground speed to eliminate foot sliding.
3. Use event markers (footstep, impact) decoupled from hard-coded timer guesses.
4. Pause or down-sample animation mixer updates for frustum-culled or distant background entities.
5. Cleanly stop and release animation groups/mixers during scene disposal.

## Tool Selection
Use repository tooling where available: standards/animation-standard.md, pipelines/animations/.

## Practical Example
```ts
// Explicit cross-fade guard prevents popping or stuck states
function transition(next: AnimState, fadeSec = 0.15) {
  if (current === next) return;
  prevWeight = 1; current = next; fadeElapsed = 0; fadeDuration = fadeSec;
}
```


## Required Outputs
Animation FSM config, engine adapter, blending/event verification checks.

## Verification
Inspect transition pops, missing clip names, T-pose flashes on startup, and distant NPC CPU cost.

## Failure Handling
Fall back to safe idle pose and log warning if an expected clip name is absent in a GLB.

## Security and Safety
Validate external inputs/configs scoped to `game-animation-systems` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `character-controller-engineering`
- `game-feel-polish`
- `3d-asset-pipeline`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/animation-standard.md)
- [Research reference](../../../docs/research/3d-asset-pipeline.md)
- [Release gates](../../../standards/game-release-checklist.md)
