# PixiJS Batching, Filters & Lifecycle Reference

## 1. What Breaks a PixiJS Sprite Batch (Causes Draw-Call Spike)
Interleaving any of these between sprites splits 1 draw call into many:
- Different texture pages (past GPU max texture units) — **fix:** pack into 1 atlas.
- `mask` / `Graphics` stencil interleaving — **fix:** group masked UI on its own top layer.
- `filters` (BlurFilter, Glow, ColorMatrix) — **fix:** every filtered container triggers an offscreen render-target swap; bake static glows into sprite PNGs instead!
- Alternating `blendMode` (`normal` / `add` / `multiply`) — **fix:** put all additive sparks inside one dedicated `fxAddLayer` container.

## 2. `destroy()` Flag Safety Table
| Scenario | Recommended Call |
|---|---|
| Remove bullet from pool | Don't destroy — set `visible = false`, `active = false` |
| Clear level using shared atlas | `level.destroy({ children: true, texture: false })` |
| Clear unique procedural canvas texture | `sprite.destroy({ texture: true })` |
| Unmount entire game | `app.destroy(true, { children: true, texture: true })` |

## 3. Version Check Before Writing Code
- **PixiJS v7:** synchronous `new Application({ width, height, resolution })`
- **PixiJS v8:** async `const app = new Application(); await app.init({ ... });` + unified WebGL/WebGPU renderer
Always inspect `package.json` before selecting API signatures.
