# Scaling, Limits & Official Cost References

> **Honesty Rule:** Never hardcode or promise fixed bills without checking live official pricing pages. Exact numbers depend on plan tier (`Free` vs `Workers Paid`) and current Cloudflare schedules. (Researched `2026-12-29`.)

## Verified Platform Reference Points (Check Live Docs Before Budgeting)
- **Durable Objects WebSocket Hibernation API:**
  - Documented maximum: up to **32,768 WebSocket connections per single Durable Object** (practical ceiling depends on CPU/memory per workload).
  - Received WebSocket message limit: **32 MiB** (enforce much smaller app-level limits like `2–4 KB`).
  - Billing dimensions: **Requests** (with incoming WebSocket messages billed at a **20:1 ratio** toward compute requests per official docs; protocol pings and outgoing messages not billed as requests) and **Duration (GB-s)** (idle hibernating objects are **not** billed for duration).
- **Cloudflare D1:** Free tier includes daily row reads/writes; Paid tier includes monthly base allotments with overages by rows read, rows written, storage, and database count.
- **Cloudflare R2:** Zero egress bandwidth fees; billed by monthly storage GB + Class A (write/list) and Class B (read) operations.
- **Cloudflare Queues:** Metered by **64 KB operations** (write/read/delete); no egress fees.
- **Cloudflare Turnstile:** Free tier covers up to 20 widgets per account with unlimited verification requests; Enterprise adds higher limits/features.

## Capacity Bottlenecks to Plan For
- Single-room CPU saturation (`20 Hz × 60 players` JSON serialization costs add up fast — cap room sizes or switch to binary frames).
- Single global matchmaking DO bottleneck — shard lobbies by region/mode.
- Unbounded reconnect storms after deploys — use exponential backoff + random jitter on clients.

## Official Documentation Links (Checked `2026-12-29`)
- [Durable Objects Pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/)
- [Durable Objects Limits](https://developers.cloudflare.com/durable-objects/platform/limits/)
- [D1 Pricing](https://developers.cloudflare.com/d1/platform/pricing/)
- [R2 Pricing](https://developers.cloudflare.com/r2/pricing/)
- [Queues Pricing](https://developers.cloudflare.com/queues/platform/pricing/)
- [Turnstile Plans](https://developers.cloudflare.com/turnstile/plans/)
