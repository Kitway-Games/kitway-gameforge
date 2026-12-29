# Engine Knowledge Pack: Unity Web Export

- **Best Fit:** Existing high-investment Unity projects
- **License Summary:** Commercial / Unity terms (verify exact installed version license)
- **Last Reviewed:** 2026-12-29
- **Tested Bundle Size Status:** NOT VERIFIED (measure per project vertical slice)

## Core Implementation Guidance
Strip unused engine modules, tune mobile WASM memory ceiling, serve `.wasm` with `application/wasm` and matching Brotli/Gzip `Content-Encoding`.

## Common Pitfalls
Excessive initial download size and iOS Safari out-of-memory reloads.

## Recommended Reading
- `docs/research/game-engine-comparison.md`
- `config/engine-selection.json`
- `standards/performance-budget.md`
