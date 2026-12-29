---
name: game-concept-originality
description: "Design original game identities, rules, environments, and verified asset-rights records free of copied IP. Use when working on original concept, IP safety, trademark check, copyright check."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "A"
---

# Original Game Concept & IP Safety

## Purpose
Design original game identities, rules, environments, and verified asset-rights records free of copied IP.

## Activation Conditions
Activate this specialist when the task involves:
- original concept
- IP safety
- trademark check
- copyright check
- differentiate game

## When Not to Activate
Do not load this skill for:
- frame-time profiling
- R2 cache headers
- physics timestep

## Required Inputs
Reference genre mechanics, proposed title, art direction notes, asset inventory.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/originality-ip-standard.md` rules before making version-dependent changes. Review `docs/research/dependency-licensing.md` for baseline context.

## Decision Rules
High-level genre mechanics are reusable; expressive characters, maps, UI art, audio, names, and code must be original or explicitly licensed.

## Step-by-Step Workflow
1. Strip reference inspirations down to abstract verbs and player goals.
2. Invent a distinct theme, title, visual palette, world rules, and progression twist.
3. Flag risky title similarities for formal trademark search before commercial launch.
4. Require creator, source URL, license, modification status, and redistribution basis for every external asset.
5. Quarantine any asset with ambiguous or non-commercial licensing.

## Tool Selection
Use repository tooling where available: templates/manifests/asset-manifest.json, scripts/check_asset_licenses.py.

## Practical Example
```bash
# Verify every bundled asset records provenance and redistribution rights
python3 scripts/check_asset_licenses.py templates/games/babylon-driving-simulator/asset-manifest.json
```


## Required Outputs
Original concept brief, differentiation table, asset provenance manifest.

## Verification
Verify every production asset has documented permission and zero copied brand elements remain.

## Failure Handling
Reject disputed or unverified assets immediately and substitute original procedural or cleared alternatives.

## Security and Safety
Validate external inputs/configs scoped to `game-concept-originality` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-art-direction`
- `game-dependency-license-management`
- `game-release-auditor`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/originality-ip-standard.md)
- [Research reference](../../../docs/research/dependency-licensing.md)
- [Release gates](../../../standards/game-release-checklist.md)
