---
name: game-vfx-particles
description: "Create crisp, readable, memory-pooled particle systems, skid marks, trails, weather, and impact flashes without frame drops. Use when working on particles, VFX, explosion effect, tire smoke."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "J"
---

# Game VFX & Particles

## Purpose
Create crisp, readable, memory-pooled particle systems, skid marks, trails, weather, and impact flashes without frame drops.

## Activation Conditions
Activate this specialist when the task involves:
- particles
- VFX
- explosion effect
- tire smoke
- rain snow
- trail effect

## When Not to Activate
Do not load this skill for:
- YAML frontmatter
- GitHub PR template
- save migration

## Required Inputs
Core visual cues, max simultaneous active bursts, quality tier caps, alpha budget.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/performance-engineering.md` rules before making version-dependent changes. Review `docs/research/browser-performance-engineering.md` for baseline context.

## Decision Rules
Use fixed pre-allocated particle pools and small atlased sprite sheets. Disable decorative weather density on Low tier before sacrificing gameplay cues.

## Step-by-Step Workflow
1. Define particle cap budgets per quality tier (High/Medium/Low).
2. Pre-allocate particle buffers/structs at scene init — zero per-particle `new` inside bursts.
3. Pack soft glow/smoke/spark shapes into a single small power-of-two sprite atlas.
4. Avoid gigantic overlapping full-screen smoke quads that explode mobile fragment overdraw.
5. Respect reduced-motion settings for intense flashing/strobing VFX.

## Tool Selection
Use repository tooling where available: standards/visual-quality-standard.md, benchmarks/2d-canvas-lab/.

## Practical Example
```ts
// Fixed ring-buffer particle pool: zero GC allocations inside active explosions/skid loops
const idx = cursor++ % pool.length;
const p = pool[idx];
p.active = true; p.life = p.maxLife = 0.45; p.x = x; p.y = y; p.vx = vx; p.vy = vy;
```


## Required Outputs
Pooled VFX manager, particle tier config, overdraw & GC-allocation verification.

## Verification
Trigger worst-case simultaneous bursts and inspect frame-time spikes and active count clamps.

## Failure Handling
Drop oldest low-priority particles when pool saturates instead of allocating unbounded arrays.

## Security and Safety
Validate external inputs/configs scoped to `game-vfx-particles` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-feel-polish`
- `game-material-shader-engineering`
- `game-adaptive-quality`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/performance-engineering.md)
- [Research reference](../../../docs/research/browser-performance-engineering.md)
- [Release gates](../../../standards/game-release-checklist.md)
