# 3D Asset Compression, Decoder Cost & Visual QA Reference

## 1. Download Size vs GPU VRAM Reality
A `2048 x 2048` texture compressed as PNG/WebP might be **300 KB** on disk, but the GPU allocates:
- `RGBA8` uncompressed: `2048 * 2048 * 4 * 1.33 (mipmaps) ≈ 22.3 MB VRAM`
- `KTX2 UASTC` / `BC7`: `~5.3 MB VRAM` (4x smaller in memory!)
- `KTX2 ETC1S` / `ETC2`: `~2.7 MB VRAM` (8x smaller, softer detail — ideal for diffuse/AO, avoid for sharp normal maps!)

**Rule:** Never put `2048px` textures on a small prop that occupies `< 128px` on screen. Downscaling `2048 -> 1024` cuts **both** download bytes and VRAM by **75%**.

## 2. Geometry Compression Tradeoffs
| Format | Wire Reduction | Decoder WASM Overhead | Decode Speed | Best For |
|---|---|---|---|---|
| Raw `.glb` | None | `0 KB` | Instant | Assets `< 100 KB`, ultra-fast cold boot |
| `EXT_meshopt_compression` | High (~40–75% w/ gzip/brotli) | Small (~20–30 KB gzip) | Very fast | Mobile 3D, skinned animations, morph targets |
| `KHR_draco_mesh_compression` | Very high (~70–90%) | Larger (~70–250 KB) | Slower on low-end CPU | Huge static hero meshes / terrain |

Always measure **Net First-Load Cost** = `compressed_assets + decoder_wasm` vs `raw_assets`.

## 3. Visual Inspection Checklist (Side-by-Side Raw vs Optimized)
1. **Color space:** Base color/albedo is `sRGB`; normal, roughness, metallic, AO are `Linear` (wrong color space causes washed-out plastic look!).
2. **Normals & tangents:** Check grazing-angle reflections; flipped green channel turns bumps into dents.
3. **Alpha cutouts:** Verify foliage/fences use alpha-masking (`MASK`) rather than expensive alpha blending (`BLEND`) unless semi-transparency is truly needed.
4. **UV seams & mip bleeding:** Zoom out until mipmaps switch; confirm island padding prevents dark/white seams.
5. **Animations:** Play idle/walk/wheel-spin clips after quantization; watch for sliding feet or jittery bones.
6. **Origin & scale:** Confirm `1 unit = 1 meter`, Y-up convention, and bottom-center pivot for props.

## 4. Before/After Output Table Template
| Asset | Raw Bytes | Opt Bytes | Net Delta (incl. decoder) | Est. VRAM | Visual Review |
|---|---|---|---|---|---|
| `prop.glb` | — | — | — | — | `PASS` / `REVERT` |

*Note: Only declare compression verified after running `scripts/inspect_glb.py`, `scripts/validate_gltf.py`, `scripts/compare_asset_sizes.py`, and inspecting rendered output.*
