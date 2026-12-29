---
name: 3d-asset-pipeline
description: "Inspect, validate, optimize, compress, and audit 3D game assets (.glb/.gltf, geometry, textures, LODs, Draco/Meshopt/KTX2) with decoder budgeting and visual diff checks. Use for 3D model/texture optimization—not 2D sprites or engine shader coding."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "D"
---

# 3D Asset Pipeline & Optimization

## Purpose
Deliver compact, visually faithful, license-clean `.glb`/`.gltf` assets with explicit polygon/texture budgets, verified compression/decoder tradeoffs, and reproducible before/after byte comparisons.

## Activation Conditions
- Inspecting or validating `.glb` / `.gltf` files, embedded textures, or external URIs
- Choosing between raw glTF, Draco, Meshopt, WebP, AVIF, or KTX2/BasisU compression
- Enforcing mobile-first polygon, material, texture dimension, or download size budgets
- Checking unused assets or license provenance before packaging a game build

## When Not to Activate
- Creating source art from scratch inside Blender (`blender-game-asset-workflow`)
- 2D sprite sheets / atlas packing (`game-2d-asset-pipeline`)
- Runtime draw-call batching / GPU shader optimization (`browser-rendering-performance`)

## Required Inputs
- Source `.glb`/`.gltf` assets (plus target folder)
- Target platform profile (mobile-first vs desktop) and initial download budget
- Provenance record (`creator`, `source`, `license`, `permission_basis`, `redistribution_allowed`)

## Decision Rules
- **If asset is tiny (`< 100 KB` total)** -> skip Draco/Meshopt; decoder WASM download (`50–250 KB`) costs more than it saves!
- **If target is mobile-first 3D with repeated meshes/animations** -> prefer **Meshopt** over Draco when fast JS/WASM decode time and quantized animation matter; pick **Draco** only when wire-size savings vastly exceed decode latency and WASM payload cost.
- **If VRAM / GPU memory is tight on mobile** -> use **KTX2 (BasisU ETC1S or UASTC)** instead of PNG/JPG/WebP (PNG/WebP shrink *download* bytes only, then decompress to full `RGBA8` in GPU VRAM!).
- **If `.gltf` references `http://` or `https://` URIs** -> reject for portable builds; bundle relative local assets or embed into `.glb`.

## Step-by-Step Workflow
1. Inspect raw binary `.glb` headers, chunks, mesh/material/texture counts, and declared extensions via `scripts/inspect_glb.py`.
2. Validate `.gltf` JSON version, non-negative `byteLength`, and absence of broken or external URIs via `scripts/validate_gltf.py`.
3. Audit the full game folder for oversized assets, missing references, and license completeness via `scripts/audit_game_assets.py`, `scripts/check_unused_assets.py`, and `scripts/check_asset_licenses.py`.
4. Compress **one** asset class at a time (geometry first, then textures), verifying decoder WASM size is accounted for inside the initial load budget.
5. Run visual review in-engine (check normal maps, alpha cutouts, roughness, metallic response, animation joints, and seam bleed) side-by-side against original.
6. Compare exact byte deltas via `scripts/compare_asset_sizes.py` and keep compressed variants only when visual review passes and total initial bytes (assets + decoders) drop.

## Concrete CLI Workflow Example
```bash
# 1. Inspect GLB binary header/chunks/counts
python3 scripts/inspect_glb.py assets/raw/car.glb --json

# 2. Validate glTF JSON structure and local URIs
python3 scripts/validate_gltf.py assets/raw/prop.gltf --json

# 3. Verify asset provenance & licenses
python3 scripts/check_asset_licenses.py asset-manifest.json

# 4. Measure before/after byte delta and enforce budget
python3 scripts/compare_asset_sizes.py assets/raw assets/optimized --max-growth-pct 0 --json
```

## Required Outputs
- GLB/glTF inspection JSON report + decoder payload overhead note
- Completed `asset-manifest.json` passing `schemas/asset-manifest.schema.json`
- Before/after measured size comparison table + visual inspection verdict

## Verification
- `inspect_glb.py` and `validate_gltf.py` exit `0` with zero missing/external URIs.
- `check_asset_licenses.py` exits `0` with `redistribution_allowed: true` for all bundled assets.
- `compare_asset_sizes.py` confirms net byte reduction *including* any required decoder WASM files.
- Visual review confirms zero flipped normals, washed-out sRGB albedo, corrupted UVs, or broken animation skinning.

## Failure Handling
If compression introduces visible normal-map banding, UVs cracking, or decoder overhead larger than wire savings, fall back to the uncompressed (or lower-ratio WebP/resize) variant and record the reason.

## Security and Safety
Never execute untrusted asset-converter shell plugins from downloaded asset packs. Reject ZIP/glTF path traversal (`../`) and unverified licenses (`unknown`, `unverified`, or empty).

## Supporting References
- [Compression, decoder overhead, VRAM math, and visual QA guide](references/specialist-guide.md)
- [Asset optimization standard](../../../standards/asset-optimization.md)
- [Asset manifest schema](../../../schemas/asset-manifest.schema.json)
- [Asset optimization lab](../../../benchmarks/asset-optimization-lab/run.py)
