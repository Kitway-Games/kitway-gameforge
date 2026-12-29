# 2D HTML5 Game Development — Technical Reference

## 2D Frame & Resolution Budget
- Keep logical simulation coordinates decoupled from CSS pixels so gameplay speed matches on 360px phones and 2560px monitors.
- Cap DPR at `2.0` desktop / `1.5` mobile for full-screen redraws; redraw static tile layers into an offscreen buffer once per chunk change.
- Batch `ctx.fillStyle` changes by sorting draw commands by color/layer instead of switching state per sprite.

## Common Failure Modes
- **Sub-pixel shimmer:** floor camera coordinates for pixel-art games (`Math.round(camX)`).
- **Audio silence on iOS:** unlock audio only inside the first `pointerdown` / `keydown` event.
- **Touch scroll interference:** apply `touch-action: none` on the active `<canvas>`.
