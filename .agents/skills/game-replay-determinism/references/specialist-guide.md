# Game Replay & Determinism — Technical Reference

## Determinism Checklist
- Ban `Math.random()`, `Date.now()`, and raw `performance.now()` inside simulation update functions.
- Iterate entity maps in deterministic order (sorted numeric IDs, never relying on dynamic hash order after deletions).
- Record `{ seed, fixedDt, inputEvents[] }` to reproduce rare bugs reliably in under 1 second.
