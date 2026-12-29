---
name: pixijs-game-engineering
description: "Build and optimize PixiJS 2D WebGL/WebGPU games: batch-break avoidance, spritesheet atlases, safe destroy flags, sprite pooling, and mobile resolution caps. Use specifically for PixiJS—not Phaser or 3D engines."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "B"
---

# PixiJS Game Engineering

## Purpose
Achieve ultra-fast 2D sprite rendering in PixiJS by preserving multi-texture batching, packing spritesheets, pooling transient actors, and releasing container/texture GPU memory intentionally.

## Activation Conditions
- Creating, debugging, or optimizing PixiJS `Application`, `Sprite`, `Container`, `Spritesheet`, or custom filters
- Fixing sudden draw-call jumps from batch breaks, memory leaks from wrong `destroy()` flags, or high-DPR blur/lag

## When Not to Activate
- Games needing built-in tilemap/physics framework (`phaser-game-engineering`) or raw Canvas 2D (`canvas-game-engineering`)

## Required Inputs
- Installed `pixi.js` major version (v7 synchronous `new Application()` vs v8 async `await app.init()`!), target sprite count, mobile DPR target

## Decision Rules
- **If sprite count > 300 with many unique textures** -> pack textures into a **spritesheet atlas**; alternating individual PNGs, `blendMode`, `mask`, or `filter` inside display order **breaks the sprite batch** and multiplies draw calls.
- **If destroying a level container** -> pass `{ children: true, texture: false }` when textures belong to a shared atlas; passing `texture: true` wipes textures still used by the next level or UI!
- **If rendering 1,000+ identical bullets/particles** -> preallocate a fixed pool (or particle container matching installed Pixi version) and reuse sprites via `visible = false` rather than creating/destroying objects every frame.
- **If mobile GPU struggles** -> cap `resolution: Math.min(window.devicePixelRatio || 1, 1.5)` and disable expensive full-screen blur/drop-shadow filters on Low tier.

## Step-by-Step Workflow
1. Check installed `pixi.js` version first (v7 vs v8 initialization APIs differ significantly).
2. Load packed JSON spritesheet atlas before spawning gameplay sprites; sort display layers to group same-blend/no-filter sprites together.
3. Pool bullets, enemies, and spark particles up front using fixed arrays (see `templates/games/pixijs-sprite-game/game.js`).
4. Run game logic with clamped `dt` inside `app.ticker` (keeping simulation separate from display sprites).
5. Destroy scene containers with `{ children: true, texture: false }` and remove ticker callbacks on teardown.

## Implementation Example (Safe Destroy + Batch-Friendly Pool)
```ts
// Preallocate reusable sprite pool (zero GC during waves)
const pool = Array.from({ length: 48 }, () => {
  const s = new Sprite(atlas.textures['bullet.png']);
  s.visible = false;
  layer.addChild(s);
  return { sprite: s, active: false, vx: 0, vy: 0 };
});

// Safe level teardown preserving shared atlas textures
levelRoot.destroy({ children: true, texture: false });
```

## Required Outputs
- PixiJS app/stage lifecycle, packed spritesheet plan, pooled actor layer, safe destroy contract

## Verification
- Confirm draw calls stay flat as enemy/bullet count scales inside a single atlas layer.
- Restart level 5 times and verify atlas textures remain valid (no blank/black squares) and active children return to baseline.

## Failure Handling
Never apply v8 `await app.init()` snippets to v7 projects (or vice versa) without verifying `package.json`. Remove unused `Filter` allocations immediately because filters allocate offscreen render targets.

## Security and Safety
Keep spritesheet JSON/image paths relative and local; avoid dynamic SVG strings from untrusted user input rendered as textures.

## Supporting References
- [PixiJS batching breaks, v7/v8 differences & destroy flags guide](references/specialist-guide.md)
- [PixiJS engine knowledge](../../../knowledge/engines/pixijs/README.md)
- [PixiJS sprite swarm prototype](../../../templates/games/pixijs-sprite-game/game.js)
- [Game architecture standard](../../../standards/game-architecture-standard.md)
