---
name: phaser-game-engineering
description: "Build and optimize Phaser 3 2D browser games: Scene lifecycle cleanup, Arcade Physics fixed step, texture atlases, tilemap culling, object groups, and mobile scaling. Use specifically for Phaser games—not PixiJS or raw Canvas."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "B"
---

# Phaser Game Engineering

## Purpose
Deliver crisp, leak-free Phaser 2D games with disciplined Scene shutdown cleanup, pooled Arcade Physics objects, packed texture atlases, and responsive scaling across mobile and desktop viewports.

## Activation Conditions
- Creating, debugging, or optimizing Phaser Scenes, Arcade/Matter physics, tilemaps, animations, or `ScaleManager`
- Fixing duplicate event handlers on Scene restart, blurry pixel art, or slow tilemap/bullet loops

## When Not to Activate
- Raw HTML5 Canvas (`canvas-game-engineering`), PixiJS (`pixijs-game-engineering`), or 3D engines

## Required Inputs
- Installed `phaser` version, art style (`pixelArt` vs crisp HD), physics choice (`Arcade` vs `Matter`), mobile orientation

## Decision Rules
- **If building a platformer, top-down shooter, or arcade game** -> choose **Arcade Physics** (`fixedStep: true`) over Matter Physics for speed and predictable AABB collisions. Use Matter only for polygon stacks/joints/pinball.
- **If Scene restart duplicates score, sounds, or key listeners** -> register cleanup inside `this.events.once('shutdown', ...)` (NOT `destroy` — restarted scenes trigger `shutdown`, not `destroy`!).
- **If pixel art looks blurry or shimmers** -> enable `pixelArt: true` and `roundPixels: true` in game config; keep camera zoom integer-friendly where possible.
- **If spawning bullets/enemies/coins frequently** -> use `this.physics.add.group({ maxSize, runChildUpdate })` with `get()`/`setActive(false).setVisible(false)` pooling instead of `destroy()` + `new`.

## Step-by-Step Workflow
1. Configure `scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH }` and disable unnecessary plugins (`matter` if using `arcade`).
2. Pack sprites into a single texture atlas (`preload`) instead of dozens of standalone PNG requests.
3. Implement core loop in `create`/`update`, isolating HUD updates from per-frame React/DOM state pushes.
4. Add `this.events.once(Phaser.Scenes.Events.SHUTDOWN, cleanup)` to clear external listeners, timers, and tweens.
5. Verify responsive sizing, restart state hygiene, and coyote-time/jump-buffer feel for platformers.

## Implementation Example (Scene Shutdown Cleanup + Object Pool)
```ts
// Inside Phaser.Scene.create():
const bullets = this.physics.add.group({ classType: Phaser.Physics.Arcade.Image, maxSize: 48 });
const onBlur = () => this.scene.pause();
window.addEventListener('blur', onBlur);

// Critical: restarted scenes emit SHUTDOWN, not DESTROY
this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
  window.removeEventListener('blur', onBlur);
  bullets.clear(true, true);
  this.tweens.killAll();
});
```

## Required Outputs
- Modular Phaser Scene(s) with explicit `SHUTDOWN` teardown, pooled physics groups, atlas manifest

## Verification
- Restart the active Scene 5 times and confirm key presses fire **once**, score resets cleanly, and active group counts match Cycle 1.
- Confirm tilemap collision layer bounds match visual tiles and mobile touch buttons stay within safe areas.

## Failure Handling
Verify installed Phaser major version APIs before touching `ScaleManager` or physics config. Catch missing audio unlock gracefully on mobile browsers.

## Security and Safety
Keep external Tiled `.json` map imports local and validated against excessive layer dimensions before generating physics bodies.

## Supporting References
- [Phaser Scene lifecycle, pooling, tilemap & pixel-art guide](references/specialist-guide.md)
- [Phaser engine knowledge](../../../knowledge/engines/phaser/README.md)
- [Phaser platformer prototype](../../../templates/games/phaser-platformer/game.js)
- [Phaser tilemap prototype](../../../templates/games/phaser-tilemap/game.js)
- [Game architecture standard](../../../standards/game-architecture-standard.md)
