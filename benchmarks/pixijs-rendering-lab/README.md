# Benchmark Lab: PixiJS Rendering Lab

Sprite batching vs filter/blend interleaving draw-call comparison.

## Controlled Comparison Rules
Keep camera route, viewport, DPR, object count, material, seed, and warm-up duration identical between baseline and candidate runs. Export raw samples via `window.measurements()` and pass to `scripts/performance/generate_performance_report.py`.
