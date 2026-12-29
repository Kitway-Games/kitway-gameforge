---
name: game-combat-action-systems
description: "Design crisp, fair, original action mechanics covering hitboxes/hurtboxes, invulnerability frames, telegraphs, knockback, and pacing. Use when working on combat system, hitboxes, attack telegraph, enemy damage."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "H"
---

# Game Combat & Action Systems

## Purpose
Design crisp, fair, original action mechanics covering hitboxes/hurtboxes, invulnerability frames, telegraphs, knockback, and pacing.

## Activation Conditions
Activate this specialist when the task involves:
- combat system
- hitboxes
- attack telegraph
- enemy damage
- action game feel
- cooldowns

## When Not to Activate
Do not load this skill for:
- flight aerodynamics
- Cloudflare Workers
- CSV export

## Required Inputs
Action verbs, weapon/ability stats, enemy archetypes, difficulty pacing, hit-feedback cues.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-feel-standard.md` rules before making version-dependent changes. Review `docs/research/poki-public-practices.md` for baseline context.

## Decision Rules
Telegraph enemy attacks clearly before active frames so player skill — not cheap surprise damage — drives survival.

## Step-by-Step Workflow
1. Separate attack startup -> active hitbox -> recovery phases in deterministic fixed ticks.
2. Use distinct hitbox/hurtbox collision layers with hit-list deduplication per swing.
3. Add brief invulnerability frames (i-frames), knockback, hitstop (optional), and clear flash/audio feedback.
4. Implement cooldown/stamina meters and fair target acquisition.
5. Balance HP/damage ratios against desired time-to-defeat per encounter.

## Tool Selection
Use repository tooling where available: blueprints/2d/action-adventure.md, blueprints/3d/action-adventure.md.

## Practical Example
```ts
// Fair timing windows (ms) separating startup, active hitbox, and recovery
const ATTACK_PHASES = { startupMs: 110, activeMs: 90, recoveryMs: 180, hitstopMs: 45, iFramesMs: 420 };
```


## Required Outputs
Combat state machine, hitbox data config, damage/i-frame unit tests.

## Verification
Verify single swing never double-hits unintentionally, telegraph timing is readable, and deaths trigger clean reset.

## Failure Handling
Ensure player can never become permanently stun-locked or trapped in hurt state.

## Security and Safety
Validate external inputs/configs scoped to `game-combat-action-systems` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-feel-polish`
- `game-physics-simulation`
- `game-vfx-particles`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-feel-standard.md)
- [Research reference](../../../docs/research/poki-public-practices.md)
- [Release gates](../../../standards/game-release-checklist.md)
