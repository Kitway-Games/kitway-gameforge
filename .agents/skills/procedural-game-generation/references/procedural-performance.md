# Procedural Performance & Engine Integration

## 1. Generation Time Budgets
| Phase | Target Budget | Strategy When Exceeded |
|---|---|---|
| Initial playable chunk/level | `< 120 ms` total on mid-range CPU | Simplify noise octaves, smaller starter chunk, cache lookup tables |
| Per-frame streaming chunk gen | `< 4 ms` main-thread slice | Time-slice generator coroutine or offload pure math to Web Worker |
| Retry validation loop | Bounded `maxAttempts <= 20` | Deterministic preset fallback if retries exhausted |

## 2. Memory & Geometry Efficiency
- Never allocate 1,000 unique `Mesh` + `Material` objects for scattered trees/lamps. Emit packed `Float32Array` transform buffers for instancing/thin-instancing.
- Reuse shared geometry prototypes and texture atlases; dispose only chunk-unique vertex buffers when evicting sectors (`game-world-streaming`).
- Prefer integer/typed arrays (`Uint8Array` tiles, `Float32Array` heights/matrices) over arrays of `{ x, y, z, type }` JS objects for large maps.

## 3. Engine-Specific Integration Notes
- **Babylon.js:** feed scatter matrices into `mesh.thinInstanceSetBuffer("matrix", buf)`; build merged terrain chunks per sector and call `mesh.freezeWorldMatrix()`.
- **Three.js:** populate `THREE.InstancedMesh`, call `instanceMatrix.needsUpdate = true` and `computeBoundingSphere()`, dispose evicted `BufferGeometry`.
- **PlayCanvas:** batch static sector props or use hardware instancing; keep non-active sector assets lazily loaded.
- **Phaser:** generate integer 2D arrays and pass straight into `make.tilemap({ data, tileWidth, tileHeight })` rather than spawning individual tile sprites.
- **PixiJS:** pack procedural props into a single spritesheet atlas and reuse pooled sprites in a dedicated layer container.
- **HTML5 Canvas 2D:** pre-render each generated tile chunk onto an offscreen canvas buffer once, then blit with `ctx.drawImage`.
