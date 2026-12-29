# Durable Objects & WebSocket Hibernation

## One-Object-Per-Room Pattern
- Key each Durable Object deterministically by room code (`env.ROOMS.idFromName(roomCode)`).
- Every message and HTTP request for that room executes sequentially inside one isolate, eliminating distributed lock races for seat allocation, turn order, and scoring.
- **Tradeoff:** DOs are **not** general-purpose multi-table relational databases — query cross-room leaderboards and player accounts in **D1**, not by fanning out across 10,000 DOs.

## WebSocket Hibernation API
- Accept sockets with `ctx.acceptWebSocket(server)` instead of `server.accept()` + `addEventListener`.
- Attach small serializable metadata per socket (`ws.serializeAttachment({ playerId, seat, lastSeq })`) because **in-memory JS variables reset when the object hibernates**!
- Restore room state lazily from DO storage in the constructor or on wake (`blockConcurrencyWhile`).
- Idle hibernating Durable Objects do **not** incur wall-clock duration billing (per official Cloudflare docs, checked `2026-12-29`).

## Alarms & Lifecycle Cleanup
- Schedule `ctx.storage.setAlarm(Date.now() + ttlMs)` on player leave / turn start to clean up abandoned rooms and flush final results.
- Never rely on long-lived `setInterval` timers inside hibernating rooms — alarms survive hibernation reliably.

## Official Reference
- [Durable Objects WebSocket Hibernation API](https://developers.cloudflare.com/durable-objects/best-practices/websockets/) (checked `2026-12-29`)
- [Durable Objects Alarms](https://developers.cloudflare.com/durable-objects/api/alarms/) (checked `2026-12-29`)
