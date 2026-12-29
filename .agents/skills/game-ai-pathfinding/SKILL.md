---
name: game-ai-pathfinding
description: "Create scalable NPC behavior, traffic systems, A* / navmesh pathfinding, and distance-throttled decision loops. Use when working on NPC AI, pathfinding, traffic AI, enemy behavior."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "B"
---

# Game AI & Pathfinding

## Purpose
Create scalable NPC behavior, traffic systems, A* / navmesh pathfinding, and distance-throttled decision loops.

## Activation Conditions
Activate this specialist when the task involves:
- NPC AI
- pathfinding
- traffic AI
- enemy behavior
- A*
- state machine

## When Not to Activate
Do not load this skill for:
- cache headers
- audio unlock
- color palette

## Required Inputs
Map/road graph topology, max concurrent agents, behavior goals, CPU frame budget.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/performance-engineering.md` rules before making version-dependent changes. Review `docs/research/browser-performance-engineering.md` for baseline context.

## Decision Rules
Use clean finite state machines (FSM) before introducing behavior trees. Throttle distant/background AI updates rather than ticking every agent every frame.

## Step-by-Step Workflow
1. Model navigation graph, grid, road lanes, or navmesh separately from visual meshes.
2. Implement explicit FSM states with clear enter/update/exit transitions and timers.
3. Budget pathfinding requests per frame via queue and cache valid paths until invalidated.
4. Apply staggered AI update frequencies by distance/visibility (e.g., 30-60Hz near, 2-5Hz far).
5. Add stuck detection, yield rules for intersections, and bounded retry recovery.

## Tool Selection
Use repository tooling where available: modules/navigation/AIUpdateScheduler.ts, modules/navigation/AIUpdateScheduler.ts.

## Practical Example
```ts
// Distance-throttled AI ticks keep CPU flat across large NPC counts
const interval = distToPlayer < 25 ? 1 : distToPlayer < 60 ? 4 : 12;
if (tickIndex % interval === npc.slot % interval) updateAgentDecision(npc);
```


## Required Outputs
Navigation data builder, AI controllers, unstuck/recovery logic, update-cost profile.

## Verification
Test unreachable goals, deadlocked traffic intersections, and max-population stress scenarios.

## Failure Handling
Transition stalled agents cleanly to wait/reroute/despawn instead of infinite per-frame replanning.

## Security and Safety
Validate external inputs/configs scoped to `game-ai-pathfinding` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-world-level-design`
- `vehicle-driving-simulation`
- `game-physics-simulation`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/performance-engineering.md)
- [Research reference](../../../docs/research/browser-performance-engineering.md)
- [Release gates](../../../standards/game-release-checklist.md)
