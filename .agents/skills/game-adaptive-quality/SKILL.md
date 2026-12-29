---
name: game-adaptive-quality
description: "Implement graceful High/Medium/Low adaptive quality tiers with hysteresis cooldowns, DPR clamping, shadow/post-FX ladders, and user override persistence. Use to protect playability across mixed mobile/desktop GPUs."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "C"
---

# Game Adaptive Quality

## Purpose
Maintain smooth, predictable frame pacing across wildly different mobile and desktop GPUs by scaling expensive rendering knobs (DPR, shadows, particles, post-FX) automatically without distracting tier-thrashing.

## Activation Conditions
- Designing High / Medium / Low graphics presets and auto-tier fallback logic
- Fixing oscillation where quality flips High↔Low every second
- Adding manual user override persistence (`auto`, `low`, `medium`, `high`)

## When Not to Activate
- Fixing an obvious core bug like unpooled allocations or O(n²) collisions (fix the bug first before lowering visuals!)

## Required Inputs
- Target frame budget (`16.67 ms` for 60 FPS, `33.33 ms` for 30 FPS fallback)
- Toggleable expensive render knobs (DPR, shadow map size, view distance, particle cap, post-FX)

## Decision Rules
- **If frame time exceeds upgrade/downgrade threshold for a single spike** -> DO NOT switch tier. Wait for a sustained rolling window (e.g., `p90` over 30–60 frames) plus cooldown frames (`>= 4` s downgrade cooldown, `>= 12` s upgrade cooldown) to avoid oscillation.
- **If user explicitly picks a quality preset** -> lock auto-scaler off and persist their choice via `modules/persistence/SaveManager.ts`.
- **If `tier === "low"`** -> preserve gameplay clarity first (HUD, hazards, target silhouettes, collider sightlines); cut bloom, dynamic shadows, excess DPR (`<= 1.0–1.25`), and decorative particles first.

## Step-by-Step Workflow
1. Define a deterministic tier table (`low`, `medium`, `high`) with exact `maxDpr`, `shadows`, `shadowSize`, `particleScale`, `drawDistance`, and `postFx`.
2. Sample rolling frame times via `modules/rendering/FrameTimeMonitor.ts` (ignoring paused/backgrounded tabs!).
3. Drive transitions via `modules/rendering/QualityManager.ts` using asymmetric hysteresis (drop quicker on sustained slowdown, climb slower on sustained headroom).
4. Apply changes cleanly without destroying active gameplay state or blocking the main thread for shader rebuilds.
5. Verify oscillation resistance using `benchmarks/mobile-adaptive-quality-lab/run.py`.

## Implementation Example (Tier Ladder & Asymmetric Hysteresis)
```ts
export const QUALITY_TIERS = {
  low:    { maxDpr: 1.0,  shadows: false, shadowSize: 0,    particles: 0.35, postFx: false },
  medium: { maxDpr: 1.35, shadows: true,  shadowSize: 1024, particles: 0.70, postFx: false },
  high:   { maxDpr: 2.0,  shadows: true,  shadowSize: 2048, particles: 1.00, postFx: true  },
} as const;
// Downgrade when rolling p90 > 22 ms (cooldown 4s); upgrade only when p90 < 14 ms (cooldown 12s).
```

## Required Outputs
- Quality preset config table + hysteresis state machine (`modules/rendering/QualityManager.ts`)
- Passing run of `benchmarks/mobile-adaptive-quality-lab/run.py` + user override behavior check

## Verification
- Run `python3 benchmarks/mobile-adaptive-quality-lab/run.py` and confirm bounded `switch_count` with zero rapid oscillation.
- Verify tab-switching/pause never triggers a false downgrade to `low`.
- Verify `low` tier keeps gameplay cues readable and collision bounds unchanged.

## Failure Handling
If a device rejects shadow maps or WebGL2 features on `high`/`medium`, catch cleanly and step down one tier without crashing the game loop.

## Security and Safety
Validate persisted quality preset strings against the enum `["auto", "low", "medium", "high"]` before applying.

## Supporting References
- [Tier ladder, asymmetric hysteresis & visual clarity guide](references/specialist-guide.md)
- [Quality manager module](../../../modules/rendering/QualityManager.ts)
- [Adaptive quality lab](../../../benchmarks/mobile-adaptive-quality-lab/run.py)
- [Performance budget standard](../../../standards/performance-budget.md)
