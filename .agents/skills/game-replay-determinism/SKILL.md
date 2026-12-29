---
name: game-replay-determinism
description: "Make game logic reproducible using seeded PRNG, fixed timesteps, input logs, and state checksums for debugging and ghosts. Use when working on deterministic, seeded random, input replay, reproducible bug."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "K"
---

# Game Replay & Determinism

## Purpose
Make game logic reproducible using seeded PRNG, fixed timesteps, input logs, and state checksums for debugging and ghosts.

## Activation Conditions
Activate this specialist when the task involves:
- deterministic
- seeded random
- input replay
- reproducible bug
- ghost car data

## When Not to Activate
Do not load this skill for:
- CSS layout
- R2 CORS
- game title brainstorming

## Required Inputs
Simulation state fields, random sources, floating-point tolerances, input recording frequency.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/physics-simulation-standard.md` rules before making version-dependent changes. Review `docs/research/testing-and-benchmarking.md` for baseline context.

## Decision Rules
Use seeded PRNG (`SeededRandom`) for gameplay randomness — never raw `Math.random()` inside physics/generation when reproducibility matters.

## Step-by-Step Workflow
1. Route all procedural/AI/drop randomness through an injectable SeededRandom instance.
2. Step gameplay exclusively on FixedTimestep integer ticks rather than variable `Date.now()`.
3. Record compact timestamped/tick-indexed input frames for bug repro or ghost playback.
4. Handle floating-point divergence across devices when comparing cross-browser replays.
5. Version replay formats and validate bounds on playback.

## Tool Selection
Use repository tooling where available: modules/core/SeededRandom.ts, modules/core/FixedTimestep.ts.

## Practical Example
```ts
// Mulberry32 seeded PRNG (use modules/core/SeededRandom.ts) — never call Math.random() in sim
export function nextSeeded(seed: number): [number, number] {
  let t = (seed += 0x6D2B79F5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return [((t ^ (t >>> 14)) >>> 0) / 4294967296, seed >>> 0];
}
```


## Required Outputs
Seeded simulation harness, replay serializer/player, determinism unit test.

## Verification
Run identical seed + input tape twice confirming matching final state hash/score.

## Failure Handling
Detect incompatible replay schema versions cleanly and avoid crashes on corrupted tapes.

## Security and Safety
Validate external inputs/configs scoped to `game-replay-determinism` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-physics-simulation`
- `game-debugging-diagnostics`
- `racing-game-systems`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/physics-simulation-standard.md)
- [Research reference](../../../docs/research/testing-and-benchmarking.md)
- [Release gates](../../../standards/game-release-checklist.md)
