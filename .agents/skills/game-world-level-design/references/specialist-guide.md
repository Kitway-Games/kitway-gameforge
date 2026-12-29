# Procedural Worlds & Level Design — Technical Reference

## Spatial Readability & Bounds Rules
- **Sightlines & landmarks:** place one tall unmistakable landmark (lighthouse, tower, exit arch) visible from spawn to orient players immediately.
- **Hard containment:** surround playable arenas with physical barriers + soft out-of-bounds respawn trigger so players can never drive/fall into empty void forever.
- **Test scale early:** match road widths (`>= 3.2x` vehicle width for arcade, `1.6x` for tight parking) before building art assets.
