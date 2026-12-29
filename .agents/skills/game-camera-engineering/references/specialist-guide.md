# Game Camera Engineering — Technical Reference

## Camera Comfort & Readability Rules
- **Look-ahead bias:** offset camera target slightly forward along velocity vector so players see upcoming turns, hazards, and landing zones.
- **Wall collision push-in:** cast a ray/sphere from pivot to ideal camera pos; pull camera smoothly forward on obstacle hit, recover slowly on exit to stop jarring flicker.
- **FOV kicks:** limit speed-based FOV increase to `+4–8°` so high speed feels exciting without inducing nausea.
- **Exponential damping:** `1 - Math.exp(-lambda * dt)` behaves identically at 30 Hz and 144 Hz; `lerp(a, b, 0.1)` does not!
