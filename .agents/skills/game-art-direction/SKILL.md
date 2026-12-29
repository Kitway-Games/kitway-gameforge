---
name: game-art-direction
description: "Establish cohesive, original visual identity, palette hierarchy, figure-ground readability, and consistent UI styling. Use when working on art direction, visual style, color palette, visual hierarchy."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "C"
---

# Game Art Direction & Visual Design

## Purpose
Establish cohesive, original visual identity, palette hierarchy, figure-ground readability, and consistent UI styling.

## Activation Conditions
Activate this specialist when the task involves:
- art direction
- visual style
- color palette
- visual hierarchy
- low-poly style

## When Not to Activate
Do not load this skill for:
- A* heuristic
- save migration
- unit test mock

## Required Inputs
Game premise, audience, camera distances, quality tier targets, reference mood.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/visual-quality-standard.md` rules before making version-dependent changes. Review `docs/research/3d-asset-pipeline.md` for baseline context.

## Decision Rules
Readability during motion always beats surface noise or post-processing bloat. Keep High/Medium/Low tiers stylistically unified.

## Step-by-Step Workflow
1. Define dominant/secondary/accent color palette separating background, walkable surfaces, interactive objects, and hazards.
2. Set silhouette standards so players recognize vehicles, enemies, pickups, and objectives in <200ms.
3. Document lighting mood, material roughness/metalness guidelines, and sky/fog depth cues.
4. Align HUD typography, iconography, spacing, and feedback particles with the world style.
5. Inspect look-development captures under Low quality mode too.

## Tool Selection
Use repository tooling where available: standards/visual-quality-standard.md, blueprints/.

## Practical Example
```text
Value Hierarchy Rule (Squint Test):
  Background terrain : low contrast, mid saturation (20-45% value range)
  Playable surfaces  : crisp edge separation, subtle texture
  Player & hazards   : highest contrast + distinct silhouette + accent hue
```


## Required Outputs
Visual style sheet (palette hexes, silhouette rules, lighting/UI specs), review checklist.

## Verification
Check contrast ratios and grayscale value separation so hazards pop even without color perception.

## Failure Handling
Simplify expensive bloom/DOF/volumetric effects while retaining crisp rim lighting and fog cues.

## Security and Safety
Validate external inputs/configs scoped to `game-art-direction` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-lighting-shadows`
- `game-material-shader-engineering`
- `game-ui-ux-accessibility`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/visual-quality-standard.md)
- [Research reference](../../../docs/research/3d-asset-pipeline.md)
- [Release gates](../../../standards/game-release-checklist.md)
