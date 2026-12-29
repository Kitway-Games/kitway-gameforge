# Babylon.js Engine Specialist Reference

## 1. CPU & GPU Fast-Wins (Check Official Version Docs First)
- **World matrix freezing:** For static buildings/terrain, call `mesh.freezeWorldMatrix()` so Babylon skips recomputing matrices every frame.
- **Material freezing:** After assigning textures/lights, `material.freeze()` avoids per-frame shader dirty checks (unfreeze temporarily before changing `emissiveColor`/`alpha`).
- **Thin instances vs instances vs clones:**
  - `thinInstance`: 1 draw call, zero per-instance Mesh overhead — ideal for props/foliage.
  - `createInstance`: 1 draw call, supports frustum culling & per-instance transforms/picking.
  - `clone`: separate mesh sharing geometry — only use when different materials are required.

## 2. Shadow Generator Discipline
- Default `1024x1024` directional map with tight frustum looks sharper than `4096x4096` stretched across a 2 km city.
- Enable `freezeActiveMeshes` only for truly static rooms; never freeze a moving driving simulator scene.
- Use `forceBackFacesOnly = true` cautiously; tune `bias` / `normalBias` to kill shadow acne without peter-panning tires off asphalt.

## 3. Common Migration & Bundling Gotchas
- Verify whether `@babylonjs/loaders/glTF` is imported for `.glb` loading in tree-shaken builds.
- Remember `Babylon` uses a **left-handed** Y-up coordinate system by default (`scene.useRightHandedSystem` flips glTF import handedness behavior — double-check steering yaw signs!).
- Dispose `AudioEngine`, `ShadowGenerator`, and `GUI.AdvancedDynamicTexture` explicitly when switching levels.
