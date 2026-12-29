---
name: game-economy-design
description: "Model balanced in-game currencies, sources, sinks, upgrade costs, and anti-exploit validation without manipulative dark patterns. Use when working on game economy, in-game currency, upgrade costs, reward pacing."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "I"
---

# Game Economy Design

## Purpose
Model balanced in-game currencies, sources, sinks, upgrade costs, and anti-exploit validation without manipulative dark patterns.

## Activation Conditions
Activate this specialist when the task involves:
- game economy
- in-game currency
- upgrade costs
- reward pacing
- shop balance

## When Not to Activate
Do not load this skill for:
- WebGL context loss
- touch joystick CSS
- Playwright config

## Required Inputs
Progression length, currencies, upgrade tracks, reward sources, sink types.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-design-quality.md` rules before making version-dependent changes. Review `docs/research/poki-public-practices.md` for baseline context.

## Decision Rules
Use at most 1-2 currencies for casual browser games. Keep economy rewarding through play without artificial deadlock paywalls.

## Step-by-Step Workflow
1. Map every currency Source (missions, combos, bonuses) and Sink (upgrades, unlocks, cosmetics).
2. Model expected earnings vs upgrade cost curves to prevent runaway inflation or starvation.
3. Prevent negative-balance, double-spend, and NaN/overflow exploits via strict integer math.
4. Ensure upgrades produce perceptible gameplay improvement.
5. Clamp persisted rewards and verify offline/save integrity.

## Tool Selection
Use repository tooling where available: standards/game-design-quality.md.

## Practical Example
```ts
// Geometric upgrade curve stays predictable without runaway inflation
export function upgradeCost(base: number, level: number, growth = 1.45): number {
  return Math.round(base * Math.pow(growth, level));
}
```


## Required Outputs
Sources/sinks table, cost curve JSON, edge-case validation tests.

## Verification
Test zero-balance buy attempts, max-tier caps, integer overflow, and full-progression pacing.

## Failure Handling
Provide clear earn paths so players can never soft-lock by spending currency sub-optimally.

## Security and Safety
Validate external inputs/configs scoped to `game-economy-design` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-progression-balancing`
- `game-save-systems`
- `game-multiplayer-networking`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-design-quality.md)
- [Research reference](../../../docs/research/poki-public-practices.md)
- [Release gates](../../../standards/game-release-checklist.md)
