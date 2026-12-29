# Game Analytics & Privacy — Technical Reference

## Privacy & Performance Guardrails
- **Batch & idle-flush:** never `fetch()` analytics inside the frame loop; queue events and send on level end or `visibilitychange` via `navigator.sendBeacon`.
- **Strict minimization:** bucket durations/scores, strip user identifiers/emails/URLs with tokens, and provide an explicit opt-out switch where applicable.
- **Zero game dependency:** analytics failures must be swallowed silently without delaying boot or blocking level transitions.
