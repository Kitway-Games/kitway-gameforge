---
name: gameforge-orchestrator
description: "Coordinate end-to-end browser game development by classifying scope and routing only required specialists. Use when working on new game, full browser game, multi-stage game workflow, orchestrate game."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "A"
---

# GameForge Orchestrator

## Purpose
Coordinate end-to-end browser game development by classifying scope and routing only required specialists.

## Activation Conditions
Activate this specialist when the task involves:
- new game
- full browser game
- multi-stage game workflow
- orchestrate game

## When Not to Activate
Do not load this skill for:
- single CSS tweak
- one-line typo fix
- pure copy edit

## Required Inputs
User brief, existing codebase state, target devices, delivery origin constraints.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-architecture-standard.md` rules before making version-dependent changes. Review `docs/research/agent-skills-standard.md` for baseline context.

## Decision Rules
Skip unrelated stages only with a written rationale. Never load all 75 skills at once. Route slow games to profiling before rendering edits.

## Step-by-Step Workflow
1. Classify genre, dimensionality (2D/2.5D/3D), and target devices.
2. Inspect workspace and existing constraints without overwriting unknown files.
3. Consult config/skills-registry.json and activate only stage-appropriate specialists.
4. Sequence Research -> Originality -> GDD -> Engine -> Architecture -> Vertical Slice -> Polish -> QA -> Profiling -> Audit.
5. Track gate statuses as PASS, FAIL, NOT VERIFIED, or NOT APPLICABLE with justification.
6. Block release promotion when any critical gate fails or remains unverified.

## Tool Selection
Use repository tooling where available: config/skills-registry.json, config/routing-rules.json, scripts/validate_repository.py.

## Practical Example
```bash
# Inspect repo health and active counts before dispatching specialists
python3 tools/gameforge-cli/gameforge.py doctor
python3 tools/gameforge-cli/gameforge.py templates select --genre driving --dimension 3d
```


## Required Outputs
Stage plan, active skill routing record, integrated deliverables, final release audit.

## Verification
Confirm every requested artifact exists and every gate links to verifiable evidence.

## Failure Handling
Halt release approval if critical stages lack evidence; report blockers explicitly.

## Security and Safety
Validate external inputs/configs scoped to `gameforge-orchestrator` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-design-document`
- `browser-game-engine-selector`
- `game-release-auditor`
- `procedural-game-generation` (seeded world/level generation & reachability checks)
- `cloudflare-realtime-game-backend` (Durable Objects WebSocket Hibernation & D1/R2/KV multiplayer)
- `real-device-game-performance-testing` (physical vs emulation device matrix & benchmark report gates)
- `data-driven-game-content-pipeline` (versioned JSON content packs & cross-ref validation)
- `gameplay-ai-behavior-testing` (FSM/BT/Utility AI verification, stuck/oscillation tests & tick budgets)

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-architecture-standard.md)
- [Research reference](../../../docs/research/agent-skills-standard.md)
- [Release gates](../../../standards/game-release-checklist.md)
