---
name: game-multiplayer-networking
description: "Design secure, authoritative WebSocket/WebRTC multiplayer architectures with interpolation, reconciliation, and reconnect handling. Use when working on multiplayer, WebSocket, WebRTC, server authority."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "E"
---

# Multiplayer & Real-Time Networking

## Purpose
Design secure, authoritative WebSocket/WebRTC multiplayer architectures with interpolation, reconciliation, and reconnect handling.

## Activation Conditions
Activate this specialist when the task involves:
- multiplayer
- WebSocket
- WebRTC
- server authority
- anti-cheat
- netcode
- lag compensation

## When Not to Activate
Do not load this skill for:
- single-player puzzle
- CSS contrast
- static GLB audit

## Required Inputs
Player count, latency tolerance, game authority model, hosting/backend availability.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-security-standard.md` rules before making version-dependent changes. Review `docs/research/testing-and-benchmarking.md` for baseline context.

## Decision Rules
Never add a backend or networking layer for games that do not need multiplayer. Never trust client-reported scores, currency, or win states.

## Step-by-Step Workflow
1. Specify authoritative state ownership and compact validated input/state messages.
2. Choose WebSockets for reliable server-authoritative matches; WebRTC DataChannels only when justified.
3. Implement client-side prediction, server reconciliation, and entity interpolation buffers.
4. Design lobby, timeout, disconnect, reconnect, and rate-limiting state transitions.
5. Validate message schemas, sequence bounds, and anti-cheat invariants on the server.

## Tool Selection
Use repository tooling where available: blueprints/multiplayer/realtime-multiplayer.md, standards/game-security-standard.md.

## Practical Example
```ts
// Server-authoritative rule: clients send intents, never positions/scores
type ClientIntent = { seq: number; tick: number; steer: number; throttle: number; brake: number };
```


## Required Outputs
Protocol spec, state authority model, disconnect/latency test plan.

## Verification
Test packet delay, out-of-order messages, duplicate packets, forged scores, and mid-match drop/reconnect.

## Failure Handling
Fail closed on invalid inputs or authority mismatches; display clear reconnecting/disconnected state.

## Security and Safety
Validate external inputs/configs scoped to `game-multiplayer-networking` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `browser-game-security`
- `game-replay-determinism`
- `game-qa-testing`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-security-standard.md)
- [Research reference](../../../docs/research/testing-and-benchmarking.md)
- [Release gates](../../../standards/game-release-checklist.md)
