# Benchmark Lab: Canvas 2D Performance Lab

Sprites, particles, collision loop, fixed timestep, object pooling, live FPS/p95.

## Controlled Comparison Rules
Keep camera route, viewport, DPR, object count, material, seed, and warm-up duration identical between baseline and candidate runs. Export raw samples via `window.measurements()` and pass to `scripts/performance/generate_performance_report.py`.
