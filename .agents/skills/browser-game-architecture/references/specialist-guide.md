# Browser Game Architecture & Project Setup — Technical Reference

## Boundary Rules
- **Simulation never imports rendering/DOM:** enables fast `node:test` execution and deterministic replays.
- **Single loop owner:** one `GameLoop` owns `requestAnimationFrame` and exposes explicit `start()`, `pause()`, `restart()`, `dispose()`.
- **State transitions:** use `modules/core/StateMachine.ts` (`title -> playing -> paused -> gameover -> playing`) so invalid key inputs (e.g., shooting while paused) cannot leak across states.
