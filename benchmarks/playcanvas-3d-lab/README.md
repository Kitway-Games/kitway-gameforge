# Benchmark Lab: PlayCanvas 3D Lab

AppBase minimal component systems, BatchGroups, and asset streaming.

## Controlled Comparison Rules
Keep camera route, viewport, DPR, object count, material, seed, and warm-up duration identical between baseline and candidate runs. Export raw samples via `window.measurements()` and pass to `scripts/performance/generate_performance_report.py`.
