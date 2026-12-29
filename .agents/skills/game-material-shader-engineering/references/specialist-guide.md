# Game Material & Shader Engineering — Technical Reference

## Shader & Material Cost Controls
- **Alpha modes:** `OPAQUE` (fastest, early-Z works) > `MASK` (alpha cutout, slight mobile penalty) > `BLEND` (expensive overdraw + breaks sorting).
- **Limit texture fetches per fragment:** pack `metallic`, `roughness`, and `AO` into a single **ORM** RGB texture (1 sample instead of 3!).
- **Permutation explosion:** avoid toggling extra shader flags per object; fewer variants = far fewer shader compile hitches on first sight.
