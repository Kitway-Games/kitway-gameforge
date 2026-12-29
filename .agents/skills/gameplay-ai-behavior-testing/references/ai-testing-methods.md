# AI Testing Methods & Failure Detectors

Verify gameplay AI headlessly before relying solely on manual playtests. Manual runs rarely stay long enough or hit the exact boundary radii that trigger deadlocks.

## Five High-Value Automated Failure Detectors

| Failure Mode | Detection Rule | Typical Fix |
| --- | --- | --- |
| **Stuck Agent** | Agent holds a movement intent (`chase`, `patrol`, `drive`) for `>= T_stuck` (e.g., `3.0 s`) while cumulative displacement `< min_dist` (e.g., `0.5 m`). | Add obstacle slide/reverse recovery, re-path, or fallback target. |
| **Oscillation / Infinite Loop** | Transition count between states inside a rolling window exceeds threshold (e.g., `>= 6` transitions in `2.0 s`, or `A -> B -> A -> B` repeating). | Add enter/exit hysteresis radii, minimum state dwell time, and transition cooldown. |
| **Contradictory / Invalid Transition** | Edge `(fromState, toState)` is missing from the legal transition table (e.g., `patrol -> attack` skipping detection unexpectedly). | Assert allowed edge table in tests and centralize transitions through one function. |
| **Unreachable Target Deadlock** | `pathValid === false` persists for `>= max_retries` ticks without leaving pursuit/approach state. | Blacklist target temporarily and transition to `search` / `return_home` / `idle`. |
| **Runaway Per-Tick Transition Chain** | A single simulation tick triggers `> max_transitions_per_tick` (e.g., `> 3`) immediate state hops. | Hard-cap transitions per tick and fail CI immediately when exceeded. |

## Deterministic Seeded Soak Testing

1. Run your headless AI module with a fixed step (`dt = 1 / 60` or `dt = 0.05` for AI ticks).
2. Inject synthetic edge-case sensor timelines (borderline distance jitter `9.9 m / 10.1 m`, wall-blocked zero displacement, sudden LOS drop, `pathValid = false`).
3. Sweep multiple deterministic seeds for randomized patrol waypoints, spawn positions, and timing offsets.
4. Assert **zero** stuck events, **zero** oscillation alerts, and **zero** invalid transitions; print `{ seed, tick, agentId, from, to, pos }` on failure so every bug reproduces in one command.
