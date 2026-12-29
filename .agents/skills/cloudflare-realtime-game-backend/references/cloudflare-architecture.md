# Cloudflare Realtime Multiplayer Architecture

```text
Browser Client
  |-- HTTPS GET /assets/*      --> Cloudflare R2 (static versioned assets; see cloudflare-game-deployment)
  |-- HTTPS POST /api/match    --> Cloudflare Worker (Turnstile check, rate limit, auth, allocate roomId)
  |-- WSS /ws/room/:roomId     --> Cloudflare Worker --> Durable Object (1 instance per active room)
                                        |-- In-memory tick/state + WebSocket Hibernation
                                        |-- Alarm for idle cleanup / turn timeout
                                        |-- Match summary --> D1 (accounts/leaderboards) or Queue (async jobs)
                                        |-- Replay blob   --> R2 (cold storage)
```

## Service Boundaries (Include Only What You Need)
- **Cloudflare Workers:** stateless edge HTTP/WS router, auth verification, Turnstile token validation, CORS headers, rate limiting.
- **Durable Objects:** single-threaded stateful coordinator for **one** room/match at a time.
- **Matchmaking:** use a lightweight sharded lobby Durable Object (or D1-backed open room index for slow/turn-based lobbies) — never bottleneck 50,000 players in a single global queue object.
- **Observability:** emit structured JSON logs with `roomId`, `event`, `playerCount`, `closeCode` (no PII or session secrets!); inspect via Cloudflare Workers Logs / tailing on authorized accounts.

## Official Reference
- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/) (checked `2026-12-29`)
- [Cloudflare Turnstile Docs](https://developers.cloudflare.com/turnstile/) (checked `2026-12-29`)
