---
name: flight-game-simulation
description: "Build intuitive browser flight controllers covering simplified lift/drag/pitch/roll/yaw, stalls, landing gear, altitude, and camera feel. Use when working on flight simulator, airplane controls, aircraft physics, pitch roll yaw."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "H"
---

# Flight Game Simulation

## Purpose
Build intuitive browser flight controllers covering simplified lift/drag/pitch/roll/yaw, stalls, landing gear, altitude, and camera feel.

## Activation Conditions
Activate this specialist when the task involves:
- flight simulator
- airplane controls
- aircraft physics
- pitch roll yaw
- landing mechanics

## When Not to Activate
Do not load this skill for:
- 2D tower defense
- save encryption
- ZIP audit

## Required Inputs
Flight feel target (arcade vs light-sim), control scheme (mouse/touch/keyboard), terrain ceiling/floor.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/vehicle-simulation-standard.md` rules before making version-dependent changes. Review `docs/research/browser-performance-engineering.md` for baseline context.

## Decision Rules
Prioritize intuitive horizon readability and forgiving pitch/roll damping over punishing real-world aerodynamics unless hardcore sim is explicitly requested.

## Step-by-Step Workflow
1. Model throttle, forward airspeed, simplified lift curve, drag, pitch/roll/yaw rates, and stall recovery.
2. Separate keyboard/virtual-stick axes with optional pitch inversion setting.
3. Implement takeoff roll, ground contact/landing-gear check, gentle bounce, and runway zone detection.
4. Add minimal clean HUD instruments (airspeed, altitude, heading, horizon indicator).
5. Couple world streaming bounds with generous skybox/fog ceiling to hide clip edges.

## Tool Selection
Use repository tooling where available: blueprints/simulation/flight.md, standards/vehicle-simulation-standard.md.

## Practical Example
```ts
// Simplified arcade lift/drag: stall gently instead of spinning uncontrollably
const aoa = clamp(pitch - climbAngle, -0.35, 0.35);
const lift = speed * speed * wingArea * (0.35 + aoa * 2.2) * (Math.abs(aoa) > 0.28 ? 0.55 : 1.0);
const drag = speed * speed * (baseDrag + aoa * aoa * inducedDrag);
```


## Required Outputs
Flight controller, aerodynamic preset config, HUD instrument layout, test checks.

## Verification
Test straight-and-level cruise, stall nose-drop recovery, soft vs hard landing threshold, and invert-pitch option.

## Failure Handling
Provide auto-level assist for mobile touch and clean respawn above runway after crash.

## Security and Safety
Validate external inputs/configs scoped to `flight-game-simulation` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-camera-engineering`
- `game-world-streaming`
- `mobile-cross-device-optimization`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/vehicle-simulation-standard.md)
- [Research reference](../../../docs/research/browser-performance-engineering.md)
- [Release gates](../../../standards/game-release-checklist.md)
