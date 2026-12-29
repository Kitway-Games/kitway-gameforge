---
name: game-lighting-shadows
description: "Craft crisp, readable, mobile-friendly lighting combining hemisphere fills, baked lightmaps, blob shadows, and bounded real-time shadows. Use when working on lighting, shadows, lightmap, shadow map."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "J"
---

# Game Lighting & Shadows

## Purpose
Craft crisp, readable, mobile-friendly lighting combining hemisphere fills, baked lightmaps, blob shadows, and bounded real-time shadows.

## Activation Conditions
Activate this specialist when the task involves:
- lighting
- shadows
- lightmap
- shadow map
- directional light
- shadow acne

## When Not to Activate
Do not load this skill for:
- save schema
- multiplayer lobby
- npm audit

## Required Inputs
Art direction mood, static vs dynamic entities, GPU tier targets, engine capabilities.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/lighting-material-standard.md` rules before making version-dependent changes. Review `docs/research/browser-performance-engineering.md` for baseline context.

## Decision Rules
Never enable high-res real-time shadows on every mesh or multiple shadow-casting lights in a mobile browser game.

## Step-by-Step Workflow
1. Combine HemisphereLight (cool sky / warm ground bounce) with ONE key DirectionalLight.
2. Fit directional shadow frustum tightly around the playable camera area and tune bias/normalBias against acne.
3. Bake static environment lighting/AO offline where geometry is fixed.
4. Use inexpensive projected blob/circle shadows under moving vehicles/characters on Low tier.
5. Freeze static shadow map updates when camera/sun don't move.

## Tool Selection
Use repository tooling where available: standards/lighting-material-standard.md, knowledge/rendering/.

## Practical Example
```ts
// Tight directional shadow frustum delivers sharper shadows at lower map size
dirLight.shadow.camera.left = -25; dirLight.shadow.camera.right = 25;
dirLight.shadow.camera.top = 25;   dirLight.shadow.camera.bottom = -25;
dirLight.shadow.bias = -0.0005;
```


## Required Outputs
Lighting rig setup, shadow budget config per quality tier, acne/peter-panning check.

## Verification
Inspect moving objects, distant horizon cutoffs, and Low-tier readability without shadows.

## Failure Handling
Disable real-time shadow maps smoothly on Low tier while keeping ground contact blobs.

## Security and Safety
Validate external inputs/configs scoped to `game-lighting-shadows` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-art-direction`
- `game-material-shader-engineering`
- `game-adaptive-quality`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/lighting-material-standard.md)
- [Research reference](../../../docs/research/browser-performance-engineering.md)
- [Release gates](../../../standards/game-release-checklist.md)
