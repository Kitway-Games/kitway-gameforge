# Cloudflare Storage Selection Guide

| Service | Best Game Use Case | Avoid Using For | Notes |
|---|---|---|---|
| **Durable Object Storage** | Active room metadata, turn history, small per-room checkpoints | Global cross-room queries, large binary assets | Co-located with room isolate; serialized single-writer |
| **Cloudflare D1** (SQL) | Player accounts, friend lists, leaderboards, match results, receipts | 20 Hz position updates per player | Serverless SQL with indexed queries & Time Travel backups |
| **Cloudflare R2** (Object) | Static game builds, `.glb`/`.ktx2` assets, saved replay blobs, screenshots | Hot mutable state per tick | Zero egress fees per official docs; versioned immutable prefixes |
| **Cloudflare KV** | Read-heavy, rarely changing config (feature flags, event schedules, motd) | Realtime counters, locks, leaderboards, frequent writes | Eventually consistent; poor for atomic increments |
| **Cloudflare Queues** | Async post-match stats aggregation, leaderboard rebuilds, webhook retries | Synchronous low-latency player movement | Decouples bursts from the live game loop |

## Common Mistake
Writing player `(x, y)` coordinates to D1 or KV every tick destroys latency, consistency, and budget. Keep hot tick state inside the room Durable Object and write **one summary record** when the match ends.
