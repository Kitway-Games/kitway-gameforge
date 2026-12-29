---
name: game-market-research
description: "Analyze browser game genres, player expectations, session lengths, and public competitor mechanics without inventing metrics. Use when working on market research, competitor analysis, genre trends, similar games."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "A"
---

# Game Market & Competitor Research

## Purpose
Analyze browser game genres, player expectations, session lengths, and public competitor mechanics without inventing metrics.

## Activation Conditions
Activate this specialist when the task involves:
- market research
- competitor analysis
- genre trends
- similar games
- player expectations

## When Not to Activate
Do not load this skill for:
- shader optimization
- ZIP packaging
- vehicle suspension math

## Required Inputs
Proposed genre, target audience, device mix, platform context, production scope.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-design-quality.md` rules before making version-dependent changes. Review `docs/research/poki-public-practices.md` for baseline context.

## Decision Rules
Label qualitative observations separately from dated quantitative data. Never fabricate search volume, revenue, or player counts.

## Step-by-Step Workflow
1. Define the exact audience, device split (mobile vs desktop), and target session length.
2. Inspect publicly accessible comparable games and record URLs plus observation dates.
3. Break down onboarding time, controls, core loop clarity, visual style, and friction points.
4. Identify realistic differentiation opportunities within browser constraints.
5. Estimate technical feasibility against Kitway performance profiles.

## Tool Selection
Use repository tooling where available: docs/research/poki-public-practices.md, blueprints/.

## Practical Example
```json
{
  "genre": "precision-parking",
  "session_length_min": 3,
  "controls": ["keyboard-arrows", "touch-buttons"],
  "verified_sources": ["official-docs-or-public-playtest"],
  "unverified_claims": ["revenue-estimates"]
}
```


## Required Outputs
Dated competitor matrix, opportunity thesis, feasibility risks, explicit unknowns.

## Verification
Trace every quantitative claim to a dated public source; confirm no guessed metrics appear.

## Failure Handling
Remove unsupported statistics and explicitly flag unavailable market data as unknown.

## Security and Safety
Validate external inputs/configs scoped to `game-market-research` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-concept-originality`
- `game-core-loop-design`
- `game-design-document`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-design-quality.md)
- [Research reference](../../../docs/research/poki-public-practices.md)
- [Release gates](../../../standards/game-release-checklist.md)
