---
name: blender-game-asset-workflow
description: "Prepare original, game-ready Blender models with clean scale, topology, pivots, UVs, baked PBR textures, and glTF 2.0 export profiles. Use when working on Blender export, Blender glTF, bake textures, UV unwrap."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "J"
---

# Blender Game Asset Workflow

## Purpose
Prepare original, game-ready Blender models with clean scale, topology, pivots, UVs, baked PBR textures, and glTF 2.0 export profiles.

## Activation Conditions
Activate this specialist when the task involves:
- Blender export
- Blender glTF
- bake textures
- UV unwrap
- mesh cleanup
- apply transforms

## When Not to Activate
Do not load this skill for:
- Phaser scale mode
- Playwright CLI
- CSP nonce

## Required Inputs
Target scale (1 BU = 1 m), polygon budget profile, rig/animation requirements, engine coordinate notes.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/asset-optimization.md` rules before making version-dependent changes. Review `docs/research/3d-asset-pipeline.md` for baseline context.

## Decision Rules
Apply scale/rotation (`Ctrl+A`), set clean ground-contact pivot points, and export ONLY required collections/actions.

## Step-by-Step Workflow
1. Model at real-world scale (1 unit = 1 meter) with forward orientation documented (+Y up glTF export).
2. Apply transforms, merge duplicate vertices, verify outward face normals, remove hidden interior faces.
3. Minimize material slots per prop and pack UVs neatly with margin for mipmaps.
4. Bake complex procedural Blender nodes/lighting into clean PBR baseColor/normal/ORM PNGs.
5. Export GLB with explicit preset and verify immediately with inspect_glb.py and target engine.

## Tool Selection
Use repository tooling where available: pipelines/3d-assets/, docs/research/3d-asset-pipeline.md.

## Practical Example
```bash
# After exporting GLB from Blender, inspect structure & verify no bloated chunks
python3 scripts/inspect_glb.py assets/exports/prop.glb --json
```


## Required Outputs
Documented Blender export profile, verified GLB output, provenance entry.

## Verification
Re-import exported GLB or inspect in target engine to check scale, normals, pivot, and clip names.

## Failure Handling
Never delete or overwrite master `.blend` files during automated export cleanup.

## Security and Safety
Validate external inputs/configs scoped to `blender-game-asset-workflow` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `3d-asset-pipeline`
- `game-lighting-shadows`
- `game-animation-systems`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/asset-optimization.md)
- [Research reference](../../../docs/research/3d-asset-pipeline.md)
- [Release gates](../../../standards/game-release-checklist.md)
