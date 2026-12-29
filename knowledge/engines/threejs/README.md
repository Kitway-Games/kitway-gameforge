# Engine Knowledge Pack: Three.js

- **Best Fit:** Custom 3D rendering & shaders
- **License Summary:** MIT (verify exact installed version license)
- **Last Reviewed:** 2026-12-29
- **Tested Bundle Size Status:** NOT VERIFIED (measure per project vertical slice)

## Core Implementation Guidance
Pair with GameForge core/physics modules; use `InstancedMesh`; match relative Draco/Meshopt/KTX2 decoder paths; traverse and manually `.dispose()` every geometry/material/texture.

## Common Pitfalls
Calling `scene.remove()` without `.dispose()`, excessive `EffectComposer` bloom on mobile.

## Recommended Reading
- `docs/research/game-engine-comparison.md`
- `config/engine-selection.json`
- `standards/performance-budget.md`
