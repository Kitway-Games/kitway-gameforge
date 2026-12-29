# Engine Knowledge Pack: PixiJS

- **Best Fit:** High-throughput 2D WebGL/WebGPU
- **License Summary:** MIT (verify exact installed version license)
- **Last Reviewed:** 2026-12-29
- **Tested Bundle Size Status:** NOT VERIFIED (measure per project vertical slice)

## Core Implementation Guidance
Group sprites by atlas texture to maximize batching; decouple game rules from Pixi display tree; destroy transient containers cleanly.

## Common Pitfalls
Interleaving filters/masks breaking draw batches, per-sprite blur filters on mobile.

## Recommended Reading
- `docs/research/game-engine-comparison.md`
- `config/engine-selection.json`
- `standards/performance-budget.md`
