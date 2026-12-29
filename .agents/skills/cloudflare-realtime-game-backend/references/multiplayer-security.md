# Multiplayer Security & Anti-Cheat

## Core Zero-Trust Rules
1. **Never trust client-reported outcomes:** reject `score`, `coins`, `winner`, `lapTime`, `damage`, or `position` claims in client gameplay messages — clients send **intents** (`throttle`, `steer`, `fire`, `playCard`) only.
2. **Validate every number & range:** verify `typeof v === 'number' && Number.isFinite(v)`, clamp inputs to `[-1, 1]` or allowed enum sets.
3. **Replay protection:** track strictly increasing `seq` per connection (`msg.seq > lastSeq`) so captured packets cannot be replayed twice.
4. **Rate limiting:** enforce per-connection sliding-window/token-bucket caps inside the Durable Object AND edge HTTP rate limits on `/api/match` / `/api/join` (plus Cloudflare Turnstile on anonymous lobby creation where bot abuse is likely).
5. **Room capacity & payload caps:** enforce hard `maxPlayers` and `maxMessageBytes` (e.g., `2–4 KB`) before parsing JSON.
6. **Secret isolation:** keep signing secrets, Turnstile secret keys, and DB bindings solely in Worker `env` secrets (never inside browser JS or committed `.dev.vars` files).

## Abuse Scenarios to Test
- Sending `{ "v": 1, "type": "input", "score": 999999 }` -> rejected / forbidden field ignored & flagged.
- Replaying `{ "v": 1, "type": "input", "seq": 5 }` twice -> second rejected.
- Flooding `500` frames in `1 s` -> rate limiter trips and throttles/closes socket.
- Sending malformed JSON or `1 MB` payload -> rejected safely without crashing room isolate.
