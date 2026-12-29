# Physics Broadphase, Tunneling & Solver Stability Guide

## 1. Broadphase Selection
| Structure | Best For | Weakness |
|---|---|---|
| Naive O(n²) | `< 50` bodies, quick prototypes | Explodes quadratically past ~100 bodies |
| Uniform Spatial Hash (`SpatialHash.ts`) | Dynamic equal-size entities (bullets, agents, coins) | Wasteful if entity sizes vary >10x |
| Sweep & Prune (SAP) | Mostly slow-moving 3D scenes | Poor if objects teleport or clump on one axis |
| Dynamic AABB Tree / BVH | Mixed sizes, raycasts, static environments | Slightly higher tree-update overhead |

## 2. Tunneling & Swept Collision Math
Condition for safe discrete collision: `speed * fixedDt < 0.5 * minColliderThickness`.
- Example: A bullet at `60 m/s` at `60 Hz` moves `1.0 m` per step. Against a `0.2 m` wall it **will** tunnel through.
- Fix: Cast a segment/ray from `prevPos` to `nextPos` each step for fast projectiles (`raycast` beats raising global physics tick to `300 Hz`).

## 3. Solver Jitter & Slop
- Use a small penetration **slop** (e.g., `0.005–0.01 m`) so resting boxes stop fighting micro-overlaps every tick.
- Allow bodies below linear/angular velocity thresholds for `> 0.5 s` to **sleep**.
- For stacked boxes/ragdolls, avoid mass ratios above `10:1` (a 100 kg anvil resting on a 1 kg crate breaks iterative impulse solvers).

## 4. Determinism Caveats
Floating-point math is **not** guaranteed bit-identical across JS engines, CPUs, or WASM SIMD vs scalar builds. Never promise cross-browser lockstep determinism unless using fixed-point integer math and sorted contact arrays.
