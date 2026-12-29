---
name: racing-game-systems
description: "Implement race state flows, ordered checkpoints, lap timing, standings, opponent rubber-banding/racing lines, and countdowns. Use when working on racing game, lap counter, checkpoints, race standings."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "H"
---

# Racing Game Systems

## Purpose
Implement race state flows, ordered checkpoints, lap timing, standings, opponent rubber-banding/racing lines, and countdowns.

## Activation Conditions
Activate this specialist when the task involves:
- racing game
- lap counter
- checkpoints
- race standings
- ghost replay
- race AI

## When Not to Activate
Do not load this skill for:
- farming crops
- CSS button style
- R2 caching

## Required Inputs
Track splines/waypoints, lap count, opponent count, anti-shortcut rules, timing accuracy.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-architecture-standard.md` rules before making version-dependent changes. Review `docs/research/testing-and-benchmarking.md` for baseline context.

## Decision Rules
Validate ordered checkpoints (prevents reverse-lap cheating) and derive race position cleanly from lap + checkpoint index + distance-to-next.

## Step-by-Step Workflow
1. Build sequential checkpoint volume graph with wrong-way detection banner.
2. Implement race state machine: GRID -> COUNTDOWN -> RACING -> FINISHED -> RESULTS.
3. Compute high-precision elapsed/lap/best split times decoupled from render fps.
4. Drive AI opponents along waypoint splines with speed zones and gentle overtaking avoidance.
5. Add optional best-lap ghost recording/playback using compact quantized samples.

## Tool Selection
Use repository tooling where available: blueprints/3d/racing.md, blueprints/2d/top-down-racing.md, modules/navigation/AIUpdateScheduler.ts.

## Practical Example
```ts
// Ordered checkpoint progression prevents reverse-lap cheating
if (passedGate === nextCheckpoint) {
  nextCheckpoint = (nextCheckpoint + 1) % checkpoints.length;
  if (nextCheckpoint === 0) lap++;
}
```


## Required Outputs
Checkpoint & lap manager, standings calculator, race AI spline follower, unit tests.

## Verification
Test missed checkpoint recovery, wrong-way warning, photo-finish ties, and instant race restart.

## Failure Handling
Reset car cleanly to last valid checkpoint facing forward if player leaves track bounds.

## Security and Safety
Validate external inputs/configs scoped to `racing-game-systems` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `vehicle-driving-simulation`
- `game-ai-pathfinding`
- `game-replay-determinism`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-architecture-standard.md)
- [Research reference](../../../docs/research/testing-and-benchmarking.md)
- [Release gates](../../../standards/game-release-checklist.md)
