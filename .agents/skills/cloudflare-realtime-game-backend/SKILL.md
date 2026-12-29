---
name: cloudflare-realtime-game-backend
description: "Architect secure, authoritative realtime browser game backends using Cloudflare Workers, Durable Objects, WebSocket Hibernation, D1, R2, KV, Queues, and Turnstile. Use for live multiplayer rooms, matchmaking, or server-authoritative state—not static R2 game hosting."
license: Apache-2.0
metadata:
  version: "0.1.0"
  collection: "kitway-gameforge"
  group: "E"
---

# Cloudflare Realtime Game Backend

## Purpose
Design reliable, cost-aware, server-authoritative realtime multiplayer rooms and game services on Cloudflare's developer platform without exposing credentials, trusting client scores, or misusing storage primitives.

## Activation Conditions
- Designing authoritative realtime game rooms, lobbies, matchmaking, or reconnection flows on Cloudflare
- Implementing Durable Objects with WebSocket Hibernation, Alarms, or room lifecycle cleanup
- Choosing between Durable Object storage, D1, R2, KV, and Queues for multiplayer game data
- Hardening multiplayer WebSocket messages against cheating, replay, or flood abuse

## When Not to Activate
- Static versioned game asset uploads / R2 Cache-Control headers (`cloudflare-game-deployment`)
- Generic non-Cloudflare WebSocket/WebRTC transport theory (`game-multiplayer-networking`)
- Local-only single-player persistence (`game-save-systems`)

## Required Inputs
- Game type (turn-based, lobby/party, 5–20 Hz casual action, or competitive fast-twitch)
- Expected players per room, concurrent rooms, persistence needs, and abuse risk
- Account plan assumptions (`Free` vs `Workers Paid` — never assume pricing without checking official docs!)

## Decision Rules
- **If realtime room needs single-writer coordination & WebSockets** -> use **one Durable Object per room** with the **WebSocket Hibernation API** (idle hibernating rooms avoid duration billing). Do not shove every player worldwide into a single global Durable Object.
- **If choosing storage** -> match access pattern ([storage-selection.md](references/storage-selection.md)): active tick state in memory / DO storage; accounts, leaderboards, match history in **D1**; replays/large blobs in **R2**; rarely-changing read-heavy configs in **KV**; async analytics/post-match jobs in **Queues**.
- **If client sends score, XP, winner, or reward** -> **REJECT**. Clients send *validated intents* only; server computes outcomes authoritatively.
- **If game is turn-based or slow-paced** -> schedule room expiry/timeouts via **Durable Object Alarms** rather than keeping `setInterval` alive.
- **Never modify live Kitway Workers, D1 databases, or R2 buckets** while authoring repository docs or example code.

## Step-by-Step Workflow
1. Verify current Cloudflare limits/pricing against official docs (noted in [scaling-and-costs.md](references/scaling-and-costs.md), researched `2026-12-29`).
2. Define versioned message schemas (`{ v: 1, type, seq, ... }`) with strict runtime validation and per-connection rate limits ([websocket-engineering.md](references/websocket-engineering.md)).
3. Design Worker entry router (auth/Turnstile check + room ID lookup) -> per-room Durable Object ([durable-objects.md](references/durable-objects.md)).
4. Separate hot tick state from cold persistence (flush summaries to D1/Queues at match end, not every frame!).
5. Wire disconnect grace window, reconnect tokens, heartbeat checks, and alarm-based room teardown.
6. Test message validation, spoofing rejection, rate limits, and reconnect handling locally (`node:test`).

## Required Outputs
- Architecture diagram & storage assignment table (only services actually justified)
- Versioned WebSocket protocol schema + authoritative room handler
- Security & abuse checklist (auth, Turnstile where relevant, rate limiting, replay guard)
- Cost assumptions referencing official Cloudflare pricing pages (zero invented prices!)

## Verification
- Run `npx tsx --test .agents/skills/cloudflare-realtime-game-backend/examples/room-protocol/room.test.ts`.
- Confirm malformed JSON, oversized payloads, duplicate sequence replays, and client-reported `score` fields are rejected.
- Confirm idle room cleanup and disconnect/reconnect behavior leave no ghost seats.
- Mark live Cloudflare edge deployment and real-world latency/load testing `NOT VERIFIED` until executed on an authorized staging account.

## Failure Handling
On invalid auth, rate-limit trip, or schema mismatch, return structured error frames and close abusive sockets cleanly with appropriate WebSocket close codes (`1008` policy violation, `1009` message too big, `1013` try again later).

## Security and Safety
Never commit API tokens, Wrangler account secrets, or Turnstile secret keys. Validate every WebSocket message strictly on the server before mutating room state. Treat Turnstile verification tokens as single-use server-side checks.

## Supporting References
- [Specialist index & handoff contract](references/specialist-guide.md)
- [Cloudflare realtime architecture](references/cloudflare-architecture.md)
- [Durable Objects & WebSocket Hibernation](references/durable-objects.md)
- [WebSocket protocol & backpressure engineering](references/websocket-engineering.md)
- [Multiplayer security & anti-cheat](references/multiplayer-security.md)
- [Storage selection: DO vs D1 vs R2 vs KV vs Queues](references/storage-selection.md)
- [Scaling, limits & official cost references](references/scaling-and-costs.md)
- [Runnable authoritative room protocol example](examples/room-protocol/room.ts)
- [Game security standard](../../../standards/game-security-standard.md)
- [Network loading standard](../../../standards/network-loading-standard.md)
