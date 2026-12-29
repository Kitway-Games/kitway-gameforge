# Benchmark Lab: Physics Simulation Lab

Fixed timestep stability (30/60/120Hz) and SpatialHash broad-phase scaling.

## Controlled Comparison Rules
Keep camera route, viewport, DPR, object count, material, seed, and warm-up duration identical between baseline and candidate runs. Export raw samples via `window.measurements()` and pass to `scripts/performance/generate_performance_report.py`.
