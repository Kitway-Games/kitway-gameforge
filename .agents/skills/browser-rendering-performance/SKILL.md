---
name: browser-rendering-performance
description: "Diagnose and fix CPU draw-call submission, GPU fill/overdraw, shader cost, shadow, culling, LOD, and batching bottlenecks in browser games. Use when FPS drops or rendering is slow—not for market research or non-rendering gameplay bugs."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "C"
---

# Browser Rendering & Performance Engineering

## Purpose
Isolate the exact rendering bottleneck (CPU submission, vertex/geometry, fragment/fill-rate, bandwidth, or GC stalls) and eliminate it using controlled, single-variable optimizations validated by measured before/after frame-time distributions.

## Activation Conditions
- High draw calls, excessive shader/material switches, or slow WebGL/WebGPU render passes
- GPU fill-rate stalls, transparent overdraw, expensive shadows, or post-processing lag
- Planning instancing, spatial-cell merging, frustum/occlusion culling, or LOD tiers
- Investigating frame spikes caused by render-loop allocations or shader compilation stutters

## When Not to Activate
- Collecting baseline measurements before any hypothesis exists (run `game-performance-profiling` first)
- Asset file compression/size reduction (`3d-asset-pipeline` / `game-2d-asset-pipeline`)
- Game-loop physics or AI CPU cost (`game-physics-simulation` / `game-ai-pathfinding`)

## Required Inputs
- Reproducible camera path, fixed resolution/DPR, object count, and seed
- Baseline frame-time report (`p50`, `p95`, `p99`, `max` ms) from `game-performance-profiling`
- Current render counters: draw calls, active triangles, shader programs, texture memory, DPR

## Decision Rules
- **If draw calls > 150 (mobile) or > 400 (desktop) and frame time drops when resolution is halved stays flat** -> CPU-submission bound. Batch/instance repeated meshes, consolidate materials, sort by shader/texture, and merge static props *per spatial cell* (never merge the entire map into one mesh or frustum culling breaks).
- **If frame time drops > 25% when DPR is reduced from 2.0 to 1.0** -> GPU fill-rate/fragment bound. Cap DPR (`<= 1.5` mobile), remove full-screen overdraw/blur passes, swap transparent foliage cards for alpha-tested meshes where acceptable, and simplify PBR roughness/clearcoat shaders.
- **If spikes align with new objects entering camera view** -> shader compilation or texture upload stall. Pre-warm materials on load, reuse shared shader variants, and keep mipmaps/compressed textures ready.
- **If periodic 20–100 ms hitches occur without camera motion** -> GC or JS allocation stall. Pool scratch vectors/matrices outside the render loop (`modules/core/ObjectPool.ts`).

## Step-by-Step Workflow
1. Lock the measurement scene (exact camera spline, DPR, window size, seed) and record baseline counters + `frame_ms` distribution.
2. Run the **half-resolution isolation probe**: compare native DPR vs `0.5x` DPR to split CPU/vertex bound from fragment/fill bound before editing any code.
3. Audit material & shader cardinality: count unique shader programs, shadow-casting lights, and transparent layers.
4. Apply **one** targeted intervention (instancing, cell merging, material sharing, shadow frustum tightening, LOD swap, or DPR cap).
5. Re-capture identical benchmark run and compute delta with `python3 scripts/compare_performance.py baseline.json candidate.json`.
6. Keep the change only if `p95`/`p99` improves (or memory drops without regression) AND visual diff confirms intact shadows, culling bounds, and sorting.

## Diagnostic Example (Controlled Half-Res Isolation + Comparison)
```bash
# 1. Validate baseline and candidate measurement provenance
python3 scripts/validate_measurements.py reports/baseline.json
python3 scripts/validate_measurements.py reports/candidate.json

# 2. Measure p95/avg delta and enforce zero >5% regression
python3 scripts/compare_performance.py reports/baseline.json reports/candidate.json --max-p95-regression-pct 0 --json
```
```ts
// Anti-pattern: creating new matrices/objects every frame inside render loop
// Good pattern: preallocate scratch math + cap DPR for mobile GPUs
const maxDpr = isMobileTier ? 1.5 : 2.0;
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
// Reuse shared material across instanced props instead of cloning per object
const sharedPropMat = createLambertTrimMaterial(atlasTex);
```

## Required Outputs
- Bottleneck classification with evidence (CPU submission vs GPU fill vs vertex vs GC)
- Minimal reversible patch (one variable changed per experiment)
- Before/after table showing draw calls, triangles, `p50/p95/p99` ms, and visual check status (mark GPU timer `NOT VERIFIED` if unsupported)

## Verification
- Visual parity check: verify no popped LODs, clipped shadow frustums, broken transparency sorting, or inverted normals.
- Culling check: move camera away from instanced/merged cell bounds and confirm rendered triangle count drops as expected.
- Measured delta: `compare_performance.py` confirms improvement on identical scene conditions.

## Failure Handling
If an optimization increases `p95`, triggers shader recompile hitches, or breaks culling/shadows, revert it immediately and document why. Never invent GPU timings when `EXT_disjoint_timer_query` is unavailable.

## Security and Safety
Keep WebGL debug hooks gated behind explicit dev flags so production builds do not expose scene graph internals or degrade performance.

## Supporting References
- [Bottleneck diagnosis, batching, LOD, and shader tuning guide](references/specialist-guide.md)
- [Performance engineering standard](../../../standards/performance-engineering.md)
- [Adaptive quality guide](../../../modules/rendering/QualityManager.ts)
- [Frame time monitor](../../../modules/rendering/FrameTimeMonitor.ts)
