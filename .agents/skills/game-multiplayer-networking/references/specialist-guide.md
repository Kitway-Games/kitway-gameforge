# Multiplayer & Real-Time Networking — Technical Reference

## Security & Latency Essentials
- **Never trust the client:** validate movement bounds, rate-limit packets, and compute damage/score/lap validity on the server.
- **Smoothing remote players:** buffer snapshots ~100 ms in the past and linearly interpolate positions (extrapolate briefly only on small packet jitter).
- **Reconnect & disconnect safety:** handle stale WebSocket close codes cleanly, clean up room state on timeout, and never silently leak session tokens into URLs.
