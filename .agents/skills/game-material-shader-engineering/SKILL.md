---
name: game-material-shader-engineering
description: "Optimize PBR materials, custom GLSL/WGSL shaders, texture channels, alpha modes, and shader compilation costs across browsers. Use when working on PBR material, shader optimization, GLSL, overdraw."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "J"
---

# Game Material & Shader Engineering

## Purpose
Optimize PBR materials, custom GLSL/WGSL shaders, texture channels, alpha modes, and shader compilation costs across browsers.

## Activation Conditions
Activate this specialist when the task involves:
- PBR material
- shader optimization
- GLSL
- overdraw
- alpha blend
- material reuse

## When Not to Activate
Do not load this skill for:
- keyboard bindings
- race lap logic
- privacy consent

## Required Inputs
Art direction, target rendering API (WebGL2/WebGPU), mobile GPU limits, texture counts.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/lighting-material-standard.md` rules before making version-dependent changes. Review `docs/research/browser-performance-engineering.md` for baseline context.

## Decision Rules
Reuse shared material instances aggressively; prefer opaque or alpha-cutout (`MASK`) over heavy full-screen alpha-blended (`BLEND`) layers.

## Step-by-Step Workflow
1. Audit total unique materials and merge duplicates differing only by tweakable tint/params.
2. Pack metalness/roughness/AO into single ORM channel texture to cut samplers.
3. Avoid expensive branches, dynamic loops, and excessive `discard` inside mobile fragment shaders.
4. Test shader precision (`highp` for positions/UVs, `mediump` for simple colors where safe).
5. Pre-warm critical materials during load screen to minimize first-frame compile hitch.

## Tool Selection
Use repository tooling where available: standards/lighting-material-standard.md, docs/research/3d-asset-pipeline.md.

## Practical Example
```glsl
// Prefer mediump on mobile WebGL fragment shaders when full float precision isn't needed
precision mediump float;
uniform vec3 uBaseColor;
void main() { gl_FragColor = vec4(uBaseColor, 1.0); }
```


## Required Outputs
Material catalog, channel-packing specs, shader compatibility notes.

## Verification
Verify materials render identically across desktop and mobile precision modes with zero compile errors.

## Failure Handling
Provide simplified unlit/lambert/non-PBR fallback shader if mobile fill rate misses target.

## Security and Safety
Validate external inputs/configs scoped to `game-material-shader-engineering` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `webgl-webgpu-engineering`
- `3d-asset-pipeline`
- `browser-rendering-performance`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/lighting-material-standard.md)
- [Research reference](../../../docs/research/browser-performance-engineering.md)
- [Release gates](../../../standards/game-release-checklist.md)
