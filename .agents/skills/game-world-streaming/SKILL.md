---
name: game-world-streaming
description: "Design chunked open-world streaming with bounded active sectors, load/unload hysteresis rings, deterministic seeds, floating-origin precision, and leak-free disposal. Use for large/endless worlds exceeding single-scene budgets."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "I"
---

# Game World Streaming

## Purpose
Keep large or continuous 2D/3D worlds within tight mobile RAM, draw-call, and frame-time budgets by loading only a bounded spatial window around the camera and disposing evicted chunks symmetrically.

## Activation Conditions
- Worlds too large to fit in one initial bundle or active GPU scene graph
- Implementing 3×3 / 5×5 chunk rings, road segments, terrain tiles, or sector preloading
- Debugging streaming hitches, pop-in, memory leaks after driving/walking, or coordinate jitter far from origin

## When Not to Activate
- Single-arena arcade/puzzle games (`canvas-game-engineering`)
- Small static rooms that fit comfortably under initial load budget

## Required Inputs
- Chunk dimensions (meters), total world bounds (or infinite), player max speed, and RAM/draw-call budget per active window
- Whether chunks are deterministic/procedural or fetched from static sector files

## Decision Rules
- **If player max speed crosses a chunk faster than async load time** -> widen prefetch radius (load ring `R+1`, render ring `R`) or cap speed until target chunk resolves.
- **If player oscillates across a chunk border causing load/dispose thrashing** -> separate **load radius** (`R_load = 1`) from **unload radius** (`R_unload = 2` hysteresis band).
- **If world spans `> 4,000 m` from `(0,0,0)`** -> rebase coordinates (floating origin) whenever player exceeds threshold (e.g., `1,000 m`) so float32 vertices and shadows never shimmer.
- **If memory climbs linearly while moving across chunks** -> enforce 1:1 `loadCount === disposeCount + activeCount` tracking via `modules/loading/ChunkLoader.ts` and `modules/core/DisposableScope.ts`.

## Step-by-Step Workflow
1. Choose chunk size so the active window (e.g., 3×3 = 9 chunks) stays well under draw-call and VRAM caps.
2. Key every chunk canonically (`"${cx},${cz}"`) and pass each chunk its own `DisposableScope` on creation.
3. Limit per-frame instantiation (time-slice / max 1 chunk instantiated per frame) to avoid crossing-border hitches.
4. Compute desired load/unload diffs using hysteresis; dispose GPU geometries, materials (if unshared), physics colliders, and listeners on eviction.
5. Verify bounded cap and zero leaks via `benchmarks/world-streaming-lab/run.py` and the playable `templates/games/babylon-world-streaming/game.js` prototype.

## Implementation Example (Hysteresis Chunk Diff)
```ts
export function computeChunkDiff(
  px: number, pz: number, chunkSize: number,
  loadR: number, unloadR: number, active: Set<string>,
) {
  const pcx = Math.floor(px / chunkSize), pcz = Math.floor(pz / chunkSize);
  const toLoad: string[] = [];
  for (let dx = -loadR; dx <= loadR; dx++) {
    for (let dz = -loadR; dz <= loadR; dz++) {
      const key = `${pcx + dx},${pcz + dz}`;
      if (!active.has(key)) toLoad.push(key);
    }
  }
  const toUnload: string[] = [];
  for (const key of active) {
    const [cx, cz] = key.split(',').map(Number);
    if (Math.max(Math.abs(cx - pcx), Math.abs(cz - pcz)) > unloadR) toUnload.push(key);
  }
  return { toLoad, toUnload };
}
```

## Required Outputs
- Streaming radius/budget table, chunk lifecycle contract (`create` + `dispose`), leak-counter assertion
- Passing run of `benchmarks/world-streaming-lab/run.py`

## Verification
- Run `python3 benchmarks/world-streaming-lab/run.py` -> verify `max_active_chunks <= window_cap` and `leaked_chunks == 0`.
- Drive back and forth across a chunk seam 10 times; verify hysteresis prevents thrashing and memory returns to baseline.

## Failure Handling
Cancel/ignore stale async chunk responses whose chunk key already left `loadRadius` before insertion into the scene graph.

## Security and Safety
Validate fetched chunk indices numerically and construct relative URLs strictly from integer `(cx, cz)` coordinates (never interpolate raw user strings into paths).

## Supporting References
- [Streaming hysteresis, disposal symmetry & floating-origin guide](references/specialist-guide.md)
- [Chunk loader module](../../../modules/loading/ChunkLoader.ts)
- [World streaming benchmark](../../../benchmarks/world-streaming-lab/run.py)
- [World streaming prototype](../../../templates/games/babylon-world-streaming/game.js)
- [Game loading standard](../../../standards/game-loading-standard.md)
