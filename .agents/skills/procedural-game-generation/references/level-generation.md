# Level, Track, Dungeon & Mission Generation

## 1. Racing Tracks & Driving Missions
- **Closed track spline:** place `N` angularly sorted control points around a ring with bounded radial jitter (guarantees zero self-intersection before smoothing with Catmull-Rom!).
- **Minimum curvature check:** verify `turnRadius >= 1.5 * vehicleMinTurnRadius` on every sampled segment so cars can clear corners cleanly.
- **Track width rule:** `roadWidth >= 3.5 * vehicleWidth` for arcade racers; `>= 2.2 * vehicleWidth` for tight technical tracks.
- **Mission generation:** sample start, optional intermediate waypoints, and goal strictly from connected road-graph nodes; estimate par time from `pathLength / targetCruiseSpeed * 1.25`.

## 2. Grid & Dungeon Layouts
- Connect BSP rooms using a **minimum spanning tree (MST)** over room centers, then add `15–25%` extra loop edges so players have flanking choices instead of dead-end backtracking.
- Place spawn and exit at **maximally separated graph nodes** (BFS diameter) so difficulty ramps naturally through rooms.
- Keep corridors `>= 2` tiles wide in games with chasing enemies or companions so actors don't jam in doorways.

## 3. Platformer Levels
- Parameterize every gap and step strictly from **verified player physics constants**:
  - `maxJumpHeight = (jumpSpeed^2) / (2 * gravity)`
  - `safeGapWidth <= 0.75 * maxJumpDistance`
- Never generate a jump requiring frame-perfect pixel timing on standard levels.

## 4. Puzzle Levels (Generate-Backward Rule)
- Prefer **reverse-scrambling from a solved state** using legal inverse moves rather than random shuffling (guarantees 100% solvability for sliding, pipe, tile-flip, and Sokoban-style puzzles).
- Pair with a small solver cap (e.g., BFS/DFS depth check) to verify difficulty matches target move count.

## 5. Difficulty Progression
Feed a single `difficulty` scalar (`0..1`) derived from level index to control obstacle density, hazard speed, par margin, and reward scaling — never scatter magic random constants across generators.
