# Procedural Content Validation Methods

## Automated Checks (Run Before Allowing Play)
1. **Bounds & finite math:** verify every generated coordinate, height, width, and density value is finite (`Number.isFinite`) and inside declared world bounds.
2. **Reachability (BFS / Flood-Fill):** start from player spawn tile/node and assert **100%** of mandatory checkpoints, keys, pickups, and exit doors are reachable without crossing impassable tiles.
3. **Solvability:** for locked-door/key graphs, verify keys lie strictly behind accessible doors (topological unlock simulation); for puzzles, confirm `minMoves <= targetMoves`.
4. **Collision clearance:** verify player/vehicle spawn footprint does not intersect solid geometry (`overlap === false`) and corridors meet minimum clearance width.
5. **Duplicate & density limits:** reject overlapping identical props (`dist < minSpacing`), duplicate mission/entity IDs, and chunks exceeding draw-call/instance caps.
6. **Self-intersection (tracks/roads):** verify non-adjacent road segments do not cross unless intentionally marked as overpass/bridge with distinct elevation (`|y1 - y2| >= clearanceHeight`).
7. **Batch seed fuzzing:** run `>= 50` consecutive seeds in CI/unit tests (`node:test` or `unittest`) and assert zero failures or unbounded retries.

## Repair vs Reject Strategy
- **Repair** minor defects deterministically (prune unreachable cave pocket, nudge overlapping prop outward, flatten spawn pad).
- **Reject & re-seed** structural defects (self-intersecting track, unsolvable puzzle, zero valid spawn room).
- **Fallback** after `maxAttempts` to a verified hand-seeded preset so players never hit a blank screen or infinite spinner.
