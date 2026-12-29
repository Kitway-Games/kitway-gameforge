---
name: machinery-construction-simulation
description: "Implement articulated equipment (excavators, cranes, forklifts, tractors), multi-part rigs, load attachment, and task validation. Use when working on construction simulator, excavator, crane game, forklift."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "H"
---

# Machinery & Construction Simulation

## Purpose
Implement articulated equipment (excavators, cranes, forklifts, tractors), multi-part rigs, load attachment, and task validation.

## Activation Conditions
Activate this specialist when the task involves:
- construction simulator
- excavator
- crane game
- forklift
- farming tractor
- articulated arm

## When Not to Activate
Do not load this skill for:
- match-3 puzzle
- SEO copy
- WebSocket auth

## Required Inputs
Machine kinematics (pivot hierarchy), interaction zones, objective tasks, desktop/mobile controls.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/physics-simulation-standard.md` rules before making version-dependent changes. Review `docs/research/browser-performance-engineering.md` for baseline context.

## Decision Rules
Use hierarchical transform rigs + clamped joint angles rather than fragile multi-joint ragdoll physics solvers for browser stability.

## Step-by-Step Workflow
1. Build parent-child kinematic hierarchy (chassis -> turret -> boom -> stick -> bucket/hook).
2. Clamp joint min/max angles, angular velocity, and prevent self-intersection where visible.
3. Use simple trigger volumes / magnet snaps for picking up, transporting, and dropping cargo/soil loads.
4. Track multi-step mission goals (dig -> swing -> dump -> level) with visual target indicators.
5. Design dual-mode controls (mode switch or compact joysticks) so phones stay playable.

## Tool Selection
Use repository tooling where available: blueprints/simulation/construction.md, blueprints/simulation/farming.md.

## Practical Example
```ts
// Hierarchical articulated arm limits prevent self-collision & impossible bending
boomAngle = clamp(boomAngle + input.boom * boomSpeed * dt, -0.25, 1.15);
stickAngle = clamp(stickAngle + input.stick * stickSpeed * dt, -2.10, -0.30);
bucketAngle = clamp(bucketAngle + input.bucket * bucketSpeed * dt, -1.60, 0.90);
```


## Required Outputs
Articulated rig controller, cargo state machine, mission tracker, joint limit tests.

## Verification
Verify joint clamps, cargo release on restart, collision clearance, and touch operability.

## Failure Handling
Prevent dropped cargo from falling through terrain using floor clamp + respawn.

## Security and Safety
Validate external inputs/configs scoped to `machinery-construction-simulation` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `vehicle-driving-simulation`
- `game-animation-systems`
- `game-ui-ux-accessibility`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/physics-simulation-standard.md)
- [Research reference](../../../docs/research/browser-performance-engineering.md)
- [Release gates](../../../standards/game-release-checklist.md)
