---
name: browser-game-architecture
description: "Design clean, modular HTML5 project architecture with strict lifecycle, state, input, and resource disposal boundaries. Use when working on project architecture, folder structure, state machine, scene lifecycle."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "B"
---

# Browser Game Architecture & Project Setup

## Purpose
Design clean, modular HTML5 project architecture with strict lifecycle, state, input, and resource disposal boundaries.

## Activation Conditions
Activate this specialist when the task involves:
- project architecture
- folder structure
- state machine
- scene lifecycle
- refactor restart bug

## When Not to Activate
Do not load this skill for:
- thumbnail copy
- Blender UV unwrap
- R2 CORS policy

## Required Inputs
Selected engine, GDD, build toolchain, test requirements.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-architecture-standard.md` rules before making version-dependent changes. Review `docs/research/browser-performance-engineering.md` for baseline context.

## Decision Rules
Keep simulation state decoupled from rendering and DOM UI. Every scene owns its listeners, timers, GPU objects, and workers via DisposableScope.

## Step-by-Step Workflow
1. Define explicit states: BOOT -> LOADING -> MENU -> PLAYING -> PAUSED -> RESULT -> ERROR.
2. Separate modules: core loop, simulation, rendering, input actions, audio, persistence, UI.
3. Wire deterministic init/update/render/dispose contracts with zero duplicate rAF loops on restart.
4. Configure strict TypeScript (tsconfig.json), clean relative build paths, and test seams.
5. Add top-level error boundary and WebGL context-loss recovery path.

## Tool Selection
Use repository tooling where available: modules/core/, standards/game-architecture-standard.md.

## Practical Example
```text
src/
  sim/       # Pure TS game rules, FixedTimestep, RNG (zero DOM/GPU imports)
  render/    # Engine adapter reading immutable sim snapshots
  input/     # Unified keyboard/pointer/touch action map
  audio/     # Lazy-unlocked SFX/music adapter
  ui/        # Thin HUD / pause overlay reading throttled state
```


## Required Outputs
Directory layout, state transition diagram, lifecycle contracts, build/test scripts.

## Verification
Run 10 consecutive start -> pause -> restart -> dispose cycles confirming zero duplicate updates or lingering listeners.

## Failure Handling
Isolate lifecycle leaks in a minimal headless state test before rewriting gameplay systems.

## Security and Safety
Validate external inputs/configs scoped to `browser-game-architecture` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-memory-resource-management`
- `game-qa-testing`
- `game-build-bundle-optimization`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-architecture-standard.md)
- [Research reference](../../../docs/research/browser-performance-engineering.md)
- [Release gates](../../../standards/game-release-checklist.md)
