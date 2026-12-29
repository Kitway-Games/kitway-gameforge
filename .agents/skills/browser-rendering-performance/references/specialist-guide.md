# Rendering Bottleneck Diagnosis & Optimization Playbook

## 1. Bottleneck Isolation Matrix
| Probe | Observation | Likely Bottleneck | First Action |
|---|---|---|---|
| Drop DPR `2.0 -> 1.0` | Frame time drops `> 25%` | Fragment shader / fill-rate / overdraw | Cap DPR, kill full-screen blur, simplify fragment shader |
| Hide shadows | Frame time drops `> 20%` | Shadow pass / PCF sampling | Tighten directional frustum, reduce map size, mark static casters |
| Hide transparent particles/UI | Frame time drops `> 15%` | Alpha overdraw / bandwidth | Shrink quad screen coverage, use atlas/alpha-test, cap emitter count |
| Reduce draw calls via instancing | Frame time drops `> 20%` | CPU submission / driver overhead | Thin instances / `InstancedMesh`, material consolidation |
| Disable post-processing | Frame time drops `> 20%` | Bandwidth / extra render targets | Remove bloom/SSAO on low/medium tier |
| Unchanged after all GPU probes | Irregular 16–100 ms spikes | JS simulation / GC / sync compile | Profile JS callstack, pool objects, pre-compile shaders |

## 2. Draw-Call Reduction Tradeoffs
- **Hardware Instancing / Thin Instances:** Best for repeated identical meshes (trees, cones, lamp posts, crates). One draw call per material variant. Remember: per-instance bounding spheres are disabled unless manually recomputed for culling!
- **Spatial-Cell Static Merging:** Never merge 500 buildings across a 2 km map into 1 mesh — it turns draw calls to 1, **but kills frustum culling** and pushes every triangle every frame. Merge within `64–128 m` spatial grid cells.
- **Material Reuse & Texture Atlasing:** Cloning `material.clone()` per mesh forces extra shader uniform binds and breaks batching. Share 1 trim-sheet / atlas material across props and modulate color via vertex attributes or instance buffers.

## 3. Visibility, Culling & LOD Rules
- Keep tight AABBs/bounding spheres on animated and instanced geometry so frustum culling stays accurate.
- Set aggressive LOD distances on small props (e.g., `LOD0 < 20 m`, `LOD1 20–60 m`, `LOD2/billboard 60–150 m`, culled `> 150 m`).
- Add hysteresis (`±10%` distance buffer) on LOD transitions so players standing near a threshold never see constant geometry popping.

## 4. Shader & Lighting Hygiene
- Prefer single directional sun + baked hemisphere/ambient light over 6+ dynamic point lights on mobile.
- Disable `receiveShadows` on distant terrain/small pebbles and `castShadows` on ground planes/particles.
- Minimize `#ifdef` shader permutations (avoid toggling fog/normalMap/alpha per prop unless required); each permutation triggers shader compile hitch on first view.

## 5. Controlled Before/After Table Template
| Metric | Baseline | Candidate | Delta | Notes |
|---|---|---|---|---|
| Resolution / DPR | — | — | 0 | Must stay identical |
| Draw calls | — | — | — | From engine stats |
| Active triangles | — | — | — | From engine stats |
| Frame time p50 / p95 / p99 | — | — | — | From `analyze_frame_times.py` |
| GPU timer ms | `NOT VERIFIED` | `NOT VERIFIED` | — | Only populate when hardware query exists |
