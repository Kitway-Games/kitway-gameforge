# Benchmark Lab: Phaser 2D Lab

Tilemaps, Arcade physics, object groups, and scene restart listener audit.

## Controlled Comparison Rules
Keep camera route, viewport, DPR, object count, material, seed, and warm-up duration identical between baseline and candidate runs. Export raw samples via `window.measurements()` and pass to `scripts/performance/generate_performance_report.py`.
