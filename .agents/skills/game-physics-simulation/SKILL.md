---
name: game-physics-simulation
description: "Design stable fixed-timestep game physics, spatial broadphase collision detection, tunneling prevention, and deterministic simulation rules. Use for physics bugs, collision math, or rigidbody tuning—not static visual animations."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "H"
---

# Game Physics Simulation

## Purpose
Keep collisions, contacts, and physical integration stable, fast, and frame-rate independent across 30 Hz, 60 Hz, and 120 Hz displays without tunneling, solver jitter, or spiral-of-death freezes.

## Activation Conditions
- Choosing fixed-timestep step sizes, substepping, or broadphase collision structures
- Debugging tunneling (fast bullets/balls passing through walls), jittering stacks, or slow O(n²) collision checks
- Configuring Havok/Rapier/Matter/Arcade physics or writing custom lightweight 2D/3D collision solvers

## When Not to Activate
- Purely cosmetic VFX particles with no gameplay collision (`game-vfx-particles`)
- Vehicle steering/tire feel tuning (`vehicle-driving-simulation`)

## Required Inputs
- Dimension (`2d` / `3d`), expected max body count, fastest object speed vs thinnest wall thickness
- Target tick rate (typically `60 Hz`), determinism requirement (single-player vs replay/lockstep)

## Decision Rules
- **If `maxSpeed * dt > 0.5 * minWallThickness`** -> tunneling will occur. Either enable continuous collision detection (CCD) / swept raycasts on fast projectiles or cap step `dt` / substep.
- **If dynamic body count `> 80`** -> replace O(n²) pairwise checks with `modules/physics/SpatialHash.ts` (uniform cell size ≈ `2 * maxBodyRadius`) or engine BVH/broadphase.
- **If tab-switching causes physics explosion** -> clamp incoming frame delta (`Math.min(rawDt, 0.05)`) and cap catch-up substeps per frame (e.g., `maxSteps = 4`) to prevent spiral-of-death.
- **If visuals look choppy at 120 Hz with 60 Hz physics** -> interpolate render transforms between `prevState` and `currState` using accumulator fraction `alpha = accumulator / fixedDt`.

## Step-by-Step Workflow
1. Decouple simulation ticks from `requestAnimationFrame` via `modules/core/FixedTimestep.ts`.
2. Partition static vs dynamic colliders; put static world geometry in a grid/BVH built once at load.
3. Choose collision shapes one tier simpler than render meshes (capsules/boxes/spheres, never high-poly trimeshes for moving bodies).
4. Run broadphase (`SpatialHash`), narrowphase contact generation, positional correction (baumgarte/slop), and velocity impulse resolution in fixed order.
5. Interpolate render transforms from `prev/curr` physics states and dispose bodies/joints symmetrically on scene teardown.

## Implementation Example (Safe Fixed-Timestep Accumulator + Spatial Hash)
```ts
const FIXED_DT = 1 / 60;
const MAX_FRAME_DT = 0.05; // prevents post-tab-switch leap
const MAX_STEPS = 4;       // prevents spiral-of-death

let acc = 0;
export function advancePhysics(rawDt: number, stepFn: (dt: number) => void): number {
  acc += Math.min(rawDt, MAX_FRAME_DT);
  let steps = 0;
  while (acc >= FIXED_DT && steps < MAX_STEPS) {
    stepFn(FIXED_DT);
    acc -= FIXED_DT;
    steps++;
  }
  return acc / FIXED_DT; // alpha for render interpolation
}
```

## Required Outputs
- Fixed-timestep simulation driver, broadphase config (cell size/solver iterations), collision matrix
- Benchmark verification using `benchmarks/physics-simulation-lab/run.py` (verifying naive vs spatial-hash pair exactness)

## Verification
- Run `python3 benchmarks/physics-simulation-lab/run.py` and confirm `exact_match: true`.
- Test projectile tunneling at max speed against thinnest barrier.
- Confirm identical trajectory at simulated 30 Hz vs 60 Hz vs 120 Hz outer display loops.

## Failure Handling
On solver divergence or `NaN` positions, log body ID/velocity, clamp offending body velocity, and reset to last valid checkpoint rather than freezing the physics loop.

## Security and Safety
Cap maximum spawned rigidbodies and raycast iterations per frame so malformed level JSON cannot hang the main thread.

## Supporting References
- [Broadphase, CCD, solver stability & determinism guide](references/specialist-guide.md)
- [Physics spatial hash module](../../../modules/physics/SpatialHash.ts)
- [Physics benchmark lab](../../../benchmarks/physics-simulation-lab/run.py)
- [Physics simulation standard](../../../standards/physics-simulation-standard.md)
