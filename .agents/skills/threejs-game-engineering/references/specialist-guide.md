# Three.js Specialist Reference

## 1. Silent Three.js Memory Traps
- `scene.remove(mesh)` leaves `geometry`, `material`, and `texture` allocated inside WebGL driver memory.
- `new THREE.PMREMGenerator(renderer)` allocates internal render targets — call `pmrem.dispose()` immediately after `fromEquirectangular`/`fromScene`.
- Never forget `renderer.setAnimationLoop(null)` on unmount in SPA wrappers!

## 2. `InstancedMesh` Checklist
- Set `count` accurately; allocating `maxCount = 5000` when drawing 100 still reserves GPU buffer space.
- If instances spawn/move after construction, call `mesh.computeBoundingSphere()` or frustum culling will hide visible instances incorrectly.
- When changing instance color with `setColorAt()`, avoid setting `material.vertexColors = true` — Three.js handles `instanceColor` automatically!

## 3. Lighting & Shadow Budget
- Default `DirectionalLight` shadow camera is tiny (`-5..5` units) — explicitly size it to wrap the playable area around the player.
- Keep `shadowMap.type = THREE.PCFSoftShadowMap` or `PCFShadowMap` on desktop, and disable shadows entirely on `low` quality tier.
- Prefer **right-handed** Y-up math consistently (`glTF` matches Three.js natively — no handedness flip needed).
