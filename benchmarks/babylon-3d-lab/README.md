# Benchmark Lab: Babylon.js 3D Lab

Controlled instancing vs individual meshes, LOD, and hardwareScalingLevel comparison.

## Controlled Comparison Rules
Keep camera route, viewport, DPR, object count, material, seed, and warm-up duration identical between baseline and candidate runs. Export raw samples via `window.measurements()` and pass to `scripts/performance/generate_performance_report.py`.
