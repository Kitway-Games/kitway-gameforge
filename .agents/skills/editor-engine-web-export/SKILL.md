---
name: editor-engine-web-export
description: "Evaluate, configure, and optimize browser exports from Godot, Unity, Defold, and Cocos Creator including WASM and hosting headers. Use when working on Godot web export, Unity WebGL, Unity Web, Defold HTML5."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "G"
---

# Editor Engine Web Export

## Purpose
Evaluate, configure, and optimize browser exports from Godot, Unity, Defold, and Cocos Creator including WASM and hosting headers.

## Activation Conditions
Activate this specialist when the task involves:
- Godot web export
- Unity WebGL
- Unity Web
- Defold HTML5
- Cocos Creator web
- COOP COEP WASM

## When Not to Activate
Do not load this skill for:
- vanilla Canvas 2D
- SVG minification
- localization copy

## Required Inputs
Existing engine project, version, plugin/C# constraints, hosting header capabilities, target download budget.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/packaging-standard.md` rules before making version-dependent changes. Review `docs/research/game-engine-comparison.md` for baseline context.

## Decision Rules
Only choose heavyweight WASM exports when existing project investment or authoring speed outweighs startup size and mobile RAM overhead.

## Step-by-Step Workflow
1. Verify exact engine export limits (e.g., Godot 4 C#/thread hosting requirements, Unity mobile memory limits).
2. Strip unused engine modules, debug symbols, and large uncompressed textures before exporting.
3. Enable Brotli/Gzip delivery only when hosting server sets matching `Content-Encoding` + `Content-Type: application/wasm`.
4. Document whether `SharedArrayBuffer` requires COOP/COEP headers (and check iframe compatibility!).
5. Measure cold download, WASM compile time, first frame, and mobile memory crash rate.

## Tool Selection
Use repository tooling where available: knowledge/engines/godot/, knowledge/engines/unity/, knowledge/engines/defold/, knowledge/engines/cocos-creator/.

## Practical Example
```bash
# Verify exported HTML5 folder has no root-absolute paths or external CDNs
python3 scripts/verify_portability.py dist-web-export --json
python3 scripts/analyze_build_size.py dist-web-export --out reports/export-size
```


## Required Outputs
Export profile checklist, header requirements, startup/size benchmark report.

## Verification
Test inside a real cross-origin iframe matching Kitway's headers to verify COOP/COEP/threading behavior.

## Failure Handling
Switch to single-threaded Web export if COOP/COEP conflicts with parent page or embedded assets.

## Security and Safety
Validate external inputs/configs scoped to `editor-engine-web-export` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `browser-game-engine-selector`
- `cloudflare-game-deployment`
- `kitway-platform-integration`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/packaging-standard.md)
- [Research reference](../../../docs/research/game-engine-comparison.md)
- [Release gates](../../../standards/game-release-checklist.md)
