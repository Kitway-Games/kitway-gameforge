# PlayCanvas Game Engineering — Technical Reference

## PlayCanvas Engine-Only & Export Notes
- **Entity-component hygiene:** keep simulation math clean inside pure helper modules rather than sprawling across many inter-dependent script attributes.
- **Asset streaming:** mark non-essential textures/scenes `preload: false` and load progressively after first playable.
- **Resize & fill mode:** verify `FILLMODE_FILL_WINDOW` + `RESOLUTION_AUTO` + mobile DPR clamp stay crisp inside responsive portal iframes.
