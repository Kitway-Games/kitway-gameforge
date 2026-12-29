# 2D Asset Pipeline & Optimization — Technical Reference

## 2D Sprite & Atlas Rules
- **Power-of-two / capped atlas size:** keep mobile atlases `<= 2048x2048` (`1024x1024` preferred on low-end GPUs) to avoid context failures.
- **Extrude padding:** add `2px` edge extrusion/padding between sprite frames so linear texture filtering never bleeds neighboring frames at fractional zooms.
- **Format choice:** `WebP` (lossy/lossless) for backgrounds/portraits, crisp `PNG` for UI/pixel art, inline `SVG` only for small scalable icons (rasterize heavy SVG illustrations once).
