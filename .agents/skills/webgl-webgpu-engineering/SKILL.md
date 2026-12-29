---
name: webgl-webgpu-engineering
description: "Manage graphics backend selection, capability detection, shader compilation stutters, context/device loss recovery, and GPU limits. Use when working on WebGPU, WebGL2, webglcontextlost, shader hitch."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "G"
---

# WebGL & WebGPU Engineering

## Purpose
Manage graphics backend selection, capability detection, shader compilation stutters, context/device loss recovery, and GPU limits.

## Activation Conditions
Activate this specialist when the task involves:
- WebGPU
- WebGL2
- webglcontextlost
- shader hitch
- GPU capability
- WebGPU fallback

## When Not to Activate
Do not load this skill for:
- game economy
- SEO meta tags
- save file migration

## Required Inputs
Target browser matrix, engine backend options, shader complexity, GPU budget.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/browser-compatibility-standard.md` rules before making version-dependent changes. Review `docs/research/browser-performance-engineering.md` for baseline context.

## Decision Rules
Keep WebGL2 as the safe universal baseline; treat WebGPU as an opt-in progressive enhancement verified on target hardware.

## Step-by-Step Workflow
1. Feature-detect `navigator.gpu` + adapter/device request inside try/catch before WebGPU init.
2. Register `webglcontextlost` (preventDefault) and `webglcontextrestored` handlers on every canvas.
3. Pre-compile/warm up critical shaders during loading so first combat/camera turn doesn't hitch.
4. Respect `MAX_TEXTURE_SIZE`, `MAX_VERTEX_UNIFORM_VECTORS`, and mobile half-float render target limits.
5. Document precision qualifiers (`highp`/`mediump`) for mobile shader compatibility.

## Tool Selection
Use repository tooling where available: knowledge/rendering/, docs/research/browser-compatibility.md.

## Practical Example
```ts
// Feature-detect WebGPU cleanly and always preserve WebGL2 fallback path
export async function pickBackend(canvas: HTMLCanvasElement): Promise<'webgpu' | 'webgl2' | 'none'> {
  if ('gpu' in navigator && await navigator.gpu.requestAdapter()) return 'webgpu';
  return canvas.getContext('webgl2') ? 'webgl2' : 'none';
}
```


## Required Outputs
Capability probe module, fallback matrix, context-loss test plan.

## Verification
Simulate context loss via `WEBGL_lose_context` extension and confirm graceful pause/recovery.

## Failure Handling
Never show a permanent black screen if WebGPU adapter or WebGL2 fails; fall back or explain clearly.

## Security and Safety
Validate external inputs/configs scoped to `webgl-webgpu-engineering` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-material-shader-engineering`
- `browser-rendering-performance`
- `browser-compatibility-testing`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/browser-compatibility-standard.md)
- [Research reference](../../../docs/research/browser-performance-engineering.md)
- [Release gates](../../../standards/game-release-checklist.md)
