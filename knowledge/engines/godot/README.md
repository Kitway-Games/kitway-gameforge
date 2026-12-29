# Engine Knowledge Pack: Godot Web Export

- **Best Fit:** Existing Godot 2D/3D projects
- **License Summary:** MIT (engine) (verify exact installed version license)
- **Last Reviewed:** 2026-12-29
- **Tested Bundle Size Status:** NOT VERIFIED (measure per project vertical slice)

## Core Implementation Guidance
Use WebGL2 compatibility renderer; prefer single-threaded exports unless COOP/COEP headers are explicitly authorized on host + iframe. Check C# web limitations.

## Common Pitfalls
Enabling `SharedArrayBuffer`/threads without checking iframe portal header compatibility.

## Recommended Reading
- `docs/research/game-engine-comparison.md`
- `config/engine-selection.json`
- `standards/performance-budget.md`
