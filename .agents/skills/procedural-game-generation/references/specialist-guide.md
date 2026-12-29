# Procedural Game Generation — Specialist Index & Handoff

**Skill ID:** `procedural-game-generation` | **Group H:** Simulation & Gameplay Systems

## Deep Reference Map
- [procedural-algorithms.md](procedural-algorithms.md) — Perlin/Simplex noise, Voronoi, Cellular Automata, WFC, BSP, grammars, Poisson sampling, and seed math.
- [world-generation.md](world-generation.md) — Heightmaps, biomes, islands, road graphs, city blocks, district zoning, vegetation scatter, and collider sync.
- [level-generation.md](level-generation.md) — Puzzle solvability, racing splines, driving missions, platformer jump reach, dungeon graphs, and difficulty pacing.
- [procedural-performance.md](procedural-performance.md) — Time-sliced chunk gen, instancing, pooling, LOD, Web Worker handoff, and engine notes (Babylon, Three, PlayCanvas, Phaser, PixiJS, Canvas).
- [validation-methods.md](validation-methods.md) — Flood-fill reachability, overlap checks, density limits, self-intersection tests, and bounded fallback recovery.

## Cross-Skill Handoff Contract
- **Pair with `game-world-streaming`** for runtime 3×3 chunk loading/disposal and floating-origin rebasing.
- **Pair with `game-replay-determinism`** when sharing seeds across bug repros or leaderboards.
- **Pair with `game-worker-parallelism`** when terrain/mesh generation exceeds `4 ms` per frame.
- **Pair with `browser-rendering-performance`** for instancing, spatial-cell merging, and LOD verification.
- **Pair with `game-world-level-design`** for landmarks, sightlines, and arena pacing rules.
