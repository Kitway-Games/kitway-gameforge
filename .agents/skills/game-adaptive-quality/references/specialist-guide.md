# Adaptive Quality Ladder & Hysteresis Reference

## 1. Visual Cut Priority (What to Sacrifice First)
Cut cost in order of *least* gameplay impact:
1. Full-screen post-processing (bloom, vignette, motion blur, SSAO) — huge GPU bandwidth savings.
2. Resolution scaling / DPR cap (`2.0 -> 1.5 -> 1.0`).
3. Shadow map resolution & caster distance (`2048 -> 1024 -> off`).
4. Decorative ambient particles & far grass/clutter density.
5. **Never cut:** player silhouette, hazards, track edges, collision geometry, HUD legibility, or input responsiveness.

## 2. Preventing Tier Thrashing (Ping-Pong Loop)
Why naive auto-scalers fail: scene drops to `medium` (now fast at `13 ms`), instantly upgrades to `high` (now slow at `25 ms`), repeats forever!
Fixes:
- **Asymmetric thresholds:** downgrade `> 22 ms`, upgrade `< 13.5 ms` (dead band prevents toggling on marginal GPUs).
- **Asymmetric cooldowns:** downgrade cooldown `4 s`, upgrade cooldown `12–20 s`.
- **Max upward retries:** if a device hits `high -> low` twice in 1 session, cap auto-mode at `medium` for the rest of the session.

## 3. Gameplay Invariance Rule
Quality tiers MUST never change physics tick rate, vehicle speed, hitboxes, jump heights, or score timing. Only rendering fidelity may adapt.
