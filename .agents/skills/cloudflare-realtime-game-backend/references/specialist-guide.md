# Cloudflare Realtime Game Backend — Specialist Index & Handoff

**Skill ID:** `cloudflare-realtime-game-backend` | **Group E:** Data, Security & Platform

## Deep Reference Map
- [cloudflare-architecture.md](cloudflare-architecture.md) — Edge Worker router, room allocation, matchmaking flow, Turnstile gate, and observability.
- [durable-objects.md](durable-objects.md) — One-object-per-room lifecycle, WebSocket Hibernation API, Alarms, serialization & state caveats.
- [websocket-engineering.md](websocket-engineering.md) — Message versioning, sequence IDs, heartbeats, reconnect grace windows, backpressure, and bandwidth caps.
- [multiplayer-security.md](multiplayer-security.md) — Server authority, anti-cheat rules, rate limits, replay defense, and secret hygiene.
- [storage-selection.md](storage-selection.md) — Exact comparison of DO Storage vs D1 vs R2 vs KV vs Queues (avoid hot-state misuse).
- [scaling-and-costs.md](scaling-and-costs.md) — Official connection/message limits, billing dimensions, and official Cloudflare doc URLs (checked `2026-12-29`).

## Cross-Skill Handoff Contract
- **Pair with `cloudflare-game-deployment`** for static R2 asset hosting, `Cache-Control`, MIME types, and rollback.
- **Pair with `game-multiplayer-networking`** for client-side interpolation, prediction, and reconciliation.
- **Pair with `browser-game-security`** for CSP, iframe sandboxing, CORS, and XSS rules.
- **Pair with `game-post-release-maintenance`** for staged Worker rollouts and safe schema migrations.
