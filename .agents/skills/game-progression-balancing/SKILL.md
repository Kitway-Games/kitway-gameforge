---
name: game-progression-balancing
description: "Design smooth difficulty curves, pacing beats, unlock cadence, star ratings, and tunable data tables free of unwinnable spikes. Use when working on difficulty curve, level balancing, XP curve, star rating."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "I"
---

# Game Progression & Balancing

## Purpose
Design smooth difficulty curves, pacing beats, unlock cadence, star ratings, and tunable data tables free of unwinnable spikes.

## Activation Conditions
Activate this specialist when the task involves:
- difficulty curve
- level balancing
- XP curve
- star rating
- unlock pacing
- too hard

## When Not to Activate
Do not load this skill for:
- Draco decoder
- CSP header
- device pixel ratio

## Required Inputs
Level count, core mechanic skill ceiling, target completion times, scoring range.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-design-quality.md` rules before making version-dependent changes. Review `docs/research/testing-and-benchmarking.md` for baseline context.

## Decision Rules
Keep all tuning numbers in external data/JSON tables — never scattered magic numbers inside draw functions.

## Step-by-Step Workflow
1. Introduce one mechanic or twist at a time (Teach -> Practice -> Combine -> Test).
2. Alternate tension peaks with brief breathing/reward moments.
3. Set reachable 1-star pass thresholds with rewarding optional 2-3 star mastery targets.
4. Validate level solvability bounds against worst-case player speed/resources.
5. Record tuning hypotheses and revise using real playtest completion rates.

## Tool Selection
Use repository tooling where available: standards/game-design-quality.md.

## Practical Example
```ts
// 3-star grading separates clear completion from mastery
export function computeStars(timeSec: number, scrapes: number, parSec: number): 1 | 2 | 3 {
  if (scrapes === 0 && timeSec <= parSec) return 3;
  if (scrapes <= 2 && timeSec <= parSec * 1.35) return 2;
  return 1;
}
```


## Required Outputs
Externalized balance JSON, difficulty progression table, solvability check notes.

## Verification
Test level 1 completion without upgrades and confirm final challenge stays fair without bugs.

## Failure Handling
Insert dynamic assist/checkpoints where repeated failures cluster unexpectedly.

## Security and Safety
Validate external inputs/configs scoped to `game-progression-balancing` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-core-loop-design`
- `game-economy-design`
- `game-playtesting-research`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-design-quality.md)
- [Research reference](../../../docs/research/testing-and-benchmarking.md)
- [Release gates](../../../standards/game-release-checklist.md)
