# Browser Performance Engineering

Research date: 2026-12-29

## Measurement-First Loop
1. Establish reproducible baseline (fixed scene, camera route, seed, device, viewport, network).
2. Classify bottleneck: CPU submission, JS/GC spike, GPU fill/shader/shadow, memory growth, or network load.
3. Apply ONE controlled intervention.
4. Re-measure under identical conditions and compare p95/p99 frame time, slow frames, and visual fidelity.
5. Retain, revise, or revert.

## Core Techniques
- **Loop**: `requestAnimationFrame`, bounded fixed timestep (`dt <= 0.05s`), render interpolation, reset delta on tab blur.
- **CPU**: spatial partitioning, AI update LOD/throttling, object pooling where GC spikes are measured, zero DOM churn per frame.
- **GPU**: frustum culling, instancing/thin instances, material & shader reuse, baked lighting, capped shadow cascades, adaptive DPR scaling.
- **Memory**: explicit `DisposableScope` ownership per scene; verify repeated restart cycles do not retain textures, buffers, listeners, or workers.
- **Async/Workers**: use `OffscreenCanvas` and Web Workers only after feature detection and profiling justify message serialization cost.
