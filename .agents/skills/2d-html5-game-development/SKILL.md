---
name: 2d-html5-game-development
description: "Build responsive original 2D browser games covering sprites, tilemaps, cameras, collisions, particles, and scaling. Use when working on 2D game, HTML5 2D, sprite game, tilemap game."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "B"
---

# 2D HTML5 Game Development

## Purpose
Build responsive original 2D browser games covering sprites, tilemaps, cameras, collisions, particles, and scaling.

## Activation Conditions
Activate this specialist when the task involves:
- 2D game
- HTML5 2D
- sprite game
- tilemap game
- 2D platformer
- 2D puzzle

## When Not to Activate
Do not load this skill for:
- 3D skeletal rig
- vehicle suspension
- KTX2 normal map

## Required Inputs
GDD, chosen 2D technology (Canvas/Phaser/PixiJS), sprite sheets, level definitions.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-architecture-standard.md` rules before making version-dependent changes. Review `docs/research/game-engine-comparison.md` for baseline context.

## Decision Rules
Use fixed timestep for physics/platforming feel, integer/subpixel care for pixel art, and DPR-capped canvas scaling.

## Step-by-Step Workflow
1. Set up coordinate space, logical viewport scaling, and DPR clamping (typically max 2.0).
2. Implement playable player entity, core mechanic, hazards/targets, scoring, and level progression.
3. Add sprite animation states, camera follow/bounds/shake, and pooled particle feedback.
4. Map mouse and touch coordinates consistently through canvas bounding rect transforms.
5. Handle pause, mute, restart, and resize cleanly across desktop and mobile aspect ratios.

## Tool Selection
Use repository tooling where available: templates/games/canvas-arcade/, templates/games/phaser-platformer/, modules/core/.

## Practical Example
```ts
// Crisp DPR canvas resize + logical aspect fit
const dpr = Math.min(window.devicePixelRatio || 1, 2);
canvas.width = Math.round(viewW * dpr);
canvas.height = Math.round(viewH * dpr);
ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
```


## Required Outputs
Playable 2D game source, assets manifest, responsive layout, core unit tests.

## Verification
Test collision accuracy, edge-case tunneling, restart reset, and mobile viewport touch mapping.

## Failure Handling
Drop to a deterministic entity test harness when diagnosing hitbox or coordinate drift.

## Security and Safety
Validate external inputs/configs scoped to `2d-html5-game-development` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `canvas-game-engineering`
- `phaser-game-engineering`
- `pixijs-game-engineering`
- `game-2d-asset-pipeline`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-architecture-standard.md)
- [Research reference](../../../docs/research/game-engine-comparison.md)
- [Release gates](../../../standards/game-release-checklist.md)
