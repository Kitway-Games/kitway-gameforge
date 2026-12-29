---
name: game-performance-profiling
description: "Establish repeatable game performance benchmarks, collect honest frame-time distributions (p50/p95/p99/max), and validate measurements against budgets. Use before optimizing or when diagnosing stutter/jank—not for speculative micro-optimizations."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "C"
---

# Game Performance Profiling & Measurement

## Purpose
Produce trustworthy, repeatable, provenance-tagged frame-time, load-time, and memory measurements so engineering decisions rely on real distributions (`p50`, `p95`, `p99`, `max`, hitch count) rather than averages or guesswork.

## Activation Conditions
- Designing a benchmark run or baseline before optimizing rendering/physics/loading
- Interpreting `frame_ms` spikes, 95th/99th percentile tail latency, or GC pauses
- Validating performance measurement JSON against budgets (`performance-budget.schema.json`)
- Separating real hardware measurements from headless/synthetic lab numbers

## When Not to Activate
- Implementing specific rendering fixes after profiling identifies the cause (`browser-rendering-performance`)
- Writing physics/audio features unrelated to measurement

## Required Inputs
- Target game scene, fixed camera path or scripted input trace, DPR, and viewport size
- Device/browser/OS string and test conditions (plugged-in vs battery, cold vs warm cache)
- Budget thresholds (`max_avg_ms`, `max_p95_ms`, `max_p99_ms`, `max_load_ms`)

## Decision Rules
- **If `p50 ≈ 16.6 ms` but `p95 > 28 ms` or `p99 > 45 ms`** -> average FPS looks "fine (~55 FPS)", **but players feel stutter**. Investigate periodic GC, asset decode spikes, shader compiles, or physics catch-up bursts.
- **If measurements were recorded inside headless Chromium / software rendering** -> tag `conditions` explicitly as headless/synthetic and mark physical mobile GPU performance `NOT VERIFIED`.
- **If `gpu_time_ms` is unavailable** -> set `gpu_time_ms: null` rather than estimating from JS `requestAnimationFrame` delta.
- **If before/after scenes differ in camera angle, resolution, or cache state** -> invalidate the comparison and re-run cleanly.

## Step-by-Step Workflow
1. Freeze test conditions: fixed viewport, DPR, deterministic seed, scripted camera/input, and disabled background tabs.
2. Execute a **warmup window** (first 60–120 frames discarded so JIT and shader compiles settle) *separately* from steady-state capture, unless explicitly profiling cold startup.
3. Capture `>= 300` steady-state `frame_ms` intervals using `modules/rendering/FrameTimeMonitor.ts` plus optional `load_ms` / `playable_ms`.
4. Validate provenance and data hygiene via `scripts/validate_measurements.py` (non-empty device/browser/conditions, strictly positive `frame_ms`).
5. Compute percentiles and hitch counts via `scripts/analyze_frame_times.py`, then gate against budgets via `scripts/check_performance_budget.py`.
6. Record real delta against prior baseline via `scripts/compare_performance.py` and keep unmeasured metrics as `null` / `NOT VERIFIED`.

## Concrete CLI & Schema Example
```bash
# 1. Validate measurement provenance (rejects missing device or non-positive frame_ms)
python3 scripts/validate_measurements.py tests/fixtures/schemas/performance-report.valid.json --json

# 2. Compute p50/avg/p95/p99/max and >16.7ms / >33.3ms hitch counts
python3 scripts/analyze_frame_times.py tests/fixtures/schemas/performance-report.valid.json --json

# 3. Check against JSON budget thresholds
python3 scripts/check_performance_budget.py reports/run.json reports/budget.json --json
```
```json
{
  "device": "iPhone 13 (Safari 18)",
  "browser": "WebKit",
  "conditions": "plugged-in, 390x844 DPR=2, warm cache, 300 steady frames",
  "frame_ms": [16.4, 16.7, 16.9, 17.2, 24.1],
  "load_ms": 1480,
  "playable_ms": 2120,
  "gpu_time_ms": null
}
```

## Required Outputs
- Schema-valid measurement JSON (`schemas/performance-report.schema.json`)
- Distribution summary (`samples`, `min`, `p50`, `avg`, `p95`, `p99`, `max`, hitch counts)
- Honest disclosure listing every metric/device still `NOT VERIFIED`

## Verification
- `validate_measurements.py` exits `0` with complete device/browser/conditions provenance.
- `validate_schemas.py --schema schemas/performance-report.schema.json --data <file>` exits `0`.
- `analyze_frame_times.py` produces positive, monotonic percentiles (`min <= p50 <= p95 <= p99 <= max`).
- Zero fabricated numbers or silent conversion of headless software runs into mobile baselines.

## Failure Handling
Reject datasets with zero/negative `frame_ms`, missing device tags, or sample counts too small for `p99` claims (mark `p99` low-confidence when `samples < 100`).

## Security and Safety
Do not transmit device telemetry or user identifiers externally during local profiling. Strip local usernames/paths before committing measurement JSON.

## Supporting References
- [Interpreting frame-time distributions & repeatable harness guide](references/specialist-guide.md)
- [Performance engineering standard](../../../standards/performance-engineering.md)
- [Performance report schema](../../../schemas/performance-report.schema.json)
- [Frame time monitor module](../../../modules/rendering/FrameTimeMonitor.ts)
