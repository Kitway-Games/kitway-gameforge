---
name: playcanvas-game-engineering
description: "Build compact, fast-loading PlayCanvas engine-only or editor-exported 3D games with entities, components, batching, and asset registries. Use when working on PlayCanvas, Entity Component, AppBase, PlayCanvas batching."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "G"
---

# PlayCanvas Game Engineering

## Purpose
Build compact, fast-loading PlayCanvas engine-only or editor-exported 3D games with entities, components, batching, and asset registries.

## Activation Conditions
Activate this specialist when the task involves:
- PlayCanvas
- Entity Component
- AppBase
- PlayCanvas batching
- PlayCanvas GLB

## When Not to Activate
Do not load this skill for:
- Phaser Arcade
- Three.js EffectComposer
- Defold Lua

## Required Inputs
Workflow mode (engine-only vs Editor), pinned engine version, GLB/compressed assets.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/performance-engineering.md` rules before making version-dependent changes. Review `docs/research/game-engine-comparison.md` for baseline context.

## Decision Rules
For AI-driven reproducible Git repos, prefer PlayCanvas engine-only (`AppBase` + explicit component systems) to keep bundles lean and diffable.

## Step-by-Step Workflow
1. Create graphics device preferring WebGL2 (optional WebGPU feature-detect) and register only required component systems.
2. Build modular Entities and Script/Component update hooks with deterministic cleanup on destroy.
3. Use `app.assets` / container loading with progress tracking and error callbacks.
4. Configure static/dynamic BatchGroups for repeated props and share Material instances.
5. Call `app.destroy()` and remove resize/input listeners cleanly during teardown.

## Tool Selection
Use repository tooling where available: knowledge/engines/playcanvas/, templates/games/playcanvas-3d/, benchmarks/playcanvas-3d-lab/.

## Practical Example
```ts
// PlayCanvas script cleanup rule: unsubscribe events on 'destroy' to prevent ghost listeners
this.on('destroy', () => {
  this.app.keyboard.off(pc.EVENT_KEYDOWN, this.onKeyDown, this);
});
```


## Required Outputs
Modular PlayCanvas runtime code, batching config, clean teardown hooks.

## Verification
Verify zero unused component systems bundled, asset load error recovery, and resize scaling.

## Failure Handling
Check PlayCanvas engine (MIT) vs Editor account/export licensing before team adoption.

## Security and Safety
Validate external inputs/configs scoped to `playcanvas-game-engineering` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `3d-browser-game-development`
- `3d-asset-pipeline`
- `mobile-cross-device-optimization`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/performance-engineering.md)
- [Research reference](../../../docs/research/game-engine-comparison.md)
- [Release gates](../../../standards/game-release-checklist.md)
