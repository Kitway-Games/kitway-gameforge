---
name: browser-game-engine-selector
description: "Select the simplest capable browser engine using requirements, licensing, bundle trade-offs, and vertical-slice evidence. Use when working on choose engine, compare engines, Phaser vs PixiJS, Babylon vs PlayCanvas."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "B"
---

# Browser Game Engine Selector

## Purpose
Select the simplest capable browser engine using requirements, licensing, bundle trade-offs, and vertical-slice evidence.

## Activation Conditions
Activate this specialist when the task involves:
- choose engine
- compare engines
- Phaser vs PixiJS
- Babylon vs PlayCanvas
- Three.js vs Babylon

## When Not to Activate
Do not load this skill for:
- SEO description
- audio volume slider
- save migration

## Required Inputs
GDD, 2D/3D needs, physics/animation needs, target mobile hardware, team skills, loading budget.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-architecture-standard.md` rules before making version-dependent changes. Review `docs/research/game-engine-comparison.md` for baseline context.

## Decision Rules
Never select an engine solely by popularity. Prefer Canvas for minimal 2D, Phaser for integrated 2D, Babylon/PlayCanvas for web-native 3D games, Three.js for custom visual renderers, and WASM exports only when existing project value outweighs startup cost.

## Step-by-Step Workflow
1. List mandatory features (physics, skeletal animation, tilemaps, glTF extensions, UI, WebGPU).
2. Shortlist 2-3 candidates from config/engine-selection.json.
3. Verify runtime license vs editor license and current browser compatibility.
4. For ambiguous 3D projects, build an identical micro-vertical-slice on the top 2 candidates.
5. Record decision matrix, trade-offs, fallback plan, and explicit unverified metrics.

## Tool Selection
Use repository tooling where available: config/engine-selection.json, docs/research/game-engine-comparison.md, knowledge/engines/.

## Practical Example
```bash
# Select the simplest fitting template for genre/dimension/device target
python3 scripts/select_project_template.py --genre parking --dimension 3d --mobile-first --json
```


## Required Outputs
ADR/decision matrix, selected engine rationale, rejected alternatives, known risks.

## Verification
Confirm chosen engine supports required export format, codecs, and target browsers via official docs or slice.

## Failure Handling
Do not claim exact KB sizes without actually bundling and measuring the chosen version.

## Security and Safety
Validate external inputs/configs scoped to `browser-game-engine-selector` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `browser-game-architecture`
- `babylonjs-game-engineering`
- `playcanvas-game-engineering`
- `phaser-game-engineering`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-architecture-standard.md)
- [Research reference](../../../docs/research/game-engine-comparison.md)
- [Release gates](../../../standards/game-release-checklist.md)
