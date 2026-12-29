# Benchmark Lab: Three.js 3D Lab

InstancedMesh vs individual Mesh draw calls plus explicit .dispose() memory test.

## Controlled Comparison Rules
Keep camera route, viewport, DPR, object count, material, seed, and warm-up duration identical between baseline and candidate runs. Export raw samples via `window.measurements()` and pass to `scripts/performance/generate_performance_report.py`.
