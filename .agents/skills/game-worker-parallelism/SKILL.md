---
name: game-worker-parallelism
description: "Offload heavy pathfinding, procedural generation, or decoding to Web Workers (and optional OffscreenCanvas) only when profiling justifies it. Use when working on Web Worker, OffscreenCanvas, main thread blocked, parallel generation."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "K"
---

# Game Worker Parallelism

## Purpose
Offload heavy pathfinding, procedural generation, or decoding to Web Workers (and optional OffscreenCanvas) only when profiling justifies it.

## Activation Conditions
Activate this specialist when the task involves:
- Web Worker
- OffscreenCanvas
- main thread blocked
- parallel generation
- worker pool

## When Not to Activate
Do not load this skill for:
- UI button color
- save JSON
- SEO metadata

## Required Inputs
Measured main-thread bottleneck, data payload size, serialization frequency, fallback requirement.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/performance-engineering.md` rules before making version-dependent changes. Review `docs/research/browser-performance-engineering.md` for baseline context.

## Decision Rules
Never move trivial math to workers — message copying overhead can easily exceed compute time. Always feature-detect `Worker` and `OffscreenCanvas` with a main-thread fallback.

## Step-by-Step Workflow
1. Profile first to confirm a single heavy non-DOM computation causes main-thread stalls (>16-50ms).
2. Pass Transferable `ArrayBuffer` objects (zero-copy) instead of cloning huge JSON graphs.
3. Use request IDs + cancellation so stale terrain/path responses don't overwrite newer state.
4. Terminate workers cleanly inside scene `dispose()` to avoid leaking background threads.
5. Provide a direct synchronous/chunked main-thread fallback when unsupported or restricted by CSP.

## Tool Selection
Use repository tooling where available: docs/research/browser-performance-engineering.md, standards/performance-engineering.md.

## Practical Example
```ts
// Transfer ArrayBuffers zero-copy instead of structured-cloning large geometry arrays
worker.postMessage({ type: 'terrain', vertices: buf }, [buf.buffer]);
```


## Required Outputs
Worker protocol, transferable message schema, fallback path, before/after trace.

## Verification
Measure end-to-end latency including transfer time, plus worker teardown on scene restart.

## Failure Handling
Ensure CSP `worker-src` permits worker scripts (avoid unexpected blob blocks) and surface worker errors safely.

## Security and Safety
Validate external inputs/configs scoped to `game-worker-parallelism` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `browser-rendering-performance`
- `game-ai-pathfinding`
- `game-world-streaming`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/performance-engineering.md)
- [Research reference](../../../docs/research/browser-performance-engineering.md)
- [Release gates](../../../standards/game-release-checklist.md)
