# Gameplay AI Behavior Testing — Specialist Guide

This skill owns **agent decision architecture, debug observability, multi-agent tick budgets, and deterministic behavior verification**.

## Boundary vs Adjacent Skills

| Concern | Owning Skill |
| --- | --- |
| Decision models (FSM/HSM/BT/Utility/GOAP), stuck & loop testing, debug overlays, AI tick budgets | `gameplay-ai-behavior-testing` (this skill) |
| Graph search, A*, navmeshes, waypoints, flow fields, local collision avoidance | `game-ai-pathfinding` |
| Rigid-body vehicle forces, traction, braking, suspension physics | `vehicle-driving-simulation` |
| Fixed-timestep simulation integrity and replay determinism | `game-replay-determinism` |
| Frame-level CPU/GC profiling and trace attribution | `game-performance-profiling` |
| Reproducing bugs and structured diagnostics | `game-debugging-diagnostics` |

## Cross-Skill Handoff

1. Consume waypoint/path validity flags from `game-ai-pathfinding` as read-only sensor inputs.
2. Output desired intent (`throttle`, `steer`, `targetPos`, `action`) to physics/movement controllers (`vehicle-driving-simulation` or `character-controller-engineering`).
3. Report measured per-agent update cost and worst-case tick spike to `game-performance-profiling` / `real-device-game-performance-testing`.

## Testing Checklist

- [ ] Decision logic runs headlessly with injected fixed `dt` and no DOM/WebGL imports.
- [ ] Every active state has hysteresis or minimum dwell time where oscillation is possible.
- [ ] Every pursuit/approach state has an explicit timeout or unreachable fallback.
- [ ] Automated soak tests assert zero stuck timeouts and zero oscillation loops across multiple seeds.
- [ ] Transition logs use a bounded ring buffer rather than unbounded arrays or per-frame `console.log`.
