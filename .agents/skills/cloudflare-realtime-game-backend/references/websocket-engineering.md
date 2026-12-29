# WebSocket Protocol & Backpressure Engineering

## 1. Message Envelope & Versioning
Every frame uses a strict, versioned envelope:
```json
{ "v": 1, "type": "input", "seq": 42, "payload": { "steer": -0.5, "throttle": 1 } }
```
- Reject unknown `v`, unknown `type`, non-finite numbers (`NaN`, `Infinity`), extra unexpected fields, or oversized messages (enforce app-level cap such as `<= 4 KB` per gameplay frame even though platform max is much higher).

## 2. Frequency & Bandwidth Budget
- Client input rate: cap to `10–20 Hz` for casual web games (send deltas or only on change for turn-based/lobby!).
- Server snapshot rate: `10–20 Hz` broadcast with compact keys/quantized integers (`Math.round(x * 100)`) or binary `ArrayBuffer` when player count grows.
- Remember Cloudflare WebSocket Hibernation auto-handles protocol pings via `setWebSocketAutoResponse(...)` without waking compute!

## 3. Reconnection & Grace Windows
- Issue a short-lived signed reconnect token on join; keep a disconnected player's seat reserved for a bounded grace window (e.g., `15–30 s`).
- On reconnect, verify token, close stale socket if still open, re-attach `playerId`, and push a full authoritative snapshot so client state resyncs instantly.

## 4. Backpressure & Error Handling
- Never broadcast unbounded catch-up queues to a slow mobile client — send only the **latest authoritative snapshot** for continuous state.
- Wrap `JSON.parse` in `try/catch`; close repeated violators with `1008` (Policy Violation) and rate-limited bursts with an explicit warning frame before disconnect.
