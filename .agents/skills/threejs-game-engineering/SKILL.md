---
name: threejs-game-engineering
description: "Build and optimize Three.js WebGL/WebGPU browser games: manual GPU disposal, InstancedMesh, PMREM environment lighting, pixel-ratio capping, and loop cleanup. Use specifically for Three.js projects—not Babylon.js or PlayCanvas."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "B"
---

# Three.js Game Engineering

## Purpose
Deliver clean, leak-free, responsive Three.js games with explicit geometry/material/texture disposal, instanced draw-call batching, calibrated color management, and capped pixel ratio.

## Activation Conditions
- Creating, debugging, or optimizing Three.js `WebGLRenderer` / `Scene` / `BufferGeometry` / `InstancedMesh` pipelines
- Fixing Three.js washed-out colors (color space mismatch), memory leaks after reload, or resize distortion

## When Not to Activate
- Babylon.js (`babylonjs-game-engineering`), PlayCanvas (`playcanvas-game-engineering`), or 2D Canvas/Phaser games

## Required Inputs
- Installed `three` version (color management & addon import paths vary across releases!), scene complexity budget, mobile vs desktop target

## Decision Rules
- **If removing a mesh from scene (`scene.remove(mesh)`)** -> that does **NOT** free GPU memory! Explicitly call `.dispose()` on unshared `geometry`, `material`, and `texture` objects.
- **If rendering many identical meshes** -> use `THREE.InstancedMesh` and remember to call `inst.instanceMatrix.needsUpdate = true` (and `inst.computeBoundingSphere()` if moving/culling!).
- **If colors look pale or too dark** -> verify `renderer.outputColorSpace = THREE.SRGBColorSpace` and mark albedo textures `tex.colorSpace = THREE.SRGBColorSpace` while keeping normal/roughness/metalness textures `NoColorSpace`.
- **If GPU fill stalls on Retina/mobile** -> clamp `renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2))`.

## Step-by-Step Workflow
1. Create `WebGLRenderer` with capped pixel ratio, `SRGBColorSpace`, and `powerPreference: "high-performance"` only if needed.
2. Attach `resize` listener updating `camera.aspect`, `camera.updateProjectionMatrix()`, and `renderer.setSize(w, h, false)`.
3. Keep simulation ticks fixed (`modules/core/FixedTimestep.ts`) inside `renderer.setAnimationLoop(...)` or managed `rAF`.
4. Preallocate `THREE.Vector3` / `THREE.Matrix4` / `THREE.Quaternion` scratch variables outside the animation loop to eliminate GC pauses.
5. Traverse and dispose unshared resources + `renderer.dispose()` on teardown; verify `renderer.info.memory` stays flat across restarts.

## Implementation Example (Recursive Safe Disposal + Capped Pixel Ratio)
```ts
// Safe disposal of scene subtree (skip shared assets tracked externally)
export function disposeObject3D(root: THREE.Object3D, sharedMats: Set<THREE.Material>) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    const mats = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
    for (const mat of mats) {
      if (sharedMats.has(mat)) continue;
      for (const val of Object.values(mat)) {
        if (val && typeof val === "object" && "isTexture" in val) (val as THREE.Texture).dispose();
      }
      mat.dispose();
    }
  });
}
```

## Required Outputs
- Modular Three.js scene lifecycle, shared-asset registry, disposal helper, color-space checklist

## Verification
- Inspect `renderer.info.memory.geometries` and `.textures` before and after 5 restarts — zero monotonic climb.
- Inspect `renderer.info.render.calls` and `.triangles` against scene budget.
- Check shadow camera frustum (`left/right/top/bottom/near/far`) and sRGB albedo appearance.

## Failure Handling
Verify installed `three` version before importing `three/examples/jsm/...` vs `three/addons/...` paths. Handle `webglcontextlost` gracefully with `event.preventDefault()`.

## Security and Safety
Validate external GLTF URLs and dispose `PMREMGenerator` right after generating the environment map to prevent orphaned FBOs.

## Supporting References
- [Three.js disposal, InstancedMesh, color space & shadow guide](references/specialist-guide.md)
- [Three.js engine knowledge](../../../knowledge/engines/threejs/README.md)
- [Three.js prototype template](../../../templates/games/threejs-3d/game.js)
- [Game architecture standard](../../../standards/game-architecture-standard.md)
