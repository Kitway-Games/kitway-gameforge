---
name: 3d-browser-game-development
description: "Architect and build smooth real-time 3D browser games with cameras, lighting, GLB assets, physics, and WebGL/WebGPU fallback. Use when working on 3D browser game, 3D scene, 3D simulator, WebGL game."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "B"
---

# 3D Browser Game Development

## Purpose
Architect and build smooth real-time 3D browser games with cameras, lighting, GLB assets, physics, and WebGL/WebGPU fallback.

## Activation Conditions
Activate this specialist when the task involves:
- 3D browser game
- 3D scene
- 3D simulator
- WebGL game
- 3D adventure

## When Not to Activate
Do not load this skill for:
- 2D match-3
- SEO metadata
- text translation

## Required Inputs
GDD, selected 3D engine, GLB models, device matrix, performance budget profile.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/performance-engineering.md` rules before making version-dependent changes. Review `docs/research/game-engine-comparison.md` for baseline context.

## Decision Rules
Default to WebGL2 baseline compatibility; enable WebGPU only with verified fallback. Keep draw calls and real-time shadow casters tightly bounded.

## Step-by-Step Workflow
1. Stand up engine, WebGL2 context loss handler, camera, sky/fog, and graybox geometry.
2. Load versioned GLB assets asynchronously with explicit error and retry UI.
3. Integrate physics colliders (primitives/compounds over high-poly mesh colliders).
4. Implement gameplay triggers, animation blending, and third/first-person camera collision.
5. Add quality tier settings (High/Medium/Low) and instancing/LOD where scene profile warrants.

## Tool Selection
Use repository tooling where available: templates/games/babylon-minimal-3d/, templates/games/threejs-3d/, templates/games/playcanvas-3d/.

## Practical Example
```ts
// Guarded 3D boot contract: clamp DPR + fixed simulation + context recovery
const targetDpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2.0);
canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); pauseSimulation(); });
```


## Required Outputs
Playable 3D game build, asset manifest, quality tier config, profiling evidence.

## Verification
Verify camera clipping, lighting readability across all 3 quality tiers, and disposal on scene unload.

## Failure Handling
Render a clear WebGL-unavailable recovery UI instead of a blank or throwing canvas.

## Security and Safety
Validate external inputs/configs scoped to `3d-browser-game-development` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `babylonjs-game-engineering`
- `playcanvas-game-engineering`
- `threejs-game-engineering`
- `3d-asset-pipeline`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/performance-engineering.md)
- [Research reference](../../../docs/research/game-engine-comparison.md)
- [Release gates](../../../standards/game-release-checklist.md)
