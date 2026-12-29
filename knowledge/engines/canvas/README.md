# Engine Knowledge Pack: HTML5 Canvas 2D

- **Best Fit:** Zero-dependency 2D
- **License Summary:** Web Standard (verify exact installed version license)
- **Last Reviewed:** 2026-12-29
- **Tested Bundle Size Status:** NOT VERIFIED (measure per project vertical slice)

## Core Implementation Guidance
Size backing buffer by `clientWidth * Math.min(devicePixelRatio, 2)` and cache static layers on offscreen canvases. Avoid per-particle `shadowBlur`.

## Common Pitfalls
Missing DPR scaling, redrawing unchanged grids every frame, ignoring `pointercancel`.

## Recommended Reading
- `docs/research/game-engine-comparison.md`
- `config/engine-selection.json`
- `standards/performance-budget.md`
