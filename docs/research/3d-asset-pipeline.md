# 3D Asset Pipeline Research

Research date: 2026-12-29

- Primary delivery format: **glTF 2.0 / GLB**. Always preserve authoring source files (`.blend`, raw PSDs) outside `dist/`.
- Geometry compression candidates: **Meshopt** (fast decode, good vertex cache optimization) vs **Draco** (high ratio, higher decode cost). Benchmark BOTH on target mobile hardware including decoder download size.
- Texture delivery: **KTX2 / Basis Universal** (GPU-compressed mipmapped memory savings); inspect normal maps for artifacts before shipping.
- LOD & merging: generate LODs by screen-space error, merge static meshes only within bounded visibility regions (over-merging defeats frustum culling).
- Provenance: every asset must record source, creator, license, modification status, and redistribution permission.
