---
name: gameplay-ai-behavior-testing
description: Design, debug, throttle, and automatically test deterministic gameplay AI behaviors including FSMs, Behavior Trees, Utility AI, traffic/racing agents, and patrol/chase enemies. Use when validating NPC decision logic, detecting stuck states or oscillation loops, optimizing multi-agent tick budgets, or building debug overlays. Do not use for grid/navmesh pathfinding algorithms alone or LLM chatbot prompts.
metadata:
  id: GF-075
  version: 0.1.0
  group: H
  category: Gameplay Systems & AI
  status: canonical
  owner: kitway-gameforge
---

# Gameplay AI Behavior Testing

Architect maintainable NPC decision systems, instrument visual/ring-buffer diagnostics, budget multi-agent updates, and catch stuck, oscillating, or unreachable AI states through deterministic seeded simulation tests.

## Required Inputs

- Agent archetypes (traffic vehicles, racing opponents, patrol guards, companions, pedestrians, simulator machinery) and their allowed actions.
- Decision architecture choice or existing code (FSM, HSM, Behavior Tree, Utility AI, GOAP, steering).
- World sensors and navigation interface handed off from `game-ai-pathfinding` and `game-physics-simulation`.
- Target active agent count and CPU tick budget (e.g., `<= 2.0 ms/frame` for 50 NPCs).
- Failure invariants (maximum idle stall time, allowed state transitions, oscillation limits, recovery timeout).

## Step-by-Step Workflow

1. **Select the Right Decision Architecture:** Match complexity to the simplest predictable model — FSM/HSM for clear modal states, Behavior Trees for reusable priority/fallback hierarchies, Utility AI for continuous scoring trade-offs, and steering for local motion — using [ai-behavior-architectures.md](references/ai-behavior-architectures.md).
2. **Define Clean NPC Contracts:** Separate perception (sight, proximity, lane clearance), decision (state/intent), and actuation (steering/throttle/animation) for traffic, racing, enemies, companions, and machinery per [npc-behavior-design.md](references/npc-behavior-design.md).
3. **Establish Testable Invariants & Detectors:** Track displacement progress, transition history, and target timeouts to detect stuck agents, rapid oscillation loops, contradictory transitions, and unreachable goals using [ai-testing-methods.md](references/ai-testing-methods.md).
4. **Add Lightweight Debugging Hooks:** Build toggleable dev overlays (state label, active target line, vision cone, nav path) and a fixed-size ring buffer logging recent state transitions with tick timestamps per [ai-debugging.md](references/ai-debugging.md).
5. **Apply Multi-Agent Tick Budgets:** Throttle distant or off-screen agents with staggered update buckets, spatial partitioning, pooled scratch vectors, and AI LOD tiers per [ai-performance.md](references/ai-performance.md).
6. **Run Deterministic Seeded Simulations:** Execute headless fast-forward simulations using explicit fixed `dt` and seeded PRNGs (see [examples/fsm-guard/guard.ts](examples/fsm-guard/guard.ts) and [examples/fsm-guard/guard.test.ts](examples/fsm-guard/guard.test.ts)) to assert zero stuck states or infinite transitions across hundreds of ticks.

## Decision Rules

- **Boundary vs `game-ai-pathfinding`:** `game-ai-pathfinding` solves route generation (A*, flow fields, navmeshes, obstacle avoidance graphs). This skill governs *what an agent decides to do* and *how to verify it never gets stuck, oscillates, or violates gameplay invariants*.
- **No Unbounded Wall-Clock Logic in Tests:** Drive AI timers with explicit fixed simulation `dt` (never `Date.now()` or `setTimeout`), so headless soak tests are reproducible across machines.
- **Always Pair Transitions with Recovery:** Every `chase`, `yield`, or `approach` state must have a finite timeout or fallback transition to prevent permanent deadlocks when a player or obstacle blocks a target.
- **Avoid Premature GOAP/LLM Complexity:** Default to FSM or Behavior Trees for arcade, racing, and mobile-web games. Use Utility AI only when multiple continuous needs compete; reserve GOAP for deep emergent sandboxes.
- **Separate Sensors from Actuation:** Never compute raycasts or line-of-sight queries directly inside render loops or transition-logging code. Cache sensor outputs per AI tick.
- **Zero Production Console Spam:** Route transition traces into a bounded ring buffer enabled only under debug flags — never `console.log` per agent per frame.

## Required Outputs

- Chosen AI architecture rationale and state/behavior transition table with explicit timeout/fallback edges.
- Pure headless decision module (decoupled from DOM/WebGL) runnable under fixed `dt`.
- Automated `node:test` (or equivalent) suite verifying valid transitions, stuck detection, oscillation loop detection, and unreachable-target fallback.
- Debug overlay & ring-buffer contract documenting how to inspect a failing agent by ID and seed.
- Per-frame AI tick budget and distance-LOD schedule aligned with `game-performance-profiling`.

## Verification

- Run `npx tsx --test .agents/skills/gameplay-ai-behavior-testing/examples/fsm-guard/guard.test.ts` and confirm all scenarios pass (`normal patrol/chase/return`, `stuck detection`, `oscillation loop detection`, and `unreachable target fallback`).
- Confirm every failure report includes the deterministic seed, tick index, agent ID, previous state, next state, and position delta.
- Verify ring-buffer logging allocates zero unbounded arrays during extended soak runs.
- Confirm AI tick stays inside its frame-time budget via `game-performance-profiling` before shipping increased NPC counts.

## Failure Handling

- **Agent Stuck Against Wall/Curb:** Trigger recovery state (reverse/sidestep/re-path) once displacement stays below threshold for the configured timeout; escalate repeated failures to respawn/despawn only outside player camera frustum when appropriate.
- **A↔B State Oscillation:** Add hysteresis bands (e.g., enter `chase` at `<= 10 m`, exit to `patrol` at `>= 14 m`), minimum state dwell times, and transition cooldowns.
- **Unreachable Goal:** Cap path retries per tick, blacklist unreachable targets temporarily, and fall back to a safe idle or patrol waypoint.
- **Frame-Time Spike When Many Agents Spawn:** Distribute AI ticks across staggered frame buckets (round-robin slice) rather than evaluating all agents on tick 0.

## Security and Safety

- Keep AI execution strictly deterministic and bounded (cap BT depth, transition count per tick, and loop iterations) to prevent browser tab freezes from malformed state graphs.
- Do not trust client-side AI outcome claims in competitive multiplayer — run authoritative validation on the server (`cloudflare-realtime-game-backend`).
- Strip debug cheats, teleport commands, and verbose agent trace UI from public release builds unless explicitly gated behind dev mode.

## Supporting References

- [Specialist Guide](references/specialist-guide.md) — Ownership boundary vs `game-ai-pathfinding` and handoff checklist.
- [AI Behavior Architectures](references/ai-behavior-architectures.md) — Choosing between FSM, HSM, Behavior Trees, Utility AI, GOAP, steering, and event-driven patterns.
- [NPC Behavior Design](references/npc-behavior-design.md) — Practical designs for traffic, racing opponents, pedestrians, enemies, companions, and machinery.
- [AI Testing Methods](references/ai-testing-methods.md) — Stuck detection, oscillation/loop detection, contradictory transitions, and deterministic soak testing.
- [AI Debugging](references/ai-debugging.md) — Debug overlays, BT traces, nav/target visualization, and bounded ring-buffer logs.
- [AI Performance](references/ai-performance.md) — Distance-throttled ticks, spatial partitioning, off-screen AI LOD, scheduling, and pooling.
- [FSM Guard Example](examples/fsm-guard/guard.ts) — Deterministic guard FSM with hysteresis, timeout fallback, ring buffer, and stuck/oscillation detectors.
- [FSM Guard Tests](examples/fsm-guard/guard.test.ts) — Executable `node:test` verification suite.
- Standard: [Physics & Simulation Standard](../../../standards/physics-simulation-standard.md).
