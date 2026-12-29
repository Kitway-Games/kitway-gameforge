# World Streaming Lifecycle, Hysteresis & Floating-Origin Guide

## 1. Sizing the Active Window
| Grid Ring | Active Chunks | Typical Use | Risk |
|---|---|---|---|
| `R=1` (3×3) | `9` | City driving, mobile open-world | Small horizon unless fog/sky dome blends edge |
| `R=2` (5×5) | `25` | Desktop racers, elevated flight | Higher VRAM/draw-call pressure |
| `R=1` load / `R=2` unload | `9–25` | Border-thrash-free mobile streaming | Slightly higher peak memory near border moves |

## 2. Async Abort & Race Condition Guard
Common bug: player drives into Chunk `(5,0)` (fetch starts), reverses into `(3,0)` (`(5,0)` evicted), then the slow fetch for `(5,0)` resolves and **adds orphaned geometry forever**.
Fix: Maintain a `desiredKeys: Set<string>` checked **immediately after `await fetchChunk()`** and before calling `scene.add()`. Dispose aborted payloads right away.

## 3. Floating-Origin Precision Math
IEEE-754 `float32` has ~24 bits of significand (~7 decimal digits).
- At `100 m`: precision ≈ `0.00001 m` (rock solid)
- At `10,000 m`: precision ≈ `0.001 m` (shadow acne starts)
- At `100,000 m`: precision ≈ `0.01 m` (visible vertex jitter & z-fighting)

Rebase world root and camera by `-offset` whenever `hypot(cam.x, cam.z) > 1000` m, keeping physics/save data in double-precision world coordinates `(sectorX * chunkSize + localX)`.

## 4. Disposal Symmetry Contract
Every chunk MUST release: geometry buffers (unless pooled/shared), unique materials/canvas textures, physics collider bodies, spatial-hash entries, audio emitters, and timers. Track `activeChunks`, `totalLoads`, and `totalDisposals`; assert `totalLoads - totalDisposals === activeChunks` on every sector exit.
