---
name: canvas-game-engineering
description: "Build ultra-fast, zero-dependency HTML5 Canvas 2D games with crisp DPR scaling, offscreen caching, pooling, and responsive input. Use when working on Canvas 2D, vanilla HTML5 canvas, zero-dependency 2D, Canvas game."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "G"
---

# Native Canvas 2D Engineering

## Purpose
Build ultra-fast, zero-dependency HTML5 Canvas 2D games with crisp DPR scaling, offscreen caching, pooling, and responsive input.

## Activation Conditions
Activate this specialist when the task involves:
- Canvas 2D
- vanilla HTML5 canvas
- zero-dependency 2D
- Canvas game
- no engine 2D

## When Not to Activate
Do not load this skill for:
- 3D skeletal animation
- KTX2 transcoding
- PlayCanvas editor

## Required Inputs
GDD, target resolutions, sprite/procedural draw requirements, mobile DPR limits.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/performance-engineering.md` rules before making version-dependent changes. Review `docs/research/game-engine-comparison.md` for baseline context.

## Decision Rules
Choose Canvas 2D whenever a puzzle, arcade, card, or casual game benefits from minimal startup bytes and simple rendering.

## Step-by-Step Workflow
1. Size backing buffer by `clientWidth * Math.min(devicePixelRatio, 2)` and apply `ctx.setTransform(dpr,0,0,dpr,0,0)`.
2. Cache complex static backgrounds, grids, and glows on an offscreen canvas instead of redrawing paths each frame.
3. Batch stroke/fill calls by color and eliminate `shadowBlur` inside hot particle loops.
4. Implement fixed-timestep physics and bounded particle/projectile pools.
5. Scale pointer events cleanly using `getBoundingClientRect()`.

## Tool Selection
Use repository tooling where available: knowledge/engines/canvas/, templates/games/canvas-arcade/, templates/games/canvas-puzzle/, benchmarks/2d-canvas-lab/.

## Practical Example
```ts
// Offscreen static backdrop cache avoids redrawing unchanging terrain every frame
const bg = document.createElement('canvas');
bg.width = w; bg.height = h;
renderStaticBoard(bg.getContext('2d')!);
// In frame loop: ctx.drawImage(bg, 0, 0);
```


## Required Outputs
Dependency-free Canvas 2D game source, offscreen cache helper, frame-time harness.

## Verification
Test crispness on HiDPI and resizing across mobile portrait and desktop widescreen.

## Failure Handling
Degrade particle caps cleanly if sustained frame intervals cross budget.

## Security and Safety
Validate external inputs/configs scoped to `canvas-game-engineering` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `2d-html5-game-development`
- `game-build-bundle-optimization`
- `gameplay-mechanics-controls`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/performance-engineering.md)
- [Research reference](../../../docs/research/game-engine-comparison.md)
- [Release gates](../../../standards/game-release-checklist.md)
