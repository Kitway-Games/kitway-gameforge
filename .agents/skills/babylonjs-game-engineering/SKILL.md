---
name: babylonjs-game-engineering
description: "Build and optimize Babylon.js 3D browser games: Engine/Scene lifecycle, thin instances, shadow cascades, physics integration, DPR scaling, and disposal hygiene. Use specifically for Babylon.js projects—not Three.js or PlayCanvas."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "B"
---

# Babylon.js Game Engineering

## Purpose
Ship stable, mobile-capable Babylon.js 3D games with proper engine/scene disposal, thin-instanced props, bounded shadow frustums, decoupled physics ticks, and predictable DPR scaling.

## Activation Conditions
- Creating, debugging, or optimizing Babylon.js scenes, cameras, PBR/Standard materials, or GLTF imports
- Integrating Babylon physics plugins (Havok/Ammo/Cannon) or thin instances
- Fixing Babylon resize glitches, shadow acne, or memory leaks on scene switches

## When Not to Activate
- Three.js (`threejs-game-engineering`) or PlayCanvas (`playcanvas-game-engineering`) projects
- 2D sprite/canvas games (`phaser-game-engineering`, `canvas-game-engineering`)

## Required Inputs
- Installed `@babylonjs/*` version, target platform profile (mobile-first vs desktop), WebGL2 vs WebGPU target

## Decision Rules
- **If rendering > 50 identical static props (trees, cones, lamp posts)** -> use `mesh.thinInstanceSetBuffer("matrix", ...)` instead of cloning meshes or standard `createInstance` when per-object picking/LOD isn't needed.
- **If targeting mobile WebGL2** -> cap hardware scaling (`engine.setHardwareScalingLevel(1 / Math.min(devicePixelRatio, 1.5))`), prefer `StandardMaterial` or simplified PBR without clearcoat, and disable `postProcess` bloom on Low tier.
- **If shadows flicker or look blocky** -> tighten directional light frustum around the player camera (`shadowOrthoScale` / `autoCalcShadowZBounds = true`) rather than bumping map size to `4096`.
- **If using tree-shakeable ES modules (`@babylonjs/core`)** -> always import specific side-effect modules cleanly (e.g., loaders/materials) and avoid importing the monolithic barrel package.

## Step-by-Step Workflow
1. Initialize `Engine` with `antialias: !isLowTier`, clamp hardware scaling, and attach `window.resize` + `webglcontextlost` handlers inside a teardown scope.
2. Load GLTF/GLB via relative URLs using `SceneLoader.ImportMeshAsync("", "./assets/", "car.glb", scene)`; keep materials shared where possible.
3. Freeze static materials/world matrices (`material.freeze()`, `mesh.freezeWorldMatrix()`) after setup to cut CPU per-frame cost.
4. Keep simulation logic inside `scene.onBeforeRenderObservable` using fixed timestep (`modules/core/FixedTimestep.ts`), never raw un-clamped `engine.getDeltaTime()`.
5. Dispose scene, observables, resize listener, and engine cleanly on unmount/restart.

## Implementation Example (Mobile-Safe Init + Thin Instances + Cleanup)
```ts
// Guarded resize + mobile DPR clamp + clean teardown (matches @babylonjs/core API)
engine.setHardwareScalingLevel(1 / Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
const onResize = () => engine.resize();
window.addEventListener("resize", onResize);

// Freeze static world matrix once placed
ground.freezeWorldMatrix();
groundMat.freeze();

// Atomic teardown on game exit
export function disposeGame() {
  window.removeEventListener("resize", onResize);
  engine.stopRenderLoop();
  scene.dispose();
  engine.dispose();
}
```

## Required Outputs
- Modular Babylon scene factory + teardown function, quality-tier config, verified build/bundle notes

## Verification
- Confirm `scene.meshes.length`, `scene.materials.length`, and `engine.getActiveScene` reset cleanly across 5 restarts.
- Verify no monolithic `@babylonjs/core` side-effect omissions when tree-shaking (check console for missing loader/shader errors).
- Check shadow frustum follows player smoothly without clipping.

## Failure Handling
Verify installed Babylon.js major version before citing plugin APIs (v6/v7/v8 loader/Havok APIs differ). Wrap `WebGPUEngine.initAsync()` with fallback to WebGL2 `Engine`.

## Security and Safety
Validate external GLB sources and reject remote CDN scripts in portable builds. Never enable Babylon Inspector bundle in production builds.

## Supporting References
- [Babylon.js performance, shadows, physics & disposal guide](references/specialist-guide.md)
- [Babylon.js engine knowledge](../../../knowledge/engines/babylonjs/README.md)
- [Babylon minimal 3D prototype](../../../templates/games/babylon-minimal-3d/game.js)
- [Game architecture standard](../../../standards/game-architecture-standard.md)
