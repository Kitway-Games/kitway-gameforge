# Phaser Specialist Reference

## 1. `SHUTDOWN` vs `DESTROY` Trap
When calling `this.scene.restart()` or `this.scene.start('Next')`, Phaser emits **`SHUTDOWN`**, **NOT** `DESTROY`.
Any `window.addEventListener`, `this.game.events.on`, or external store subscription registered in `create()` and only removed in `destroy()` **leaks and fires twice on the next run**.

## 2. Physics & Tilemap Performance
- Prefer `this.physics.add.staticGroup()` for platforms/walls; call `refreshBody()` only after manually scaling/moving a static body.
- Set `tilemap.createLayer()` culling cleanly; avoid creating hundreds of individual Arcade sprites for static floor tiles.
- Enable `fixedStep: true` in Arcade config so jump arcs match identically across 60 Hz and 120 Hz monitors.

## 3. Platformer Feel Essentials
- **Coyote time:** allow jumping `80–120 ms` after walking off a ledge.
- **Jump buffering:** remember a jump press `80–120 ms` before touching ground.
- **Variable jump height:** multiply upward `vy` by `0.45–0.55` on early jump release.
