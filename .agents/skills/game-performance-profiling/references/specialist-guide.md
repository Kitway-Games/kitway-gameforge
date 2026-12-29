# Frame-Time Distribution & Repeatable Measurement Guide

## 1. Why Average FPS Lies
A game running 57 frames at `16 ms` and 3 frames at `60 ms` per second shows **~55 FPS average** — yet every player perceives **three noticeable freezes per second**. Always report:
- **p50 (median):** Typical frame cost on the test path.
- **p95:** 1 in 20 frames is slower — captures sustained heavy views & moderate spikes.
- **p99 / max:** Tail stutter — captures GC pauses, shader compilation, sync decoding, or physics spiral-of-death.
- **Budget overruns:** Count of frames `> 16.67 ms` (60 FPS miss) and `> 33.33 ms` (30 FPS miss).

## 2. Diagnostic Signatures from Distribution Shape
| Distribution Pattern | Likely Root Cause | Next Specialist |
|---|---|---|
| Flat high `p50 ≈ p95 ≈ 26 ms` | Constant per-frame CPU or GPU overload | `browser-rendering-performance` |
| Good `p50 = 16 ms`, spiky `p99 = 55 ms` every ~4 s | Periodic GC allocation or texture upload | `game-memory-resource-management` |
| Single `180 ms` max spike on first turn | Lazy shader compilation or uncached mesh upload | `browser-rendering-performance` |
| Rising `p50` after 2–3 minutes of play | Thermal throttling or leaked nodes/listeners | `mobile-cross-device-optimization` / `game-memory-resource-management` |
| High `playable_ms` with low `p50` | Oversized initial bundle/decode blocking boot | `progressive-game-loading` / `game-build-bundle-optimization` |

## 3. Repeatable Capture Checklist
1. **Isolate cache state:** Label runs explicitly as `cold-cache` (first visit) or `warm-cache` (reloaded steady state).
2. **Discard warmup:** Skip first 60–120 frames before starting steady-state collection.
3. **Control sample size:** Use `>= 300` frames for credible `p95`, `>= 1000` frames for tight `p99`.
4. **Match runs:** When comparing baseline vs candidate, change **one** variable and confirm identical device, battery state, resolution, DPR, and camera route.
5. **Respect unknowns:** Record `gpu_time_ms: null` when browser GPU timer extensions are unavailable or tainted. Do not claim `60 FPS on mobile` from desktop or headless Chromium!
