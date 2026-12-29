---
name: character-controller-engineering
description: "Build responsive 2D/3D character locomotion with grounding checks, slopes, steps, jumps, coyote time, moving platforms, and animation sync. Use when working on character controller, player jump, slope handling, capsule movement."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "H"
---

# Character Controller Engineering

## Purpose
Build responsive 2D/3D character locomotion with grounding checks, slopes, steps, jumps, coyote time, moving platforms, and animation sync.

## Activation Conditions
Activate this specialist when the task involves:
- character controller
- player jump
- slope handling
- capsule movement
- ground detection
- moving platform

## When Not to Activate
Do not load this skill for:
- R2 cache headers
- asset provenance
- economy balancing

## Required Inputs
Capsule/AABB dimensions, move/jump speeds, max climbable slope, camera basis (screen/camera-relative).

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/physics-simulation-standard.md` rules before making version-dependent changes. Review `docs/research/browser-performance-engineering.md` for baseline context.

## Decision Rules
Kinematic capsule sweep controllers give crisper, more predictable arcade/platformer feel than dynamic rigid-body tumbling balls.

## Step-by-Step Workflow
1. Transform movement input relative to camera yaw projected onto ground plane.
2. Implement reliable ground probe (raycast/spherecast) with slope normal angle check.
3. Add coyote time (e.g., 100ms), jump buffering (e.g., 100ms), and variable jump height.
4. Propagate moving-platform delta velocity/position safely so players never slide off.
5. Feed normalized speed/airborne/landing events into animation and audio systems.

## Tool Selection
Use repository tooling where available: blueprints/2d/platformer.md, blueprints/3d/action-adventure.md.

## Practical Example
```ts
// Coyote time + jump buffering (seconds) make platforming feel fair
if (grounded) coyoteTimer = 0.10;
else coyoteTimer = Math.max(0, coyoteTimer - dt);
if (jumpPressed) bufferTimer = 0.12;
if (bufferTimer > 0 && coyoteTimer > 0) { vy = -jumpSpeed; bufferTimer = 0; coyoteTimer = 0; }
```


## Required Outputs
Kinematic character controller, tuning config, slope/ledge/platform unit tests.

## Verification
Test 45-deg slopes, ceiling bonks, moving platforms, steep wall anti-stick, and 30/60Hz jump parity.

## Failure Handling
Push character gently out of accidental interpenetration using depenetration fallback.

## Security and Safety
Validate external inputs/configs scoped to `character-controller-engineering` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-physics-simulation`
- `game-animation-systems`
- `game-camera-engineering`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/physics-simulation-standard.md)
- [Research reference](../../../docs/research/browser-performance-engineering.md)
- [Release gates](../../../standards/game-release-checklist.md)
