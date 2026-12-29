# Engine Knowledge Pack: Babylon.js

- **Best Fit:** Full-featured web-native 3D simulators
- **License Summary:** Apache-2.0 (verify exact installed version license)
- **Last Reviewed:** 2026-12-29
- **Tested Bundle Size Status:** NOT VERIFIED (measure per project vertical slice)

## Core Implementation Guidance
Import ES modules (`@babylonjs/core`), use `ThinInstances` for static props, `freezeWorldMatrix()`, `AssetContainer` for level swaps, and `hardwareScalingLevel` for quality tiers.

## Common Pitfalls
Importing whole inspector into prod, un-frozen static materials, huge shadow frustums.

## Recommended Reading
- `docs/research/game-engine-comparison.md`
- `config/engine-selection.json`
- `standards/performance-budget.md`
