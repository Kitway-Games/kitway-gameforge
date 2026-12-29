# Game VFX & Particles — Technical Reference

## VFX Performance Guardrails
- **Preallocate fixed cap** (e.g., 128–512 particles); recycle oldest slot on overflow rather than pushing unbounded arrays.
- **Additive overdraw trap:** huge overlapping translucent smoke quads crush mobile fragment shaders — shrink quad count & fade fast.
- **Gameplay clarity first:** never let muzzle flashes, dust clouds, or rain obscure incoming obstacles or turn apexes.
