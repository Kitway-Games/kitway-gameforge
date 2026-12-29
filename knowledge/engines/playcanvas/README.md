# Engine Knowledge Pack: PlayCanvas Engine

- **Best Fit:** Lightweight component-based 3D
- **License Summary:** MIT (engine) (verify exact installed version license)
- **Last Reviewed:** 2026-12-29
- **Tested Bundle Size Status:** NOT VERIFIED (measure per project vertical slice)

## Core Implementation Guidance
Use `AppBase` registering only required component systems; leverage `BatchGroups` and shared materials; verify Editor vs Engine licensing separately.

## Common Pitfalls
Shipping unused physics/audio systems, forgetting `app.destroy()` on unmount.

## Recommended Reading
- `docs/research/game-engine-comparison.md`
- `config/engine-selection.json`
- `standards/performance-budget.md`
