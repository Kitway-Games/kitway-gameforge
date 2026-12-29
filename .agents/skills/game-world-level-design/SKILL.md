---
name: game-world-level-design
description: "Design compact, readable, seed-reproducible levels, roads, terrain, spawn systems, and bounded world chunks. Use when working on level design, procedural generation, world layout, spawn system."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "B"
---

# Procedural Worlds & Level Design

## Purpose
Design compact, readable, seed-reproducible levels, roads, terrain, spawn systems, and bounded world chunks.

## Activation Conditions
Activate this specialist when the task involves:
- level design
- procedural generation
- world layout
- spawn system
- terrain

## When Not to Activate
Do not load this skill for:
- ZIP signing
- postMessage schema
- audio pooling

## Required Inputs
Core verbs, traversal speed, progression curve, target world size, asset kit.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-design-quality.md` rules before making version-dependent changes. Review `docs/research/browser-performance-engineering.md` for baseline context.

## Decision Rules
Prefer compact, handcrafted or tightly curated spaces over huge empty procedural maps that hurt download and draw budgets.

## Step-by-Step Workflow
1. Graybox critical path, sightlines, landmarks, boundaries, and spawn clearances first.
2. Use seeded PRNG (SeededRandom) so every generated layout is reproducible and debuggable.
3. Partition large worlds into spatial cells/chunks sized to camera view distance.
4. Validate reachability, collision clearances, and no-softlock invariants automatically.
5. Document progressive unlock pacing and environment storytelling cues.

## Tool Selection
Use repository tooling where available: modules/core/SeededRandom.ts, blueprints/.

## Practical Example
```json
{
  "level_id": "harbor-loop-01",
  "seed": 1042,
  "spawn": { "x": 0, "z": 0, "yaw": 0 },
  "checkpoints": [[0, 60], [80, 60], [80, -40], [0, -40]],
  "bounds": { "minX": -120, "maxX": 120, "minZ": -100, "maxZ": 100 }
}
```


## Required Outputs
Level definitions/generators, spatial boundary map, seed validation tests.

## Verification
Run automated reachability checks across multiple seeds and test boundary collision edges.

## Failure Handling
Reject invalid generated seeds and fall back to a verified default seed.

## Security and Safety
Validate external inputs/configs scoped to `game-world-level-design` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-world-streaming`
- `game-ai-pathfinding`
- `progressive-game-loading`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-design-quality.md)
- [Research reference](../../../docs/research/browser-performance-engineering.md)
- [Release gates](../../../standards/game-release-checklist.md)
