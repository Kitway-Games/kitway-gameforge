---
name: game-2d-asset-pipeline
description: "Prepare crisp, compact sprite sheets, texture atlases, WebP/AVIF/PNG assets, SVG icons, and bitmap fonts for fast 2D loading. Use when working on sprite sheet, texture atlas, 2D asset optimization, WebP sprites."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "J"
---

# 2D Asset Pipeline & Optimization

## Purpose
Prepare crisp, compact sprite sheets, texture atlases, WebP/AVIF/PNG assets, SVG icons, and bitmap fonts for fast 2D loading.

## Activation Conditions
Activate this specialist when the task involves:
- sprite sheet
- texture atlas
- 2D asset optimization
- WebP sprites
- extrude atlas
- bitmap font

## When Not to Activate
Do not load this skill for:
- GLB Meshopt
- flight stall physics
- R2 CORS

## Required Inputs
Source artwork, target viewport sizes, animation frame counts, pixel-art vs smooth-vector style.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/asset-optimization.md` rules before making version-dependent changes. Review `docs/research/browser-performance-engineering.md` for baseline context.

## Decision Rules
Always add 2px border padding/extrusion inside texture atlases to prevent texture bleeding during bilinear filtering and camera zoom.

## Step-by-Step Workflow
1. Audit raw 2D dimensions against actual maximum on-screen rendered pixel size.
2. Pack related sprites per scene into power-of-two atlases (e.g., 1024x1024 or 2048x2048 max).
3. Compare lossless PNG vs WebP (and SVG for crisp icons) with transparency check.
4. Generate crisp alpha-bleed edges and matching JSON frame coordinates.
5. Track provenance and license per source file in the asset manifest.

## Tool Selection
Use repository tooling where available: pipelines/2d-assets/, scripts/audit_game_assets.py.

## Practical Example
```bash
# Audit texture sizes, unused files, and license manifest before packing
python3 scripts/audit_game_assets.py templates/games/phaser-platformer
python3 scripts/check_unused_assets.py templates/games/phaser-platformer
```


## Required Outputs
Packed atlases, compressed delivery variants, before/after byte report, manifest updates.

## Verification
Inspect zoomed sprites for seam halos, bleeding edges, and blurry mip transitions.

## Failure Handling
Keep source PSD/SVG/PNG masters separate outside dist/; revert lossy format if banding appears.

## Security and Safety
Validate external inputs/configs scoped to `game-2d-asset-pipeline` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `2d-html5-game-development`
- `phaser-game-engineering`
- `pixijs-game-engineering`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/asset-optimization.md)
- [Research reference](../../../docs/research/browser-performance-engineering.md)
- [Release gates](../../../standards/game-release-checklist.md)
