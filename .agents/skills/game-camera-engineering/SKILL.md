---
name: game-camera-engineering
description: "Implement smooth, readable, collision-aware follow, orbit, chase, isometric, and transition cameras without motion sickness. Use when working on follow camera, chase camera, orbit camera, camera clipping."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "H"
---

# Game Camera Engineering

## Purpose
Implement smooth, readable, collision-aware follow, orbit, chase, isometric, and transition cameras without motion sickness.

## Activation Conditions
Activate this specialist when the task involves:
- follow camera
- chase camera
- orbit camera
- camera clipping
- camera shake
- camera smoothing

## When Not to Activate
Do not load this skill for:
- save JSON schema
- audio codecs
- license review

## Required Inputs
Gameplay perspective, target speeds, obstruction geometry, FOV range, reduced-motion preference.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/camera-standard.md` rules before making version-dependent changes. Review `docs/research/browser-performance-engineering.md` for baseline context.

## Decision Rules
Use frame-rate-independent exponential damping (`1 - Math.exp(-lambda * dt)`), NEVER naive `lerp(a, b, 0.1)`!

## Step-by-Step Workflow
1. Select camera archetype (chase vehicle, damped 3rd-person, orbit, top-down/iso, rails).
2. Compute damped position and look-at target using exponential smoothing independent of FPS.
3. Add raycast/sphere-cast spring arm pull-in so walls/buildings never block the player.
4. Add subtle speed-based FOV kick and decaying impact shake (respecting reduced-motion setting).
5. Provide smooth ease transitions between menu, gameplay, reverse/parking, and finish cameras.

## Tool Selection
Use repository tooling where available: modules/cameras/FollowCamera.ts, standards/camera-standard.md.

## Practical Example
```ts
// Frame-rate-independent exponential camera smoothing (never linear fixed lerp!)
const alpha = 1 - Math.exp(-lambda * dt);
camX += (targetX - camX) * alpha;
camZ += (targetZ - camZ) * alpha;
```


## Required Outputs
Camera controller module, collision pull-in logic, FOV/shake config.

## Verification
Verify zero jitter at 30/60/120Hz, tight-corner wall avoidance, and clean camera reset on restart.

## Failure Handling
Snap safely to fallback offset if obstruction probe fails or target exits bounds.

## Security and Safety
Validate external inputs/configs scoped to `game-camera-engineering` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `vehicle-driving-simulation`
- `character-controller-engineering`
- `game-ui-ux-accessibility`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/camera-standard.md)
- [Research reference](../../../docs/research/browser-performance-engineering.md)
- [Release gates](../../../standards/game-release-checklist.md)
