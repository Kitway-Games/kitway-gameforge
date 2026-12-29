# Engine Knowledge Pack: Phaser

- **Best Fit:** Full-featured 2D / tilemaps
- **License Summary:** MIT (verify exact installed version license)
- **Last Reviewed:** 2026-12-29
- **Tested Bundle Size Status:** NOT VERIFIED (measure per project vertical slice)

## Core Implementation Guidance
Separate Boot/Preload/Menu/Game/UI scenes; prefer Arcade Physics for standard platformers; clean up `game.events` listeners inside scene `shutdown`.

## Common Pitfalls
Duplicate listeners across `scene.restart()`, un-atlased sprites, Matter.js overkill.

## Recommended Reading
- `docs/research/game-engine-comparison.md`
- `config/engine-selection.json`
- `standards/performance-budget.md`
