# Mobile & Cross-Device Optimization — Technical Reference

## Mobile Hardware Reality Checklist
- **DPR clamp:** phones report DPR `2.75–3.5` (7–12× pixel count vs DPR 1!); clamp to `1.5` mobile max on 3D scenes.
- **Thumb reach ergonomics:** place primary controls in lower-left/lower-right corners with `>= 44x44px` hit zones and clear central sightlines.
- **Thermal throttling:** sustained 60 FPS runs fine for 60 s then drops 40% once hot — offer `30 FPS` / `medium` tier stability options and test for multi-minute sessions on real devices.
