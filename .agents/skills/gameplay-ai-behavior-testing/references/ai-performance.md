# AI Performance & Multi-Agent Tick Budgets

Individual NPC scripts rarely bottleneck a game until you spawn 40 traffic cars, 80 pedestrians, or 30 chasing enemies on a mid-range phone. Design AI update costs to scale cleanly with distance and visibility.

## Distance-Tiered AI LOD

| Tier | Typical Range / Visibility | Decision Tick Rate | Allowed Work |
| --- | --- | --- | --- |
| **Tier 0 (Active Close)** | On-screen & close to player | `15–30 Hz` (every 2–4 frames @ 60 FPS) | Full LOS check, local steering, animation triggers, reaction timing |
| **Tier 1 (Mid Range)** | On-screen mid/far or adjacent sector | `5–10 Hz` (staggered buckets) | Simplified waypoint follow, cached neighbor checks |
| **Tier 2 (Far / Off-Screen)** | Outside camera frustum & far | `1–2 Hz` or event-driven | Coarse spline/graph progression only; skip fine raycasts & detailed steering |

## Core Optimization Rules

- **Staggered Round-Robin Scheduling:** If 60 agents tick at `10 Hz` on a `60 Hz` loop, update `10` agents per frame instead of `60` agents every 6th frame — smoothing frame-time `p95` dramatically.
- **Spatial Partitioning (Uniform Grid / Hash):** Query neighbors within radius `R` in `O(local)` cells instead of `O(N²)` pairwise scans across all agents.
- **Pool Scratch Vectors & Path Results:** Reuse module-level `{ x, y, z }` scratch objects during steering math to keep GC pauses out of gameplay (`game-performance-profiling`).
- **Cache Line-of-Sight Queries:** Run expensive physics raycasts on staggered intervals or only when distance `<= detect_radius_m` and facing dot-product passes first (cheap early-out).
- **Hard Budget Gate:** Track cumulative `ai_tick_ms` per frame; treat `> 2.0 ms` on mid-range target hardware (or `> 12%` of frame budget) as a signal to tighten LOD or move heavy graph planning to a worker (`game-worker-parallelism`).
