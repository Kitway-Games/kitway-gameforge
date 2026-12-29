---
name: game-memory-resource-management
description: "Eliminate WebGL/Canvas memory leaks, orphaned event listeners, unbounded pools, and GC stutter through strict resource ownership and disposal tracking. Use for rising RAM, crash-on-reload, or restart slowdown bugs."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "C"
---

# Game Memory & Resource Management

## Purpose
Keep JS heap and GPU VRAM flat across level restarts, scene transitions, and long mobile play sessions by enforcing explicit ownership, symmetric disposal, and bounded object pooling.

## Activation Conditions
- Memory grows after repeated scene restarts, retries, or chunk streaming
- Crashes or WebGL context loss on mobile Safari/Chrome after several minutes
- Debugging GC pauses, orphaned `keydown`/`resize` listeners, or undisposed `requestAnimationFrame` loops

## When Not to Activate
- Initial bundle download size optimization (`game-build-bundle-optimization`)
- Offline asset compression before runtime (`3d-asset-pipeline`)

## Required Inputs
- Reproduction loop (e.g., 10× Restart or 5× level switch)
- Resource types in play (WebGL buffers/textures/FBOs, AudioBuffers, DOM listeners, timers, `rAF` IDs)

## Decision Rules
- **If a resource is owned by a scene/level** -> attach its disposer to that scene's `DisposableScope` (`modules/core/DisposableScope.ts`) so teardown releases everything atomically.
- **If a texture/material is shared globally across scenes** -> track reference counts (`ResourceTracker.ts`); never dispose a shared texture just because one prop vanished.
- **If temporary vectors/particles allocate > 100 objects/frame** -> replace with preallocated `ObjectPool.ts` or module-level scratch math.
- **If restart multiplies game speed (`2x`, `3x`, `4x`)** -> an old `requestAnimationFrame` loop or `setInterval` was never canceled on restart. Always cancel prior handle before scheduling new one.

## Step-by-Step Workflow
1. Audit every `addEventListener`, `requestAnimationFrame`, `setInterval`, `new AudioContext`, and GPU allocation for a paired teardown call.
2. Wrap per-scene lifecycles inside `modules/core/DisposableScope.ts` and register GPU/audio handles in `modules/diagnostics/ResourceTracker.ts`.
3. Run the **10× restart leak probe**: capture resource counts + JS heap before Cycle 1, after Cycle 2 (baseline after JIT warmup), and after Cycle 10.
4. Diff Cycle 2 vs Cycle 10; any monotonic growth (`activeBuffers`, `listeners`, `retainedArrays`) is a real leak — locate retaining reference and fix.
5. Verify zero leaked handles via `benchmarks/memory-lifecycle-lab/run.py`.

## Implementation Example (Leak-Free Scene Scope)
```ts
import { DisposableScope } from '../modules/core/DisposableScope';

export function mountLevel(canvas: HTMLCanvasElement, onKey: (e: KeyboardEvent) => void) {
  const scope = new DisposableScope();
  window.addEventListener('keydown', onKey);
  scope.add(() => window.removeEventListener('keydown', onKey));

  const rafId = { current: 0 };
  const tick = () => { rafId.current = requestAnimationFrame(tick); };
  rafId.current = requestAnimationFrame(tick);
  scope.add(() => cancelAnimationFrame(rafId.current));

  return () => scope.dispose(); // single atomic teardown on restart/unmount
}
```

## Required Outputs
- Ownership/disposal matrix for all scene & global resources
- `ResourceTracker` count snapshot before and after repeated restart cycles
- Passing `benchmarks/memory-lifecycle-lab/run.py` run

## Verification
- Run `python3 benchmarks/memory-lifecycle-lab/run.py` and confirm `leaked_handles: 0`.
- Restart the game/scene 10 times; confirm active listeners, rAF loops, GPU geometries, and textures return to Cycle-2 baseline.
- Verify WebGL `webglcontextlost` listener calls `event.preventDefault()` and triggers clean pause/recovery UI.

## Failure Handling
Never mask a leak by hiding restart buttons or forcing full-page reloads unless documenting an unpatched upstream engine bug as a temporary workaround.

## Security and Safety
Cap maximum cache/pool sizes (LRU eviction) so malicious or malformed level counts cannot exhaust browser tab memory.

## Supporting References
- [WebGL/GPU leak hunting, heap diffing & context-loss guide](references/specialist-guide.md)
- [DisposableScope module](../../../modules/core/DisposableScope.ts)
- [ResourceTracker module](../../../modules/diagnostics/ResourceTracker.ts)
- [Memory lifecycle benchmark](../../../benchmarks/memory-lifecycle-lab/run.py)
- [Memory management standard](../../../standards/memory-management-standard.md)
