---
name: procedural-game-generation
description: "Design deterministic, scalable, validated procedural worlds, terrain, cities, racing tracks, dungeons, and missions using seeded algorithms, chunking, instancing, and reachability checks. Use for algorithmic content generation—not hand-authored static arenas or chunk streaming transport alone."
license: Apache-2.0
metadata:
  version: "0.1.0"
  collection: "kitway-gameforge"
  group: "H"
---

# Procedural Game Generation

## Purpose
Generate original, deterministic, playable 2D and 3D game worlds, terrain, road networks, buildings, dungeons, puzzle boards, and missions algorithmically while guaranteeing solvability, navigation connectivity, and strict frame-time/memory budgets.

## Activation Conditions
- Procedural terrain, heightmaps, biomes, islands, cities, road intersections, buildings, or vegetation scatter
- Randomized/rule-based levels, grid dungeons, puzzle boards, racing tracks, driving missions, or difficulty curves
- Deterministic seed-based regeneration, generation time budgets, or validating generated layouts for solvability

## When Not to Activate
- Static hand-crafted single-room arenas (`game-world-level-design`)
- Runtime chunk loading/disposal mechanics independent of generation (`game-world-streaming`)
- Core vehicle or character physics controllers (`vehicle-driving-simulation`, `character-controller-engineering`)

## Required Inputs
- Content target (terrain/biome, city/road, track, dungeon, puzzle, mission)
- World/level bounds, target device budget (generation ms cap, draw-call cap), and determinism requirement (`seed`)
- Playability invariants (min path width, reachability, checkpoint order, obstacle clearance)
- Target engine (`canvas`, `phaser`, `pixijs`, `babylon`, `threejs`, or `playcanvas`)

## Decision Rules
- **If generating continuous organic terrain/biomes** -> use layered value/Perlin/Simplex noise (fBM) with domain warping only when needed; never use pure white noise. Tradeoff: smooth natural shapes; requires explicit plateau flattening for roads/buildings.
- **If partitioning rooms/blocks/districts** -> use **BSP** for rectangular interiors/city blocks or **Voronoi** for irregular biome/region cells.
- **If organic caves or rocky erosion** -> use **Cellular Automata** (`4–5` smoothing passes) followed by flood-fill connectivity pruning.
- **If strict tile adjacency rules** -> use **Wave Function Collapse (WFC)** *only* on small bounded grids with fallback/backtrack cap; large unconstrained WFC stalls mobile CPUs.
- **If generating racing tracks or driving roads** -> build a closed non-self-intersecting control spline first, validate curvature radius vs vehicle turning radius, then scatter props outside road clearance buffer.
- **Never trust a generated level automatically** -> run reachability/solvability/collision validators and either repair or retry with a bounded seed offset (`maxAttempts`).

## Step-by-Step Workflow
1. Choose the simplest algorithm matching the content shape using [procedural-algorithms.md](references/procedural-algorithms.md).
2. Isolate pure deterministic generation using `modules/core/SeededRandom.ts` (ban `Math.random()` inside generators).
3. Apply constraints & clearance zones (flat spawn pad, road corridors, spawn-to-goal width `>= 2x` actor diameter).
4. Run automated quality control ([validation-methods.md](references/validation-methods.md)): BFS/flood-fill reachability, duplicate/overlap pruning, bounds & density checks.
5. Integrate with engine-appropriate pooling/instancing/LOD and time-slice generation off the hot frame loop ([procedural-performance.md](references/procedural-performance.md)).
6. Benchmark generation ms and verify deterministic replay across identical seeds.

## Required Outputs
- Deterministic generator module accepting `{ seed, params }` + explicit config bounds
- Validation report confirming reachability, solvability, overlap-free bounds, and density caps
- Engine-adapter placement list (instanced matrices / tilemap layers / physics colliders)

## Verification
- **Determinism:** Two runs with identical seed produce byte-identical layouts/hashes.
- **Reachability:** BFS/A* confirms spawn connects to every mandatory objective/exit across `>= 50` consecutive test seeds.
- **Safety bounds:** Verify no degenerate loops, zero negative/NaN parameters, and bounded retries (`maxAttempts`).
- Run `npx tsx --test .agents/skills/procedural-game-generation/examples/seeded-dungeon/generator.test.ts`.

## Failure Handling
If a seed fails validation after `maxAttempts`, fall back to a known-valid deterministic preset layout and record the rejected seed ID for debugging rather than hanging the main thread.

## Security and Safety
Validate external generation configs numerically (cap grid dimensions, room counts, spline points, and retry counts) so malformed inputs cannot cause OOM or infinite loops.

## Supporting References
- [Specialist index & handoff contract](references/specialist-guide.md)
- [Algorithm selection matrix & tradeoffs](references/procedural-algorithms.md)
- [World, terrain, city & vegetation generation](references/world-generation.md)
- [Level, track, dungeon & mission generation](references/level-generation.md)
- [Chunking, instancing & generation budgets](references/procedural-performance.md)
- [Reachability, solvability & density validation](references/validation-methods.md)
- [Runnable seeded dungeon example](examples/seeded-dungeon/generator.ts)
- [Game architecture standard](../../../standards/game-architecture-standard.md)
- [Physics simulation standard](../../../standards/physics-simulation-standard.md)
